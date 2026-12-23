/**
 * Content checks and the 0–100 score for the ATS resume checker (Dec 2026).
 * Rule-based only: counting and pattern matching on the text extract.ts read. No AI model, no
 * network call. This is OUR score for how readable and how concrete a resume is; no ATS shows
 * candidates a score, and the UI says so.
 */
import type { Check, Status } from './checks'
import type { Extracted } from './extract'

// A line "starts with an action" when its first word is a verb: past tense (-ed), a common
// irregular past form, or a present-tense verb used for a current job. A whitelist of "power
// verbs" would mark good resumes down for using a verb we did not list.
const IRREGULAR = new Set(
  `built led won wrote ran cut grew drove sold taught set made took gave began held kept brought sent spent oversaw undertook rebuilt redid spoke chose found got met paid put read saw stood told understood withdrew arose became bought caught dealt drew fed flew forecast froze hit hung knew laid left lent lost meant overcame rose shot shrank sought spun spread stuck struck swept swore threw undid upheld wove`.split(
    ' '
  )
)
const PRESENT = new Set(
  `manage lead build design develop own run drive analyse analyze create deliver support maintain write plan coordinate handle prepare present review train mentor test deploy monitor negotiate sell research track report oversee conduct implement optimise optimize automate`.split(
    ' '
  )
)
const NOT_VERB = new Set(
  `based related skilled experienced interested needed dedicated motivated`.split(' ')
)
export const startsWithAction = (w: string) =>
  !NOT_VERB.has(w) && (/[a-z]{2,}ed$/.test(w) || IRREGULAR.has(w) || PRESENT.has(w))
const WEAK =
  /^(responsible for|worked on|helped|assisted|involved in|duties included|tasked with|participated in)\b/i
const FILLER =
  /\b(hard[- ]?working|team player|quick learner|go[- ]getter|detail[- ]oriented|self[- ]motivated|results[- ]driven|passionate|dynamic|synergy)\b/gi
const YEAR = /\b(19|20)\d{2}\b/g
const LINK = /(linkedin\.com\/in\/|github\.com\/|behance\.net\/|portfolio|https?:\/\/)/i

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean)
const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0)

/** Lines long enough to be an experience or project line, with any bullet mark removed. */
export function bodyLines(ex: Extracted): string[] {
  const src = ex.lines.length ? ex.lines.map((l) => l.text) : ex.streamText.split('\n')
  return src
    .map((l) => l.replace(/^[\s•·▪◦\-–*●○■]+/, '').trim())
    .filter((l) => words(l).length >= 7 && !/@/.test(l))
}

export function contentChecks(ex: Extracted): Check[] {
  const text = ex.streamText || ''
  const total = words(text).length
  if (total < 40) return []
  const lines = bodyLines(ex)
  const c: Check[] = []
  const clamp = (x: number) => Math.max(0, Math.min(1, x))
  /** status comes from the credit, so the chip and the points always agree */
  const add = (id: string, label: string, credit: number, detail: string, fix: string) => {
    const k = clamp(credit)
    const status: Status = k >= 0.85 ? 'pass' : k >= 0.45 ? 'warn' : 'fail'
    c.push({
      id,
      label,
      status,
      detail,
      fix: status === 'pass' ? undefined : fix,
      sources: [],
      credit: k,
    })
  }

  const withNum = lines.filter((l) => /\d/.test(l.replace(YEAR, ''))).length
  const numShare = pct(withNum, lines.length)
  add(
    'numbers',
    'Lines with a number',
    numShare / 60,
    `${withNum} of ${lines.length} full lines carry a number (${numShare}%). Years are not counted.`,
    'Add how many, how much or how fast to your experience and project lines: team size, money, time saved, users.'
  )

  const first = lines.map(
    (l) =>
      words(l)[0]
        ?.toLowerCase()
        .replace(/[^a-z]/g, '') ?? ''
  )
  const weak = lines.filter((l) => WEAK.test(l)).length
  const strong = lines.filter((l, i) => !WEAK.test(l) && startsWithAction(first[i])).length
  const strongShare = pct(strong, lines.length)
  add(
    'verbs',
    'Lines that start with an action',
    strongShare / 75 - weak * 0.12,
    `${strong} of ${lines.length} full lines start with a verb (built, led, reduced…); ${weak} start with a weak opener such as "responsible for" or "worked on".`,
    'Start each line with what you did: "Built", "Led", "Reduced". Replace "Responsible for X" with the result of X.'
  )

  add(
    'length',
    'Length',
    total < 200 ? (total - 80) / 120 : total <= 1000 ? 1 : 1 - (total - 1000) / 850,
    `${total} words. One page is usually 250 to 700 words; two pages up to about 1,000.`,
    total < 200
      ? 'Too thin to judge you on. Add projects, internships or positions of responsibility with results.'
      : 'Cut older or weaker lines so the strongest ones are seen in a 10-second skim.'
  )

  const years = new Set(text.match(YEAR) ?? []).size
  add(
    'dates',
    'Dates a system can place',
    years >= 2 ? 1 : years * 0.5,
    `${years} different year${years === 1 ? '' : 's'} found in the text.`,
    'Give start and end dates (month and year) for each job, internship and degree.'
  )

  const hasLink = LINK.test(text) || LINK.test(ex.headerFooter.text)
  add(
    'link',
    'A link to more of your work',
    hasLink ? 1 : 0.5,
    hasLink
      ? 'A LinkedIn, GitHub or portfolio link was found.'
      : 'No LinkedIn, GitHub or portfolio link was found in the text.',
    'Add your LinkedIn URL as plain text next to your email.'
  )

  const filler = (text.match(FILLER) ?? []).length
  const firstPerson = (text.match(/\b(I|my|me)\b/g) ?? []).length
  add(
    'filler',
    'No filler words',
    1 - filler * 0.15 - Math.max(0, firstPerson - 2) * 0.06,
    `${filler} filler phrase${filler === 1 ? '' : 's'} (hard-working, team player, passionate…) and ${firstPerson} use${firstPerson === 1 ? '' : 's'} of "I", "my" or "me".`,
    'Delete the adjectives and show the trait in a line with a result. Drop "I" and "my": resume lines start with the verb.'
  )
  const counts = new Map<string, number>()
  first.filter(startsWithAction).forEach((w) => counts.set(w, (counts.get(w) ?? 0) + 1))
  const repeated = [...counts.entries()].filter(([, n]) => n >= 4).map(([w, n]) => `${w} (${n})`)
  add(
    'repeat',
    'Varied opening words',
    1 - repeated.length * 0.3,
    repeated.length === 0
      ? 'No opening verb is used four or more times.'
      : `Used four or more times to open a line: ${repeated.join(', ')}.`,
    'Swap some for a more exact verb: what did you actually do?'
  )

  const long = lines.filter((l) => words(l).length > 38).length
  add(
    'long',
    'Lines short enough to skim',
    1 - long * 0.25,
    long === 0
      ? 'No line runs past about two printed lines.'
      : `${long} line${long === 1 ? ' runs' : 's run'} past 38 words.`,
    'Split long lines in two, or cut the setup and keep the result.'
  )
  return c
}

/**
 * Points per check. File checks: can software read it (about 40% of the total). Content checks:
 * are the lines concrete (about 60%). Weights follow how much each problem costs a candidate:
 * unreadable text and jumbled columns most, file size and page count least.
 */
const POINTS: Record<string, number> = {
  text: 12,
  columns: 9,
  contact: 7,
  headings: 7,
  type: 6,
  tables: 5,
  boxes: 5,
  password: 4,
  header: 4,
  glyphs: 3,
  images: 2,
  size: 1,
  pages: 1,
  numbers: 40,
  verbs: 20,
  filler: 9,
  length: 8,
  dates: 6,
  long: 5,
  repeat: 4,
  link: 3,
}
/** A failed file check also scales the whole score: good lines help less if software cannot read them. */
const DAMP: Record<string, number> = {
  text: 0.4,
  password: 0.3,
  type: 0.45,
  columns: 0.86,
  boxes: 0.9,
  tables: 0.92,
  contact: 0.9,
  headings: 0.93,
  header: 0.95,
  glyphs: 0.93,
}
const VALUE: Record<Status, number | null> = { pass: 1, warn: 0.5, fail: 0, na: null }

function tally(checks: Check[]) {
  let got = 0
  let max = 0
  for (const c of checks) {
    const v = c.credit ?? VALUE[c.status]
    if (v === null) continue
    const w = POINTS[c.id] ?? 2
    got += v * w
    max += w
  }
  return { got, max }
}

export type Score = {
  total: number
  file: number | null
  content: number | null
  band: 'Strong' | 'Good, with fixes' | 'Needs work' | 'Weak' | 'Hard to read'
}

export function scoreOf(fileChecks: Check[], content: Check[]): Score {
  const f = tally(fileChecks)
  const k = tally(content)
  const file = f.max ? Math.round((f.got / f.max) * 100) : null
  const cont = k.max ? Math.round((k.got / k.max) * 100) : null
  const damp = fileChecks
    .filter((c) => c.status === 'fail')
    .reduce((m, c) => m * (DAMP[c.id] ?? 1), 1)
  // No readable text: the lines cannot be judged, so they earn nothing.
  const max = f.max + (k.max || 95)
  const total = max ? Math.round(((f.got + k.got) / max) * 100 * damp) : 0
  const band = !k.max
    ? 'Hard to read'
    : total >= 85
      ? 'Strong'
      : total >= 68
        ? 'Good, with fixes'
        : total >= 50
          ? 'Needs work'
          : 'Weak'
  return { total, file, content: cont, band }
}
