import type { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import type { ReactNode } from 'react'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import StarBuilder from '@/components/starBuilder/StarBuilder'
import SplitBar from '@/components/starBuilder/SplitBar'
import { Figure, Flow, Insight, RangeList, StatRow } from '@/components/viz'
import { analyse, fmtTime, PARTS, TARGETS, DEFAULT_WPM } from '@/data/starMethod/engine'
import { AMAZON_LP_COUNT, COMPETENCIES, SAMPLES } from '@/data/starMethod/questions'

const PAGE_URL = 'https://www.autointerviewai.com/star-method'
const UPDATED = '2027-01-01'
const TITLE = 'STAR Method: Interview Questions, Examples, Free Builder'
const DESC =
  'What the STAR method is, 12 STAR interview questions, 3 full example answers, and a free builder that times your own answer out loud. No sign-up.'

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

const SRC = {
  mit: {
    label: 'MIT CAPD, The STAR method for behavioral interviews (updated 30 Aug 2023)',
    url: 'https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews',
  },
  umbc: {
    label: 'UMBC Career Center, STAR method',
    url: 'https://careers.umbc.edu/students/interview/questions/star/',
  },
  reading: {
    label: 'University of Reading Careers (updated 1 Aug 2023)',
    url: 'https://blogs.reading.ac.uk/careers/how-to-use-the-star-technique-in-a-graduate-job-interview',
  },
  amazon: {
    label: 'Amazon, Amazon interview guide (8 Apr 2025)',
    url: 'https://aboutamazon.com/news/workplace/amazon-interview-guide',
  },
  amazonLp: {
    label: 'Amazon, Leadership Principles',
    url: 'https://www.amazon.jobs/en/principles',
  },
  microsoft: {
    label: 'Microsoft Careers, Interview tips',
    url: 'https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips',
  },
  meta: {
    label: 'Meta Careers, Preparing for your software engineering interview (6 Oct 2022)',
    url: 'https://metacareers.com/life/preparing-for-your-software-engineering-interview-at-meta',
  },
  deloitte: {
    label: 'Deloitte US, Behavioral interview tips',
    url: 'https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips/behavioral-interview-tips.html',
  },
  ukcs: {
    label: 'UK Civil Service, Success Profiles: Civil Service Behaviours (updated 29 Jan 2025)',
    url: 'https://www.gov.uk/government/publications/success-profiles/success-profiles-civil-service-behaviours',
  },
  opm: {
    label: 'US OPM, How do I create structured interview questions?',
    url: 'https://www.opm.gov/frequently-asked-questions/assessment-policy-faq/structured-interviews/how-do-i-create-structured-interview-questions/',
  },
  opmPdf: {
    label: 'US OPM, Structured Interviews (PDF)',
    url: 'https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews.pdf',
  },
  sackett: {
    label: 'Sackett, Zhang, Berry & Lievens (2022), Journal of Applied Psychology 107(11)',
    url: 'https://ink.library.smu.edu.sg/lkcsb_research/6894',
  },
  yuan: {
    label: 'Yuan, Liberman & Cieri, Interspeech 2006 (speaking rate)',
    url: 'https://www.ldc.upenn.edu/sites/default/files/interspeech2006-towards-integrated-understanding.pdf',
  },
}

const WHO: { org: string; quote: string; src: { label: string; url: string } }[] = [
  {
    org: 'Amazon',
    quote:
      'The cornerstone of these interviews is the STAR method: situation, task, action, and result.',
    src: SRC.amazon,
  },
  {
    org: 'Microsoft',
    quote: 'We recommend you use the STAR(R) model when answering questions.',
    src: SRC.microsoft,
  },
  {
    org: 'Meta',
    quote: 'Use the S.T.A.R. (Situation, Task, Actions, Results) method …',
    src: SRC.meta,
  },
  {
    org: 'Deloitte (US)',
    quote: 'Structure your responses using the STAR method (situation, task, action, result) …',
    src: SRC.deloitte,
  },
  {
    org: 'UK Civil Service',
    quote:
      'consider using the STAR method which allows you to set the scene, show what and how you did and the overall outcome.',
    src: SRC.ukcs,
  },
  {
    org: 'US Office of Personnel Management (for interviewers)',
    quote:
      'Behavioral description interview questions ask applicants to describe a past behavior … based on the behavioral consistency principle that past behavior is the best predictor of future behavior.',
    src: SRC.opmPdf,
  },
]

// Weak vs strong: the same story, run through the same engine as the builder.
const STRONG = SAMPLES.find((s) => s.id === 'sample-analyst')!
const WEAK = SAMPLES.find((s) => s.id === 'sample-analyst-weak')!
const A_STRONG = analyse(STRONG, DEFAULT_WPM)
const A_WEAK = analyse(WEAK, DEFAULT_WPM)

// Three complete example answers. All fictional; the first is the builder's fresher sample, the
// other two are written for this page. Word counts and times come from the same engine.
const EXAMPLES: {
  who: string
  question: string
  why: string
  story: { s: string; t: string; a: string; r: string }
}[] = [
  {
    who: 'Conflict · fresher, college project',
    question: 'Tell me about a conflict with a teammate and how you resolved it.',
    why: 'The action starts with a private talk, and the fix stops the problem coming back. The set-up could be shorter: Action is just under half.',
    story: SAMPLES.find((s) => s.id === 'sample-fresher')!,
  },
  {
    who: 'Failure · 2 years in operations',
    question: 'Tell me about a time you failed.',
    why: 'It is a real mistake, owned in one line. Most of the answer is the repair.',
    story: {
      s: 'In my second year as an operations executive at an online furniture store, I was put in charge of our first weekend sale.',
      t: 'I had to make sure there was a delivery slot behind every order we took.',
      a: 'I planned the slots from the previous month’s average and did not ask the warehouse how many drivers they had that weekend. By Saturday noon we had sold more slots than we could deliver. I switched off same-week delivery at checkout, then called the warehouse lead for the true number: 60 drops a day, not 90. That evening I wrote to all 48 customers who were affected, gave each one a new date and offered free assembly. On Monday I told my manager the miss was mine. Then I wrote a one-page checklist, so that whoever runs a sale has to get the driver count in writing before slots open.',
      r: '41 of the 48 customers kept their order, and the next sale had no missed slots. I learned to check capacity with the people who do the work, not with last month’s report.',
    },
  },
  {
    who: 'Influence · customer success, no authority',
    question: 'Tell me about a time you persuaded someone who did not report to you.',
    why: 'Evidence first, then a small ask, then an answer to the objection.',
    story: {
      s: 'I was a customer success associate at a school software company, and three schools had asked for the same attendance export in one month.',
      t: 'The product team had already said no once, and I had no say over their plan.',
      a: 'I went through six months of support tickets and counted the request: 27 times, from 11 schools. I asked two of those schools to show me on a call what they did without it, and I timed it at about 40 minutes of copying every Friday. I put that on one page with the cheapest version I could think of, a plain CSV download. Then I asked the product manager for fifteen minutes, showed her the recording, and asked what it would take. She was worried about student privacy, so I checked with our legal lead and came back the next day with the two fields we had to leave out.',
      r: 'The export shipped in the next release, 9 of the 11 schools used it in the first month, and the tickets stopped. I learned to bring the size of the problem, not just the request.',
    },
  },
]

const FAQ = [
  {
    q: 'What is the STAR method?',
    a: 'STAR is a way to answer behavioural questions ("Tell me about a time…") with one real story in four parts: the Situation, your Task, the Actions you took, and the Result. Amazon, Microsoft, Meta, Deloitte, the UK Civil Service and the US Office of Personnel Management all name it in their own interview guidance.',
  },
  {
    q: 'What are common STAR method interview questions?',
    a: `Most start with "Tell me about a time" or "Describe a situation". The ${COMPETENCIES.length} to prepare cover ${COMPETENCIES.map((c) => c.name.toLowerCase()).join(', ')}. The list with full wording is on this page.`,
  },
  {
    q: 'How long should a STAR answer be?',
    a: `Most career services say one to two minutes (UMBC: "one to two minutes"; University of Reading: no longer than 1½ to 2 minutes). Amazon is the exception: its own guide says STAR responses typically last 2 to 3 minutes. At ${DEFAULT_WPM} words a minute, 1 to 2 minutes is about 150 to 300 words.`,
  },
  {
    q: 'How much of the answer should be the Action?',
    a: 'MIT’s career office suggests about 60% Action, 20% Situation, 10% Task and 10% Result. The builder shows your split live. If your Situation and Task are more than about a third of the answer, cut the set-up, not the actions.',
  },
  {
    q: 'Should I say "I" or "we" in a STAR answer?',
    a: 'Say "I" for what you did. MIT CAPD says "I" statements show ownership and that "we" makes it hard to tell what you contributed; Amazon’s guide gives the same advice. You can name the team for context, but every action step should be yours.',
  },
  {
    q: 'What if my result has no number?',
    a: 'Use the most concrete outcome you can defend: time saved, a deadline met, an error rate, a grade, a rank, people who used it, or a decision that changed. If there was no measurable result, say what you learned and what you would do next time; Microsoft’s version (STAR(R)) adds that Reflection step on purpose.',
  },
  {
    q: 'How many STAR stories should I prepare?',
    a: `MIT CAPD suggests 3 to 5. One strong story usually answers two or three questions (a deadline story can also show ownership and a decision with data). Tag your stories in the builder and the coverage map shows which of the ${COMPETENCIES.length} common questions still have no story.`,
  },
  {
    q: 'What is the difference between STAR, CAR, SOAR and STAR(R)?',
    a: 'They are the same idea with different labels. CAR (Context, Action, Result) folds Situation and Task together. SOAR swaps Task for Objective. STAR(R), which Microsoft recommends, adds a fifth step, Reflection: what you learned. The builder checks for that learning line in your Result.',
  },
  {
    q: 'Can freshers use the STAR method without work experience?',
    a: 'Yes. College projects, internships, hackathons, a club or fest you ran, a part-time job or a family business all count. The fresher sample in the builder uses a final-year project. What matters is that the story is real and the actions are yours.',
  },
  {
    q: 'Is my answer saved or sent anywhere?',
    a: 'Your draft and story bank are saved only in this browser, so they are still there when you come back. Nothing is uploaded and no AI reads your text; every check is a simple rule you can see on this page.',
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
  { id: 'builder', label: 'Builder' },
  { id: 'questions', label: 'STAR questions' },
  { id: 'examples', label: '3 example answers' },
  { id: 'length', label: 'How long' },
  { id: 'example', label: 'Weak vs strong' },
  { id: 'who', label: 'Who asks for STAR' },
  { id: 'faq', label: 'FAQ' },
]

export default function StarMethodPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'STAR Method Answer Builder',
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
        { '@type': 'ListItem', position: 2, name: 'STAR method answer builder', item: PAGE_URL },
      ],
    },
  ]

  const std = TARGETS.standard
  const wordsAt = (sec: number) => Math.round((sec / 60) * DEFAULT_WPM)

  return (
    <DomainLayout currentPath="/star-method">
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
            <span className="text-fg-2">STAR method answer builder</span>
          </nav>
          <header className="mt-6 max-w-3xl">
            <p className={`${kicker} text-signal`}>Free tool · Updated 1 Jan 2027</p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              STAR method: build your interview answer
            </h1>
            <p className="mt-3 max-w-2xl text-body-lg text-fg-2">
              Write one story in four boxes. See how long it runs and what it misses.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {['8 checks', `${COMPETENCIES.length} common questions`, 'No AI, no upload'].map(
                (c) => (
                  <li key={c} className={chip}>
                    {c}
                  </li>
                )
              )}
            </ul>
          </header>
        </div>

        <div className={container}>
          <Section
            lead
            id="builder"
            meta="The builder · about 10 minutes a story"
            title="Write your story, part by part"
            intro="Pick the question, write each part, and watch the live report. Not sure where to start? Load a sample and edit it."
          >
            <StarBuilder />
            <div className="lc-rules-wrap mt-8">
              <h2 className="text-h3 font-bold tracking-[-0.01em] text-fg">
                What is the STAR method?
              </h2>
              <p className="mt-3 max-w-prose text-body text-fg-2">
                The STAR method answers &ldquo;Tell me about a time&hellip;&rdquo; with one real
                story: Situation, Task, Action, Result. Write yours in the four boxes above and see,
                as you type, how long it runs out loud, whether the Action gets most of the time,
                and whether you say &ldquo;I&rdquo;, give a number and say what you learned. Save 3
                to 5 stories and see which questions they cover.
              </p>
              <ul className="lc-rules mt-3">
                <li>
                  <strong className="font-semibold">Keep it to 1 to 2 minutes</strong> (about{' '}
                  {wordsAt(std.min)} to {wordsAt(std.max)} words at {DEFAULT_WPM} a minute). Amazon
                  says its answers typically last 2 to 3.
                </li>
                <li>
                  <strong className="font-semibold">Spend about 60% on the Action</strong> and say
                  &ldquo;I&rdquo;, not &ldquo;we&rdquo;, for what you did.
                </li>
                <li>
                  <strong className="font-semibold">End with a number and a lesson.</strong> Then
                  say it out loud; a story that reads well can still run long when spoken.
                </li>
              </ul>
            </div>
          </Section>

          {/* ---------- After the tool: how it works + jump list ---------- */}
          <div className="grid gap-5 pb-4 lg:grid-cols-12">
            <aside
              aria-label="The STAR rules this page checks"
              className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-8 lg:col-span-7"
            >
              <div className={`${kicker} text-fg-3`}>The four parts · target time split</div>
              <ul className="mt-4 space-y-3">
                {PARTS.map((p) => (
                  <li key={p.key} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-signal-tint text-small font-semibold text-signal-ink">
                      {p.letter}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-small font-semibold text-fg">{p.name}</span>
                        <span className="text-small font-semibold tabular-nums text-fg">
                          {p.target}%
                        </span>
                      </span>
                      <span className="block text-caption text-fg-2">{p.hint}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-caption text-fg-3">
                Split from{' '}
                <a href={SRC.mit.url} target="_blank" rel="noopener" className={link}>
                  MIT CAPD
                </a>
                . Length: 1 to 2 minutes in most interviews, 2 to 3 at Amazon.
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
            id="questions"
            meta={`STAR questions · ${COMPETENCIES.length} to prepare`}
            title="STAR method interview questions"
            intro="One question for each thing behavioural interviews test. Three to five good stories will cover most of them."
          >
            <ol className="grid gap-3 md:grid-cols-2">
              {COMPETENCIES.map((c, i) => (
                <li
                  key={c.id}
                  className="flex min-w-0 gap-4 rounded-3xl bg-surface p-5 ring-1 ring-border"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sun-soft text-caption font-bold tabular-nums text-fg"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-caption text-fg-3">{c.name}</p>
                    <h3 className="mt-0.5 text-body font-semibold text-fg">{c.question}</h3>
                    <p className="mt-1.5 text-caption text-fg-2">
                      At Amazon it tends to test: {c.lp.join('; ')}.
                    </p>
                    {c.href && (
                      <Link
                        href={c.href}
                        className={`${link} mt-1 inline-flex min-h-11 items-center text-small`}
                      >
                        See a model answer
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-caption text-fg-3">
              The link to Amazon&apos;s{' '}
              <a href={SRC.amazonLp.url} target="_blank" rel="noopener" className={link}>
                Leadership Principles
              </a>{' '}
              is our reading, not Amazon&apos;s list.
            </p>
          </Section>

          <Section
            id="examples"
            meta={`STAR examples · ${EXAMPLES.length} full answers, all fictional`}
            title="STAR method examples: 3 complete answers"
            intro="Read them for the shape, then write your own with your real numbers."
          >
            <div className="grid items-start gap-4 lg:grid-cols-3">
              {EXAMPLES.map((e) => {
                const a = analyse(e.story, DEFAULT_WPM)
                return (
                  <article
                    key={e.question}
                    className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-6"
                  >
                    <p className="text-caption text-fg-3">{e.who}</p>
                    <h3 className="mt-1 text-h4 font-bold text-fg">&ldquo;{e.question}&rdquo;</h3>
                    <p className="mt-2 text-caption text-fg-3">
                      {a.totalWords} words · {fmtTime(a.seconds)} at {DEFAULT_WPM} words a minute ·
                      Action {a.share.a}%
                    </p>
                    <dl className="mt-4 space-y-3 text-small leading-relaxed text-fg-2">
                      {PARTS.map((p) => (
                        <div key={p.key}>
                          <dt className="font-semibold text-fg">{p.name}</dt>
                          <dd>{e.story[p.key]}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-4 rounded-2xl bg-leaf-soft px-4 py-3 text-small text-fg">
                      <span className="font-semibold">Why it works:</span> {e.why}
                    </p>
                  </article>
                )
              })}
            </div>
          </Section>

          <Section
            id="length"
            meta="Answer length · 3 sources opened 16 Nov 2026"
            title="Aim for 1 to 2 minutes; Amazon allows 2 to 3"
            intro="Career services agree on one to two minutes. Amazon, which calls STAR the cornerstone of its behavioural interviews, says its answers typically run 2 to 3."
          >
            <Figure
              label="Recommended length of one STAR answer, in minutes"
              title="Every source but Amazon tops out at 2 minutes"
              source={[SRC.umbc, SRC.reading, SRC.amazon]}
              updated="Nov 2026"
              table={{
                head: ['Source', 'What it says', 'Minutes'],
                rows: [
                  ['UMBC Career Center', '“Answers can take one to two minutes”', '1–2'],
                  [
                    'University of Reading Careers',
                    '“shouldn’t be longer than 1 ½ – 2 minutes”',
                    'up to 1.5–2',
                  ],
                  ['Amazon interview guide', '“typically lasting 2-3 minutes each”', '2–3'],
                ],
              }}
            >
              <RangeList
                domain={[0, 4]}
                ticks={4}
                format={{ suffix: ' min', decimals: 1 }}
                rows={[
                  { label: 'UMBC Career Center', min: 1, max: 2, display: '1–2 min' },
                  {
                    label: 'University of Reading',
                    sub: 'upper limit',
                    min: 1.5,
                    max: 2,
                    display: '≤ 1.5–2 min',
                  },
                  { label: 'Amazon interview guide', min: 2, max: 3, display: '2–3 min' },
                ]}
              />
            </Figure>
            <StatRow
              stats={[
                {
                  label: 'Words in 1 minute',
                  value: `${DEFAULT_WPM}`,
                  sub: `At a calm ${DEFAULT_WPM} words a minute (our default)`,
                },
                {
                  label: 'Words in 2 minutes',
                  value: `${wordsAt(120)}`,
                  sub: 'The top of most guidance',
                },
                {
                  label: 'Phone conversation pace',
                  value: '196 wpm',
                  sub: 'Casual talk, 2,438 US calls (Yuan et al. 2006); not a target',
                  href: SRC.yuan.url,
                },
              ]}
            />
            <P>
              Your own pace matters more than any average. In 2,438 recorded US phone conversations,
              both speakers together averaged 196 words a minute, pauses included, and single calls
              ran from 111 to 291. That is casual talk, not an interview target, and it shows how
              much people differ. So the builder asks you to read your answer aloud and times it: a
              250-word answer takes about 1:28 at 170 words a minute and 1:55 at 130.
            </P>
          </Section>

          <Section
            id="example"
            meta="Worked example · one fictional story, written twice"
            title={`Same story, ${A_WEAK.passed} of 8 checks vs ${A_STRONG.passed} of 8`}
            intro="A data analyst finds a bug in the refund numbers the night before a board review. Both versions are run through the same code as the builder."
          >
            <div className="grid gap-6 lg:grid-cols-2">
              {[
                { name: 'Weak version', s: WEAK, a: A_WEAK },
                { name: 'Strong version', s: STRONG, a: A_STRONG },
              ].map(({ name, s, a }) => (
                <Figure
                  key={name}
                  label={`${name} · ${a.totalWords} words · ${fmtTime(a.seconds)} at ${DEFAULT_WPM} wpm`}
                  title={`Action is ${a.share.a}% of the answer; ${a.passed} of ${a.checks.length} checks pass`}
                  source="Auto Interview AI STAR builder, run on a fictional story"
                  updated="Nov 2026"
                  table={{
                    head: ['Part', 'Words', 'Share'],
                    rows: PARTS.map((p) => [p.name, a.words[p.key], `${a.share[p.key]}%`]),
                  }}
                >
                  <SplitBar words={a.words} showTarget={false} />
                  <details className="group mt-4 rounded-2xl ring-1 ring-border">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-small font-medium text-fg">
                      Read the {name.toLowerCase()}
                      <span
                        aria-hidden="true"
                        className="text-fg-3 transition-transform duration-base group-open:rotate-180"
                      >
                        ▾
                      </span>
                    </summary>
                    <dl className="space-y-2 px-4 pb-4 text-small text-fg-2">
                      {PARTS.map((p) => (
                        <div key={p.key}>
                          <dt className="font-semibold text-fg">{p.name}</dt>
                          <dd>{s[p.key]}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                </Figure>
              ))}
            </div>
            <div
              className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
              role="region"
              aria-label="Checks, weak vs strong"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[560px] text-left text-small">
                <thead className="bg-muted text-fg-2">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Check
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Weak
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Strong
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {A_STRONG.checks.map((c, i) => {
                    const w = A_WEAK.checks[i]
                    const lab = (st: string) =>
                      st === 'pass' ? 'Pass' : st === 'warn' ? 'Fix' : 'Fix first'
                    return (
                      <tr key={c.id}>
                        <th scope="row" className="px-4 py-3 align-top font-medium text-fg">
                          {c.title}
                        </th>
                        <td className="px-4 py-3 align-top text-fg-2">
                          <span className="font-semibold text-fg">{lab(w.status)}.</span> {w.detail}
                        </td>
                        <td className="px-4 py-3 align-top text-fg-2">
                          <span className="font-semibold text-fg">{lab(c.status)}.</span> {c.detail}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <Insight title="The fix was not more words">
              The weak version is shorter ({A_WEAK.totalWords} words) but spends{' '}
              {A_WEAK.share.s + A_WEAK.share.t}% on set-up and says &ldquo;we&rdquo;{' '}
              {A_WEAK.weCount} times in the Action. The strong version gives {A_STRONG.share.a}% to
              what the analyst did, in order, ends with a number (3.1%, not 4.6%) and a habit
              learned.
            </Insight>
          </Section>

          <Section
            id="who"
            meta={`Who asks for STAR · ${WHO.length} employers and public bodies, quoted`}
            title="Big employers name STAR in their own interview advice"
            intro="These are their words, from their careers or guidance pages. Structured interviews (set questions, answers scored against set benchmarks) ranked top for predicting job performance in Sackett and colleagues’ 2022 re-analysis."
          >
            <div
              className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
              role="region"
              aria-label="Employers that recommend STAR"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[560px] text-left text-small">
                <thead className="bg-muted text-fg-2">
                  <tr>
                    <th scope="col" className="sticky left-0 bg-muted px-4 py-3 font-medium">
                      Who
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      What they say
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {WHO.map((w) => (
                    <tr key={w.org}>
                      <th
                        scope="row"
                        className="sticky left-0 bg-surface px-4 py-3 align-top font-medium text-fg"
                      >
                        <a href={w.src.url} target="_blank" rel="noopener" className={link}>
                          {w.org}
                        </a>
                      </th>
                      <td className="px-4 py-3 align-top text-fg-2">&ldquo;{w.quote}&rdquo;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Flow
              label="How a behavioural round usually goes"
              steps={[
                {
                  title: 'The question',
                  body: '“Tell me about a time…”, often tied to a value (Amazon has 16 Leadership Principles).',
                },
                { title: 'Your story', body: 'One real example in STAR order, 1 to 2 minutes.' },
                {
                  title: 'Follow-ups',
                  body: '“What would you do differently?” “What was your part?” Have the details ready.',
                },
                {
                  title: 'Scoring',
                  body: 'In structured interviews, answers are scored against set benchmarks (US OPM).',
                },
              ]}
            />
            <P>
              Why employers bother: in{' '}
              <a href={SRC.sackett.url} target="_blank" rel="noopener" className={link}>
                Sackett and colleagues&apos; 2022 review
              </a>{' '}
              of hiring research, &ldquo;structured interviews emerged as the top-ranked selection
              procedure&rdquo; for predicting job performance. Amazon lists {AMAZON_LP_COUNT}{' '}
              <a href={SRC.amazonLp.url} target="_blank" rel="noopener" className={link}>
                Leadership Principles
              </a>
              ; the builder shows which ones each question tends to test.
            </P>
          </Section>

          <Section id="faq" meta={`FAQ · ${FAQ.length} questions`} title="Quick answers">
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-3xl bg-surface ring-1 ring-border"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-fg">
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
                ['/tell-me-about-yourself', 'Opening question', 'Tell me about yourself builder'],
                ['/resume-keyword-checker', 'Resume', 'Resume keyword checker'],
                ['/interview-prep-plan', 'Plan', 'Interview prep plan by date'],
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
              Sources (opened 16 Nov 2026):{' '}
              {Object.values(SRC).map((s, i) => (
                <span key={s.url}>
                  {i > 0 && '; '}
                  <a href={s.url} target="_blank" rel="noopener" className={link}>
                    {s.label}
                  </a>
                </span>
              ))}
              . Samples are fictional. Not affiliated with any employer named here.
            </p>
          </Section>
        </div>

        <MockInterviewCTA
          title="A story that reads well can still stumble out loud."
          body="A voice interviewer asks you behavioural questions, follows up on your answers (“what was your part?”), and tells you what was strong and what was thin."
          questions={[
            'Tell me about a time you worked under a tight deadline.',
            'Tell me about a conflict with a coworker and how you resolved it.',
            'Tell me about a time you failed. What did you learn?',
            'Tell me about a decision you made using data.',
          ]}
        />
      </div>
    </DomainLayout>
  )
}
