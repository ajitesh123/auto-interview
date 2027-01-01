import { coachBullet } from '@/data/atsFileCheck/score'
import { findMisspellings } from '@/data/atsFileCheck/misspellings'
import type { FullResume } from '@/lib/resumeDoc/model'

/** One question at a time about a weak line. Nothing is invented: every word or number added is theirs. */
export type Need = 'verb' | 'number' | 'trim'
export type Target = { sec: 'experience' | 'projects' | 'leadership'; i: number; j: number }
export type Weak = Target & { line: string; needs: Need[]; where: string }

const OPENER =
  /^(?:was |were |i |i was |my (?:role|job|work) (?:was|is|included?) (?:to )?)?(?:responsible for|worked on|working on|helped (?:to |in |with )?|assisted (?:in |with )?|involved in|duties included|tasked with|participated in|part of|contributed to|in charge of|handled the|looked after)\s*/i
export const openerOf = (line: string) => line.match(OPENER)?.[0] ?? ''

/** Verbs to choose from, by what the line talks about. */
const VERBS: [RegExp, string[]][] = [
  [
    /\b(sell|sales|customer|client|deal|lead|meeting|demo|account)/i,
    ['Won', 'Managed', 'Closed', 'Grew', 'Served', 'Booked'],
  ],
  [
    /\b(report|data|analys|dashboard|excel|sql|survey|research)/i,
    ['Built', 'Analysed', 'Tracked', 'Automated', 'Presented', 'Cleaned'],
  ],
  [
    /\b(team|people|member|student|intern|staff|volunteer)/i,
    ['Led', 'Trained', 'Guided', 'Hired', 'Coordinated', 'Supported'],
  ],
  [
    /\b(event|fest|campaign|launch|workshop|drive)/i,
    ['Organised', 'Ran', 'Planned', 'Launched', 'Promoted', 'Hosted'],
  ],
  [
    /\b(app|website|code|software|feature|api|system|tool|model)/i,
    ['Built', 'Designed', 'Shipped', 'Tested', 'Improved', 'Automated'],
  ],
  [
    /\b(poster|design|video|content|posts?\b(?!-)|article|blog|copy)/i,
    ['Designed', 'Wrote', 'Created', 'Edited', 'Published', 'Produced'],
  ],
  [
    /\b(cost|budget|account|invoice|tax|audit|payment|vendor|purchase)/i,
    ['Managed', 'Reduced', 'Checked', 'Negotiated', 'Processed', 'Saved'],
  ],
]
const PAST: Record<string, string> = {
  selling: 'Sold',
  making: 'Made',
  leading: 'Led',
  running: 'Ran',
  writing: 'Wrote',
  building: 'Built',
  teaching: 'Taught',
  taking: 'Took',
  giving: 'Gave',
  doing: 'Did',
  getting: 'Got',
  bringing: 'Brought',
  keeping: 'Kept',
  finding: 'Found',
  buying: 'Bought',
  growing: 'Grew',
  holding: 'Held',
  meeting: 'Met',
  sending: 'Sent',
  setting: 'Set',
  speaking: 'Spoke',
  driving: 'Drove',
  overseeing: 'Oversaw',
  drawing: 'Drew',
  cutting: 'Cut',
  putting: 'Put',
  dealing: 'Dealt',
  seeing: 'Saw',
  understanding: 'Understood',
  choosing: 'Chose',
  winning: 'Won',
  planning: 'Planned',
  shipping: 'Shipped',
  scanning: 'Scanned',
  mapping: 'Mapped',
  developing: 'Developed',
  visiting: 'Visited',
  editing: 'Edited',
  monitoring: 'Monitored',
  answering: 'Answered',
  coordinating: 'Coordinated',
  supporting: 'Supported',
  offering: 'Offered',
  entering: 'Entered',
  delivering: 'Delivered',
  engineering: 'Engineered',
  recovering: 'Recovered',
  gathering: 'Gathered',
  testing: 'Tested',
  training: 'Trained',
  maintaining: 'Maintained',
  explaining: 'Explained',
  obtaining: 'Obtained',
  checking: 'Checked',
  cleaning: 'Cleaned',
  preparing: 'Prepared',
  scheduling: 'Scheduled',
}
/** "selling" → "Sold", "handling" → "Handled", "auditing" → "Audited". */
export function pastOf(w: string): string {
  const g = w.toLowerCase()
  if (PAST[g]) return PAST[g]
  if (!/^[a-z]{3,}ing$/.test(g)) return ''
  const stem = g.slice(0, -3)
  let out = `${stem}ed`
  if (/(.)\1$/.test(stem))
    out = `${stem}ed` // "shipping" → "shipped"
  else if (/[^aeiou]y$/.test(stem)) out = `${stem.slice(0, -1)}ied`
  return out[0].toUpperCase() + out.slice(1)
}
const firstGerund = (line: string) =>
  line.replace(OPENER, '').match(/^(?:and )?([a-z]{3,}ing)\s+/i)?.[1] ?? ''

/** Six verbs to tap: the person's own word in the past tense first, then ones that fit the topic. */
export function verbsFor(line: string): string[] {
  const own = pastOf(firstGerund(line))
  const hit = VERBS.find(([re]) => re.test(line))
  const list = [own, ...(hit ? hit[1] : ['Led', 'Built', 'Improved', 'Ran', 'Managed', 'Created'])]
  return list.filter((v, i) => v && list.indexOf(v) === i).slice(0, 6)
}

/** "Responsible for selling two-wheelers" + "Sold" → "Sold two-wheelers". */
export function withVerb(line: string, verb: string): string {
  let rest = line.replace(OPENER, '').trim()
  if (firstGerund(line)) rest = rest.replace(/^(?:and )?[a-z]{3,}ing\s+/i, '')
  // a normal first word goes to lower case; a name or an acronym keeps its capital
  const lower =
    /^(The|A|An|My|Our|All|Daily|Weekly|Monthly|New|Different|Customer|Team|Used|Made|Various|Sales|Data)\b/.test(
      rest
    )
  return `${verb} ${lower ? rest[0].toLowerCase() + rest.slice(1) : rest}`.trim()
}

export type NumberKind = {
  id: string
  ask: string
  unit: string
  eg: string
  make: (n: string) => string
}
const grp = (n: string) => (/^\d{4,}$/.test(n) ? Number(n).toLocaleString('en-IN') : n)
/** What the number counts. `make` gives the words that go on the end of the line. */
export const NUMBERS: NumberKind[] = [
  {
    id: 'people',
    ask: 'How many people did it reach or help?',
    unit: 'people',
    eg: '60',
    make: (n) => `for ${grp(n)} people`,
  },
  {
    id: 'often',
    ask: 'How many did you do in a week?',
    unit: 'a week',
    eg: '20',
    make: (n) => `at ${grp(n)} a week`,
  },
  {
    id: 'team',
    ask: 'How many people were on the team?',
    unit: 'people',
    eg: '5',
    make: (n) => `with a team of ${grp(n)}`,
  },
  {
    id: 'money',
    ask: 'How much money was involved?',
    unit: '₹',
    eg: '2 lakh',
    make: (n) => `worth ${/^[\d,.]/.test(n) ? `₹${grp(n)}` : n}`,
  },
  {
    id: 'better',
    ask: 'By how much did it get better?',
    unit: '%',
    eg: '15',
    make: (n) => `improving results by ${n.replace(/%$/, '')}%`,
  },
  {
    id: 'time',
    ask: 'How many hours a week did it save?',
    unit: 'hours a week',
    eg: '4',
    make: (n) => `saving ${grp(n)} hours a week`,
  },
  {
    id: 'length',
    ask: 'How long did it take?',
    unit: 'weeks',
    eg: '6',
    make: (n) => `in ${grp(n)} weeks`,
  },
]
const COMMA = new Set(['better', 'time'])
export function withNumber(line: string, kind: NumberKind, n: string): string {
  const v = n.trim()
  if (!v) return line
  const end = line.replace(/[.;,\s]+$/, '')
  return `${end}${COMMA.has(kind.id) ? ',' : ''} ${kind.make(v)}`
}

const FILLER =
  /\b(successfully|effectively|efficiently|various|several|very|really|hard[- ]?working|passionately|etc\.?|in order)\b\s*/gi
/** Safe clean-up that needs no answer: spelling, filler words, double spaces, a stray full stop. */
export function autoTidy(line: string): string {
  let s = line
  for (const t of findMisspellings(s)) {
    const re = new RegExp(`\\b${t.wrong.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi')
    s = s.replace(re, (m) =>
      /^[A-Z]/.test(m) ? t.right[0].toUpperCase() + t.right.slice(1) : t.right
    )
  }
  s = s
    .replace(FILLER, '')
    .replace(/\s+([,.;])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
  return s ? s[0].toUpperCase() + s.slice(1) : line
}

export function weakLines(d: FullResume): Weak[] {
  const out: Weak[] = []
  const look = (sec: Target['sec'], i: number, where: string, bullets: string[]) =>
    bullets.forEach((line, j) => {
      const c = coachBullet(line)
      const words = line.trim().split(/\s+/).length
      const needs: Need[] = []
      if (!c) {
        if (openerOf(line)) needs.push('verb')
        if (words >= 2 && words < 4) needs.push('number')
      } else {
        if (openerOf(line) || !c.good.includes('Starts with an action')) needs.push('verb')
        if (!c.good.includes('Has a number')) needs.push('number')
      }
      if (words > 32) needs.push('trim')
      if (needs.length) out.push({ sec, i, j, line, needs, where })
    })
  ;(d.experience ?? []).forEach((e, i) =>
    look('experience', i, e.company || e.jobTitle, e.bullets ?? [])
  )
  ;(d.projects ?? []).forEach((e, i) => look('projects', i, e.projectName, e.bullets ?? []))
  ;(d.leadership ?? []).forEach((e, i) =>
    look('leadership', i, e.organization || e.title, e.bullets ?? [])
  )
  return out.sort((a, b) => b.needs.length - a.needs.length)
}

export const skipKeyOf = (need: Need, w: Weak) => `${need}|${w.sec}|${w.i}|${w.j}|${w.line}`
/** Weak lines still waiting for an answer: not the ones the person chose to keep as they are. */
export const weakLeft = (d: FullResume, skipped: string[]): Weak[] =>
  weakLines(d)
    .map((w) => ({ ...w, needs: w.needs.filter((n) => !skipped.includes(skipKeyOf(n, w))) }))
    .filter((w) => w.needs.length)
/** The checker's score, held back 3 points for each line still to polish, so 100 means nothing is left.
 *  Counts every line on the page: cutting "Responsible for" makes a line short, and that must not cost points. */
export const gameScore = (raw: number, lines: number, left: number): number =>
  Math.max(0, (lines < 5 ? Math.min(60, raw) : raw) - Math.min(15, left * 3))

/** Cut points for a long line: tap the parts to drop. */
export const chunksOf = (line: string): string[] =>
  line
    .replace(/([,;])\s+/g, '$1\u0001')
    .replace(
      /\s+(which|while|ensuring|thereby|resulting in|leading to|in order to|and also)\b/gi,
      '\u0001$1'
    )
    .split('\u0001')
    .filter(Boolean)
