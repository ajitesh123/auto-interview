/** Job match for the ATS checker: wraps the keyword checker's rule-based analysis. No AI. */
import { analyse } from '@/data/keywordChecker/analyze'
import type { Fix, Match } from './score'
import { roleMatch } from './roles'

export function matchOf(jobPost: string, resumeText: string): Match | null {
  if (jobPost.trim().split(/\s+/).length < 30) return null
  const a = analyse(jobPost, resumeText)
  return {
    coverage: a.coverage,
    matched: a.matched.map((k) => k.name),
    // must-haves first (analyse() already sorts by priority), then repeated terms from the post that
    // are not in our skills dictionary and not in the resume
    missing: [
      ...a.missing.map((k) => k.name),
      ...a.otherTerms
        .filter((t) => !t.inResume && t.count >= 2)
        .slice(0, 6)
        .map((t) => t.term),
    ],
    title: a.title.found,
    titleFound: a.title.inResume,
    keywords: a.keywords.length,
  }
}

/**
 * No job post: match against our list of common terms for the chosen role. Nobody lists every term,
 * so 70% of the list already counts as full coverage.
 */
export function matchRole(roleId: string, resumeText: string): Match | null {
  const m = roleMatch(roleId, resumeText)
  if (!m) return null
  return {
    coverage: Math.min(100, Math.round((m.share / 0.7) * 100)),
    matched: m.matched,
    missing: m.missing,
    title: m.role.label,
    titleFound: m.titleFound,
    keywords: m.role.terms.length,
    source: 'role',
    // under a quarter of the list and no title: very likely the wrong role was picked
    warning:
      m.share < 0.25 && !m.titleFound
        ? `Your resume shares few words with ${m.role.label}. Check you picked the right role, or add the skills you really have.`
        : undefined,
  }
}

/**
 * Plain-text helpers for the score report (kept here, away from React, so scripts/test-ats-score.ts
 * can check them).
 */

/** One line for the Parsing tile, counted from the file checks that ran: "13 of 13 file checks passed". */
export function fileCheckLine(checks: { status: string }[]): string {
  const ran = checks.filter((c) => c.status !== 'na')
  if (!ran.length) return ''
  const passed = ran.filter((c) => c.status === 'pass').length
  const left = ran.length - passed
  return left === 0
    ? `${passed} of ${ran.length} file checks passed`
    : `${passed} of ${ran.length} file checks passed: ${left} to fix`
}

/** Every fix as a checklist to paste into Word, Docs or a note. Largest gain first, as on the page. */
export function fixesChecklist(
  fixes: Pick<Fix, 'label' | 'fix' | 'gain'>[],
  total?: number
): string {
  if (!fixes.length) return ''
  const head =
    typeof total === 'number'
      ? `My resume fixes (score now: ${total} out of 100)`
      : 'My resume fixes'
  const items = fixes.map((f, i) => {
    const gain = f.gain > 0 ? ` (up to +${f.gain} points)` : ''
    const what = f.fix.replace(/\s+/g, ' ').trim()
    return `[ ] ${i + 1}. ${f.label.trim()}${gain}${what ? `\n    ${what}` : ''}`
  })
  return [
    head,
    '',
    ...items,
    '',
    'Checked with the free ATS resume checker at autointerviewai.com/ats-resume-checker',
  ].join('\n')
}
