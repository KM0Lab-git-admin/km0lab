/**
 * i18nProd — claves de traduccion propias de PRODUCCION.
 *
 * `utils/i18n.ts` es propiedad de Lovable: `pnpm sync:lovable` lo
 * sobrescribe entero en cada ronda. Las claves que solo existen en
 * produccion (comercios reales, horarios, categorias, escaner nativo,
 * tipos de accion de puntos del backend) desaparecian en cada sync.
 *
 * Por eso viven aqui: este archivo esta en `locked` dentro de
 * `scripts/lovable-manifest.json` y el sync nunca lo toca. El barrel
 * `utils/index.ts` reexporta desde aqui `t` y `TKey` ya fusionados, de
 * modo que los consumidores siguen importando lo mismo de '@km0lab/app'.
 *
 * Para anadir una clave: si la usa una pantalla que Lovable maqueta, va
 * en Lovable y llega por sync. Si la usa codigo que solo existe en
 * produccion, va aqui.
 */

import { t as tBase, type Lang, type TKey as TKeyBase } from './i18n'

// El nombre de cada red, del diccionario de Lovable: lo usan los avisos del
// acceso (`utils/accessNotice`), que el porte apunta aquí.
export { networkName } from './i18n'

/** Reexportado para los tipos que el porte trae de Lovable. */
export type { Lang }

type Dict = Record<Lang, string>

const EMPTY: Dict = { ca: '', es: '', en: '' }

const DP = {
  // ── Avisos de maqueta ──────────────────────────────────────────────
  // Lovable enseña en sus pantallas que los datos son de ejemplo. En
  // producción todo sale de la API, así que estos avisos quedan vacíos.
  'account.demo': EMPTY,
  'account.sheet.demo': EMPTY,
  'catalog.sample': EMPTY,
  'business.success.mock_note': EMPTY,
  'business.email.access_hint': EMPTY,
  // ── Textos que producción dice distinto que la maqueta ─────────────
  'postal.placeholder': { ca: '00000', es: '00000', en: '00000' } as Dict,
  'postal.demo_hint': {
    ca: 'Per a la demostració, escriu 00000 i tria la població.',
    es: 'Para la demostración, escribe 00000 y elige la población.',
    en: 'For the demo, type 00000 and choose the town.',
  } as Dict,
  // Pantalla «actualiza la app» (docs/VERSIONES.md). Es de producción.
  'update.title': {
    ca: "Cal actualitzar l'app",
    es: 'Hay que actualizar la app',
    en: 'Please update the app',
  } as Dict,
  'update.body': {
    ca: 'Aquesta versió ja no és compatible. Actualitza-la des de la botiga per continuar.',
    es: 'Esta versión ya no es compatible. Actualízala desde la tienda para continuar.',
    en: 'This version is no longer supported. Update it from the store to continue.',
  } as Dict,
  'update.body_web': {
    ca: 'Hi ha una versió nova. Torna a carregar la pàgina per continuar.',
    es: 'Hay una versión nueva. Vuelve a cargar la página para continuar.',
    en: 'There is a new version. Reload the page to continue.',
  } as Dict,
  'update.cta': {
    ca: 'Actualitzar',
    es: 'Actualizar',
    en: 'Update',
  } as Dict,
  'update.cta_web': {
    ca: 'Tornar a carregar',
    es: 'Volver a cargar',
    en: 'Reload',
  } as Dict,
  // La maqueta fija «100 puntos»; cada municipio configura los suyos y la
  // cifra real ya sale en grande en el mismo aviso.
  'home.welcome.points': {
    ca: 'Has guanyat els teus punts de benvinguda',
    es: 'Has ganado tus puntos de bienvenida',
    en: 'You earned your welcome points',
  } as Dict,
  'postal.error_connection': {
    ca: 'No hem pogut comprovar el codi postal. Torna-ho a provar.',
    es: 'No hemos podido comprobar el código postal. Vuelve a intentarlo.',
    en: 'We could not check the postal code. Please try again.',
  } as Dict,
  // ── Acceso y verificación: pantallas de producción ─────────────────
  // Login y CheckEmail tienen candado y hablan de un correo real; la
  // maqueta cambió estos textos para avisar de que allí es simulado.
  'login.subtitle': {
    ca: "T'enviarem un codi al teu correu",
    es: 'Te enviaremos un código a tu correo',
    en: "We'll send a code to your email",
  } as Dict,
  'login.submitting': {
    ca: 'Enviant codi…',
    es: 'Enviando código…',
    en: 'Sending code…',
  } as Dict,
  'login.toast_sent': {
    ca: "T'hem enviat un codi per correu",
    es: 'Te hemos enviado un código por email',
    en: "We've sent you a code by email",
  } as Dict,
  'otp.title': {
    ca: 'Revisa el teu correu',
    es: 'Revisa tu correo',
    en: 'Check your email',
  } as Dict,
  'otp.subtitle': {
    ca: 'Hem enviat un codi de 6 dígits a',
    es: 'Hemos enviado un código de 6 dígitos a',
    en: 'We sent a 6-digit code to',
  } as Dict,
  'otp.resend': {
    ca: 'Reenviar codi',
    es: 'Reenviar código',
    en: 'Resend code',
  } as Dict,
  'otp.resending': {
    ca: 'Reenviant…',
    es: 'Reenviando…',
    en: 'Resending…',
  } as Dict,
  'otp.resend_in': {
    ca: 'Reenviar codi en',
    es: 'Reenviar código en',
    en: 'Resend code in',
  } as Dict,
  'otp.toast_resent': {
    ca: 'Codi reenviat',
    es: 'Código reenviado',
    en: 'Code resent',
  } as Dict,
  // Cada motivo de fallo al entrar tiene su mensaje (services/auth.ts).
  'otp.toast_expired': {
    ca: "Aquest codi ha caducat. Demana'n un de nou.",
    es: 'Este código ha caducado. Pide uno nuevo.',
    en: 'This code has expired. Request a new one.',
  } as Dict,
  'otp.toast_too_many': {
    ca: 'Massa intents. Espera uns minuts i demana un codi nou.',
    es: 'Demasiados intentos. Espera unos minutos y pide un código nuevo.',
    en: 'Too many attempts. Wait a few minutes and request a new code.',
  } as Dict,
  // El servidor dice cuánto falta (límite por conexión o por correo).
  'otp.toast_too_many_wait': {
    ca: 'Massa intents. Podràs tornar-ho a provar d’aquí a {minutes} min.',
    es: 'Demasiados intentos. Podrás volver a probar dentro de {minutes} min.',
    en: 'Too many attempts. You can try again in {minutes} min.',
  } as Dict,
  // Solo con las cuentas de código fijo (demostración y pruebas).
  'otp.demo_hint': {
    ca: 'Compte de demostració: fes servir el codi 123456.',
    es: 'Cuenta de demostración: usa el código 123456.',
    en: 'Demo account: use the code 123456.',
  } as Dict,
  'otp.toast_offline': {
    ca: 'Sense connexió. Comprova la xarxa i torna-ho a provar.',
    es: 'Sin conexión. Comprueba la red e inténtalo de nuevo.',
    en: 'No connection. Check your network and try again.',
  } as Dict,
  // Vale igual para un fallo pasajero que para el cupo de envíos agotado:
  // no promete «unos minutos».
  'otp.toast_send_failed': {
    ca: 'Ara mateix no podem enviar correus. Prova-ho més tard.',
    es: 'Ahora mismo no podemos enviar correos. Prueba más tarde.',
    en: 'We can’t send emails right now. Please try later.',
  } as Dict,
  'otp.toast_error': {
    ca: "Alguna cosa ha fallat. Torna-ho a provar d'aquí a una estona.",
    es: 'Algo ha fallado. Inténtalo de nuevo dentro de un rato.',
    en: 'Something went wrong. Please try again in a while.',
  } as Dict,
  'login.scan_pending': {
    ca: 'Entra i sumarem els punts de la teva visita',
    es: 'Entra y sumaremos los puntos de tu visita',
    en: "Sign in and we'll add the points for your visit",
  } as Dict,
  // La regla real no es «una sola vez»: cada comercio vuelve a dar puntos
  // pasado el tiempo de espera del municipio (30 días por defecto).
  'scanner.error.ja_visitat.subtitle': {
    ca: 'Ja has sumat els punts de {nom}. Hi podràs tornar a sumar a partir del {data}. Mentrestant, mira les seves promocions!',
    es: 'Ya has sumado los puntos de {nom}. Podrás volver a sumar aquí a partir del {data}. Mientras tanto, ¡mira sus promociones!',
    en: "You've already earned {nom}'s points. You can earn here again from {data}. Meanwhile, check its promotions!",
  } as Dict,
  'scanner.error.ja_visitat.subtitle_once': {
    ca: 'Ja has sumat els punts de {nom}. Cada comerç dona punts un sol cop. Mentrestant, mira les seves promocions!',
    es: 'Ya has sumado los puntos de {nom}. Cada comercio da puntos una sola vez. Mientras tanto, ¡mira sus promociones!',
    en: "You've already earned {nom}'s points. Each shop gives points only once. Meanwhile, check its promotions!",
  } as Dict,
  'demo.notice.account_is_real': {
    ca: 'Aquest compte ja és de {town}: t’hi portem. Per provar la demostració, entra amb un altre correu.',
    es: 'Esta cuenta ya es de {town}: te llevamos allí. Para probar la demostración, entra con otro correo.',
    en: 'This account already belongs to {town}: taking you there. To try the demo, sign in with another email.',
  } as Dict,
  'demo.notice.left_demo': {
    ca: 'Ja ets de {town}. Els punts de la demostració no compten: comences amb els de benvinguda.',
    es: 'Ya eres de {town}. Los puntos de la demostración no cuentan: empiezas con los de bienvenida.',
    en: 'You now belong to {town}. Demo points do not count: you start with the welcome ones.',
  } as Dict,
  'demo.leave.title': {
    ca: 'Aquest compte és de la demo',
    es: 'Esta cuenta es de la demo',
    en: 'This is a demo account',
  } as Dict,
  'demo.leave.body': {
    ca: 'Si entres a {town}, passarà a ser el teu compte de veí i començarà de zero: els punts i els premis de la demostració no t’hi acompanyen. No es pot desfer.',
    es: 'Si entras en {town}, pasará a ser tu cuenta de vecino y empezará de cero: los puntos y los premios de la demostración no te acompañan. No se puede deshacer.',
    en: 'If you enter {town}, it becomes your resident account and starts over: demo points and rewards do not come with you. This cannot be undone.',
  } as Dict,
  'demo.leave.confirm': {
    ca: 'Seguir',
    es: 'Seguir',
    en: 'Continue',
  } as Dict,
  'demo.leave.stay': {
    ca: 'Tornar a la demo',
    es: 'Volver a la demo',
    en: 'Back to the demo',
  } as Dict,
  'demo.leave.failed': {
    ca: 'No hem pogut canviar el compte. Torna-ho a provar.',
    es: 'No hemos podido cambiar la cuenta. Inténtalo de nuevo.',
    en: 'We could not change the account. Please try again.',
  } as Dict,
  'demo.notice.real_account_blocked': {
    ca: 'Has entrat amb un compte de {town}. Per provar la demostració, tanca la sessió i entra amb un altre correu.',
    es: 'Has entrado con una cuenta de {town}. Para probar la demostración, cierra la sesión y entra con otro correo.',
    en: 'You are signed in with an account from {town}. To try the demo, sign out and use another email.',
  } as Dict,
  // Textos de Legal, versión 2 del 28-11-2026
  // (Docs/marketing/piloto/legal/consentimiento-alta.md). La casilla no habla
  // de la edad: los 14 años están en las condiciones.
  // Los enlaces van como [texto](/ruta) y los pinta `LegalLine`.
  'legal.accept.label': {
    ca: 'Accepto les [condicions del pilot](/condicions).',
    es: 'Acepto las [condiciones del piloto](/condicions).',
    en: 'I accept the [pilot terms](/condicions).',
  } as Dict,
  'legal.accept.info': {
    ca: 'KM0 LAB tracta les teves dades per gestionar el teu compte i els teus punts. L’entitat que impulsa el pilot les veu per gestionar-lo. Pots consultar-les, corregir-les o esborrar-les quan vulguis. Més informació a la [política de privacitat](/privacitat).',
    es: 'KM0 LAB trata tus datos para gestionar tu cuenta y tus puntos. La entidad que impulsa el piloto los ve para gestionarlo. Puedes consultarlos, corregirlos o borrarlos cuando quieras. Más información en la [política de privacidad](/privacitat).',
    en: 'KM0 LAB processes your data to manage your account and your points. The organisation promoting the pilot can see it to manage the pilot. You can access, correct or delete it at any time. More information in the [privacy policy](/privacitat).',
  } as Dict,
  'legal.accept.error': {
    ca: 'Has d’acceptar les condicions per continuar.',
    es: 'Tienes que aceptar las condiciones para continuar.',
    en: 'You need to accept the terms to continue.',
  } as Dict,
  'legal.terms.title': {
    ca: 'Condicions del pilot',
    es: 'Condiciones del piloto',
    en: 'Pilot terms',
  } as Dict,
  'legal.privacy.title': {
    ca: 'Política de privacitat',
    es: 'Política de privacidad',
    en: 'Privacy policy',
  } as Dict,
  // «Antes de continuar» (apartado 2): quien ya tenía cuenta.
  'legal.gate.title': {
    ca: 'Abans de continuar',
    es: 'Antes de continuar',
    en: 'Before you continue',
  } as Dict,
  'legal.gate.body': {
    ca: 'Hem publicat les condicions del pilot i la política de privacitat. Llegeix-les i accepta-les per seguir fent servir l’App.',
    es: 'Hemos publicado las condiciones del piloto y la política de privacidad. Léelas y acéptalas para seguir usando la App.',
    en: 'We have published the pilot terms and the privacy policy. Please read and accept them to keep using the App.',
  } as Dict,
  'legal.gate.cta': {
    ca: 'Continuar',
    es: 'Continuar',
    en: 'Continue',
  } as Dict,
  'legal.gate.leave': {
    ca: 'No vull continuar: esborrar el meu compte',
    es: 'No quiero continuar: borrar mi cuenta',
    en: 'I don’t want to continue: delete my account',
  } as Dict,
  'legal.gate.error': {
    ca: 'No ho hem pogut desar. Torna-ho a provar.',
    es: 'No hemos podido guardarlo. Inténtalo de nuevo.',
    en: 'We could not save it. Please try again.',
  } as Dict,
  'otp.footer_hint': {
    ca: 'No el trobes? Mira a la carpeta de spam o promocions.',
    es: '¿No lo encuentras? Mira en spam o promociones.',
    en: "Can't find it? Check spam or promotions.",
  } as Dict,
  'home.demo.badge': {
    ca: 'Mode demo',
    es: 'Modo demo',
    en: 'Demo mode',
  } as Dict,
  'merchant.day.friday': {
    ca: 'Divendres',
    es: 'Viernes',
    en: 'Friday',
  } as Dict,
  'merchant.day.monday': { ca: 'Dilluns', es: 'Lunes', en: 'Monday' } as Dict,
  'merchant.day.saturday': {
    ca: 'Dissabte',
    es: 'Sábado',
    en: 'Saturday',
  } as Dict,
  'merchant.day.sunday': {
    ca: 'Diumenge',
    es: 'Domingo',
    en: 'Sunday',
  } as Dict,
  'merchant.day.thursday': {
    ca: 'Dijous',
    es: 'Jueves',
    en: 'Thursday',
  } as Dict,
  'merchant.day.tuesday': {
    ca: 'Dimarts',
    es: 'Martes',
    en: 'Tuesday',
  } as Dict,
  'merchant.day.wednesday': {
    ca: 'Dimecres',
    es: 'Miércoles',
    en: 'Wednesday',
  } as Dict,
  'merchant.hours.closed': {
    ca: 'Tancat',
    es: 'Cerrado',
    en: 'Closed',
  } as Dict,
  'merchant.info.week': {
    ca: 'Horari setmanal',
    es: 'Horario semanal',
    en: 'Weekly hours',
  } as Dict,
  'merchant.status.not_scanned': {
    ca: 'Encara no visitat',
    es: 'Aún no visitado',
    en: 'Not visited yet',
  } as Dict,
  'merchant.status.scanned': {
    ca: 'Ja escanejat',
    es: 'Ya escaneado',
    en: 'Already scanned',
  } as Dict,
  'merchants.card.not_scanned': {
    ca: 'Encara no escanejat',
    es: 'Aún no escaneado',
    en: 'Not scanned',
  } as Dict,
  'merchants.card.scanned': {
    ca: 'Ja escanejat',
    es: 'Ya escaneado',
    en: 'Scanned',
  } as Dict,
  'merchants.scan_filter.all': { ca: 'Tots', es: 'Todos', en: 'All' } as Dict,
  'merchants.scan_filter.pending': {
    ca: 'Pendents',
    es: 'Pendientes',
    en: 'Pending',
  } as Dict,
  'merchants.scan_filter.scanned': {
    ca: 'Escanejats',
    es: 'Escaneados',
    en: 'Scanned',
  } as Dict,
  'points.actions.custom.description': {
    ca: 'Respon una enquesta breu sobre el programa KM0 LAB.',
    es: 'Responde una encuesta breve sobre el programa KM0 LAB.',
    en: 'Answer a short survey about the KM0 LAB programme.',
  } as Dict,
  'points.actions.custom.title': {
    ca: 'Enquesta de satisfacció',
    es: 'Encuesta de satisfacción',
    en: 'Satisfaction survey',
  } as Dict,
  'points.actions.event.description': {
    ca: 'Inscriu-te a les activitats oficials de la Festa Major.',
    es: 'Inscríbete a las actividades oficiales de la Festa Major.',
    en: 'Sign up for official Festa Major activities.',
  } as Dict,
  'points.actions.event.title': {
    ca: 'Inscripció a la Festa Major',
    es: 'Inscripción a la Festa Major',
    en: 'Sign up for the Festa Major',
  } as Dict,
  'points.actions.qr_scan.description': {
    ca: "Bonificació la primera vegada que s'escaneja un QR de comerç.",
    es: 'Bonificación la primera vez que se escanea un QR de comercio.',
    en: 'Bonus the first time a shop QR is scanned.',
  } as Dict,
  'points.actions.qr_scan.title': {
    ca: "Primer escaneig d'un comerç",
    es: 'Primer escaneo de un comercio',
    en: 'First shop scan',
  } as Dict,
  'points.actions.type.custom': {
    ca: 'Enquesta',
    es: 'Encuesta',
    en: 'Survey',
  } as Dict,
  'points.actions.type.event': {
    ca: 'Inscripció a esdeveniment',
    es: 'Inscripción a evento',
    en: 'Event sign-up',
  } as Dict,
  'points.actions.type.qr_scan': {
    ca: "Escaneig d'un comerç",
    es: 'Escaneo de un comercio',
    en: 'Shop scan',
  } as Dict,
  'points.actions.type.web_signup': {
    ca: 'Registre web',
    es: 'Registro web',
    en: 'Web sign-up',
  } as Dict,
  'points.actions.web_signup.description': {
    ca: 'Rep les novetats del teu ajuntament al correu.',
    es: 'Recibe las novedades de tu ayuntamiento en el correo.',
    en: 'Get the latest news from your town hall by email.',
  } as Dict,
  'points.actions.web_signup.title': {
    ca: 'Registre al butlletí municipal',
    es: 'Registro al boletín municipal',
    en: 'Sign up to the municipal newsletter',
  } as Dict,
  'points.actions.invite_person.title': {
    ca: 'Invitació de veí',
    es: 'Invitación de vecino',
    en: 'Neighbour invitation',
  } as Dict,
  'points.actions.invite_person.description': {
    ca: "Alta d'un veí completada des d'una invitació",
    es: 'Alta de un vecino completada desde una invitación',
    en: 'Completed neighbour signup from an invitation',
  } as Dict,
  'points.actions.invite_business.title': {
    ca: 'Invitació de comerç',
    es: 'Invitación de comercio',
    en: 'Shop invitation',
  } as Dict,
  'points.actions.invite_business.description': {
    ca: "Alta d'un comerç completada des d'una invitació",
    es: 'Alta de un comercio completada desde una invitación',
    en: 'Completed shop signup from an invitation',
  } as Dict,
  'points.actions.type.invite_person': {
    ca: 'Invitació',
    es: 'Invitación',
    en: 'Invitation',
  } as Dict,
  'points.actions.type.invite_business': {
    ca: 'Invitació comerç',
    es: 'Invitación comercio',
    en: 'Shop invitation',
  } as Dict,
  'rewards.scope.all': {
    ca: 'Tots els comerços adherits',
    es: 'Todos los comercios adheridos',
    en: 'All member shops',
  } as Dict,
  'rewards.scope.shops': {
    ca: '{n} comerços adherits',
    es: '{n} comercios adheridos',
    en: '{n} member shops',
  } as Dict,
  'rewards.status.need_register': {
    ca: "Registra't per bescanviar",
    es: 'Regístrate para canjear',
    en: 'Sign up to redeem',
  } as Dict,
  'scanner.camera.permission_denied': {
    ca: 'Cal permís de càmera per escanejar. Activa’l al navegador o puja una imatge del QR.',
    es: 'Se necesita permiso de cámara para escanear. Actívalo en el navegador o sube una imagen del QR.',
    en: 'Camera permission is needed to scan. Enable it in your browser or upload a QR image.',
  } as Dict,
  'scanner.camera.unavailable': {
    ca: 'No hem trobat cap càmera. Pots pujar una imatge del QR del comerç.',
    es: 'No hemos encontrado ninguna cámara. Puedes subir una imagen del QR del comercio.',
    en: 'No camera found. You can upload an image of the shop QR.',
  } as Dict,
  'scanner.confirmation.history': {
    ca: 'Veure historial',
    es: 'Ver historial',
    en: 'View history',
  } as Dict,
  'scanner.deeplink.invalid': {
    ca: 'El codi del enllaç no és vàlid.',
    es: 'El código del enlace no es válido.',
    en: 'The link code is invalid.',
  } as Dict,
  'scanner.upload.cta': {
    ca: 'Pujar imatge',
    es: 'Subir imagen',
    en: 'Upload image',
  } as Dict,
  'scanner.upload.hint': {
    ca: 'O arrossega una foto del QR del comerç',
    es: 'O arrastra una foto del QR del comercio',
    en: 'Or drag a photo of the shop QR',
  } as Dict,
  'shopCategories.bakery': {
    ca: 'Fleca',
    es: 'Panadería',
    en: 'Bakery',
  } as Dict,
  'shopCategories.bar': { ca: 'Bar', es: 'Bar', en: 'Bar' } as Dict,
  'shopCategories.bookstore': {
    ca: 'Llibreria',
    es: 'Librería',
    en: 'Bookstore',
  } as Dict,
  'shopCategories.butcher': {
    ca: 'Carnisseria',
    es: 'Carnicería',
    en: 'Butcher',
  } as Dict,
  'shopCategories.cafe': { ca: 'Cafè', es: 'Café', en: 'Café' } as Dict,
  'shopCategories.clothing': {
    ca: 'Roba',
    es: 'Ropa',
    en: 'Clothing',
  } as Dict,
  'shopCategories.fishmonger': {
    ca: 'Peixateria',
    es: 'Pescadería',
    en: 'Fishmonger',
  } as Dict,
  'shopCategories.food': {
    ca: 'Alimentació',
    es: 'Alimentación',
    en: 'Food',
  } as Dict,
  'shopCategories.greengrocer': {
    ca: 'Fruiteria',
    es: 'Frutería',
    en: 'Greengrocer',
  } as Dict,
  'shopCategories.hairdresser': {
    ca: 'Perruqueria',
    es: 'Peluquería',
    en: 'Hairdresser',
  } as Dict,
  'shopCategories.other': { ca: 'Altres', es: 'Otros', en: 'Other' } as Dict,
  'shopCategories.pharmacy': {
    ca: 'Farmàcia',
    es: 'Farmacia',
    en: 'Pharmacy',
  } as Dict,
  'shopCategories.restaurant': {
    ca: 'Restaurant',
    es: 'Restaurante',
    en: 'Restaurant',
  } as Dict,
  'shopCategories.services': {
    ca: 'Serveis',
    es: 'Servicios',
    en: 'Services',
  } as Dict,
  'points.overlay.earned': {
    ca: 'Has guanyat punts!',
    es: '¡Has ganado puntos!',
    en: 'You earned points!',
  } as Dict,
  'points.overlay.cta': {
    ca: 'Genial!',
    es: '¡Genial!',
    en: 'Great!',
  } as Dict,
  'points.overlay.welcome': {
    ca: 'Benvingut!',
    es: '¡Bienvenido!',
    en: 'Welcome!',
  } as Dict,
  'points.overlay.signup': {
    ca: 'Per registrar-te a KM0 LAB',
    es: 'Por registrarte en KM0 LAB',
    en: 'For signing up to KM0 LAB',
  } as Dict,
  'points.history.type.invite_person': {
    ca: 'Invitació de veí',
    es: 'Invitación de vecino',
    en: 'Neighbour invitation',
  } as Dict,
  'points.history.type.invite_business': {
    ca: 'Invitació de comerç',
    es: 'Invitación de comercio',
    en: 'Business invitation',
  } as Dict,
  'points.history.load_error': {
    ca: "No s'ha pogut carregar l'historial de punts.",
    es: 'No se ha podido cargar el historial de puntos.',
    en: 'Could not load points history.',
  } as Dict,
  'redemptions.mock.badge': {
    ca: 'MOCK',
    es: 'MOCK',
    en: 'MOCK',
  } as Dict,
  'rewards.load_error': {
    ca: "No s'han pogut carregar els premis del municipi.",
    es: 'No se han podido cargar los premios del municipio.',
    en: "Could not load this town's rewards.",
  } as Dict,
  'demo.qr.title': {
    ca: 'Completa la demo',
    es: 'Completa la demo',
    en: 'Complete the demo',
  } as Dict,
  'demo.video.title': {
    ca: 'La demo en cinc passos',
    es: 'La demo en cinco pasos',
    en: 'The demo in five steps',
  } as Dict,
  'demo.video.step1': {
    ca: "Registra't",
    es: 'Regístrate',
    en: 'Sign up',
  } as Dict,
  'demo.video.step2': {
    ca: 'Escaneja 3 comerços',
    es: 'Escanea 3 comercios',
    en: 'Scan 3 shops',
  } as Dict,
  'demo.video.step3': {
    ca: 'Convida un amic',
    es: 'Invita a un amigo',
    en: 'Invite a friend',
  } as Dict,
  'demo.video.step4': {
    ca: 'Convida un comerç',
    es: 'Invita a un comercio',
    en: 'Invite a shop',
  } as Dict,
  'demo.video.step5': {
    ca: 'Respon el qüestionari',
    es: 'Responde el cuestionario',
    en: 'Answer the survey',
  } as Dict,
  'demo.complete.now': {
    ca: 'El teu pròxim pas: {step}',
    es: 'Tu próximo paso: {step}',
    en: 'Your next step: {step}',
  } as Dict,
  'demo.step.register': {
    ca: "Registra't · 50",
    es: 'Regístrate · 50',
    en: 'Sign up · 50',
  } as Dict,
  'demo.step.scan': {
    ca: 'Escaneja 3 comerços · 100',
    es: 'Escanea 3 comercios · 100',
    en: 'Scan 3 shops · 100',
  } as Dict,
  'demo.step.friend': {
    ca: 'Convida un amic · 50',
    es: 'Invita a un amigo · 50',
    en: 'Invite a friend · 50',
  } as Dict,
  'demo.step.shop': {
    ca: 'Convida un comerç · 50',
    es: 'Invita a un comercio · 50',
    en: 'Invite a shop · 50',
  } as Dict,
  'demo.step.survey': {
    ca: 'Respon el qüestionari · 200',
    es: 'Responde el cuestionario · 200',
    en: 'Answer the survey · 200',
  } as Dict,
  'demo.step.register_go': {
    ca: 'Crear compte',
    es: 'Crear cuenta',
    en: 'Create account',
  } as Dict,
  'demo.step.share': {
    ca: 'Compartir',
    es: 'Compartir',
    en: 'Share',
  } as Dict,
  'demo.step.answer': {
    ca: 'Respondre',
    es: 'Responder',
    en: 'Answer',
  } as Dict,
  'demo.guest_first': {
    ca: "Registra't primer",
    es: 'Regístrate primero',
    en: 'Sign up first',
  } as Dict,
  'demo.scan.explain': {
    ca: 'En un comerç de veritat escanejaries amb la càmera el QR que té al taulell. Aquí, a la demo, prem «Escanejar».',
    es: 'En un comercio de verdad escanearías con la cámara el QR que tiene en el mostrador. Aquí, en la demo, pulsa «Escanear».',
    en: 'In a real shop you would scan the counter QR with the camera. Here, in the demo, tap “Scan”.',
  } as Dict,
  'demo.scan.count': {
    ca: '{n} de {total}',
    es: '{n} de {total}',
    en: '{n} of {total}',
  } as Dict,
  'demo.qrs.link': {
    ca: 'Veure els 3 QR',
    es: 'Ver los 3 QR',
    en: 'See the 3 QR codes',
  } as Dict,
  'demo.qrs.title': {
    ca: 'Els 3 QR de la demo',
    es: 'Los 3 QR de la demo',
    en: 'The 3 demo QR codes',
  } as Dict,
  'demo.qrs.hint': {
    ca: 'Obre la càmera del mòbil i enfoca un codi',
    es: 'Abre la cámara del móvil y enfoca un código',
    en: 'Open the phone camera and point it at a code',
  } as Dict,
  'demo.bases': {
    ca: 'Bases',
    es: 'Bases',
    en: 'Rules',
  } as Dict,
  'demo.bases.title': {
    ca: 'Camiseta KM0 LAB per completar la demo',
    es: 'Camiseta KM0 LAB por completar la demo',
    en: 'KM0 LAB t-shirt for completing the demo',
  } as Dict,
  'demo.bases.body': {
    ca: "1. Qui ho organitza. Albert Malleu Poch (KM0 LAB), amb domicili al Carrer del Mar 65, local baix, 08380 Malgrat de Mar, i correu info@km0lab.com.\n2. Qui hi pot participar. Qualsevol persona de 14 anys o més resident a Espanya.\n3. Com es participa. Cal completar la demostració de l'app KM0 LAB: registrar-se, escanejar tres comerços, convidar un amic, convidar un comerç i respondre el qüestionari.\n4. El premi. Qui ho completi tot rep una camiseta gratuïta, enviada a l'adreça que indiqui.\n5. Quantes n'hi ha. 10 camisetes. Quan s'acabin, s'acaba la promoció.\n6. Un premi per persona i per adreça.\n7. Dates. La promoció va del [__] al [__].\n8. No es canvia per diners.\n9. KM0 LAB pot anul·lar una participació fraudulenta i donar per tancada la promoció.\n10. Privacitat. Les dades es fan servir per enviar la camiseta i per a la relació amb KM0 LAB.",
    es: '1. Quién lo organiza. Albert Malleu Poch (KM0 LAB), con domicilio en la Calle del Mar 65, local bajo, 08380 Malgrat de Mar, y correo info@km0lab.com.\n2. Quién puede participar. Cualquier persona de 14 años o más residente en España.\n3. Cómo se participa. Hay que completar la demostración de la app KM0 LAB: registrarse, escanear tres comercios, invitar a un amigo, invitar a un comercio y responder el cuestionario.\n4. El premio. Quien lo complete todo recibe una camiseta gratis, enviada a la dirección que indique.\n5. Cuántas hay. 10 camisetas. Cuando se acaben, se acaba la promoción.\n6. Un premio por persona y por dirección.\n7. Fechas. La promoción va del [__] al [__].\n8. No se cambia por dinero.\n9. KM0 LAB puede anular una participación fraudulenta y dar por cerrada la promoción.\n10. Privacidad. Los datos se usan para enviar la camiseta y para la relación con KM0 LAB.',
    en: '1. Who organises it. Albert Malleu Poch (KM0 LAB), at Carrer del Mar 65, ground floor, 08380 Malgrat de Mar, email info@km0lab.com.\n2. Who can take part. Anyone aged 14 or over living in Spain.\n3. How to take part. Complete the KM0 LAB app demo: sign up, scan three shops, invite a friend, invite a shop and answer the survey.\n4. The prize. Anyone who finishes gets a free t-shirt, sent to the address they give.\n5. How many. 10 t-shirts. When they run out, the promotion ends.\n6. One prize per person and per address.\n7. Dates. The promotion runs from [__] to [__].\n8. It cannot be exchanged for money.\n9. KM0 LAB may cancel a fraudulent entry and end the promotion.\n10. Privacy. The data is used to send the t-shirt and for the relationship with KM0 LAB.',
  } as Dict,
  'demo.survey.title': {
    ca: 'Qüestionari',
    es: 'Cuestionario',
    en: 'Survey',
  } as Dict,
  'demo.survey.legal': {
    ca: 'Les respostes les fa servir KM0 LAB (Albert Malleu Poch) per millorar la demo. No són obligatòries per acabar-la ni per rebre la samarreta. Més informació a la política de privacitat.',
    es: 'KM0 LAB (Albert Malleu Poch) usa las respuestas para mejorar la demo. No son obligatorias para terminarla ni para recibir la camiseta. Más información en la política de privacidad.',
    en: 'KM0 LAB (Albert Malleu Poch) uses the answers to improve the demo. They are not required to finish it or to receive the t-shirt. More information in the privacy policy.',
  } as Dict,
  'demo.survey.who': {
    ca: 'Qui ets?',
    es: '¿Quién eres?',
    en: 'Who are you?',
  } as Dict,
  'demo.survey.town': {
    ca: 'De quin municipi ets?',
    es: '¿De qué municipio eres?',
    en: 'Which town are you from?',
  } as Dict,
  'demo.survey.rating': {
    ca: "Quina nota li poses a l'app, de l'1 al 5?",
    es: '¿Qué nota le pones a la app, del 1 al 5?',
    en: 'What score do you give the app, from 1 to 5?',
  } as Dict,
  'demo.survey.liked': {
    ca: "Què t'ha agradat més?",
    es: '¿Qué te ha gustado más?',
    en: 'What did you like most?',
  } as Dict,
  'demo.survey.would': {
    ca: 'La faries servir al teu poble?',
    es: '¿La usarías en tu pueblo?',
    en: 'Would you use it in your town?',
  } as Dict,
  'demo.survey.comment': {
    ca: 'Vols afegir alguna cosa?',
    es: '¿Quieres añadir algo?',
    en: 'Anything to add?',
  } as Dict,
  'demo.survey.contact': {
    ca: "Vull que KM0 LAB em contacti per telèfon o per correu per parlar d'això. No és obligatori.",
    es: 'Quiero que KM0 LAB me contacte por teléfono o por correo para hablar de esto. No es obligatorio.',
    en: 'I want KM0 LAB to contact me by phone or email to talk about this. It is not required.',
  } as Dict,
  'demo.survey.phone': {
    ca: 'Telèfon o correu',
    es: 'Teléfono o correo',
    en: 'Phone or email',
  } as Dict,
  'demo.survey.send': {
    ca: 'Enviar',
    es: 'Enviar',
    en: 'Send',
  } as Dict,
  'demo.survey.thanks': {
    ca: 'Gràcies. Ja hem rebut les respostes.',
    es: 'Gracias. Ya hemos recibido las respuestas.',
    en: 'Thanks. We have received the answers.',
  } as Dict,
  'demo.survey.error': {
    ca: "No s'ha pogut enviar. Torna-ho a provar.",
    es: 'No se ha podido enviar. Vuelve a intentarlo.',
    en: 'Could not send. Try again.',
  } as Dict,
  'demo.who.neighbour': {
    ca: 'Un veí o veïna',
    es: 'Un vecino o vecina',
    en: 'A neighbour',
  } as Dict,
  'demo.who.shop': {
    ca: 'Tinc un comerç',
    es: 'Tengo un comercio',
    en: 'I have a shop',
  } as Dict,
  'demo.who.council': {
    ca: 'Treballo a un ajuntament',
    es: 'Trabajo en un ayuntamiento',
    en: 'I work at a town council',
  } as Dict,
  'demo.who.association': {
    ca: "Soc d'una associació de comerciants",
    es: 'Soy de una asociación de comerciantes',
    en: 'I belong to a shopkeepers’ association',
  } as Dict,
  'demo.who.other': {
    ca: 'Una altra cosa',
    es: 'Otra cosa',
    en: 'Something else',
  } as Dict,
  'demo.liked.agenda': {
    ca: "L'agenda i les notícies del poble",
    es: 'La agenda y las noticias del pueblo',
    en: 'The town diary and news',
  } as Dict,
  'demo.liked.shops': {
    ca: 'Els comerços i les seves ofertes',
    es: 'Los comercios y sus ofertas',
    en: 'The shops and their offers',
  } as Dict,
  'demo.liked.points': {
    ca: 'Sumar punts escanejant',
    es: 'Sumar puntos escaneando',
    en: 'Earning points by scanning',
  } as Dict,
  'demo.liked.prizes': {
    ca: 'Els premis',
    es: 'Los premios',
    en: 'The prizes',
  } as Dict,
  'demo.liked.nothing': {
    ca: 'Res en especial',
    es: 'Nada en especial',
    en: 'Nothing in particular',
  } as Dict,
  'demo.would.yes': {
    ca: 'Sí',
    es: 'Sí',
    en: 'Yes',
  } as Dict,
  'demo.would.maybe': {
    ca: 'Potser',
    es: 'Quizá',
    en: 'Maybe',
  } as Dict,
  'demo.would.no': {
    ca: 'No',
    es: 'No',
    en: 'No',
  } as Dict,
  'demo.done.title': {
    ca: 'Has completat la demo!',
    es: '¡Has completado la demo!',
    en: 'You have completed the demo!',
  } as Dict,
  'demo.done.body': {
    ca: 'Ja tens els punts per a la samarreta.',
    es: 'Ya tienes los puntos para la camiseta.',
    en: 'You now have the points for the t-shirt.',
  } as Dict,
  'demo.done.go': {
    ca: 'Demanar la samarreta',
    es: 'Pedir la camiseta',
    en: 'Request the t-shirt',
  } as Dict,
  'demo.done.sold_out': {
    ca: "S'han acabat les samarretes.",
    es: 'Se han acabado las camisetas.',
    en: 'The t-shirts have run out.',
  } as Dict,
  'rewards.later_town': {
    ca: 'Disponible quan el programa arribi al teu poble',
    es: 'Disponible cuando el programa llegue a tu pueblo',
    en: 'Available when the programme reaches your town',
  } as Dict,
  'redeem_ship.legal': {
    ca: "Necessitem la teva adreça i la talla només per enviar-te la camiseta. Les esborrem 3 mesos després de l'entrega.",
    es: 'Necesitamos tu dirección y tu talla solo para enviarte la camiseta. Las borramos 3 meses después de la entrega.',
    en: 'We need your address and size only to send you the t-shirt. We delete them 3 months after delivery.',
  } as Dict,
  'redeem_ship.name': {
    ca: 'Nom i cognoms',
    es: 'Nombre y apellidos',
    en: 'Full name',
  } as Dict,
  'redeem_ship.address': {
    ca: 'Adreça postal',
    es: 'Dirección postal',
    en: 'Postal address',
  } as Dict,
  'redeem_ship.size': {
    ca: 'Talla',
    es: 'Talla',
    en: 'Size',
  } as Dict,
  'redeem_ship.phone': {
    ca: 'Telèfon (opcional)',
    es: 'Teléfono (opcional)',
    en: 'Phone (optional)',
  } as Dict,
  'redeem_ship.send': {
    ca: 'Demanar l’enviament',
    es: 'Pedir el envío',
    en: 'Request shipping',
  } as Dict,
  'redeem_ship.pending': {
    ca: 'L’enviament queda pendent. El seguiment és a Premis canjeats.',
    es: 'El envío queda pendiente. El seguimiento está en Premios canjeados.',
    en: 'Shipping is pending. Track it in Redeemed rewards.',
  } as Dict,
  'demo.back': {
    ca: 'Tornar a la demo',
    es: 'Volver a la demo',
    en: 'Back to the demo',
  } as Dict,
} as const

/** Claves que solo existen en produccion. */
export type TKeyProd = keyof typeof DP

/** Union del diccionario de Lovable y el de produccion. */
export type TKey = TKeyBase | TKeyProd

/**
 * Resuelve primero contra el diccionario de produccion y delega en el de
 * Lovable si la clave no es propia. Mismo fallback que `t` en i18n.ts:
 * idioma pedido -> castellano -> la propia clave.
 */
export const t = (key: TKey, lang: Lang): string => {
  const entry = (DP as Record<string, Dict | undefined>)[key as string]
  if (entry) return entry[lang] ?? entry.es ?? String(key)
  return tBase(key as TKeyBase, lang)
}

/** `t` con variables: «Notícies de {town}» → «Notícies de Breda». */
export const tf = (
  key: TKey,
  lang: Lang,
  vars: Record<string, string | number>
): string =>
  t(key, lang).replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match
  )
