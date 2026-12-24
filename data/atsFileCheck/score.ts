/**
 * Content checks and the 0–100 score for the ATS resume checker (Dec 2026).
 * Rule-based only: counting and pattern matching on the text extract.ts read. No AI model, no
 * network call. This is OUR score for how readable and how concrete a resume is; no ATS shows
 * candidates a score, and the UI says so.
 */
import { headingsFound, type Check, type Status } from './checks'
import { findMisspellings } from './misspellings'
import type { Extracted } from './extract'

// A line "starts with an action" when its first word is a verb: past tense (-ed), a common
// irregular past form, or a present-tense verb used for a current job ("Lead a team of 8", "Teach
// mathematics to 180 students"). The lists are long on purpose: a short whitelist of "power verbs"
// marked good resumes down for using a verb we did not list (QA on 38 files, 25 Dec 2026).
const IRREGULAR = new Set(
  `built led won wrote ran cut grew drove sold taught set made took gave began held kept brought sent spent oversaw undertook rebuilt redid spoke chose found got met paid put read saw stood told understood withdrew arose became bought caught dealt drew fed flew forecast froze hit hung knew laid left lent lost meant overcame rose shot shrank sought spun spread stuck struck swept swore threw undid upheld wove rewrote beat split shrunk sped overtook outgrew withstood foresaw strove wound bid bound bred dug fought heard lit rode rang sang sank sat slid stole swam tore woke wore cofounded rethought resold outsold underwent overhauled reset broke thought stuck bore upsold`.split(
    ' '
  )
)
const PRESENT = new Set(
  `manage lead build design develop own run drive analyse analyze create deliver support maintain write plan coordinate handle prepare present review train mentor test deploy monitor negotiate sell research track report oversee conduct implement optimise optimize automate teach coach close generate grow head ship partner guide scale serve ensure achieve improve reduce increase launch work collaborate perform execute supervise liaise evaluate assess tutor audit file reconcile source recruit hire onboard draft edit publish host organise organize facilitate champion pioneer secure win earn raise save boost streamline troubleshoot debug refactor code program advise consult define identify resolve respond answer process operate assemble inspect calibrate bring keep hold make take give spend send architect spearhead direct establish administer advocate allocate assist chair compile compute configure contribute control convert counsel cultivate document educate enable engage enforce engineer estimate examine expand forecast formulate foster help integrate interview investigate market measure model orchestrate participate procure produce promote provide qualify schedule screen simplify solve steer use validate verify open offer cover apply act set cut put beat bid adapt approve arrange calculate chase collect communicate complete compose consolidate construct curate decide dispatch distribute diagnose draw file fix forecast gather govern illustrate inform install instruct introduce mediate migrate moderate motivate nurture obtain prioritise prioritize purchase redesign refine represent restructure retain revamp rewrite standardise standardize submit sustain tailor translate transform triage update upgrade volunteer staff`.split(
    ' '
  )
)
/** Words that end in -ed or -ing (or look like a verb) but open a description, not an action. */
const NOT_VERB = new Set(
  `based related skilled experienced interested needed dedicated motivated looking seeking willing hardworking outstanding seasoned accomplished certified chartered advanced qualified talented detailoriented resultsoriented goaloriented engineering accounting consulting marketing banking nursing advertising manufacturing publishing proven committed driven focused rounded versed spirited minded need speed seed hundred embedded detailed limited unmarried married`.split(
    ' '
  )
)
// "Organised" opens real action lines ("Organised 14 events"), so it is a description only when
// the next word says so ("Organised and punctual", "Organized professional").
const DESCRIBES = /^(and|professional|individual|person|candidate|graduate|student|fresher)\b/i
/** One word: does it read as a verb? (Used where only the first word is known.) */
export const startsWithAction = (w: string) =>
  w.length <= 40 &&
  !NOT_VERB.has(w) &&
  (/[a-z]{2,}ed$/.test(w) || /[a-z]{4,}ing$/.test(w) || IRREGULAR.has(w) || PRESENT.has(w))
/** "Self-motivated fresher", "Result-oriented professional", "Well-versed in": a description. */
const COMPOUND_TRAIT =
  /-(motivated|oriented|versed|focused|driven|based|minded|spirited|rounded|skilled|organised|organized)$/i
/**
 * Words on the NOT_VERB list that are real actions when a count or an object follows:
 * "Qualified 120 leads", "Motivated a team of 12", "Marketing 6 products".
 */
const VERB_IF_OBJECT = new Set(
  `qualified motivated certified advanced dedicated focused committed marketing consulting`.split(
    ' '
  )
)
/**
 * Words that are both a verb and a noun ("Head", "Lead", "Program", "Process", "Design", "Research").
 * Followed by a job word they are a title, not an action: "Head of Sales", "Program manager",
 * "Process owner", "Design Engineer", "Research Intern".
 */
const TITLE_NEXT =
  /^(of|manager|managers|owner|engineer|engineers|analyst|officer|executive|director|coordinator|co-ordinator|associate|intern|trainee|specialist|consultant|developer|designer|assistant|administrator|supervisor|representative|scientist|lead|head|in-charge|incharge|architect|fellow|scholar|united|nurse|boy|girl)$/i
/** A whole line: does it open with an action word? */
export function opensWithAction(line: string): boolean {
  let w = words(line)
  // one adverb in front does not hide the action: "Successfully delivered 5 projects"
  if (w.length > 2 && /^[A-Za-z]{3,}ly$/.test(w[0]) && /^[a-z]+$/.test(w[1])) {
    const second = w[1].toLowerCase()
    if (/[a-z]{2,}ed$/.test(second) || IRREGULAR.has(second)) w = w.slice(1)
  }
  if (COMPOUND_TRAIT.test((w[0] ?? '').replace(/[^A-Za-z-]/g, ''))) return false
  const first = (w[0] ?? '')
    .slice(0, 60)
    .toLowerCase()
    .replace(/[^a-z]/g, '')
  if (VERB_IF_OBJECT.has(first)) {
    const digit = /^[₹$€£~]?\d/.test(w[1] ?? '')
    const article = /^(a|an|the)$/i.test(w[1] ?? '')
    return first.endsWith('ing') ? digit : digit || article
  }
  if (!startsWithAction(first)) return false
  const next = (w[1] ?? '').replace(/[^A-Za-z-]/g, '')
  // "Open to relocation" is not something you did
  if (first === 'open' && /^to$/i.test(next)) return false
  if ((first === 'organised' || first === 'organized') && (/,$/.test(w[0]) || DESCRIBES.test(next)))
    return false
  // past-tense verbs are never titles; base forms and -ing words can be ("Training Manager",
  // "Lead, Payments", "Volunteer: taught…")
  const past = /ed$/.test(first) || IRREGULAR.has(first)
  if (!past && (TITLE_NEXT.test(next) || /[,:]$/.test(w[0]))) return false
  return true
}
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
/**
 * Marks that open a list item. The private-use range is Word's Symbol/Wingdings bullet: a PDF made
 * from Word or LibreOffice gives U+F0B7 before every bullet, and without stripping it no line
 * "starts with an action".
 */
const BULLET_MARKS = '\\s•·▪◦\\-–—*●○■\\uE000-\\uF8FF➢❖✓✔◆▸►‣⁃□◾➤»→➔★▶◼⚫✦☑√❑~+>='
const LEADING_MARKS = new RegExp(`^[${BULLET_MARKS}]+`)
/** List numbering in front of a line: "1.", "2)", "(3)", "a)", "(iv)", and Word's hollow bullet "o". */
const NUMBERING = /^(\(?(\d{1,2}|[A-Za-z]|[ivxIVX]{1,4})[.)]\s+|\(\d{1,2}\)\s*|o\s+(?=[A-Z]))/
const MARK_FIRST = new RegExp(`^[${BULLET_MARKS.slice(2)}]`)
const startsWithBullet = (t: string) => {
  const s = t.trimStart()
  return MARK_FIRST.test(s) || NUMBERING.test(s)
}
export function stripLabel(line: string): string {
  // a mark may carry an invisible variation selector (▪︎): drop those first
  const l = line
    .replace(/\uFE0E|\uFE0F/g, '')
    .replace(LEADING_MARKS, '')
    .replace(NUMBERING, '')
    .trim()
  const m = l.match(/^(.{1,40}?)\s+[-–•·▪●]\s+(\S.*)$/)
  if (m && words(m[1]).length <= 4 && !/\d/.test(m[1]) && words(m[2]).length >= 5) {
    if (opensWithAction(m[2]) || WEAK.test(m[2])) return m[2].trim()
  }
  // "Key achievement: reduced defects by 18%": the sentence starts after the short label
  const c = l.match(/^([^:]{1,30}):\s+(\S.*)$/)
  if (c && words(c[1]).length <= 3 && !/\d/.test(c[1]) && words(c[2]).length >= 4) {
    if (opensWithAction(c[2])) return c[2].trim()
  }
  return l
}

/** Month names only: "Decreased 15%" and "Marketing 20 campaigns" are not dates. */
const MONTH_NAME =
  '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)'
const MONTH = new RegExp(`\\b${MONTH_NAME}\\.?[\\s’'-]*\\d{2,4}\\b`, 'i')
const SHORT_DATES = new RegExp(
  `\\b${MONTH_NAME}\\.?[\\s’'-]*(\\d{2})\\b(?!\\d)|[’'](\\d{2})\\b(?!\\d)|\\b(?:19|20)\\d{2}\\s*[-–—]\\s*(\\d{2})\\b(?![\\d,.%])`,
  'gi'
)
/** "Jun 2021 - Present", "May’24 – Jul’24", "2019-21", "2018 to 2020": a job, degree or project line. */
const DATE_RANGE =
  /(\b(19|20)\d{2}|[’']\d{2})(\s*[-–—]\s*|\s+to\s+)((19|20)\d{2}\b|\d{2}\b(?![,.%\d])|present|till date|to date|current|now\b|ongoing|(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?[\s’'-]*\d{2,4})/i
/** "Father's Name : …", "Date of Birth : …", "Languages Known : …": personal details, not work. */
const DETAIL =
  /^((father|mother|husband|spouse|guardian)[’']?s?\s+name|date of birth|d\.?o\.?b\.?|gender|sex|marital status|nationality|religion|caste|category|languages?( known)?|address|permanent address|present address|correspondence address|place|date|passport( no\.?| number)?|hobbies|interests|mobile|phone|contact( no\.?)?|e-?mail|linkedin|github)\s*[:\-–]/i

const MONTH_END = /(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?[\s’'-]*$/i
const YEAR_LEAD =
  /(\b(in|since|from|during|by|until|till|of|for|fy|year|batch|to|and|between|around|the|session|class of)|[-–—(,/:])\s*$/i
const YEAR_FOLLOW =
  /^\s+(and|to|till|until|onwards|batch|as|with|at|in|on|for|by|across|through|after|before|when|while|during|the|was|were|from|that|which|where|i|we)\b/i
/** Digits that label something instead of counting it. */
const LABEL_NUMBER =
  /\b(ISO|IEC|IATF|AS|Class|Classes|Std|Standard|Standards|Grade|Grades|Sector|Flat|Plot|House|Road|Street|Block|Ward|Room|No\.?|Windows|Office|Level|Paper|Section|Semester|Phase|Tier|Python|Java|Angular|HTML|CSS|ES|ERP|Form|Schedule)\s*(No\.?\s*)?\d+(\.\d+)?(:\d{4})?(\s*(and|to|&|,|\/|-)\s*(\d{1,2}|\d{4,5})\b(?!\s+(laptops?|users?|students?|employees?|devices?|machines?|people|seats?|clients?|customers?|servers?|pcs?|desktops?)\b))*/gi
/** Label words that are also verbs: "Schedule 20 interviews", "Block 12 fraudulent accounts". */
const VERB_LABEL = /^(schedule|block|house|room)\b/i
const LABEL_TOKEN =
  /(^|[^A-Za-z0-9])(B2B|B2C|B2G|D2C|C2C|P2P|H[12]|Q[1-4]|5S|8D|[23]D|Web3|S3|EC2|K8s|I2C|[345]G|24x7|24\/7|10\+2|O365|MP[34]|G20|N95)(?![A-Za-z0-9])/gi
/** Names with a digit in them: a product, a standard or a version, not a count. */
const NAME_NUMBER =
  /\b(COVID[- ]?19|360[- ]degree|GPT-?\d(\.\d)?o?|IPv[46]|OAuth\s?2(\.0)?|HTTP\/[123](\.\d)?|S\/4\s?HANA|Llama\s?\d(\.\d)?|v\d+(\.\d+)+|Version\s+\d+(\.\d+)*|Industry\s4\.0|Web\s?2\.0)(?![A-Za-z0-9])/gi
const PHONE_LIKE = /\+?\d[\d ()-]{8,}\d/g
/** A word after a number that says the number counts something: "2000 users", "100000 records". */
const UNIT_AFTER =
  /^\+?\s*(\+\s*)?(users?|employees?|customers?|clients?|students?|people|members?|records?|orders?|calls?|tickets?|leads?|units?|hours?|hrs?|ms|crores?|lakhs?|rows?|transactions?|stores?|items?|products?|vendors?|accounts?|staff|applicants?|candidates?|participants?|teams?|kg|km|mw|kw|tons?|tonnes?|pages?|files?|devices?|laptops?|servers?|sites?|outlets?|branches|invoices?|skus?|visitors?|subscribers?|followers?|downloads?|installs?|sessions?|queries|requests?|hires|engineers?|developers?|agents?|reps?|workers?|farmers?|patients?|beds?|seats?|villages?|schools?|colleges?|learners?|trainees?|volunteers?|attendees?|delegates?|shipments?|parcels?|deliveries|vehicles?|machines?|parts?|documents?|contracts?|claims?|loans?|cases?|bugs?|issues?|tests?|lines?|emails?|messages?|posts?|articles?|videos?|images?|samples?|rupees|dollars?|euros?)\b/i
/** "Batch of 2019", "Class of 2020", "FY 2023": a year even when a noun follows. */
const YEAR_ONLY_LEAD = /\b(batch|class|year|session|fy|ay)\s+(of\s+)?$/i
/**
 * The line with everything removed that has a digit but is not a quantity: years, phone numbers,
 * PIN codes, "ISO 9001", "Class 12", "Windows 10", "B2B", "5S", "COVID-19". What is left answers
 * "does this line say how many, how much or how fast?". A number from 1900 to 2099 stays when it
 * counts something ("import 2000 legacy records", "a portal for 2000 users"), not when it is a
 * year ("in 2021", "Mar 2022"). Six digits in a row are a PIN code unless a counted thing follows
 * ("100000 transactions").
 */
export function quantText(line: string): string {
  let t = line.replace(PHONE_LIKE, (m) => (m.replace(/\D/g, '').length >= 10 ? ' ' : m))
  t = t.replace(/\b(19|20)\d{2}\b/g, (m: string, _c: string, off: number, str: string) => {
    const before = str.slice(0, off)
    const after = str.slice(off + m.length)
    if (MONTH_END.test(before) || YEAR_ONLY_LEAD.test(before)) return ' '
    if (UNIT_AFTER.test(after)) return m
    const counts =
      (/^\+/.test(after) || /^\s+[a-z]{3,}/.test(after)) &&
      !YEAR_FOLLOW.test(after) &&
      !YEAR_LEAD.test(before)
    return counts ? m : ' '
  })
  return t
    .replace(NAME_NUMBER, ' ')
    .replace(LABEL_NUMBER, (m: string, word: string, ...rest: unknown[]) => {
      const off = rest[rest.length - 2] as number
      const str = rest[rest.length - 1] as string
      // "as many as 50 clients", "es 6": only the capital form is a standard
      if (/^(as|es)$/i.test(word) && word !== word.toUpperCase()) return m
      // a verb that opens the line counts things, it does not label them
      if (VERB_LABEL.test(word) && !/[A-Za-z0-9]/.test(str.slice(0, off))) return m
      return ' '
    })
    .replace(LABEL_TOKEN, '$1 ')
    .replace(/\b\d{6}\b/g, (m: string, off: number, str: string) =>
      UNIT_AFTER.test(str.slice(off + m.length)) ? m : ' '
    )
}
/** Does the line carry a real quantity? */
export const hasQuantity = (line: string) => /\d/.test(quantText(line))

const median = (a: number[]) => {
  const b = [...a].sort((x, y) => x - y)
  return b.length ? b[Math.floor(b.length / 2)] : 0
}
const sentenceEnd = (t: string) => /[.!?:;]["”’)]?$/.test(t.trim())
/** A row that is a heading or a title/date line never continues the bullet above it. */
function standsAlone(t: string): boolean {
  const w = words(t)
  if (/\s{3}/.test(t) || DATE_RANGE.test(t)) return true
  if (w.length <= 6 && !/[.,;]$/.test(t)) {
    const letters = t.replace(/[^A-Za-z]/g, '')
    if (letters.length >= 3 && letters === letters.toUpperCase()) return true // SECTION HEADING
    const caps = w.filter((x) => /^[A-Z(&]/.test(x)).length
    if (caps === w.length) return true // Title Case Line
  }
  return false
}
/**
 * PDF only: a bullet that wraps onto a second printed row is still one line to a reader. A row is
 * joined to the item above it only when all of this holds, otherwise the rows stay apart as before:
 * no bullet mark, not a heading or a title/date line, a normal line gap, the row above ran to the
 * right edge (so it wrapped), and the item above is a bullet, or this row starts in lower case.
 * A row that starts with a capital and sits to the LEFT of the bullet above it is a new title or
 * paragraph at the page margin, not the bullet's second row, and an item never takes more than
 * four extra rows.
 * Pages read as two columns are left alone: their rows already mix both columns.
 */
function joinWrapped(ex: Extracted): { text: string; bullet: boolean }[] {
  const ls = ex.lines
  const out: { text: string; bullet: boolean; x?: number; rows: number }[] = []
  const columnPage = new Set((ex.columnPages ?? []).map((c) => c.page))
  const gaps: number[] = []
  const right = new Map<number, number>()
  const left = new Map<number, number>()
  for (let i = 0; i < ls.length; i++) {
    const l = ls[i]
    if (i > 0 && ls[i - 1].page === l.page) gaps.push(ls[i - 1].y - l.y)
    if (typeof l.end === 'number') right.set(l.page, Math.max(right.get(l.page) ?? 0, l.end))
    if (typeof l.x === 'number') left.set(l.page, Math.min(left.get(l.page) ?? Infinity, l.x))
  }
  const pitch = median(gaps.filter((g) => g > 4 && g < 40)) || 14
  for (let i = 0; i < ls.length; i++) {
    const l = ls[i]
    const prevRow = ls[i - 1]
    const prev = out[out.length - 1]
    const text = l.text
    const bullet = startsWithBullet(text)
    let join = false
    if (
      prev &&
      prevRow &&
      !bullet &&
      ex.kind === 'pdf' &&
      !columnPage.has(l.page) &&
      prevRow.page === l.page &&
      typeof prevRow.end === 'number' &&
      !standsAlone(text.trim())
    ) {
      const gap = prevRow.y - l.y
      const r = right.get(l.page) ?? 0
      const width = r - (left.get(l.page) ?? 0)
      const wrapped = width > 0 && prevRow.end >= r - width * 0.2
      const lower = /^[a-z]/.test(text.trim())
      const open = !sentenceEnd(prev.text)
      const atMargin =
        !lower && typeof l.x === 'number' && typeof prev.x === 'number' && l.x < prev.x - 1
      join =
        !atMargin &&
        prev.rows < 5 &&
        gap > 0 &&
        gap <= pitch * 1.35 &&
        wrapped &&
        !standsAlone(prevRow.text.trim()) &&
        ((prev.bullet && (open || lower)) || (lower && open))
    }
    if (join) {
      prev.text = prev.text.replace(/\s+$/, '') + ' ' + text.trim()
      prev.rows++
    } else out.push({ text, bullet, x: l.x, rows: 1 })
  }
  return out
}

/** A list of skills or tools ("Java, Go, Python, SQL"), with or without a "Languages:" label. */
function commaList(l: string): boolean {
  const parts = l.replace(/^[^:,]{1,30}:\s*/, '').split(/,|\s+\|\s+|;/)
  return parts.length >= 3 && parts.every((p) => words(p).length <= 4) && !hasQuantity(l)
}
/** Two or more sentences that do not open with an action: a summary or objective, not a bullet. */
const paragraph = (l: string) =>
  words(l).length >= 12 && /[.!?]\s+[A-Z]/.test(l) && !opensWithAction(l) && !WEAK.test(l)

/** "National Institute of Technology Trichy", "Google Data Analytics Professional Certificate". */
function properName(l: string): boolean {
  if (/[.!?;]$/.test(l) || hasQuantity(l)) return false
  const w = words(l).filter((x) => !/^(of|the|and|in|for|at|to|on|&|a|an|with)$/i.test(x))
  return w.length > 0 && w.filter((x) => /^[(“"']?[A-Z0-9]/.test(x)).length / w.length >= 0.6
}

type Judged = { text: string; para: boolean }
/**
 * What a person wrote about themselves, split in two: `para: false` are the lines we judge for an
 * action word and a number; `para: true` are summary paragraphs, judged only for filler and "I".
 * Left out altogether, because judging them marks good resumes down: contact lines, "A | B | C"
 * headlines, job-title, degree and table rows (a date range, or cells set apart by wide gaps),
 * skill lists, personal details ("Father's Name : …") and the second half of a wrapped sentence.
 */
function judged(ex: Extracted): Judged[] {
  const parsed = ex.lines.length > 0
  const src = parsed ? joinWrapped(ex).map((x) => x.text) : ex.streamText.split('\n')
  const out: Judged[] = []
  for (const raw of src) {
    const l = stripLabel(raw)
    const n = words(l).length
    if (n < 4 || /@/.test(l)) continue
    if ((l.match(/\|/g) ?? []).length >= 2) continue
    // a lower-case start means the second half of a wrapped line, but only in a parsed file:
    // text typed into our builder has no wrapped lines
    if (parsed && /^[a-z]/.test(l)) continue
    const action = opensWithAction(l)
    const weak = WEAK.test(l)
    // three short duty bullets must not be invisible, but a short line that does not open with
    // an action is a heading, a degree or a certificate, not a sentence
    if (n < 7 && !action && !weak) continue
    if (DATE_RANGE.test(l) && n <= 16) continue
    // a section heading, however it is worded: "WORK EXPERIENCE (5 YEARS 4 MONTHS)"
    const letters = l.replace(/[^A-Za-z]/g, '')
    if (letters === letters.toUpperCase() || (n <= 8 && headingsFound([l]).length > 0)) continue
    // a title row: the name on the left, a year or a place set apart on the right
    const tail = l.split(/\s{3,}/).pop() ?? ''
    if (/\S\s{3,}\S/.test(l) && ((!action && !weak) || words(tail).length <= 4)) continue
    if (!action && !weak && properName(l)) continue
    if (DETAIL.test(l)) continue
    if (commaList(l) && !action && !weak) continue
    const dated = MONTH.test(l) || YEAR.test(l)
    YEAR.lastIndex = 0
    if (dated && !action && !weak) continue
    out.push({ text: l, para: paragraph(l) })
  }
  return out
}
export function bodyLines(ex: Extracted): string[] {
  return judged(ex)
    .filter((j) => !j.para)
    .map((j) => j.text)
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

  // Nothing to judge (another language, or no full sentences): say so instead of scoring 0 of 0.
  const none = lines.length === 0
  const notJudged = (id: string, label: string) =>
    c.push({
      id,
      label,
      status: 'na',
      detail: 'No full lines were found to judge.',
      sources: [],
    })
  const withNum = lines.filter(hasQuantity).length
  const numShare = pct(withNum, lines.length)
  if (none) notJudged('numbers', 'Lines with a number')
  else
    add(
      'numbers',
      'Lines with a number',
      numShare / 60,
      `${withNum} of ${lines.length} full lines carry a number (${numShare}%). Years, phone numbers and labels such as "ISO 9001" or "Class 12" are not counted.`,
      'Add how many, how much or how fast to your experience and project lines: team size, money, time saved, users.'
    )

  const first = lines.map(
    (l) =>
      words(l)[0]
        ?.toLowerCase()
        .replace(/[^a-z]/g, '') ?? ''
  )
  const weak = lines.filter((l) => WEAK.test(l)).length
  const strong = lines.filter((l) => !WEAK.test(l) && opensWithAction(l)).length
  const strongShare = pct(strong, lines.length)
  if (none) notJudged('verbs', 'Lines that start with an action')
  else
    add(
      'verbs',
      'Lines that start with an action',
      strongShare / 75 - weak * 0.12,
      `${strong} of ${lines.length} full lines start with a verb (built, led, reduced…); ${weak} start with a weak opener such as "responsible for" or "worked on".`,
      'Start each line with what you did: "Built", "Led", "Reduced". Replace "Responsible for X" with the result of X.'
    )

  add(
    'length',
    'Word count',
    total < 200 ? (total - 80) / 120 : total <= 1000 ? 1 : 1 - (total - 1000) / 850,
    `${total} words. One page is usually 250 to 700 words; two pages up to about 1,000.`,
    total < 200
      ? 'Too thin to judge you on. Add projects, internships or positions of responsibility with results.'
      : 'Cut older or weaker lines so the strongest ones are seen in a 10-second skim.'
  )
  // With under 5 lines to judge, "add numbers" is the wrong first advice: there is too little here.
  const lengthCheck = c[c.length - 1]
  if (!none && lines.length < 5 && lengthCheck.status !== 'pass') {
    lengthCheck.first = true
    lengthCheck.detail += ` Only ${lines.length} full line${lines.length === 1 ? '' : 's'} could be judged.`
  }

  // "2021", and the short forms Indian resumes use: "Jun'22", "May’24 – Jul’24", "2021-23"
  const dateKeys = new Set((text.match(YEAR) ?? []).map((y) => y.slice(-2)))
  for (const m of text.matchAll(SHORT_DATES)) dateKeys.add(m[1] ?? m[2] ?? m[3])
  const years = dateKeys.size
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
  lines.forEach((l, i) => {
    if (opensWithAction(l)) counts.set(first[i], (counts.get(first[i]) ?? 0) + 1)
  })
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
    // one typo is a warning, two are a fail: recruiters read a typo as carelessness
    1 - typos.length * 0.4,
    typos.length === 0
      ? 'None of the most common resume misspellings appear.'
      : `Found: ${typos
          .slice(0, 6)
          .map((t) => `${t.wrong} (should be ${t.right})`)
          .join(', ')}.`,
    'Fix these, then read the whole resume aloud once: this check knows only the most common mistakes.'
  )
  return c
}

/**
 * Points per file check (the Parsing part). Weights follow how much each problem costs a
 * candidate: unreadable text and jumbled columns most, file size and page count least.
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
}
/**
 * The Impact part (calibrated on 38 test files, 25 Dec 2026). Three checks EARN the 100 points:
 * numbers 55, action words 30, length 15. The other six only TAKE points away when something is
 * wrong. Before this, a resume of pure duties got 38 of 101 points just for having dates, no typos
 * and no long lines, and no readable resume could score under 55.
 */
const EARN: Record<string, number> = { numbers: 55, verbs: 30, length: 15 }
const LOSE: Record<string, number> = {
  spelling: 12,
  filler: 10,
  dates: 8,
  long: 6,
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
/** Impact out of 100: what the three earning checks give, less the deductions, never below 0. */
function tallyContent(checks: Check[]) {
  let got = 0
  let max = 0
  for (const c of checks) {
    const v = c.credit ?? VALUE[c.status]
    if (v === null) continue
    if (EARN[c.id]) {
      got += v * EARN[c.id]
      max += EARN[c.id]
    } else if (LOSE[c.id]) got -= (1 - v) * LOSE[c.id]
  }
  return { got: Math.max(0, got), max }
}

export type Band =
  | 'Strong'
  | 'Good, with fixes'
  | 'Needs work'
  | 'Weak'
  | 'Hard to read'
  | 'Too short to score'
  | 'Lines not judged'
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
  /** Plain words for the report when the resume barely matches the chosen role. */
  warning?: string
}
export type Score = {
  total: number
  file: number | null
  content: number | null
  band: Band
  pillars: Pillar[]
  fixes: Fix[]
  weights: { parse: number; impact: number; match: number }
  /**
   * Why there is no Impact score though the text was read: 'short' = under 40 words,
   * 'nolines' = no full sentence we can judge (another language, or only short phrases).
   */
  unscored?: 'short' | 'nolines'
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
 * Weights. No role and no job post: parse 40, impact 60 (24 Dec: at 50/50 a resume of pure duties
 * still scored 65, because a clean file alone earned half the marks). A target role picked from our
 * list: parse 35, match 20, impact 45. A real job post pasted: parse 35, match 35, impact 30.
 * Inside impact the points are numbers 55, action words 30, length 15, less deductions (see EARN
 * and LOSE above; QA table in the research doc, section "QA on 38 files").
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

/** The numbers of one scoring pass. scoreOf runs it again per fix to find what the fix is worth. */
function totals(fileChecks: Check[], content: Check[], match?: Match | null) {
  const f = tally(fileChecks)
  const k = tallyContent(content)
  // one cause, one factor: a check that only repeats another one's cause (contact details that sit
  // in the Word header) does not scale the score a second time
  const damp = fileChecks
    .filter((c) => c.status === 'fail' && !c.sameFixAs)
    .reduce((m, c) => m * (DAMP[c.id] ?? 1), 1)
  // length alone does not make an Impact score: with no line judged there is nothing to rate
  const judgedLines = content.some(
    (c) => (c.id === 'numbers' || c.id === 'verbs') && c.status !== 'na'
  )
  const readable = k.max > 0 && judgedLines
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
  const raw =
    ((parse * weights.parse + (impact ?? 0) * weights.impact + (matchScore ?? 0) * weights.match) /
      100) *
    Math.pow(damp, 0.6)
  const total = Math.max(0, Math.min(100, Math.round(Number.isFinite(raw) ? raw : 0)))
  return { f, k, readable, parse, impact, hasMatch, matchScore, weights, total }
}

const passed = (c: Check): Check => ({
  ...c,
  status: 'pass',
  credit: c.credit === undefined ? undefined : 1,
})

export function scoreOf(fileChecks: Check[], content: Check[], match?: Match | null): Score {
  const t = totals(fileChecks, content, match)
  const { f, readable, parse, impact, hasMatch, matchScore, weights, total } = t
  // The text was read (the headings check ran) but there is nothing to score the lines on.
  const textRead = fileChecks.some((c) => c.id === 'headings')
  const unscored: Score['unscored'] =
    readable || !textRead ? undefined : content.length === 0 ? 'short' : 'nolines'

  // What to fix first. The gain is what the total really moves when that one thing is put right:
  // the score is worked out again with the check passed (a deduction on a resume whose Impact is
  // already 0 gives nothing back, and is shown without points).
  const gainOf = (fc: Check[], cc: Check[], m: Match | null | undefined) =>
    Math.max(0, totals(fc, cc, m).total - total)
  const fixes: (Fix & { first?: boolean })[] = []
  if (unscored === 'short')
    fixes.push({
      id: 'short',
      label: 'Too short to score',
      fix: 'We found fewer than 40 words. Add your experience, projects and education, then check again.',
      pillar: 'impact',
      gain: 0,
      first: true,
    })
  if (unscored === 'nolines')
    fixes.push({
      id: 'nolines',
      label: 'No full lines to judge',
      fix: 'This checker reads resumes written in English. Write each point as one full line that starts with what you did.',
      pillar: 'impact',
      gain: 0,
      first: true,
    })
  for (const c of fileChecks) {
    const v = c.credit ?? VALUE[c.status]
    if (v === null || v >= 1 || !f.max) continue
    // the same action fixes both checks: one line in the list, worth both
    if (c.sameFixAs && fileChecks.some((x) => x.id === c.sameFixAs && x.status !== 'pass')) continue
    fixes.push({
      id: c.id,
      label: c.label,
      fix: c.fix ?? c.detail,
      pillar: 'parse',
      gain: gainOf(
        fileChecks.map((x) => (x.id === c.id || x.sameFixAs === c.id ? passed(x) : x)),
        content,
        match
      ),
    })
  }
  for (const c of content) {
    const v = c.credit ?? VALUE[c.status]
    // with no Impact score there is nothing these would add: the first fix already says why
    if (v === null || v >= 0.85 || !readable) continue
    fixes.push({
      id: c.id,
      label: c.label,
      fix: c.fix ?? c.detail,
      pillar: 'impact',
      gain: gainOf(
        fileChecks,
        content.map((x) => (x.id === c.id ? passed(x) : x)),
        match
      ),
      first: c.first,
    })
  }
  if (hasMatch && match!.missing.length) {
    const role = match!.source === 'role'
    const list = `${match!.missing.slice(0, 6).join(', ')}${match!.missing.length > 6 ? '…' : ''}`
    fixes.push({
      id: 'match',
      label: role
        ? `Common words for ${match!.title ?? 'this role'} that are missing`
        : 'Terms from the job post that are missing',
      fix: role
        ? `If you truly have them, add: ${list}. This is our own list for the role, not a job post.`
        : `If you truly have them, add: ${list}. Use the job post's exact words.`,
      pillar: 'match',
      gain: gainOf(fileChecks, content, { ...match!, coverage: 100, titleFound: true }),
    })
  }
  fixes.sort((a, b) => Number(!!b.first) - Number(!!a.first) || b.gain - a.gain)

  return {
    total,
    file: f.max ? Math.round((f.got / f.max) * 100) : null,
    content: impact,
    band:
      unscored === 'short'
        ? 'Too short to score'
        : unscored === 'nolines'
          ? 'Lines not judged'
          : bandOf(total, readable),
    weights,
    unscored,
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
    fixes: fixes.map(({ first: _first, ...x }) => x),
  }
}

export type LineNote = { text: string; tags: string[] }

/** The reader's own lines: the strongest, and the ones to rewrite, each with the reason. */
export function lineFeedback(ex: Extracted): { strong: LineNote[]; rewrite: LineNote[] } {
  const strong: LineNote[] = []
  const rewrite: LineNote[] = []
  for (const { text: l, para } of judged(ex)) {
    const w = words(l)
    const hasNum = hasQuantity(l)
    const weak = WEAK.test(l)
    const action = !weak && opensWithAction(l)
    const filler = FILLER.test(l)
    FILLER.lastIndex = 0
    const firstPerson = /\b(I|my)\b/.test(withoutNumeralI(l))
    const text = l.length > 190 ? l.slice(0, 187) + '…' : l
    // a summary paragraph is not a bullet: only filler and "I" count against it
    if (para) {
      const tags = [filler && 'filler words', firstPerson && 'uses “I” or “my”'].filter(
        (x): x is string => !!x
      )
      if (tags.length) rewrite.push({ text, tags })
      continue
    }
    // skill lists and headers are not sentences: skip lines that are mostly commas
    if ((l.match(/,/g) ?? []).length >= 4 && !hasNum) continue
    const tags: string[] = []
    if (weak) tags.push('weak opener')
    else if (!action) tags.push('no action word first')
    if (!hasNum) tags.push('no number')
    if (w.length > 38) tags.push('too long')
    if (filler) tags.push('filler words')
    if (firstPerson) tags.push('uses “I” or “my”')
    const typo = findMisspellings(l).length > 0
    if (typo) tags.push('spelling')
    // a line with a spelling mistake is never shown as one of the strongest
    if (action && hasNum && w.length <= 38 && !filler && !typo)
      strong.push({ text, tags: ['action first', 'has a number'] })
    else if (tags.length >= 2 || weak || filler || typo) rewrite.push({ text, tags })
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
  // the same clean-up and the same tests as the checker: a pasted "• " or "- " is not the first word
  const line = stripLabel(raw.replace(/\*\*/g, ''))
  const w = words(line)
  if (w.length < 4) return null
  const weak = WEAK.test(line)
  const action = !weak && opensWithAction(line)
  const hasNum = hasQuantity(line)
  // a short line with an action and a result number is complete: "Reduced power cost by 11% in 2022."
  const okLength = w.length <= 38 && (w.length >= 8 || (action && hasNum))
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
  else if (!okLength) fix.push('Add the result: what changed because of it')
  if (FILLER.test(line)) fix.push('Drop the filler words')
  FILLER.lastIndex = 0
  if (/\b(I|my)\b/.test(withoutNumeralI(line))) fix.push('Drop "I" and "my"')
  const typos = findMisspellings(line)
  if (typos.length) fix.push(`Spelling: ${typos.map((t) => `${t.wrong} → ${t.right}`).join(', ')}`)
  const strength = ((action ? 1 : 0) + (hasNum ? 1 : 0) + (okLength ? 1 : 0)) as 0 | 1 | 2 | 3
  return { strength, good, fix }
}
