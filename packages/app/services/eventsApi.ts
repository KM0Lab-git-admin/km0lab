/**
 * eventsApi — consumo de la API real de eventos (events-query).
 *
 * Sustituye a `eventQueryApi.ts` (que llamaba al proxy Supabase sin
 * validación). Solo LECTURA: la lógica de scraping/procesado vive en el
 * repo events-query. Las pantallas consumen estas funciones vía React
 * Query; nunca hacen fetch directamente.
 *
 * Estados empty/error se prototipan con las fixtures de
 * `@/data/fixtures/` (query.json, events-today.json, categories.json).
 */
import { apiFetch } from '../services/apiClient'
import {
  queryResponseSchema,
  todayResponseSchema,
  categoriesResponseSchema,
  eventsListResponseSchema,
  eventoDetailSchema,
  type QueryResponse,
  type TodayResponse,
  type Category,
  type EventsListItem,
  type EventoDetail,
  type EventImagen,
} from '../services/apiSchemas'

const EVENTS_BASE: string =
  (import.meta.env.VITE_EVENTS_API_URL as string | undefined) ??
  'https://eventquery.uat.km0lab.com'

/** Búsqueda en lenguaje natural (experiencia chat). Rate limit 30/min. */
export async function queryEvents(
  pregunta: string,
  cpUsuario: string,
  limit = 20
): Promise<QueryResponse> {
  return apiFetch('/api/v1/query', queryResponseSchema, {
    method: 'POST',
    body: JSON.stringify({
      pregunta,
      cp_usuario: cpUsuario,
      limit,
      debug: false,
    }),
  })
}

/** Eventos de hoy (atajo optimizado para la Home/Agenda). */
export async function getTodayEvents(): Promise<TodayResponse> {
  return apiFetch('/api/v1/events/today', todayResponseSchema)
}

/**
 * Categorías con conteo (filtros de Agenda). La API solo devuelve
 * categorías con eventos activos; `poblacion` acota el recuento a ese
 * municipio (misma convención que /api/v1/events).
 */
export async function getCategories(poblacion?: string): Promise<Category[]> {
  const qs = poblacion ? `?poblacion=${encodeURIComponent(poblacion)}` : ''
  const res = await apiFetch(
    `/api/v1/categories${qs}`,
    categoriesResponseSchema
  )
  return res.data
}

/**
 * Evento adaptado para la Agenda: mismos nombres de campo que consumen
 * sus tarjetas. Título/descripción por idioma (por defecto es, fallback
 * ca). Las imágenes relativas de la API pasan a URL absoluta.
 */
export interface AgendaEvent {
  id_unico_evento: string
  titulo: string
  fecha_inicio: string | null
  fecha_fin: string | null
  hora_inicio: string | null
  hora_fin: string | null
  es_gratuito: boolean
  precio_euros: number | null
  poblacion_nombre: string | null
  lugar_nombre: string | null
  categorias: string[]
  tags: string[]
  url_imagen: string | null
}

function toAbsoluteImage(url?: string | null): string | null {
  if (!url) return null
  return url.startsWith('http') ? url : `${EVENTS_BASE}${url}`
}

/**
 * Ancho del cartel en la lista. La tarjeta pinta unos 400 px CSS; 960 cubre
 * un móvil a 2× (el caso que tumba el navegador) sin ampliar las que ya caben.
 * El detalle sigue pidiendo el original.
 */
export const LIST_POSTER_WIDTH = 960

export function listPosterUrl(url?: string | null): string | null {
  const absolute = toAbsoluteImage(url)
  if (!absolute) return null
  try {
    const parsed = new URL(absolute)
    if (!parsed.pathname.includes('/static/images/')) return absolute
    parsed.searchParams.set('w', String(LIST_POSTER_WIDTH))
    return parsed.toString()
  } catch {
    return absolute
  }
}

function adaptListEvent(item: EventsListItem, lang: 'es' | 'ca'): AgendaEvent {
  const pick = (es?: string | null, ca?: string | null) =>
    (lang === 'ca' ? (ca ?? es) : (es ?? ca)) ?? ''
  const nombresEs = item.categorias_nombres ?? []
  const nombresCa = item.categorias_nombres_cat ?? []
  const nombres =
    lang === 'ca'
      ? nombresCa.length
        ? nombresCa
        : nombresEs
      : nombresEs.length
        ? nombresEs
        : nombresCa
  return {
    id_unico_evento: item.id,
    titulo: pick(item.titulo_es, item.titulo_cat),
    fecha_inicio: item.fecha_inicio ?? null,
    fecha_fin: item.fecha_fin ?? null,
    hora_inicio: item.hora_inicio ?? null,
    hora_fin: null,
    es_gratuito: item.es_gratuito ?? false,
    precio_euros: item.precio ?? null,
    poblacion_nombre: item.poblacion ?? null,
    lugar_nombre: item.lugar ?? null,
    categorias: nombres.length ? nombres : item.categorias,
    tags: item.categorias,
    url_imagen: listPosterUrl(item.imagen_url),
  }
}

/** Nombre visible de la primera categoría, en el idioma de la app.
 * El catálogo (GET /categories) manda: el listado histórico solo traía
 * `categorias_nombres` en castellano. */
export function categoryLabel(
  evento: Pick<AgendaEvent, 'tags' | 'categorias'>,
  lang: 'es' | 'ca' | 'en',
  catalog: { slug: string; nombre_es: string; nombre_cat: string }[] = []
): string {
  const slug = evento.tags?.[0]
  const row = slug ? catalog.find((c) => c.slug === slug) : undefined
  if (row) return lang === 'ca' ? row.nombre_cat : row.nombre_es
  return evento.categorias?.[0] ?? ''
}

export interface ListEventsParams {
  categoria?: string // slug de la API (musica, cultura, deportes…)
  poblacion?: string
  fechaDesde?: string // YYYY-MM-DD
  fechaHasta?: string // YYYY-MM-DD
  esGratuito?: boolean
  page?: number
  pageSize?: number
  lang?: 'es' | 'ca'
}

/**
 * Lista de eventos con filtros estructurados (GET /api/v1/events). Es el
 * MISMO endpoint que usa la web de eventquery, así que devuelve los
 * mismos resultados. Rate limit 100/min.
 */
export async function listEvents(
  params: ListEventsParams = {}
): Promise<{ eventos: AgendaEvent[]; total: number }> {
  const search = new URLSearchParams()
  search.set('page', String(params.page ?? 1))
  search.set('page_size', String(params.pageSize ?? 50))
  if (params.categoria) search.set('categoria', params.categoria)
  if (params.poblacion) search.set('poblacion', params.poblacion)
  if (params.fechaDesde) search.set('fecha_desde', params.fechaDesde)
  if (params.fechaHasta) search.set('fecha_hasta', params.fechaHasta)
  if (params.esGratuito != null)
    search.set('es_gratuito', String(params.esGratuito))

  const res = await apiFetch(
    `/api/v1/events?${search.toString()}`,
    eventsListResponseSchema
  )
  const lang = params.lang ?? 'es'
  return {
    eventos: res.data.map((item) => adaptListEvent(item, lang)),
    total: res.total,
  }
}

/* ── Detalle de evento ─────────────────────────────────────────── */

export interface EventoDetalleAdaptado {
  id: string
  titulo: string
  descripcion: string
  descripcionCorta: string
  categoria: string
  categoriasSlugs: string[]
  tags: string[]
  cp: string | null
  poblacion: string | null
  lugar: string | null
  direccion: string | null
  organizador: string | null
  organizadorWeb: string | null
  fuenteUrl: string | null
  esGratuito: boolean
  precio: number | null
  esFamilia: boolean
  fechaInicio: string | null
  fechaFin: string | null
  horaInicio: string | null
  horaFin: string | null
  horarios: {
    fechaInicio: string | null
    fechaFin: string | null
    horaInicio: string | null
    horaFin: string | null
  }[]
  imagenes: string[]
  raw: EventoDetail
}

function pickLang(
  es: string | null | undefined,
  ca: string | null | undefined,
  lang: 'es' | 'ca'
): string {
  return (lang === 'ca' ? (ca ?? es) : (es ?? ca)) ?? ''
}

function adaptImagenes(raw: EventoDetail): string[] {
  const list = (raw.imagenes ?? [])
    .slice()
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
    .map((im: EventImagen) => toAbsoluteImage(im.url))
    .filter((u): u is string => !!u)
  if (list.length > 0) return list
  const single = toAbsoluteImage(raw.imagen_url)
  return single ? [single] : []
}

export async function getEvento(
  id: string,
  lang: 'es' | 'ca' = 'es'
): Promise<EventoDetalleAdaptado | null> {
  const raw = await apiFetch(
    `/api/v1/events/${encodeURIComponent(id)}`,
    eventoDetailSchema
  )
  if (!raw) return null

  const catNombre = (c: {
    nombre_es?: string | null
    nombre_cat?: string | null
    slug?: string | null
  }) =>
    (lang === 'ca'
      ? (c.nombre_cat ?? c.nombre_es)
      : (c.nombre_es ?? c.nombre_cat)) ??
    c.slug ??
    ''

  const primerHorario = raw.horarios?.[0]

  return {
    id: raw.id,
    titulo: pickLang(raw.titulo_es, raw.titulo_cat, lang),
    descripcion: pickLang(
      raw.descripcion_larga_es,
      raw.descripcion_larga_cat,
      lang
    ),
    descripcionCorta: pickLang(
      raw.descripcion_corta_es,
      raw.descripcion_corta_cat,
      lang
    ),
    categoria: raw.categorias?.[0] ? catNombre(raw.categorias[0]) : '',
    categoriasSlugs: (raw.categorias ?? [])
      .map((c) => c.slug)
      .filter((s): s is string => !!s),
    tags: (lang === 'ca' ? raw.tags_cat : raw.tags_es) ?? [],
    cp: raw.cp ?? null,
    poblacion: raw.poblacion ?? null,
    lugar: raw.lugar ?? null,
    direccion: raw.direccion ?? null,
    organizador: raw.organizador ?? null,
    organizadorWeb: raw.organizador_web ?? null,
    fuenteUrl: raw.fuente_url_original ?? null,
    esGratuito: raw.es_gratuito ?? false,
    precio: raw.precio ?? null,
    esFamilia: raw.es_familia ?? false,
    fechaInicio: primerHorario?.fecha_inicio ?? null,
    fechaFin: primerHorario?.fecha_fin ?? null,
    horaInicio: primerHorario?.hora_inicio ?? null,
    horaFin: primerHorario?.hora_fin ?? null,
    horarios: (raw.horarios ?? []).map((h) => ({
      fechaInicio: h.fecha_inicio ?? null,
      fechaFin: h.fecha_fin ?? null,
      horaInicio: h.hora_inicio ?? null,
      horaFin: h.hora_fin ?? null,
    })),
    imagenes: adaptImagenes(raw),
    raw,
  }
}
