import { z } from 'zod'

import { apiFetch } from './km0labClient'

const stepSchema = z.object({
  id: z.string(),
  done: z.boolean(),
  count: z.number().optional(),
  of: z.number().optional(),
})

export const demoProgressSchema = z.object({
  steps: z.array(stepSchema),
  scans: z.number(),
  points: z.number(),
  completed: z.boolean(),
  demo_town_id: z.string().nullable(),
  awarded: z.boolean().optional(),
})

export type DemoProgress = z.infer<typeof demoProgressSchema>

export const getDemoProgress = () =>
  apiFetch('/demo/progress', { schema: demoProgressSchema, auth: true })

export const postDemoShare = (kind: 'friend' | 'shop') =>
  apiFetch('/demo/share', {
    method: 'POST',
    body: { kind },
    schema: demoProgressSchema,
    auth: true,
  })

export const postDemoSurvey = (
  answers: Record<string, unknown>,
  contactOk: boolean
) =>
  apiFetch('/demo/survey', {
    method: 'POST',
    body: { answers, contact_ok: contactOk },
    schema: demoProgressSchema,
    auth: true,
  })

export const patchDemoTown = (demoTownId: string) =>
  apiFetch('/demo/progress', {
    method: 'PATCH',
    body: { demo_town_id: demoTownId },
    schema: demoProgressSchema,
    auth: true,
  })
