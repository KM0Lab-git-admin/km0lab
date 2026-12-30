import { describe, expect, it } from 'vitest'

import { LIST_POSTER_WIDTH, listPosterUrl } from '../services/eventsApi'

describe('cartel de la lista', () => {
  it('pide el ancho de la tarjeta solo a las imágenes propias', () => {
    const id = 'a'.repeat(64)
    const url = listPosterUrl(`/static/images/${id}/00_aaaaaaaaaaaa.jpg`)

    expect(url).toBe(
      `http://events.test/static/images/${id}/00_aaaaaaaaaaaa.jpg?w=${LIST_POSTER_WIDTH}`
    )
  })

  it('deja igual una imagen de otro servidor y un valor vacío', () => {
    expect(listPosterUrl('https://cdn.example/poster.jpg')).toBe(
      'https://cdn.example/poster.jpg'
    )
    expect(listPosterUrl(null)).toBeNull()
    expect(listPosterUrl('')).toBeNull()
  })
})
