import { useEffect } from 'react'

import { holdNetworkScripts } from '../services/socialAccess'

import { useAccessConsent as useAccessConsentUi } from './use-access-consent'

/**
 * La casilla de entrar, y la carga de las redes al marcarla.
 *
 * El hook del porte solo impide pulsar sin marcar, y el porte lo
 * sobrescribe. Este es el que usa la App: al marcar carga los scripts de
 * las redes encendidas; al desmarcar no carga nada más. La ventana de
 * cada red se abre al pulsar su botón.
 */
export const useAccessConsent = (accepted: boolean) => {
  useEffect(() => {
    if (!accepted) return undefined
    return holdNetworkScripts()
  }, [accepted])
  return useAccessConsentUi(accepted)
}
