/**
 * Content checks and the 0–100 score for the ATS resume checker (Dec 2026).
 * Rule-based only: counting and pattern matching on the text extract.ts read. No AI model, no
 * network call. This is OUR score for how readable and how concrete a resume is; no ATS shows
 * candidates a score, and the UI says so.
 */
import type { Check, Status } from './checks'
import { findMisspellings } from './misspellings'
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
  `based related skilled experienced interested needed dedicated motivated looking seeking willing hardworking outstanding`.split(
    ' '
  )
)
export const startsWithAction = (w: string) =>
  !NOT_VERB.has(w) &&
  (/[a-z]{2,}ed$/.test(w) || /[a-z]{4,}ing$/.test(w) || IRREGULAR.has(w) || PRESENT.has(w))
const WEAK =
  /^(responsible for|worked on|helped|assisted|involved in|duties included|tasked with|participated in)\b/i
const FILLER =
  /\b(hard[- ]?working|team player|quick learner|go[- ]getter|detail[- ]oriented|self[- ]motivated|results[- ]driven|passionate|synergy)\b/gi
const YEAR = /\b(19|20)\d{2}\b/g
/**
 * A capital I that is not the pronoun: a Roman numeral after a counting word ("Phase I", "Tier-I",
 * "Group I", "Semester I"), or part of a term ("I/O", "I-9", "A.I.", "R&I"). No lookbehind: older
 * Safari cannot parse it.
 */
const ROMAN_ONE =
  /\b(phase|class|tier|level|part|type|grade|stage|category|schedule|series|world war|group|semester|paper|division|module|unit|section|volume|round|term|scale)[\s-]+I\b/gi
const I_BEFORE_MARK = /(^|[^A-Za-z])I(?=\/|-\d|\.)/g
const I_AFTER_MARK = /([./&])I\b/g
/** The text with every non-pronoun "I" blanked, ready for the first-person test. */
const withoutNumeralI = (s: string) =>
  s.replace(ROMAN_ONE, ' ').replace(I_BEFORE_MARK, '$1 ').replace(I_AFTER_MARK, '$1 ')
const LINK = /(linkedin\.com\/in\/|github\.com\/|behance\.net\/|portfolio|https?:\/\/)/i

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean)
const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0)

/**
 * Remove the bullet mark, and the short label some layouts print to the left of a bullet
 * ("GenAI Adoption  - Secured 2 RFP wins"): a parser reads label and bullet as one line, but the
 * sentence a person reads starts after the dash.
 */
export function stripLabel(line: string): string {
  const l = line.replace(/^[\s•·▪◦\-–*●○■]+/, '').trim()
  const m = l.match(/^(.{1,40}?)\s+[-–•·▪●]\s+(\S.*)$/)
  if (m && words(m[1]).length <= 4 && !/\d/.test(m[1]) && words(m[2]).length >= 5) {
    const first = words(m[2])[0]
      .toLowerCase()
      .replace(/[^a-z]/g, '')
    if (startsWithAction(first) || WEAK.test(m[2])) return m[2].trim()
  }
  return l
}

const MONTH = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?[\s’'-]*\d{2,4}\b/i
const firstWord = (l: string) => (words(l)[0] ?? '').toLowerCase().replace(/[^a-z]/g, '')

/**
 * The lines we judge: sentences a person wrote about their work. Left out, because judging them
 * marks good resumes down: contact lines, "A | B | C" headlines, the second half of a wrapped
 * sentence (starts in lower case), and job-title or degree lines (a date, no action word first).
 */
export function bodyLines(ex: Extracted): string[] {
  const src = ex.lines.length ? ex.lines.map((l) => l.text) : ex.streamText.split('\n')
  return src.map(stripLabel).filter((l) => {
    if (words(l).length < 7 || /@/.test(l)) return false
    if ((l.match(/\|/g) ?? []).length >= 2) return false
    // a lower-case start means the second half of a wrapped line, but only in a parsed file:
    // text typed into our builder has no wrapped lines
    if (ex.lines.length && /^[a-z]/.test(l)) return false
    const titleLine =
      (MONTH.test(l) || YEAR.test(l)) && !startsWithAction(firstWord(l)) && !WEAK.test(l)
    YEAR.lastIndex = 0
    return !titleLine
  })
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

  const hasLink = LINK.test(text) || LINK.test(ex.headerFooter?.text ?? '')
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
  const firstPerson = (withoutNumeralI(text).match(/\b(I|my|me)\b/g) ?? []).length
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
  const typos = findMisspellings(text)
  add(
    'spelling',
    'No common spelling mistakes',
    1 - typos.length * 0.34,
    typos.length === 0
      ? 'None of the 233 most common resume misspellings appear.'
      : `Found: ${typos
          .slice(0, 6)
          .map((t) => `${t.wrong} (should be ${t.right})`)
          .join(', ')}.`,
    'Fix these, then read the whole resume aloud once: this check knows only the most common mistakes.'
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
  spelling: 6,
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

export type Band = 'Strong' | 'Good, with fixes' | 'Needs work' | 'Weak' | 'Hard to read'
export type Pillar = {
  id: 'parse' | 'impact' | 'match'
  label: string
  question: string
  score: number | null
}
export type Fix = { id: string; label: string; fix: string; gain: number; pillar: Pillar['id'] }
export type Match = {
  coverage: number
  matched: string[]
  missing: string[]
  title: string | null
  titleFound: boolean
  keywords: number
  /** 'role' = matched against our list of common terms for a role, not a real job post */
  source?: 'post' | 'role'
}
export type Score = {
  total: number
  file: number | null
  content: number | null
  band: Band
  pillars: Pillar[]
  fixes: Fix[]
  weights: { parse: number; impact: number; match: number }
}

const bandOf = (total: number, readable: boolean): Band =>
  !readable
    ? 'Hard to read'
    : total >= 85
      ? 'Strong'
      : total >= 68
        ? 'Good, with fixes'
        : total >= 50
          ? 'Needs work'
          : 'Weak'

/**
 * The score, in three parts that mirror what happens to a resume after "Apply" (research:
 * docs/research/2026-12-24-ats-score-method.md). Hiring systems do not grade resumes 0–100; they
 * (1) parse the file into fields, (2) let recruiters search and filter by the job's terms, and
 * then (3) a person skims it. So:
 *   parse  = can software read the file and find your details       (file checks)
 *   match  = does it contain the terms in the job post you pasted   (only when a job post is given)
 *   impact = are the lines concrete enough for a 10-second skim     (content checks)
 * Without a job post: parse 40, impact 60 (24 Dec: at 50/50 a resume of pure duties still scored 65,
 * because a clean file alone earned half the marks; five other checkers were compared that day). With one: parse 35, match 35, impact 30.
 */
/**
 * A brochure or a report is not a resume, and scoring it as one misleads. No email or phone and
 * fewer than two of Experience / Education / Skills means this is very likely another document.
 */
export function looksLikeResume(fileChecks: Check[]): boolean {
  const st = (id: string) => fileChecks.find((c) => c.id === id)?.status
  if (st('text') === 'fail') return true // unreadable: we cannot tell, the Parsing message covers it
  return !(st('contact') === 'fail' && st('headings') === 'fail')
}

export function scoreOf(fileChecks: Check[], content: Check[], match?: Match | null): Score {
  const f = tally(fileChecks)
  const k = tally(content)
  const damp = fileChecks
    .filter((c) => c.status === 'fail')
    .reduce((m, c) => m * (DAMP[c.id] ?? 1), 1)
  const readable = k.max > 0
  const parse = f.max ? Math.round((f.got / f.max) * 100 * damp) : 0
  const impact = readable ? Math.round((k.got / k.max) * 100) : null
  const hasMatch = !!match && match.keywords >= 3
  const matchScore = hasMatch
    ? Math.min(100, Math.round(match!.coverage * 0.9 + (match!.titleFound ? 10 : 0)))
    : null
  // A role list is our guess at what a post would ask for, so it weighs less than a real post.
  const weights = !hasMatch
    ? { parse: 40, match: 0, impact: 60 }
    : match!.source === 'role'
      ? { parse: 35, match: 20, impact: 45 }
      : { parse: 35, match: 35, impact: 30 }
  // A file a parser trips on also hurts what it extracts from your lines and for search, so part of
  // the same factor (its square root) applies to the whole score, not only to Parsing.
  const total = Math.round(
    ((parse * weights.parse + (impact ?? 0) * weights.impact + (matchScore ?? 0) * weights.match) /
      100) *
      Math.pow(damp, 0.6)
  )

  // What to fix first: points the resume would gain on the total if each check were perfect.
  const fixes: Fix[] = []
  for (const c of fileChecks) {
    const v = c.credit ?? VALUE[c.status]
    if (v === null || v >= 1 || !f.max) continue
    const share = ((POINTS[c.id] ?? 2) * (1 - v)) / f.max
    const dampGain = c.status === 'fail' ? 1 - (DAMP[c.id] ?? 1) : 0
    fixes.push({
      id: c.id,
      label: c.label,
      fix: c.fix ?? c.detail,
      pillar: 'parse',
      gain: (share + dampGain) * weights.parse,
    })
  }
  for (const c of content) {
    const v = c.credit ?? VALUE[c.status]
    if (v === null || v >= 0.85 || !k.max) continue
    fixes.push({
      id: c.id,
      label: c.label,
      fix: c.fix ?? c.detail,
      pillar: 'impact',
      gain: (((POINTS[c.id] ?? 2) * (1 - v)) / k.max) * weights.impact,
    })
  }
  if (hasMatch && match!.missing.length) {
    fixes.push({
      id: 'match',
      label: 'Terms from the job post that are missing',
      fix: `If you truly have them, add: ${match!.missing.slice(0, 6).join(', ')}${match!.missing.length > 6 ? '…' : ''}. Use the job post's exact words.`,
      pillar: 'match',
      gain: ((100 - (matchScore ?? 0)) / 100) * weights.match,
    })
  }
  fixes.sort((a, b) => b.gain - a.gain)

  return {
    total,
    file: f.max ? Math.round((f.got / f.max) * 100) : null,
    content: impact,
    band: bandOf(total, readable),
    weights,
    pillars: [
      { id: 'parse', label: 'Parsing', question: 'Can a hiring system read it?', score: parse },
      {
        id: 'match',
        label: 'Job match',
        question: 'Will a recruiter’s search find you?',
        score: matchScore,
      },
      { id: 'impact', label: 'Impact', question: 'Will a person keep reading?', score: impact },
    ],
    fixes: fixes.map((x) => ({ ...x, gain: Math.max(1, Math.round(x.gain)) })),
  }
}

export type LineNote = { text: string; tags: string[] }

/** The reader's own lines: the strongest, and the ones to rewrite, each with the reason. */
export function lineFeedback(ex: Extracted): { strong: LineNote[]; rewrite: LineNote[] } {
  const strong: LineNote[] = []
  const rewrite: LineNote[] = []
  for (const l of bodyLines(ex)) {
    const w = words(l)
    const first = w[0]?.toLowerCase().replace(/[^a-z]/g, '') ?? ''
    const hasNum = /\d/.test(l.replace(YEAR, ''))
    const weak = WEAK.test(l)
    const action = !weak && startsWithAction(first)
    const filler = FILLER.test(l)
    FILLER.lastIndex = 0
    const firstPerson = /\b(I|my)\b/.test(withoutNumeralI(l))
    // skill lists and headers are not sentences: skip lines that are mostly commas
    if ((l.match(/,/g) ?? []).length >= 4 && !hasNum) continue
    const tags: string[] = []
    if (weak) tags.push('weak opener')
    else if (!action) tags.push('no action word first')
    if (!hasNum) tags.push('no number')
    if (w.length > 38) tags.push('too long')
    if (filler) tags.push('filler words')
    if (firstPerson) tags.push('uses “I” or “my”')
    const text = l.length > 190 ? l.slice(0, 187) + '…' : l
    if (action && hasNum && w.length <= 38 && !filler)
      strong.push({ text, tags: ['action first', 'has a number'] })
    else if (tags.length >= 2 || weak || filler) rewrite.push({ text, tags })
  }
  rewrite.sort((a, b) => b.tags.length - a.tags.length)
  return { strong: strong.slice(0, 3), rewrite: rewrite.slice(0, 5) }
}

/**
 * Coaching for ONE line while it is being typed (the resume builder). Same rules as the checker,
 * so a resume built here scores well there. Returns nothing until there is enough to judge.
 */
export type BulletCoach = {
  /** 0 to 3: an action word first, a number, a length a person can skim */
  strength: 0 | 1 | 2 | 3
  good: string[]
  fix: string[]
}
export function coachBullet(raw: string): BulletCoach | null {
  const line = raw.replace(/\*\*/g, '').trim()
  const w = words(line)
  if (w.length < 4) return null
  const first = w[0].toLowerCase().replace(/[^a-z]/g, '')
  const weak = WEAK.test(line)
  const action = !weak && startsWithAction(first)
  const hasNum = /\d/.test(line.replace(YEAR, ''))
  YEAR.lastIndex = 0
  const okLength = w.length >= 8 && w.length <= 38
  const good: string[] = []
  const fix: string[] = []
  if (action) good.push('Starts with an action')
  else
    fix.push(
      weak
        ? 'Swap the opener for what you did: "Built", "Led", "Cut"'
        : 'Start with what you did: "Built", "Led", "Cut"'
    )
  if (hasNum) good.push('Has a number')
  else fix.push('Add a number: how many, how much, how fast')
  if (w.length > 38) fix.push('Too long: split it or cut the setup')
  else if (w.length < 8) fix.push('Add the result: what changed because of it')
  if (FILLER.test(line)) fix.push('Drop the filler words')
  FILLER.lastIndex = 0
  if (/\b(I|my)\b/.test(withoutNumeralI(line))) fix.push('Drop "I" and "my"')
  const typos = findMisspellings(line)
  if (typos.length) fix.push(`Spelling: ${typos.map((t) => `${t.wrong} → ${t.right}`).join(', ')}`)
  const strength = ((action ? 1 : 0) + (hasNum ? 1 : 0) + (okLength ? 1 : 0)) as 0 | 1 | 2 | 3
  return { strength, good, fix }
}
