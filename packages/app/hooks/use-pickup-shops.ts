import { useCallback, useEffect, useState } from 'react'

import { listMyPointsHistory } from '../services/points'
import { listPublicShops } from '../services/shops'
import { useAppStore } from '../stores/useAppStore'
import { isDemoPostalCode } from '../utils/demoTown'

import type { PointsHistoryItemOut, ShopOut } from '../services/km0labClient'
import type { PickupShopOption } from '../types/redemption'

const SCAN_TYPES = new Set(['scan', 'first_scan'])

/** Ids de comercio de los escaneos. Sin id, no se compara por nombre. */
export function scannedShopIds(
  items: Pick<PointsHistoryItemOut, 'type' | 'shop_id'>[]
): Set<string> {
  const ids = new Set<string>()
  for (const item of items) {
    const id = item.shop_id?.trim()
    if (id && SCAN_TYPES.has(item.type)) ids.add(id)
  }
  return ids
}

/**
 * Parte los comercios activos del pueblo en visitados y el resto.
 * La lista pública ya viene filtrada a activos.
 */
export function splitPickupShops(
  shops: Pick<ShopOut, 'id' | 'name' | 'address' | 'logo_url'>[],
  scannedIds: ReadonlySet<string>
): { scannedShops: PickupShopOption[]; otherShops: PickupShopOption[] } {
  const scannedShops: PickupShopOption[] = []
  const otherShops: PickupShopOption[] = []
  for (const shop of shops) {
    const option: PickupShopOption = {
      id: shop.id,
      name: shop.name,
      address: shop.address?.trim() || '',
      hasScanned: scannedIds.has(shop.id),
      ...(shop.logo_url ? { imageUrl: shop.logo_url } : {}),
    }
    if (option.hasScanned) scannedShops.push(option)
    else otherShops.push(option)
  }
  return { scannedShops, otherShops }
}

export interface PickupShopsState {
  scannedShops: PickupShopOption[]
  otherShops: PickupShopOption[]
  loading: boolean
  error: string | null
  reload: () => void
}

const empty = {
  scannedShops: [] as PickupShopOption[],
  otherShops: [] as PickupShopOption[],
}

/** Comercios activos del pueblo de casa, separados por si el vecino los escaneó. */
export function usePickupShops(): PickupShopsState {
  const postalCode = useAppStore((s) => s.postalCode)
  const [lists, setLists] = useState(empty)
  const [loading, setLoading] = useState(Boolean(postalCode))
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  const reload = useCallback(() => setTick((n) => n + 1), [])

  useEffect(() => {
    if (!postalCode) {
      setLists(empty)
      setLoading(false)
      setError(null)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)

    Promise.all([
      listPublicShops(postalCode, { demo: isDemoPostalCode(postalCode) }),
      listMyPointsHistory(),
    ])
      .then(([shops, history]) => {
        if (cancelled) return
        setLists(splitPickupShops(shops, scannedShopIds(history.items)))
      })
      .catch((e: unknown) => {
        if (cancelled) return
        setLists(empty)
        setError(e instanceof Error ? e.message : 'Error')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [postalCode, tick])

  return { ...lists, loading, error, reload }
}
