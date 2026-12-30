import { describe, expect, it } from 'vitest'

import { townChoiceAccessFrom } from '../hooks/use-town-choice-access'

describe('cuenta real en el selector de demostración', () => {
  it('bloquea un pueblo real y dice cuál es', () => {
    expect(townChoiceAccessFrom('08380', 'Malgrat de Mar')).toEqual({
      blocked: true,
      accountTown: 'Malgrat de Mar',
    })
  })

  it('deja pasar la cuenta de demostración y a quien no tiene sesión', () => {
    expect(townChoiceAccessFrom('00000', 'Demo KM0').blocked).toBe(false)
    expect(townChoiceAccessFrom(null, null)).toEqual({
      blocked: false,
      accountTown: null,
    })
  })
})
