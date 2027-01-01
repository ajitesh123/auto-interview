import type { ResumeData } from '@/lib/resumeStore'
import type { Extracted } from './extract'
import { bodyLines, contentChecks, scoreOf } from './score'

/**
 * Score a resume typed into our builder, before download, with the ATS checker's own writing rules.
 * The Word file the builder makes is one column of real text, so only the writing is scored here.
 * Rules only; nothing leaves the browser.
 */
export function builtResumeText(d: ResumeData): string {
  const L: string[] = []
  const c = d.contact
  L.push(
    c.name,
    [c.email, c.phone, c.location].filter(Boolean).join(' | '),
    c.linkedin,
    c.portfolio
  )
  const span = (e: {
    startMonth: string
    startYear: string
    endMonth: string
    endYear: string
    isCurrent: boolean
  }) => `${e.startMonth} ${e.startYear} - ${e.isCurrent ? 'Present' : `${e.endMonth} ${e.endYear}`}`
  L.push('Education')
  for (const e of d.education ?? [])
    L.push(
      [
        e.degree,
        e.major,
        e.university,
        e.location,
        `${e.graduationMonth} ${e.graduationYear}`,
        e.gpa,
      ]
        .filter(Boolean)
        .join(', ')
    )
  L.push('Experience')
  for (const e of d.experience ?? []) {
    L.push(`${e.jobTitle}, ${e.company} ${span(e)}`)
    L.push(...(e.bullets ?? []))
  }
  L.push('Projects')
  for (const p of d.projects ?? []) {
    L.push(p.projectName, p.link)
    L.push(...(p.bullets ?? []))
  }
  L.push('Leadership')
  for (const e of d.leadership ?? []) {
    L.push(`${e.title}, ${e.organization} ${span(e)}`)
    L.push(...(e.bullets ?? []))
  }
  L.push('Certifications', ...(d.certifications?.bullets ?? []))
  L.push(
    'Skills',
    (d.skills?.technical ?? []).join(', '),
    (d.skills?.languages ?? []).join(', '),
    (d.skills?.interests ?? []).join(', ')
  )
  return L.map((x) => (x ?? '').replace(/\*\*/g, '').trim())
    .filter(Boolean)
    .join('\n')
}

export function scoreBuiltResume(d: ResumeData) {
  // A score is a nice-to-have on the download step: it must never stop someone getting their file.
  try {
    return scoreBuilt(d)
  } catch {
    return null
  }
}

function scoreBuilt(d: ResumeData) {
  const text = builtResumeText(d)
  const ex = {
    kind: 'docx',
    fileName: 'resume.docx',
    bytes: 0,
    streamText: text,
    rowText: text,
    lines: [],
    pages: 1,
    password: false,
    headerFooter: { text: '' },
  } as unknown as Extracted
  const content = contentChecks(ex)
  if (!content.length) return null
  const s = scoreOf([], content)
  const impact = s.pillars.find((p) => p.id === 'impact')?.score ?? null
  if (impact === null || Number.isNaN(impact)) return null
  // Two good bullets are not a strong resume: with under 5 lines to judge the score stops at 60.
  const judgedLines = bodyLines(ex).length
  const thin = judgedLines < 5
  // The builder has date fields only for jobs and positions. With none of those, "add dates" is
  // advice the person cannot act on here.
  const noDatedSections = !(d.experience ?? []).length && !(d.leadership ?? []).length
  return {
    score: thin ? Math.min(60, impact) : impact,
    /** the writing score before the cap for short resumes */
    raw: impact,
    /** true when fewer than 5 full lines could be judged (the score is capped at 60) */
    thin,
    judgedLines,
    fixes: content
      .filter((c) => c.status !== 'pass' && c.status !== 'na')
      .filter((c) => !(noDatedSections && c.id === 'dates'))
      .sort((a, b) => (a.credit ?? 0) - (b.credit ?? 0))
      .slice(0, 3)
      .map((c) => ({ label: c.label, detail: c.detail, fix: c.fix })),
    good: content.filter((c) => c.status === 'pass').length,
    total: content.filter((c) => c.status !== 'na').length,
    /** false when the resume is too thin or too long: the page must not call it ready to send */
    lengthOk: content.find((c) => c.id === 'length')?.status === 'pass',
  }
}
