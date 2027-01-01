/**
 * "Say it out loud" feedback: fixed rules only, no AI, runs in the visitor's browser.
 * Everything here is a count or a word match. It never judges whether an answer is right.
 * Pure functions: no browser APIs. Tests: npx tsx scripts/test-speak-warmup.ts
 * No look-behind in the regular expressions: older iPhones fail to load a file that has one.
 */

/** story = "tell me about a time"; about = "tell me about yourself", "why this job"; think = cases and explain-this */
export type QuestionKind = 'story' | 'about' | 'think'

export type FixId =
  | 'short'
  | 'long'
  | 'we'
  | 'action'
  | 'result'
  | 'number'
  | 'fillers'
  | 'fast'
  | 'slow'
  | 'setup'
  | 'none'

export type CheckId = 'length' | 'pace' | 'fillers' | 'number' | 'i' | 'result'

export interface Check {
  id: CheckId
  label: string
  value: string
  ok: boolean
}

export interface StarParts {
  situation: boolean
  task: boolean
  action: boolean
  result: boolean
}

/** Counts only. This is the part that may be saved on the device: it never holds the person's words. */
export interface Counts {
  kind: QuestionKind
  words: number
  /** Seconds spoken; null when the answer was typed */
  seconds: number | null
  wpm: number | null
  fillers: number
  hasNumber: boolean
  i: number
  we: number
  hasResult: boolean
  star: StarParts | null
  checks: Check[]
  fix: FixId
}

export interface Analysis extends Counts {
  fillerList: { label: string; count: number }[]
  /** The answer cut into plain and filler pieces, in order; joined they give the answer back */
  segments: { text: string; filler: boolean }[]
  numberText: string | null
  fixTitle: string
  fixBody: string
  good: string | null
}

export const TARGET = { min: 60, max: 120 } as const
export const PACE = { min: 100, max: 180 } as const
/** Used to guess how long a typed answer would take to say */
export const TYPED_WPM = 130
/** Under this many words the counts say nothing useful */
export const MIN_WORDS = 12

interface Token {
  raw: string
  w: string
  start: number
  end: number
}

const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/^[^a-z0-9₹$€£]+|[^a-z0-9%+]+$/g, '')

function tokenise(text: string): Token[] {
  const out: Token[] = []
  const re = /[^\s—–]+/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    const w = clean(m[0])
    if (w) out.push({ raw: m[0], w, start: m.index, end: m.index + m[0].length })
  }
  return out
}

const set = (s: string) => new Set(s.split(' '))

/* ---------- filler words ---------- */

const SOUNDS = /^(u+m+|u+h+|u+h+m+|e+r+|e+r+m+|h+m+|m+h*m+)$/
const SINGLE = set('basically actually literally')
/* Words that turn "you know" and "kind of" into a real phrase */
const KNOW_BEFORE = set(
  'do did if as let would when what how that should could must may before than'
)
const KNOW_AFTER = set('how what why who where when which that the about my our your')
const KIND_BEFORE = set(
  'a the what this that some any every one same right different new another which these those each certain similar all only of'
)
/* "like" counts only where it clearly adds nothing: between joining words and a new start */
const LIKE_BEFORE = set(
  'and so but then because was were is just or basically actually really okay yeah um uh'
)
const LIKE_AFTER = set(
  "i i'm i've i'd we we're we've he she they you it's okay so really very super totally basically actually um uh yeah"
)
/* Saying one of these twice in a row is a stumble. "Different different" or "small small" is not. */
const STUMBLE = set(
  'i the we to a an and so but it in of is was my he she they you because then for on with at our this'
)

function findFillers(t: Token[]) {
  const spans: { from: number; to: number; label: string }[] = []
  const at = (i: number) => t[i]?.w ?? ''
  const endsClause = (i: number) => /[.,;:!?]$/.test(t[i]?.raw ?? '')
  for (let i = 0; i < t.length; i++) {
    const w = at(i)
    const prev = at(i - 1)
    const next = at(i + 1)
    if (SOUNDS.test(w)) spans.push({ from: i, to: i, label: 'um, uh' })
    else if (SINGLE.has(w)) spans.push({ from: i, to: i, label: w })
    else if (w === 'you' && next === 'know' && !KNOW_BEFORE.has(prev)) {
      if (endsClause(i + 1) || !KNOW_AFTER.has(at(i + 2))) {
        spans.push({ from: i, to: i + 1, label: 'you know' })
        i++
      }
    } else if ((w === 'kind' || w === 'sort') && next === 'of' && !KIND_BEFORE.has(prev)) {
      spans.push({ from: i, to: i + 1, label: `${w} of` })
      i++
    } else if (w === 'i' && next === 'mean' && prev !== 'what' && prev !== 'do') {
      spans.push({ from: i, to: i + 1, label: 'I mean' })
      i++
    } else if ((w === 'so' || w === 'and') && next === 'yeah') {
      spans.push({ from: i, to: i + 1, label: `${w} yeah` })
      i++
    } else if (w === 'like') {
      const alone = i > 0 && endsClause(i - 1) && endsClause(i)
      const doubled = prev === 'like'
      // "was it like you expected" and "it was like they said" are rare enough to accept
      if (alone || doubled || (LIKE_BEFORE.has(prev) && LIKE_AFTER.has(next)))
        spans.push({ from: i, to: i, label: 'like' })
    } else if (w === prev && STUMBLE.has(w) && !endsClause(i - 1)) {
      spans.push({ from: i, to: i, label: 'repeated word' })
    }
  }
  return spans
}

/* ---------- numbers, in digits or words ---------- */

const NUM_WORDS = set(
  'zero two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh lakhs crore crores million billion dozen percent percentage doubled tripled halved twice thrice'
)
const UNITS = set('day week month year hour minute rupee dollar lakh crore percent')
const DIGITS = /^[₹$€£]?\d[\d,.:/-]*(%|k|x|m|l|cr|bn|lpa|hrs?|mins?)?\+?$/
const TEENS_TENS =
  /^(ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty)$/

function findNumber(t: Token[]): string | null {
  for (let i = 0; i < t.length; i++) {
    const w = t[i].w
    const next = t[i + 1]?.w ?? ''
    if (DIGITS.test(w)) {
      // A bare year says when, not how much
      if (/^(19|20)\d\d$/.test(w) && !/^(people|users|customers|rupees|units|orders)$/.test(next))
        continue
      if (/^(19|20)\d\d-\d\d(\d\d)?$/.test(w)) continue
      return phrase(t, i)
    }
    // "twenty twenty two", "two thousand nineteen": a year said aloud
    if (w === 'twenty' && TEENS_TENS.test(next)) {
      i += UNIT_DIGIT.has(t[i + 2]?.w ?? '') ? 2 : 1
      continue
    }
    if (w === 'two' && next === 'thousand') {
      const k = t[i + 2]?.w === 'and' ? i + 3 : i + 2
      if (TEENS_TENS.test(t[k]?.w ?? '')) {
        i = UNIT_DIGIT.has(t[k + 1]?.w ?? '') ? k + 1 : k
        continue
      }
    }
    if (NUM_WORDS.has(w.replace(/-.*$/, ''))) return phrase(t, i)
    if (w === 'one' && UNITS.has(next)) return phrase(t, i)
    if (w === 'half' && /^(the|of|a|an|our|my)$/.test(next)) return phrase(t, i)
    if (w === 'half' && t[i - 1]?.w === 'by') return phrase(t, i)
  }
  return null
}
const UNIT_DIGIT = set('one two three four five six seven eight nine')

/** The number with the words after it: "20 percent", "three weeks" */
function phrase(t: Token[], i: number) {
  const out = [t[i].raw]
  for (let k = i + 1; k < t.length && out.length < 3; k++) {
    if (/[.,;:!?]$/.test(out[out.length - 1])) break
    out.push(t[k].raw)
    if (!NUM_WORDS.has(t[k].w)) break
  }
  return out.join(' ').replace(/[.,;:!?"”]+$/, '')
}

/* ---------- "I did" and "we" ---------- */

const I_FORMS = set("i i'm i've i'd i'll")
const WE_FORMS = set("we we're we've we'd we'll our us ours")
const NOT_ACTION_AFTER_I = set('think guess believe mean feel hope suppose know')
const IRREGULAR = set(
  'built led wrote made ran took told spoke set cut found got went sent gave met brought chose began drew taught sold did put held kept won said showed shown done given taken written spoken understood split sat read bought caught rebuilt redid'
)
const NOT_DEEDS = set(
  'needed wanted interested excited worried stressed tired confused supposed used married based bored scared pleased located'
)
const HELPERS = set(
  "have had was am were been also then just first personally immediately quickly finally directly actually basically myself never always only even not didn't did"
)

function isDeed(w: string) {
  return IRREGULAR.has(w) || (/^[a-z-]{2,}ed$/.test(w) && !NOT_DEEDS.has(w))
}

/** How many times the person says what they did: "I called", "I have prepared", "I was handling" */
function countDeeds(t: Token[]) {
  let n = 0
  for (let i = 0; i < t.length; i++) {
    if (!I_FORMS.has(t[i].w)) continue
    let helper = /'(m|ve)$/.test(t[i].w)
    for (let k = i + 1; k <= i + 4 && k < t.length; k++) {
      const w = t[k].w
      if (w === 'did' && !/^(not|n't)$/.test(t[k + 1]?.w ?? '')) {
        n++
        break
      }
      if (HELPERS.has(w)) {
        if (/^(was|am|have|had|been)$/.test(w)) helper = true
        if (w === 'not' || w === "didn't" || w === 'never') break
        continue
      }
      if (
        isDeed(w) ||
        (helper && /^[a-z]{3,}ing$/.test(w) && !/^(going|trying|thinking|feeling)$/.test(w))
      )
        n++
      break
    }
  }
  return n
}

/* ---------- story parts, by the words that usually signal them ---------- */

const RESULT_MARK =
  /\b(as a result|the (final |end |overall )?(result|results|outcome|impact)|result (was|is)|resulted in|in the end|at the end (we|i|they|it)|eventually|because of (this|that|my|our)|thanks to (this|that)|led to|which (meant|helped|saved|gave|brought)|what i (learned|learnt|changed)|i (learned|learnt)|since then|went (up|down|live|from)|came down|on time|hit (the|our|my) target|(was|were) (very |really |so )?(happy|satisfied|impressed)|(client|customer|manager|team|they) (agreed|approved|renewed|signed|accepted))\b/
const RESULT_VERB =
  /\b(increased|decreased|reduced|improved|grew|saved|cut|doubled|tripled|halved|achieved|delivered|completed|finished|won|closed|launched|shipped|solved|resolved|recovered|selected|promoted|awarded)\b/
const SITUATION =
  /\b(when (i|we|my|our|the)|last (year|month|week|quarter|summer|semester)|(at|in) my (last|previous|current|first|final|old)?\s?(company|job|role|team|internship|college|project|organi[sz]ation|year)|during|there (was|were)|we had|i had (a|an|one|two)|while (i|we|working)|at that time|back (in|then)|in (19|20)\d\d|i was (a|an|the|working|part|doing|handling|leading|interning)|i used to|the situation|the (client|customer|project|team|company) (was|had|were)|(one|two|three|four|five|few|couple of) (years?|months?|weeks?) (ago|back)|once)\b/
const TASK =
  /\b(had to|have to|needed to|my (task|role|job|goal|target|responsibility|part)|responsible for|the (task|goal|target|challenge|problem|issue|aim|deadline|objective)|deadline|asked me|(was|were) asked|supposed to|was (assigned|given)|in charge of|i wanted to|we wanted to|my manager (said|told|wanted)|problem was|challenge was)\b/

const words = (n: number) => `${n} ${n === 1 ? 'word' : 'words'}`

export function clock(seconds: number) {
  const s = Math.max(0, Math.round(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/** A question's kind, from its own wording */
export function kindOf(q: string): QuestionKind {
  const s = q.toLowerCase().replace(/’/g, "'")
  const why = /^(why|how)\b/.test(s)
  if (
    !why &&
    (/\b(a|any|the|last) time (you|when|where|your|an?)\b|\bwhen have you\b|\bhave you (ever )?(had|faced|led|handled) (a|an|any)\b|\bproud\b|\bpast conflict\b|\bdescribe a (challenge|situation)\b|\b(project|feature|workflow) you built\b|\binteraction you've had\b/.test(
      s
    ) ||
      /^tell (me|us) about (a|an|your|something)( \w+){0,2} (fail|failed|failure|mistake|conflict|achievement|project|process|experiment|campaign|workflow|owned|implemented)\b/.test(
        s
      ) ||
      /^tell (me|us) about (a|an) (failure|mistake|conflict|product or feature|campaign or|process|experiment|project)/.test(
        s
      ))
  )
    return 'story'
  if (
    /about (yourself|your)|\byourself\b|^why (do you|this|our|us|should we|are you|product|consulting|strategy|gtm|did you|accenture|tcs)|^“?why should we|your (background|career|experience|strengths|weaknesses)|see yourself|not in your resume|how do you take criticism|colleagues trust you/.test(
      s
    )
  )
    return 'about'
  return 'think'
}

export function analyse(
  input: string,
  opts: { kind: QuestionKind; seconds?: number | null }
): Analysis {
  const text = (input || '').replace(/\s+/g, ' ').trim()
  const { kind } = opts
  const t = tokenise(text)
  const n = t.length
  const given = opts.seconds
  const seconds =
    typeof given === 'number' && Number.isFinite(given) && given > 0 ? Math.round(given) : null
  /* Too little speech gives a silly pace, so leave it out */
  const wpm = seconds !== null && seconds >= 15 && n >= 20 ? Math.round((n / seconds) * 60) : null

  const spans = findFillers(t)
  const byLabel = new Map<string, number>()
  for (const s of spans) byLabel.set(s.label, (byLabel.get(s.label) ?? 0) + 1)
  const fillerList = [...byLabel]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
  const fillers = spans.length
  const per100 = n ? (fillers / n) * 100 : 0

  const segments: Analysis['segments'] = []
  let pos = 0
  for (const s of spans) {
    const a = t[s.from].start
    const b = t[s.to].end
    if (a > pos) segments.push({ text: text.slice(pos, a), filler: false })
    segments.push({ text: text.slice(a, b), filler: true })
    pos = b
  }
  if (pos < text.length) segments.push({ text: text.slice(pos), filler: false })

  const numberText = findNumber(t)
  const i = t.filter(
    (x, k) => I_FORMS.has(x.w) && !NOT_ACTION_AFTER_I.has(t[k + 1]?.w ?? '')
  ).length
  const we = t.filter((x) => WE_FORMS.has(x.w)).length
  const deeds = countDeeds(t)

  const flat = t.map((x) => x.w).join(' ')
  const late = t
    .slice(Math.floor(n * 0.45))
    .map((x) => x.w)
    .join(' ')
  const firstPart = t
    .slice(0, Math.max(25, Math.ceil(n * 0.5)))
    .map((x) => x.w)
    .join(' ')
  const hasResult = n >= MIN_WORDS && (RESULT_MARK.test(flat) || RESULT_VERB.test(late))
  const star: StarParts | null =
    kind === 'story'
      ? {
          situation: SITUATION.test(firstPart),
          task: TASK.test(flat),
          action: deeds > 0,
          result: hasResult,
        }
      : null

  /* Typed answers: how long they would take to say */
  const say = seconds ?? (n / TYPED_WPM) * 60
  const about = seconds === null ? 'about ' : ''
  const lengthOk = n >= MIN_WORDS && say >= TARGET.min && say <= TARGET.max
  const fillersOk = n >= MIN_WORDS && per100 < 3
  const weHeavy = we >= 3 && we > i

  const checks: Check[] = [
    {
      id: 'length',
      label: seconds === null ? 'Time to say it' : 'Length',
      value: `${about}${clock(say)}`,
      ok: lengthOk,
    },
  ]
  if (wpm !== null)
    checks.push({
      id: 'pace',
      label: 'Words a minute',
      value: String(wpm),
      ok: wpm >= PACE.min && wpm <= PACE.max,
    })
  checks.push({ id: 'fillers', label: 'Filler words', value: String(fillers), ok: fillersOk })
  checks.push({
    id: 'number',
    label: 'A number',
    value: numberText ? 'Yes' : 'Not found',
    ok: numberText !== null,
  })
  if (kind === 'story')
    checks.push({
      id: 'i',
      label: '“I” and “we”',
      value: `${i} and ${we}`,
      ok: deeds > 0 && !weHeavy,
    })
  if (kind !== 'think')
    checks.push({
      id: 'result',
      label: 'A result',
      value: hasResult ? 'Yes' : 'Not found',
      ok: hasResult,
    })

  /* One thing to fix, most useful first */
  let fix: FixId = 'none'
  if (n < MIN_WORDS || say < 35) fix = 'short'
  else if (kind === 'story' && weHeavy) fix = 'we'
  else if (kind === 'story' && deeds === 0) fix = 'action'
  else if (per100 >= 8) fix = 'fillers'
  else if (say > 180) fix = 'long'
  else if (kind === 'story' && !hasResult) fix = 'result'
  else if (say > 150) fix = 'long'
  else if (kind !== 'think' && !numberText) fix = 'number'
  else if (per100 >= 3) fix = 'fillers'
  else if (wpm !== null && wpm > PACE.max) fix = 'fast'
  else if (wpm !== null && wpm < PACE.min) fix = 'slow'
  else if (star && (!star.situation || !star.task)) fix = 'setup'
  else if (say < TARGET.min) fix = 'short'
  else if (say > TARGET.max) fix = 'long'
  else if (!numberText) fix = 'number'

  const top = fillerList[0]
  const FIX: Record<FixId, [string, string]> = {
    short: [
      'Say a bit more',
      n < MIN_WORDS
        ? `That was ${words(n)}. Try for one minute: your answer first, then the reason, then one example.`
        : `${seconds === null ? 'Said out loud, that is' : 'You spoke for'} ${about}${clock(say)}. Aim for 1 to 2 minutes. Add one example with a detail only you would know.`,
    ],
    long: [
      'Make it shorter',
      `${seconds === null ? 'Said out loud, that is' : 'You spoke for'} ${about}${clock(say)}. Aim for 1 to 2 minutes. Cut the background to two sentences and get to your point sooner.`,
    ],
    we: [
      'Say “I” for your own part',
      `We counted “we”, “our” or “us” ${we} times and “I” ${i} ${i === 1 ? 'time' : 'times'}. Credit the team once, then say what you did: “I called…”, “I decided…”.`,
    ],
    action: [
      'Say what you did',
      'We did not find a line like “I built…”, “I called…” or “I decided…”. Add two or three things you did, in order.',
    ],
    result: [
      'Finish with the result',
      'We did not find how it ended. Add one last line: “As a result…”, with a number or a clear before and after.',
    ],
    number: [
      'Add one number',
      kind === 'think'
        ? 'We did not find a number. Even a rough one helps: a size, a target or a share. Say it is an estimate if it is one.'
        : 'We did not find a number. Add how many, how much or how long: people, days, rupees or percent.',
    ],
    fillers: [
      'Swap filler words for a pause',
      `We counted ${fillers} in ${words(n)}${top ? `, mostly “${top.label}”` : ''}. When you feel one coming, stop for a second instead.`,
    ],
    fast: [
      'Slow down a little',
      `You spoke at ${wpm} words a minute. We suggest ${PACE.min} to ${PACE.max}. Pause after each main point.`,
    ],
    slow: [
      'Close the long gaps',
      `That came to ${wpm} words a minute, pauses included. We suggest ${PACE.min} to ${PACE.max}. Plan three points in your head, then start.`,
    ],
    setup: [
      star && !star.situation ? 'Set the scene first' : 'Say what the goal was',
      star && !star.situation
        ? 'We did not find where and when this happened. Start with one sentence: “Last year, at my internship…”.'
        : 'We did not find what you had to do. Add one sentence: “I had to…” or “The goal was…”.',
    ],
    none: [
      'Nothing stands out in the counts',
      'These rules cannot tell if the answer is right. Use the points below to check that part yourself.',
    ],
  }
  if (top?.label === 'repeated word' && fix === 'fillers')
    FIX.fillers[1] = `We counted ${fillers} in ${words(n)}, mostly a word said twice in a row. When you lose the thread, stop for a second instead.`

  /* One true good thing. Never invent one: a two-word answer gets none. */
  let good: string | null = null
  if (n >= MIN_WORDS) {
    if (star && star.situation && star.task && star.action && star.result)
      good = 'We found signs of all four story parts: situation, task, action and result.'
    else if (numberText) good = `You used a number: “${numberText}”. Numbers are easy to remember.`
    else if (kind !== 'think' && hasResult) good = 'You said how it ended, not just what happened.'
    else if (kind === 'story' && deeds >= 2 && !weHeavy)
      good = `You said what you did yourself, ${deeds} times.`
    else if (lengthOk) good = 'Good length: inside the 1 to 2 minute target.'
    else if (n >= 40 && fillersOk)
      good =
        fillers === 0
          ? 'No filler words found in the text.'
          : `Few filler words: ${fillers} in ${words(n)}.`
    else if (wpm !== null && wpm >= PACE.min && wpm <= PACE.max)
      good = `Steady pace: ${wpm} words a minute.`
  }

  return {
    kind,
    words: n,
    seconds,
    wpm,
    fillers,
    hasNumber: numberText !== null,
    i,
    we,
    hasResult,
    star,
    checks,
    fix,
    fillerList,
    segments,
    numberText,
    fixTitle: FIX[fix][0],
    fixBody: FIX[fix][1],
    good,
  }
}

/** Keep the counts, drop everything that holds the person's words */
export function countsOf(a: Analysis): Counts {
  const {
    kind,
    words: w,
    seconds,
    wpm,
    fillers,
    hasNumber,
    i,
    we,
    hasResult,
    star,
    checks,
    fix,
  } = a
  return { kind, words: w, seconds, wpm, fillers, hasNumber, i, we, hasResult, star, checks, fix }
}

export const met = (c: Counts) => c.checks.filter((x) => x.ok).length

/** The try with the most checks met; on a tie, the later one. Index, or -1 */
export function bestOf(tries: Counts[]) {
  let best = -1
  tries.forEach((c, k) => {
    if (best < 0 || met(c) / c.checks.length >= met(tries[best]) / tries[best].checks.length)
      best = k
  })
  return best
}

export interface CompareRow {
  label: string
  before: string
  after: string
  change: 'better' | 'worse' | 'same'
  /** Is this try on target for the count? */
  ok: boolean
}

/** Two tries at the same question, side by side */
export function compare(a: Counts, b: Counts): CompareRow[] {
  const rows: CompareRow[] = []
  const gap = (c: Counts) => {
    const s = c.seconds ?? (c.words / TYPED_WPM) * 60
    return s < TARGET.min ? TARGET.min - s : s > TARGET.max ? s - TARGET.max : 0
  }
  const rate = (c: Counts) => (c.words ? c.fillers / c.words : 0)
  for (const after of b.checks) {
    const before = a.checks.find((x) => x.id === after.id)
    if (!before) continue
    let change: CompareRow['change'] = 'same'
    if (before.ok !== after.ok) change = after.ok ? 'better' : 'worse'
    else if (after.id === 'length' && !after.ok && Math.abs(gap(a) - gap(b)) >= 5)
      change = gap(b) < gap(a) ? 'better' : 'worse'
    else if (after.id === 'fillers' && !after.ok && Math.abs(rate(a) - rate(b)) >= 0.01)
      change = rate(b) < rate(a) ? 'better' : 'worse'
    else if (after.id === 'pace' && !after.ok && a.wpm !== null && b.wpm !== null) {
      const off = (w: number) => (w < PACE.min ? PACE.min - w : w - PACE.max)
      if (Math.abs(off(a.wpm) - off(b.wpm)) >= 5)
        change = off(b.wpm) < off(a.wpm) ? 'better' : 'worse'
    }
    rows.push({
      label: after.label,
      before: before.value,
      after: after.value,
      change,
      ok: after.ok,
    })
  }
  if (a.star && b.star) {
    const n = (s: StarParts) => Object.values(s).filter(Boolean).length
    const x = n(a.star)
    const y = n(b.star)
    rows.push({
      label: 'Story parts',
      before: `${x} of 4`,
      after: `${y} of 4`,
      change: y > x ? 'better' : y < x ? 'worse' : 'same',
      ok: y === 4,
    })
  }
  return rows
}
