import type { RoleCases } from './types'
import AIPM_CASES from './aipm'

/** Worked case studies, keyed by role hub slug. Route: /<slug>/case-studies */
export const ROLE_CASES: Record<string, RoleCases> = {
  aipm: AIPM_CASES,
}

export const casesPath = (slug: string) => `/${slug}/case-studies`
