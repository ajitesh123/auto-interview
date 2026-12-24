/** Job match for the ATS checker: wraps the keyword checker's rule-based analysis. No AI. */
import { analyse } from '@/data/keywordChecker/analyze'
import type { Match } from './score'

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
