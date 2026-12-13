import { useCallback, useEffect, useState } from 'react'

import { listMyRewards, listPublicRewards } from '../services/rewards'
import { useAppStore } from '../stores/useAppStore'
import { isDemoPostalCode } from '../utils/demoTown'
import { toReward } from '../utils/rewardMapper'

import type { Reward } from '../types/reward'

/**
 * useHomeRewards — catálogo de premios del municipio.
 *
 * Con sesión llama a GET /rewards?lang= (incluye el premio de la demo y
 * `redeemable`). Sin sesión, GET /rewards/public?postal_code={cp}&lang={lang}.
 * Con CP demo (00000) y sin sesión, pasa demo=true para la partición is_fake.
 * Sin CP no hace fetch. Home recorta a 5 activos; el listado usa el entero.
 */

export function useHomeRewards(): {
  rewards: Reward[]
  loading: boolean
  error: string | null
  reload: () => void
} {
  const postalCode = useAppStore((s) => s.postalCode)
  const lang = useAppStore((s) => s.lang)
  const token = useAppStore((s) => s.token)
  const [rewards, setRewards] = useState<Reward[]>([])
  const [loading, setLoading] = useState(Boolean(postalCode))
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  const reload = useCallback(() => setTick((n) => n + 1), [])

  useEffect(() => {
    if (!postalCode) {
      setRewards([])
      setLoading(false)
      setError(null)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)

    const request = token
      ? listMyRewards({ lang })
      : listPublicRewards(postalCode, {
          lang,
          demo: isDemoPostalCode(postalCode),
        })
    request
      .then((rows) => {
        if (cancelled) return
        setRewards(rows.map((r) => toReward(r, lang)))
      })
      .catch((e) => {
        if (!cancelled) {
          setRewards([])
          setError(e instanceof Error ? e.message : 'Error')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [postalCode, lang, token, tick])

  return { rewards, loading, error, reload }
}
