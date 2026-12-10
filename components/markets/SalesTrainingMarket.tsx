import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import QuickCheck from '@/components/blog/QuickCheck'
import { StatRow, Insight } from '@/components/viz'
import {
  CHECKED,
  CHECKED_LABEL,
  TTAI_LANG_URL,
  MARKET_BY_SLUG,
  marketPath,
} from '@/data/markets/aiCalling'
import { SALES_MARKETS, salesMarketPath, type SalesMarket } from '@/data/markets/salesTraining'
import {
  SITE,
  container,
  TONE,
  LANG_CHIP,
  Schemas,
  DemoButton,
  DemoBand,
  Wave,
  Crumbs,
  Faq,
  SourceLinks,
} from './CallingMarket'

// /ai-sales-training/<country>. Each page is built around one sourced local fact (a quota, a levy,
// a legal duty or an incentive) from data/markets/salesTraining.ts. Server component.

export function salesFaqs(m: SalesMarket) {
  return [
    ...m.faqs,
    {
      q: `What is AI sales roleplay?`,
      a: `A voice conversation with an AI that plays your customer. The rep speaks, the AI answers like a real buyer, and the call is scored against your own checklist. Tough Tongue AI (our product) does this; you can try a free cold-call roleplay on this site before booking a demo.`,
    },
  ]
}

export const salesDescription = (m: SalesMarket) =>
  `${m.answer.split('. ').slice(0, 2).join('. ')}. Sources linked, checked ${CHECKED_LABEL}. Free demo.`

export function SalesTrainingMarketPage({ m }: { m: SalesMarket }) {
  const url = `${SITE}${salesMarketPath(m.slug)}`
  const faqs = salesFaqs(m)
  const others = SALES_MARKETS.filter((x) => x.slug !== m.slug)
  const live = m.langs.filter((l) => l.status === 'live').map((l) => l.name)
  const hasCalling = Boolean(MARKET_BY_SLUG[m.slug])
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: m.title,
      description: salesDescription(m),
      dateModified: CHECKED,
      datePublished: CHECKED,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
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
          name: 'AI sales training',
          item: `${SITE}/ai-sales-training`,
        },
        { '@type': 'ListItem', position: 3, name: m.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  return (
    <DomainLayout currentPath="/ai-sales-training">
      <Schemas items={schemas} />
      <div className="bg-bg text-fg">
        <div className={`${container} pb-4 pt-8 md:pt-12`}>
          <Crumbs
            trail={[
              { label: 'Home', href: '/' },
              { label: 'AI sales training', href: '/ai-sales-training' },
              { label: m.name },
            ]}
          />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <header className="lg:col-span-7">
              <div className="flex items-center gap-3 text-small font-semibold text-signal-strong">
                <Wave className="text-signal" />
                Sales training · {m.name} · Checked {CHECKED_LABEL}
              </div>
              <h1 className="mt-4 text-h1 font-bold text-fg md:text-display">{m.h1}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <DemoButton />
                <Link
                  href="/cold-call-practice"
                  className="inline-flex h-12 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong hover:bg-muted"
                >
                  Try a free roleplay now
                </Link>
              </div>
            </header>
            <div className="lc-rise lg:col-span-5" style={{ animationDelay: '120ms' }}>
              <div className="[&>section]:my-0">
                <QuickCheck {...m.quiz} label={`Quick guess · ${m.name}`} />
              </div>
            </div>
          </div>

          <div className="lc-answer mt-8 rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-7">
            <div className="text-small font-semibold text-signal-ink">The short answer</div>
            <p className="speakable-direct-answer mt-2 max-w-[80ch] text-body leading-relaxed text-fg md:text-body-lg">
              {m.answer}
            </p>
          </div>
        </div>

        <div className={container}>
          <StatRow stats={m.stats} />
        </div>

        <section id="facts" className={`${container} scroll-mt-28 pt-8`}>
          <h2 className="text-h2 font-bold text-fg">
            What is different about training a sales team {m.inName}
          </h2>
          <p className="mt-2 max-w-[68ch] text-body text-fg-2">
            Each card links to the page we read on {CHECKED_LABEL}. A summary for planning, not tax
            or legal advice.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {m.facts.map((r, i) => (
              <article
                key={r.title}
                className={`lc-rise rounded-3xl p-6 shadow-lift ${TONE[r.tone]}`}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-fg text-caption font-bold text-bg">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-h4 font-bold leading-snug text-fg">{r.title}</h3>
                <p className="mt-3 text-body leading-relaxed text-fg">{r.body}</p>
                <SourceLinks src={r.src} />
              </article>
            ))}
          </div>
        </section>

        <section id="drills" className={`${container} scroll-mt-28 pt-14`}>
          <h2 className="text-h2 font-bold text-fg">Three roleplays to start with</h2>
          <p className="mt-2 max-w-[68ch] text-body text-fg-2">
            Our suggestions for a first week. Each is a spoken conversation with an AI customer,
            scored against your own checklist.
          </p>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {m.drills.map((d, i) => (
              <li
                key={d.title}
                className="rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-signal text-body font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-h4 font-bold text-fg">{d.title}</h3>
                <p className="mt-2 text-body leading-relaxed text-fg-2">{d.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className={`${container} pt-10`}>
          <DemoBand
            title={`See one of these roleplays built for your team ${m.inName}`}
            body={`Bring your pitch and your hardest objection. In 30 minutes the Tough Tongue AI team builds the AI customer in ${live[0]}, you try it live, and you see the scorecard.`}
          />
        </div>

        <section id="languages" className={`${container} scroll-mt-28 pt-14`}>
          <h2 className="text-h2 font-bold text-fg">Which languages can reps practise in?</h2>
          <div className="mt-6 overflow-hidden rounded-3xl bg-surface shadow-lift ring-1 ring-border">
            <table className="w-full text-left text-body">
              <thead className="bg-muted text-small text-fg-2">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Language
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Tough Tongue AI roleplay
                  </th>
                </tr>
              </thead>
              <tbody>
                {m.langs.map((l) => (
                  <tr key={l.name} className="border-t border-border">
                    <th scope="row" className="px-5 py-3.5 font-semibold text-fg">
                      {l.name}
                    </th>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-small font-semibold ${LANG_CHIP[l.status].cls}`}
                      >
                        {LANG_CHIP[l.status].text}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-border px-5 py-3 text-caption text-fg-3">
              Source:{' '}
              <a href={TTAI_LANG_URL} target="_blank" rel="noopener" className="underline">
                Tough Tongue AI supported languages
              </a>{' '}
              · Read {CHECKED_LABEL}
            </p>
          </div>
          <Insight title="What this means for you">{m.langNote}</Insight>
        </section>

        {m.google && (
          <section className={`${container} pt-10`}>
            <h2 className="text-h2 font-bold text-fg">What Google shows buyers {m.inName} today</h2>
            <p className="mt-3 max-w-[72ch] text-body leading-relaxed text-fg-2">{m.google}</p>
          </section>
        )}

        <section id="faq" className={`${container} scroll-mt-28 pt-14`}>
          <h2 className="text-h2 font-bold text-fg">Questions about sales training {m.inName}</h2>
          <div className="mt-6">
            <Faq faqs={faqs} />
          </div>
        </section>

        <section className={`${container} pt-14`}>
          <h2 className="text-h2 font-bold text-fg">Keep going</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {hasCalling && (
              <li>
                <Link
                  href={marketPath(m.slug)}
                  className="inline-flex rounded-full bg-sun-soft px-4 py-2 text-small font-semibold text-fg"
                >
                  AI calling rules {m.inName} →
                </Link>
              </li>
            )}
            {others.map((x) => (
              <li key={x.slug}>
                <Link
                  href={salesMarketPath(x.slug)}
                  className="inline-flex rounded-full bg-surface px-4 py-2 text-small font-medium capitalize text-fg ring-1 ring-border hover:ring-border-strong"
                >
                  Sales training: {x.name.replace(/^the /, '')}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/ai-sales-training"
                className="inline-flex rounded-full bg-fg px-4 py-2 text-small font-semibold text-bg"
              >
                AI sales training, all tools
              </Link>
            </li>
          </ul>
        </section>

        <div className={`${container} pb-20 pt-12`}>
          <DemoBand
            title="Your pitch, your objections, your language"
            body="Book a free demo with the Tough Tongue AI team and leave with a working roleplay your reps can use the same day."
          />
        </div>
      </div>
    </DomainLayout>
  )
}

/** Strip of country links, shown on /ai-sales-training. */
export function SalesCountryStrip({ bare = false }: { bare?: boolean }) {
  return (
    <section className={bare ? 'mb-16' : `${container} py-10`}>
      <h2 className="text-h2 font-bold text-fg">Sales training by country</h2>
      <p className="mt-2 max-w-[68ch] text-body text-fg-2">
        Quotas, levies and training duties differ by country. Pick yours.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SALES_MARKETS.map((m) => (
          <li key={m.slug}>
            <Link
              href={salesMarketPath(m.slug)}
              className="block h-full rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border transition-transform duration-fast hover:-translate-y-1"
            >
              <span className="text-h4 font-bold capitalize text-fg">
                {m.name.replace(/^the /, '')}
              </span>
              <span className="mt-1.5 block text-small leading-relaxed text-fg-2">
                {m.stats[0].label}: {m.stats[0].value}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-small text-fg-2">
        Calling customers abroad?{' '}
        <Link href="/ai-calling" className="font-semibold text-signal-strong hover:underline">
          AI calling rules, country by country →
        </Link>
      </p>
    </section>
  )
}
