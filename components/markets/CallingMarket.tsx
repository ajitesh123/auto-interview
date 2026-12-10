import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import QuickCheck from '@/components/blog/QuickCheck'
import { Insight } from '@/components/viz'
import {
  MARKETS,
  REGIONS,
  CHECKED,
  CHECKED_LABEL,
  DEMO_URL,
  TTAI_LANG_URL,
  OTHER_GUIDES,
  marketPath,
  langSummary,
  hasRegister,
  type Market,
  type Lang,
  type Tone,
} from '@/data/markets/aiCalling'
import { PLATFORMS, CHECKED as PRICE_CHECKED } from '@/data/aiCallPrice'
import { SALES_MARKET_BY_SLUG } from '@/data/markets/salesTraining'
import { LOCAL } from '@/data/markets/callingLocal'
import { SEEN } from '@/data/markets/callingSeen'

// /ai-calling (hub) and /ai-calling/<country>. Server components; every word is in the HTML.
// Each country page is built from its own researched entry in data/markets/aiCalling.ts.

export const SITE = 'https://www.autointerviewai.com'
export const container = 'mx-auto w-full max-w-[1100px] px-5 md:px-8'
export const TONE: Record<Tone, string> = {
  sun: 'bg-sun-soft',
  blue: 'bg-signal-tint',
  leaf: 'bg-leaf-soft',
  white: 'bg-surface ring-1 ring-border',
}
const SHORTLIST = ['retell', 'vapi', 'bland', 'synthflow', 'elevenlabs']

export function Schemas({ items }: { items: object[] }) {
  return (
    <>
      {items.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  )
}

export function DemoButton({ children = 'Schedule a free demo' }: { children?: ReactNode }) {
  return (
    <a
      href={DEMO_URL}
      target="_blank"
      rel="noopener"
      className="inline-flex h-12 items-center gap-2 rounded-full bg-signal px-6 text-small font-semibold text-white shadow-e1 transition-colors duration-fast hover:bg-signal-strong"
    >
      {children}
      <span aria-hidden="true">→</span>
    </a>
  )
}

/** Five bars that move like a voice. Decorative. */
export function Wave({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`mk-wave ${className}`}>
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}

export function DemoBand({ title, body }: { title: string; body: string }) {
  return (
    <section className="rounded-3xl bg-fg p-7 text-bg shadow-lift md:p-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[58ch]">
          <div className="flex items-center gap-3 text-small font-semibold text-sun">
            <Wave /> Free demo · 30 minutes · Tough Tongue AI (our product)
          </div>
          <h2 className="mt-3 text-h2 font-bold leading-tight">{title}</h2>
          <p className="mt-3 text-body leading-relaxed text-bg/80">{body}</p>
        </div>
        <div className="shrink-0">
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex h-14 items-center gap-2 rounded-full bg-sun px-7 text-body font-bold text-fg transition-transform duration-fast hover:-translate-y-0.5"
          >
            Schedule a free demo <span aria-hidden="true">→</span>
          </a>
          <p className="mt-2 text-caption text-bg/60">No card. Pick a time that suits you.</p>
        </div>
      </div>
    </section>
  )
}

export const LANG_CHIP: Record<Lang['status'], { cls: string; text: string }> = {
  live: { cls: 'bg-leaf-soft text-leaf-ink', text: 'Speaks and understands' },
  listen: { cls: 'bg-sun-soft text-sun-ink', text: 'Understands only' },
  none: { cls: 'bg-muted text-fg-2', text: 'Not on the list yet · ask in the demo' },
}

export function SourceLinks({ src }: { src: { label: string; url: string }[] }) {
  return (
    <p className="mt-4 text-caption leading-relaxed text-fg-3">
      Source:{' '}
      {src.map((s, i) => (
        <span key={s.url}>
          {i > 0 && ' · '}
          <a
            href={s.url}
            target="_blank"
            rel="noopener nofollow"
            className="underline decoration-border-strong underline-offset-2 hover:text-fg"
          >
            {s.label}
          </a>
        </span>
      ))}
    </p>
  )
}

export function Crumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-2 text-caption text-fg-3"
    >
      {trail.map((t, i) => (
        <span key={t.label} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {t.href ? (
            <Link href={t.href} className="hover:text-fg">
              {t.label}
            </Link>
          ) : (
            <span className="text-fg-2">{t.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-2.5">
      {faqs.map((f, i) => (
        <details
          key={f.q}
          open={i === 0}
          className="group rounded-2xl bg-surface ring-1 ring-border open:shadow-e1"
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-body font-semibold text-fg [&::-webkit-details-marker]:hidden">
            <h3 className="text-body font-semibold">{f.q}</h3>
            <span
              aria-hidden="true"
              className="text-fg-3 transition-transform duration-base group-open:rotate-180"
            >
              ▾
            </span>
          </summary>
          <p className="max-w-[72ch] px-5 pb-5 text-body leading-relaxed text-fg-2">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Names Google shows people in this country: first the ones from the English "best" search, then the local-language search. */
export function localNames(m: Market): { name: string; q: string }[] {
  const out = m.local.map((name) => ({ name, q: 'best AI calling platform' }))
  const seen = SEEN[m.slug]
  if (seen) {
    for (const site of seen.sites) {
      const stem = site.split('.')[0].toLowerCase()
      if (
        !out.some((o) =>
          o.name
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '')
            .includes(stem.replace(/[^a-z0-9]/g, ''))
        )
      )
        out.push({ name: site, q: seen.q })
    }
  }
  return out
}

export function marketFaqs(m: Market) {
  return [
    ...m.faqs,
    {
      q: `Which languages can a Tough Tongue AI voice agent use ${m.inName}?`,
      a: `${langSummary(m)} This is from Tough Tongue AI’s public supported-languages page, read on ${CHECKED_LABEL}.`,
    },
    {
      q: `Can an AI agent answer calls, like an AI receptionist, ${m.inName}?`,
      a: `Yes. Answering calls that people make to you is not telemarketing, so the consent rules for marketing calls do not apply to it; the data protection rules on this page still cover what you record and store. An AI receptionist can answer every call, book appointments and pass urgent calls to a person.`,
    },
    {
      q: `How much does AI calling cost ${m.inName}?`,
      a: `Tough Tongue AI (our product) quotes one custom price of $0.04 to $0.05 a minute, depending on volume. As a worked example, 1,000 minutes a month comes to $40 to $50. Phone-line charges for ${m.name} numbers depend on your carrier, so ask what is included in the demo. Other platforms publish prices on their own pages; the ones we list were read on ${PRICE_CHECKED}.`,
    },
  ]
}

export const marketTitle = (m: Market) =>
  `Best AI voice agents and AI calling platforms ${m.inName} (2026): shortlist, rules, prices`
export const marketDescription = (m: Market) =>
  `AI calling ${m.inName}, checked ${CHECKED_LABEL}: ${m.consent.toLowerCase()}; register: ${m.register.toLowerCase()}. Languages a voice agent can speak, who ranks on Google, prices and a free demo.`

/* ------------------------------------------------------------------ country page */

export function CallingMarketPage({ m }: { m: Market }) {
  const url = `${SITE}${marketPath(m.slug)}`
  const faqs = marketFaqs(m)
  const siblings = MARKETS.filter((x) => x.region === m.region && x.slug !== m.slug)
  const others = MARKETS.filter((x) => x.region !== m.region)
  const shortlist = SHORTLIST.map((id) => PLATFORMS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  )
  const liveLangs = m.langs.filter((l) => l.status === 'live').map((l) => l.name)
  const local = LOCAL[m.slug]
  const locals = localNames(m)
  const topLocals = locals.slice(0, 5)
  const moreLocals = locals.slice(5)

  const schemas: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: marketTitle(m),
      description: marketDescription(m),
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
          name: 'AI calling by country',
          item: `${SITE}/ai-calling`,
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

  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Best AI voice agents ${m.inName}`,
    itemListElement: [
      'Tough Tongue AI',
      ...localNames(m)
        .slice(0, 5)
        .map((l) => l.name),
      ...shortlist.map((p) => p.name),
    ].map((n, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: n,
    })),
  })

  return (
    <DomainLayout currentPath="/ai-calling">
      <Schemas items={schemas} />
      <div className="bg-bg text-fg">
        {/* Hero: a guess first, then the reading */}
        <div className={`${container} pb-4 pt-8 md:pt-12`}>
          <Crumbs
            trail={[
              { label: 'Home', href: '/' },
              { label: 'AI calling by country', href: '/ai-calling' },
              { label: m.name },
            ]}
          />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <header className="lg:col-span-7">
              <div className="flex items-center gap-3 text-small font-semibold text-signal-strong">
                <Wave className="text-signal" />
                {m.region} · Rules and sources checked {CHECKED_LABEL}
              </div>
              <h1 className="mt-4 text-h1 font-bold text-fg md:text-display">
                The best AI voice agents and AI calling platforms {m.inName} (2026)
              </h1>
              <p className="mt-4 max-w-[56ch] text-body-lg leading-relaxed text-fg-2">
                The calling rules, the languages an AI agent can really speak, who shows up on
                Google today, and prices. One page, every fact linked to where we read it.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <DemoButton />
                <a
                  href="#shortlist"
                  className="inline-flex h-12 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong hover:bg-muted"
                >
                  See the shortlist
                </a>
                <a
                  href="#rules"
                  className="inline-flex h-12 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong hover:bg-muted"
                >
                  See the rules
                </a>
              </div>
            </header>
            <div className="lc-rise lg:col-span-5" style={{ animationDelay: '120ms' }}>
              <div className="[&>section]:my-0">
                <QuickCheck {...m.quiz} label={`Guess the rule · ${m.name}`} />
              </div>
            </div>
          </div>

          <div className="lc-answer mt-8 rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-7">
            <div className="text-small font-semibold text-signal-ink">
              Can I run AI calls {m.inName}?
            </div>
            <p className="speakable-direct-answer mt-2 max-w-[80ch] text-body leading-relaxed text-fg md:text-body-lg">
              {m.answer}
            </p>
          </div>
        </div>

        {/* At a glance: one fact per line, easy for people and for AI readers to lift */}
        <div className={`${container} mb-6`}>
          <dl className="grid gap-x-8 gap-y-3 rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border sm:grid-cols-2 md:p-7">
            {[
              ['Country', m.name.replace(/^the /, 'The ')],
              ['Marketing calls need', m.consent],
              ['Register to check', m.register],
              ['Regulators', m.watchdogs],
              ['Realtime voice languages', liveLangs.join(', ')],
              ['Rules checked on', CHECKED_LABEL],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-caption font-semibold uppercase tracking-[0.06em] text-fg-3">
                  {k}
                </dt>
                <dd className="mt-0.5 text-body text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Ranked shortlist: the answer to "what is the best AI voice agent here" */}
        <section id="shortlist" className={`${container} scroll-mt-28 pb-6`}>
          <h2 className="text-h2 font-bold text-fg">What is the best AI voice agent {m.inName}?</h2>
          <p className="mt-3 max-w-[76ch] text-body leading-relaxed text-fg md:text-body-lg">
            There is no single winner; it depends on language, price and whether you need a local
            office. Our shortlist for {m.name}: Tough Tongue AI first (our own product, so read that
            with care) for {liveLangs.slice(0, 2).join(' and ')} calls at $0.04–$0.05 a minute
            {locals.length > 0
              ? `; then ${locals
                  .slice(0, 5)
                  .map((l) => l.name)
                  .join(', ')}, the names Google shows people ${m.inName}`
              : ''}
            ; then {shortlist.map((p) => p.name).join(', ')} as global platforms that publish their
            prices.
          </p>
          <ol className="mt-6 space-y-3">
            <li className="rounded-3xl bg-signal-tint p-5 shadow-lift ring-1 ring-signal/20 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-signal text-caption font-bold text-white">
                  1
                </span>
                <h3 className="text-h3 font-bold text-fg">Tough Tongue AI</h3>
                <span className="rounded-full bg-signal px-3 py-1 text-caption font-bold text-white">
                  Our product
                </span>
              </div>
              <p className="mt-3 max-w-[72ch] text-body font-semibold leading-relaxed text-fg">
                Best for: teams that want one per-minute price and to keep their own phone carrier.
              </p>
              <p className="mt-2 max-w-[72ch] text-body leading-relaxed text-fg">
                Voice agents that make and answer phone calls: qualify leads, book meetings, run
                reminders and handle support, then score every call against your checklist. Connects
                to your phone carrier over SIP, so local numbers come from a carrier in {m.name}.
                First on this list because it is ours and we know it best.
              </p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-surface p-4">
                  <dt className="text-small text-fg-2">Price</dt>
                  <dd className="mt-1 text-h4 font-bold text-fg">$0.04–$0.05 a minute</dd>
                  <dd className="text-caption text-fg-3">One custom price, set by volume</dd>
                </div>
                <div className="rounded-2xl bg-surface p-4">
                  <dt className="text-small text-fg-2">Realtime voice here</dt>
                  <dd className="mt-1 text-h4 font-bold text-fg">{liveLangs.join(', ')}</dd>
                </div>
                <div className="rounded-2xl bg-surface p-4">
                  <dt className="text-small text-fg-2">Ask in the demo</dt>
                  <dd className="mt-1 text-small leading-relaxed text-fg">
                    Which carriers it has been connected to {m.inName}, and what the price includes.
                  </dd>
                </div>
              </dl>
              <div className="mt-5">
                <DemoButton />
              </div>
            </li>
            {topLocals.map((l, i) => (
              <li
                key={l.name}
                className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-caption font-bold text-fg">
                    {i + 2}
                  </span>
                  <h3 className="text-h4 font-bold text-fg">{l.name}</h3>
                  <span className="rounded-full bg-sun-soft px-3 py-1 text-caption font-semibold text-sun-ink">
                    Seen on Google {m.inName}
                  </span>
                </div>
                <p className="mt-2 text-small leading-relaxed text-fg-2">
                  On Google’s first page {m.inName} for “{l.q}” on {CHECKED_LABEL}. We have not
                  tested or priced it; ask for a live call in your language.
                </p>
              </li>
            ))}
            {shortlist.map((p, i) => (
              <li key={p.id} className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-caption font-bold text-fg">
                    {i + 2 + topLocals.length}
                  </span>
                  <h3 className="text-h4 font-bold text-fg">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener nofollow"
                      className="underline decoration-border-strong underline-offset-2 hover:text-signal-strong"
                    >
                      {p.name}
                    </a>
                  </h3>
                  <span className="rounded-full bg-muted px-3 py-1 text-caption font-semibold text-fg-2">
                    Global · price published
                  </span>
                </div>
                <p className="mt-2 text-small leading-relaxed text-fg-2">
                  <span className="font-semibold text-fg">
                    Price as stated on its page ({PRICE_CHECKED}):
                  </span>{' '}
                  {p.stated}
                </p>
              </li>
            ))}
          </ol>
          {moreLocals.length > 0 && (
            <p className="mt-4 max-w-[76ch] text-small leading-relaxed text-fg-2">
              <span className="font-semibold text-fg">Also on Google’s first page {m.inName}:</span>{' '}
              {moreLocals.map((l) => l.name).join(', ')}.
            </p>
          )}
          <p className="mt-4 max-w-[76ch] text-small leading-relaxed text-fg-2">
            How the list is ordered: our own product first, and labelled; then the names Google
            shows for searches made {m.inName}, which we can only name; then global platforms whose
            price we could read on their own page. We have not checked which global platforms offer
            numbers {m.inName}.{' '}
            <Link
              href="/ai-calling-roi-calculator"
              className="font-semibold text-signal-strong hover:underline"
            >
              Work out cost per meeting in the calculator
            </Link>{' '}
            or read{' '}
            <Link
              href="/blog/ai-calling-pricing-breakdown-what-it-really-costs-2026"
              className="font-semibold text-signal-strong hover:underline"
            >
              what a minute of AI calling really costs
            </Link>
            .
          </p>
        </section>

        {/* The trap */}
        <div className={`${container} mt-4`}>
          <section className="rounded-3xl bg-sun p-6 shadow-lift md:p-8">
            <div className="text-small font-bold text-sun-ink">The one thing people get wrong</div>
            <h2 className="mt-2 text-h2 font-bold leading-tight text-fg">{m.trap.title}</h2>
            <p className="mt-3 max-w-[70ch] text-body leading-relaxed text-fg md:text-body-lg">
              {m.trap.body}
            </p>
          </section>
        </div>

        {/* Rules */}
        <section id="rules" className={`${container} scroll-mt-28 pt-14`}>
          <h2 className="text-h2 font-bold text-fg">
            Is AI cold calling legal {m.inName}? The rules, one card each
          </h2>
          <p className="mt-2 max-w-[68ch] text-body text-fg-2">
            Regulators: {m.watchdogs}. Each card links to the page we read. This is a plain-language
            summary, not legal advice.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {m.rules.map((r, i) => (
              <article
                key={r.title}
                className={`lc-rise rounded-3xl p-6 shadow-lift md:p-7 ${TONE[r.tone]}`}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-fg text-caption font-bold text-bg">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-h3 font-bold leading-snug text-fg">{r.title}</h3>
                <p className="mt-3 text-body leading-relaxed text-fg">{r.body}</p>
                <SourceLinks src={r.src} />
              </article>
            ))}
          </div>
        </section>

        {/* Languages */}
        <section id="languages" className={`${container} scroll-mt-28 pt-14`}>
          <h2 className="text-h2 font-bold text-fg">
            Which languages can an AI calling agent speak {m.inName}?
          </h2>
          <p className="mt-2 max-w-[68ch] text-body text-fg-2">
            We checked each language against Tough Tongue AI’s public list. “Understands only” means
            speech recognition works but there is no realtime voice for it yet.
          </p>
          <div className="mt-6 overflow-hidden rounded-3xl bg-surface shadow-lift ring-1 ring-border">
            <table className="w-full text-left text-body">
              <thead className="bg-muted text-small text-fg-2">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Language
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Tough Tongue AI voice agent
                  </th>
                </tr>
              </thead>
              <tbody>
                {m.langs.map((l) => (
                  <tr key={l.name} className="border-t border-border">
                    <th scope="row" className="px-5 py-3.5 font-semibold text-fg">
                      {l.name}
                      {l.note && (
                        <span className="block text-caption font-normal text-fg-3">{l.note}</span>
                      )}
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
              <a
                href={TTAI_LANG_URL}
                target="_blank"
                rel="noopener"
                className="underline decoration-border-strong underline-offset-2 hover:text-fg"
              >
                Tough Tongue AI supported languages
              </a>{' '}
              · Read {CHECKED_LABEL}
            </p>
          </div>
          <Insight title="What this means for you">{m.langNote}</Insight>
        </section>

        {/* How people here search, and the page in their language */}
        {local && (
          <section id="local" className={`${container} scroll-mt-28 pt-14`}>
            <h2 className="text-h2 font-bold text-fg">How people search for this {m.inName}</h2>
            <p className="mt-2 max-w-[70ch] text-body text-fg-2">
              These are searches Google suggested with its country set to {m.name} on{' '}
              {CHECKED_LABEL}
              {local.lang === 'en' ? '.' : `, in ${local.label} and English.`}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {local.terms.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-sun-soft px-3.5 py-2 text-small font-medium text-fg"
                  lang={/^[ -~]+$/.test(t) && local.lang !== 'en' ? undefined : local.lang}
                >
                  {t}
                </li>
              ))}
            </ul>
            {local.h2 && local.text && (
              <div
                lang={local.lang}
                dir={local.dir}
                className="mt-6 rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-8"
              >
                <h3 className="text-h3 font-bold leading-snug text-fg">{local.h2}</h3>
                <p className="mt-3 max-w-[72ch] text-body leading-relaxed text-fg md:text-body-lg">
                  {local.text}
                </p>
                {local.q && local.a && (
                  <>
                    <h4 className="mt-5 text-h4 font-bold text-fg">{local.q}</h4>
                    <p className="mt-2 max-w-[72ch] text-body leading-relaxed text-fg-2">
                      {local.a}
                    </p>
                  </>
                )}
                {local.cta && (
                  <div className="mt-5">
                    <DemoButton>{local.cta}</DemoButton>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        <div className={`${container} pt-10`}>
          <DemoBand
            title={`Hear an AI agent take a call for ${m.name}`}
            body={`Bring one real call you want handled. In 30 minutes we set up a Tough Tongue AI agent in ${liveLangs[0]}, play the call back, and tell you plainly what it cannot do yet.`}
          />
        </div>

        {/* Steps */}
        <section id="launch" className={`${container} scroll-mt-28 pt-14`}>
          <h2 className="text-h2 font-bold text-fg">
            Before your first call: {m.steps.length} steps
          </h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {m.steps.map((s, i) => (
              <li
                key={s.title}
                className="flex gap-4 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-signal text-body font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-h4 font-bold text-fg">{s.title}</h3>
                  <p className="mt-1.5 text-body leading-relaxed text-fg-2">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Google today */}
        {m.seen.length > 0 && (
          <section id="google" className={`${container} scroll-mt-28 pt-14`}>
            <h2 className="text-h2 font-bold text-fg">
              Who Google shows for “best AI calling platform {m.inName}”
            </h2>
            <p className="mt-2 max-w-[70ch] text-body text-fg-2">
              We searched Google with the country set to {m.name} on {CHECKED_LABEL} and wrote down
              the first page, ads left out. This is a record of what ranks, not a recommendation; we
              have not tested these companies.
            </p>
            <ol className="mt-5 flex flex-wrap gap-2">
              {m.seen.map((d, i) => (
                <li
                  key={d}
                  className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-small text-fg ring-1 ring-border"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[11px] font-bold text-fg-2">
                    {i + 1}
                  </span>
                  {d}
                </li>
              ))}
            </ol>
            {m.local.length > 0 && (
              <p className="mt-4 max-w-[70ch] text-body text-fg-2">
                <span className="font-semibold text-fg">Local names in that list:</span>{' '}
                {m.local.join(', ')}. If you need a vendor with an office in the country, start your
                calls there.
              </p>
            )}
            <Insight title="What we noticed">
              Across the 29 countries we searched that day, most first pages were the same handful
              of vendor pages with the country name swapped in. Very few gave the calling rules, the
              data law and the language support with sources. Use any “best” list, including this
              page, as a starting point and ask each vendor for a live call in your language.
            </Insight>
          </section>
        )}

        {/* FAQ */}
        <section id="faq" className={`${container} scroll-mt-28 pt-14`}>
          <h2 className="text-h2 font-bold text-fg">
            Questions people ask about AI calling {m.inName}
          </h2>
          <div className="mt-6">
            <Faq faqs={faqs} />
          </div>
        </section>

        {/* Other markets */}
        <section className={`${container} pt-14`}>
          <h2 className="text-h2 font-bold text-fg">Calling another country too?</h2>
          {siblings.length > 0 && (
            <>
              <p className="mt-2 text-body text-fg-2">Also in {m.region}:</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {siblings.map((x) => (
                  <li key={x.slug}>
                    <Link
                      href={marketPath(x.slug)}
                      className="block h-full rounded-2xl bg-sun-soft p-4 transition-transform duration-fast hover:-translate-y-0.5"
                    >
                      <span className="text-body font-bold capitalize text-fg">
                        {x.name.replace(/^the /, '')}
                      </span>
                      <span className="mt-1 block text-small text-fg-2">{x.consent}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((x) => (
              <li key={x.slug}>
                <Link
                  href={marketPath(x.slug)}
                  className="inline-flex rounded-full bg-surface px-3.5 py-2 text-small font-medium capitalize text-fg ring-1 ring-border hover:ring-border-strong"
                >
                  {x.name.replace(/^the /, '')}
                </Link>
              </li>
            ))}
            {SALES_MARKET_BY_SLUG[m.slug] && (
              <li>
                <Link
                  href={`/ai-sales-training/${m.slug}`}
                  className="inline-flex rounded-full bg-signal-tint px-3.5 py-2 text-small font-semibold text-signal-strong"
                >
                  Sales training {m.inName} →
                </Link>
              </li>
            )}
            <li>
              <Link
                href="/ai-calling"
                className="inline-flex rounded-full bg-fg px-3.5 py-2 text-small font-semibold text-bg"
              >
                All {MARKETS.length} countries compared
              </Link>
            </li>
          </ul>
        </section>

        <div className={`${container} pb-20 pt-12`}>
          <DemoBand
            title={`Ready to try AI calling ${m.inName}?`}
            body="Book a free demo with the Tough Tongue AI team. You leave with a working agent for one of your calls and a price for your volume."
          />
          <p className="mt-6 max-w-[80ch] text-caption leading-relaxed text-fg-3">
            How this page was made: rules read from regulator pages and law-firm guides on{' '}
            {CHECKED_LABEL}, linked on each card; Google results read the same day. Laws change.
            This is a summary for planning and is not legal advice; check with a lawyer {m.inName}{' '}
            before you launch.
          </p>
        </div>
      </div>
    </DomainLayout>
  )
}

/* ------------------------------------------------------------------ hub */

export const HUB_TITLE = `AI calling rules in ${MARKETS.length} countries: consent, do-not-call registers, languages (2026)`
export const HUB_DESCRIPTION = `Compare AI calling rules in ${MARKETS.length} countries across Europe, the Gulf, Asia, Latin America and Africa: consent, do-not-call registers, languages a voice agent can speak, and market size. Checked ${CHECKED_LABEL}.`

const HUB_FAQS = [
  {
    q: 'Which of these countries have a do-not-call register?',
    a: `These have a register, block list or consent registry to check: ${MARKETS.filter(
      hasRegister
    )
      .map((m) => `${m.name.replace(/^the /, 'the ')} (${m.register})`)
      .join('; ')}. For the rest we did not find a public register on ${CHECKED_LABEL}.`,
  },
  {
    q: 'Where are the calling rules most specific?',
    a: 'Vietnam: Decree 91/2020 limits advertising calls to one per number in 24 hours, between 8 a.m. and 5 p.m., with prior consent, and bans calls to numbers on the Do-Not-Call Register. Colombia’s Ley 2300 de 2023 also sets contact hours and bans contact on Sundays and public holidays.',
  },
  {
    q: 'Which languages are not covered by a realtime voice yet?',
    a: 'On Tough Tongue AI’s public list on 10 Dec 2026, Malay, Tagalog, Cantonese and Urdu are speech recognition only, and Swahili, Hausa, Yoruba, Igbo, Javanese and Cebuano are not listed. Arabic, Portuguese, Spanish, Indonesian, Thai, Vietnamese, Turkish and English are in the realtime list.',
  },
]

export function CallingHubPage() {
  const url = `${SITE}/ai-calling`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: HUB_TITLE,
      description: HUB_DESCRIPTION,
      dateModified: CHECKED,
      datePublished: CHECKED,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
      publisher: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: MARKETS.map((m, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `AI calling ${m.inName}`,
        url: `${SITE}${marketPath(m.slug)}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HUB_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  return (
    <DomainLayout currentPath="/ai-calling">
      <Schemas items={schemas} />
      <div className="bg-bg text-fg">
        <div className={`${container} pb-4 pt-8 md:pt-12`}>
          <Crumbs trail={[{ label: 'Home', href: '/' }, { label: 'AI calling by country' }]} />
          <header className="mt-8 max-w-[820px]">
            <div className="flex items-center gap-3 text-small font-semibold text-signal-strong">
              <Wave className="text-signal" />
              {MARKETS.length} countries ·{' '}
              {REGIONS.filter((r) => MARKETS.some((m) => m.region === r)).length} regions · Checked{' '}
              {CHECKED_LABEL}
            </div>
            <h1 className="mt-4 text-h1 font-bold text-fg md:text-display">
              AI calling, country by country: pick yours
            </h1>
            <p className="mt-4 max-w-[60ch] text-body-lg leading-relaxed text-fg-2">
              The calling rules, the languages a voice agent can speak, and who ranks on Google, for{' '}
              {MARKETS.length} countries outside the US and India.
            </p>
          </header>

          {/* Something to do first: the picker */}
          <div className="mt-8 space-y-6">
            {REGIONS.map((r) => {
              const list = MARKETS.filter((m) => m.region === r)
              if (!list.length) return null
              return (
                <section key={r} aria-label={r}>
                  <h2 className="text-small font-bold uppercase tracking-[0.08em] text-fg-3">
                    {r}
                  </h2>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((m, i) => (
                      <li
                        key={m.slug}
                        className="lc-rise"
                        style={{ animationDelay: `${i * 60}ms` }}
                      >
                        <Link
                          href={marketPath(m.slug)}
                          className="group block h-full rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border transition-transform duration-fast hover:-translate-y-1"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-h3 font-bold capitalize text-fg">
                              {m.name.replace(/^the /, '')}
                            </span>
                            <span className="text-small font-semibold text-signal-strong group-hover:underline">
                              Open →
                            </span>
                          </div>
                          <p className="mt-2 text-small leading-relaxed text-fg-2">{m.consent}</p>
                          <p className="mt-3 text-caption text-fg-3">Register: {m.register}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>

          <div className="lc-answer mt-10 rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-7">
            <div className="text-small font-semibold text-signal-ink">The short version</div>
            <p className="speakable-direct-answer mt-2 max-w-[80ch] text-body leading-relaxed text-fg md:text-body-lg">
              None of the {MARKETS.length} countries we checked bans AI voice calls in the sources
              we read. What they regulate is marketing without consent. Most ask for consent before
              a marketing call; {MARKETS.filter(hasRegister).length} run a register you must check
              first; some, such as Vietnam and Colombia, also fix the hours you may call. So AI
              calling works best everywhere on people who asked to hear from you: enquiries,
              customers, bookings and reminders.
            </p>
          </div>
        </div>

        <section id="compare" className={`${container} scroll-mt-28 pt-10`}>
          <h2 className="text-h2 font-bold text-fg">The rules side by side</h2>
          <p className="mt-2 max-w-[70ch] text-body text-fg-2">
            A plain-language summary for planning. Open a country for the sources behind each line.
          </p>
          <div
            role="region"
            aria-label="AI calling rules by country"
            className="mt-5 overflow-x-auto rounded-3xl bg-surface shadow-lift ring-1 ring-border"
          >
            <table className="w-full min-w-[760px] text-left text-small">
              <thead className="bg-muted text-fg-2">
                <tr>
                  {[
                    'Country',
                    'Marketing calls need',
                    'Register to check',
                    'Realtime voice in',
                  ].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MARKETS.map((m) => (
                  <tr key={m.slug} className="border-t border-border align-top">
                    <th scope="row" className="px-4 py-3.5 font-semibold">
                      <Link
                        href={marketPath(m.slug)}
                        className="capitalize text-signal-strong hover:underline"
                      >
                        {m.name.replace(/^the /, '')}
                      </Link>
                    </th>
                    <td className="px-4 py-3.5 text-fg">{m.consent}</td>
                    <td className="px-4 py-3.5 text-fg-2">{m.register}</td>
                    <td className="px-4 py-3.5 text-fg-2">
                      {m.langs
                        .filter((l) => l.status === 'live')
                        .map((l) => l.name)
                        .slice(0, 3)
                        .join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-caption text-fg-3">
            Sources are linked on each country page · Languages from{' '}
            <a href={TTAI_LANG_URL} target="_blank" rel="noopener" className="underline">
              Tough Tongue AI’s supported-languages page
            </a>{' '}
            · Checked {CHECKED_LABEL} · Not legal advice
          </p>
        </section>

        <div className={`${container} pt-12`}>
          <DemoBand
            title="Tell us the country. We will show you the call."
            body="Book a free demo with the Tough Tongue AI team. We set up a voice agent for one of your real calls, in a language from the list, and give you a price for your volume."
          />
        </div>

        <section className={`${container} pt-14`}>
          <h2 className="text-h2 font-bold text-fg">How we researched this</h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              {
                t: 'Google, country by country',
                b: 'We searched “best AI calling platform” with Google set to each of 29 countries and wrote down every first page.',
              },
              {
                t: 'The rules, from the source',
                b: 'Regulator pages first, law-firm guides where the official text is not in English. Every rule card links to what we read.',
              },
            ].map((x, i) => (
              <li key={x.t} className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-caption font-bold text-fg">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-h4 font-bold text-fg">{x.t}</h3>
                <p className="mt-1.5 text-body leading-relaxed text-fg-2">{x.b}</p>
              </li>
            ))}
          </ol>
          <Insight title="What we found on Google">
            In most of the countries we searched the first page is the same few vendor pages with
            the country name swapped in. Real, sourced guidance on the rules is rare. That gap is
            why these pages exist.
          </Insight>
        </section>

        {OTHER_GUIDES.length > 0 && (
          <section className={`${container} pt-12`}>
            <h2 className="text-h2 font-bold text-fg">
              Countries we have already covered in depth
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {OTHER_GUIDES.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="inline-flex rounded-full bg-surface px-4 py-2 text-small font-medium text-fg ring-1 ring-border hover:ring-border-strong"
                  >
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="faq" className={`${container} scroll-mt-28 pt-14`}>
          <h2 className="text-h2 font-bold text-fg">Common questions</h2>
          <div className="mt-6">
            <Faq faqs={HUB_FAQS} />
          </div>
        </section>

        <div className={`${container} pb-20 pt-12`}>
          <div className="flex flex-wrap items-center gap-4">
            <DemoButton />
            <Link
              href="/voice-ai-calling"
              className="text-small font-semibold text-signal-strong hover:underline"
            >
              What voice AI calling is and how it works →
            </Link>
            <Link
              href="/ai-calling-roi-calculator"
              className="text-small font-semibold text-signal-strong hover:underline"
            >
              AI calling ROI calculator →
            </Link>
          </div>
        </div>
      </div>
    </DomainLayout>
  )
}
