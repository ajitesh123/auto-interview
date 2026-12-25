import { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import MockLoopSteps from '@/components/ai/MockLoopSteps'
import { ROLE_HUB_LIST, ROLE_HUBS } from '@/data/roleHubs'
import { ROLE_SALARIES } from '@/data/roleSalary'
import { ROLE_CONCEPTS } from '@/data/roleConcepts'
import { ROLE_INTERVIEW_TIPS } from '@/data/roleInterviewTips'
import { LESSONS } from '@/data/learnAi'
import { PG_LESSONS } from '@/data/pgCourse'
import { FREE_RESOURCE_SECTIONS, FREE_RESOURCE_COUNT, CHECKED_ON } from '@/data/freeResources'
import { ROLE_KITS, KIT_PATHS } from '@/data/roleKits'
import { CASE_GAMES } from '@/data/caseGames'
import NextStepPicker, { type PickerRole } from '@/components/resources/NextStepPicker'
import PrepChecklist from '@/components/resources/PrepChecklist'

/* Every count on this page is computed from the site's own data files at build time. */
const HUB_COUNT = ROLE_HUB_LIST.length
const QUESTION_COUNT = ROLE_HUB_LIST.reduce(
  (n, h) => n + h.questionGroups.reduce((m, g) => m + g.questions.length, 0),
  0
)
const SALARY_COUNT = Object.keys(ROLE_SALARIES).length
const CONCEPT_COUNT = Object.keys(ROLE_CONCEPTS).length
const TIPS_COUNT = Object.keys(ROLE_INTERVIEW_TIPS).length
const CASE_COUNT = Object.values(CASE_GAMES).reduce((n, g) => n + g.length, 0)
const CASE_ROLE_COUNT = Object.keys(CASE_GAMES).length

/* Role-specific links for the picker, built from the pages that exist for each role. */
const PICKER_ROLES: PickerRole[] = ROLE_HUB_LIST.map((h) => ({
  slug: h.slug,
  name: h.roleName,
  guide: `/${h.slug}`,
  questions: {
    href: `/${h.slug}#questions`,
    count: h.questionGroups.reduce((n, g) => n + g.questions.length, 0),
  },
  resume: ROLE_KITS[h.slug] ? KIT_PATHS.resume(h.slug) : undefined,
  salary: ROLE_SALARIES[h.slug] ? `/${h.slug}/salary` : undefined,
  cases: CASE_GAMES[h.slug]
    ? { href: `/${h.slug}#play-a-case`, count: CASE_GAMES[h.slug].length }
    : undefined,
})).sort((a, b) => a.name.localeCompare(b.name))
const CHECKED_LABEL = new Date(CHECKED_ON + 'T00:00:00Z').toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

const TITLE = 'Free Interview Prep Resources, Step by Step (2026)'
const DESCRIPTION = `Tell us your role and where you are; get the free tools to use next, in order. Resume builder and checker, ${HUB_COUNT} role guides with ${QUESTION_COUNT} questions, ${CASE_COUNT} playable cases, a mock interview, salary tools and a printable checklist.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.autointerviewai.com/resources' },
  openGraph: {
    title: 'Free interview prep resources, step by step',
    description: DESCRIPTION,
    url: 'https://www.autointerviewai.com/resources',
    siteName: 'Auto Interview AI',
    locale: 'en_US',
    type: 'website',
  },
}

type Item = {
  href: string
  title: string
  body: string
  tag?: string
  links?: { href: string; label: string }[]
}
type Stage = {
  id: string
  title: string
  done: string
  items: Item[]
  outside?: string[] // FREE_RESOURCE_SECTIONS ids
}

const STAGES: Stage[] = [
  {
    id: 'resume-and-applying',
    title: 'Build your resume (CV) and apply',
    done: 'Your resume matches the job post, and you have a way in that is not the apply button.',
    items: [
      {
        href: '/free-resume-builder',
        title: 'Free resume builder',
        body: 'Type it once; each line is coached as you write and scored before you download a Word file.',
        tag: 'Start here',
      },
      {
        href: '/ats-resume-checker',
        title: 'ATS resume checker',
        body: 'A score out of 100 for your target role or a pasted job post, and the three fixes worth the most. Runs in your browser.',
      },
      {
        href: '/cv-templates',
        title: 'One-page CV templates',
        body: 'Word templates and sample CVs by role, each one opens in the builder.',
      },
      {
        href: '/resume-keyword-checker',
        title: 'Resume keyword checker',
        body: 'Paste a job post and your resume. See the skills it asks for that you never mention.',
      },
      {
        href: '/linkedin-headline-checker',
        title: 'LinkedIn headline checker',
        body: 'Ten checks for the 220-character limit, your role up front, skills and buzzwords.',
      },
      {
        href: '/referral-message',
        title: 'Referral message builder',
        body: 'A LinkedIn note, message, email and follow-up asking for a referral.',
      },
      {
        href: '/cover-letter',
        title: 'Cover letter builder',
        body: 'Write it part by part in the right format for email, PDF or a Naukri box; 10 checks, Word download, 6 samples.',
      },
      {
        href: '/find-jobs',
        title: 'Find jobs',
        body: 'Search several job boards from one box.',
      },
    ],
    outside: ['resume'],
  },
  {
    id: 'learn-the-role',
    title: 'Learn the role',
    done: 'You can say what the job does day to day and what the interview will test.',
    items: [
      {
        href: '/#roles',
        title: `${HUB_COUNT} role guides`,
        body: `What the job involves, ${QUESTION_COUNT} interview questions with model answers, pay with sources, and ${CASE_COUNT} cases you can play on ${CASE_ROLE_COUNT} of the guides.`,
        tag: 'Know the job',
      },
      {
        href: '/data-analyst/concepts',
        title:
          CONCEPT_COUNT > 1
            ? `Concept quizzes (${CONCEPT_COUNT} roles)`
            : 'Data analyst concepts quiz',
        body:
          CONCEPT_COUNT > 1
            ? 'Data analyst (SQL, statistics) and Founder’s Office (unit economics, runway, RICE): the ideas interviewers expect you to explain, with a quiz.'
            : 'The SQL and statistics ideas interviewers expect you to explain, with a short quiz and a score.',
      },
      {
        href: '/learn-ai',
        title: `Learn AI (${LESSONS.length} lessons)`,
        body: 'LLMs, prompts, RAG, agents and evals, each with a worked example. Most roles now get an AI question.',
      },
      {
        href: '/paul-graham',
        title: `Paul Graham and YC (${PG_LESSONS.length} lessons)`,
        body: 'The essays founders and startup hires are expected to know, read for what to do with them.',
      },
    ],
    outside: ['ai-skills'],
  },
  {
    id: 'prepare-answers',
    title: 'Prepare your answers',
    done: 'You have a 60-second opening, five STAR stories and a plan up to the interview day.',
    items: [
      {
        href: '/tell-me-about-yourself',
        title: '"Tell me about yourself" builder',
        body: 'Your opening answer in three parts, timed out loud, plus a 30-second version.',
        tag: 'First question',
      },
      {
        href: '/why-should-we-hire-you',
        title: '"Why should we hire you" builder',
        body: 'Their need, your proof with a number, what you would do first. Timed, with 9 checks.',
        tag: 'Closing question',
      },
      {
        href: '/notice-period-calculator',
        title: 'Notice period calculator',
        body: 'Last working day, leave set-off, buyout cost for your joining date and when final wages are due.',
        tag: 'Switching jobs',
      },
      {
        href: '/guesstimate-practice',
        title: 'Guesstimate practice',
        body: '9 guesstimates with editable assumptions and a published answer to check against (RBI, IDC, PIB, BLS).',
        tag: 'Case round',
      },
      {
        href: '/gratuity-calculator',
        title: 'Gratuity calculator',
        body: 'Gratuity on the Labour Code wage rule vs basic + DA, fixed-term pay after 1 year, the tax-free part and a claim email.',
        tag: 'Switching jobs',
      },
      {
        href: '/star-method',
        title: 'STAR answer builder',
        body: 'Write a "tell me about a time" story and see how long it runs out loud.',
      },
      {
        href: '/interview-questions',
        title: 'Interview questions Q&A',
        body: 'Behavioural questions with what the interviewer is checking and a model answer.',
      },
      {
        href: '/interview-prep-plan',
        title: 'Interview prep plan',
        body: 'A day-by-day plan from your interview date and free time, with a calendar file.',
      },
      {
        href: '/product-manager/interview-tips',
        title:
          TIPS_COUNT > 1
            ? `Round-by-round tips (${TIPS_COUNT} roles)`
            : 'PM interview, round by round',
        body:
          TIPS_COUNT > 1
            ? 'What each round tests for product manager, Founder’s Office and data analyst roles, and where candidates lose points.'
            : 'What each product manager round tests and where candidates lose points.',
      },
    ],
    outside: ['behavioural', 'consulting'],
  },
  {
    id: 'practise-out-loud',
    title: 'Practise out loud',
    done: 'You have said your answers to someone who follows up, not just written them.',
    items: [
      {
        href: '/free-mock-interview',
        title: 'Free AI mock interview',
        body: 'A voice interviewer asks role questions, follows up on what you say, and tells you what was thin. Runs on Tough Tongue AI (our product).',
        tag: 'Do this twice',
      },
    ],
  },
  {
    id: 'offer-and-salary',
    title: 'Know your number and negotiate',
    done: 'You know what the role pays, what an offer is worth in hand, and what to ask for.',
    items: [
      {
        href: '/product-manager/salary',
        title: `Salary data (${SALARY_COUNT} roles)`,
        body: 'Pay reported by people in the role and posted ranges, with sources and dates.',
        links: Object.values(ROLE_SALARIES).map((r) => ({
          href: `/${r.slug}/salary`,
          label: r.roleName,
        })),
      },
      {
        href: '/salary-calculator',
        title: 'CTC to in-hand calculator',
        body: 'Monthly take-home on FY 2026-27 tax, old vs new regime, PF and variable pay.',
      },
      {
        href: '/job-offer-comparison',
        title: 'Job offer comparison',
        body: 'Two or three offers side by side on real money: bonus clawback, ESOPs, rent.',
      },
      {
        href: '/salary-negotiation',
        title: 'Salary negotiation scripts',
        body: 'A counter email, call script and replies to "this is our max budget".',
      },
    ],
  },
]

const SECTION_BY_ID = Object.fromEntries(FREE_RESOURCE_SECTIONS.map((s) => [s.id, s]))

const FAQS = [
  {
    q: 'Where should I start preparing for an interview?',
    a: `Start from where you are. With no resume yet, build one and score it first. Once you are applying, read the guide for your role (we have ${HUB_COUNT}), check your resume against the job post, prepare a "tell me about yourself" answer and five STAR stories, and practise them out loud before the day. The "What should I do next?" card at the top of this page lists the steps for your role and stage.`,
  },
  {
    q: 'Are these interview resources free?',
    a: 'Yes. Every guide, template, checker and calculator on this page is free to use without signing up. The calculators and checkers run in your browser. The resume builder saves your resume on our server so you can come back to it; saved copies are kept for a day at most. The voice mock interview runs on Tough Tongue AI (our product) and is free to start.',
  },
  {
    q: 'Where are the MBA consulting casebooks?',
    a: 'We link to casebooks on the sites that publish them instead of re-hosting PDFs. The MBA and consulting page lists them with McKinsey and Bain’s own practice cases.',
  },
  {
    q: 'Is there a printable interview prep checklist?',
    a: 'Yes. The one-page checklist on this page covers the resume, applying, your answers, practice, the day before and the offer. Use "Print or save as PDF" to print it alone or save it as a PDF from your browser.',
  },
  {
    q: 'How do you check the outside links?',
    a: `Each outside link on the free resources page was opened and checked on ${CHECKED_LABEL}, and we link to the original publisher. There are ${FREE_RESOURCE_COUNT} of them.`,
  },
]

const container = 'mx-auto w-full max-w-[1200px] px-5 md:px-8'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em] text-signal'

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

export default function ResourcesHubPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Free interview prep resources, step by step',
        description: DESCRIPTION,
        url: 'https://www.autointerviewai.com/resources',
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
  const ctaQuestions = ['aipm', 'data-analyst', 'strategy-and-operations', 'ai-engineer']
    .map((slug) => {
      const qs = ROLE_HUBS[slug]?.questionGroups.flatMap((g) => g.questions) ?? []
      return [...qs].filter((q) => q.q.length < 75).sort((a, b) => a.q.length - b.q.length)[0]?.q
    })
    .filter((q): q is string => Boolean(q))

  return (
    <DomainLayout currentPath="/resources">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ===== HERO: answer + the stage picker ===== */}
      <section className="bg-bg">
        <div className={`${container} grid gap-8 py-10 md:py-16 lg:grid-cols-12 lg:gap-12`}>
          <div className="lg:col-span-7 lg:pt-4">
            <p className={kicker}>
              Resources · {STAGES.reduce((n, s) => n + s.items.length, 0)} free tools and guides ·
              Updated Dec 2026
            </p>
            <h1 className="mt-4 max-w-[18ch] text-h1 font-bold tracking-[-0.02em] text-fg md:text-display">
              Interview prep resources, in the order you need them.
            </h1>
            <p className="mt-5 max-w-[56ch] text-body-lg text-fg-2">
              Tell the card your role and where you are. It lists the free tools to use next, in
              order, with the time each takes. Everything below works without signing up.
            </p>
            <nav aria-label="Prep stages" className="mt-7 hidden sm:block">
              <p className="text-caption font-semibold text-fg-2">Or jump to a stage</p>
              <ol className="mt-2 flex flex-wrap gap-2">
                {STAGES.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4 text-caption font-semibold text-fg ring-1 ring-border transition-colors duration-fast hover:bg-sun-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-white ${
                          s.id === 'practise-out-loud' ? 'bg-signal' : 'bg-fg'
                        }`}
                      >
                        {i + 1}
                      </span>
                      {s.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#checklist"
                    className="inline-flex min-h-11 items-center rounded-full bg-sun-soft px-4 text-caption font-semibold text-sun-ink ring-1 ring-sun/50 transition-colors duration-fast hover:bg-sun focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    Printable checklist
                  </a>
                </li>
              </ol>
            </nav>
          </div>

          <div className="lg:col-span-5">
            <NextStepPicker roles={PICKER_ROLES} />
          </div>
        </div>
      </section>

      {/* ===== THE STAGES ===== */}
      {STAGES.map((s, i) => {
        const outside = (s.outside ?? [])
          .map((id) => SECTION_BY_ID[id])
          .filter(Boolean)
          .flatMap((sec) => sec.items.filter((it) => /^https?:/.test(it.url)).slice(0, 2))
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className="scroll-mt-24 border-t border-border py-12 md:py-16"
          >
            <div className={`${container} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
              <div className="lg:col-span-4">
                <p className={kicker}>
                  Stage {i + 1} of {STAGES.length}
                </p>
                <h2
                  id={`${s.id}-title`}
                  className="mt-3 text-h2 font-bold tracking-[-0.02em] text-fg"
                >
                  {s.title}
                </h2>
                <p className="mt-4 flex gap-2 rounded-2xl bg-leaf-soft p-4 text-small text-fg-2">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="mt-0.5 h-4 w-4 shrink-0 text-leaf"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <span className="font-semibold text-fg">Done when: </span>
                    {s.done}
                  </span>
                </p>
              </div>

              <div className="lg:col-span-8">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {s.items.map((it) =>
                    it.links ? (
                      <li
                        key={it.href}
                        className="flex h-full flex-col rounded-3xl bg-surface p-5 ring-1 ring-border"
                      >
                        <span className="text-h4 font-bold text-fg">{it.title}</span>
                        <span className="mt-2 text-small text-fg-2">{it.body}</span>
                        <span className="mt-3 flex flex-wrap gap-2">
                          {it.links.map((l) => (
                            <Link
                              key={l.href}
                              href={l.href}
                              className="inline-flex min-h-11 items-center rounded-full bg-bg px-4 text-caption font-semibold text-fg ring-1 ring-border transition-colors duration-fast hover:bg-sun-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                            >
                              {l.label}
                            </Link>
                          ))}
                        </span>
                      </li>
                    ) : (
                      <li key={it.href}>
                        <Link
                          href={it.href}
                          className="group flex h-full flex-col rounded-3xl bg-surface p-5 ring-1 ring-border transition duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                        >
                          <span className="flex items-start justify-between gap-3">
                            <span className="text-h4 font-bold text-fg group-hover:underline">
                              {it.title}
                            </span>
                            <span className="mt-1 text-signal">
                              <Arrow />
                            </span>
                          </span>
                          {it.tag && (
                            <span className="mt-2 inline-flex h-6 w-fit items-center rounded-full bg-sun-soft px-2.5 text-caption font-semibold text-sun-ink">
                              {it.tag}
                            </span>
                          )}
                          <span className="mt-2 text-small text-fg-2">{it.body}</span>
                        </Link>
                      </li>
                    )
                  )}
                </ul>

                {s.id === 'practise-out-loud' && <MockLoopSteps className="mt-6" />}

                {outside.length > 0 && (
                  <div className="mt-6 rounded-3xl bg-sun-soft p-5 sm:p-6">
                    <p className="text-caption font-semibold uppercase tracking-[0.08em] text-sun-ink">
                      Outside reading we checked · {CHECKED_LABEL}
                    </p>
                    <ul className="mt-3 divide-y divide-fg/10">
                      {outside.map((o) => (
                        <li key={o.url} className="py-2.5">
                          <a
                            href={o.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-small font-semibold text-signal-strong underline underline-offset-2"
                          >
                            {o.title}
                          </a>
                          <span className="text-caption text-fg-2"> · {o.publisher}</span>
                          <p className="mt-0.5 text-caption text-fg-2">{o.why}</p>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/free-resources"
                      className="group mt-2 inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-signal-strong"
                    >
                      All {FREE_RESOURCE_COUNT} checked links <Arrow />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </section>
        )
      })}

      {/* ===== PRINTABLE CHECKLIST (our own material) ===== */}
      <section
        id="checklist"
        aria-labelledby="checklist-title"
        className="scroll-mt-24 border-t border-border py-12 md:py-16"
      >
        <div className={container}>
          <PrepChecklist />
        </div>
      </section>

      {/* ===== MBA / CONSULTING ===== */}
      <section aria-labelledby="mba-title" className="border-t border-border py-12 md:py-16">
        <div className={container}>
          <Link
            href="/resources/mba/consulting"
            className="group flex flex-col gap-4 rounded-3xl bg-leaf-soft p-5 transition duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:p-8 md:flex-row md:items-center md:justify-between"
          >
            <span>
              <span className="text-caption font-semibold uppercase tracking-[0.08em] text-leaf-ink">
                MBA and consulting
              </span>
              <span
                id="mba-title"
                className="mt-2 block text-h3 font-bold tracking-[-0.01em] text-fg group-hover:underline"
              >
                Case interview casebooks and practice cases
              </span>
              <span className="mt-1 block max-w-[60ch] text-small text-fg-2">
                Where to find the B-school casebooks and the firms&rsquo; own practice cases, plus
                how to practise a case with a partner.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-small font-semibold text-fg">
              Open casebook list <Arrow />
            </span>
          </Link>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section aria-labelledby="faq-title" className="border-t border-border py-12 md:py-16">
        <div className={`${container} max-w-3xl`}>
          <p className={kicker}>FAQ · {FAQS.length} questions</p>
          <h2 id="faq-title" className="mt-3 text-h2 font-bold tracking-[-0.02em] text-fg">
            Questions about these resources
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-3xl bg-surface ring-1 ring-border open:shadow-lift"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-3xl px-5 py-4 font-semibold text-fg focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-5 w-5 shrink-0 text-fg-3 transition-transform duration-base group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="max-w-prose px-5 pb-5 text-body text-fg-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <MockInterviewCTA
        title="Stage 4 is the one people skip."
        body="Reading answers is not the same as saying them. A voice interviewer asks role questions, follows up on what you say, and tells you what was strong and what was thin."
        questions={ctaQuestions}
      />
    </DomainLayout>
  )
}
