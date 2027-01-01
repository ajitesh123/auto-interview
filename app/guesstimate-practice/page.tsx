import type { Metadata } from 'next'
import VideoShelf from '@/components/videos/VideoShelf'
import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import GuesstimatePractice from '@/components/guesstimate/GuesstimatePractice'
import { BarList, Figure, Flow, Insight, PullQuote } from '@/components/viz'
import {
  bySlug,
  compute,
  defaults,
  fmtCount,
  gapWords,
  PROMPTS,
  ratio,
  answerText,
} from '@/data/guesstimate/engine'

const PAGE_URL = 'https://www.autointerviewai.com/guesstimate-practice'
const UPDATED = '2026-12-02'
const TITLE = 'Guesstimate Questions with Answers: Free Practice Tool'
const DESC =
  'Practise 9 guesstimate questions (ATMs, petrol pumps, UPI, flights, smartphones): change each assumption, see the maths, then check it against RBI, IDC, PIB and BLS numbers.'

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
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const chip =
  'inline-flex min-h-8 items-center rounded-full bg-surface px-3 text-caption font-semibold text-fg-2 ring-1 ring-border'
const link =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'

/* ---------- worked numbers, all from the engine ---------- */
const ATM = bySlug('atms-india')!
const ATM_V = defaults(ATM)
const ATM_R = compute(ATM, ATM_V)
const CAPS = [100, 150, 200, 300]
const CAP_ROWS = CAPS.map((c) => ({ c, est: compute(ATM, { ...ATM_V, cap: c }).estimate }))
const CAP_HI = CAP_ROWS[0].est
const CAP_LO = CAP_ROWS[CAP_ROWS.length - 1].est

const BAIN = 'https://www.bain.com/careers/hiring-process/case-interview/'
const HTCI = 'https://www.hackingthecaseinterview.com/pages/market-sizing'

/** Guesstimates candidates reported, with where they said it. Opened 2 Dec 2026. */
const REPORTED: { q: string; who: string; date: string; label: string; url: string }[] = [
  {
    q: 'How many planes would take off from IGI airport?',
    who: 'ZS Associates · Decision Analytics Associate',
    date: 'Feb 2026',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.com/Interview/ZS-Associates-Interview-E115506-RVW19962178.htm',
  },
  {
    q: 'Market sizing of toothpaste products.',
    who: 'Bain & Company · Senior Associate, Gurgaon',
    date: 'Aug 2025',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.co.in/Interview/Bain-and-Company-Interview-E3752-RVW95924736.htm',
  },
  {
    q: 'Guesstimate the number of ATMs in Mumbai.',
    who: 'Mastercard · Associate Consultant, Mumbai',
    date: 'Jun 2025',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.com/Interview/Mastercard-Interview-E3677-RVW98097137.htm',
  },
  {
    q: 'Gauge the total number of baby diapers sold in India in 1 year.',
    who: 'BCG · Research Associate, Bengaluru',
    date: 'Dec 2024',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.com/Interview/Boston-Consulting-Group-Interview-E3879-RVW15361438.htm',
  },
  {
    q: 'Estimate the number of guitar teaching centres in India.',
    who: 'McKinsey & Company · Junior Research Analyst',
    date: 'Jun 2022',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.ie/Interview/McKinsey-and-Company-Interview-E2893-RVW65040516.htm',
  },
  {
    q: 'Washing powder used per day in India.',
    who: 'Flipkart · Associate Business Analyst',
    date: 'Jan 2019',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.com/Interview/Flipkart-Interview-E300494-RVW24063560.htm',
  },
  {
    q: 'Estimate the number of white cars in Bangalore, and the yearly revenue from selling them.',
    who: 'ZS Associates · Decision Analytics Associate',
    date: 'Apr 2018',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.com/Interview/ZS-Associates-Interview-E115506-RVW19962178.htm',
  },
  {
    q: 'Estimate the number of fitness tracking devices sold in Gurugram in October.',
    who: 'BCG · Associate Researcher, New Delhi',
    date: 'Jun 2017',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.com/Interview/Boston-Consulting-Group-Interview-E3879-RVW15361438.htm',
  },
  {
    q: 'How many gas stations are there in the UK?',
    who: 'Google · Product Manager',
    date: 'Jun 2011',
    label: 'Glassdoor',
    url: 'https://www.glassdoor.com.hk/Interview/Google-Interview-E9079-RVW988787.htm',
  },
]

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is a guesstimate question?',
    a: 'A question that asks you to estimate a number you cannot know exactly, such as the ATMs in India or the flights that take off from Delhi in a day, using a structure and assumptions you say out loud. Consulting, product, analytics and some finance interviews use them to see how you break a problem down and do maths under pressure.',
  },
  {
    q: 'How accurate does a guesstimate need to be?',
    a: 'Interviewers score the structure, the assumptions and the arithmetic, not closeness to a true number; Bain says it is “not looking for a single right answer”. As a practice target, we treat within 2× of the published number as a sound estimate and within 25% as very close. A miss of more than 5× usually means a missing segment or a unit error.',
  },
  {
    q: 'Should I use top-down or bottom-up?',
    a: 'Use the one with fewer, safer assumptions, then check with the other if you have time. Top-down starts from population and filters down (people × share × frequency). Bottom-up starts from supply (stores × customers per store, or machines × capacity). In the ATM question, demand gives you withdrawals a day and capacity per machine turns that into ATMs.',
  },
  {
    q: 'How long should a guesstimate take?',
    a: 'Usually a few minutes inside a longer interview: about a minute to clarify and lay out the structure, then the numbers and a sanity check. The tool’s 3-minute timer is a practice target, not a firm rule.',
  },
  {
    q: 'Can I use real statistics I remember?',
    a: 'Yes, and say where they come from (“India has about 145 crore people”). Use round numbers that make the maths easy, and tell the interviewer you are rounding. Do not pretend to remember a figure you are unsure of; state it as an assumption instead.',
  },
  {
    q: 'How do I sanity-check a guesstimate?',
    a: 'Solve it a second way (demand and supply), compare it with something you know (per person, per city, per rupee), or ask what would have to be true for the answer to be right. The tool’s “what each assumption would need to be” table does the last one for you after you check your number.',
  },
  {
    q: 'Are guesstimates asked in product manager and analyst interviews?',
    a: 'Yes. Indian PM loops (for example Flipkart’s APM campus process) and analytics firms such as ZS include them, and the questions on this page come from consulting, analytics, product and payments roles. Our role guides list more, with sources.',
  },
]

function Section({
  id,
  meta,
  title,
  intro,
  lead,
  children,
}: {
  id: string
  meta: string
  title: string
  intro?: ReactNode
  /** The tool section: sits right under the hero, so its heading stays small. */
  lead?: boolean
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-t`}
      className={`scroll-mt-28 ${lead ? 'pb-10 pt-6 md:pb-14' : 'py-10 md:py-14'}`}
    >
      <header className="max-w-2xl">
        <p className={`${kicker} text-signal`}>{meta}</p>
        <h2
          id={`${id}-t`}
          className={`mt-2 font-bold tracking-[-0.02em] text-fg ${lead ? 'text-h3' : 'text-h2'}`}
        >
          {title}
        </h2>
        {intro && (
          <p className={`mt-2 text-fg-2 ${lead ? 'text-small' : 'text-body-lg'}`}>{intro}</p>
        )}
      </header>
      <div className={`${lead ? 'mt-5' : 'mt-6'} space-y-6`}>{children}</div>
    </section>
  )
}

function P({ children }: { children: ReactNode }) {
  return <p className="max-w-prose text-body text-fg-2 md:text-prose">{children}</p>
}

const SECTIONS = [
  { id: 'practice', label: 'Practise' },
  { id: 'method', label: 'The method' },
  { id: 'one-assumption', label: 'One assumption' },
  { id: 'answers', label: 'Answer key' },
  { id: 'reported', label: 'Asked at' },
  { id: 'faq', label: 'FAQ' },
]

export default function GuesstimatePracticePage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Guesstimate practice tool',
      url: PAGE_URL,
      description: DESC,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any (runs in the browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      dateModified: UPDATED,
      publisher: {
        '@type': 'Organization',
        name: 'Auto Interview AI',
        url: 'https://www.autointerviewai.com',
        parentOrganization: {
          '@type': 'Organization',
          name: 'Tough Tongue AI',
          url: 'https://www.toughtongueai.com',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autointerviewai.com' },
        { '@type': 'ListItem', position: 2, name: 'Guesstimate practice', item: PAGE_URL },
      ],
    },
  ]

  return (
    <DomainLayout currentPath="/guesstimate-practice">
      <div className="bg-bg text-fg">
        {schema.map((s, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))}

        {/* ---------- Hero: short, the tool comes right after ---------- */}
        <div className={`${container} pt-8 md:pt-12`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-caption text-fg-3">
            <Link href="/" className="hover:text-fg">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg-2">Guesstimate practice</span>
          </nav>
          <header className="mt-6 max-w-3xl">
            <p className={`${kicker} text-signal`}>Free tool · Updated 2 Dec 2026</p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              Guesstimate questions with answers you can check
            </h1>
            <p className="mt-3 max-w-2xl text-body-lg text-fg-2">
              Pick a question, change each assumption and check your number against the real one.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {[`${PROMPTS.length} questions`, 'No login', 'Saved on this device'].map((c) => (
                <li key={c} className={chip}>
                  {c}
                </li>
              ))}
            </ul>
          </header>
        </div>

        <div className={container}>
          <Section
            lead
            id="practice"
            meta={`The tool · ${PROMPTS.length} questions · about 3 minutes each`}
            title="Build your estimate, then check it"
            intro="Facts load filled; the guesses are yours. Type the number you would say in the room and the working updates as you type. Then check it against the published figure."
          >
            <GuesstimatePractice />
            <div className="lc-rules-wrap mt-8">
              <div className={`${kicker} text-signal-ink`}>In short</div>
              <p className="mt-3 max-w-prose text-body text-fg-2">
                A guesstimate is a number you build from assumptions you say out loud: people ×
                share × how often, divided by what one unit can serve. Pick a question, change each
                assumption, watch the maths, then check your number against the one RBI, IDC or the
                government published.
              </p>
              <ul className="lc-rules mt-3">
                <li>
                  <strong className="font-semibold">The method:</strong> clarify the scope, write
                  the formula, state round assumptions, do the maths out loud, then sanity-check
                  from a second angle.
                </li>
                <li>
                  <strong className="font-semibold">What is scored:</strong> structure and
                  reasoning, not the exact number. Bain says it is “not looking for a single right
                  answer”.
                </li>
                <li>
                  <strong className="font-semibold">What is different here:</strong> each question
                  has a published answer (RBI, IDC, PIB, BLS, company results), and after you check,
                  the tool shows the value each assumption would need to match it, and which are
                  plausible.
                </li>
              </ul>
            </div>
          </Section>

          {/* ---------- After the tool: how it works + jump list ---------- */}
          <div className="grid gap-5 pb-4 lg:grid-cols-12">
            <aside
              aria-label="Worked example"
              className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-8 lg:col-span-7"
            >
              <div className={`${kicker} text-fg-3`}>Worked example · {ATM.q}</div>
              <ol className="mt-4 space-y-1.5 text-small text-fg-2">
                <li>145 crore people × 72% adults × 80% with a debit card</li>
                <li>× 1.5 withdrawals a month ÷ 30 days</li>
                <li>÷ 150 withdrawals one ATM handles a day</li>
              </ol>
              <dl className="mt-4 space-y-3">
                {[
                  ['Estimate', ATM_R.estimate, true],
                  [`RBI, ${ATM.answer.asOf}`, ATM.answer.value, false],
                ].map(([t, v, mine]) => (
                  <div key={String(t)}>
                    <dt className="flex items-baseline justify-between gap-3 text-small text-fg-2">
                      {t}
                      <span className="font-semibold tabular-nums text-fg">
                        {fmtCount(Number(v))} ATMs
                      </span>
                    </dt>
                    <dd className="mt-1.5 h-3 overflow-hidden rounded-full bg-muted">
                      <span
                        className={`block h-full rounded-full ${mine ? 'bg-signal' : 'bg-fg-3/50'}`}
                        style={{
                          width: `${(Number(v) / Math.max(ATM_R.estimate, ATM.answer.value)) * 100}%`,
                        }}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-small text-fg-2">
                {gapWords(ratio(ATM, ATM_V))[0].toUpperCase() +
                  gapWords(ratio(ATM, ATM_V)).slice(1)}{' '}
                with our assumptions, picked knowing the RBI number. In the tool yours start blank,
                and after you check it shows which ones could plausibly explain the gap.
              </p>
            </aside>
            <nav
              aria-label="On this page"
              className="min-w-0 rounded-3xl bg-sun-soft p-5 sm:p-8 lg:col-span-5"
            >
              <p className={`${kicker} text-sun-ink`}>On this page</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SECTIONS.map((x) => (
                  <li key={x.id}>
                    <a
                      href={`#${x.id}`}
                      className="inline-flex min-h-11 items-center rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-border-strong transition-colors duration-fast hover:bg-muted"
                    >
                      {x.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Section
            id="method"
            meta="How to answer · the steps interviewers listen for"
            title="Six steps, out loud, in this order"
            intro="Firms say they are watching how you think. Make every step audible, and round numbers so the maths stays easy to follow."
          >
            <Flow
              label="A guesstimate answer"
              steps={[
                {
                  title: 'Clarify',
                  body: 'Pin the scope: which geography, which time period, what counts (ATMs only, or cash recyclers too?).',
                },
                {
                  title: 'Structure',
                  body: 'Say the formula before any number: people × share × frequency ÷ capacity. Split segments that behave differently.',
                },
                {
                  title: 'Assume',
                  body: 'One round number per box, each with a reason. “About 72% are adults” beats “let’s say 0.7183”.',
                },
                {
                  title: 'Compute',
                  body: 'Do the maths out loud with zeros you can track: lakh and crore, or millions.',
                },
                {
                  title: 'Sanity-check',
                  body: 'Try a second angle (supply vs demand, per person) and name the assumption you trust least.',
                },
                {
                  title: 'Answer',
                  body: 'Give one number with its unit, a range if you like, and what would move it most.',
                },
              ]}
            />
            <PullQuote name="Bain & Company" source="Case interview preparation" href={BAIN}>
              We’re not looking for a single right answer; we’re looking for how you think,
              structure problems, and build on ideas as the conversation evolves.
            </PullQuote>
            <P>
              Bain’s guide also asks candidates to “share your reasoning and calculations, even if
              you’re unsure.” The market-sizing guide at Hacking the Case Interview puts the last
              step bluntly: “Never present a final number you have not sanity checked” (
              <a href={HTCI} target="_blank" rel="noopener" className={link}>
                source
              </a>
              ).
            </P>
          </Section>

          <Section
            id="one-assumption"
            meta="Worked example · ATMs in India · our assumptions"
            title={`One assumption moves the ATM answer from ${fmtCount(CAP_LO)} to ${fmtCount(CAP_HI)}`}
            intro="Keep everything else fixed (145 crore people, 72% adults, 80% with a debit card, 1.5 withdrawals a month) and change only how many withdrawals one machine handles in a day."
          >
            <Figure
              label="Estimated ATMs in India · by withdrawals per ATM a day"
              title={`At 150 a day the estimate is ${fmtCount(ATM_R.estimate)}; RBI counted ${fmtCount(ATM.answer.value)} in ${ATM.answer.asOf}`}
              source={[{ label: ATM.answer.src.label, url: ATM.answer.src.url }]}
              updated="Dec 2026"
              note="Estimates computed by this page’s engine from the assumptions stated above; the RBI row is the published count of ATMs and cash recyclers."
              table={{
                head: ['Withdrawals per ATM a day', 'Estimated ATMs'],
                rows: [
                  ...CAP_ROWS.map((r) => [String(r.c), fmtCount(r.est)]),
                  ['RBI count (published)', fmtCount(ATM.answer.value)],
                ],
              }}
            >
              <BarList
                emphasis
                sort={false}
                rows={[
                  ...CAP_ROWS.map((r) => ({
                    label: `${r.c} a day`,
                    value: r.est,
                    display: fmtCount(r.est),
                  })),
                  {
                    label: `RBI, ${ATM.answer.asOf}`,
                    value: ATM.answer.value,
                    display: fmtCount(ATM.answer.value),
                    highlight: true,
                  },
                ]}
              />
            </Figure>
            <Insight title="So spend your time on the capacity box">
              A 3× change in one assumption gives a 3× change in the answer. Population and the
              share of adults are facts you can recall; machine capacity is a real guess. Say why
              you picked it (“one withdrawal every five or six minutes, about 14 busy hours”) and
              offer a range. That is the habit interviewers reward.
            </Insight>
          </Section>

          <Section
            id="answers"
            meta={`Answer key · ${PROMPTS.length} published numbers · opened 2 Dec 2026`}
            title="The published numbers behind the tool"
            intro="Use them after you have tried the question, not before. Where we could not open the publisher’s own page, the source is a news report quoting it, and we say so."
          >
            <div
              className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
              role="region"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              aria-label="Published answers to the practice questions"
            >
              <table className="w-full min-w-[640px] text-small tabular-nums">
                <thead className="bg-muted text-left text-fg-2">
                  <tr>
                    <th scope="col" className="sticky left-0 bg-muted px-4 py-3 font-medium">
                      Question
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Published number
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      As of
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Source
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PROMPTS.map((p) => (
                    <tr key={p.slug} className="border-t border-border align-top">
                      <th
                        scope="row"
                        className="sticky left-0 bg-surface px-4 py-3 text-left font-medium text-fg"
                      >
                        {p.q}
                      </th>
                      <td className="px-4 py-3 text-fg">
                        {answerText(p)} {p.unit}
                        {p.answer.derived && (
                          <span className="block text-caption text-fg-3">{p.answer.derived}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-fg-2">{p.answer.asOf}</td>
                      <td className="px-4 py-3 text-fg-2">
                        <a href={p.answer.src.url} target="_blank" rel="noopener" className={link}>
                          {p.answer.src.label}
                        </a>
                        {!p.answer.primary && (
                          <span className="block text-caption text-fg-3">
                            News report quoting the publisher
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-caption text-fg-3 md:hidden">Swipe the table sideways →</p>
            <P>
              Two of these are not quite the question, and saying so is part of a good answer. The
              flights figure is a record day (23 Nov 2025), not an average one. The Chicago figure
              counts all musical instrument repairers and tuners on payrolls, and leaves out the
              self-employed, so the true number of piano tuners could be higher or lower.
            </P>
          </Section>

          <Section
            id="reported"
            meta={`Asked in real interviews · ${REPORTED.length} reports · each linked`}
            title="Guesstimates candidates say they were asked"
            intro="From interview reviews on Glassdoor, newest first. Practise them with the same steps; most have no published answer, so the sanity check is your second method."
          >
            <ul className="divide-y divide-border rounded-3xl bg-surface ring-1 ring-border">
              {REPORTED.map((r) => (
                <li key={r.q} className="px-5 py-4">
                  <p className="text-body font-medium text-fg">{r.q}</p>
                  <p className="mt-1 text-small text-fg-2">
                    {r.who} · {r.date} ·{' '}
                    <a href={r.url} target="_blank" rel="noopener" className={link}>
                      {r.label}
                    </a>
                  </p>
                </li>
              ))}
            </ul>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                [
                  '/management-consultant#q-guesstimates',
                  'Consulting',
                  '8 reported guesstimates, worked',
                ],
                ['/data-analyst#q-guesstimates-python', 'Data analyst', 'ZS guesstimates, worked'],
                [
                  '/product-manager#q-estimation-strategy',
                  'Product manager',
                  'Estimation and strategy questions',
                ],
              ].map(([href, k, t]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-3xl bg-surface px-5 py-4 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className={`block ${kicker} text-fg-3`}>Role guide · {k}</span>
                  <span className="mt-1 block text-h4 font-bold text-fg">{t}</span>
                </Link>
              ))}
            </div>
          </Section>

          <Section id="faq" meta={`FAQ · ${FAQ.length} questions people ask`} title="Quick answers">
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-3xl bg-surface ring-1 ring-border"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-fg [&::-webkit-details-marker]:hidden">
                    <h3 className="text-body font-medium">{f.q}</h3>
                    <span
                      aria-hidden="true"
                      className="text-fg-3 transition-transform duration-base group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <p className="max-w-prose px-5 pb-5 text-body text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['/interview-prep-plan', 'Interview in 2 weeks?', 'Build a day-by-day prep plan'],
                ['/management-consultant', 'Consulting', 'The full consulting interview guide'],
                ['/star-method', 'The fit round', 'Build STAR answers'],
              ].map(([href, k, t]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-3xl bg-surface px-5 py-4 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className={`block ${kicker} text-fg-3`}>Up next · {k}</span>
                  <span className="mt-1 block text-h4 font-bold text-fg">{t}</span>
                </Link>
              ))}
            </div>
            <p className="max-w-prose text-caption text-fg-3">
              Sources (opened 2 Dec 2026):{' '}
              {PROMPTS.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && '; '}
                  <a href={p.answer.src.url} target="_blank" rel="noopener" className={link}>
                    {p.answer.src.label}
                  </a>
                </span>
              ))}
              {PROMPTS.filter((p) => p.answer.also).map((p) => (
                <span key={`${p.slug}-also`}>
                  ;{' '}
                  <a href={p.answer.also!.src.url} target="_blank" rel="noopener" className={link}>
                    {p.answer.also!.src.label}
                  </a>
                </span>
              ))}
              ;{' '}
              <a href={BAIN} target="_blank" rel="noopener" className={link}>
                Bain, case interview preparation
              </a>
              ;{' '}
              <a href={HTCI} target="_blank" rel="noopener" className={link}>
                Hacking the Case Interview, market sizing
              </a>
              ; interview reports on Glassdoor, linked beside each question. Worked-example
              assumptions and plausible ranges in the tool are ours, written to show the method;
              they are not published figures.
            </p>
          </Section>
        </div>

        <div className="mx-auto mt-16 max-w-page px-5 md:px-8">
          <VideoShelf shelf="guesstimate" />
        </div>

        <MockInterviewCTA
          title="Now say it out loud, to an interviewer who pushes back."
          body="A voice interviewer gives you a guesstimate, asks why you chose each number, and tells you what was clear and what was thin."
          questions={[
            'How many planes take off from Delhi airport in a day?',
            'Estimate the number of ATMs in Mumbai.',
            'Size the market for toothpaste in India.',
            'How many baby diapers are sold in India in a year?',
          ]}
        />
      </div>
    </DomainLayout>
  )
}
