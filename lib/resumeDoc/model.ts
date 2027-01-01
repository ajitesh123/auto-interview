import type { ResumeData } from '@/lib/resumeStore'

/** What our resume tools can hold on top of the builder's own fields. All optional. */
export type FullResume = ResumeData & {
  headline?: string
  awards?: string[]
  activities?: string[]
}

export type DesignId = 'classic' | 'modern' | 'campus' | 'executive' | 'compact' | 'fresh'
export type Design = {
  id: DesignId
  name: string
  note: string
  font: 'sans' | 'serif'
  /** Fonts Word has on most computers. */
  wordFont: string
  accent: string
  align: 'left' | 'center'
  caps: boolean
  rule: 'full' | 'accent' | 'none'
  /** A colour band behind the name and contact lines, and the text colour on it. */
  band?: string
  onBand?: string
  /** Base body size in points, before it is fitted to the page. */
  size: number
  gap: number
}

/** Six looks, one column each: real text in reading order, so hiring software reads them all alike. */
export const DESIGNS: Design[] = [
  { id: 'classic', name: 'Classic', note: 'Serif, centred. Safe anywhere.', font: 'serif', wordFont: 'Cambria', accent: '#141414', align: 'center', caps: true, rule: 'full', size: 10, gap: 1 },
  { id: 'modern', name: 'Modern', note: 'Clean, blue headings. Tech and product.', font: 'sans', wordFont: 'Calibri', accent: '#2F4AE0', align: 'left', caps: false, rule: 'accent', size: 11, gap: 1.05 },
  { id: 'campus', name: 'Campus', note: 'Tight rows for placements.', font: 'sans', wordFont: 'Calibri', accent: '#141414', align: 'left', caps: true, rule: 'full', size: 10.5, gap: 0.8 },
  { id: 'executive', name: 'Executive', note: 'Navy header band. Senior and finance.', font: 'serif', wordFont: 'Cambria', accent: '#1B2A4A',
    band: '#1B2A4A',
    onBand: '#FFFFFF', align: 'left', caps: true, rule: 'accent', size: 10, gap: 1.1 },
  { id: 'compact', name: 'Compact', note: 'Fits the most on one page.', font: 'sans', wordFont: 'Calibri', accent: '#141414', align: 'center', caps: false, rule: 'full', size: 10, gap: 0.65 },
  { id: 'fresh', name: 'Fresh', note: 'Soft green header. Marketing and design.', font: 'sans', wordFont: 'Calibri', accent: '#1E7A42',
    band: '#E3F3E8',
    onBand: '#14532D', align: 'left', caps: false, rule: 'none', size: 11, gap: 1.15 },
] // prettier-ignore

export const designOf = (id: string | undefined): Design =>
  DESIGNS.find((d) => d.id === id) ?? DESIGNS[0]

export type Run = { t: string; b?: boolean }
export type Block =
  | { k: 'name'; t: string }
  | { k: 'headline'; t: string }
  | { k: 'contact'; parts: { t: string; href?: string }[] }
  | { k: 'h'; t: string }
  | { k: 'row'; left: Run[]; right: string }
  | { k: 'bullet'; runs: Run[] }
  | { k: 'text'; runs: Run[] }

/** "**bold**" in a typed line becomes a bold run. */
export function runsOf(s: string): Run[] {
  return s
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((p) =>
      p.startsWith('**') && p.endsWith('**') && p.length > 4
        ? { t: p.slice(2, -2), b: true }
        : { t: p.replace(/\*\*/g, '') }
    )
}

const clean = (v: unknown) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '')
const list = (v: unknown) => (Array.isArray(v) ? v.map(clean).filter(Boolean) : [])
const MON: Record<string, string> = {
  january: 'Jan', february: 'Feb', march: 'Mar', april: 'Apr', may: 'May', june: 'Jun',
  july: 'Jul', august: 'Aug', september: 'Sep', october: 'Oct', november: 'Nov', december: 'Dec',
} // prettier-ignore
const my = (m: unknown, y: unknown) => {
  const mm = clean(m)
  return [MON[mm.toLowerCase()] ?? mm.slice(0, 3), clean(y)].filter(Boolean).join(' ')
}
export function spanOf(e: {
  startMonth?: string
  startYear?: string
  endMonth?: string
  endYear?: string
  isCurrent?: boolean
}) {
  const a = my(e.startMonth, e.startYear)
  const b = e.isCurrent ? 'Present' : my(e.endMonth, e.endYear)
  return a && b ? (a === b ? a : `${a} – ${b}`) : a || (b === 'Present' ? '' : b)
}
const web = (u: string) => (/^https?:\/\//i.test(u) ? u : `https://${u}`)
const bare = (u: string) => u.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')
/** Only ordinary web addresses become links. */
const okLink = (u: string) => !/^[a-z][a-z0-9+.-]*:/i.test(u) || /^https?:\/\//i.test(u)

/** One resume as a flat list of blocks, in reading order. Every output is drawn from this list. */
export function blocksOf(d: FullResume, educationFirst: boolean): Block[] {
  const B: Block[] = []
  const c = (d.contact ?? {}) as Partial<ResumeData['contact']>
  B.push({ k: 'name', t: clean(c.name) || 'Your name' })
  if (clean(d.headline)) B.push({ k: 'headline', t: clean(d.headline) })
  const parts: { t: string; href?: string }[] = []
  if (clean(c.phone)) parts.push({ t: clean(c.phone) })
  if (clean(c.email)) parts.push({ t: clean(c.email), href: `mailto:${clean(c.email)}` })
  for (const u of [clean(c.linkedin), clean(c.portfolio)])
    if (u) parts.push(okLink(u) ? { t: bare(u), href: web(u) } : { t: u })
  if (clean(c.location)) parts.push({ t: clean(c.location) })
  if (parts.length) B.push({ k: 'contact', parts })

  const entry = (title: string, bits: string[], right: string, bullets: string[]) => {
    const left: Run[] = []
    if (title) left.push({ t: title, b: true })
    const rest = bits.filter(Boolean).join(', ')
    if (rest) left.push({ t: title ? `, ${rest}` : rest, b: !title })
    if (left.length || right) B.push({ k: 'row', left, right })
    for (const b of bullets) B.push({ k: 'bullet', runs: runsOf(b) })
  }

  const education = () => {
    const rows = (d.education ?? []).filter((e) => clean(e.degree) || clean(e.university))
    if (!rows.length) return
    B.push({ k: 'h', t: 'Education' })
    for (const e of rows) {
      const deg = [clean(e.degree), clean(e.major)].filter(Boolean).join(', ')
      entry(
        deg,
        [clean(e.university), clean(e.location), clean(e.gpa)],
        my(e.graduationMonth, e.graduationYear),
        []
      )
    }
  }
  const experience = () => {
    const rows = (d.experience ?? []).filter((e) => clean(e.jobTitle) || clean(e.company))
    if (!rows.length) return
    B.push({ k: 'h', t: 'Experience' })
    for (const e of rows)
      entry(clean(e.jobTitle), [clean(e.company), clean(e.location)], spanOf(e), list(e.bullets))
  }
  if (educationFirst) {
    education()
    experience()
  } else {
    experience()
    education()
  }
  const projects = (d.projects ?? []).filter((p) => clean(p.projectName))
  if (projects.length) {
    B.push({ k: 'h', t: 'Projects' })
    for (const p of projects)
      entry(clean(p.projectName), [bare(clean(p.link))], '', list(p.bullets))
  }
  const lead = (d.leadership ?? []).filter((e) => clean(e.title) || clean(e.organization))
  if (lead.length) {
    B.push({ k: 'h', t: 'Positions of Responsibility' })
    for (const e of lead)
      entry(clean(e.title), [clean(e.organization), clean(e.location)], spanOf(e), list(e.bullets))
  }
  const tech = list(d.skills?.technical)
  const lang = list(d.skills?.languages)
  const fun = list(d.skills?.interests)
  if (tech.length || lang.length || fun.length) {
    B.push({ k: 'h', t: 'Skills' })
    const row = (label: string, v: string[]) =>
      v.length && B.push({ k: 'text', runs: [{ t: `${label}: `, b: true }, { t: v.join(', ') }] })
    row('Skills', tech)
    row('Languages', lang)
    row('Interests', fun)
  }
  const bullets = (t: string, v: string[]) => {
    if (!v.length) return
    B.push({ k: 'h', t })
    for (const b of v) B.push({ k: 'bullet', runs: runsOf(b) })
  }
  bullets('Certifications', list(d.certifications?.bullets))
  bullets('Achievements', list(d.awards))
  bullets('Activities', list(d.activities))
  return B
}

export const fileNameOf = (d: FullResume, ext: string) => {
  const n =
    clean(d.contact?.name)
      .replace(/[^\p{L}\p{N} _-]/gu, '')
      .replace(/\s+/g, '-') || 'My'
  return `${n}-Resume.${ext}`
}
