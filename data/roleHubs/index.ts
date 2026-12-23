import type { RoleHub } from './types'
import aipm from './aipm'
import fde from './fde'
import gtmEngineer from './gtm-engineer'
import aiEngineer from './ai-engineer'
import foundersOffice from './founders-office'
import chiefOfStaff from './chief-of-staff'
import growth from './growth'
import productManager from './product-manager'
import strategyAndOperations from './strategy-and-operations'
import dataAnalyst from './data-analyst'
import managementConsultant from './management-consultant'
import softwareEngineer from './software-engineer'
import dataScientist from './data-scientist'
import businessAnalyst from './business-analyst'
import productAnalyst from './product-analyst'
import sales from './sales'
import marketingManager from './marketing-manager'
import financialAnalyst from './financial-analyst'
import customerSuccessManager from './customer-success-manager'

export const ROLE_HUB_LIST: RoleHub[] = [
  aipm,
  fde,
  gtmEngineer,
  aiEngineer,
  foundersOffice,
  chiefOfStaff,
  growth,
  productManager,
  strategyAndOperations,
  dataAnalyst,
  managementConsultant,
  softwareEngineer,
  dataScientist,
  businessAnalyst,
  productAnalyst,
  sales,
  marketingManager,
  financialAnalyst,
  customerSuccessManager,
]

export const ROLE_HUBS: Record<string, RoleHub> = Object.fromEntries(
  ROLE_HUB_LIST.map((h) => [h.slug, h])
)

export type { RoleHub } from './types'
