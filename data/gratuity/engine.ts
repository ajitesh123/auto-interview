/**
 * Gratuity calculator engine (India, Code on Social Security, 2020, in force 21 Nov 2025).
 * Pure functions, no AI, no network. Every number on /gratuity-calculator comes from here.
 *
 * Rules modelled (sources in SOURCES below):
 *   - s.53(2): 15 days' wages per completed year of service, or part of a year in excess of six
 *     months, at the rate of wages last drawn. Explanation 3: monthly wage ÷ 26 × 15.
 *   - s.53(1): 5 years' continuous service; no minimum on death or disablement; fixed-term
 *     employees paid pro rata. Rule 33(1)(a) (Social Security (Central) Rules, 2026): fixed-term
 *     employees are eligible after at least one year; a further part-year over six months is
 *     rounded off to one additional year.
 *   - s.2(88): wages = all remuneration, minus exclusions (a)–(k); if the excluded items (a)–(i)
 *     exceed one-half of all remuneration, the excess is added back to wages. MoLE FAQ (16 Mar
 *     2026): employer PF/pension contribution and statutory bonus are inside "total remuneration";
 *     gratuity, ESI and other retirement benefits are not.
 *   - MoLE FAQ (16 Mar 2026): the revised wage definition applies to gratuity from 21 Nov 2025, and
 *     an exit on or after that date is paid on last-drawn wages under the Code for all service.
 *   - s.53(3) + MoLE FAQ: ceiling "currently ₹ 20 lakhs"; s.53(5): better contract terms survive.
 *   - s.54: deemed continuous service = 240 days actually worked in 12 months (190 days in an
 *     establishment that works less than six days a week). Courts split on whether 4 years + 240
 *     days counts as 5 years (Madras HC 1996 and Delhi HC 2024 yes; Karnataka HC 2022 no).
 *   - Tax: Income-tax Act, 2025, s.19 Table Sl.5 still limits the exempt part to the amount
 *     calculated under the Payment of Gratuity Act s.4(2)–(3), i.e. on basic + DA, capped at ₹20
 *     lakh across a working life. Sl.6 (employer not covered): half a month's average salary per
 *     completed year.
 */
import {
  addDays,
  addMonths,
  diffDays,
  dow,
  isValidISO,
  serviceLength,
} from '@/data/noticePeriod/engine'

export { fmtDate, isValidISO, serviceLength } from '@/data/noticePeriod/engine'

export const CODE_START = '2025-11-21'
export const CEILING = 2_000_000 // ₹20 lakh, s.53(3) as notified (MoLE FAQ: "currently ₹ 20 lakhs")
export const TAX_CAP = 2_000_000 // ₹20 lakh lifetime exemption (PG Act s.4(3) / CBDT S.O. 1213(E), 2019)
export const DAYS = 15
export const DIVISOR = 26

export type Kind = 'regular' | 'fixed' | 'death'
export type Week = 'six' | 'five'

export interface Inputs {
  joined: string // first day of service with this employer
  lwd: string // last working day (inclusive)
  kind: Kind // why service ends
  covered: boolean // establishment covered by Chapter V (10+ employees, or a factory, mine, plantation, port, railway)
  basic: number // ₹/month
  da: number // ₹/month dearness allowance
  special: number // ₹/month special allowance and other allowances NOT on the s.2(88) exclusion list
  specialAsWages: boolean // true = count `special` as wages (the Code's text); false = employer files it as excluded
  excluded: number // ₹/month HRA, conveyance, LTA, overtime, commission, statutory bonus, special-expense pay
  employerPf: number // ₹/month employer PF + pension contribution
  week: Week // working week, for the s.54 deemed-service test
  absent: number // unpaid absence days in the fifth year (they do not count as days worked)
  priorExempt: number // ₹ tax-exempt gratuity already received from earlier employers
}

export type Status =
  | 'eligible' // the law's minimum is met
  | 'disputed' // 4 years + deemed days: courts split
  | 'not-yet' // minimum not met
  | 'not-covered' // establishment outside Chapter V: no statutory gratuity

export interface Result {
  regime: 'code' | 'pga' // exit on/after 21 Nov 2025 = Code; before = Payment of Gratuity Act wages
  service: { years: number; months: number; days: number }
  roundsUp: boolean // final part-year over six months
  yearsCounted: number
  status: Status
  minYears: number // 5, 1 (fixed-term) or 0 (death/disablement)
  minDate?: string // the last working day that reaches the minimum
  daysToMin?: number // calendar days from lwd to minDate (when not met)
  deemed?: { from: string; worked: number; need: number } // s.54 test in the fifth year
  // wages
  remuneration: number
  core: number // basic + DA (+ special when counted as wages)
  excludedTotal: number // items (a)–(i) in the 50% test
  half: number
  addBack: number
  codeWage: number
  oldWage: number // basic + DA (Payment of Gratuity Act wages)
  wage: number // the wage this exit uses
  altWage: number // the Code wage under the other reading of special allowance
  // money
  formula: number // wage × 15/26 × years, before the ceiling
  amount: number // after the ₹20 lakh ceiling
  capped: boolean
  oldAmount: number // same service on basic + DA
  altAmount: number
  perYear: number // wage × 15/26
  accrualMonthly: number // what a CTC 'gratuity' line should be on the Code wage (wage × 15/26 / 12)
  accrualMonthlyOld: number
  // tax (covered employers; conservative reading until CBDT says otherwise)
  exempt: number
  taxable: number
  exemptRoom: number
  // next step
  nextStep?: { date: string; years: number; gain: number } // work to this day and one more year counts
}

export const SAMPLE: Inputs = {
  joined: '2019-06-10',
  lwd: '2026-12-31',
  kind: 'regular',
  covered: true,
  basic: 40000,
  da: 0,
  special: 20200,
  specialAsWages: true,
  excluded: 35000,
  employerPf: 4800,
  week: 'five',
  absent: 0,
  priorExempt: 0,
}

/** What the page opens with: two inputs, nothing else counted (basic + DA is the whole wage). */
export const QUICK: Inputs = {
  ...SAMPLE,
  joined: '2020-01-01',
  lwd: '2026-12-31',
  basic: 50000,
  special: 0,
  excluded: 0,
  employerPf: 0,
}

const MAX_MONEY = 1_000_000_000
const safe = (n: number) => (Number.isFinite(n) && n > 0 ? Math.min(n, MAX_MONEY) : 0)

/** Empty, negative or broken numbers count as zero, so no result can be NaN. */
function clean(i: Inputs): Inputs {
  return {
    ...i,
    basic: safe(i.basic),
    da: safe(i.da),
    special: safe(i.special),
    excluded: safe(i.excluded),
    employerPf: safe(i.employerPf),
    absent: safe(i.absent),
    priorExempt: safe(i.priorExempt),
  }
}

export const MAX_YEARS = 59

/**
 * The same inputs with service set to exactly `years` and `months`. The joining date is worked back
 * from the last working day, so compute() needs no second path. A last working day late in the
 * month moves back to one that every month has, otherwise short months would add stray days.
 */
export function withService(i: Inputs, years: number, months: number): Inputs {
  const y = Math.min(MAX_YEARS, Math.floor(safe(years)))
  const m = Math.min(11, Math.floor(safe(months)))
  let lwd = isValidISO(i.lwd) ? i.lwd : QUICK.lwd
  const endDay = Number(addDays(lwd, 1).slice(8))
  if (endDay > 28) lwd = addDays(lwd, 28 - endDay)
  const total = y * 12 + m
  return { ...i, lwd, joined: total > 0 ? addMonths(addDays(lwd, 1), -total) : lwd }
}

export function validate(i: Inputs): string | undefined {
  if (!isValidISO(i.joined)) return 'Pick the date you joined.'
  if (!isValidISO(i.lwd)) return 'Pick your last working day.'
  if (diffDays(i.joined, i.lwd) < 0) return 'Your last working day is before the date you joined.'
  if (diffDays(i.joined, i.lwd) > 365 * 60) return 'More than 60 years of service? Check the dates.'
  if (!(i.basic > 0)) return 'Enter your monthly basic pay.'
  return undefined
}

const r0 = (n: number) => Math.round(n)

/** Working days from a to b inclusive in a six-day (Mon–Sat) or five-day (Mon–Fri) week. */
export function workdays(a: string, b: string, week: Week): number {
  if (diffDays(a, b) < 0) return 0
  let k = 0
  for (let d = a; diffDays(d, b) >= 0; d = addDays(d, 1)) {
    const w = dow(d)
    if (w === 0) continue
    if (w === 6 && week === 'five') continue
    k++
  }
  return k
}

export function wages(i: Inputs, specialAsWages = i.specialAsWages) {
  const remuneration = i.basic + i.da + i.special + i.excluded + i.employerPf
  const core = i.basic + i.da + (specialAsWages ? i.special : 0)
  const excludedTotal = i.excluded + i.employerPf + (specialAsWages ? 0 : i.special)
  const half = remuneration / 2
  const addBack = Math.max(0, excludedTotal - half)
  return { remuneration, core, excludedTotal, half, addBack, codeWage: core + addBack }
}

export function compute(raw: Inputs): Result {
  const i = clean(raw)
  const regime: Result['regime'] = diffDays(CODE_START, i.lwd) >= 0 ? 'code' : 'pga'
  const service = serviceLength(i.joined, i.lwd)
  const roundsUp = service.months > 6 || (service.months === 6 && service.days > 0)
  const yearsCounted = service.years + (roundsUp ? 1 : 0)

  const w = wages(i)
  const alt = wages(i, !i.specialAsWages)
  const oldWage = i.basic + i.da
  const wage = regime === 'code' ? w.codeWage : oldWage
  const altWage = regime === 'code' ? alt.codeWage : oldWage

  // eligibility
  const minYears = i.kind === 'death' ? 0 : i.kind === 'fixed' && regime === 'code' ? 1 : 5
  let status: Status = 'eligible'
  let deemed: Result['deemed']
  let minDate: string | undefined
  let daysToMin: number | undefined
  if (minYears > 0) {
    minDate = addDays(addMonths(i.joined, minYears * 12), -1)
    if (service.years < minYears) {
      status = 'not-yet'
      daysToMin = diffDays(i.lwd, minDate)
      if (i.kind === 'regular' && service.years === 4) {
        const from = addMonths(i.joined, 48)
        const worked = Math.max(0, workdays(from, i.lwd, i.week) - Math.max(0, i.absent))
        const need = i.week === 'five' ? 190 : 240
        deemed = { from, worked, need }
        if (worked >= need) status = 'disputed'
      }
    }
  }
  if (!i.covered) status = 'not-covered'

  // a disputed 4-year claim is argued as 5 years (the fifth part-year is over six months)
  const years = status === 'disputed' ? Math.max(yearsCounted, 5) : yearsCounted
  const perYear = (wage * DAYS) / DIVISOR
  const formula = r0(perYear * years)
  const amount = Math.min(formula, CEILING)
  const oldAmount = Math.min(r0(((oldWage * DAYS) / DIVISOR) * years), CEILING)
  const altAmount = Math.min(r0(((altWage * DAYS) / DIVISOR) * years), CEILING)

  // tax: exempt = least of actual, basic+DA formula (PG Act s.4(2)), remaining ₹20 lakh room
  const exemptRoom = Math.max(0, TAX_CAP - Math.max(0, i.priorExempt))
  const taxFormula = i.covered
    ? r0(((oldWage * DAYS) / DIVISOR) * years)
    : uncoveredTaxFree(oldWage, service.years)
  const paid = (status === 'eligible' || status === 'disputed') && i.kind !== 'death' ? amount : 0
  const exempt = Math.min(paid, taxFormula, exemptRoom)
  const taxable = paid - exempt

  // next step: the last working day that makes the final part-year count as a full year
  let nextStep: Result['nextStep']
  if (!roundsUp) {
    const anniv = addMonths(i.joined, service.years * 12)
    const date = addMonths(anniv, 6) // working through this day leaves a part-year over six months
    const nextYears = service.years + 1
    const okThen = i.kind === 'death' || service.years >= minYears
    const gain = Math.min(r0(perYear * nextYears), CEILING) - (status === 'eligible' ? amount : 0)
    if (okThen && regime === 'code' && i.covered && gain > 0 && diffDays(i.lwd, date) > 0)
      nextStep = { date, years: nextYears, gain }
  }

  return {
    regime,
    service,
    roundsUp,
    yearsCounted: years,
    status,
    minYears,
    minDate,
    daysToMin,
    deemed,
    remuneration: w.remuneration,
    core: w.core,
    excludedTotal: w.excludedTotal,
    half: w.half,
    addBack: w.addBack,
    codeWage: w.codeWage,
    oldWage,
    wage,
    altWage,
    formula,
    amount,
    capped: formula > CEILING,
    oldAmount,
    altAmount,
    perYear,
    accrualMonthly: perYear / 12,
    accrualMonthlyOld: (oldWage * DAYS) / DIVISOR / 12,
    exempt,
    taxable,
    exemptRoom,
    nextStep,
  }
}

export function inr(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`
}

/** "7 years 6 months 22 days" */
export function fmtService(s: { years: number; months: number; days: number }): string {
  const p = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`
  return [p(s.years, 'year'), p(s.months, 'month'), p(s.days, 'day')].join(' ')
}

/** Gratuity for a monthly wage and counted years (used by the page's worked tables). */
export function gratuityFor(wage: number, years: number): number {
  return Math.min(r0(((wage * DAYS) / DIVISOR) * years), CEILING)
}

/** s.19 Table Sl.6 (employer not covered): half a month's average salary × completed years. */
export function uncoveredTaxFree(wage: number, completedYears: number): number {
  return Math.min(r0((wage / 2) * completedYears), TAX_CAP)
}

export const SOURCES = {
  code: {
    label: 'Code on Social Security, 2020: s.2(88), s.53, s.54, s.56 (India Code)',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/16823/1/aA2020-36.pdf',
  },
  rules: {
    label: 'Social Security (Central) Rules, 2026, G.S.R. 344(E), Rule 33 (PRS India copy)',
    url: 'https://prsindia.org/files/bills_acts/bills_parliament/2026/Social_Security_(Central)_Rules_2026.pdf',
  },
  faq2026: {
    label: 'Ministry of Labour, Additional FAQs on Labour Codes (as on 16 Mar 2026)',
    url: 'https://www.labour.gov.in/static/uploads/2026/03/a4ccf4c6d97c4f1f36a6d83f8c64213d.pdf',
  },
  faq: {
    label: 'Ministry of Labour, FAQs on Labour Codes',
    url: 'https://labour.gov.in/sites/default/files/faqs_on_labour_codes.pdf',
  },
  pib: {
    label: 'PIB, Government announces implementation of the four Labour Codes (21 Nov 2025)',
    url: 'https://labour.gov.in/sites/default/files/pib2192463.pdf',
  },
  factsheet: {
    label: 'PIB factsheet, Code on Social Security, 2020 (22 Nov 2025)',
    url: 'https://pib.gov.in/FactsheetDetails.aspx?Id=150473',
  },
  ceiling2018: {
    label: 'Gazette S.O. 1420(E), ₹20 lakh gratuity ceiling (29 Mar 2018)',
    url: 'https://labour.gov.in/sites/default/files/184299.pdf',
  },
  govt25: {
    label:
      'DoPT letter with DoP&PW OM of 30 May 2024: ₹25 lakh for central government staff from 1 Jan 2024',
    url: 'https://dopt.gov.in/sites/default/files/Enhancement%20of%20gratuity%20of%20AIS%20officers%20-%20Order%20dated%2028.06.2024.pdf',
  },
  itax2025: {
    label: 'Income-tax Act, 2025 as amended by Finance Act, 2026, s.19 Table Sl.5–6',
    url: 'https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf',
  },
  itd: {
    label: 'Income Tax Department, Taxability of retirement benefits',
    url: 'https://www.incometaxindia.gov.in/w/taxability-of-retirement-benefits',
  },
  mettur: {
    label: 'Mettur Beardsell Ltd v. Regional Labour Commissioner, Madras HC, 12 Jun 1996',
    url: 'https://www.casemine.com/judgement/in/56e12a1e607dba3896621671',
  },
  tvtoday: {
    label: 'TV Today Network Ltd v. Ankita Sodhi, Delhi HC, 20 Feb 2024',
    url: 'https://future.indiankanoon.org/doc/194299055/',
  },
  alvas: {
    label:
      'Alvas Institute of Engineering & Technology v. State of Karnataka, Karnataka HC, 28 Jun 2022',
    url: 'https://indiankanoon.org/doc/139209274/',
  },
  beml: {
    label: 'BEML Ltd v. Appellate Authority under the PG Act, Karnataka HC, 29 Jun 2022',
    url: 'https://future.indiankanoon.org/doc/93190208/',
  },
  bt: {
    label:
      'Business Today, New labour code could boost your gratuity but raise your tax bill (16 Apr 2026)',
    url: 'https://www.businesstoday.in/personal-finance/tax/story/new-labour-code-could-boost-your-gratuity-but-raise-your-tax-bill-heres-how-525962-2026-04-16',
  },
} as const
