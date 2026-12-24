/** Job match for the ATS checker: wraps the keyword checker's rule-based analysis. No AI. */
import { analyse } from '@/data/keywordChecker/analyze'
import type { Match } from './score'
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
  }
}
