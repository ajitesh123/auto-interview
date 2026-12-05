import type { RoleConcepts } from './types'
import dataAnalyst from './data-analyst'
import foundersOffice from './founders-office'

/** "Concepts to know before the interview" pages, keyed by role hub slug. */
export const ROLE_CONCEPTS: Record<string, RoleConcepts> = {
  'data-analyst': dataAnalyst,
  'founders-office': foundersOffice,
}
export type { RoleConcepts, Concept, ConceptGroup, QuizItem } from './types'
