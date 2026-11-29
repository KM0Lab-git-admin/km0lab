import { useCallback, useEffect, useState } from 'react'

import {
  getDemoProgress,
  patchDemoTown,
  type DemoProgress,
} from '../services/demo'
import { listMyShops, listPublicShops } from '../services/shops'
import { useAppStore } from '../stores/useAppStore'
import {
  DEMO_RETURN_KEY,
  doneDemoSteps,
  guestDemoSteps,
  nextDemoStep,
} from '../utils/demoSteps'
import { env } from '../utils/env'

import type { DemoQrList, DemoQrShop } from '../types/demoQr'

const VIDEO_SEEN = 'km0_demo_video_seen'

const seen = () => {
  try {
    return window.localStorage.getItem(VIDEO_SEEN) === '1'
  } catch {
    return false
  }
}

export function useDemoVideo(enabled: boolean) {
  const [open, setOpen] = useState(() => enabled && !seen())
  const close = useCallback(() => {
    try {
      window.localStorage.setItem(VIDEO_SEEN, '1')
    } catch {
      /* the video can play again next time */
    }
    setOpen(false)
  }, [])
  const replay = useCallback(() => setOpen(true), [])
  return { open, close, replay, seen: seen() }
}

export function useDemoQrShops() {
  const token = useAppStore((s) => s.token)
  const townId = useAppStore((s) => s.showcaseHomeTownId)
  const [data, setData] = useState<DemoQrList | null>(null)
  const [progress, setProgress] = useState<DemoProgress | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [version, setVersion] = useState(0)

  const reload = useCallback(() => setVersion((value) => value + 1), [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(false)
    const shops = token
      ? listMyShops('00000', { demo: true })
      : listPublicShops('00000', { demo: true })
    const board = token
      ? getDemoProgress().catch(() => null)
      : Promise.resolve(null)
    Promise.all([shops, board])
      .then(async ([rows, board]) => {
        if (!active) return
        let current = board
        if (current && !current.demo_town_id && townId) {
          current = await patchDemoTown(townId).catch(() => current)
        }
        const steps = current?.steps ?? guestDemoSteps()
        const scoring = rows.filter((shop) => shop.scan_url)
        const mapped: DemoQrShop[] = scoring.map((shop, index) => ({
          id: shop.id,
          order: index + 1,
          name: shop.name,
          kind: 'shop',
          categorySlug: shop.categories[0] ?? 'services',
          categoryEmoji: shop.emoji ?? '',
          logoUrl: shop.logo_url ?? undefined,
          qrPayload: shop.scan_url ?? '',
          scanned: 'scanned' in shop ? Boolean(shop.scanned) : false,
        }))
        setProgress(current)
        setData({
          shops: mapped,
          scannedCount: doneDemoSteps(steps),
          total: 5,
        })
        setLoading(false)
      })
      .catch(() => {
        if (active) {
          setData({ shops: [], scannedCount: 0, total: 5 })
          setError(true)
          setLoading(false)
        }
      })
    return () => {
      active = false
    }
  }, [token, townId, version])

  return {
    data,
    progress,
    loading,
    error,
    reload,
    forceGuest: !token,
    nextStep: nextDemoStep(progress?.steps ?? guestDemoSteps()),
    videoUrl: env.demoVideoUrl,
    scanPath(shopId: string) {
      const shop = data?.shops.find((item) => item.id === shopId)
      if (!shop?.qrPayload) return null
      try {
        window.sessionStorage.setItem(DEMO_RETURN_KEY, '1')
      } catch {
        /* the success screen stays where it is */
      }
      const url = new URL(shop.qrPayload, window.location.origin)
      return `${url.pathname}${url.search}`
    },
  }
}
