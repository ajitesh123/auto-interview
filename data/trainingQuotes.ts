/**
 * Training quote comparer: pure maths for components/blog/TrainingQuoteCompare.tsx.
 * Indian training vendors quote per participant, per trainer-day or per batch; this puts them on one scale.
 * GST: non-exempt education and training services are taxed at the standard 18% (GST Council flyer on
 * education services, read 29 Dec 2026).
 */

/** 'seat' = a yearly per-seat licence for an online library (US page); learning hours come from hoursPerSeat. */
export type QuoteKind = 'person' | 'day' | 'batch' | 'seat'

export type Quote = {
  name: string
  kind: QuoteKind
  /** Rupees: per participant, per trainer-day, or per batch (whole programme for one batch). */
  price: number
  days: number
  /** Most people one batch takes (ignored for per-person quotes). */
  batchSize: number
  /** Travel, venue or material per batch, rupees. */
  extras: number
  /** Seat quotes only: hours of learning each person actually completes in the year. */
  hoursPerSeat?: number
}

export type Shared = { people: number; hoursPerDay: number; addGst: boolean }

export type QuoteResult = {
  batches: number
  base: number
  extras: number
  gst: number
  total: number
  perLearner: number
  perLearnerHour: number
}

export const GST_RATE = 0.18

const num = (n: number, min: number, max: number) =>
  Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min

export function computeQuote(q: Quote, s: Shared): QuoteResult | null {
  try {
    const people = Math.round(num(s.people, 1, 100000))
    const hours = num(s.hoursPerDay, 0.5, 12)
    const days = num(q.days, 0.5, 60)
    const price = num(q.price, 0, 1e9)
    const extrasEach = num(q.extras, 0, 1e9)
    const size = Math.round(num(q.batchSize, 1, 100000))
    const perHead = q.kind === 'person' || q.kind === 'seat'
    const batches = perHead ? 1 : Math.ceil(people / size)
    const base = perHead
      ? price * people
      : q.kind === 'day'
        ? price * days * batches
        : price * batches
    const extras = q.kind === 'seat' ? 0 : extrasEach * batches
    const gst = s.addGst ? (base + extras) * GST_RATE : 0
    const total = base + extras + gst
    const learnerHours =
      q.kind === 'seat' ? people * num(q.hoursPerSeat ?? 0, 0, 2000) : people * days * hours
    return {
      batches,
      base,
      extras,
      gst,
      total,
      perLearner: total / people,
      perLearnerHour: learnerHours > 0 ? total / learnerHours : 0,
    }
  } catch {
    return null
  }
}

export const inr = (n: number) =>
  `₹${Math.round(n).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`

export const usd = (n: number) =>
  `$${Math.round(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`

/** Made-up example quotes (labelled as such on the page). */
export const SAMPLE_QUOTES: Quote[] = [
  { name: 'Quote A', kind: 'person', price: 6000, days: 2, batchSize: 30, extras: 0 },
  { name: 'Quote B', kind: 'day', price: 60000, days: 2, batchSize: 25, extras: 20000 },
  { name: 'Quote C', kind: 'batch', price: 150000, days: 3, batchSize: 30, extras: 0 },
]

export const SAMPLE_SHARED: Shared = { people: 30, hoursPerDay: 6, addGst: true }

/**
 * US page: made-up workshop quotes in dollars, plus one seat at $399 a year, the price Coursera publishes for its
 * Team plan (5 to 499 licences, read 30 Dec 2026). Sales tax on training varies by US state, so no tax is added: type quotes with any tax included.
 */
export const US_SAMPLE_QUOTES: Quote[] = [
  { name: 'Quote A', kind: 'person', price: 1500, days: 2, batchSize: 30, extras: 0 },
  { name: 'Quote B', kind: 'day', price: 6000, days: 2, batchSize: 20, extras: 2500 },
  { name: 'Quote C', kind: 'seat', price: 399, days: 1, batchSize: 30, extras: 0, hoursPerSeat: 6 },
]

export const US_SAMPLE_SHARED: Shared = { people: 30, hoursPerDay: 6, addGst: false }

/**
 * Sales training page (India, preset="sales"): made-up quotes for a 20-rep team. Quote B is a roleplay-heavy
 * workshop that caps batches at 12 so every rep gets speaking time; the cap doubles its trainer-days.
 */
export const SALES_SAMPLE_QUOTES: Quote[] = [
  { name: 'Quote A', kind: 'person', price: 5000, days: 2, batchSize: 20, extras: 0 },
  { name: 'Quote B', kind: 'day', price: 45000, days: 2, batchSize: 12, extras: 10000 },
  { name: 'Quote C', kind: 'batch', price: 100000, days: 3, batchSize: 25, extras: 0 },
]

export const SALES_SAMPLE_SHARED: Shared = { people: 20, hoursPerDay: 6, addGst: true }
