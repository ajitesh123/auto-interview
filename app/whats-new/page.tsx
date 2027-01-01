import type { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import {
  FOR_LABEL,
  KIND_LABEL,
  LATEST_UPDATE,
  SITE_UPDATES,
  formatUpdateDate,
  updatesByDay,
  type UpdateFor,
} from '@/data/whatsNew'

const PAGE_URL = 'https://www.autointerviewai.com/whats-new'
const TITLE = "What's New: Free Tools, Lessons and Guides Added"
const DESC =
  'Every free tool, Learn AI lesson and rewritten guide added to Auto Interview AI since 14 Nov 2026, by date: what it does and a link to use it.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ['/static/images/og-interview-ready.png'],
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: 'Auto Interview AI',
    type: 'website',
  },
  twitter: { card: 'summary', title: TITLE, description: DESC },
}

const container = 'mx-auto w-full max-w-[1200px] px-5 md:px-8'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em] text-signal'

/* Every count on this page is computed from data/whatsNew.ts. */
const DAYS = updatesByDay()
const FIRST = SITE_UPDATES.reduce((m, u) => (u.date < m ? u.date : m), LATEST_UPDATE)
const COUNT = (k: string) => SITE_UPDATES.filter((u) => u.kind === k).length
const STATS = [
  { n: COUNT('tool'), label: 'Free tools', note: 'Work in the browser, no sign-in' },
  { n: COUNT('lesson'), label: 'Learn AI lessons', note: 'Each with something to try' },
  { n: COUNT('guide'), label: 'Guides rewritten', note: 'Prices and rules re-checked' },
  { n: COUNT('rebuilt'), label: 'Pages rebuilt', note: 'Same address, more useful' },
]
const FILTERS: { id: string; label: string; for?: UpdateFor }[] = [
  { id: 'wn-all', label: 'Everything' },
  { id: 'wn-jobs', label: FOR_LABEL.jobs, for: 'jobs' },
  { id: 'wn-learn', label: FOR_LABEL.learn, for: 'learn' },
  { id: 'wn-sales', label: FOR_LABEL.sales, for: 'sales' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: "What's new on Auto Interview AI",
      url: PAGE_URL,
      description: DESC,
      dateModified: LATEST_UPDATE,
      isPartOf: {
        '@type': 'WebSite',
        name: 'Auto Interview AI',
        url: 'https://www.autointerviewai.com',
      },
    },
    {
      '@type': 'ItemList',
      name: 'Recent additions',
      itemListElement: SITE_UPDATES.slice(0, 20).map((u, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: u.title,
        url: `https://www.autointerviewai.com${u.href}`,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autointerviewai.com' },
        { '@type': 'ListItem', position: 2, name: "What's new", item: PAGE_URL },
      ],
    },
  ],
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 text-fg-3 transition-[transform,color] duration-base group-hover:translate-x-0.5 group-hover:text-signal"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function WhatsNewPage() {
  return (
    <DomainLayout currentPath="/whats-new">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ===== HERO ===== */}
      <section className="bg-bg">
        <div className={`${container} pb-2 pt-10 md:pt-16`}>
          <p className={kicker}>
            Changelog · {SITE_UPDATES.length} updates since {formatUpdateDate(FIRST)} · Updated{' '}
            {formatUpdateDate(LATEST_UPDATE)}
          </p>
          <h1 className="mt-4 max-w-[22ch] text-h1 font-bold tracking-[-0.02em] text-fg md:max-w-none md:text-display">
            What&rsquo;s new on Auto Interview AI
          </h1>
          <p className="mt-5 max-w-[56ch] text-body-lg text-fg-2">
            Every free tool, lesson and guide added since {formatUpdateDate(FIRST)}, newest first,
            with one line on what you can now do. Everything here is free to use without signing in.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`rounded-3xl p-5 ${i === 0 ? 'bg-sun-soft' : 'bg-surface ring-1 ring-border'}`}
              >
                <dt className="text-small text-fg-2">{s.label}</dt>
                <dd className="mt-1 text-h2 font-bold tabular-nums tracking-[-0.02em] text-fg">
                  {s.n}
                </dd>
                <dd className="text-caption text-fg-2">{s.note}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-caption text-fg-3">
            Counted from this log, {formatUpdateDate(FIRST)} to {formatUpdateDate(LATEST_UPDATE)}.
          </p>
        </div>
      </section>

      {/* ===== LOG ===== */}
      <section aria-labelledby="log-title" className="py-10 md:py-14">
        <div className={`${container} wn`}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="log-title" className="text-h2 font-bold tracking-[-0.02em] text-fg">
              By date
            </h2>
            <fieldset className="min-w-0">
              <legend className="sr-only">Show updates for</legend>
              <div className="flex flex-wrap gap-2">
                {FILTERS.map((f, i) => (
                  <span key={f.id}>
                    <input
                      type="radio"
                      name="wn-filter"
                      id={f.id}
                      defaultChecked={f.for === 'jobs'}
                      className="peer sr-only"
                    />
                    <label
                      htmlFor={f.id}
                      className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-surface px-4 text-small font-semibold text-fg-2 ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-sun-soft peer-checked:bg-fg peer-checked:text-white peer-checked:ring-fg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal"
                    >
                      {f.label}
                      {f.for && (
                        <span className="ml-1.5 tabular-nums opacity-70">
                          {SITE_UPDATES.filter((u) => u.for === f.for).length}
                        </span>
                      )}
                    </label>
                  </span>
                ))}
              </div>
            </fieldset>
          </div>

          <ol className="mt-8 space-y-8">
            {DAYS.map(([date, items]) => (
              <li key={date} className="wn-day grid gap-3 md:grid-cols-[9rem_1fr] md:gap-8">
                <h3 className="pt-1 text-caption font-semibold uppercase tracking-[0.08em] text-fg-2 md:sticky md:top-24 md:self-start">
                  <time dateTime={date}>{formatUpdateDate(date)}</time>
                </h3>
                <ul className="divide-y divide-border overflow-hidden rounded-3xl bg-surface ring-1 ring-border">
                  {items.map((u) => (
                    <li key={u.href + u.title} data-for={u.for} className="wn-item">
                      <Link
                        href={u.href}
                        className="group flex items-start gap-4 px-5 py-4 transition-colors duration-fast hover:bg-sun-soft focus-visible:bg-sun-soft focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal sm:px-6"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex h-6 items-center rounded-full px-2.5 text-caption font-medium ${
                                u.kind === 'tool' || u.kind === 'lesson' || u.kind === 'role'
                                  ? 'bg-leaf-soft text-leaf-ink'
                                  : 'bg-bg text-fg-2 ring-1 ring-border'
                              }`}
                            >
                              {KIND_LABEL[u.kind]}
                            </span>
                            <span className="text-caption text-fg-2">{FOR_LABEL[u.for]}</span>
                          </span>
                          <span className="mt-1.5 block text-h4 font-bold text-fg group-hover:underline">
                            {u.title}
                          </span>
                          <span className="mt-1 block max-w-[68ch] text-small text-fg-2">
                            {u.body}
                          </span>
                        </span>
                        <span className="pt-8">
                          <Arrow />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[68ch] text-small text-fg-2">
            Older pages are not listed here. Browse every guide on the{' '}
            <Link
              href="/blog"
              className="font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
            >
              blog
            </Link>
            , every lesson in{' '}
            <Link
              href="/learn-ai"
              className="font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
            >
              Learn AI
            </Link>{' '}
            and every tool on the{' '}
            <Link
              href="/#tools-title"
              className="font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
            >
              homepage
            </Link>
            .
          </p>
        </div>
      </section>

      <MockInterviewCTA
        title="Used the tools? Now say it out loud."
        body="Pick a role and a voice interviewer asks you real questions and follows up on what you say. Free to start."
      />
    </DomainLayout>
  )
}
