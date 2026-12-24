import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import type { RoleHub } from '@/data/roleHubs/types'
import type { RoleCases, RoleCase } from '@/data/roleCases/types'
import { casesPath } from '@/data/roleCases'
import KitStrip from '@/components/roleKits/KitStrip'
import MockInterviewButton from '@/components/ai/MockInterviewButton'
import { ArrowRightIcon } from '@/components/roleHub/icons'
import { SelfScore } from '@/components/roleInterviewTips/TipsClient'
import VideoShelf from '@/components/videos/VideoShelf'

// Template for /<role>/case-studies. Every word is in the server HTML: each worked step sits in a
// <details>, so the reader can attempt first and open one step at a time. The only client island
// is the self-check (remembers ticks on this device).

const SITE = 'https://www.autointerviewai.com'
const container = 'mx-auto w-full max-w-[1100px] px-5 md:px-8'
const TONE: Record<RoleCase['tone'], string> = {
  sun: 'bg-sun-soft',
  blue: 'bg-signal-tint',
  leaf: 'bg-leaf-soft',
  white: 'bg-surface ring-1 ring-border',
}

const fmtDate = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })

function CaseCard({
  c,
  n,
  total,
  slug,
  roleName,
}: {
  c: RoleCase
  n: number
  total: number
  slug: string
  roleName: string
}) {
  return (
    <article
      id={c.id}
      aria-labelledby={`${c.id}-t`}
      className="scroll-mt-32 overflow-hidden rounded-3xl bg-surface shadow-lift ring-1 ring-border"
    >
      <header className={`${TONE[c.tone]} p-6 md:p-8`}>
        <div className="flex flex-wrap items-center gap-2 text-small font-semibold text-fg-2">
          <span className="rounded-full bg-fg px-3 py-1 text-caption font-bold text-bg">
            Case {n} of {total}
          </span>
          <span>{c.type}</span>
          <span aria-hidden="true">·</span>
          <span>{c.minutes} minutes</span>
        </div>
        <h3 id={`${c.id}-t`} className="mt-4 text-h2 font-bold leading-tight text-fg">
          {c.title}
        </h3>
        <p className="mt-4 max-w-[68ch] rounded-2xl bg-surface/80 p-4 text-body leading-relaxed text-fg md:text-body-lg">
          <span className="font-semibold">The interviewer says: </span>“{c.prompt}”
        </p>
        <p className="mt-4 max-w-[68ch] text-small leading-relaxed text-fg-2">
          <span className="font-semibold text-fg">What they score: </span>
          {c.tests}
        </p>
      </header>

      <div className="space-y-6 p-6 md:p-8">
        <p className="rounded-2xl bg-muted/70 px-4 py-3 text-small font-medium text-fg">
          Your turn first: set a {c.minutes}-minute timer and answer out loud. Then open the steps
          one at a time.
        </p>

        {c.assumptions && (
          <div>
            <div className="text-small font-semibold text-fg">Practice assumptions</div>
            <ul className="mt-2 space-y-1 text-small leading-relaxed text-fg-2">
              {c.assumptions.map((a) => (
                <li key={a} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fg-3"
                  />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <div className="text-small font-semibold text-signal-strong">
            Worked answer · {c.steps.length} steps · our example
          </div>
          <ol className="mt-3 space-y-2.5">
            {c.steps.map((s, i) => (
              <li key={s.title}>
                <details
                  open={i === 0}
                  className="group rounded-3xl bg-bg ring-1 ring-border open:bg-surface open:shadow-lift open:ring-sun/60"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-3xl px-4 py-3 text-body font-semibold text-fg hover:bg-sun-soft/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal [&::-webkit-details-marker]:hidden">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-signal text-caption font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="flex-1">{s.title}</span>
                    <span
                      aria-hidden="true"
                      className="text-fg-3 transition-transform duration-base group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <div className="space-y-3 px-4 pb-4 pl-14">
                    <p className="max-w-[66ch] text-small leading-relaxed text-fg-2 md:text-body">
                      {s.body}
                    </p>
                    {s.say && (
                      <p className="max-w-[66ch] rounded-2xl bg-sun-soft px-4 py-3 text-small leading-relaxed text-fg">
                        <span className="font-semibold">Say it like this: </span>“{s.say}”
                      </p>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl bg-leaf-soft p-5">
          <div className="text-small font-semibold text-leaf-ink">Close in 30 seconds</div>
          <p className="mt-2 max-w-[68ch] text-body leading-relaxed text-fg">{c.close}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="text-small font-semibold text-danger">Common mistakes</div>
            <ul className="mt-3 space-y-2">
              {c.mistakes.map((m) => (
                <li key={m} className="flex gap-2.5 text-small leading-relaxed text-fg-2">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger-soft text-caption font-bold text-danger"
                  >
                    ×
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
          <SelfScore slug={`${slug}-cases`} round={c.id} items={c.selfCheck} />
        </div>

        <div>
          <div className="text-small font-semibold text-fg">Follow-ups to expect</div>
          <ul className="mt-2 flex flex-wrap gap-2">
            {c.followUps.map((f) => (
              <li key={f} className="rounded-full bg-signal-tint px-3.5 py-1.5 text-small text-fg">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5">
          <MockInterviewButton role={roleName} />
          {c.practice && (
            <Link
              href={c.practice.href}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full text-small font-semibold text-signal-strong hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              {c.practice.label} <ArrowRightIcon className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

export default function CasesPage({ hub, data }: { hub: RoleHub; data: RoleCases }) {
  const url = `${SITE}${casesPath(hub.slug)}`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: data.h1,
      description: data.metaDescription,
      dateModified: data.lastUpdated,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
      publisher: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: hub.roleName, item: `${SITE}/${hub.slug}` },
        { '@type': 'ListItem', position: 3, name: 'Case studies', item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: data.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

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
            <span className="text-fg-2">Case studies</span>
          </nav>

          <header className="mt-8 max-w-3xl">
            <div className="text-small font-semibold text-signal-strong">
              {data.cases.length} worked cases · Free · Updated {fmtDate(data.lastUpdated)}
            </div>
            <h1 className="mt-4 text-h1 font-bold text-fg md:text-display">{data.h1}</h1>
            <p className="mt-4 text-body-lg text-fg-2">{data.intro}</p>
          </header>

          {/* Something to do first: pick a case */}
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {data.cases.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className={`lc-rise flex h-full flex-col rounded-3xl p-5 transition-transform duration-base hover:-translate-y-1 ${TONE[c.tone]}`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <span className="text-caption font-bold text-fg-2">
                    Case {i + 1} · {c.minutes} min
                  </span>
                  <span className="mt-2 text-body font-bold leading-snug text-fg">{c.type}</span>
                  <span className="mt-2 text-small leading-snug text-fg-2">{c.title}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="lc-answer mt-8 rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-7">
            <div className="text-small font-semibold text-signal-ink">The short answer</div>
            <p className="speakable-direct-answer mt-2 max-w-[80ch] text-body leading-relaxed text-fg md:text-body-lg">
              {data.directAnswer}
            </p>
          </div>

          <div className="mt-8">
            <KitStrip hub={hub} current="cases" />
          </div>
        </div>

        <div className={`${container} pb-20`}>
          <section aria-labelledby="how-t" className="border-t border-border py-12">
            <h2 id="how-t" className="text-h2 font-bold tracking-[-0.02em] text-fg">
              How to use these cases
            </h2>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {data.method.map((m, i) => (
                <li
                  key={m.title}
                  className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-small font-bold text-fg">
                    {i + 1}
                  </span>
                  <div className="mt-3 text-body font-bold text-fg">{m.title}</div>
                  <p className="mt-1.5 text-small leading-relaxed text-fg-2">{m.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="cases-t" className="space-y-8 border-t border-border py-12">
            <h2 id="cases-t" className="text-h2 font-bold tracking-[-0.02em] text-fg">
              The {data.cases.length} cases
            </h2>
            {data.cases.map((c, i) => (
              <CaseCard
                key={c.id}
                c={c}
                n={i + 1}
                total={data.cases.length}
                slug={hub.slug}
                roleName={hub.roleName}
              />
            ))}
          </section>

          <VideoShelf shelf={hub.slug} />

          <section aria-labelledby="faq-t" className="border-t border-border py-12">
            <h2 id="faq-t" className="text-h2 font-bold tracking-[-0.02em] text-fg">
              Questions people ask
            </h2>
            <div className="mt-6 space-y-3">
              {data.faqs.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-3xl bg-surface ring-1 ring-border open:shadow-lift open:ring-sun/60"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-3xl px-5 py-4 text-body font-semibold text-fg hover:bg-sun-soft/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="text-fg-3 transition-transform duration-base group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <p className="max-w-[72ch] px-5 pb-5 text-body leading-relaxed text-fg-2">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-signal-tint p-6 md:p-10">
            <h2 className="text-h2 font-bold text-fg">Now try one with an AI interviewer</h2>
            <p className="mt-3 max-w-[56ch] text-body text-fg-2">
              Reading a worked answer is step one. Saying your own answer out loud, with follow-up
              questions, is what gets you ready.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MockInterviewButton role={hub.roleName} />
              <Link
                href={`/${hub.slug}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full text-small font-semibold text-signal-strong hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                Back to the full {hub.shortName} guide <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </DomainLayout>
  )
}
