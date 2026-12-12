import type { CvDeep } from './types'
import accountExecutive from './account-executive'
import customerSuccessManager from './customer-success-manager'
import financialAnalyst from './financial-analyst'
import internshipResume from './internship-resume'

/** Deep layer for /cv-templates/<slug> pages, keyed by the CV slug (growth plan A.1). */
export const CV_DEEP: Record<string, CvDeep> = {
  'account-executive': accountExecutive,
  'customer-success-manager': customerSuccessManager,
  'financial-analyst': financialAnalyst,
  'internship-resume': internshipResume,
}
export type { CvDeep } from './types'
