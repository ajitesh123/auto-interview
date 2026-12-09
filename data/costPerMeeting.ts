import { ALL_IN, costBreakdown, DEFAULTS } from '@/data/voiceAiPricing'

// Cost per meeting: AI agent per-minute usage vs human callers. Pure maths over the reader's
// own numbers; every per-minute preset comes from data/voiceAiPricing.ts (vendor pages).

export const DIY = Math.round(costBreakdown(DEFAULTS).total * 10000) / 10000

export type Currency = 'usd' | 'inr'

/** Tough Tongue AI (ours): one custom price for AI calling, by volume (Tough Tongue AI team, 9 Dec 2026). */
export const TTAI = {
  usd: { low: 0.04, high: 0.05 },
  inr: { low: 3.5, high: 5 },
}

const retell = ALL_IN.find((a) => a.name.startsWith('Retell'))

/** Per-minute presets. Tough Tongue AI first; the others bill in USD (data/voiceAiPricing.ts). */
export const RATE_PRESETS: Record<Currency, { label: string; rate: number; ours?: boolean }[]> = {
  usd: [
    {
      label: `Tough Tongue AI (ours) ($${TTAI.usd.low}–$${TTAI.usd.high})`,
      rate: TTAI.usd.high,
      ours: true,
    },
    { label: `List-price parts, self-hosted ($${DIY})`, rate: DIY },
    ...(retell ? [{ label: `${retell.name} ($${retell.perMin})`, rate: retell.perMin }] : []),
  ],
  inr: [
    {
      label: `Tough Tongue AI (ours) (₹${TTAI.inr.low}–₹${TTAI.inr.high})`,
      rate: TTAI.inr.high,
      ours: true,
    },
  ],
}

export type Key = 'dials' | 'connect' | 'mins' | 'meetings' | 'rate' | 'human' | 'perDay' | 'days'

export const FIELDS: {
  key: Key
  label: string
  hint: string
  min: number
  max: number
  step: string
}[] = [
  {
    key: 'dials',
    label: 'Dials per month',
    hint: 'From your dialer',
    min: 1,
    max: 1000000,
    step: '100',
  },
  {
    key: 'connect',
    label: 'Connect rate, %',
    hint: 'Calls a person answers',
    min: 0,
    max: 100,
    step: 'any',
  },
  {
    key: 'mins',
    label: 'Minutes per connected call',
    hint: 'Average talk time',
    min: 0.1,
    max: 60,
    step: 'any',
  },
  {
    key: 'meetings',
    label: 'Meetings per 100 connects',
    hint: 'Booked, not held',
    min: 0,
    max: 100,
    step: 'any',
  },
  {
    key: 'rate',
    label: 'AI cost per minute',
    hint: 'Pick a preset or type',
    min: 0,
    max: 50,
    step: 'any',
  },
  {
    key: 'human',
    label: 'Cost of one caller per month',
    hint: 'Salary + tools + manager share',
    min: 0,
    max: 1000000,
    step: '100',
  },
  {
    key: 'perDay',
    label: 'Dials per caller per day',
    hint: 'From your team’s logs',
    min: 1,
    max: 1000,
    step: '5',
  },
  { key: 'days', label: 'Working days per month', hint: '', min: 1, max: 31, step: '1' },
]

export const EXAMPLE: Record<Key, number> = {
  dials: 10000,
  connect: 50,
  mins: 2,
  meetings: 3,
  rate: DIY,
  human: 4000,
  perDay: 60,
  days: 21,
}

/** Slider ranges (typing in the box can still go beyond them). */
export function sliderRange(key: Key, c: Currency): { min: number; max: number; step: number } {
  const r: Record<Key, [number, number, number]> = {
    dials: [1000, 100000, 1000],
    connect: [1, 80, 1],
    mins: [0.5, 10, 0.5],
    meetings: [0, 20, 0.5],
    rate: c === 'usd' ? [0.01, 0.3, 0.005] : [1, 25, 0.5],
    human: c === 'usd' ? [1000, 12000, 100] : [8000, 80000, 1000],
    perDay: [20, 300, 10],
    days: [15, 30, 1],
  }
  const [min, max, step] = r[key]
  return { min, max, step }
}

/** Calculator starting values per currency (examples to change; the AI rate is Tough Tongue AI's). */
export const START: Record<Currency, Record<Key, number>> = {
  usd: { ...EXAMPLE, rate: TTAI.usd.high },
  inr: { ...EXAMPLE, rate: TTAI.inr.high, human: 25000 },
}

export function costPerMeeting(v: Record<Key, number>) {
  const connects = v.dials * (v.connect / 100)
  const minutes = connects * v.mins
  const meetings = connects * (v.meetings / 100)
  const aiCost = minutes * v.rate
  const callers = Math.ceil(v.dials / (v.perDay * v.days))
  const humanCost = callers * v.human
  return {
    connects,
    minutes,
    meetings,
    aiCost,
    callers,
    humanCost,
    aiPerMeeting: meetings > 0 ? aiCost / meetings : null,
    humanPerMeeting: meetings > 0 ? humanCost / meetings : null,
  }
}
