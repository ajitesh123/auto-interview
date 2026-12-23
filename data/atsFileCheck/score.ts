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
  const add = (id: string, label: string, status: Status, detail: string, fix?: string) =>
    c.push({ id, label, status, detail, fix, sources: [] })

  const withNum = lines.filter((l) => /\d/.test(l.replace(YEAR, ''))).length
  const numShare = pct(withNum, lines.length)
  add(
    'numbers',
    'Lines with a number',
    numShare >= 30 ? 'pass' : numShare >= 12 ? 'warn' : 'fail',
    `${withNum} of ${lines.length} full lines carry a number (${numShare}%). Years are not counted.`,
    numShare >= 30
      ? undefined
      : 'Add how many, how much or how fast to your experience and project lines: team size, money, time saved, users.'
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
    weak <= 1 && strongShare >= 45 ? 'pass' : weak >= 3 || strongShare < 20 ? 'fail' : 'warn',
    `${strong} of ${lines.length} full lines start with a verb (built, led, reduced…); ${weak} start with a weak opener such as "responsible for" or "worked on".`,
    weak <= 1 && strongShare >= 45
      ? undefined
      : 'Start each line with what you did: "Built", "Led", "Reduced". Replace "Responsible for X" with the result of X.'
  )

  add(
    'length',
    'Length',
    total >= 200 && total <= 1000 ? 'pass' : total < 120 || total > 1400 ? 'fail' : 'warn',
    `${total} words. One page is usually 250 to 700 words; two pages up to about 1,000.`,
    total < 200
      ? 'Too thin to judge you on. Add projects, internships or positions of responsibility with results.'
      : total > 1000
        ? 'Cut older or weaker lines so the strongest ones are seen in a 10-second skim.'
        : undefined
  )

  const years = new Set(text.match(YEAR) ?? []).size
  add(
    'dates',
    'Dates a system can place',
    years >= 2 ? 'pass' : years === 1 ? 'warn' : 'fail',
    `${years} different year${years === 1 ? '' : 's'} found in the text.`,
    years >= 2
      ? undefined
      : 'Give start and end dates (month and year) for each job, internship and degree.'
  )

  const hasLink = LINK.test(text) || LINK.test(ex.headerFooter.text)
  add(
    'link',
    'A link to more of your work',
    hasLink ? 'pass' : 'warn',
    hasLink
      ? 'A LinkedIn, GitHub or portfolio link was found.'
      : 'No LinkedIn, GitHub or portfolio link was found in the text.',
    hasLink ? undefined : 'Add your LinkedIn URL as plain text next to your email.'
  )

  const filler = (text.match(FILLER) ?? []).length
  const firstPerson = (text.match(/\b(I|my|me)\b/g) ?? []).length
  add(
    'filler',
    'No filler words',
    filler <= 1 && firstPerson <= 3 ? 'pass' : filler > 4 || firstPerson > 10 ? 'fail' : 'warn',
    `${filler} filler phrase${filler === 1 ? '' : 's'} (hard-working, team player, passionate…) and ${firstPerson} use${firstPerson === 1 ? '' : 's'} of "I", "my" or "me".`,
    filler <= 1 && firstPerson <= 3
      ? undefined
      : 'Delete the adjectives and show the trait in a line with a result. Drop "I" and "my": resume lines start with the verb.'
  )
  const counts = new Map<string, number>()
  first.filter(startsWithAction).forEach((w) => counts.set(w, (counts.get(w) ?? 0) + 1))
  const repeated = [...counts.entries()].filter(([, n]) => n >= 4).map(([w, n]) => `${w} (${n})`)
  add(
    'repeat',
    'Varied opening words',
    repeated.length === 0 ? 'pass' : 'warn',
    repeated.length === 0
      ? 'No opening verb is used four or more times.'
      : `Used four or more times to open a line: ${repeated.join(', ')}.`,
    repeated.length === 0 ? undefined : 'Swap some for a more exact verb: what did you actually do?'
  )

  const long = lines.filter((l) => words(l).length > 38).length
  add(
    'long',
    'Lines short enough to skim',
    long === 0 ? 'pass' : long <= 2 ? 'warn' : 'fail',
    long === 0
      ? 'No line runs past about two printed lines.'
      : `${long} line${long === 1 ? ' runs' : 's run'} past 38 words.`,
    long === 0 ? undefined : 'Split long lines in two, or cut the setup and keep the result.'
  )
  return c
}

/** Numbers and action openers matter most to a recruiter, so they count double. */
const WEIGHT: Record<string, number> = { numbers: 2, verbs: 2 }

const VALUE: Record<Status, number | null> = { pass: 1, warn: 0.5, fail: 0, na: null }
const avg = (checks: Check[]) => {
  let sum = 0
  let weight = 0
  for (const c of checks) {
    const v = VALUE[c.status]
    if (v === null) continue
    const w = WEIGHT[c.id] ?? 1
    sum += v * w
    weight += w
  }
  return weight ? sum / weight : null
}

export type Score = {
  total: number
  file: number | null
  content: number | null
  band: 'Strong' | 'Good, with fixes' | 'Needs work' | 'Hard to read'
}

/** 60 points for "can software read the file", 40 for "are the lines concrete". */
export function scoreOf(fileChecks: Check[], content: Check[]): Score {
  const f = avg(fileChecks)
  const k = content.length ? avg(content) : null
  const file = f === null ? null : Math.round(f * 100)
  const cont = k === null ? null : Math.round(k * 100)
  // If no text could be read, the lines cannot be judged: the file part alone, capped low.
  // A file problem a parser trips on (two columns, text boxes, no selectable text) caps the score:
  // good lines do not help if software cannot read them in order.
  const fails = fileChecks.filter((c) => c.status === 'fail').length
  const cap = fails === 0 ? 100 : fails === 1 ? 69 : 49
  const raw =
    k === null ? Math.min(35, Math.round((f ?? 0) * 60)) : Math.round((f ?? 0) * 60 + k * 40)
  const total = Math.min(raw, cap)
  const band =
    k === null
      ? 'Hard to read'
      : total >= 85
        ? 'Strong'
        : total >= 65
          ? 'Good, with fixes'
          : 'Needs work'
  return { total, file, content: cont, band }
}
