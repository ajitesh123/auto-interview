import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import { linkCard, tint } from '@/components/roleHub/tones'
import type { RoleHub } from '@/data/roleHubs/types'
import type { RoleInterviewTips, TipRound } from '@/data/roleInterviewTips/types'
import { tipStats, fillTips, roundLabel, interviewTipsPath } from '@/data/roleInterviewTips'
import KitStrip from '@/components/roleKits/KitStrip'
import { ROLE_KITS } from '@/data/roleKits'
import { ROLE_SALARIES } from '@/data/roleSalary'
import MockInterviewButton from '@/components/ai/MockInterviewButton'
import { ArrowRightIcon } from '@/components/roleHub/icons'
import { Figure, BarList, CompareTable, StatRow, Flow, Insight } from '@/components/viz'
import { SelfScore, WeekChecklist } from './TipsClient'
import PracticeDeck from '@/components/lessonCards/PracticeDeck'
import { deckFor } from '@/components/lessonCards/deck'

// Template for /<role>/interview-tips. Everything is in the server HTML; the client islands only
// remember checkbox ticks. Counts come from tipStats() over the mapped loops, never typed.

const SITE = 'https://www.autointerviewai.com'
const container = 'mx-auto w-full max-w-[1100px] px-5 md:px-8'
const kicker = 'text-small font-semibold'
const link =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'

const fmtDate = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })

function Section({
  id,
  meta,
  title,
  intro,
  children,
}: {
  id: string
  meta: string
  title: string
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-t`}
      className="scroll-mt-32 border-t border-border py-12 md:py-16"
    >
      <header className="max-w-2xl">
        <div className={`${kicker} text-signal`}>{meta}</div>
        <h2 id={`${id}-t`} className="mt-3 text-h2 font-bold tracking-[-0.02em] text-fg">
          {title}
        </h2>
        {intro && <p className="mt-3 text-body text-fg-2">{intro}</p>}
      </header>
      <div className="mt-8 space-y-6">{children}</div>
    </section>
  )
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener nofollow"
      className="underline decoration-border-strong underline-offset-2 hover:text-fg"
    >
      {children}
    </a>
  )
}

function List({ items, mark }: { items: string[]; mark: 'do' | 'avoid' }) {
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it} className="flex gap-2.5 text-small leading-relaxed text-fg-2">
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-caption font-bold ${
              mark === 'do' ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'
            }`}
          >
            {mark === 'do' ? '✓' : '×'}
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

function RoundCard({
  r,
  n,
  total,
  slug,
  inLoops,
  nFull,
  official,
}: {
  official: string
  r: TipRound
  n: number
  total: number
  slug: string
  inLoops: number
  nFull: number
}) {
  return (
    <article
      id={`r-${r.id}`}
      aria-labelledby={`r-${r.id}-t`}
      className="scroll-mt-36 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-7"
    >
      <header>
        <div className={`${kicker} text-fg-3`}>
          Card {n} of {total} · {r.minutes}
          {inLoops > 0 ? ` · in ${inLoops} of ${nFull} complete loops` : ''}
        </div>
        <h3 id={`r-${r.id}-t`} className="mt-2 text-h3 font-bold text-fg">
          {r.name}
        </h3>
        <p className="mt-3 max-w-[68ch] text-body leading-relaxed text-fg">
          <span className="font-semibold">What it tests: </span>
          {r.tests}
        </p>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <div className={`${kicker} mb-3 text-success`}>Do</div>
          <List items={r.doThis} mark="do" />
        </div>
        <div>
          <div className={`${kicker} mb-3 text-danger`}>Avoid</div>
          <List items={r.avoid} mark="avoid" />
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-muted/60 p-4 md:p-5">
        <div className={`${kicker} text-fg-3`}>The opening · our example</div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-surface p-4 ring-1 ring-border">
            <div className="text-caption font-semibold text-danger">Weak</div>
            <p className="mt-1.5 text-small leading-relaxed text-fg-2">{r.weak}</p>
          </div>
          <div className="rounded-2xl bg-surface p-4 ring-1 ring-signal/30">
            <div className="text-caption font-semibold text-signal-strong">Strong</div>
            <p className="mt-1.5 text-small leading-relaxed text-fg">{r.strong}</p>
          </div>
        </div>
        <p className="mt-3 text-small leading-relaxed text-fg-2">
          <span className="font-semibold text-fg">Why it scores: </span>
          {r.why}
        </p>
      </div>

      {r.evidence.length > 0 && (
        <div className="mt-6">
          <div className={`${kicker} text-fg-3`}>In their own words</div>
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {r.evidence.map((e) => (
              <li key={e.quote} className="border-t border-border pt-3">
                <p className="text-body italic leading-relaxed text-fg">“{e.quote}”</p>
                <p className="mt-1.5 text-caption text-fg-3">
                  {e.official ? official : e.who} · <Ext href={e.src.url}>{e.src.label}</Ext>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 grid items-start gap-4 md:grid-cols-[1fr_auto]">
        <SelfScore slug={slug} round={r.id} items={r.selfCheck} />
        {r.practice && (
          <Link
            href={r.practice.href}
            className="group inline-flex min-h-11 items-center gap-2 self-end rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            Practise: {r.practice.label}
            <ArrowRightIcon className="h-4 w-4 shrink-0 text-fg-3 transition-transform duration-fast group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </article>
  )
}

export default function InterviewTipsPage({ hub, t }: { hub: RoleHub; t: RoleInterviewTips }) {
  const st = tipStats(t)
  const url = `${SITE}${interviewTipsPath(hub.slug)}`
  const shareOf = Object.fromEntries(st.share.map((s) => [s.type, s.loops]))
  const counted = st.share.filter((s) => s.loops > 0)
  const top = [...counted].sort((a, b) => b.loops - a.loops)[0]
  const tops = counted.filter((x) => x.loops === top.loops)
  const faqs = t.faqs.map((f) => ({ q: f.q, a: fillTips(t, f.a) }))

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: t.h1,
      description: fillTips(t, t.metaDescription),
      url,
      dateModified: t.checked,
      about: { '@type': 'Occupation', name: hub.roleName },
      author: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
      publisher: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: hub.roleName, item: `${SITE}/${hub.slug}` },
        { '@type': 'ListItem', position: 3, name: 'Interview tips', item: url },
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
            <span className="text-fg-2">Interview tips</span>
          </nav>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <header className="lg:col-span-7">
              <div className={`${kicker} text-signal`}>
                {fillTips(t, t.kicker)} · Updated {fmtDate(t.checked)}
              </div>
              <h1 className="mt-4 text-h1 font-bold text-fg md:text-display">{t.h1}</h1>
              <div className="lc-answer mt-6 rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-7">
                <div className={`${kicker} text-signal`}>The short answer</div>
                <p className="speakable-direct-answer mt-2 text-body leading-relaxed text-fg md:text-body-lg">
                  {fillTips(t, t.directAnswer)}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-start gap-3">
                <MockInterviewButton role={hub.roleName} />
                <a
                  href="#rounds"
                  className="inline-flex h-12 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong hover:bg-muted"
                >
                  Tips for each round
                </a>
              </div>
            </header>
            <div className="lc-rise lg:col-span-5 lg:pt-2" style={{ animationDelay: '120ms' }}>
              <PracticeDeck cards={deckFor(hub, 8)} title={`${hub.shortName} warm-up`} compact />
            </div>
          </div>
          <div className="mt-8">
            <KitStrip hub={hub} current="interview-tips" />
          </div>
        </div>

        <div className={container}>
          <StatRow
            stats={[
              {
                label: 'Interview loops mapped',
                value: String(st.nLoops),
                sub: `${st.nReported} reported by candidates, ${st.nOfficial} ${t.copy.officialSub}`,
              },
              {
                label: 'Companies',
                value: String(st.nCompanies),
                sub: st.companies.join(', '),
              },
              {
                label: 'Rounds in a complete loop',
                value: `${st.minRounds}–${st.maxRounds}`,
                sub: `median ${st.medRounds}, ${t.copy.roundsIncl} (${st.nFull} complete loops)`,
              },
              {
                label: 'Newest report',
                value: st.newestLabel,
                sub: st.newest ? `${st.newest.company}, ${st.newest.level}` : '',
              },
            ]}
          />

          <Figure
            label="The usual order · from the loops below"
            title={t.copy.flow.title}
            sub={t.copy.flow.sub}
            source={t.copy.flow.source}
            updated={`opened ${fmtDate(t.checked)}`}
          >
            <Flow steps={t.copy.flow.steps} />
          </Figure>

          <Figure
            label={`Round types · ${st.nFull} complete loops · ${st.nCompanies} companies`}
            title={`${tops.map((x) => x.label).join(' and ')} show${tops.length === 1 ? 's' : ''} up in ${top.loops === st.nFull ? 'all' : top.loops + ' of'} ${st.nFull} complete loops${t.copy.chartTail ?? `; prepare ${tops.length === 1 ? 'it' : 'them'} first`}`}
            sub="How many of the complete loops we mapped include each round type. Partial loops (a company page, or a review that lists only the first round) are not counted."
            source={[
              {
                label: t.copy.chartSourceLabel,
                url: '#loops',
              },
            ]}
            updated={`Counted from the page data, ${fmtDate(t.checked)}`}
            table={{
              head: ['Round type', `Complete loops that include it (of ${st.nFull})`],
              rows: st.share.map((s) => [s.label, s.loops]),
            }}
            note={t.copy.chartNote}
          >
            <BarList
              rows={st.share.map((s) => ({
                label: s.label,
                value: s.loops,
                display: `${s.loops} of ${st.nFull}`,
                href: `#r-${t.rounds.find((r) => r.type === s.type)?.id ?? s.type}`,
              }))}
              max={st.nFull}
            />
          </Figure>

          <nav
            aria-label="Rounds on this page"
            className="sticky top-16 z-20 -mx-5 border-b border-border bg-bg/95 px-5 py-2 md:-mx-8 md:px-8"
          >
            <ol className="flex gap-2 overflow-x-auto">
              {t.rounds.map((r) => (
                <li key={r.id} className="shrink-0">
                  <a
                    href={`#r-${r.id}`}
                    className="inline-flex min-h-11 items-center rounded-full px-4 text-small text-fg-2 ring-1 ring-inset ring-border hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    {r.short}
                  </a>
                </li>
              ))}
              <li className="shrink-0">
                <a
                  href="#week"
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-small text-fg-2 ring-1 ring-inset ring-border hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  Interview week
                </a>
              </li>
            </ol>
          </nav>

          <Section
            id="rounds"
            meta={`${t.rounds.length} rounds · do, avoid, weak vs strong`}
            title="Tips for each round"
            intro="Each card says what the round is scored on, in the company’s words where it publishes them, what to do and avoid, and how a weak and a strong answer start. Answer out loud, then tick what your answer did."
          >
            {t.rounds.map((r, i) => (
              <RoundCard
                key={r.id}
                r={r}
                n={i + 1}
                total={t.rounds.length}
                slug={hub.slug}
                inLoops={shareOf[r.type] ?? 0}
                nFull={st.nFull}
                official={t.copy.officialLabel}
              />
            ))}
          </Section>

          <Section
            id="moves"
            meta="Weak vs strong · the pattern across rounds"
            title={t.copy.movesTitle}
            intro="Read across a row: the weak habit and the strong one are the same in every round, only the material changes."
          >
            <CompareTable
              label={t.copy.movesLabel}
              corner="Moment in the answer"
              columns={[{ name: 'Weak move' }, { name: 'Strong move', featured: true }]}
              rows={t.copy.moves.map((m) => ({
                label: m.label,
                cells: [m.weak, { v: m.strong, best: true }],
              }))}
              caption={
                <>
                  From the reports on this page and hiring writing:{' '}
                  {t.copy.movesSources.map((x, i) => (
                    <span key={x.url}>
                      {i > 0 && ', '}
                      <Ext href={x.url}>{x.label}</Ext>
                    </span>
                  ))}{' '}
                  (opened {fmtDate(t.checked)})
                </>
              }
            />
            <Insight title={t.copy.insight.title}>{fillTips(t, t.copy.insight.body)}</Insight>
          </Section>

          <Section
            id="loops"
            meta={`${st.nLoops} loops · ${st.nReported} reported · ${st.nOfficial} official`}
            title="What each company’s loop looked like"
            intro={t.copy.loopsIntro}
          >
            <p className="text-caption text-fg-3 md:hidden">
              Swipe the table sideways to see dates and sources →
            </p>
            <div
              className="overflow-x-auto rounded-2xl bg-surface ring-1 ring-border"
              role="region"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              aria-label={t.copy.loopsAria}
            >
              <table className="w-full min-w-[640px] text-left text-small">
                <thead className="bg-sun-soft text-fg">
                  <tr>
                    <th scope="col" className="sticky left-0 bg-sun-soft px-4 py-2.5 font-bold">
                      Company
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-bold">
                      Rounds, in order
                    </th>
                    <th scope="col" className="whitespace-nowrap px-4 py-2.5 font-bold">
                      When · source
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {t.loops.map((l) => (
                    <tr key={l.src.url + l.level + l.when} className="align-top">
                      <th
                        scope="row"
                        className="sticky left-0 bg-surface px-4 py-3 font-medium text-fg"
                      >
                        {l.company}
                        <span className="block text-caption font-normal text-fg-3">{l.level}</span>
                      </th>
                      <td className="px-4 py-3 text-fg-2">
                        <ol className="list-decimal space-y-0.5 pl-4">
                          {l.rounds.map((r) => (
                            <li key={r.name}>
                              {r.name}
                              {r.minutes ? ` (${r.minutes} min)` : ''}
                            </li>
                          ))}
                        </ol>
                        {l.partial && (
                          <span className="mt-1 block text-caption text-fg-3">
                            Partial list; not counted in the chart.
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-caption text-fg-3">
                        {l.when}
                        <span className="block">
                          {l.kind === 'official' ? 'Company page: ' : 'Reported: '}
                          <Ext href={l.src.url}>{l.src.label.split(',')[0]}</Ext>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="india" meta={t.copy.indiaMeta} title="If you are interviewing in India">
            <div className="grid gap-4 md:grid-cols-2">
              {t.india.map((x) => (
                <div
                  key={x.title}
                  className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border"
                >
                  <h3 className="text-h4 font-bold text-fg">{x.title}</h3>
                  <p className="mt-2 text-small leading-relaxed text-fg-2">{x.body}</p>
                  {x.src && (
                    <p className="mt-2 text-caption text-fg-3">
                      Source: <Ext href={x.src.url}>{x.src.label}</Ext>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Section>

          <Section
            id="decide"
            meta="Decision · where to spend your prep"
            title="What to prepare first, by where you are"
          >
            <div className="space-y-3 md:hidden">
              {t.decision.map((d) => (
                <div
                  key={d.you}
                  className="rounded-3xl bg-surface p-4 shadow-lift ring-1 ring-border"
                >
                  <div className="text-small font-semibold text-fg">{d.you}</div>
                  <p className="mt-2 text-small text-fg-2">
                    <span className="font-medium text-fg">Focus: </span>
                    {d.focus}
                  </p>
                  <p className="mt-1 text-small text-fg-2">
                    <span className="font-medium text-fg">First step: </span>
                    {d.firstStep}
                  </p>
                  <p className="mt-1 text-caption text-fg-3">Effort: {d.effort}</p>
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto rounded-2xl bg-surface ring-1 ring-border md:block">
              <table className="w-full text-left text-small">
                <thead className="bg-sun-soft text-fg">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-bold">
                      If you are…
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-bold">
                      Focus on
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-bold">
                      First step this week
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-bold">
                      Effort
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {t.decision.map((d) => (
                    <tr key={d.you} className="align-top">
                      <th scope="row" className="px-4 py-3 font-medium text-fg">
                        {d.you}
                      </th>
                      <td className="px-4 py-3 text-fg-2">{d.focus}</td>
                      <td className="px-4 py-3 text-fg-2">{d.firstStep}</td>
                      <td className="px-4 py-3 text-fg-2">{d.effort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section
            id="week"
            meta="Checklist · saved in this browser · no login"
            title="Your interview week"
            intro="Tick as you go. Ticks stay on this device; nothing is sent anywhere."
          >
            <WeekChecklist slug={hub.slug} groups={t.week} />
          </Section>

          <Section id="next" meta="Next step" title="Now say it out loud">
            <p className="max-w-[68ch] text-body text-fg-2">
              Reading tips does not change how you sound under time pressure. Pick your weakest
              round from the chart above, answer two questions out loud in a mock interview, and
              score them with that round’s checklist.
            </p>
            <div className="flex flex-wrap items-start gap-3">
              <MockInterviewButton role={hub.roleName} />
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                {
                  href: `/${hub.slug}#questions`,
                  label: `${hub.shortName} interview questions with model answers`,
                },
                ...(ROLE_KITS[hub.slug]
                  ? [
                      {
                        href: `/${hub.slug}/resume`,
                        label: `${hub.shortName} resume (CV) + Word template`,
                      },
                    ]
                  : []),
                ...(ROLE_SALARIES[hub.slug]
                  ? [
                      {
                        href: `/${hub.slug}/salary`,
                        label: `${hub.shortName} salary, by level and city`,
                      },
                    ]
                  : []),
                ...(t.copy.altLinks ?? []),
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
          </Section>

          <section
            id="faq"
            aria-labelledby="faq-t"
            className="scroll-mt-32 border-t border-border py-12 md:py-16"
          >
            <h2 id="faq-t" className="text-h2 font-bold tracking-[-0.02em] text-fg">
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
                      className="mt-0.5 text-fg-3 transition-transform duration-base group-open:rotate-45"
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
          </section>

          <section
            id="sources"
            aria-labelledby="sources-t"
            className="border-t border-border pb-16 pt-12"
          >
            <h2 id="sources-t" className="text-h3 font-bold text-fg">
              Sources (all opened {fmtDate(t.checked)})
            </h2>
            <ol className="mt-4 grid list-decimal gap-1.5 pl-5 text-small text-fg-2 md:grid-cols-2">
              {t.sources.map((s) => (
                <li key={s.url}>
                  <Ext href={s.url}>{s.label}</Ext>
                </li>
              ))}
            </ol>
            <p className="mt-4 max-w-[68ch] text-caption text-fg-3">
              Weak and strong openings are examples we wrote; people, products and numbers in them
              are illustrative. Quotes are copied from the linked pages and kept under 25 words.
              Round labels such as “{roundLabel(t, t.rounds[t.rounds.length - 1].type)}” are our
              grouping of the names each company uses. See also the{' '}
              <Link href={`/${hub.slug}`} className={link}>
                {hub.roleName} interview guide
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </DomainLayout>
  )
}
