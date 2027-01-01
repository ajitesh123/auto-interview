import { MetadataRoute } from 'next'
import { NOINDEX_POSTS, NOINDEX_CALLING_COUNTRIES } from '@/data/noindex'
import { SALES_MARKETS } from '@/data/markets/salesTraining'
import { MARKETS as CALLING_MARKETS, CHECKED as CALLING_CHECKED } from '@/data/markets/aiCalling'
import fs from 'fs'
import path from 'path'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { getAllDomains } from '@/lib/domainUtils'
import { mbaSpecializations } from '@/data/mbaResources'
import { CV_DEEP } from '@/data/cvDeep'
import { CV_ROLES } from '@/data/cvRolesData'
import { BEHAVIORAL_QUESTIONS, ROLE_INTERVIEW_QUESTIONS } from '@/data/interviewQuestionsData'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { ROLE_KITS, KIT_PATHS } from '@/data/roleKits'
import { ROLE_SALARY_LIST } from '@/data/roleSalary'
import { ROLE_CONCEPTS } from '@/data/roleConcepts'
import { ROLE_INTERVIEW_TIPS } from '@/data/roleInterviewTips'
import { ROLE_CASES } from '@/data/roleCases'
import { ROLE_COVER_LETTERS } from '@/data/roleCoverLetters'
import { LESSONS } from '@/data/learnAi'
import { PG_LESSONS } from '@/data/pgCourse'
import { BATCH_BASE, BATCH_WEEKS } from '@/data/pgCourse/batch'

/** Blog paths that next.config.js redirects elsewhere: they must not be listed (they would 301). */
function redirectedBlogPaths(): Set<string> {
  try {
    const cfg = fs.readFileSync(path.join(process.cwd(), 'next.config.js'), 'utf8')
    return new Set(
      Array.from(cfg.matchAll(/source:\s*'(\/blog\/[^']+)'/g)).map((m) =>
        m[1].replace(/\/$/, '').slice(1)
      )
    )
  } catch {
    return new Set()
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl
  const today = new Date().toISOString().split('T')[0]
  // Listing pages change when a post is published; other routes omit lastmod rather than
  // claim 'changed today' on every build (Google ignores lastmod that isn't accurate).
  const latestPost =
    allBlogs
      .filter((p) => !p.draft)
      .map((p) => new Date(p.lastmod || p.date).toISOString().split('T')[0])
      .sort()
      .pop() || today

  // ===== Blog posts =====
  const redirected = redirectedBlogPaths()
  const blogRoutes = allBlogs
    .filter((post) => !post.draft && !redirected.has(post.path))
    // noindexed posts stay live but are not offered to search engines (data/noindex.ts)
    .filter((post) => !NOINDEX_POSTS.has(post.slug))
    .map((post) => ({
      url: `${siteUrl}/${post.path}`,
      lastModified: post.lastmod || post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))

  // ===== Domain routes =====
  const domains = getAllDomains()

  const domainRoutes = domains.map((d) => ({
    url: `${siteUrl}/${d.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const subDomainRoutes = domains.flatMap((d) =>
    d.subDomains.map((sd) => ({
      url: `${siteUrl}/${d.slug}/${sd.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    }))
  )

  const resourceRoutes = domains.flatMap((d) =>
    d.subDomains.flatMap((sd) =>
      sd.resources.map((r) => ({
        url: `${siteUrl}/${d.slug}/${sd.slug}/${r.slug}`,
        lastModified: r.updatedAt || today,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      }))
    )
  )

  // ===== Resource Hub & MBA Specialization Routes =====
  const resourceHubRoutes = [
    {
      url: `${siteUrl}/resources`,
      changeFrequency: 'weekly' as const,
      priority: 0.95,
    },
    {
      url: `${siteUrl}/resources/mba`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...mbaSpecializations.map((spec) => ({
      url: `${siteUrl}/resources/mba/${spec.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ]

  // ===== Static Core Pages =====
  const getRoutePriority = (route: string) => {
    if (route === '') return 1.0
    if (
      [
        'interview-questions',
        'cv-templates',
        'resources',
        'free-mock-interview',
        'free-resume-builder',
        'find-jobs',
        'cover-letter',
        'free-resources',
        'ai-calling-roi-calculator',
        'cold-call-practice',
        'ai-sales-training',
        'voice-ai-calling',
        'salary-calculator',
        'resume-job-matcher',
        'resume-keyword-checker',
        'job-offer-comparison',
        'star-method',
        'referral-message',
        'resignation-letter',
        'letter-of-recommendation',
        'salary-negotiation',
        'interview-prep-plan',
        'tell-me-about-yourself',
        'why-should-we-hire-you',
        'linkedin-headline-checker',
        'ats-resume-checker',
      ].includes(route)
    )
      return 0.95
    if (route === 'communities') return 0.85
    if (route === 'blog') return 0.9
    if (route === 'about') return 0.85
    if (['privacy-policy', 'terms-conditions'].includes(route)) return 0.6
    return 0.7
  }

  const getChangeFrequency = (route: string) => {
    if (route === '') return 'daily' as const
    if (
      [
        'interview-questions',
        'cv-templates',
        'resources',
        'free-mock-interview',
        'free-resume-builder',
        'find-jobs',
        'cover-letter',
        'free-resources',
        'ai-calling-roi-calculator',
        'cold-call-practice',
        'ai-sales-training',
        'resume-job-matcher',
        'resume-keyword-checker',
        'job-offer-comparison',
        'star-method',
        'referral-message',
        'resignation-letter',
        'letter-of-recommendation',
        'salary-negotiation',
        'interview-prep-plan',
        'tell-me-about-yourself',
        'why-should-we-hire-you',
        'linkedin-headline-checker',
        'ats-resume-checker',
      ].includes(route)
    )
      return 'weekly' as const
    if (route === 'blog') return 'daily' as const
    return 'monthly' as const
  }

  const routes = [
    '',
    'interview-questions',
    'cv-templates',
    'resources',
    'free-mock-interview',
    'communities',
    'blog',
    'about',
    'free-resume-builder',
    'ai-calling-roi-calculator',
    'voice-ai-calling',
    'ai-calling',
    'salary-calculator',
    'cold-call-practice',
    'ai-sales-training',
    'resume-job-matcher',
    'resume-keyword-checker',
    'job-offer-comparison',
    'star-method',
    'referral-message',
    'resignation-letter',
    'salary-negotiation',
    'interview-prep-plan',
    'tell-me-about-yourself',
    'why-should-we-hire-you',
    'notice-period-calculator',
    'gratuity-calculator',
    'guesstimate-practice',
    'whats-new',
    'linkedin-headline-checker',
    'ats-resume-checker',
    'find-jobs',
    'cover-letter',
    'free-resources',
    'privacy-policy',
    'terms-conditions',
    'refund-policy',
    'shipping-policy',
    'contact-policy',
  ].map((route) => ({
    url: `${siteUrl}/${route}`,
    changeFrequency: getChangeFrequency(route),
    priority: getRoutePriority(route),
  }))

  // ===== Role hubs (top-level pages such as /aipm) =====
  const roleHubRoutes = ROLE_HUB_LIST.map((hub) => ({
    url: `${siteUrl}/${hub.slug}`,
    lastModified: hub.lastUpdated,
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  }))

  // Resume (CV) and letter-of-recommendation pages under each hub
  const roleKitRoutes = Object.keys(ROLE_KITS).flatMap((slug) => {
    const hub = ROLE_HUB_LIST.find((h) => h.slug === slug)
    return [KIT_PATHS.resume(slug), KIT_PATHS.lor(slug)].map((path) => ({
      url: `${siteUrl}${path}`,
      // The resume page keeps its own date; the recommendation letter follows the hub.
      lastModified:
        (path === KIT_PATHS.resume(slug) ? ROLE_KITS[slug].resume.updated : undefined) ??
        hub?.lastUpdated ??
        today,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    }))
  })

  // Salary pages (posted pay) under each hub
  const roleSalaryRoutes = ROLE_SALARY_LIST.map((r) => ({
    url: `${siteUrl}/${r.slug}/salary`,
    lastModified: r.checked,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // Concepts-to-know pages under each hub
  // Cover letter kits under each hub
  const roleCoverLetterRoutes = Object.values(ROLE_COVER_LETTERS).map((c) => ({
    url: `${siteUrl}/${c.slug}/cover-letter`,
    lastModified: c.updated ?? c.checked,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // Interview tips (round by round) under each hub
  const roleTipsRoutes = Object.values(ROLE_INTERVIEW_TIPS).map((t) => ({
    url: `${siteUrl}/${t.slug}/interview-tips`,
    lastModified: t.checked,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const callingMarketRoutes = (NOINDEX_CALLING_COUNTRIES ? [] : CALLING_MARKETS).map((m) => ({
    url: `${siteUrl}/ai-calling/${m.slug}`,
    lastModified: CALLING_CHECKED,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const salesMarketRoutes = SALES_MARKETS.map((m) => ({
    url: `${siteUrl}/ai-sales-training/${m.slug}`,
    lastModified: CALLING_CHECKED,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const roleCaseRoutes = Object.values(ROLE_CASES).map((c) => ({
    url: `${siteUrl}/${c.slug}/case-studies`,
    lastModified: c.lastUpdated,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const roleConceptRoutes = Object.values(ROLE_CONCEPTS).map((c) => ({
    url: `${siteUrl}/${c.slug}/concepts`,
    lastModified: c.lastUpdated,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // Learn AI: the hub and every lesson
  const learnAiRoutes = [
    {
      url: `${siteUrl}/learn-ai`,
      changeFrequency: 'weekly' as const,
      priority: 0.95,
    },
    ...LESSONS.map((l) => ({
      url: `${siteUrl}/learn-ai/${l.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
  ]

  // Paul Graham course: the hub and every lesson
  const pgCourseRoutes = [
    {
      url: `${siteUrl}/paul-graham`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    ...PG_LESSONS.map((l) => ({
      url: `${siteUrl}/paul-graham/${l.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    // The YC batch, week by week (self-run 12-week program)
    {
      url: `${siteUrl}${BATCH_BASE}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    ...BATCH_WEEKS.map((w) => ({
      url: `${siteUrl}${BATCH_BASE}/${w.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]

  const cvRoleRoutes = Object.keys(CV_ROLES).map((role) => {
    const changed = CV_DEEP[role]?.lastmod ?? CV_ROLES[role].lastmod
    return {
      url: `${siteUrl}/cv-templates/${role}`,
      ...(changed ? { lastModified: new Date(changed) } : {}),
      changeFrequency: 'weekly' as const,
      priority: 0.95,
    }
  })

  const interviewBehavioralRoutes = Object.keys(BEHAVIORAL_QUESTIONS).map((question) => ({
    url: `${siteUrl}/interview-questions/behavioral/${question}`,
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  }))

  const interviewRoleRoutes = Object.keys(ROLE_INTERVIEW_QUESTIONS).map((role) => ({
    url: `${siteUrl}/interview-questions/${role}`,
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  }))

  return [
    ...routes,
    ...roleHubRoutes,
    ...roleKitRoutes,
    ...roleSalaryRoutes,
    ...roleConceptRoutes,
    ...roleCaseRoutes,
    ...callingMarketRoutes,
    ...salesMarketRoutes,
    ...roleTipsRoutes,
    ...roleCoverLetterRoutes,
    ...learnAiRoutes,
    ...pgCourseRoutes,
    ...interviewBehavioralRoutes,
    ...interviewRoleRoutes,
    ...cvRoleRoutes,
    ...resourceHubRoutes,
    ...domainRoutes,
    ...subDomainRoutes,
    ...resourceRoutes,
    ...blogRoutes,
    // blog/page/N and tag pages left out (Dec 2026): Google crawled them and chose not to index.
  ]
}
