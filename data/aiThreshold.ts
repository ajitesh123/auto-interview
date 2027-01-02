/**
 * Made-up practice data for the AI PM threshold tool (blog: ai-product-management-complete-guide).
 * A support bot scores 1,000 tickets a week by confidence. Each bucket says how many tickets
 * land there and how many the bot would answer correctly. The numbers are invented for
 * teaching and say so on the page. Rules only, runs in the browser.
 */

export type Bucket = { from: number; tickets: number; correct: number }

// Confidence buckets, highest first. Totals: 1,000 tickets, 734 the bot could answer correctly.
export const BUCKETS: Bucket[] = [
  { from: 0.9, tickets: 180, correct: 176 },
  { from: 0.8, tickets: 150, correct: 141 },
  { from: 0.7, tickets: 130, correct: 114 },
  { from: 0.6, tickets: 110, correct: 88 },
  { from: 0.5, tickets: 100, correct: 70 },
  { from: 0.4, tickets: 90, correct: 54 },
  { from: 0.3, tickets: 80, correct: 40 },
  { from: 0.2, tickets: 70, correct: 28 },
  { from: 0.1, tickets: 50, correct: 15 },
  { from: 0.0, tickets: 40, correct: 8 },
]

export const THRESHOLDS = [0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1]

/** What a human agent costs per ticket (made up): saved when the bot answers correctly. */
export const SAVING_PER_RIGHT = 4

export const WRONG_COSTS = [
  { id: 'low', label: 'Low: wrong delivery-date answer', cost: 5 },
  { id: 'mid', label: 'Medium: wrong refund answer', cost: 25 },
  { id: 'high', label: 'High: wrong answer on a medical or money question', cost: 100 },
] as const

export type Result = {
  threshold: number
  handled: number
  right: number
  wrong: number
  toHumans: number
  precision: number // percent, 0-100, one decimal
  recall: number // percent, 0-100, one decimal
  net: number // dollars a week
}

const round1 = (n: number) => Math.round(n * 10) / 10

/** The bot answers every ticket scored at or above the threshold; the rest go to people. */
export function evaluate(threshold: number, wrongCost: number): Result | null {
  try {
    if (!Number.isFinite(threshold) || !Number.isFinite(wrongCost) || wrongCost < 0) return null
    const totalTickets = BUCKETS.reduce((s, b) => s + b.tickets, 0)
    const totalRight = BUCKETS.reduce((s, b) => s + b.correct, 0)
    const on = BUCKETS.filter((b) => b.from >= threshold - 1e-9)
    const handled = on.reduce((s, b) => s + b.tickets, 0)
    const right = on.reduce((s, b) => s + b.correct, 0)
    const wrong = handled - right
    return {
      threshold,
      handled,
      right,
      wrong,
      toHumans: totalTickets - handled,
      precision: handled ? round1((right / handled) * 100) : 0,
      recall: totalRight ? round1((right / totalRight) * 100) : 0,
      net: right * SAVING_PER_RIGHT - wrong * wrongCost,
    }
  } catch {
    return null
  }
}

/** The threshold with the highest net value for a given cost of a wrong answer. */
export function bestThreshold(wrongCost: number): number | null {
  let best: Result | null = null
  for (const t of THRESHOLDS) {
    const r = evaluate(t, wrongCost)
    if (r && (!best || r.net > best.net)) best = r
  }
  return best ? best.threshold : null
}
