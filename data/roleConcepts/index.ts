import type { RoleConcepts } from './types'
import dataAnalyst from './data-analyst'
import foundersOffice from './founders-office'
import productManager from './product-manager'

/** "Concepts to know before the interview" pages, keyed by role hub slug. */
export const ROLE_CONCEPTS: Record<string, RoleConcepts> = {
  'data-analyst': dataAnalyst,
  'founders-office': foundersOffice,
  'product-manager': productManager,
}
export type { RoleConcepts, Concept, ConceptGroup, QuizItem } from './types'
