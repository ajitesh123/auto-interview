import Link from 'next/link'
import VideoShelf from '@/components/videos/VideoShelf'
import { ROLE_SALARIES } from '@/data/roleSalary'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import type { RoleHub } from '@/data/roleHubs/types'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { AI_TOOLKIT } from '@/data/aiToolkit'
import { lessonsForRole, LEARN_AI_COUNT } from '@/data/learnAi/roleLessons'
import { ROLE_KITS, KIT_PATHS } from '@/data/roleKits'
import { ROLE_CONCEPTS } from '@/data/roleConcepts'
import { ROLE_INTERVIEW_TIPS, interviewTipsPath, tipStats } from '@/data/roleInterviewTips'
import { Figure, BarList } from '@/components/viz'
import MockInterviewButton from '@/components/ai/MockInterviewButton'
import { PromptKit } from '@/components/ai/AiPrompt'
import { hubPrompts } from '@/data/aiPrompts'
import {
  JourneyMobileBar,
  JourneyRail,
  PayExplorer,
  PlanTracker,
  PracticeCounter,
  QuestionItem,
  RevealRoot,
  ResumeJourney,
  type ChapterMeta,
} from './JourneyClient'
import { tabLabel } from './payLabels'
import { isReported, splitAsked, toCriteria } from './questionUtils'
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, SparkIcon } from './icons'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import PracticeDeck from '@/components/lessonCards/PracticeDeck'
import CrackPath from './CrackPath'
import { linkCard, tint } from './tones'
import { crackPath } from './crackPath'
import { CASE_GAMES } from '@/data/caseGames'
import CaseGames from '@/components/caseGame/CaseGames'
import RoleExam, { type ExamItem } from './RoleExam'
import { ROLE_CASES, casesPath } from '@/data/roleCases'
import { deckFor } from '@/components/lessonCards/deck'
import GuessPay from '@/components/lessonCards/GuessPay'
import { hubPayGuess } from '@/components/lessonCards/payBands'

// Role hub = a learner journey (Signal Paper design, see the signal-paper-ui skill).
// Six steps in the order a candidate needs them: understand → decide → get the interview →
// crack it → prepare. Every number on the page carries its source.

const SITE = 'https://www.autointerviewai.com'
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}
const words = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join(' ').split(/\s+/).length
const mins = (w: number) => `${Math.max(1, Math.round(w / 220))} min`

/* ---------- Small server building blocks ---------- */

function Chapter({
  id,
  n,
  total,
  meta,
  title,
  intro,
  next,
  children,
}: {
  id: string
  n: number
  total: number
  meta: string
  title: string
  intro?: string
  next?: ChapterMeta
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-28 py-14 md:py-20 ${n === 1 ? 'pt-8 md:pt-10' : 'border-t border-border'}`}
    >
      <header data-reveal className="flex max-w-3xl items-start gap-4 md:gap-5">
        <span
          aria-hidden="true"
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[1.6rem] font-bold leading-none shadow-lift md:h-16 md:w-16 md:text-[1.9rem] ${
            ['bg-sun text-fg', 'bg-signal text-white', 'bg-leaf text-white', 'bg-fg text-white'][
              (n - 1) % 4
            ]
          }`}
        >
          {n}
        </span>
        <div className="min-w-0">
          <div className="text-small font-semibold text-fg-3">
            Step {n} of {total} · {meta}
          </div>
          <h2
            id={`${id}-title`}
            className="mt-1 text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-fg"
          >
            {title}
          </h2>
          {intro && <p className="mt-3 text-body-lg text-fg-2">{intro}</p>}
        </div>
      </header>
      <div className="mt-8 space-y-12">{children}</div>
      {next && (
        <a
          href={`#${next.id}`}
          className="group mt-12 flex items-center justify-between gap-4 rounded-3xl bg-signal px-6 py-5 text-white shadow-lift transition-transform duration-base ease-out hover:-translate-y-1"
        >
          <span className="min-w-0">
            <span className="block text-small font-semibold text-white/80">
              Up next · Step {next.n} · {next.meta}
            </span>
            <span className="mt-1 block text-h3 font-bold">{next.label}</span>
          </span>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-signal-strong transition-transform duration-fast group-hover:translate-x-0.5">
            <ArrowRightIcon />
          </span>
        </a>
      )}
    </section>
  )
}

function Block({
  id,
  title,
  sub,
  children,
}: {
  id?: string
  title: string
  sub?: string
  children: ReactNode
}) {
  return (
    <div id={id} className="scroll-mt-32 space-y-5">
      <div data-reveal className="max-w-2xl">
        <h3 className="text-h3 font-bold tracking-[-0.01em] text-fg">{title}</h3>
        {sub && <p className="mt-2 text-body text-fg-2">{sub}</p>}
      </div>
      {children}
    </div>
  )
}

function Callout({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <div data-reveal className="rounded-3xl bg-sun-soft p-6">
      <div className="inline-flex rounded-full bg-sun px-3 py-0.5 text-caption font-bold text-fg">
        {kicker}
      </div>
      <div className="mt-2 text-body leading-relaxed text-fg">{children}</div>
    </div>
  )
}

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it) => (
        <li key={it} className="flex gap-3 text-small leading-relaxed text-fg-2 sm:text-body">
          <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-signal-strong" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

function SourceLink({ label, url }: { label: string; url: string }) {
  if (url.startsWith('#'))
    return (
      <a href={url} className="underline underline-offset-2 hover:text-fg">
        {label}
      </a>
    )
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 underline underline-offset-2 hover:text-fg"
    >
      {label}
      <ArrowUpRightIcon className="h-3 w-3" />
    </a>
  )
}

function KitLinks({ hub }: { hub: RoleHub }) {
  if (!ROLE_KITS[hub.slug]) return null
  const tips = ROLE_INTERVIEW_TIPS[hub.slug]
  const items = [
    ...(tips
      ? [
          {
            href: interviewTipsPath(hub.slug),
            kicker: 'Interview tips',
            title: `Tips for each of the ${tips.rounds.length} ${hub.shortName} rounds`,
            line: 'What each round is scored on, do and avoid, a weak vs strong opening, and a checklist to score your practice answer.',
          },
        ]
      : []),
    ...(ROLE_CASES[hub.slug]
      ? [
          {
            href: casesPath(hub.slug),
            kicker: 'Case studies',
            title: `${ROLE_CASES[hub.slug].cases.length} ${hub.shortName} cases, solved step by step`,
            line: 'Full interview cases with a worked answer, what to say, common mistakes and a self-check.',
          },
        ]
      : []),
    ...(ROLE_CONCEPTS[hub.slug]
      ? [
          {
            href: `/${hub.slug}/concepts`,
            kicker: 'Concepts + quiz',
            title: `${ROLE_CONCEPTS[hub.slug].concepts.length} ${hub.shortName} concepts to know`,
            line: 'One-line definitions, worked examples with real output, the trap interviewers probe, and a self-check quiz.',
          },
        ]
      : []),
    {
      href: KIT_PATHS.resume(hub.slug),
      kicker: 'Resume (CV)',
      title: `${hub.shortName} resume guide`,
      line: 'What recruiters check, a bullet bank, keywords from real job posts, a sample one-page resume, cover letter and LinkedIn.',
    },
    {
      href: KIT_PATHS.lor(hub.slug),
      kicker: 'Letter of recommendation',
      title: `Recommendation letter for ${hub.shortName}`,
      line: 'Who to ask, what the letter must prove, a sample letter, the email to send and the brief to attach.',
    },
  ]
  return (
    <div className={`grid gap-3 md:grid-cols-2 ${items.length === 3 ? 'lg:grid-cols-3' : ''}`}>
      {items.map((it, i) => (
        <Link
          key={it.href}
          href={it.href}
          data-reveal
          className={`group flex h-full min-w-0 flex-col p-5 ${linkCard} ${tint(i)}`}
        >
          <span className="text-caption font-semibold text-signal-strong">{it.kicker}</span>
          <span className="mt-1.5 flex items-center justify-between gap-2 text-h4 font-bold text-fg">
            {it.title}
            <ArrowRightIcon className="h-4 w-4 shrink-0 text-fg-3 transition-transform duration-fast group-hover:translate-x-0.5" />
          </span>
          <span className="mt-1.5 text-small leading-relaxed text-fg-2">{it.line}</span>
        </Link>
      ))}
    </div>
  )
}

function typicalPay(hub: RoleHub) {
  if (hub.pay.headline) return hub.pay.headline
  const median = (re: RegExp) =>
    hub.pay.tables.find((t) => re.test(t.region))?.rows.find((r) => /median/i.test(r.band))?.value
  return [
    median(/^India/) && `India ${median(/^India/)}`,
    median(/^(United States|US)/) && `US ${median(/^(United States|US)/)}`,
  ]
    .filter(Boolean)
    .join(' · ')
}

const EXAM_ROLES = new Set(['product-manager'])

/* ---------- Page ---------- */

export default function RoleHubPage({ hub }: { hub: RoleHub }) {
  // Chief of Staff pay is reported on the Founder's Office salary page (same AmbitionBox set)
  const payGuess = hubPayGuess(
    hub,
    ROLE_SALARIES[hub.slug] ??
      (hub.slug === 'chief-of-staff' ? ROLE_SALARIES['founders-office'] : undefined)
  )
  // Role exam: rolled out one guide at a time (product-manager first, Rahul 27 Dec 2026).
  const examData = EXAM_ROLES.has(hub.slug) ? ROLE_CONCEPTS[hub.slug] : undefined
  const exam = examData
    ? {
        passMark: 7,
        items: examData.quiz.slice(0, 10).map((q): ExamItem => {
          const c = examData.concepts.find((x) => x.id === q.concept)
          const g = examData.groups.find((x) => x.id === c?.group)
          return { ...q, group: g?.id ?? 'other', groupLabel: g?.label ?? 'Other' }
        }),
      }
    : undefined
  const url = `${SITE}/${hub.slug}`
  const exp = {
    title: 'What companies expect: B2B vs B2C',
    sub: 'Most open roles in 2026 are B2B. Read that column first.',
    a: 'B2B',
    b: 'B2C',
    aNote: 'Most roles today',
    ...hub.expectationLabels,
  }
  const totalQuestions = hub.questionGroups.reduce((n, g) => n + g.questions.length, 0)
  // Rahul, Nov 14 2026: never publish anything Apollo returned. Hiring counts, milestones and
  // images built from Apollo people search are dropped here until a non-Apollo source replaces them.
  const fromApollo = (t?: string) => /apollo/i.test(t ?? '')
  const hiringShown = !fromApollo(hub.hiring.sourceLabel) && !fromApollo(hub.hiring.method)
  const hires = [...hub.hiring.companies].sort((a, b) => b.count - a.count)
  const story = hub.story
    ? {
        ...hub.story,
        milestones: hub.story.milestones.filter(
          (m) => !fromApollo(m.sourceLabel) && m.sourceUrl !== '#hiring'
        ),
      }
    : undefined
  const pay = typicalPay(hub)
  const medians = hub.pay.tables
    .map((t) => ({ t, m: t.rows.find((r) => /median/i.test(r.band)) }))
    .filter((x) => x.m)
  const ai = AI_TOOLKIT
  const roleLessons = lessonsForRole(hub.slug)

  // The journey: few steps, each one complete.
  const defs: { id: string; label: string; w: number; show: boolean }[] = [
    {
      id: 'story',
      label: 'Where this role came from',
      w: words(
        story?.summary,
        hub.directAnswer,
        ...(story?.milestones.map((m) => m.detail) ?? []),
        ...(story?.why ?? [])
      ),
      show: !!story,
    },
    {
      id: 'role',
      label: 'What the job really is',
      w: words(
        ...hub.whatTheRoleIs,
        ...hub.skills.flatMap((s) => s.items),
        ...hub.expectations.b2b.points,
        ...hub.expectations.b2c.points
      ),
      show: true,
    },
    {
      id: 'pay',
      label: hiringShown ? 'Pay and who is hiring' : 'Pay',
      w: words(hub.pay.intro, hiringShown ? hub.hiring.intro : '') + 250,
      show: true,
    },
    {
      id: 'get-hired',
      label: 'How to get the interview',
      w: hub.getHired
        ? words(
            hub.getHired.intro,
            ...hub.getHired.bullets.flatMap((b) => [b.weak, b.strong]),
            hub.getHired.outreach.body,
            ...hub.getHired.proofOfWork.steps
          )
        : 0,
      show: !!hub.getHired,
    },
    { id: 'interview', label: 'Crack the interview', w: 0, show: true },
    {
      id: 'prepare',
      label: 'Your prep plan and resources',
      w: words(...hub.plans.flatMap((p) => p.tasks), ...hub.resources.map((r) => r.why)) + 150,
      show: true,
    },
  ]
  const chapters: ChapterMeta[] = defs
    .filter((d) => d.show)
    .map((d, i) => ({
      id: d.id,
      n: i + 1,
      label: d.label,
      meta: d.id === 'interview' ? `${totalQuestions} questions` : mins(d.w),
    }))
  const ch = (id: string) => chapters.find((c) => c.id === id)!
  const nextOf = (id: string) => chapters[chapters.findIndex((c) => c.id === id) + 1]
  const totalMin = chapters
    .filter((c) => c.id !== 'interview')
    .reduce((n, c) => n + parseInt(c.meta, 10), 0)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hub.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: `${hub.roleName} interview prep`, item: url },
    ],
  }
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: hub.metaTitle,
    description: hub.metaDescription,
    url,
    dateModified: hub.lastUpdated,
    about: { '@type': 'Occupation', name: hub.roleName },
    publisher: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
  }

  const container = 'mx-auto w-full max-w-[1200px] px-5 md:px-8'

  return (
    <DomainLayout currentPath={`/${hub.slug}`}>
      {[faqSchema, breadcrumbSchema, pageSchema].map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
      <RevealRoot />

      <div className="bg-bg text-fg">
        {/* ---------- Hero ---------- */}
        <div className={`${container} pb-10 pt-8 md:pb-16 md:pt-12`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-caption text-fg-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-full hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg-2">{hub.roleName}</span>
          </nav>

          <header className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
                Free guide · {chapters.length} steps · about {totalMin} min · Updated{' '}
                {fmtDate(hub.lastUpdated)}
              </div>
              <h1 className="mt-4 text-display font-bold tracking-[-0.03em] text-fg">
                {hub.heroTitle}
              </h1>
              <p className="mt-5 max-w-[56ch] text-body-lg text-fg-2">{hub.heroDescription}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MockInterviewButton caption={false} />
                <a
                  href={`#${chapters[0].id}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  Start the guide
                  <ArrowRightIcon />
                </a>
              </div>
              <dl
                aria-label={`${hub.roleName} at a glance`}
                className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3"
              >
                {pay && (
                  <a
                    href="#pay"
                    className="lc-rise group rounded-2xl bg-sun-soft p-4 transition-transform duration-fast hover:-translate-y-0.5"
                  >
                    <dt className="text-caption font-medium text-sun-ink">Typical pay</dt>
                    <dd className="mt-1 text-small font-semibold tabular-nums text-fg">{pay}</dd>
                  </a>
                )}
                <div
                  className="lc-rise rounded-2xl bg-signal-tint p-4"
                  style={{ animationDelay: '80ms' }}
                >
                  <dt className="text-caption font-medium text-signal-ink">Practice</dt>
                  <dd className="mt-1 text-small font-semibold text-fg">
                    {totalQuestions} questions with answers
                  </dd>
                </div>
                {story && (
                  <div
                    className="lc-rise rounded-2xl bg-leaf-soft p-4"
                    style={{ animationDelay: '160ms' }}
                  >
                    <dt className="text-caption font-medium text-leaf-ink">Role started</dt>
                    <dd className="mt-1 text-small font-semibold text-fg">{story.born.when}</dd>
                  </div>
                )}
              </dl>
              <ResumeJourney slug={hub.slug} chapters={chapters} />
            </div>

            {/* Lesson Cards (Dec 2026, Rahul): guess the pay first; the practice deck follows */}
            <div className="lg:col-span-5 lg:pt-2">
              {payGuess ? (
                <GuessPay {...payGuess} />
              ) : (
                <PracticeDeck cards={deckFor(hub, 8)} title={`${hub.shortName} warm-up`} compact />
              )}
            </div>
          </header>
          <CrackPath slug={hub.slug} shortName={hub.shortName} steps={crackPath(hub)} />
          {CASE_GAMES[hub.slug] && (
            <section id="play-a-case" className="mt-10 scroll-mt-32">
              <div className="max-w-2xl">
                <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
                  Play · {CASE_GAMES[hub.slug].length} cases · 5 to 7 minutes each
                </p>
                <h2 className="mt-2 text-h2 font-bold tracking-[-0.02em] text-fg">
                  Play a {hub.shortName} interview case
                </h2>
                <p className="mt-2 text-body text-fg-2">
                  One decision at a time, the way the interviewer reveals it. Pick your move, see
                  why it is strong or weak, and finish with the answer in 30 seconds.
                </p>
              </div>
              <div className="mt-5">
                <CaseGames games={CASE_GAMES[hub.slug]} roleName={hub.shortName} />
              </div>
            </section>
          )}
          {exam && (
            <section id="role-exam" className="mt-12 scroll-mt-32">
              <div className="max-w-2xl">
                <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
                  Exam · {exam.items.length} questions · pass mark {exam.passMark}
                </p>
                <h2 className="mt-2 text-h2 font-bold tracking-[-0.02em] text-fg">
                  Take the {hub.shortName} exam
                </h2>
                <p className="mt-2 text-body text-fg-2">
                  The ideas {hub.shortName} interviewers test, one question each. See why after
                  every answer, get your score and the areas to work on, then go and say it out
                  loud.
                </p>
              </div>
              <div className="mt-5">
                <RoleExam
                  slug={hub.slug}
                  roleName={hub.shortName}
                  items={exam.items}
                  passMark={exam.passMark}
                  caseIds={(CASE_GAMES[hub.slug] || []).map((g) => g.id)}
                  pathTotal={crackPath(hub).length}
                  conceptsHref={`/${hub.slug}/concepts`}
                />
              </div>
            </section>
          )}
          {payGuess && (
            <section
              aria-label={`${hub.shortName} warm-up questions`}
              className="mt-12 grid items-center gap-8 rounded-3xl bg-signal-tint p-5 sm:p-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-5">
                <p className="text-small font-semibold text-signal-strong">
                  Warm up · 8 real questions
                </p>
                <h2 className="mt-2 text-h2 font-bold leading-tight text-fg">
                  Try a question before you read.
                </h2>
                <p className="mt-3 max-w-[40ch] text-body text-fg-2">
                  Answer it in your head, then see what interviewers listen for and tick what you
                  covered.
                </p>
              </div>
              <div className="lg:col-span-7">
                <PracticeDeck cards={deckFor(hub, 8)} title={`${hub.shortName} warm-up`} compact />
              </div>
            </section>
          )}
        </div>

        {/* ---------- Journey ---------- */}
        <div className={`${container} lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-14`}>
          <aside className="hidden pt-8 lg:block">
            <JourneyRail slug={hub.slug} chapters={chapters} />
          </aside>

          <div className="min-w-0">
            <JourneyMobileBar slug={hub.slug} chapters={chapters} />

            {/* 1. Story */}
            {story && (
              <Chapter
                id="story"
                n={ch('story').n}
                total={chapters.length}
                meta={ch('story').meta}
                title={`Where the ${hub.roleName} role came from`}
                next={nextOf('story')}
              >
                <Callout kicker="The role in 30 seconds">
                  <p className="speakable-direct-answer">{hub.directAnswer}</p>
                </Callout>
                <p data-reveal className="max-w-[68ch] text-body-lg leading-relaxed text-fg">
                  {story.summary}
                </p>

                <ol className="relative max-w-3xl space-y-0">
                  {story.milestones.map((m, i) => (
                    <li
                      key={m.title}
                      data-reveal
                      className="relative grid grid-cols-[20px_1fr] gap-4 pb-8 last:pb-0 sm:grid-cols-[120px_20px_1fr]"
                      style={{ transitionDelay: `${i * 60}ms` }}
                    >
                      <div className="hidden pt-0.5 text-right text-caption tabular-nums text-fg-3 sm:block">
                        {m.when}
                      </div>
                      <div className="relative flex justify-center">
                        <span className="relative z-10 mt-1.5 h-3 w-3 rounded-full border-2 border-signal bg-surface" />
                        {i < story.milestones.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-[-2px] top-5 w-px bg-border"
                          />
                        )}
                      </div>
                      <div>
                        <div className="text-caption tabular-nums text-fg-3 sm:hidden">
                          {m.when}
                        </div>
                        <div className="text-h4 font-bold text-fg">{m.title}</div>
                        <p className="mt-1 max-w-[60ch] text-small leading-relaxed text-fg-2 sm:text-body">
                          {m.detail}
                        </p>
                        {m.sourceLabel && m.sourceUrl && (
                          <div className="mt-1.5 text-caption text-fg-3">
                            <SourceLink label={m.sourceLabel} url={m.sourceUrl} />
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>

                <div
                  data-reveal
                  className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-6"
                >
                  <h3 className="text-h4 font-bold text-fg">Why it took off</h3>
                  <ol className="mt-4 grid gap-5 md:grid-cols-3 md:gap-6">
                    {story.why.map((w, i) => (
                      <li key={w} className="flex gap-3 md:block">
                        <span className="text-h3 font-bold tabular-nums text-signal">0{i + 1}</span>
                        <p className="text-small leading-relaxed text-fg-2 md:mt-2">{w}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </Chapter>
            )}

            {/* 2. The job */}
            <Chapter
              id="role"
              n={ch('role').n}
              total={chapters.length}
              meta={ch('role').meta}
              title={`What ${/^[AEIOU]/i.test(hub.roleName) ? 'an' : 'a'} ${hub.roleName} really does`}
              next={nextOf('role')}
            >
              {!story && (
                <Callout kicker="The role in 30 seconds">
                  <p className="speakable-direct-answer">{hub.directAnswer}</p>
                </Callout>
              )}
              <div data-reveal className="max-w-[68ch] space-y-4">
                {hub.whatTheRoleIs.map((p, i) => (
                  <p key={i} className="text-body leading-relaxed text-fg-2 md:text-prose">
                    {p}
                  </p>
                ))}
              </div>

              <Block title="Skills you need">
                <div className="grid gap-4 sm:grid-cols-2">
                  {hub.skills.map((s) => (
                    <div
                      key={s.area}
                      data-reveal
                      className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border"
                    >
                      <h4 className="text-h4 font-bold text-fg">{s.area}</h4>
                      <div className="mt-3">
                        <Ticks items={s.items} />
                      </div>
                    </div>
                  ))}
                </div>
              </Block>

              <Block id="expectations" title={exp.title} sub={exp.sub}>
                <div className="grid gap-4 lg:grid-cols-2">
                  {(['b2b', 'b2c'] as const).map((k) => {
                    const e = hub.expectations[k]
                    const primary = k === 'b2b'
                    return (
                      <div
                        key={k}
                        data-reveal
                        className={`rounded-3xl bg-surface p-5 shadow-lift md:p-6 ${
                          primary ? 'ring-2 ring-fg' : 'ring-1 ring-border'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-caption font-semibold ${
                              primary ? 'bg-fg text-bg' : 'bg-muted text-fg'
                            }`}
                          >
                            {primary ? exp.a : exp.b}
                          </span>
                          {primary && exp.aNote && (
                            <span className="text-caption font-medium text-signal-strong">
                              {exp.aNote}
                            </span>
                          )}
                        </div>
                        <h4 className="mt-3 text-h4 font-bold text-fg">{e.headline}</h4>
                        <div className="mt-3">
                          <Ticks items={e.points} />
                        </div>
                        <div className="mt-5 border-t border-border pt-4">
                          <div className="text-caption text-fg-3">Metrics you will own</div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {e.metrics.map((m) => (
                              <span
                                key={m}
                                className="inline-flex min-h-7 items-center rounded-full bg-muted px-2.5 text-caption font-medium text-fg-2"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div
                  data-reveal
                  className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-6"
                >
                  <h4 className="text-h4 font-bold text-fg">
                    {exp.differenceTitle ??
                      `How it differs from a classic ${hub.roleName.replace(/^AI /, '')} role`}
                  </h4>
                  <ul className="mt-3 grid gap-x-6 gap-y-2.5 md:grid-cols-2">
                    {hub.expectations.difference.map((d) => (
                      <li key={d} className="flex gap-3 text-small leading-relaxed text-fg-2">
                        <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-signal-strong" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Block>
            </Chapter>

            {/* 3. Pay and hiring */}
            <Chapter
              id="pay"
              n={ch('pay').n}
              total={chapters.length}
              meta={ch('pay').meta}
              title={
                hub.pay.title ??
                (hiringShown
                  ? `What a ${hub.shortName} earns, and who is hiring`
                  : `What a ${hub.shortName} earns`)
              }
              intro={hub.pay.intro}
              next={nextOf('pay')}
            >
              {medians.length > 1 && (
                <div data-reveal className="lc-tiles grid grid-cols-2 gap-3 md:grid-cols-4">
                  {medians.map(({ t, m }, i) => (
                    <div
                      key={t.region}
                      className={`min-w-0 rounded-3xl p-4 shadow-lift ${tint(i)}`}
                    >
                      <div className="text-caption text-fg-3">{tabLabel(t)} median</div>
                      <div className="mt-1 text-h3 font-bold tabular-nums text-fg">{m!.value}</div>
                      <div className="mt-0.5 text-caption text-fg-3">{t.sourceLabel}</div>
                    </div>
                  ))}
                </div>
              )}
              <div className="space-y-3">
                <PayExplorer tables={hub.pay.tables} />
                {hub.pay.crossCheck && (
                  <p className="max-w-[68ch] text-caption leading-relaxed text-fg-3">
                    {hub.pay.crossCheck}
                  </p>
                )}
                {ROLE_SALARIES[hub.slug] && (
                  <p className="text-small text-fg-2">
                    <Link
                      href={`/${hub.slug}/salary`}
                      className="font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
                    >
                      {ROLE_SALARIES[hub.slug].reported
                        ? `See what ${hub.shortName}s report they earn at well-known companies`
                        : `See every posted ${hub.shortName} offer, with in-hand pay`}
                    </Link>{' '}
                    ({ROLE_SALARIES[hub.slug].reported ? 'reported pay, plus ' : ''}
                    {ROLE_SALARIES[hub.slug].india.length + ROLE_SALARIES[hub.slug].us.length} job
                    posts that state a salary).
                  </p>
                )}
                <p className="text-small text-fg-2">
                  Got an Indian offer?{' '}
                  <Link
                    href="/salary-calculator"
                    className="font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
                  >
                    Turn the CTC into monthly in-hand pay
                  </Link>{' '}
                  on 2026-27 tax rules, or compare two offers.
                </p>
              </div>

              {hiringShown && (
                <Block
                  id="hiring"
                  title={hub.hiring.title ?? 'Who is hiring the most in 2025–26'}
                  sub={hub.hiring.intro}
                >
                  <Figure
                    label={`${hub.hiring.countLabel ?? `New ${hub.shortName} hires`} · ${hub.hiring.companies.length} rows · ${hub.hiring.sourceLabel}`}
                    title={`${/people/i.test(hires[0].name) ? `Employers with ${hires[0].name.toLowerCase()}` : hires[0].name}: the most ${hub.hiring.countLabel ? hub.hiring.countLabel.toLowerCase() : `new ${hub.shortName} hires`} (${hires[0].count.toLocaleString('en-US')})`}
                    sub={
                      hub.hiring.figureSub ??
                      `People who started in the title recently (next: ${hires
                        .slice(1, 3)
                        .map((c) => `${c.name} ${c.count.toLocaleString('en-US')}`)
                        .join(', ')}).`
                    }
                    source={[{ label: hub.hiring.sourceLabel, url: hub.hiring.sourceUrl }]}
                    updated={hub.hiring.asOf}
                    note={`How we counted: ${hub.hiring.method}`}
                    table={{
                      head: [
                        hub.hiring.segments ? 'Group' : 'Employer',
                        'Type',
                        hub.hiring.countLabel ?? 'New hires',
                      ],
                      rows: hub.hiring.companies.map((c) => [c.name, c.segment, c.count]),
                    }}
                    className="!my-0"
                  >
                    <BarList
                      rows={hub.hiring.companies.map((c) => ({
                        label: c.name,
                        value: c.count,
                        display: c.count.toLocaleString('en-US'),
                        note: c.segment,
                      }))}
                    />
                  </Figure>
                </Block>
              )}
            </Chapter>

            {/* 4. Get the interview */}
            {hub.getHired && (
              <Chapter
                id="get-hired"
                n={ch('get-hired').n}
                total={chapters.length}
                meta={ch('get-hired').meta}
                title="How to get the interview"
                intro={hub.getHired.intro}
                next={nextOf('get-hired')}
              >
                {ROLE_KITS[hub.slug] && (
                  <Block
                    id="documents"
                    title="Your resume and recommendation letter"
                    sub="Full guides for this role, with samples you can copy."
                  >
                    <KitLinks hub={hub} />
                  </Block>
                )}
                <Block
                  title="Rewrite your resume bullets"
                  sub="Weak bullets list duties. Strong ones show a result with a number."
                >
                  <div className="space-y-3">
                    {hub.getHired.bullets.map((b) => (
                      <div
                        key={b.strong}
                        data-reveal
                        className="grid overflow-hidden rounded-3xl bg-surface shadow-lift ring-1 ring-border md:grid-cols-2"
                      >
                        <div className="p-4 md:p-5">
                          <div className="text-caption font-medium text-fg-3">Before</div>
                          <p className="mt-1 text-small leading-relaxed text-fg-2 line-through decoration-border-strong">
                            {b.weak}
                          </p>
                        </div>
                        <div className="border-t border-border bg-signal-tint/60 p-4 md:border-l md:border-t-0 md:p-5">
                          <div className="text-caption font-semibold text-signal-ink">After</div>
                          <p className="mt-1 text-small leading-relaxed text-fg">{b.strong}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    data-reveal
                    className="grid gap-6 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:grid-cols-[1fr_auto] md:items-end md:p-6"
                  >
                    <Ticks items={hub.getHired.resumeTips} />
                    <Link
                      href="/free-resume-builder"
                      className="inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    >
                      Free resume builder <ArrowRightIcon />
                    </Link>
                  </div>
                </Block>

                <Block title="Where the jobs are">
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {hub.getHired.channels.map((c, ci) => {
                      const inner = (
                        <>
                          <div className="flex items-center gap-1 text-small font-semibold text-fg">
                            {c.name}
                            {c.url && <ArrowUpRightIcon className="h-3.5 w-3.5 text-fg-3" />}
                          </div>
                          <p className="mt-1 text-caption leading-relaxed text-fg-2">{c.how}</p>
                        </>
                      )
                      const cls = `block min-w-0 rounded-3xl p-4 shadow-lift ${tint(ci)}`
                      return c.url ? (
                        <a
                          key={c.name}
                          data-reveal
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${cls} ${linkCard}`}
                        >
                          {inner}
                        </a>
                      ) : (
                        <div key={c.name} data-reveal className={cls}>
                          {inner}
                        </div>
                      )
                    })}
                  </div>
                </Block>

                <div className="grid items-start gap-4 lg:grid-cols-2">
                  <div
                    data-reveal
                    className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-6"
                  >
                    <div className="text-caption font-semibold text-signal-strong">
                      Message the hiring manager
                    </div>
                    <h3 className="mt-1.5 text-h4 font-bold text-fg">
                      {hub.getHired.outreach.title}
                    </h3>
                    <p className="mt-3 whitespace-pre-line rounded-2xl bg-muted p-4 text-small leading-relaxed text-fg">
                      {hub.getHired.outreach.body}
                    </p>
                    {hub.getHired.outreach.note && (
                      <p className="mt-3 text-caption leading-relaxed text-fg-3">
                        {hub.getHired.outreach.note}
                      </p>
                    )}
                  </div>
                  <div
                    data-reveal
                    className="rounded-3xl bg-surface p-5 shadow-lift ring-2 ring-fg md:p-6"
                  >
                    <div className="text-caption font-semibold text-signal-strong">
                      Proof of work
                    </div>
                    <h3 className="mt-1.5 text-h4 font-bold text-fg">
                      {hub.getHired.proofOfWork.title}
                    </h3>
                    <p className="mt-2 text-small leading-relaxed text-fg-2">
                      {hub.getHired.proofOfWork.why}
                    </p>
                    <ol className="mt-4 space-y-3">
                      {hub.getHired.proofOfWork.steps.map((st, i) => (
                        <li
                          key={st}
                          className="flex items-start gap-3 text-small leading-relaxed text-fg-2"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-fg text-caption tabular-nums text-bg">
                            {i + 1}
                          </span>
                          {st}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </Chapter>
            )}

            {/* 5. Crack the interview */}
            <Chapter
              id="interview"
              n={ch('interview').n}
              total={chapters.length}
              meta={ch('interview').meta}
              title="Crack the interview"
              intro="First see the rounds you will face. Then practise every question out loud before you open the answer."
              next={nextOf('interview')}
            >
              <Block
                id="process"
                title="The rounds, by company type"
                sub="Typical loops. Each company varies, so confirm the rounds with your recruiter."
              >
                <div className="grid gap-4 md:grid-cols-2">
                  {hub.process.map((p) => (
                    <div
                      key={p.companyType}
                      data-reveal
                      className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border"
                    >
                      <h4 className="text-h4 font-bold text-fg">{p.companyType}</h4>
                      <ol className="mt-4 space-y-0">
                        {p.rounds.map((r, i) => (
                          <li key={r} className="relative flex gap-3 pb-4 last:pb-0">
                            {i < p.rounds.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="absolute left-[11px] top-6 h-[calc(100%-20px)] w-px bg-border"
                              />
                            )}
                            <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-caption tabular-nums text-fg-2">
                              {i + 1}
                            </span>
                            <span className="pt-0.5 text-small leading-relaxed text-fg-2">{r}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
                {ROLE_INTERVIEW_TIPS[hub.slug] && (
                  <p className="mt-4 text-small text-fg-2">
                    <Link
                      href={interviewTipsPath(hub.slug)}
                      className="font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
                    >
                      Tips for each round, from {tipStats(ROLE_INTERVIEW_TIPS[hub.slug]).nLoops}{' '}
                      mapped interview loops
                    </Link>
                    : what each round is scored on, what to do and avoid, and weak vs strong
                    answers.
                  </p>
                )}
              </Block>

              <Block
                id="questions"
                title={`${totalQuestions} ${hub.shortName} interview questions`}
                sub="Each answer shows how you could respond and what the interviewer is listening for. Say yours out loud first."
              >
                <PracticeCounter slug={hub.slug} total={totalQuestions} />
                {(() => {
                  const mix = hub.questionGroups.map((g) => ({
                    label: g.title,
                    reported: g.questions.filter(isReported).length,
                    written: g.questions.filter((q) => !isReported(q)).length,
                  }))
                  const rep = mix.reduce((a, m) => a + m.reported, 0)
                  const anyOfficial = hub.questionGroups.some((g) =>
                    g.questions.some((q) => q.official)
                  )
                  const size = (m: (typeof mix)[number]) => m.reported + m.written
                  const most = Math.max(...mix.map(size))
                  const tops = mix.filter((m) => size(m) === most)
                  if (rep === 0) return null
                  return (
                    <Figure
                      label={`Question bank · ${totalQuestions} questions · ${rep} ${anyOfficial ? 'reported or published by firms' : 'reported by candidates'}`}
                      title={
                        tops.length === 1
                          ? `${tops[0].label} is the biggest set: ${most} of ${totalQuestions} questions`
                          : `${tops.map((t) => t.label).join(' and ')} are the biggest sets: ${most} questions each`
                      }
                      sub={`Reported questions come from candidates’ write-ups${anyOfficial ? ' or the firms’ own practice cases' : ''} (linked on each question); practice questions are ones we wrote to cover gaps.`}
                      source={[{ label: 'Sources linked on each question below' }]}
                      updated={`Updated ${hub.lastUpdated}`}
                      table={{
                        head: ['Group', 'Reported', 'Practice'],
                        rows: mix.map((m) => [m.label, m.reported, m.written]),
                      }}
                      className="!my-0"
                    >
                      <BarList
                        rows={mix.map((m) => ({
                          label: m.label,
                          value: m.reported + m.written,
                          display: `${m.reported + m.written} (${m.reported} reported)`,
                        }))}
                      />
                    </Figure>
                  )
                })()}
                {ROLE_CONCEPTS[hub.slug] && (
                  <p className="text-small text-fg-2">
                    Shaky on the basics behind these questions?{' '}
                    <Link
                      href={`/${hub.slug}/concepts`}
                      className="font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
                    >
                      Learn the {ROLE_CONCEPTS[hub.slug].concepts.length} concepts they test, with
                      worked examples and a quiz
                    </Link>
                    .
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {hub.questionGroups.map((g) => (
                    <a
                      key={g.id}
                      href={`#q-${g.id}`}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-4 text-small text-fg-2 ring-1 ring-inset ring-border hover:text-fg hover:ring-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    >
                      {g.title}
                      <span className="text-caption tabular-nums text-fg-3">
                        {g.questions.length}
                      </span>
                    </a>
                  ))}
                </div>
                {(() => {
                  let idx = 0
                  return hub.questionGroups.map((g, gi) => (
                    <div key={g.id} id={`q-${g.id}`} className="scroll-mt-32 space-y-3 pt-2">
                      <div data-reveal>
                        <h4 className="text-h4 font-bold text-fg">{g.title}</h4>
                        <p className="mt-1 text-small text-fg-2">{g.blurb}</p>
                      </div>
                      <div className="space-y-2.5">
                        {g.questions.map((q, qi) => {
                          idx += 1
                          return (
                            <QuestionItem
                              key={q.q}
                              slug={hub.slug}
                              qid={`${g.id}-${qi}`}
                              index={idx}
                              q={splitAsked(q.q).text}
                              tags={[
                                q.round,
                                splitAsked(q.q).askedAt
                                  ? `Asked at ${splitAsked(q.q).askedAt} · via ${splitAsked(q.q).via}`
                                  : q.source
                                    ? `${q.official ? 'Published' : 'Reported'} · ${q.source.label}`
                                    : undefined,
                                q.reportedAt,
                              ].filter((t): t is string => !!t)}
                              answer={q.answer}
                              lookFor={q.lookFor}
                              criteria={toCriteria(q.lookFor, q.criteria)}
                              source={q.source}
                              official={q.official}
                              defaultOpen={gi === 0 && qi === 0}
                            />
                          )
                        })}
                      </div>
                    </div>
                  ))
                })()}
                <div
                  data-reveal
                  className="flex flex-col gap-4 rounded-2xl bg-signal-tint p-5 ring-1 ring-inset ring-signal/15 sm:flex-row sm:items-center sm:justify-between md:p-6"
                >
                  <div>
                    <div className="text-h4 font-bold text-fg">
                      Reading answers is not practice.
                    </div>
                    <p className="mt-1 text-small text-fg-2">
                      Answer these out loud to an AI interviewer and get feedback in minutes.
                    </p>
                  </div>
                  <Link
                    href="/free-mock-interview"
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-signal px-5 text-small font-semibold text-white hover:bg-signal-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    Start a mock interview <ArrowRightIcon />
                  </Link>
                </div>
              </Block>
            </Chapter>

            {/* 6. Prepare */}
            <Chapter
              id="prepare"
              n={ch('prepare').n}
              total={chapters.length}
              meta={ch('prepare').meta}
              title="Your prep plan and resources"
              intro="Pick the plan that matches the time you have. Then learn the AI skills this role now expects, and go deeper with the best free resources."
            >
              {!hub.getHired && ROLE_KITS[hub.slug] && (
                <Block
                  id="documents"
                  title="Your resume and recommendation letter"
                  sub="Full guides for this role, with samples you can copy."
                >
                  <KitLinks hub={hub} />
                </Block>
              )}
              <Block
                id="plan"
                title="Pick your plan: 7, 14 or 30 days"
                sub="Tick tasks off as you go (saved on this device), and put the sessions in your calendar so they actually happen."
              >
                <div className="grid items-start gap-4 md:grid-cols-3">
                  {hub.plans.map((p, i) => (
                    <PlanTracker
                      key={p.days}
                      slug={hub.slug}
                      roleName={hub.roleName}
                      days={p.days}
                      title={p.title}
                      tasks={p.tasks}
                      defaultOpen={i === 0}
                    />
                  ))}
                </div>
                <p className="mt-4 text-small text-fg-2">
                  Interview already booked?{' '}
                  <Link
                    href={`/interview-prep-plan#role=${hub.slug}`}
                    className="font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
                  >
                    Build a day-by-day plan from your interview date
                  </Link>
                  , with the rounds you face and the time you have.
                </p>
              </Block>

              <Block
                id="ai-skills"
                title={`AI skills for ${/^[AEIOU]/i.test(hub.shortName) ? 'an' : 'a'} ${hub.shortName}`}
                sub="Most interviews now ask how you use AI. Learn what LLMs are, practise with the free OpenAI and Anthropic courses, then build one small agent or automation you can show."
              >
                {hub.aiAngle && (
                  <Callout kicker="Why it matters for this role">{hub.aiAngle}</Callout>
                )}
                {roleLessons.length > 0 && (
                  <div className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-6">
                    <div className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
                      Learn AI · {roleLessons.length} free lessons · in this order
                    </div>
                    <h3 className="mt-2 text-h3 font-bold text-fg">
                      The AI you will be asked about as{' '}
                      {/^[AEIOU]/i.test(hub.shortName) ? 'an' : 'a'} {hub.shortName}
                    </h3>
                    <ol className="mt-4 divide-y divide-border">
                      {roleLessons.map(({ lesson, why }, i) => (
                        <li key={lesson.slug}>
                          <Link
                            href={`/learn-ai/${lesson.slug}`}
                            className="group flex items-start gap-3 py-3.5"
                          >
                            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-caption font-semibold tabular-nums text-fg-2">
                              {i + 1}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-baseline gap-x-2">
                                <span className="text-h4 font-bold text-fg group-hover:underline">
                                  {lesson.title}
                                </span>
                                <span className="text-caption text-fg-3">
                                  {lesson.minutes} min · {lesson.level}
                                </span>
                              </span>
                              <span className="mt-0.5 block text-small leading-relaxed text-fg-2">
                                {why}
                              </span>
                            </span>
                            <ArrowRightIcon className="mt-1.5 h-4 w-4 shrink-0 text-fg-3 group-hover:text-signal-strong" />
                          </Link>
                        </li>
                      ))}
                    </ol>
                    <Link
                      href="/learn-ai"
                      className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-full text-small font-semibold text-signal-strong hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    >
                      The full Learn AI path · {LEARN_AI_COUNT} lessons, free <ArrowRightIcon />
                    </Link>
                  </div>
                )}
                <ol className="grid gap-3 md:grid-cols-2">
                  {ai.map((r, i) => (
                    <li key={r.id} data-reveal className="min-w-0">
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex h-full flex-col p-5 ${linkCard} ${tint(i)}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex min-h-7 items-center rounded-full px-2.5 text-caption font-semibold ${
                              r.level === 'Start here'
                                ? 'bg-signal-tint text-signal-ink'
                                : 'bg-white/85 text-fg'
                            }`}
                          >
                            {r.level}
                          </span>
                          <span className="text-caption text-fg-3">{r.publisher}</span>
                        </div>
                        <div className="mt-3 flex items-start gap-1 text-h4 font-bold text-fg group-hover:underline">
                          {r.title}
                          <ArrowUpRightIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-fg-3" />
                        </div>
                        <p className="mt-1.5 text-small leading-relaxed text-fg-2">{r.why}</p>
                        <p className="mt-auto flex gap-2 border-t border-border pt-3 text-small leading-relaxed text-fg">
                          <SparkIcon className="mt-0.5 h-4 w-4 shrink-0 text-signal-strong" />
                          <span>
                            <span className="font-semibold">Key idea: </span>
                            {r.takeaway}
                          </span>
                        </p>
                      </a>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/free-resources#ai-skills"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full text-small font-semibold text-signal-strong hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  All free AI and interview resources <ArrowRightIcon />
                </Link>
              </Block>

              <Block id="resources" title={`The best resources for ${hub.shortName} interviews`}>
                {hub.mustKnow && (
                  <Callout kicker="The one thing to understand">{hub.mustKnow}</Callout>
                )}
                <div className="grid gap-3 md:grid-cols-2">
                  {hub.resources.map((r, ri) => {
                    const internal = r.url.startsWith('/')
                    const body = (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex min-h-7 items-center rounded-full bg-white/85 px-2.5 text-caption font-semibold text-fg">
                            {r.kind}
                          </span>
                          {r.free && (
                            <span className="text-caption font-medium text-signal-strong">
                              Free
                            </span>
                          )}
                        </div>
                        <div className="mt-3 flex items-start gap-1 text-h4 font-bold text-fg group-hover:underline">
                          {r.title}
                          {!internal && (
                            <ArrowUpRightIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-fg-3" />
                          )}
                        </div>
                        <p className="mt-1.5 text-small leading-relaxed text-fg-2">
                          <span className="font-medium text-fg">Why it matters: </span>
                          {r.why}
                        </p>
                      </>
                    )
                    const cls = `group block h-full min-w-0 p-5 ${linkCard} ${tint(ri)}`
                    return internal ? (
                      <Link key={r.title} href={r.url} data-reveal className={cls}>
                        {body}
                      </Link>
                    ) : (
                      <a
                        key={r.title}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-reveal
                        className={cls}
                      >
                        {body}
                      </a>
                    )
                  })}
                </div>
                <div className="flex flex-wrap gap-2">
                  {hub.related.map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-4 text-small text-fg ring-1 ring-inset ring-border hover:ring-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    >
                      {r.label} <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </Block>
            </Chapter>
          </div>
        </div>

        {/* ---------- Do it with AI: prompts that open in Claude or ChatGPT ---------- */}
        <section id="ai-prompts" className="scroll-mt-24 border-t border-border py-16 md:py-20">
          <div className={container}>
            <PromptKit
              title={`Write your ${hub.shortName} documents with AI`}
              sub="The guides and templates are on this site. If you want AI to draft from your own facts, one tap opens Claude or ChatGPT with the prompt typed in: your resume, your cover letter and your recommendation letter."
              prompts={hubPrompts(
                hub,
                ROLE_KITS[hub.slug]?.resume.keywords.flatMap((g) => g.terms)
              )}
            />
            <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:flex-row sm:items-center sm:justify-between md:p-6">
              <div className="max-w-xl">
                <div className="text-h4 font-bold text-fg">
                  Practise the interview out loud, here
                </div>
                <p className="mt-1 text-small text-fg-2">
                  Mock interviews run on Tough Tongue AI: a voice interviewer asks {hub.shortName}{' '}
                  questions, follows up, and gives feedback on each answer.
                </p>
              </div>
              <MockInterviewButton caption={false} />
            </div>
          </div>
        </section>

        <MockInterviewCTA
          roleName={hub.shortName}
          questions={hub.questionGroups
            .flatMap((g) => g.questions.map((x) => x.q.replace(/\s*\(.*?\)\s*$/, '').trim()))
            .filter((q) => q.length > 12 && q.length <= 110)
            .slice(0, 4)}
        />

        <div className={`${container} space-y-16 py-16 md:py-24`}>
          {/* More role hubs */}
          <section aria-labelledby="more-hubs" className="space-y-5">
            <h2 id="more-hubs" className="text-h2 font-bold tracking-[-0.02em] text-fg">
              Prepare for another new-age role
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ROLE_HUB_LIST.filter((h) => h.slug !== hub.slug).map((h, i) => (
                <Link
                  key={h.slug}
                  href={`/${h.slug}`}
                  className={`group min-w-0 p-5 ${linkCard} ${tint(i)}`}
                >
                  <div className="flex items-center justify-between gap-2 text-h4 font-bold text-fg">
                    {h.roleName}
                    <ArrowRightIcon className="h-4 w-4 text-fg-3 transition-transform duration-fast group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-1 text-caption text-fg-2">
                    {h.questionGroups.reduce((n, g) => n + g.questions.length, 0)} questions · pay ·
                    prep plan
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Hand-picked YouTube videos for this role (data/videos.ts) */}
          <VideoShelf shelf={hub.slug} />

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 space-y-5">
            <h2 id="faq-title" className="text-h2 font-bold tracking-[-0.02em] text-fg">
              {hub.roleName}: frequently asked questions
            </h2>
            <div className="max-w-3xl space-y-2.5">
              {hub.faqs.map((f, i) => (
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
          </section>
        </div>
      </div>
    </DomainLayout>
  )
}
