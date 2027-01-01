import Link from 'next/link'
import type React from 'react'
import DomainLayout from './DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import { ROLE_HUB_LIST, ROLE_HUBS } from '@/data/roleHubs'
import { LESSONS, TRACKS, TOTAL_MINUTES } from '@/data/learnAi'
import { PG_LESSONS } from '@/data/pgCourse'
import { ROLE_KITS, KIT_PATHS } from '@/data/roleKits'
import { ROLE_SALARIES } from '@/data/roleSalary'
import { ROLE_CONCEPTS } from '@/data/roleConcepts'
import { ROLE_COVER_LETTERS, coverLetterPath } from '@/data/roleCoverLetters'
import { ROLE_INTERVIEW_TIPS, interviewTipsPath } from '@/data/roleInterviewTips'
import { HOME_FAQS } from './homeFaqs'
import HomeLessonHero, { type RailRole } from './HomeLessonHero'
import { deckFor } from '@/components/lessonCards/deck'
import { reportedSummary } from '@/components/roleHub/questionUtils'
import { FOR_LABEL, KIND_LABEL, SITE_UPDATES, formatUpdateDate } from '@/data/whatsNew'

/* Every number on this page is counted from the site's own data files at build time. */
const HUBS = ROLE_HUB_LIST.map((hub) => {
  const qs = hub.questionGroups.flatMap((g) => g.questions)
  const s = hub.slug
  const kit = [
    ROLE_SALARIES[s] && { href: `/${s}/salary`, label: 'Salary' },
    ROLE_KITS[s] && { href: KIT_PATHS.resume(s), label: 'Resume (CV)' },
    ROLE_COVER_LETTERS[s] && { href: coverLetterPath(s), label: 'Cover letter' },
    ROLE_INTERVIEW_TIPS[s] && { href: interviewTipsPath(s), label: 'Round tips' },
    ROLE_CONCEPTS[s] && { href: `/${s}/concepts`, label: 'Concepts quiz' },
  ].filter(Boolean) as { href: string; label: string }[]
  return {
    slug: s,
    name: hub.roleName,
    short: hub.shortName,
    kit,
    questions: qs.length,
    ...reportedSummary(qs),
  }
})
const TOTAL_QUESTIONS = HUBS.reduce((n, h) => n + h.questions, 0)
const TOTAL_REPORTED = HUBS.reduce((n, h) => n + h.reported, 0)
const ANY_OFFICIAL = HUBS.some((h) => h.official)

/** "Meta, Google and Flipkart" from the firms named most often on a hub's reported questions. */
const firmList = (firms: string[]) =>
  firms.length <= 1
    ? firms.join('')
    : `${firms.slice(0, -1).join(', ')} and ${firms[firms.length - 1]}`
/* Hero rail (Rahul, Dec 3: "first chief of staff, then FDE, then AI engineer... that moves"):
   one straight card per role with a real reported question and the role's typical pay. */
const RAIL_ORDER = [
  'chief-of-staff',
  'fde',
  'ai-engineer',
  'aipm',
  'founders-office',
  'product-manager',
  'software-engineer',
  'data-scientist',
  'data-analyst',
  'business-analyst',
  'product-analyst',
  'sales',
  'marketing-manager',
  'financial-analyst',
  'customer-success-manager',
  'gtm-engineer',
  'growth',
  'strategy-and-operations',
  'management-consultant',
]
const railPay = (slug: string) => {
  const hub = ROLE_HUBS[slug]
  if (!hub) return undefined
  if (hub.pay.headline) return hub.pay.headline
  const india = hub.pay.tables
    .find((t) => /^India/.test(t.region))
    ?.rows.find((r) => /median/i.test(r.band))?.value
  return india ? `India ${india}` : undefined
}
const RAIL: RailRole[] = [
  ...RAIL_ORDER,
  ...ROLE_HUB_LIST.map((h) => h.slug).filter((s) => !RAIL_ORDER.includes(s)),
]
  .filter((slug) => ROLE_HUBS[slug])
  .map((slug) => {
    const hub = ROLE_HUBS[slug]
    const top = deckFor(hub, 1)[0]
    const h = HUBS.find((x) => x.slug === slug)
    return {
      slug,
      name: hub.roleName,
      short: hub.shortName,
      question: top?.q ?? '',
      company: top?.company,
      questions: h?.questions ?? 0,
      pay: railPay(slug),
    }
  })
const LEARN_HOURS = Math.round(TOTAL_MINUTES / 60)

/* The questions cycling in the closing mock-interview panel: the shortest real question
   from four hubs, so the panel shows what the interviewer actually asks. */
const CTA_QUESTIONS = ['ai-engineer', 'aipm', 'strategy-and-operations', 'fde']
  .map((slug) => {
    const qs = ROLE_HUBS[slug]?.questionGroups.flatMap((g) => g.questions) ?? []
    return [...qs].filter((q) => q.q.length < 75).sort((a, b) => a.q.length - b.q.length)[0]?.q
  })
  .filter((q): q is string => Boolean(q))

const container = 'mx-auto w-full max-w-[1200px] px-5 md:px-8'
const kicker = 'text-small font-semibold text-signal-strong'
const card =
  'group relative rounded-3xl bg-surface ring-1 ring-border transition-[transform,box-shadow] duration-base ease-out hover:-translate-y-1 hover:shadow-lift'

const STEPS = [
  {
    n: '1',
    title: 'Learn the role',
    body: `Read what the job really involves and ${TOTAL_QUESTIONS} interview questions with model answers.`,
    href: '#roles',
    cta: 'Pick a role',
  },
  {
    n: '2',
    title: 'Build your resume',
    body: 'Play the resume game: drop an old CV or tap what you did, fill the gaps, and watch the page write itself. PDF and Word.',
    href: '/free-resume-builder',
    cta: 'Play the resume game',
  },
  {
    n: '3',
    title: 'Know your number',
    body: 'Turn a CTC into what lands in your bank each month, so you know your number before you negotiate.',
    href: '/salary-calculator',
    cta: 'CTC to in-hand',
  },
  {
    n: '4',
    title: 'Practise out loud',
    body: 'A voice interviewer runs a PM case, a consulting case or an AI engineer round and follows up on what you say.',
    href: '/free-mock-interview',
    cta: 'Start a mock interview',
  },
]

const TOOLS = [
  {
    href: '/free-resume-builder',
    title: 'Resume game',
    body: 'Small taps and gaps turn into strong lines, with a score. Six designs, PDF and Word, no sign-up.',
  },
  {
    href: '/resume-keyword-checker',
    title: 'Resume keyword checker',
    body: 'Job post vs your resume (CV): missing skills, title check and 8 format checks.',
  },
  {
    href: '/salary-calculator',
    title: 'CTC to in-hand calculator',
    body: 'Monthly take-home on FY 2026-27 tax, old vs new regime, PF and variable pay.',
  },
  {
    href: '/interview-prep-plan',
    title: 'Interview prep plan',
    body: 'A day-by-day plan from your interview date and free time, with mocks and a calendar file.',
  },
  {
    href: '/ats-resume-checker',
    title: 'ATS resume checker',
    body: 'Drop a PDF or Word resume: see the text a parser reads, plus checks for columns, tables and headers.',
  },
  {
    href: '/linkedin-headline-checker',
    title: 'LinkedIn headline checker',
    body: 'Paste your headline: 10 checks for the 220-character limit, your role up front, skills and buzzwords.',
  },
  {
    href: '/tell-me-about-yourself',
    title: '"Tell me about yourself" builder',
    body: 'Your opening answer in three parts, timed out loud, with 8 checks and a 30-second version.',
  },
  {
    href: '/why-should-we-hire-you',
    title: '"Why should we hire you" builder',
    body: 'Match the job post, prove it with a number, end on what you would do first. Timed, 9 checks.',
  },
  {
    href: '/notice-period-calculator',
    title: 'Notice period calculator',
    body: 'Your last working day, leave set-off, buyout cost for the joining date and when final wages are due.',
  },
  {
    href: '/guesstimate-practice',
    title: 'Guesstimate practice',
    body: 'Build an estimate from your own assumptions, then check it against the number RBI, IDC or PIB published.',
  },
  {
    href: '/letter-of-recommendation',
    title: 'Letter of recommendation',
    body: 'Samples for a job, a student, an intern and a character reference, plus the email to ask.',
  },
  {
    href: '/resignation-letter',
    title: 'Resignation letter maker',
    body: 'Seven letters and emails with your last working day worked out. Copy or download in Word.',
  },
  {
    href: '/gratuity-calculator',
    title: 'Gratuity calculator',
    body: 'Your gratuity under the Labour Code wage rule vs basic + DA, with the tax-free part and a claim email.',
  },
  {
    href: '/star-method',
    title: 'STAR answer builder',
    body: 'Write a "tell me about a time" story and see its length out loud and 8 checks.',
  },
  {
    href: '/referral-message',
    title: 'Referral message builder',
    body: 'A LinkedIn note, message, email and follow-up for a job referral, with 8 checks.',
  },
  {
    href: '/job-offer-comparison',
    title: 'Job offer comparison',
    body: 'Two or three offers side by side on real money: bonus clawback, ESOPs, rent.',
  },
  {
    href: '/salary-negotiation',
    title: 'Salary negotiation scripts',
    body: 'Counter email, call script and replies to "max budget", built from your offer.',
  },
  {
    href: '/cv-templates',
    title: 'One-page CV templates',
    body: 'Word templates in the plain one-page format recruiters and ATS read.',
  },
  {
    href: '/cover-letter',
    title: 'Cover letter builder',
    body: 'Write it part by part, in the right format for email, PDF or a Naukri box, with 10 checks.',
  },
]

/* The three newest tools, lessons or guides for job seekers and learners (rebuilds and sales
   guides are left to /whats-new; sales has its own section below). */
const RECENT = SITE_UPDATES.filter((u) => u.kind !== 'rebuilt' && u.for !== 'sales').slice(0, 3)

const SALES = [
  {
    href: '/cold-call-practice',
    title: 'Cold call practice',
    body: 'Roleplay a cold call with an AI buyer who objects, and get a scored report.',
  },
  {
    href: '/ai-sales-training',
    title: 'AI sales training',
    body: 'How teams use AI roleplay to train reps on discovery and objection handling.',
  },
  {
    href: '/voice-ai-calling',
    title: 'Voice AI calling',
    body: 'What AI calling agents do, what they cost, and the rules by country.',
  },
]

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 transition-transform duration-base group-hover:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function DomainHomePage() {
  return (
    <DomainLayout currentPath="/">
      <HomeLessonHero roles={RAIL} />

      {/* ===== THE PATH: four things to do, each a real page ===== */}
      <section aria-labelledby="path-title" className="py-16 md:py-24">
        <div className={container}>
          <div className="max-w-2xl">
            <p className={kicker}>Your prep path · 4 steps</p>
            <h2
              id="path-title"
              className="mt-2 text-[clamp(1.9rem,1.3rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg"
            >
              Four steps to the offer.
            </h2>
          </div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => {
              const tone = [
                'bg-surface ring-1 ring-border text-fg',
                'bg-sun text-fg',
                'bg-leaf-soft ring-1 ring-leaf/30 text-fg',
                'bg-signal text-white',
              ][i % 4]
              const tilt = ['-1.5deg', '1deg', '-1deg', '1.5deg'][i % 4]
              return (
                <li key={s.n}>
                  <Link
                    href={s.href}
                    style={{ '--r': tilt } as React.CSSProperties}
                    className={`group flex h-full min-h-[236px] flex-col rounded-[22px] p-6 shadow-lift transition-transform duration-base ease-out [rotate:var(--r)] hover:-translate-y-1.5 hover:[rotate:0deg] ${tone}`}
                  >
                    <span className="text-[2.75rem] font-bold leading-none tracking-[-0.04em] opacity-90">
                      {s.n}
                    </span>
                    <span className="mt-4 text-h3 font-bold">{s.title}</span>
                    <span
                      className={`mt-2 flex-1 text-small ${i === 3 ? 'text-white/85' : 'text-fg-2'}`}
                    >
                      {s.body}
                    </span>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-small font-semibold">
                      {s.cta} <Arrow />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* ===== ROLE GUIDES ===== */}
      <section id="roles" aria-labelledby="roles-title" className="scroll-mt-24 py-16 md:py-24">
        <div className={container}>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className={kicker}>
                Role guides · {HUBS.length} roles · {TOTAL_QUESTIONS} questions · {TOTAL_REPORTED}{' '}
                {ANY_OFFICIAL ? 'reported or published' : 'reported'}
              </p>
              <h2
                id="roles-title"
                className="mt-2 text-[clamp(1.9rem,1.3rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg"
              >
                Pick your role.
              </h2>
            </div>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:gap-5">
            {HUBS.map((h, idx) => (
              <li
                key={h.slug}
                className={`group relative flex flex-col rounded-3xl p-5 transition-[transform,box-shadow] duration-base ease-out hover:-translate-y-1 hover:shadow-lift md:p-6 ${
                  [
                    'bg-sun-soft',
                    'bg-signal-tint',
                    'bg-leaf-soft',
                    'bg-surface ring-1 ring-border',
                  ][idx % 4]
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <Link
                    href={`/${h.slug}`}
                    className="text-h3 font-bold text-fg after:absolute after:inset-0 after:rounded-3xl group-hover:text-signal-strong"
                  >
                    {h.name}
                  </Link>
                  <span className="mt-1 text-signal-strong">
                    <Arrow />
                  </span>
                </div>
                <p className="mt-1.5 text-small text-fg-2">
                  <span className="tabular-nums">{h.questions} questions</span> with model answers
                </p>
                {h.reported > 0 ? (
                  <div className="mt-3">
                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-white/80"
                      aria-hidden="true"
                    >
                      <div
                        className="home-rep-bar h-full rounded-full bg-signal"
                        style={{ width: `${Math.round((h.reported / h.questions) * 100)}%` }}
                      />
                    </div>
                    <p className="mt-2 text-caption text-fg-2">
                      <span className="font-medium tabular-nums text-fg">
                        {h.reported} {h.official ? 'reported or published' : 'reported'}
                      </span>
                      {h.firms.length > 0 && (
                        <>
                          {' '}
                          · from{' '}
                          {h.firms.length > 3
                            ? `${h.firms.slice(0, 3).join(', ')} and ${h.firms.length - 3} more`
                            : firmList(h.firms)}
                        </>
                      )}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-caption text-fg-3">
                    Practice questions written for this role
                  </p>
                )}
                {h.kit.length > 0 && (
                  <div className="relative z-10 mt-4 flex flex-wrap gap-2 pt-1">
                    {h.kit.map((k) => (
                      <Link
                        key={k.href}
                        href={k.href}
                        aria-label={`${h.short} ${k.label.toLowerCase()}`}
                        className="inline-flex min-h-[32px] items-center rounded-full bg-white/80 px-3 text-caption font-medium text-fg ring-1 ring-black/5 transition-colors duration-fast hover:bg-white hover:text-signal-ink"
                      >
                        {k.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== FREE TOOLS ===== */}
      <section aria-labelledby="tools-title" className="border-t border-border py-16 md:py-24">
        <div className={container}>
          <div className="max-w-2xl">
            <p className={kicker}>Free tools · no sign-up · calculators run in your browser</p>
            <h2
              id="tools-title"
              className="mt-2 scroll-mt-24 text-[clamp(1.9rem,1.3rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg"
            >
              Free tools for the hard parts.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((t) => (
              <Link key={t.href} href={t.href} className={`${card} flex flex-col p-5 md:p-6`}>
                <span className="flex items-center justify-between gap-3 text-h4 font-semibold text-fg group-hover:text-signal-strong">
                  {t.title}
                  <span className="text-signal-strong">
                    <Arrow />
                  </span>
                </span>
                <span className="mt-2 text-small text-fg-2">{t.body}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RECENTLY SHIPPED (from data/whatsNew.ts) ===== */}
      <section aria-labelledby="new-title" className="border-t border-border py-16 md:py-20">
        <div className={container}>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className={kicker}>
                New on the site · {SITE_UPDATES.length} additions since{' '}
                {formatUpdateDate(SITE_UPDATES[SITE_UPDATES.length - 1].date)}
              </p>
              <h2
                id="new-title"
                className="mt-2 text-[clamp(1.9rem,1.3rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg"
              >
                Recently added
              </h2>
            </div>
            <Link
              href="/whats-new"
              className="group inline-flex items-center gap-1.5 text-small font-semibold text-signal-strong"
            >
              Everything that&rsquo;s new <Arrow />
            </Link>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {RECENT.map((u) => (
              <li key={u.href} className="flex">
                <Link href={u.href} className={`${card} flex w-full flex-col p-5 md:p-6`}>
                  <span className="flex items-center gap-2 font-mono text-kicker uppercase tracking-[0.08em] text-fg-3">
                    <time dateTime={u.date}>{formatUpdateDate(u.date)}</time>
                    <span aria-hidden="true">·</span>
                    {KIND_LABEL[u.kind]}
                  </span>
                  <span className="mt-3 flex items-start justify-between gap-3 text-h4 font-semibold text-fg group-hover:text-signal-strong">
                    {u.title}
                    <span className="pt-1 text-signal-strong">
                      <Arrow />
                    </span>
                  </span>
                  <span className="mt-2 text-small text-fg-2">{u.body}</span>
                  <span className="mt-auto pt-4 text-caption text-fg-3">{FOR_LABEL[u.for]}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== LEARN ===== */}
      <section aria-labelledby="learn-title" className="py-16 md:py-24">
        <div className={container}>
          <div className="max-w-2xl">
            <p className={kicker}>Free courses · no sign-up · progress saved on your device</p>
            <h2
              id="learn-title"
              className="mt-2 text-[clamp(1.9rem,1.3rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg"
            >
              Learn what they’ll test.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
            <Link
              href="/learn-ai"
              className="group flex flex-col rounded-[28px] bg-signal p-7 text-white shadow-lift transition-transform duration-base ease-out hover:-translate-y-1 md:p-9"
            >
              <span className="text-small font-semibold text-white/80">
                {LESSONS.length} lessons · {TRACKS.length} tracks · about {LEARN_HOURS} hours
              </span>
              <span className="mt-3 text-[2.5rem] font-bold leading-none tracking-[-0.04em]">
                Learn AI
              </span>
              <span className="mt-4 text-body text-white/85">
                From what an LLM is to prompts, RAG, agents, evals and voice agents. Each lesson has
                a worked example and something to try.
              </span>
              <span className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-small font-semibold text-signal-ink">
                Start lesson 1 <Arrow />
              </span>
            </Link>
            <Link
              href="/paul-graham"
              className="group flex flex-col rounded-[28px] bg-sun p-7 text-fg shadow-lift transition-transform duration-base ease-out hover:-translate-y-1 md:p-9"
            >
              <span className="text-small font-semibold text-sun-ink">
                {PG_LESSONS.length} lessons · from the original essays
              </span>
              <span className="mt-3 text-[2.5rem] font-bold leading-none tracking-[-0.04em]">
                Paul Graham and YC
              </span>
              <span className="mt-4 text-body text-fg/80">
                The essays founders and startup hires are expected to know, each read for what to do
                with it, plus a YC application challenge.
              </span>
              <span className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-full bg-fg px-5 py-2.5 text-small font-semibold text-white">
                Read the course <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FOR SALES TEAMS (Tough Tongue AI's other audience) ===== */}
      <section aria-labelledby="sales-title" className="border-t border-border py-16 md:py-20">
        <div className={container}>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className={kicker}>For sales teams</p>
              <h2 id="sales-title" className="mt-3 text-h3 font-semibold text-fg">
                The same voice roleplay, for sales calls
              </h2>
              <p className="mt-3 text-small text-fg-2">
                Reps practise cold calls and objections with an AI buyer before they reach a real
                one.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              {SALES.map((s) => (
                <Link key={s.href} href={s.href} className={`${card} flex flex-col p-5`}>
                  <span className="flex items-center justify-between gap-2 text-small font-semibold text-fg group-hover:text-signal-strong">
                    {s.title}
                    <span className="text-signal-strong">
                      <Arrow />
                    </span>
                  </span>
                  <span className="mt-2 text-caption text-fg-2">{s.body}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ (native details, answers in the HTML) ===== */}
      <section aria-labelledby="faq-title" className="border-t border-border py-16 md:py-24">
        <div className={`${container} grid gap-8 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <p className={kicker}>FAQ · {HOME_FAQS.length} questions</p>
            <h2
              id="faq-title"
              className="mt-2 text-[clamp(1.9rem,1.3rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg"
            >
              Questions people ask first
            </h2>
          </div>
          <div className="space-y-3 lg:col-span-8">
            {HOME_FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i < 2}
                className="group rounded-xl border border-border bg-surface open:shadow-e1"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-fg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-4 w-4 shrink-0 text-fg-3 transition-transform duration-base group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="max-w-prose px-5 pb-5 text-body text-fg-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <MockInterviewCTA
        title="Practise out loud. It’s free."
        body="Pick a product manager case, a consulting case or an AI engineer technical round. A voice interviewer listens and follows up on what you actually said."
        questions={CTA_QUESTIONS}
      />
    </DomainLayout>
  )
}
