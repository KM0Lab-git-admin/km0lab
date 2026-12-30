export const DEMO_STEP_ORDER = [
  'register',
  'scan',
  'share_friend',
  'share_shop',
  'survey',
] as const

export type DemoStepId = (typeof DEMO_STEP_ORDER)[number]

export interface DemoStepState {
  id: string
  done: boolean
}

export const guestDemoSteps = (): DemoStepState[] =>
  DEMO_STEP_ORDER.map((id) => ({ id, done: false }))

export const doneDemoSteps = (steps: DemoStepState[]): number =>
  steps.filter((step) => step.done).length

export const nextDemoStep = (steps: DemoStepState[]): string | null =>
  steps.find((step) => !step.done)?.id ?? null

/** The three roles that may ask KM0 LAB to call them. A neighbour may not. */
export const DEMO_CONTACT_WHO = new Set([
  'Tinc un comerç',
  'Treballo a un ajuntament',
  "Soc d'una associació de comerciants",
])

export const DEMO_WHO = [
  'Un veí o veïna',
  'Tinc un comerç',
  'Treballo a un ajuntament',
  "Soc d'una associació de comerciants",
  'Una altra cosa',
] as const

export const DEMO_LIKED = [
  "L'agenda i les notícies del poble",
  'Els comerços i les seves ofertes',
  'Sumar punts escanejant',
  'Els premis',
  'Res en especial',
] as const

export const DEMO_WOULD = ['Sí', 'Potser', 'No'] as const

export const DEMO_RETURN_KEY = 'km0_demo_return'
