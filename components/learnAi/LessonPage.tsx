import Link from 'next/link'
import VideoCard from '@/components/videos/VideoCard'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import { RevealRoot } from '@/components/roleHub/JourneyClient'
import { CopyButton } from '@/components/roleKits/KitClient'
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '@/components/roleHub/icons'
import type { LessonStep } from '@/data/learnAi/types'
import { DoneMark, MarkComplete, Quiz, YouTubeFacade } from './LearnAiClient'
import { LEARN_AI_COURSE, type AnyLesson, type CourseConfig } from './course'
import MoeCalculator from './MoeCalculator'
import SpotTheMistake from './SpotTheMistake'
import AiFeatureCost from './AiFeatureCost'
import InstructionFileChecker from './InstructionFileChecker'
import PermissionRuleTester from './PermissionRuleTester'
import QuantFitCalculator from './QuantFitCalculator'
import QuantSizeTable from './QuantSizeTable'
import { LessonVisualBlock, WorkflowBlock } from './LessonVisuals'
import { ROUNDS as SPOT_ROUNDS } from '@/data/learnAi/dataAnalysisPractice'
import { MOE_MODELS, activePct, weightsGB } from '@/data/learnAi/moeModels'
import { PRICED_MODELS, PRICE_CHECKED } from '@/data/learnAi/aiFeatureCost'
import { CHECKED as IF_CHECKED } from '@/data/learnAi/instructionFile'
import { CHECKED as PR_CHECKED, TEST_CALLS as PR_CALLS } from '@/data/learnAi/permissionRules'
import { rolesForLesson } from '@/data/learnAi/roleLessons'
import { QUANT_CHECKED } from '@/data/learnAi/quantization'
import { ROLE_HUBS } from '@/data/roleHubs'
import { AiPrompt } from '@/components/ai/AiPrompt'
import { tutorPrompt } from '@/data/aiPrompts'
import MockInterviewButton from '@/components/ai/MockInterviewButton'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import LessonRailToc, { type RailItem } from './LessonRailToc'

// One lesson of a course (Learn AI by default; the Paul Graham course passes its own config).
// Signal Paper, see the signal-paper-ui skill.
// Flow: short answer → steps → straight from the source → words → watch → try → check → next.

const SITE = 'https://www.autointerviewai.com'
const container = 'mx-auto w-full max-w-[1200px] px-5 md:px-8'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

function SectionHead({
  id,
  k,
  title,
  sub,
}: {
  id: string
  k: string
  title: string
  sub?: string
}) {
  return (
    <header data-reveal className="max-w-2xl">
      <div className={`${kicker} text-signal-strong`}>{k}</div>
      <h2 id={id} className="mt-3 text-h2 font-semibold text-fg">
        {title}
      </h2>
      {sub && <p className="mt-2 text-body text-fg-2">{sub}</p>}
    </header>
  )
}

function Flow({ items }: { items: string[] }) {
  return (
    <ol
      aria-label="How it flows"
      className="flex flex-col items-stretch gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-3"
    >
      {items.map((it, i) => (
        <li key={it + i} className="flex flex-col items-center gap-1.5 sm:flex-row">
          <span className="w-full rounded-xl border border-border bg-surface px-3.5 py-2 text-center text-small font-medium text-fg sm:w-auto">
            {it}
          </span>
          {i < items.length - 1 && (
            <span aria-hidden="true" className="text-fg-3">
              <span className="sm:hidden">↓</span>
              <span className="hidden px-1 sm:inline">→</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

function Step({ step, n, last }: { step: LessonStep; n: number; last: boolean }) {
  return (
    <li
      id={`step-${n}`}
      className="relative grid scroll-mt-24 grid-cols-[32px_minmax(0,1fr)] gap-4 md:gap-6"
    >
      <div className="relative flex justify-center">
        <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-fg text-caption tabular-nums text-white">
          {n}
        </span>
        {!last && <span aria-hidden="true" className="absolute bottom-0 top-9 w-px bg-border" />}
      </div>
      <div data-reveal className={`min-w-0 ${last ? '' : 'pb-12 md:pb-14'}`}>
        <h2 className="pt-0.5 text-h3 font-semibold text-fg">{step.heading}</h2>
        <div className="mt-3 max-w-[68ch] space-y-3 text-body text-fg md:text-prose">
          {step.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {step.bullets && (
          <ul className="mt-4 max-w-[68ch] space-y-2">
            {step.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-body text-fg-2">
                <span
                  aria-hidden="true"
                  className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
        {step.flow && (
          <div className="mt-5">
            <Flow items={step.flow} />
          </div>
        )}
        {step.example && (
          <figure className="mt-5 max-w-[72ch]">
            <figcaption className="flex items-center justify-between gap-3">
              <span className={`${kicker} text-fg-3`}>{step.example.label}</span>
              {step.example.code && <CopyButton text={step.example.text} />}
            </figcaption>
            {step.example.code ? (
              <pre
                // Scrollable code must be keyboard-focusable (WCAG 2.1.1)
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                tabIndex={0}
                className="mt-2 overflow-x-auto rounded-2xl bg-muted p-4 text-caption leading-relaxed text-fg ring-1 ring-border md:text-small"
              >
                <code>{step.example.text}</code>
              </pre>
            ) : (
              <div className="mt-2 whitespace-pre-line rounded-2xl border border-border bg-muted/60 p-4 text-small leading-relaxed text-fg md:text-body">
                {step.example.text}
              </div>
            )}
          </figure>
        )}
        {step.workflow && <WorkflowBlock w={step.workflow} />}
        {step.visual && (
          <div className="mt-2">
            <LessonVisualBlock v={step.visual} />
          </div>
        )}
        {step.keyIdea && (
          <div className="mt-5 flex max-w-[68ch] flex-col gap-1.5 rounded-2xl bg-sun-soft p-4 ring-1 ring-border sm:flex-row sm:gap-3">
            <span className={`${kicker} shrink-0 pt-0.5 text-signal-ink`}>Key idea</span>
            <p className="text-body font-medium text-fg">{step.keyIdea}</p>
          </div>
        )}
      </div>
    </li>
  )
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 space-y-6 border-t border-border pt-12 md:pt-16"
    >
      {children}
    </section>
  )
}

export default function LessonPage({
  lesson,
  course = LEARN_AI_COURSE,
}: {
  lesson: AnyLesson
  course?: CourseConfig
}) {
  const base = course.basePath
  const url = `${SITE}${base}/${lesson.slug}`
  const track = course.getTrack(lesson.track)
  const { prev, next } = course.getNeighbours(lesson.slug)
  const trackLessons = course.lessonsByTrack(lesson.track)
  const total = course.lessons.length
  const pct = Math.round((lesson.order / total) * 100)
  // Desktop rail map of this lesson: its steps, then the two things to do.
  const railItems: RailItem[] = [
    ...lesson.steps.map((st, i) => ({ id: `step-${i + 1}`, label: st.heading, n: i + 1 })),
    { id: 'try', label: course.tryTitle },
    { id: 'check', label: 'Check yourself' },
  ]
  // Role hubs that send people to this lesson (Learn AI only): gives readers a next step that
  // matches why they are learning, high on the page (NN/g: most viewing time is in 2 screens).
  // The closing panel cycles this lesson's own question-shaped step headings.
  // Only headings that read as a standalone interviewer question (no labels, years, pronouns
  // without an antecedent, prices or the reader's own voice); otherwise the course questions.
  const ownQs = lesson.steps
    .map((st) => st.heading.trim())
    .filter(
      (h) =>
        h.endsWith('?') &&
        !h.includes(':') &&
        !/^\d/.test(h) &&
        !/\b(it|I|my|PG|cost|costs|plan|plans|price)\b/.test(h) &&
        h.length <= 70
    )
  const interviewQs = (ownQs.length >= 2 ? ownQs : [...ownQs, ...course.interviewQuestions]).slice(
    0,
    4
  )
  const roles =
    course.id === LEARN_AI_COURSE.id
      ? rolesForLesson(lesson.slug).flatMap((r) => {
          const hub = ROLE_HUBS[r.hub]
          return hub ? [{ ...r, name: hub.roleName }] : []
        })
      : []

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: course.name, item: `${SITE}${base}` },
        { '@type': 'ListItem', position: 3, name: lesson.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: lesson.h1,
      headline: lesson.metaTitle,
      description: lesson.metaDescription,
      url,
      inLanguage: 'en',
      learningResourceType: 'Lesson',
      educationalLevel: lesson.level,
      timeRequired: `PT${lesson.minutes}M`,
      isAccessibleForFree: true,
      teaches: lesson.keyTerms.map((t) => t.term),
      position: lesson.order,
      isPartOf: {
        '@type': 'Course',
        name: course.courseName,
        url: `${SITE}${base}`,
        provider: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
      },
      publisher: { '@type': 'Organization', name: 'Auto Interview AI', url: SITE },
      citation: lesson.sources.map((s) => s.url),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: lesson.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  return (
    <DomainLayout currentPath={base}>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
      <RevealRoot />

      <div className="bg-bg text-fg">
        {/* Path progress: a hairline at the top showing where this lesson sits in the path */}
        <div className="h-0.5 bg-border" aria-hidden="true">
          <div className="h-full bg-signal" style={{ width: `${pct}%` }} />
        </div>

        <div
          className={`${container} pb-16 pt-8 md:pt-12 lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-14`}
        >
          {/* ---------- Track rail (desktop) ---------- */}
          <aside className="hidden lg:block" aria-label="Lesson navigation">
            <div className="sticky top-24 -ml-1 max-h-[calc(100dvh-7rem)] space-y-6 overflow-y-auto overscroll-contain pb-4 pl-1 pr-1">
              <Link
                href={base}
                className="text-small font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline"
              >
                ← All {total} lessons
              </Link>
              <LessonRailToc items={railItems} />
              <div className="rounded-2xl bg-surface p-4 ring-1 ring-border">
                <div className={`${kicker} text-fg-3`}>Say it out loud</div>
                <p className="mt-1.5 text-small leading-snug text-fg-2">
                  Explain this lesson to a voice interviewer and hear where it gets fuzzy.
                </p>
                <Link
                  href="/free-mock-interview"
                  className="group mt-3 inline-flex min-h-11 items-center gap-2 text-small font-semibold text-signal-strong underline-offset-4 hover:underline"
                >
                  <span aria-hidden="true" className="flex h-4 items-center gap-[2px]">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className="mi-bar mi-bar-brief w-[2px] rounded-full bg-signal"
                        style={{ animationDelay: `${i * 140}ms` }}
                      />
                    ))}
                  </span>
                  Free mock interview
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-base group-hover:translate-x-0.5" />
                </Link>
              </div>
              <nav aria-label={`Lessons in ${track.title}`} className="space-y-4">
                <div>
                  <div className={`${kicker} text-fg-3`}>Track {track.n}</div>
                  <div className="mt-1 text-body font-semibold text-fg">{track.title}</div>
                </div>
                <ol className="space-y-1">
                  {trackLessons.map((l) => {
                    const current = l.slug === lesson.slug
                    return (
                      <li key={l.slug}>
                        <Link
                          href={`${base}/${l.slug}`}
                          aria-current={current ? 'page' : undefined}
                          className={`flex items-center gap-3 rounded-xl px-2 py-1.5 text-small transition-colors duration-fast ${
                            current ? 'bg-muted font-semibold text-fg' : 'text-fg-2 hover:bg-muted'
                          }`}
                        >
                          <DoneMark slug={l.slug} n={l.order} storageKey={course.storageKey} />
                          <span className="min-w-0 leading-snug">{l.title}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ol>
              </nav>
            </div>
          </aside>

          <article className="min-w-0">
            {/* ---------- Header ---------- */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-caption text-fg-3"
            >
              <Link
                href={base}
                className="inline-flex min-h-11 items-center underline-offset-4 hover:text-fg hover:underline"
              >
                {course.name}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={`${base}#${track.id}`}
                className="inline-flex min-h-11 items-center underline-offset-4 hover:text-fg hover:underline"
              >
                {track.title}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-fg-2">{lesson.title}</span>
            </nav>
            <div className={`${kicker} mt-6 text-signal-strong`}>
              Lesson {lesson.order} of {total} · Track {track.n}: {track.title}
            </div>
            <h1 className="mt-3 max-w-[22ch] text-[clamp(1.9rem,1.3rem+2.2vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-fg md:max-w-[26ch]">
              {lesson.h1}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex h-7 items-center rounded-full bg-sun-soft px-3 text-caption font-semibold text-fg">
                {lesson.level}
              </span>
              <span className="inline-flex h-7 items-center rounded-full bg-signal-tint px-3 text-caption font-semibold text-signal-ink">
                {lesson.minutes} min
              </span>
              <span className="inline-flex h-7 items-center rounded-full bg-leaf-soft px-3 text-caption font-semibold text-leaf-ink">
                {lesson.steps.length} steps
              </span>
              {lesson.videos.length > 0 && (
                <span className="inline-flex h-7 items-center rounded-full bg-muted px-3 text-caption font-semibold text-fg-2">
                  {lesson.videos.length} video{lesson.videos.length > 1 ? 's' : ''}
                </span>
              )}
              <span className="inline-flex h-7 items-center rounded-full bg-muted px-3 text-caption font-medium text-fg-2">
                Free · no login
              </span>
            </div>

            <div className="lc-answer mt-8 max-w-[72ch] rounded-3xl bg-surface p-6 shadow-lift ring-1 ring-border md:p-7">
              <div className={`${kicker} text-fg-3`}>The short answer</div>
              <p className="mt-2 text-body text-fg md:text-body-lg">{lesson.tldr}</p>
            </div>
            {course.disclaimer && (
              <p className="mt-3 max-w-[72ch] text-caption text-fg-3">{course.disclaimer}</p>
            )}
            {roles.length > 0 && (
              <div className="mt-4 flex max-w-[72ch] flex-wrap items-center gap-2">
                <span className="text-small text-fg-2">Part of the interview prep for</span>
                {roles.map((r) => (
                  <Link
                    key={r.hub}
                    href={`/${r.hub}#ai-skills`}
                    className="inline-flex min-h-11 items-center rounded-full bg-signal-tint px-3 py-1 text-small font-medium text-signal-ink ring-1 ring-inset ring-signal/15 transition-colors duration-fast hover:bg-signal/10"
                  >
                    {r.name}
                  </Link>
                ))}
                <a
                  href="#roles"
                  className="text-small font-medium text-fg-2 underline decoration-border-strong underline-offset-4 hover:text-fg"
                >
                  Why it matters
                </a>
              </div>
            )}

            <div className="mt-6">
              <MockInterviewButton label={course.endCta.label} />
            </div>

            {/* ---------- Steps ---------- */}
            <ol className="mt-12 md:mt-16" aria-label="Lesson steps">
              {lesson.steps.map((s, i) => (
                <Step key={s.heading} step={s} n={i + 1} last={i === lesson.steps.length - 1} />
              ))}
            </ol>

            <div className="mt-16 space-y-16">
              {/* ---------- Straight from the source ---------- */}
              {lesson.fromTheSource && lesson.fromTheSource.length > 0 && (
                <Section id="from-the-source">
                  <SectionHead
                    id="from-the-source-title"
                    k={course.sourceSection.kicker}
                    title={course.sourceSection.title}
                    sub={course.sourceSection.sub}
                  />
                  <div className="space-y-4">
                    {lesson.fromTheSource.map((s) => (
                      <div
                        key={s.who + s.work}
                        data-reveal
                        className="rounded-3xl bg-surface p-5 ring-1 ring-border md:p-6"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <div>
                            <div className="text-h4 font-semibold text-fg">{s.who}</div>
                            <div className="text-caption text-fg-3">{s.role}</div>
                          </div>
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-1 text-small font-medium text-signal-strong underline-offset-4 hover:underline"
                          >
                            {s.work} <ArrowUpRightIcon />
                          </a>
                        </div>
                        <dl className="mt-4 divide-y divide-border border-t border-border">
                          <div className="grid gap-1 py-4 md:grid-cols-[150px_minmax(0,1fr)] md:gap-6">
                            <dt className={`${kicker} text-fg-3`}>1 · Understand</dt>
                            <dd className="max-w-[68ch] text-body text-fg">{s.idea}</dd>
                          </div>
                          <div className="grid gap-1 py-4 md:grid-cols-[150px_minmax(0,1fr)] md:gap-6">
                            <dt className={`${kicker} text-fg-3`}>2 · Break it down</dt>
                            <dd>
                              <ul className="max-w-[68ch] space-y-1.5">
                                {s.breakdown.map((b) => (
                                  <li key={b} className="flex gap-3 text-body text-fg-2">
                                    <span
                                      aria-hidden="true"
                                      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-fg-3"
                                    />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                          <div className="grid gap-1 pt-4 md:grid-cols-[150px_minmax(0,1fr)] md:gap-6">
                            <dt className={`${kicker} text-signal-strong`}>3 · Use it</dt>
                            <dd className="max-w-[68ch] text-body font-medium text-fg">{s.use}</dd>
                          </div>
                        </dl>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {/* ---------- Key terms ---------- */}
              <Section id="words">
                <SectionHead
                  id="words-title"
                  k={`${lesson.keyTerms.length} terms`}
                  title="Words to know"
                />
                <dl className="grid gap-3 sm:grid-cols-2">
                  {lesson.keyTerms.map((t) => (
                    <div
                      key={t.term}
                      data-reveal
                      className="rounded-2xl bg-surface p-4 ring-1 ring-border md:p-5"
                    >
                      <dt className="text-body font-semibold text-fg">{t.term}</dt>
                      <dd className="mt-1 text-small leading-relaxed text-fg-2">{t.meaning}</dd>
                    </div>
                  ))}
                </dl>
              </Section>

              {/* ---------- Videos ---------- */}
              {lesson.videos.length > 0 && (
                <Section id="watch">
                  <SectionHead
                    id="watch-title"
                    k={`Watch and learn · plays here`}
                    title="Watch"
                    sub="Hand-picked from the people who explain this best. The video loads only when you press play."
                  />
                  <div
                    className={`grid gap-6 ${lesson.videos.length > 1 ? 'lg:grid-cols-2' : 'max-w-4xl'}`}
                  >
                    {lesson.videos.slice(0, 2).map((v, i) => (
                      <VideoCard
                        size="lg"
                        key={v.youtubeId}
                        tone={(['sun', 'blue', 'leaf', 'white'] as const)[i % 4]}
                        v={{
                          id: v.youtubeId,
                          title: v.title,
                          channel: v.start
                            ? `${v.channel} · starts at ${fmtTime(v.start)}`
                            : v.channel,
                          why: v.why,
                          start: v.start,
                          minutes: v.minutes,
                        }}
                      />
                    ))}
                  </div>
                </Section>
              )}

              {/* ---------- Interactive tool (optional, no AI) ---------- */}
              {lesson.widget === 'moe-calculator' && (
                <Section id="tool">
                  <SectionHead
                    id="tool-title"
                    k={`${MOE_MODELS.length} MoE models · maker numbers · checked Nov 2026`}
                    title="Total vs active: will it fit?"
                    sub="Pick a model or type the two numbers from any model card. Memory comes from the total; speed comes from the active parameters."
                  />
                  <MoeCalculator />
                  <figure>
                    <div
                      role="region"
                      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                      tabIndex={0}
                      aria-label="Mixture-of-experts models: total and active parameters"
                      className="overflow-x-auto rounded-2xl bg-surface ring-1 ring-border"
                    >
                      <table className="w-full min-w-[640px] text-left text-small tabular-nums">
                        <thead className="bg-muted text-fg-2">
                          <tr>
                            <th
                              scope="col"
                              className="sticky left-0 bg-muted px-4 py-3 font-medium"
                            >
                              Model
                            </th>
                            <th scope="col" className="px-4 py-3 font-medium">
                              Total
                            </th>
                            <th scope="col" className="px-4 py-3 font-medium">
                              Active
                            </th>
                            <th scope="col" className="px-4 py-3 font-medium">
                              Used per token
                            </th>
                            <th scope="col" className="px-4 py-3 font-medium">
                              Weights at 4-bit
                            </th>
                            <th scope="col" className="px-4 py-3 font-medium">
                              Experts
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {MOE_MODELS.map((m) => (
                            <tr key={m.name} className="border-t border-border">
                              <th
                                scope="row"
                                className="sticky left-0 bg-surface px-4 py-3 font-medium text-fg"
                              >
                                <a
                                  href={m.source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline decoration-border-strong underline-offset-4 hover:decoration-fg"
                                >
                                  {m.name}
                                </a>
                                <span className="block text-caption font-normal text-fg-3">
                                  {m.maker} · {m.released}
                                </span>
                              </th>
                              <td className="px-4 py-3 text-fg">
                                {m.totalB.toLocaleString('en-US')}B
                              </td>
                              <td className="px-4 py-3 text-fg">{m.activeB}B</td>
                              <td className="px-4 py-3 text-fg">{activePct(m)}%</td>
                              <td className="px-4 py-3 text-fg">
                                ~{weightsGB(m.totalB, 0.5).toLocaleString('en-US')} GB
                              </td>
                              <td className="px-4 py-3 text-fg-2">{m.experts}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-caption text-fg-3">
                      <span>
                        Source: each model name links to its maker&rsquo;s page or paper, opened Nov
                        2026. &ldquo;Used per token&rdquo; and memory are computed from those
                        numbers; memory is weights only.
                      </span>
                      <span className="md:hidden">Swipe →</span>
                    </figcaption>
                  </figure>
                </Section>
              )}

              {lesson.widget === 'spot-the-mistake' && (
                <Section id="tool">
                  <SectionHead
                    id="tool-title"
                    k={`Practice · ${SPOT_ROUNDS.length} claims · 1 small dataset · no AI`}
                    title="Spot the AI’s mistake"
                    sub="An AI analysed this fictional café data and made four classic errors. Pick the check that catches each one; every number is recomputed in your browser."
                  />
                  <SpotTheMistake />
                </Section>
              )}

              {lesson.widget === 'ai-feature-cost' && (
                <Section id="tool">
                  <SectionHead
                    id="tool-title"
                    k={`Cost calculator · ${PRICED_MODELS.length} models · list prices ${PRICE_CHECKED} · no AI`}
                    title="What will your AI feature cost a month?"
                    sub="Type your traffic and token counts, or start from an example. Every model is priced in your browser from the makers’ list prices."
                  />
                  <AiFeatureCost />
                </Section>
              )}

              {lesson.widget === 'instruction-file-checker' && (
                <Section id="tool">
                  <SectionHead
                    id="tool-title"
                    k={`Checker · 14 checks from Anthropic, OpenAI, Cursor, GitHub and ETH Zurich · ${IF_CHECKED} · no AI`}
                    title="Check your CLAUDE.md or AGENTS.md"
                    sub="Paste your file, or load the messy draft and the cleaned-up version from the worked example. Each finding links to the page its rule comes from."
                  />
                  <InstructionFileChecker />
                </Section>
              )}

              {lesson.widget === 'permission-rule-tester' && (
                <Section id="tool">
                  <SectionHead
                    id="tool-title"
                    k={`Tester · deny → ask → allow → mode · ${PR_CALLS.length} example calls · ${PR_CHECKED} · no AI`}
                    title="Test your settings.json"
                    sub="Paste your Claude Code settings, or load the risky and fixed files from the worked example. See which checks fail, then try any tool call and watch the order Claude Code decides in."
                  />
                  <PermissionRuleTester />
                </Section>
              )}

              {lesson.widget === 'quant-fit-calculator' && (
                <Section id="tool">
                  <SectionHead
                    id="tool-title"
                    k={`Calculator · real Hugging Face file sizes · KV cache from config.json · ${QUANT_CHECKED} · no AI`}
                    title="Will this model fit your machine?"
                    sub="Pick a model, a quant type and a context length. Memory = the real file size plus the KV cache; the bar shows both against your memory."
                  />
                  <QuantFitCalculator />
                  <QuantSizeTable />
                </Section>
              )}

              {/* ---------- Try it ---------- */}
              <Section id="try">
                <SectionHead id="try-title" k={course.tryKicker} title={course.tryTitle} />
                <div
                  data-reveal
                  className="max-w-[72ch] rounded-3xl bg-surface p-5 ring-1 ring-border md:p-6"
                >
                  <h3 className="text-h4 font-semibold text-fg">{lesson.tryIt.title}</h3>
                  <ol className="mt-4 space-y-3">
                    {lesson.tryIt.steps.map((s, i) => (
                      <li key={s} className="flex gap-3 text-body text-fg">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-caption tabular-nums text-fg-2">
                          {i + 1}
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                  {lesson.tryIt.link && (
                    <a
                      href={lesson.tryIt.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted"
                    >
                      {lesson.tryIt.link.label} <ArrowUpRightIcon />
                    </a>
                  )}
                </div>
                <div data-reveal className="mt-4 max-w-[72ch]">
                  <AiPrompt p={tutorPrompt(lesson)} />
                </div>
              </Section>

              {/* ---------- Check yourself ---------- */}
              <Section id="check">
                <SectionHead
                  id="check-title"
                  k={`${lesson.check.length} questions · instant feedback`}
                  title="Check yourself"
                  sub="Pick an answer to see if you are right, and why."
                />
                <div className="max-w-[72ch]">
                  <Quiz items={lesson.check} />
                </div>
              </Section>

              {/* ---------- Finish + up next ---------- */}
              <Section id="next">
                <SectionHead
                  id="next-title"
                  k={`Lesson ${lesson.order} of ${total}`}
                  title={next ? 'Done? Keep going' : 'You reached the end of the path'}
                  sub={
                    next
                      ? 'Mark this lesson complete to keep your place. Progress is saved on this device, no login.'
                      : course.endOfPath
                  }
                />
                <MarkComplete
                  slug={lesson.slug}
                  nextHref={next && `${base}/${next.slug}`}
                  storageKey={course.storageKey}
                />
                {next && (
                  <Link
                    href={`${base}/${next.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-3xl bg-signal px-5 py-5 text-white shadow-lift transition-transform duration-base hover:-translate-y-1 md:px-6"
                  >
                    <span className="min-w-0">
                      <span className="block text-small font-semibold text-white/80">
                        Up next · Lesson {next.order} · {next.minutes} min
                      </span>
                      <span className="mt-1 block text-h3 font-bold">{next.title}</span>
                      <span className="mt-1 line-clamp-2 max-w-[68ch] text-small text-white/85">
                        {next.tldr}
                      </span>
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-signal-strong transition-transform duration-fast group-hover:translate-x-0.5">
                      <ArrowRightIcon />
                    </span>
                  </Link>
                )}
                {roles.length > 0 && (
                  <div id="roles" className="scroll-mt-24 pt-2">
                    <div className={`${kicker} text-fg-3`}>
                      Roles that need this lesson · {roles.length}
                    </div>
                    <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                      {roles.map((r) => (
                        <li key={r.hub}>
                          <Link
                            href={`/${r.hub}#ai-skills`}
                            className="group flex h-full flex-col rounded-2xl bg-surface p-4 ring-1 ring-border transition duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                          >
                            <span className="text-body font-semibold text-fg">
                              {r.name} interview guide
                            </span>
                            <span className="mt-1 text-small text-fg-2">{r.why}</span>
                            <span className="mt-3 inline-flex items-center gap-1 text-small font-semibold text-signal-strong">
                              Open the guide <ArrowRightIcon />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {prev && (
                  <Link
                    href={`${base}/${prev.slug}`}
                    className="inline-flex min-h-11 items-center text-small font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline"
                  >
                    ← Previous: {prev.title}
                  </Link>
                )}
              </Section>

              {/* ---------- FAQ ---------- */}
              <Section id="faq">
                <SectionHead id="faq-title" k="People also ask" title="Questions people ask" />
                <div className="max-w-3xl space-y-2.5">
                  {lesson.faqs.map((f, i) => (
                    <details
                      key={f.q}
                      open={i === 0}
                      className="group rounded-3xl bg-surface ring-1 ring-border"
                    >
                      <summary className="flex min-h-12 cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-body font-medium text-fg [&::-webkit-details-marker]:hidden">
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
              </Section>

              {/* ---------- Sources + related ---------- */}
              <Section id="sources">
                <SectionHead
                  id="sources-title"
                  k={`${lesson.sources.length} sources · checked Nov 2026`}
                  title="Sources and further reading"
                />
                <ul className="max-w-[72ch] space-y-2">
                  {lesson.sources.map((s) => (
                    <li key={s.url} className="flex gap-2 text-small text-fg-2">
                      <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-fg-3" />
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-words underline decoration-border-strong underline-offset-4 hover:text-fg hover:decoration-fg"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
                {lesson.related && lesson.related.length > 0 && (
                  <div className="pt-4">
                    <div className={`${kicker} text-fg-3`}>Related on this site</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {lesson.related.map((r) => (
                        <Link
                          key={r.href}
                          href={r.href}
                          className="inline-flex min-h-11 items-center rounded-full bg-surface px-3.5 py-1.5 text-small text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted"
                        >
                          {r.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </Section>
            </div>
          </article>
        </div>

        {/* ---------- Closing CTA: the live mock-interview panel (light, no ink band) ---------- */}
        <MockInterviewCTA
          title={course.endCta.title}
          body={course.endCta.body}
          label={course.endCta.label}
          questions={interviewQs}
        />
      </div>
    </DomainLayout>
  )
}
