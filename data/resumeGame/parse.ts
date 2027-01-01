import type { Extracted } from '@/data/atsFileCheck/extract'
import { EMAIL_RE } from '@/data/atsFileCheck/extract'
import { opensWithAction } from '@/data/atsFileCheck/score'
import type { FullResume } from '@/lib/resumeDoc/model'

/**
 * Turn the text of an old resume into the builder's fields. Fixed rules only, in the browser.
 * It will not be right every time, so the page always shows what was read and lets people fix it.
 */
const BUL = /^[\s]*(?:[•▪●◦○■□‣⁃∙·➢➤►▶✓✔❖*\uF000-\uF0FF]|[-–—](?=\s*[A-Z0-9₹$“"]))\s*/
const MONTHS =
  'january february march april may june july august september october november december'.split(' ')
const MON =
  '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\b\\.?'
const YR = "(?:(?:19|20)\\d{2}|['’‘`]\\s?\\d{2})"
const ONE = `(?:${MON}\\s*,?\\s*${YR}|${YR}|(?:0?[1-9]|1[0-2])[/.](?:19|20)\\d{2})`
const NOW = '(?:present|current|currently|now|till date|to date|ongoing|today)'
const RANGE = new RegExp(
  `(${ONE})\\s*(?:-|–|—|to|until)\\s*(${ONE}|\\d{2}(?!\\d)|${NOW})|(${ONE})\\s*(?:-|–|—)\\s*$`,
  'i'
)
const SINGLE = new RegExp(`\\b(${MON}\\s*,?\\s*${YR})`, 'i')

type Sec =
  | 'top'
  | 'summary'
  | 'education'
  | 'experience'
  | 'projects'
  | 'leadership'
  | 'skills'
  | 'languages'
  | 'interests'
  | 'certifications'
  | 'awards'
  | 'activities'
  | 'other'
const HEADS: [Sec, RegExp][] = [
  [
    'education',
    /^(education|(education(al)?|academic) (qualifications?|background|details|profile|history|credentials|record))( (and|&) (training|qualifications?|certifications?))?$/,
  ],
  [
    'experience',
    /^((work|professional|relevant|industry|corporate|employment|career|internship) )*(experiences?|employment|internships?|history|work history|career history)( (and|&) (internships?|projects|training))?( summary)?$/,
  ],
  [
    'projects',
    /^((academic|key|personal|major|selected|notable|live|course|technical) )*projects( (work|experience|undertaken))?( (and|&) .+)?$|^(academic|key|personal|major|live|course) project( work)?$|^project (work|experience)$/,
  ],
  [
    'leadership',
    /^(positions?( of)? responsibilit(y|ies)|por|(leadership|volunteer(ing)?)( (experience|roles?|positions?|work))?( (and|&) .+)?|roles? (and|&) responsibilit(y|ies)|community (service|involvement))$/,
  ],
  [
    'certifications',
    /^(licen[cs]es? (and|&) )?(certifications?|certificates?|courses?|trainings?)( (and|&) .+)?( completed)?$/,
  ],
  [
    'awards',
    /^((academic|key|scholastic|professional|other) )?(achievements?|awards?|honou?rs?|accomplishments?|accolades|recognitions?)( (and|&) .+)?$/,
  ],
  [
    'activities',
    /^(extra[- ]?curricular|co[- ]?curricular|other)s?( (activities|achievements|engagements?|information|details))?$|^activities( (and|&) .+)?$|^additional information$/,
  ],
  [
    'skills',
    /^((technical|key|core|professional|relevant|it|computer|soft|hard|other) )*(skills?|competenc(y|ies)|expertise|tools|technologies|proficienc(y|ies))( (and|&|,) .+)?( summary)?$|^skills?( ?set)$/,
  ],
  ['languages', /^languages?( known| spoken)?$/],
  ['interests', /^(interests?|hobbies)( (and|&) .+)?$/],
  [
    'summary',
    /^((professional|career|executive|personal|profile) )?(summary|profile|objective|about( me)?|overview)( statement)?$/,
  ],
  ['other', /^(references?|declaration|personal (details|information)|publications?|patents?)$/],
]
export function headingOf(line: string): Sec | null {
  const s = line
    .replace(BUL, '')
    .replace(/[:_|]+\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!s || s.length > 60 || s.split(' ').length > 7 || /\d|@|[.,;]$/.test(s)) return null
  // spaced-out capitals: "E D U C A T I O N"
  const t = (/^(\S ){3,}\S$/.test(s) ? s.replace(/ /g, '') : s).toLowerCase()
  for (const [k, re] of HEADS) if (re.test(t)) return /^[a-z]/.test(s) ? null : k
  return null
}

const TITLE_END =
  'manager|engineer|analyst|intern|lead|developer|designer|associate|executive|consultant|officer|director|coordinator|co-ordinator|specialist|head|president|vp|founder|co-founder|cofounder|teacher|trainer|trainee|assistant|administrator|representative|scientist|architect|accountant|auditor|partner|strategist|recruiter|writer|editor|supervisor|advisor|adviser|member|secretary|treasurer|volunteer|organi[sz]er|captain|ambassador|mentor|fellow|researcher|tutor|operator|technician|nurse|producer|planner|buyer|owner|sdr|bdr|ae|ceo|cto|coo|cfo|cmo|apprentice|freelancer|contractor|agent|staff|chair|chairperson|convener|convenor|tester|marketer|professional|expert|controller|underwriter|banker|broker|trader|instructor|professor|lecturer|editor-in-chief'
const TITLE_RE = new RegExp(`\\b(${TITLE_END})s?\\b`, 'i')
const TITLE_MOD = new Set(
  `product program programme project management strategy strategic process sales gtm growth business software senior sr jr junior data marketing digital brand content financial finance investment operations operation supply chain human resources resource hr talent acquisition customer success support service account key client relationship technical technology it systems system network cloud devops qa quality test automation frontend front-end backend back-end full stack fullstack web mobile android ios ui ux graphic visual machine learning ai ml research development r&d mechanical civil electrical design production site field area regional territory zonal national global assistant associate deputy general chief executive vice co founding lead principal staff group team summer winter graduate engineering application applications applied forward deployed solutions solution risk credit audit tax legal compliance public relations media social community event events teaching student campus core media pre-sales inside category store retail banking equity wealth portfolio insurance actuarial logistics procurement purchase planning analytics intelligence bi database security information corporate communications communication & and of the / - to ceo's office founder's mis crm erp kyc aml pmo b2b b2c saas seo sem ppc smm gtm gst mep hse ehs`.split(
    ' '
  )
)
const COMPANY_HINT =
  /\b(ltd|limited|inc|llp|llc|pvt|private|technologies|technology|labs?|solutions|services|university|college|institute|bank|group|ventures|consulting|systems|industries|corp|corporation|company|foundation|trust|school|club|society|cell|ngo|hospital|studio|media|capital|partners)\b\.?/i

const word = (w: string) => w.toLowerCase().replace(/[(),.;:|]/g, '')
const tidy = (s: string) =>
  s
    .replace(/\s+/g, ' ')
    .replace(/^[\s,|–—·•:-]+|[\s,|–—·•:-]+$/g, '')
    .trim()

/** "BLUEKART Program Lead" → title and company, when no separator says which is which. */
export function splitRole(raw: string): { title: string; org: string; loc: string } {
  const s = raw.replace(/\u00a0/g, ' ').trim()
  const parts = s
    .split(/\s*[|•·]\s*|\s{3,}|\s+[–—-]\s+|,\s+|\s+(?:at|@)\s+/)
    .map(tidy)
    .filter(Boolean)
  let loc = ''
  if (parts.length > 1) {
    const ti = parts.findIndex((p) => TITLE_RE.test(p) && !/\b(pvt|ltd|limited|inc|llp)\b/i.test(p))
    if (ti >= 0) {
      const rest = parts.filter((_, i) => i !== ti)
      if (rest.length > 1 && !COMPANY_HINT.test(rest[rest.length - 1]))
        loc = rest.splice(1).join(', ')
      // the title part may still hold "Company Title"
      const inner = parts[ti] === s ? null : splitRole(parts[ti])
      if (inner?.title && inner.org.length > 1)
        return { title: inner.title, org: inner.org, loc: '' }
      if (rest.length) return { title: parts[ti], org: rest.join(', '), loc }
    } else return { title: '', org: parts[0], loc: parts.slice(1).join(', ') }
  }
  const w = s.split(' ').filter(Boolean)
  let end = -1
  w.forEach((x, i) => {
    if (new RegExp(`^(${TITLE_END})s?$`, 'i').test(word(x))) end = i
  })
  if (end < 0) return { title: '', org: tidy(s), loc }
  let start = end
  while (start > 0 && (TITLE_MOD.has(word(w[start - 1])) || TITLE_RE.test(w[start - 1]))) {
    // a word in capitals before a mixed-case title is the company: "BLUEKART Process Associate"
    if (/^[A-Z0-9&.]{4,}$/.test(w[start - 1]) && !/^[A-Z0-9&.]{4,}$/.test(w[end])) break
    start--
  }
  while (start < end && /^(&|and|of|the|-|\/)$/i.test(w[start])) start++
  // "Northwind Software Product Manager": the first of these words closes the company name
  if (
    start > 0 &&
    end - start >= 2 &&
    /^(software|systems?|solutions?|technolog(y|ies)|services?|bank|banking|retail|payments|media|digital|consulting|logistics|insurance|finance|design|research|security|analytics)$/i.test(
      w[start]
    )
  )
    start++
  // "TOUGH TONGUE AI GTM & Sales Lead": AI belongs to the company name in capitals before it
  if (start > 0 && w[start] === 'AI' && /^[A-Z]{4,}$/.test(w[start - 1]) && start < end) start++
  const before = w.slice(0, start).join(' ')
  if (/^(i{1,3}|iv|v|l?[1-6])$/i.test(w[end + 1] ?? '')) end++
  const after = w.slice(end + 1).join(' ')
  return {
    title: tidy(w.slice(start, end + 1).join(' ')),
    org: tidy(before || after),
    loc: before ? tidy(after) : '',
  }
}

const fullYear = (y: string) => {
  const d = y.replace(/\D/g, '')
  if (d.length === 4) return d
  if (d.length !== 2) return ''
  return String((Number(d) > 60 ? 1900 : 2000) + Number(d))
}
function point(s: string): { m: string; y: string } {
  const m = s.match(new RegExp(`^(${MON})`, 'i'))
  const num = s.match(/^(0?[1-9]|1[0-2])[/.]((?:19|20)\d{2})$/)
  if (num) return { m: cap(MONTHS[Number(num[1]) - 1]), y: num[2] }
  const month = m ? (MONTHS.find((x) => x.startsWith(m[1].toLowerCase().slice(0, 3))) ?? '') : ''
  return { m: cap(month), y: fullYear(s.replace(new RegExp(`^${MON}`, 'i'), '')) }
}
const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : '')
export function datesIn(line: string) {
  const r = line.match(RANGE)
  const none = { startMonth: '', startYear: '', endMonth: '', endYear: '', isCurrent: false }
  if (r) {
    const a = point(r[1] ?? r[3])
    const now = !r[2] || new RegExp(`^${NOW}$`, 'i').test(r[2])
    const b = now ? { m: '', y: '' } : point(r[2])
    return {
      d: { startMonth: a.m, startYear: a.y, endMonth: b.m, endYear: b.y, isCurrent: !!r[2] && now },
      rest: tidy(
        line.replace(r[0], '   ').replace(/\(\s*(\d+\s*(years?|yrs?|months?|mos?)[\s,]*)*\)/gi, '')
      ),
      range: true,
    }
  }
  const one = line.match(SINGLE)
  if (one) {
    const a = point(one[1])
    return {
      d: { ...none, startMonth: a.m, startYear: a.y, endMonth: a.m, endYear: a.y },
      rest: tidy(line.replace(one[0], '   ')),
      range: false,
    }
  }
  return null
}

const DEG =
  /\b(ph\.?\s?d|m\.?\s?b\.?\s?a|pgdm|pgp|mms|m\.?\s?tech|b\.?\s?tech|b\.?\s?e\b|m\.?\s?e\b|m\.?\s?sc|b\.?\s?sc|m\.?\s?c\.?\s?a|b\.?\s?c\.?\s?a|b\.?\s?b\.?\s?a|b\.?\s?m\.?\s?s|b\.?\s?com|m\.?\s?com|b\.?\s?a\b|m\.?\s?a\b|b\.?\s?arch|b\.?\s?des|m\.?\s?des|ll\.?\s?b|ll\.?\s?m|mbbs|b\.?\s?pharm|b\.?\s?ed|m\.?\s?s\b|b\.?\s?s\b|chartered accountan\w*|ca final|ca inter\w*|cfa|diploma|bachelor\w*|master\w*|associate degree|class\s+(?:x|xii|10|12)\w*|(?:10|12)\s?th|x(?:ii)?\s+(?:cbse|icse|std|board)|hsc|ssc|sslc|puc|intermediate|higher secondary|senior secondary|secondary school|high school)\b\.?/i
const MARK =
  /(?:(?:c?gpa|cpi|sgpa|score|percentage|marks)\s*[:–-]?\s*)?(?:\d{1,2}(?:\.\d+)?\s*\/\s*(?:10|4|5|7|100)(?:\.0+)?|\d{2,3}(?:\.\d+)?\s?%|(?:c?gpa|cpi|sgpa)\s*[:–-]?\s*\d(?:\.\d+)?)/i
const SCHOOL =
  /\b(university|college|institute|school|academy|vidyalaya|iit|nit|iim|iiit|bits|vit|vnit|dms|polytechnic|faculty)\b/i

/** Labels from a left-hand column ("Strategic Initiatives", "Academic") that are not sentences. */
const labelOf = (s: string): { label: string; rest: string } | null => {
  const m = s.match(/^([&A-Z][A-Za-z0-9&/,'. ]{2,42}?)\s+[-–—•▪●]\s*(?=[A-Z₹$\d“"])/)
  // "May 2021 - July 2021" and "Intern - Bright Ads | May 2021 - July 2021" are dates, not labels
  if (!m || m[1].split(/\s+/).length > 5 || RANGE.test(s.replace(/\s*[-–—]\s*$/, ''))) return null
  return { label: m[1].trim(), rest: s.slice(m[0].length) }
}
const dropLabel = (s: string) => labelOf(s)?.rest ?? s
const trailYear = (s: string) =>
  s.replace(/\s+(?:19|20)\d{2}\s*(?:[-–]\s*(?:(?:19|20)?\d{2})?)?\s*$/, '').trim()

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

export type Parsed = { resume: FullResume; found: string[]; loose: string[] }

export function parseResume(ex: Extracted): Parsed {
  type L = { t: string; x: number | null; bullet: boolean }
  let src = ex.lines.map((l) => ({ text: l.text, x: l.x ?? null, page: l.page, side: l.side }))
  // a narrow strip of labels on the left ("Strategic Initiatives") is not a second column
  const chars = (side: string) =>
    ex.lines.filter((l) => l.side === side).reduce((n, l) => n + l.text.length, 0)
  const labelStrip = chars('L') < chars('R') * 0.25 || ex.lines.some((l) => labelOf(l.text))
  if (ex.columnPages.length && !labelStrip) {
    // two columns: read the left one down the page, then the right one
    const pages = Array.from(new Set(src.map((l) => l.page)))
    src = pages.flatMap((p) => {
      const on = src.filter((l) => l.page === p)
      return [...on.filter((l) => l.side !== 'R'), ...on.filter((l) => l.side === 'R')]
    })
  }
  const lines: L[] = src
    .flatMap((l) => l.text.split('\n').map((t) => ({ t, x: l.x })))
    .map(({ t, x }) => ({ t: t.replace(/\u00a0/g, ' ').trim(), x }))
    .filter((l) => l.t && !/^[|\s_–—-]+$/.test(l.t) && !/^page \d+( of \d+)?$/i.test(l.t))
    .map((l) => ({ t: l.t, x: l.x, bullet: BUL.test(l.t) }))

  const secs: { k: Sec; lines: L[] }[] = [{ k: 'top', lines: [] }]
  for (const l of lines) {
    const h = l.bullet ? null : headingOf(l.t)
    if (h) secs.push({ k: h, lines: [] })
    else if (secs.length === 1 || !(EMAIL_RE.test(l.t) || /linkedin\.com/i.test(l.t)))
      secs[secs.length - 1].lines.push(l)
  }
  const of = (k: Sec) => secs.filter((s) => s.k === k).flatMap((s) => s.lines)
  const all = lines.map((l) => l.t).join('\n')
  const found: string[] = []
  const loose: string[] = []

  /* contact */
  const head = secs[0].lines.slice(0, 10)
  const phone = (all.match(/(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2,5}\)?[\s-]?){1,3}\d{4,10}/g) ?? [])
    .map((p) => p.trim())
    .find((p) => {
      const n = p.replace(/\D/g, '').length
      return n >= 10 && n <= 13 && !/^(19|20)\d{2}/.test(p)
    })
  const email = all.match(EMAIL_RE)?.[0] ?? ''
  const linkedin = all.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[\w%-]+/i)?.[0] ?? ''
  const other =
    all.match(
      /(?:https?:\/\/)?(?:www\.)?(?:github\.com|behance\.net|dribbble\.com|medium\.com)\/[\w@.-]+/i
    )?.[0] ?? ''
  const nameLine = [...head, ...lines.slice(0, 4)].find((l) => {
    const t = l.t.replace(/\s{2,}.*$/, '')
    const w = t.split(/\s+/)
    return (
      w.length >= 1 &&
      w.length <= 5 &&
      t.length <= 42 &&
      !/[\d@|/:]/.test(t) &&
      /^[\p{Lu}]/u.test(t) &&
      !headingOf(t) &&
      !/^(resume|curriculum vitae|cv|bio-?data)$/i.test(t) &&
      !TITLE_RE.test(t)
    )
  })
  let name = nameLine ? tidy(nameLine.t.replace(/\s{2,}.*$/, '')) : ''
  if (name && name === name.toUpperCase())
    name = name.toLowerCase().replace(/(^|[\s.'-])\p{L}/gu, (m) => m.toUpperCase())
  const location =
    head
      .map((l) => l.t)
      .join(' | ')
      .split(/\s*[|•·]\s*|\s{3,}/)
      .find(
        (p) =>
          /^[A-Z][A-Za-z .]+(,\s*[A-Z][A-Za-z .]+){0,2}$/.test(p) &&
          /\b(india|bengaluru|bangalore|mumbai|delhi|pune|hyderabad|chennai|kolkata|gurgaon|gurugram|noida|ahmedabad|jaipur|nagpur|kochi|indore|usa|uk|london|singapore|dubai|canada)\b/i.test(
            p
          )
      ) ?? ''
  if (name) found.push('name')
  if (email || phone) found.push('contact')

  /* a line of tools or roles under the name: "Product Management | Salesforce | Jira" */
  const tag = head.find(
    (l) =>
      l !== nameLine &&
      !EMAIL_RE.test(l.t) &&
      !/\d{6}|linkedin/i.test(l.t) &&
      l.t.length > 12 &&
      l.t.length < 140
  )
  const headline = tag && !/[.!?]$/.test(tag.t) ? tidy(tag.t.replace(/\s{2,}/g, ' | ')) : ''

  /* entries with a title row and bullets */
  type E = { head: string[]; d: ReturnType<typeof datesIn>; bullets: string[] }
  const entries = (ls: L[], needDate: boolean, needDateOnly = true): E[] => {
    const out: E[] = []
    const bx = ls
      .filter((l) => l.bullet && l.x !== null)
      .map((l) => l.x as number)
      .sort((a, b) => a - b)
    const bulletX = bx.length ? bx[Math.floor(bx.length / 2)] : null
    const anyBullet = ls.some((l) => l.bullet)
    let cur: E | null = null
    let open = false // the last bullet may still be wrapping
    ls.forEach((l, i) => {
      const t = l.t
      const text = tidy(dropLabel(t).replace(BUL, ''))
      const lb = l.bullet ? null : labelOf(t)
      const lab = !!lb
      if (lb && !needDateOnly) {
        // in a table CV the left cell names the role: "Organiser | TECHFEST"
        const isRole = TITLE_RE.test(lb.label) && !/^[&]/.test(lb.label)
        if (isRole) {
          cur = { head: [lb.label], d: null, bullets: [] }
          out.push(cur)
        } else if (cur && cur.head.length === 1 && !cur.head[0].includes(lb.label))
          cur.head.push(lb.label)
      }
      if (l.bullet || lab) {
        if (!cur) {
          cur = { head: [], d: null, bullets: [] }
          out.push(cur)
        }
        cur.bullets.push(trailYear(text))
        open = true
        return
      }
      const dt = datesIn(t)
      const words = t.split(/\s+/).length
      const startsHead =
        (dt?.range || (dt && words <= 12)) && words <= 22 && !/^[a-z]/.test(t) && !/[.;]$/.test(t)
      if (startsHead) {
        // the line above may be the company or the title of this same entry
        const prev: string[] = []
        if (cur && open === false && !cur.bullets.length && !cur.d) {
          cur.d = dt
          if (dt!.rest) cur.head.push(dt!.rest)
          return
        }
        // LinkedIn style: company, then title, then a line with only the dates
        if (cur && !dt!.rest) {
          const shortLine = (l?: L) =>
            !!l &&
            !l.bullet &&
            l.t.split(/\s+/).length <= 7 &&
            /^[A-Z]/.test(l.t) &&
            !/[.;,]$/.test(l.t) &&
            !datesIn(l.t)
          const up = [ls[i - 2], ls[i - 1]].filter(shortLine) as L[]
          if (
            shortLine(ls[i - 1]) &&
            up.some((l) => TITLE_RE.test(l.t) || COMPANY_HINT.test(l.t))
          ) {
            cur.bullets = cur.bullets.filter((b) => !up.some((l) => l.t === b))
            cur = { head: up.map((l) => l.t), d: dt, bullets: [] }
            out.push(cur)
            open = false
            return
          }
        }
        const above = ls[i - 1]
        if (
          cur &&
          cur.bullets.length &&
          above &&
          !above.bullet &&
          above.t.split(/\s+/).length <= 9 &&
          /^[A-Z]/.test(above.t) &&
          !/[.,;]$/.test(above.t) &&
          cur.bullets[cur.bullets.length - 1].endsWith(above.t) &&
          (TITLE_RE.test(above.t) || COMPANY_HINT.test(above.t) || !dt!.rest)
        ) {
          const last = cur.bullets.length - 1
          cur.bullets[last] = tidy(cur.bullets[last].slice(0, -above.t.length))
          prev.push(above.t)
        }
        cur = { head: [...prev, ...(dt!.rest ? [dt!.rest] : [])], d: dt, bullets: [] }
        out.push(cur)
        open = false
        return
      }
      if (!cur) {
        cur = { head: [t], d: null, bullets: [] }
        out.push(cur)
        open = false
        return
      }
      const reads =
        words >= 4 &&
        (opensWithAction(t) || /^(responsible|worked|helped|assisted|involved|part of)\b/i.test(t))
      if (cur.d && reads && !anyBullet) {
        cur.bullets.push(t)
        return
      }
      if (!cur.bullets.length && words <= 12 && cur.head.length < 3 && !/[.;]$/.test(t)) {
        // text in the margin left of the bullets is a label, not part of the title
        const nextB = ls[i + 1]
        if (
          bulletX !== null &&
          l.x !== null &&
          cur.d &&
          cur.head.length &&
          nextB?.bullet &&
          !TITLE_RE.test(t) &&
          !COMPANY_HINT.test(t) &&
          words <= 4
        )
          return
        cur.head.push(t)
        return
      }
      if (open && anyBullet) {
        const margin = bulletX !== null && l.x !== null && l.x < bulletX - 4
        if (margin && words <= 5) return // a label in the left column
        const bold =
          /^[A-Z]/.test(t) &&
          words <= 8 &&
          !needDate &&
          !/[.]$/.test(cur.bullets[cur.bullets.length - 1] ?? '')
        if (bold && ls[i + 1]?.bullet && (bulletX === null || l.x === null || l.x <= bulletX)) {
          cur = { head: [t], d: null, bullets: [] }
          out.push(cur)
          open = false
          return
        }
        cur.bullets[cur.bullets.length - 1] += ` ${t}`
        return
      }
      if (words >= 4) {
        // no bullet marks in this file: each full line is its own point, short tails are wrapped text
        const last = cur.bullets[cur.bullets.length - 1]
        if (
          last &&
          (/^[a-z(&]/.test(t) || (!/[.!?]$/.test(last) && last.length > 90 && /^[^A-Z]/.test(t)))
        )
          cur.bullets[cur.bullets.length - 1] += ` ${t}`
        else cur.bullets.push(t)
      }
    })
    return out
  }
  const role = (e: E) => {
    const hs = e.head.map(tidy).filter(Boolean)
    if (hs.length >= 2) {
      const ti = hs.findIndex((h) => TITLE_RE.test(h) && !/\b(pvt|ltd|limited|inc|llp)\b/i.test(h))
      if (ti >= 0) {
        const a = splitRole(hs[ti])
        const b = hs.filter((_, i) => i !== ti)[0]
        const o = b
          .split(/\s*[|•]\s*|\s{3,}|,\s+|\s+[–—-]\s+/)
          .map(tidy)
          .filter(Boolean)
        const own = !!a.title && a.org.length > 1
        return {
          title: a.title || hs[ti],
          org: own ? a.org : (o[0] ?? ''),
          loc: own ? a.loc : o.slice(1).join(', ') || a.loc,
        }
      }
      return { title: '', org: hs[0], loc: '' }
    }
    return splitRole(hs[0] ?? '')
  }
  const blank = { startMonth: '', startYear: '', endMonth: '', endYear: '', isCurrent: false }
  const toBullets = (b: string[]) =>
    b.map((x) => x.replace(/\s+/g, ' ').trim()).filter((x) => x.split(' ').length >= 3)

  const experience = entries(of('experience'), true)
    .filter((e) => e.head.length || e.bullets.length)
    .map((e, i) => {
      const r = role(e)
      return {
        id: `exp-${i + 1}`,
        jobTitle: r.title,
        company: r.org,
        location: r.loc,
        ...(e.d?.d ?? blank),
        bullets: toBullets(e.bullets),
      }
    })
  const leadership = entries(of('leadership'), true, false)
    .filter((e) => e.head.length || e.bullets.length)
    .map((e, i) => {
      const r = role(e)
      return {
        id: `lead-${i + 1}`,
        title: r.title,
        organization: r.org,
        location: r.loc,
        ...(e.d?.d ?? blank),
        bullets: toBullets(e.bullets),
      }
    })
  const projects = entries(of('projects'), false)
    .filter((e) => e.head.length || e.bullets.length)
    .map((e, i) => ({
      id: `proj-${i + 1}`,
      projectName:
        tidy((e.head[0] ?? '').split(/\s*[|]\s*|\s{3,}/)[0]).slice(0, 90) || `Project ${i + 1}`,
      link:
        e.head
          .join(' ')
          .match(/(?:https?:\/\/)?[\w-]+\.(?:com|in|io|app|dev|org|net|me)\/?\S*/i)?.[0] ?? '',
      bullets: toBullets([
        ...(e.head[1] && e.head[1].split(' ').length > 6 ? [e.head[1]] : []),
        ...e.bullets,
      ]),
    }))

  /* education */
  const education: FullResume['education'] = []
  for (const l of of('education')) {
    const t = l.t.replace(BUL, '')
    const has = DEG.exec(t)
    const last = education[education.length - 1]
    const dt = t.match(new RegExp(`((?:19|20)\\d{2})\\s*(?:[-–—]|to)\\s*((?:19|20)?\\d{2})(?!\\d)`))
    const y = dt
      ? fullYear(dt[2])
      : (t.match(/\b(?:19|20)\d{2}\b(?!.*\b(?:19|20)\d{2}\b)/)?.[0] ?? '')
    const gpa = tidy(t.match(MARK)?.[0] ?? '')
    const rest = tidy(
      t
        .replace(dt?.[0] ?? '\u0000', '   ')
        .replace(MARK, '   ')
        .replace(new RegExp(`\\b${y || '\u0000'}\\b`), '   ')
        .replace(new RegExp(`\\b${MON}(?=\\s|$)`, 'gi'), (m) =>
          /^may$/i.test(m) || m.length > 3 || /^[A-Z]/.test(m) ? ' ' : m
        )
        .replace(/\(\s*\)|\b(c?gpa|percentage|score)\b\s*:?/gi, ' ')
    )
    if (
      !/\d/.test(t) &&
      (
        t.match(
          /\b(degree|course|qualification|exam(ination)?|year|institut(e|ion)|board|college|marks|cgpa|percentage|score)\b/gi
        ) ?? []
      ).length >= 2
    )
      continue
    const fresh = has && (!last || last.degree)
    if (fresh || !last) {
      let degree = ''
      let uni = rest
      if (has) {
        const at = rest.search(DEG)
        const bits = rest
          .split(/\s*[|•]\s*|\s{3,}|,\s+|\s+[–—-]\s+/)
          .map(tidy)
          .filter(Boolean)
        if (bits.length > 1) {
          const di = bits.findIndex((b) => DEG.test(b))
          const ui = bits.findIndex((b, j) => j !== di && SCHOOL.test(b))
          degree = bits[di] ?? ''
          uni =
            ui >= 0
              ? bits.slice(ui > di ? ui : ui, ui > di ? undefined : di).join(', ')
              : bits.filter((_, j) => j !== di).join(', ')
          const extra = ui > di + 1 ? bits.slice(di + 1, ui) : []
          if (extra.length) degree = [degree, ...extra].join(', ')
        } else {
          const m = rest
            .slice(at)
            .match(
              new RegExp(
                `^(${DEG.source})(\\s*\\([^)]*\\)|\\s+(?:in|of)\\s+[A-Za-z& ]+?(?=\\s{2,}|$))?`,
                'i'
              )
            )
          degree = tidy(m?.[0] ?? '')
          uni = tidy(rest.replace(m?.[0] ?? '', ' '))
        }
        // "B.Tech DMS IIT Delhi": a one-part line where the college follows the degree
        if (!uni && SCHOOL.test(degree)) {
          const m = degree.match(DEG)
          if (m) {
            uni = tidy(degree.slice((m.index ?? 0) + m[0].length))
            degree = tidy(m[0])
          }
        }
      }
      education.push({
        id: `edu-${education.length + 1}`,
        degree,
        major: '',
        university: uni,
        location: '',
        graduationMonth: '',
        graduationYear: y,
        gpa,
      })
    } else {
      if (!last.degree && has) last.degree = rest
      else if (!last.university && rest) last.university = rest
      else if (!last.degree && rest && !SCHOOL.test(rest)) last.degree = rest
      if (!last.gpa) last.gpa = gpa
      if (!last.graduationYear) last.graduationYear = y
    }
  }

  /* simple lists */
  const items = (k: Sec) => {
    const out: string[] = []
    const ls = of(k)
    const anyB = ls.some((l) => l.bullet || dropLabel(l.t) !== l.t)
    for (const l of ls) {
      const t = dropLabel(l.t)
      if (l.bullet || t !== l.t || !anyB || !out.length) {
        const v = trailYear(tidy(t.replace(BUL, '')))
        if (v.split(' ').length >= 2) out.push(v)
      } else if (
        !/^(?:19|20)\d{2}$/.test(l.t) &&
        !(l.t.split(/\s+/).length <= 2 && /^[A-Z]/.test(l.t))
      )
        out[out.length - 1] += ` ${trailYear(l.t)}`
    }
    return out.map((s) => s.replace(/\s+(?:19|20)\d{2}$/, ''))
  }
  const splitSkills = (ls: L[]) =>
    ls
      .flatMap((l) =>
        l.t
          .replace(BUL, '')
          .replace(/^[A-Z][A-Za-z &/]{2,30}(?::|\s-\s)\s*/, '')
          .split(/\s*[,|•;·]\s*(?![^(]*\))|\s{3,}/)
      )
      .map((s) => tidy(s).replace(/\.$/, ''))
      .filter((s) => s && s.length <= 40 && s.split(' ').length <= 5)
  const langLine = of('skills').filter((l) =>
    /^languages?( known)?\s*:/i.test(l.t.replace(BUL, ''))
  )
  const LANGS =
    /^(english|hindi|marathi|tamil|telugu|kannada|malayalam|bengali|gujarati|punjabi|urdu|odia|french|german|spanish|japanese|mandarin|arabic)\b/i
  const rawSkills = splitSkills(of('skills').filter((l) => !langLine.includes(l)))
  const fromTag = headline.includes('|') ? headline.split('|').map(tidy).filter(Boolean) : []
  const uniq = (v: string[]) =>
    v.filter((s, i) => v.findIndex((x) => x.toLowerCase() === s.toLowerCase()) === i)
  const skills = {
    technical: uniq([
      ...rawSkills.filter((s) => !LANGS.test(s)),
      ...(rawSkills.length ? [] : fromTag),
    ]).slice(0, 30),
    languages: uniq([
      ...splitSkills(of('languages')),
      ...splitSkills(langLine),
      ...rawSkills.filter((s) => LANGS.test(s)),
    ]),
    interests: uniq(splitSkills(of('interests'))).slice(0, 8),
  }
  let certs = items('certifications')
  let awards = items('awards')
  // a shared heading ("Achievements & Certifications"): certificates say so themselves
  const isCert = (s: string) =>
    /\b(certifi(ed|cate|cation)|course|virtual experience|nanodegree|licen[cs]e)\b/i.test(s)
  certs = [...certs, ...awards.filter(isCert)]
  awards = awards.filter((a) => !isCert(a))
  const activities = items('activities')
  if (education.length)
    found.push(count(education.length, 'course or school', 'courses and schools'))
  if (experience.length) found.push(count(experience.length, 'job', 'jobs'))
  if (projects.length) found.push(count(projects.length, 'project', 'projects'))
  if (leadership.length) found.push(count(leadership.length, 'position', 'positions'))
  if (skills.technical.length) found.push(count(skills.technical.length, 'skill', 'skills'))
  if (!experience.length && !projects.length && !education.length)
    loose.push(...lines.slice(0, 60).map((l) => l.t))

  return {
    resume: {
      contact: { name, email, phone: phone ?? '', linkedin, portfolio: other, location },
      education,
      experience,
      leadership,
      projects,
      certifications: { bullets: certs },
      skills,
      headline,
      awards,
      activities,
    },
    found,
    loose,
  }
}

/**
 * A Word file read row by row: table cells of one row stay on one line (campus CVs are tables), and
 * list paragraphs keep a bullet. Takes document.xml; returns lines for parseResume.
 */
export function wordLines(xml: string): string[] {
  const body = xml
    .replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g, '')
    .replace(/<w:txbxContent>/g, '</w:p><w:p>')
    .replace(/<\/w:txbxContent>/g, '</w:p><w:p>')
  const un = (s: string) =>
    s
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
      .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
      .replace(/&amp;/g, '&')
  const paras = (x: string): { t: string; list: boolean }[] =>
    x
      .split(/<\/w:p>/)
      .map((p) => {
        let t = ''
        const re = /<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>|<w:tab\/>|<w:br\/>/g
        let m: RegExpExecArray | null
        while ((m = re.exec(p)))
          t += m[1] !== undefined ? un(m[1]) : m[0] === '<w:tab/>' ? '   ' : '\n'
        return { t: t.trim(), list: /<w:numPr>/.test(p) && !/<w:numId w:val="0"/.test(p) }
      })
      .filter((p) => p.t)
  const mark = (p: { t: string; list: boolean }) => (p.list && !BUL.test(p.t) ? `• ${p.t}` : p.t)
  const out: string[] = []
  // split into table rows and the text between tables
  for (const part of body.split(/(<w:tr[\s>][\s\S]*?<\/w:tr>)/)) {
    if (!/^<w:tr[\s>]/.test(part)) {
      out.push(...paras(part).map(mark))
      continue
    }
    const cells = part
      .split(/<\/w:tc>/)
      .map(paras)
      .filter((c) => c.length)
    if (!cells.length) continue
    const big = cells.findIndex((c) => c.length > 1 || c[0].list)
    if (big < 0) {
      // label | one long line (| year): the line is a point, the label is its margin note
      const long = cells.findIndex((c) => c[0].t.split(/\s+/).length >= 6)
      if (long === 1 && cells[0][0].t.split(/\s+/).length <= 5) {
        out.push(`${cells[0][0].t} - ${cells[1][0].t}${cells[2] ? ` ${cells[2][0].t}` : ''}`)
      } else out.push(cells.map((c) => c[0].t).join('   '))
      continue
    }
    const label = cells
      .slice(0, big)
      .map((c) => c.map((p) => p.t).join(' '))
      .join('   ')
    const tail = cells
      .slice(big + 1)
      .map((c) => c.map((p) => p.t).join(' '))
      .join(' ')
    const dated = datesIn(`${label}   ${tail}`)
    if (label && dated) out.push(`${label}   ${tail}`.trim())
    cells[big].forEach((p, i) =>
      out.push(
        !i && label && !dated
          ? `${label} - ${p.t.replace(BUL, '')}`
          : BUL.test(p.t)
            ? p.t
            : `• ${p.t}`
      )
    )
  }
  return out.flatMap((l) => l.split('\n')).filter((l) => l.trim())
}
