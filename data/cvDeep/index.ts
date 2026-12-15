import type { CvDeep } from './types'
import accountExecutive from './account-executive'
import businessAnalyst from './business-analyst'
import cybersecurityAnalyst from './cybersecurity-analyst'
import customerSuccessManager from './customer-success-manager'
import financialAnalyst from './financial-analyst'
import frontendDeveloper from './frontend-developer'
import internshipResume from './internship-resume'

/** Deep layer for /cv-templates/<slug> pages, keyed by the CV slug (growth plan A.1). */
export const CV_DEEP: Record<string, CvDeep> = {
  'account-executive': accountExecutive,
  'business-analyst': businessAnalyst,
  'customer-success-manager': customerSuccessManager,
  'cybersecurity-analyst': cybersecurityAnalyst,
  'financial-analyst': financialAnalyst,
  'frontend-developer': frontendDeveloper,
  'internship-resume': internshipResume,
}
export type { CvDeep } from './types'
