import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import type { RoleHub } from '@/data/roleHubs/types'
import { KIT_PATHS } from '@/data/roleKits'
import type { KitGuide } from '@/data/roleKits/types'
import { ArrowRightIcon } from '@/components/roleHub/icons'
import KitStrip from './KitStrip'
import { linkCard, tint } from '@/components/roleHub/tones'
import MockInterviewButton from '@/components/ai/MockInterviewButton'

// Shared Signal Paper layout for role kit pages (resume / CV and letter of recommendation).

export const SITE = 'https://www.autointerviewai.com'
export const container = 'mx-auto w-full max-w-[1100px] px-5 md:px-8'

export function Section({
  id,
  n,
  title,
  sub,
  children,
}: {
  id: string
  n: number
  title: string
  sub?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-t`}
      className="scroll-mt-24 border-t border-border py-12 md:py-16"
    >
      <div className="max-w-2xl">
        <div className="inline-flex h-9 min-w-9 items-center justify-center rounded-full bg-sun px-2.5 text-small font-bold tabular-nums text-fg">
          {String(n).padStart(2, '0')}
        </div>
        <h2 id={`${id}-t`} className="mt-2 text-h2 font-bold tracking-[-0.02em] text-fg">
          {title}
        </h2>
        {sub && <p className="mt-2 text-body text-fg-2">{sub}</p>}
      </div>
      <div className="mt-7 min-w-0 space-y-4">{children}</div>
    </section>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-6 ${className}`}
    >
      {children}
    </div>
  )
}

/** A table only one role needs, as cards at every width (so the words appear once in the HTML). */
export function GuideTable({ guide }: { guide: KitGuide }) {
  return (
    <>
      <ul className="space-y-3">
        {guide.rows.map(([head, ...cells]) => (
          <li
            key={head}
            className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-6"
          >
            <h3 className="text-h4 font-bold text-fg">{head}</h3>
            <dl className="mt-3 grid gap-4 md:grid-cols-3">
              {cells.map((c, i) => (
                <div key={guide.columns[i + 1]}>
                  <dt className="text-caption font-semibold text-signal-strong">
                    {guide.columns[i + 1]}
                  </dt>
                  <dd className="mt-1 text-small leading-relaxed text-fg-2">{c}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <p className="max-w-[68ch] text-small leading-relaxed text-fg-2">
        {guide.note} The example lines are made up.
      </p>
    </>
  )
}

export function KitShell({
  hub,
  kind,
  h1,
  kicker,
  directAnswer,
  toc,
  schemas,
  primary,
  children,
  faqs,
}: {
  hub: RoleHub
  kind: 'resume' | 'lor' | 'cover-letter'
  h1: string
  kicker: string
  directAnswer: string
  toc: { id: string; label: string }[]
  schemas: object[]
  primary: { href: string; label: string }
  children: ReactNode
  faqs: { q: string; a: string }[]
}) {
  const other =
    kind === 'resume'
      ? { href: KIT_PATHS.lor(hub.slug), label: `Letter of recommendation for ${hub.shortName}` }
      : { href: KIT_PATHS.resume(hub.slug), label: `${hub.shortName} resume (CV) guide` }
  const crumb =
    kind === 'resume' ? 'Resume (CV)' : kind === 'lor' ? 'Letter of recommendation' : 'Cover letter'
  return (
    <DomainLayout currentPath={`/${hub.slug}`}>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
      <div className="bg-bg text-fg">
        <div className={`${container} pb-6 pt-8 md:pt-12`}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-caption text-fg-3"
          >
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-full hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/${hub.slug}`}
              className="inline-flex min-h-11 items-center rounded-full hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              {hub.roleName}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg-2">{crumb}</span>
          </nav>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <header className="min-w-0 lg:col-span-7">
              <div className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
                {kicker}
              </div>
              <h1 className="mt-3 break-words text-[clamp(2rem,1.3rem+2.6vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.035em] text-fg">
                {h1}
              </h1>
              <div className="lc-answer mt-6 rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-7">
                <div className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
                  The short answer
                </div>
                <p className="speakable-direct-answer mt-2 text-body-lg leading-relaxed text-fg">
                  {directAnswer}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={primary.href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-signal px-5 text-small font-semibold text-white transition-colors duration-fast hover:bg-signal-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  {primary.label} <ArrowRightIcon />
                </a>
                <Link
                  href={`/${hub.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  Full {hub.shortName} interview guide
                </Link>
              </div>
              <div className="mt-5">
                <MockInterviewButton
                  label={`Practise the ${hub.shortName} interview`}
                  role={hub.roleName}
                />
              </div>
            </header>
            {/* The thing you came for, shown before you read about it */}
            <a
              href={primary.href}
              aria-label={primary.label}
              className="group relative hidden lg:col-span-5 lg:block"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rotate-[3deg] rounded-[22px] bg-sun"
              />
              <span className="relative block rotate-[-1.5deg] rounded-[22px] bg-surface p-7 shadow-lift ring-1 ring-border transition-transform duration-base ease-out group-hover:-translate-y-1 group-hover:rotate-0">
                <span className="block text-h3 font-bold text-fg">{hub.roleName}</span>
                <span className="mt-1 block text-caption text-fg-3">{crumb} · one page</span>
                <span aria-hidden="true" className="mt-5 block space-y-2.5">
                  {[92, 78, 85, 60, 88, 70, 82, 54].map((w, i) => (
                    <span
                      key={i}
                      className={`block h-2.5 rounded-full ${i === 0 || i === 4 ? 'bg-fg/70' : 'bg-muted'}`}
                      style={{ width: `${w}%` }}
                    />
                  ))}
                </span>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-small font-semibold text-white">
                  {primary.label} <ArrowRightIcon />
                </span>
              </span>
            </a>
          </div>
          <div className="mt-8">
            <KitStrip hub={hub} current={kind} />
          </div>
          <nav aria-label="On this page" className="mt-10">
            <div className="text-caption font-medium text-fg-3">On this page</div>
            <ol className="mt-2 flex flex-wrap gap-2">
              {toc.map((t, i) => (
                <li key={t.id} className="max-w-full">
                  <a
                    href={`#${t.id}`}
                    className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-full bg-surface px-4 py-1.5 text-small text-fg-2 ring-1 ring-inset ring-border hover:text-fg hover:ring-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <span className="text-caption tabular-nums text-fg-3">{i + 1}</span>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className={container}>{children}</div>

        <div className={`${container} border-t border-border py-12 md:py-16`}>
          <h2 className="text-h2 font-bold tracking-[-0.02em] text-fg">Keep going</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {[
              other,
              {
                href: `/${hub.slug}#interview`,
                label: `${hub.shortName} interview questions with answers`,
              },
              {
                href: '/free-mock-interview',
                label: 'Practise out loud in a free AI mock interview',
              },
            ].map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className={`group flex min-h-11 min-w-0 items-center justify-between gap-3 p-5 text-small font-semibold text-fg ${linkCard} ${tint(i)}`}
              >
                {l.label}
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-fg-3 transition-transform duration-fast group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>

          <h2 id="faq" className="mt-14 text-h2 font-bold tracking-[-0.02em] text-fg">
            Frequently asked questions
          </h2>
          <div className="mt-6 max-w-3xl space-y-2.5">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-3xl bg-surface ring-1 ring-border open:shadow-lift open:ring-sun/60"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-start justify-between gap-4 rounded-3xl px-5 py-4 text-body font-medium text-fg hover:bg-sun-soft/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bg text-body font-semibold leading-none text-fg-2 transition-transform duration-base group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[68ch] px-5 pb-5 text-small leading-relaxed text-fg-2 sm:text-body">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </DomainLayout>
  )
}

export function kitSchemas(opts: {
  url: string
  name: string
  description: string
  dateModified: string
  hub: RoleHub
  crumb: string
  faqs: { q: string; a: string }[]
}) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: opts.name,
      description: opts.description,
      url: opts.url,
      dateModified: opts.dateModified,
      about: { '@type': 'Occupation', name: opts.hub.roleName },
      publisher: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        {
          '@type': 'ListItem',
          position: 2,
          name: opts.hub.roleName,
          item: `${SITE}/${opts.hub.slug}`,
        },
        { '@type': 'ListItem', position: 3, name: opts.crumb, item: opts.url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: opts.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
}
