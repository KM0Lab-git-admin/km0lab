import { describe, expect, it } from 'vitest'

import { doneDemoSteps, guestDemoSteps, nextDemoStep } from '../utils/demoSteps'

describe('demo steps', () => {
  it('starts at register and counts only what is done', () => {
    const steps = guestDemoSteps()
    expect(nextDemoStep(steps)).toBe('register')
    expect(doneDemoSteps(steps)).toBe(0)
    const first = steps[0]
    const second = steps[1]
    if (!first || !second) throw new Error('steps')
    first.done = true
    second.done = true
    expect(nextDemoStep(steps)).toBe('share_friend')
    expect(doneDemoSteps(steps)).toBe(2)
  })

  it('has no next step once the five are done', () => {
    const steps = guestDemoSteps().map((step) => ({ ...step, done: true }))
    expect(nextDemoStep(steps)).toBeNull()
    expect(doneDemoSteps(steps)).toBe(5)
  })
})
