/** Job match for the ATS checker: wraps the keyword checker's rule-based analysis. No AI. */
import { analyse } from '@/data/keywordChecker/analyze'
import type { Match } from './score'

export function matchOf(jobPost: string, resumeText: string): Match | null {
  if (jobPost.trim().split(/\s+/).length < 30) return null
  const a = analyse(jobPost, resumeText)
  return {
    coverage: a.coverage,
    matched: a.matched.map((k) => k.name),
    missing: a.missing.filter((k) => k.priority !== 'nice').map((k) => k.name),
    title: a.title.found,
    titleFound: a.title.inResume,
    keywords: a.keywords.length,
  }
}
