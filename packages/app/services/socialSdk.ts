/**
 * Lo que da cada red social al pulsar su botón, en la web.
 *
 * De producción (candado en el manifest). Cada red carga su script solo
 * cuando se pulsa su botón (Legal: no se carga nada de Google, Meta ni Apple
 * a quien no lo pide) y devuelve la credencial que la API comprueba con la
 * red (`km0lab-api` `app/services/social.py`). Aquí no se cree nada de lo
 * que diga la red: solo se entrega.
 *
 * - Google: un código de la ventana de elegir cuenta (Identity Services,
 *   modelo de código, ventana emergente). El servidor lo canjea.
 * - Facebook: testigo de acceso (SDK de JavaScript, ventana emergente).
 * - Apple: credencial firmada y, la primera vez, el nombre (Sign in with
 *   Apple JS, ventana emergente). Lleva siempre el «nonce» del intento.
 *
 * Los scripts se pueden cargar antes del clic (`preloadNetworkScripts`),
 * al marcar la casilla de entrar. La ventana de cada red se abre solo al
 * pulsar su botón. Google no usa One Tap ni `prompt()`.
 *
 * SIN COMPROBAR contra las redes de verdad: hacen falta los identificadores
 * de cliente (pasos de Albert en Google, Meta y Apple).
 */
import type { AccessProvider } from '../types/access'

export interface NetworkCredential {
  /** Facebook y Apple. Google manda `code`. */
  credential?: string
  /** Código de la ventana de elegir cuenta de Google. */
  code?: string
  /** Apple da el nombre solo la primera vez, y a la app. */
  firstName?: string | null
  lastName?: string | null
}

/** La persona cerró la ventana de la red: no es un error. */
export class NetworkCancelled extends Error {
  constructor() {
    super('cancelled')
  }
}

const GOOGLE_SCRIPT = 'https://accounts.google.com/gsi/client'
const FACEBOOK_SCRIPT = 'https://connect.facebook.net/es_ES/sdk.js'
const APPLE_SCRIPT =
  'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/es_ES/appleid.auth.js'
const FACEBOOK_GRAPH_VERSION = 'v27.0'

const loading = new Map<string, Promise<void>>()
const ready = new Set<string>()

/** Carga un script de la red una sola vez, cuando hace falta. */
const loadScript = (src: string): Promise<void> => {
  if (ready.has(src)) return Promise.resolve()
  const cached = loading.get(src)
  if (cached) return cached
  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.onload = () => {
      ready.add(src)
      resolve()
    }
    script.onerror = () => {
      loading.delete(src)
      reject(new Error(`No se pudo cargar ${src}`))
    }
    document.head.appendChild(script)
  })
  loading.set(src, promise)
  return promise
}

const scriptOf = (provider: AccessProvider): string => {
  if (provider === 'google') return GOOGLE_SCRIPT
  if (provider === 'facebook') return FACEBOOK_SCRIPT
  return APPLE_SCRIPT
}

// ── Google ────────────────────────────────────────────────────────────
// Ventana de elegir cuenta, siempre: modelo de código con `ux_mode: popup`.
// Sin One Tap y sin `prompt()` (Legal: ninguna red actúa sola).

interface GoogleCodeClient {
  requestCode: () => void
}

interface GoogleOauth2 {
  initCodeClient: (options: {
    client_id: string
    scope: string
    ux_mode: 'popup'
    callback: (response: { code?: string }) => void
    error_callback?: (error: { type?: string }) => void
  }) => GoogleCodeClient
}

const googleWindow = (): GoogleOauth2 | undefined =>
  (window as unknown as { google?: { accounts?: { oauth2?: GoogleOauth2 } } })
    .google?.accounts?.oauth2

const googleCredential = (clientId: string): Promise<NetworkCredential> => {
  const oauth2 = googleWindow()
  if (!oauth2) return Promise.reject(new Error('Google no respondió'))
  return new Promise<NetworkCredential>((resolve, reject) => {
    const client = oauth2.initCodeClient({
      client_id: clientId,
      scope: 'openid email profile',
      ux_mode: 'popup',
      callback: (response) => {
        if (response.code) resolve({ code: response.code })
        else reject(new NetworkCancelled())
      },
      error_callback: (error) => {
        if (error.type === 'popup_closed') reject(new NetworkCancelled())
        else reject(new Error('Google no respondió'))
      },
    })
    // En el mismo gesto del clic, si el script ya está cargado.
    client.requestCode()
  })
}

// ── Facebook ──────────────────────────────────────────────────────────

interface FacebookSdk {
  init: (options: {
    appId: string
    version: string
    cookie?: boolean
    xfbml?: boolean
  }) => void
  login: (
    callback: (response: {
      authResponse?: { accessToken?: string } | null
    }) => void,
    options: { scope: string }
  ) => void
}

let facebookReady: string | null = null

const initFacebook = (appId: string): FacebookSdk => {
  const FB = (window as unknown as { FB?: FacebookSdk }).FB
  if (!FB) throw new Error('Facebook no respondió')
  if (facebookReady !== appId) {
    // Sin cookies de Facebook en nuestro dominio: la sesión es la nuestra.
    FB.init({
      appId,
      version: FACEBOOK_GRAPH_VERSION,
      cookie: false,
      xfbml: false,
    })
    facebookReady = appId
  }
  return FB
}

const facebookCredential = (appId: string): Promise<NetworkCredential> => {
  let FB: FacebookSdk
  try {
    FB = initFacebook(appId)
  } catch (e) {
    return Promise.reject(e)
  }
  return new Promise<NetworkCredential>((resolve, reject) => {
    // Solo nombre y correo (Legal: nada más).
    FB.login(
      (response) => {
        const token = response.authResponse?.accessToken
        if (token) resolve({ credential: token })
        else reject(new NetworkCancelled())
      },
      { scope: 'public_profile,email' }
    )
  })
}

// ── Apple ─────────────────────────────────────────────────────────────

interface AppleIdAuth {
  init: (options: {
    clientId: string
    scope: string
    redirectURI: string
    usePopup: boolean
    nonce?: string
  }) => void
  signIn: () => Promise<{
    authorization?: { id_token?: string }
    user?: { name?: { firstName?: string; lastName?: string } }
  }>
}

const appleCredential = (
  clientId: string,
  nonce?: string
): Promise<NetworkCredential> => {
  const auth = (window as unknown as { AppleID?: { auth?: AppleIdAuth } })
    .AppleID?.auth
  if (!auth) return Promise.reject(new Error('Apple no respondió'))
  auth.init({
    clientId,
    scope: 'name email',
    // La misma página: con ventana emergente, Apple devuelve el resultado
    // aquí. Es la dirección de retorno dada de alta en Apple.
    redirectURI: `${window.location.origin}/login`,
    usePopup: true,
    nonce,
  })
  return auth
    .signIn()
    .then((result) => {
      const credential = result.authorization?.id_token
      if (!credential) throw new NetworkCancelled()
      return {
        credential,
        firstName: result.user?.name?.firstName ?? null,
        lastName: result.user?.name?.lastName ?? null,
      }
    })
    .catch((e: unknown) => {
      const code = (e as { error?: unknown } | null)?.error
      if (
        e instanceof NetworkCancelled ||
        code === 'popup_closed_by_user' ||
        code === 'user_cancelled_authorize'
      ) {
        throw new NetworkCancelled()
      }
      throw e
    })
}

const openNetwork = (
  provider: AccessProvider,
  clientId: string,
  nonce?: string
): Promise<NetworkCredential> => {
  if (provider === 'google') return googleCredential(clientId)
  if (provider === 'facebook') return facebookCredential(clientId)
  return appleCredential(clientId, nonce)
}

/**
 * Carga los scripts de las redes encendidas, sin abrir ninguna ventana.
 * Si `stillWanted` pasa a falso (la casilla se desmarcó), no se carga nada más.
 */
export const preloadNetworkScripts = (
  providers: { provider: AccessProvider; clientId: string }[],
  stillWanted: () => boolean = () => true
): void => {
  for (const item of providers) {
    if (!stillWanted()) return
    void loadScript(scriptOf(item.provider))
      .then(() => {
        if (!stillWanted()) return
        if (item.provider === 'facebook') initFacebook(item.clientId)
      })
      .catch(() => {
        // El clic lo reintentará y, si sigue sin cargar, enseña el fallo.
      })
  }
}

/**
 * Lo que entrega la red, o `NetworkCancelled` si la persona cerró.
 * Si el script ya está cargado, la ventana se abre en este mismo turno
 * (el clic); si no, se carga antes y el navegador puede bloquearla.
 */
export const getNetworkCredential = (
  provider: AccessProvider,
  clientId: string,
  nonce?: string
): Promise<NetworkCredential> => {
  const src = scriptOf(provider)
  if (ready.has(src)) return openNetwork(provider, clientId, nonce)
  return loadScript(src).then(() => openNetwork(provider, clientId, nonce))
}
