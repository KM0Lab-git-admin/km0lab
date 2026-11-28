import { useState } from 'react'

import { signOut as signOutSession } from '../services/auth'
import { useAppStore } from '../stores/useAppStore'
import { isDemoPostalCode } from '../utils/demoTown'

export interface TownChoiceAccess {
  accountTown: string | null
  blocked: boolean
  loading: boolean
  error: string | null
  signOut: () => Promise<void>
}

/** Una cuenta de un pueblo real no puede entrar en la demostración. */
export function townChoiceAccessFrom(
  postalCode: string | null | undefined,
  town: string | null | undefined
): Pick<TownChoiceAccess, 'accountTown' | 'blocked'> {
  const blocked = Boolean(postalCode && !isDemoPostalCode(postalCode))
  return {
    blocked,
    accountTown: blocked ? town?.trim() || null : null,
  }
}

/**
 * Sesión real: si el vecino ya tiene pueblo, la lista de demostración
 * se bloquea y desde aquí puede cerrar la sesión. Sin estados de vista previa.
 */
export function useTownChoiceAccess(): TownChoiceAccess {
  const session = useAppStore((s) => s.session)
  const profiles = useAppStore((s) => s.profiles)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const profile = session ? profiles[session.user.id] : undefined
  const access = townChoiceAccessFrom(profile?.postal_code, profile?.town)

  const signOut = async () => {
    if (loading) return
    setLoading(true)
    setError(null)
    try {
      await signOutSession()
    } catch {
      setError('SIGN_OUT_FAILED')
    } finally {
      setLoading(false)
    }
  }

  return { ...access, loading, error, signOut }
}
