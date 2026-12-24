// Turns a sample CV shown on a /cv-templates page into the resume builder's data shape, so
// "Start from this CV in the builder" opens a builder that is already filled in.
// Pure functions: no React, no storage, no data imports (the page passes the sample in).
//
// Rules:
// - Contact details are always obvious placeholders. Nobody should send a CV carrying a
//   made-up person's name, email or phone.
// - Experience, project and skills text stays as the sample wrote it, including the
//   "(fictional)" mark on companies and colleges, so the reader sees what to replace.
// - Nothing is invented. A month or year the sample does not state stays empty and the
//   builder asks for it.
import type {
  ContactData,
  EducationEntry,
  ExperienceEntry,
  LeadershipEntry,
  ProjectEntry,
  ResumeData,
} from '@/lib/resumeStore'
import type { ResumeKit } from '@/data/roleKits/types'
import type { CVRoleData } from '@/data/cvRolesData'

export type CvSample = ResumeKit['sample']

/** One role's entry in data/roleKits/campusResumes.json (the extra rows of the table CV). */
export interface CampusExtras {
  /** [level, college or board, marks, achievement] */
  education?: string[][]
  /** [organisation, role, dates, [label, line]] */
  internship?: [string, string, string, [string, string]]
  /** [label, line, year] */
  cocurricular?: string[][]
  extracurricular?: string[][]
  por?: string[][]
}

export const PLACEHOLDER_CONTACT: ContactData = {
  name: 'Your Name',
  email: 'you@example.com',
  phone: '+91 90000 00000',
  linkedin: '',
  portfolio: '',
  location: 'Your city',
}

export const PLACEHOLDER_COLLEGE = 'Your college or university'
export const PLACEHOLDER_COMPANY = 'Company name'
export const PLACEHOLDER_DEGREE = 'Your degree'
/** The mark our samples carry on made-up companies and colleges */
export const SAMPLE_MARK = '(fictional)'
/** Put in front of every made-up achievement line, so nobody sends one by mistake. */
export const SAMPLE_LINE_MARK = '(sample)'
const sampleLine = (v: unknown) =>
  typeof v === 'string' && v.trim().toLowerCase().startsWith(SAMPLE_LINE_MARK)

/** Mark every achievement line of a sample resume. The reader rewrites the line and drops the mark. */
function markSampleLines(d: ResumeData): ResumeData {
  const mark = (lines: string[] | undefined) =>
    (Array.isArray(lines) ? lines : []).map((l) =>
      typeof l === 'string' && l.trim() && !sampleLine(l) ? `${SAMPLE_LINE_MARK} ${l}` : l
    )
  return {
    ...d,
    experience: d.experience.map((e) => ({ ...e, bullets: mark(e.bullets) })),
    leadership: d.leadership.map((e) => ({ ...e, bullets: mark(e.bullets) })),
    projects: d.projects.map((e) => ({ ...e, bullets: mark(e.bullets) })),
  }
}

const same = (a: unknown, b: string) =>
  typeof a === 'string' && a.trim().toLowerCase() === b.toLowerCase()
const marked = (...parts: unknown[]) =>
  parts.some((x) => typeof x === 'string' && x.toLowerCase().includes(SAMPLE_MARK))

/** True when a field still holds the placeholder a sample CV put there. */
export const isPlaceholder = {
  name: (v: unknown) => same(v, PLACEHOLDER_CONTACT.name),
  email: (v: unknown) => same(v, PLACEHOLDER_CONTACT.email),
  phone: (v: unknown) =>
    typeof v === 'string' && v.replace(/\D/g, '') === PLACEHOLDER_CONTACT.phone.replace(/\D/g, ''),
  location: (v: unknown) => same(v, PLACEHOLDER_CONTACT.location),
  degree: (v: unknown) => same(v, PLACEHOLDER_DEGREE),
  college: (v: unknown) => same(v, PLACEHOLDER_COLLEGE),
  company: (v: unknown) => same(v, PLACEHOLDER_COMPANY),
}

/**
 * Where a resume still carries sample text: our placeholders, or the "(fictional)" mark. One short
 * line per place, for the download step. Never throws on odd data.
 */
export function findSampleText(d: Partial<ResumeData> | null | undefined): string[] {
  const out: string[] = []
  try {
    const c = d?.contact
    if (isPlaceholder.name(c?.name)) out.push('Contact: the name is still "Your Name"')
    if (isPlaceholder.email(c?.email)) out.push('Contact: the email is still the sample one')
    if (isPlaceholder.phone(c?.phone)) out.push('Contact: the phone number is still the sample one')
    if (isPlaceholder.location(c?.location)) out.push('Contact: the city is still "Your city"')
    const arr = <T>(v: T[] | undefined): T[] => (Array.isArray(v) ? v : [])
    arr(d?.education).forEach((e, i) => {
      if (isPlaceholder.degree(e?.degree))
        out.push(`Education ${i + 1}: the degree is still "Your degree"`)
      if (isPlaceholder.college(e?.university))
        out.push(`Education ${i + 1}: the college is still the sample text`)
      else if (marked(e?.university, e?.degree, e?.major))
        out.push(`Education ${i + 1}: the college is a made-up one, marked (fictional)`)
    })
    arr(d?.experience).forEach((e, i) => {
      if (isPlaceholder.company(e?.company))
        out.push(`Experience ${i + 1}: the company is still "Company name"`)
      else if (marked(e?.company, e?.jobTitle, ...arr(e?.bullets)))
        out.push(`Experience ${i + 1}: the company is a made-up one, marked (fictional)`)
    })
    arr(d?.leadership).forEach((e, i) => {
      if (marked(e?.title, e?.organization, ...arr(e?.bullets)))
        out.push(`Position ${i + 1}: still has text marked (fictional)`)
    })
    arr(d?.projects).forEach((p, i) => {
      if (marked(p?.projectName, ...arr(p?.bullets)))
        out.push(`Project ${i + 1}: still has text marked (fictional)`)
    })
    if (marked(...arr(d?.certifications?.bullets)))
      out.push('Certifications: still has text marked (fictional)')
    const count = (rows: { bullets?: string[] }[]) =>
      rows.reduce((n, r) => n + arr(r?.bullets).filter(sampleLine).length, 0)
    const left = count(arr(d?.experience)) + count(arr(d?.leadership)) + count(arr(d?.projects))
    if (left > 0)
      out.push(
        `${left} ${left === 1 ? 'line still starts' : 'lines still start'} with (sample): write your own work there, or remove the line`
      )
  } catch {
    // odd data: say nothing rather than break the page
  }
  return out
}

const MONTHS: Record<string, string> = {
  jan: 'January',
  feb: 'February',
  mar: 'March',
  apr: 'April',
  may: 'May',
  jun: 'June',
  jul: 'July',
  aug: 'August',
  sep: 'September',
  oct: 'October',
  nov: 'November',
  dec: 'December',
}

const DASH = /\s*[–—-]\s*/

/** "Apr '24" | "2023" | "Jul 2023" | "Apr" | "Present" */
function parseDatePoint(text: string): { month: string; year: string; present: boolean } {
  const t = text.trim()
  if (/^(present|now|current)$/i.test(t)) return { month: '', year: '', present: true }
  const m = t.match(/^([A-Za-z]{3,9})?\.?\s*(?:['’](\d{2})|(\d{4}))?$/)
  if (!m) return { month: '', year: '', present: false }
  const month = m[1] ? (MONTHS[m[1].slice(0, 3).toLowerCase()] ?? '') : ''
  const year = m[2] ? `20${m[2]}` : (m[3] ?? '')
  return { month, year, present: false }
}

export interface DateRange {
  startMonth: string
  startYear: string
  endMonth: string
  endYear: string
  isCurrent: boolean
}

/** "Apr '24 – Present", "2021 – 2023", "Jul 2023 – Jun 2025", "Apr – Jun 2026", "2020–21", "2024" */
export function parseDateRange(dates: string): DateRange {
  const [a = '', b = ''] = dates.trim().split(DASH)
  const start = parseDatePoint(a)
  // "2020–21": a two-digit end year borrows the century of the start year
  const shortEnd = /^\d{2}$/.test(b.trim()) && start.year ? start.year.slice(0, 2) + b.trim() : b
  const end = b ? parseDatePoint(shortEnd) : { ...start }
  return {
    startMonth: start.month,
    // "Apr – Jun 2026": the start has no year of its own
    startYear: start.year || (end.present ? '' : end.year),
    endMonth: end.present ? '' : end.month,
    endYear: end.present ? '' : end.year,
    isCurrent: end.present,
  }
}

const DEGREE =
  /^(MBA|BBA|BCA|MCA|BMS|PGDM|PGP|PhD|Diploma|Bachelor|Master|B\.\s?[A-Z]|M\.\s?[A-Z]|B\.?Tech|M\.?Tech|B\.?Sc|M\.?Sc|B\.?Com|M\.?Com|B\.?A\b|M\.?A\b)/
const MARKS = /^(CGPA|GPA)?\s*[\d.]+\s*(\/\s*[\d.]+|%)$/i
const COLLEGE = /(college|institute|university|school|academy|\[)/i

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s)
const tidy = (s: string) => s.replace(/\s+/g, ' ').trim()

export interface ParsedEducation {
  education: EducationEntry[]
  /** Certificates named on the education line */
  certifications: string[]
  /** Club roles named on the education line */
  leadership: LeadershipEntry[]
}

/**
 * Reads the one-line education string of a sample, e.g.
 * "B.Tech, Computer Science, Eastbrook Institute of Technology (fictional), 2028 · CGPA 8.1 / 10"
 * or "MBA, 2019 · B.Com, 2017".
 */
export function parseEducation(text: string): ParsedEducation {
  const out: ParsedEducation = { education: [], certifications: [], leadership: [] }
  tidy(text)
    .split(/\s+·\s+/)
    .filter(Boolean)
    .forEach((segment) => {
      const last = out.education[out.education.length - 1]
      if (MARKS.test(segment)) {
        if (last && !last.gpa) last.gpa = segment
        return
      }
      if (!DEGREE.test(segment)) {
        if (/certif/i.test(segment)) {
          out.certifications.push(segment)
          return
        }
        const [title, ...rest] = segment.split(/,\s*/)
        out.leadership.push({
          id: `lead-edu-${out.leadership.length + 1}`,
          title: tidy(title),
          organization: cap(tidy(rest.join(', '))),
          location: '',
          startMonth: '',
          startYear: '',
          endMonth: '',
          endYear: '',
          isCurrent: false,
          bullets: [''],
        })
        return
      }
      const tokens = segment.split(/,\s+/).map(tidy)
      const entry: EducationEntry = {
        id: `edu-${out.education.length + 1}`,
        degree: tokens[0],
        major: '',
        university: '',
        location: '',
        graduationMonth: '',
        graduationYear: '',
        gpa: '',
      }
      tokens.slice(1).forEach((token) => {
        // "[Institute] (2025–27)" or "[University] (2023)": a name with the years in brackets
        const withYears = token.match(/^(.*?)\s*\((\d{4})(?:[–-](\d{2,4}))?\)$/)
        if (/^\d{4}$/.test(token)) entry.graduationYear = token
        else if (withYears) {
          entry.university = withYears[1]
          const end = withYears[3]
          entry.graduationYear = end
            ? end.length === 2
              ? withYears[2].slice(0, 2) + end
              : end
            : withYears[2]
        } else if (MARKS.test(token)) entry.gpa = token
        else if (/^top\s+\d/i.test(token) && entry.gpa) entry.gpa = `${entry.gpa}, ${token}`
        else if (COLLEGE.test(token) && !entry.university) entry.university = token
        else if (!entry.major) entry.major = token
      })
      out.education.push(entry)
    })
  return out
}

const NOT_COLLEGE = /^class\b/i
const degreeKey = (s: string) =>
  s
    .split(/[,(]/)[0]
    .replace(/[^a-z]/gi, '')
    .toLowerCase()

/** Adds what the table CV knows (college, marks, a second degree) to the parsed education line. */
function mergeCampusEducation(parsed: EducationEntry[], rows: string[][] = []): EducationEntry[] {
  const education = parsed.map((e) => ({ ...e }))
  const order: EducationEntry[] = []
  rows
    .filter((row) => row[0] && !NOT_COLLEGE.test(row[0]))
    .forEach((row) => {
      const [level, college = '', marks = ''] = row
      const match = education.find(
        (e) => !order.includes(e) && degreeKey(e.degree) === degreeKey(level)
      )
      if (match) {
        if (!match.university && college) match.university = college
        if (!match.gpa && marks) match.gpa = marks
        order.push(match)
        return
      }
      const [degree, ...major] = level.split(/,\s*/)
      order.push({
        id: '',
        degree: tidy(degree),
        major: tidy(major.join(', ')),
        university: college,
        location: '',
        graduationMonth: '',
        graduationYear: '',
        gpa: marks,
      })
    })
  // The table CV lists the latest degree first; keep its order, then anything it does not list
  return [...order, ...education.filter((e) => !order.includes(e))].map((e, i) => ({
    ...e,
    id: `edu-${i + 1}`,
  }))
}

/** "Lumen Ledger (fictional), Series B fintech SaaS, 180 people" → company + the rest */
function splitOrg(org: string): { company: string; location: string } {
  const [company, ...rest] = org.split(/,\s+/)
  const tail = tidy(rest.join(', '))
  // A short tail without digits is a city ("Pune"); anything longer describes the company
  const isCity = tail !== '' && !/\d/.test(tail) && tail.split(' ').length <= 2
  return isCity ? { company: tidy(company), location: tail } : { company: tidy(org), location: '' }
}

/** The builder shows at most 10 skills lines per group: pack a longer list into a few comma lines. */
const MAX_SKILL_LINES = 6
function skillLines(items: string[]): string[] {
  const kept = items.map(tidy).filter(Boolean)
  if (kept.length <= MAX_SKILL_LINES) return kept
  const per = Math.max(4, Math.ceil(kept.length / MAX_SKILL_LINES))
  const out: string[] = []
  for (let i = 0; i < kept.length; i += per) out.push(kept.slice(i, i + per).join(', '))
  return out
}

const bullets = (lines: string[]) => {
  const kept = lines.map(tidy).filter(Boolean)
  return kept.length ? kept : ['']
}

function experienceEntry(
  id: string,
  role: string,
  org: string,
  dates: string,
  lines: string[]
): ExperienceEntry {
  return {
    id,
    jobTitle: tidy(role),
    ...splitOrg(org),
    ...parseDateRange(dates),
    bullets: bullets(lines),
  }
}

/**
 * A "position of responsibility" row, e.g.
 * ["Product Club", "President, MBA Product Club: ran 6 workshops…", "2020–21"] or
 * ["Fest", "Logistics head, college cultural fest with 8,000 visitors", "2019–20"].
 */
function leadershipEntry(id: string, row: string[]): LeadershipEntry {
  const [label = '', text = '', year = ''] = row
  const colon = text.indexOf(': ')
  const head = colon > 0 ? text.slice(0, colon) : text
  const comma = head.indexOf(', ')
  const role = comma > 0 ? head.slice(0, comma) : ''
  const shortRole = role !== '' && role.split(' ').length <= 4
  let title = label
  let organization = label
  if (colon > 0 && shortRole) {
    // "President, MBA Product Club: ran…" → role + club
    title = role
    organization = cap(head.slice(comma + 2))
  } else if (colon > 0) {
    title = head
  } else if (shortRole) {
    // "Logistics head, college cultural fest with 8,000 visitors": the line stays whole
    title = role
  }
  return {
    id,
    title: tidy(title),
    organization: tidy(organization),
    location: '',
    ...parseDateRange(year),
    bullets: bullets([colon > 0 ? cap(text.slice(colon + 2)) : text]),
  }
}

const words = (s: string) =>
  new Set(
    s
      .toLowerCase()
      .replace(/[’']s\b/g, '')
      .split(/[^a-z0-9]+/)
      .map((w) => w.replace(/s$/, ''))
      .filter((w) => w.length >= 5)
  )

/** Two lines describe the same project when they share three or more longer words. */
function sameProject(a: string, b: string): boolean {
  const wa = words(a)
  let shared = 0
  words(b).forEach((w) => {
    if (wa.has(w)) shared += 1
  })
  return shared >= 3
}

const PROJECT_LABELS: Record<string, string> = { 'Case comp.': 'Case competition' }

/**
 * A sample CV (deep CV pages and role kits) → builder data.
 * `campus` is that role's row set from campusResumes.json, when the page shows the table CV.
 */
export function sampleToResumeData(sample: CvSample, campus?: CampusExtras): ResumeData {
  const parsed = parseEducation(sample.education)
  let education = mergeCampusEducation(parsed.education, campus?.education)
  if (education.length === 0) education = [placeholderEducation()]
  education = education.map((e) => ({ ...e, university: e.university || PLACEHOLDER_COLLEGE }))

  const experience = sample.experience.map((e, i) =>
    experienceEntry(`exp-${i + 1}`, e.role, e.org, e.dates, e.bullets)
  )
  if (campus?.internship) {
    const [org, role, dates, [, line]] = campus.internship
    experience.push(experienceEntry(`exp-${experience.length + 1}`, role, org, dates, [line]))
  }

  const projects: ProjectEntry[] = (sample.projects ?? []).map((p, i) => ({
    id: `proj-${i + 1}`,
    projectName: tidy(p.name),
    bullets: bullets([p.line]),
    link: '',
  }))
  const certifications: string[] = []
  ;(campus?.cocurricular ?? []).forEach(([label = '', text = '']) => {
    if (/certif|course|exam/i.test(label)) certifications.push(tidy(text))
    else if (!projects.some((p) => sameProject(`${p.projectName} ${p.bullets.join(' ')}`, text)))
      projects.push({
        id: `proj-${projects.length + 1}`,
        projectName: PROJECT_LABELS[tidy(label)] ?? tidy(label),
        bullets: bullets([text]),
        link: '',
      })
  })
  parsed.certifications.forEach((c) => {
    if (!certifications.some((x) => x.toLowerCase().includes(c.toLowerCase())))
      certifications.unshift(c)
  })

  const leadership = [
    ...(campus?.por ?? []).map((row, i) => leadershipEntry(`lead-${i + 1}`, row)),
    // The table CV already carries the club roles; use the education line only without it
    ...(campus?.por?.length ? [] : parsed.leadership),
  ]

  return markSampleLines({
    contact: { ...PLACEHOLDER_CONTACT },
    education,
    experience,
    leadership,
    projects,
    certifications: { bullets: certifications },
    skills: {
      technical: skillLines(sample.skills),
      languages: [],
      interests: skillLines((campus?.extracurricular ?? []).map(([, text = '']) => text)),
    },
  })
}

function placeholderEducation(): EducationEntry {
  return {
    id: 'edu-1',
    degree: PLACEHOLDER_DEGREE,
    major: '',
    university: PLACEHOLDER_COLLEGE,
    location: '',
    graduationMonth: '',
    graduationYear: '',
    gpa: '',
  }
}

/**
 * A /cv-templates role without a full sample: its sample bullets become one experience entry
 * (action line + result line per bullet) and its skills groups become the skills list.
 */
export function cvRoleToResumeData(
  role: Pick<CVRoleData, 'roleName' | 'sampleBullets' | 'skillsMatrix'>
): ResumeData {
  // One line per skills group ("Python, SQL, Excel"), each skill once. More than six groups: the
  // whole list is packed into six lines instead.
  const seen = new Set<string>()
  const groups = role.skillsMatrix
    .map((g) =>
      g.skills.map(tidy).filter((s) => {
        const k = s.toLowerCase()
        if (!s || seen.has(k)) return false
        seen.add(k)
        return true
      })
    )
    .filter((g) => g.length > 0)
  const technical =
    groups.length <= MAX_SKILL_LINES ? groups.map((g) => g.join(', ')) : skillLines(groups.flat())
  return markSampleLines({
    contact: { ...PLACEHOLDER_CONTACT },
    education: [placeholderEducation()],
    experience: [
      {
        id: 'exp-1',
        jobTitle: role.roleName.replace(/\s*\(.*\)$/, ''),
        company: PLACEHOLDER_COMPANY,
        location: '',
        startMonth: '',
        startYear: '',
        endMonth: '',
        endYear: '',
        isCurrent: false,
        bullets: bullets(role.sampleBullets.map((b) => `${tidy(b.bullet)} ${tidy(b.metric)}`)),
      },
    ],
    leadership: [],
    projects: [],
    certifications: { bullets: [] },
    skills: { technical, languages: [], interests: [] },
  })
}
