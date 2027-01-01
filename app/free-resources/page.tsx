import type { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import ResourceFinder from '@/components/freeResources/ResourceFinder'
import JobReadyPath from '@/components/freeResources/JobReadyPath'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { CASE_GAMES } from '@/data/caseGames'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import { CHECKED_ON, FREE_RESOURCE_COUNT, FREE_RESOURCE_SECTIONS } from '@/data/freeResources'

// Nov 2026 rebuild: a hand-checked library of free resources that links to the original publishers.
const SITE = 'https://www.autointerviewai.com'
const PAGE_URL = `${SITE}/free-resources`
const TITLE = 'Free Interview Prep Resources: Casebooks, Resume Templates and Study PDFs'
const DESCRIPTION = `${FREE_RESOURCE_COUNT} free, hand-checked interview prep resources: McKinsey and Bain practice cases, MBA casebooks, Harvard resume templates, coding lists, statistics PDFs and campus placement guides. Linked to the original source.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'free interview prep resources, consulting casebook pdf, case interview practice, resume template free, harvard resume template, blind 75, grind 75, tcs nqt pattern, data analyst interview, free statistics pdf',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ['/static/images/og-interview-ready.png'],
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Auto Interview AI',
    type: 'article',
  },
}

const FAQS = [
  {
    q: 'Are these resources really free?',
    a: 'Yes. Every resource on this page can be read or downloaded without paying. Some publishers sell optional extras, which we do not link to.',
  },
  {
    q: 'Where can I find consulting casebook PDFs?',
    a: 'Start with the firms’ own practice cases: McKinsey publishes five and Bain publishes two. For more volume, the casebook collection linked in the consulting section gathers 26 MBA club casebooks, including Wharton, Booth, Kellogg and INSEAD.',
  },
  {
    q: 'Why do you link out instead of hosting the files?',
    a: 'The files belong to their publishers. Linking to the original keeps you on the latest version and respects their copyright.',
  },
  {
    q: 'How do you choose what goes on this list?',
    a: `We open every link and check that it is free and still online. We prefer material published by the employer, the school or the author. This list was last checked on ${CHECKED_ON}.`,
  },
]

// Things to do on this site, no download needed (all existing pages).
const TOOLS: { href: string; kicker: string; title: string; line: string; tone: string }[] = [
  {
    href: '/ats-resume-checker',
    kicker: 'Check',
    title: 'ATS resume checker',
    line: 'A score out of 100, what to fix first, your strongest and weakest lines. The file stays in your browser.',
    tone: 'bg-sun-soft',
  },
  {
    href: '/free-resume-builder',
    kicker: 'Build',
    title: 'Resume and CV builder',
    line: 'Type once, get a Word file. Each line is coached as you write it.',
    tone: 'bg-surface',
  },
  {
    href: '/cover-letter',
    kicker: 'Write',
    title: 'Cover letter builder',
    line: 'Part by part, with 10 checks, 6 samples and a Word file.',
    tone: 'bg-surface',
  },
  {
    href: '/free-mock-interview',
    kicker: 'Practise',
    title: 'Free mock interview',
    line: 'Answer out loud to an AI interviewer and get feedback.',
    tone: 'bg-leaf-soft',
  },
  {
    href: '/management-consultant#play-a-case',
    kicker: 'Play',
    title: 'Consulting cases',
    line: 'A profitability case and a market sizing case, one decision at a time.',
    tone: 'bg-surface',
  },
  {
    href: '/product-manager#play-a-case',
    kicker: 'Play',
    title: 'Product cases',
    line: 'Find why orders dropped; pick one feature out of three.',
    tone: 'bg-surface',
  },
  {
    href: '/data-analyst#play-a-case',
    kicker: 'Play',
    title: 'Data cases',
    line: 'Read a misleading average; judge an A/B test.',
    tone: 'bg-surface',
  },
  {
    href: '/business-analyst#play-a-case',
    kicker: 'Play',
    title: 'Business analyst cases',
    line: 'Turn a vague request into a requirement; cut a 9-day process.',
    tone: 'bg-surface',
  },
  {
    href: '/interview-questions',
    kicker: 'Practise',
    title: 'Interview questions',
    line: 'Pick a role, answer with a timer, compare with an example answer.',
    tone: 'bg-surface',
  },
  {
    href: '/cv-templates',
    kicker: 'Copy',
    title: 'CV templates by role',
    line: 'Worked examples with a Word file for each role.',
    tone: 'bg-surface',
  },
  {
    href: '/salary-calculator',
    kicker: 'Calculate',
    title: 'Salary calculator',
    line: 'CTC to in-hand, and tools for offers and notice period.',
    tone: 'bg-surface',
  },
  {
    href: '/interview-prep-plan',
    kicker: 'Plan',
    title: 'Interview prep plan',
    line: 'A day-by-day plan for the time you have.',
    tone: 'bg-surface',
  },
]

export default function FreeResources() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Free resources', item: PAGE_URL },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
      dateModified: CHECKED_ON,
      publisher: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
    },
  ]

  return (
    <DomainLayout currentPath="/free-resources">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <div className="min-h-screen bg-bg px-4 pb-8 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-14">
          <header>
            <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
              Free · no sign-up · {TOOLS.length} tools and {FREE_RESOURCE_COUNT} hand-checked links
            </p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              Free interview prep resources
            </h1>
            <p className="mt-3 max-w-2xl text-body-lg text-fg-2">
              Do it here with a free tool, or find the best free material from the people who wrote
              it.
            </p>
          </header>

          <JobReadyPath />

          <section aria-labelledby="tools-t">
            <h2 id="tools-t" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Do it here: free tools
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLS.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className={`group block rounded-3xl p-5 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift ${t.tone}`}
                >
                  <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
                    {t.kicker}
                  </p>
                  <p className="mt-1.5 text-h4 font-bold text-fg group-hover:underline">
                    {t.title}
                  </p>
                  <p className="mt-1 text-small text-fg-2">{t.line}</p>
                </Link>
              ))}
            </div>
          </section>

          <section id="roles" aria-labelledby="roles-t" className="scroll-mt-28">
            <h2 id="roles-t" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Role guides: what the job is, pay, questions and cases
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {ROLE_HUB_LIST.map((h) => (
                <Link
                  key={h.slug}
                  href={`/${h.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-border hover:bg-sun-soft"
                >
                  {h.shortName}
                  {CASE_GAMES[h.slug] && (
                    <span className="rounded-full bg-leaf-soft px-2 py-0.5 text-caption text-leaf">
                      {CASE_GAMES[h.slug].length} cases
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="lib-t">
            <h2 id="lib-t" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              The library: {FREE_RESOURCE_COUNT} free resources from the original publishers
            </h2>
            <p className="mb-5 mt-2 max-w-3xl text-body text-fg-2">
              Practice cases from McKinsey and Bain, MBA casebooks, resume templates, coding lists,
              statistics textbooks and campus placement guides. We link to the source, never re-host
              files, and open every link to check it is free. Last checked {CHECKED_ON}.
            </p>
            <ResourceFinder sections={FREE_RESOURCE_SECTIONS} />
          </section>

          <section className="space-y-4">
            <h2 className="text-h3 font-bold tracking-[-0.01em] text-fg">Questions</h2>
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                <summary className="cursor-pointer text-sm font-medium text-fg">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{f.a}</p>
              </details>
            ))}
          </section>
        </div>
      </div>
      <MockInterviewCTA
        title="Reading is half of it. Say it out loud."
        body="Pick a role, answer real interview questions out loud with an AI interviewer, and see where your answers need work."
      />
    </DomainLayout>
  )
}
