import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import { ROLE_HUBS } from '@/data/roleHubs'
import {
  Crumbs,
  Faq,
  SectionHead,
  btnSecondary,
  container,
  link,
} from '@/components/interviewQuestions/ui'
import { BEHAVIORAL_QUESTIONS, ROLE_INTERVIEW_QUESTIONS } from '@/data/interviewQuestionsData'
import QuestionPractice, {
  type PracticeSet,
} from '@/components/interviewQuestions/QuestionPractice'

const unquote = (s: string) => s.replace(/^["“]+|["”]+$/g, '').trim()

// Practise-in-place sets: common behavioral questions first, then one set per role.
const PRACTICE_SETS: PracticeSet[] = [
  {
    id: 'behavioral',
    label: 'Common questions',
    questions: Object.values(BEHAVIORAL_QUESTIONS).map((b) => ({
      q: b.questionText,
      meta: `Behavioral · ${b.framework}`,
      checks: [
        ...b.goodSampleAnswer.breakdown.map(
          (s) => `${s.step.replace(/^\d+\.\s*/, '')}: ${s.content}`
        ),
        'Stayed under about two minutes, with no blame on others',
      ],
      model: unquote(b.goodSampleAnswer.script),
      href: `/interview-questions/behavioral/${b.slug}`,
    })),
  },
  ...Object.values(ROLE_INTERVIEW_QUESTIONS).map((r) => ({
    id: r.slug,
    label: r.roleName,
    questions: r.topQuestions.map((t) => ({
      q: t.question,
      meta: `${r.roleName} · ${t.category} · ${t.difficulty}`,
      checks: [
        'Answered the question in your first sentence',
        `Covered the key point: ${t.keyTakeaway}`,
        `Kept an order the interviewer can follow: ${t.frameworkTip}`,
        'Gave one example from your own work, with a number if you have one',
      ],
      model: unquote(t.modelAnswer),
      href: `/interview-questions/${r.slug}`,
    })),
  })),
]

export const metadata: Metadata = {
  title: 'Top Interview Questions & Model Answers (2026 Guide)',
  description:
    'Practise interview questions on the page: pick your role, answer with a timer, tick a checklist and compare with an example answer. 14 common questions and 22 roles, free, no login.',
  keywords: [
    'interview questions and answers',
    'behavioral interview questions',
    'STAR method interview answers',
    'tell me about yourself example answer',
    'what is your greatest weakness answer',
    'software engineer interview questions',
    'product manager interview questions',
    'sales sdr interview questions',
    'hr interview questions for freshers',
    'mock interview practice',
  ],
  alternates: {
    canonical: 'https://www.autointerviewai.com/interview-questions',
  },
  openGraph: {
    title: 'Top Interview Questions & Model Answers (2026 Guide)',
    description:
      'Curated behavioral scripts and role-specific interview playbooks with word-for-word sample answers and voice simulation practice.',
    url: 'https://www.autointerviewai.com/interview-questions',
    siteName: 'Auto Interview AI',
    images: [
      {
        url: 'https://www.autointerviewai.com/static/images/og-interview-ready.png',
        width: 1200,
        height: 630,
        alt: 'Top Interview Questions and Answers Guide',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Interview Questions & Model Answers (2026 Guide)',
    description:
      'Curated behavioral scripts and role-specific interview playbooks with word-for-word sample answers and voice simulation practice.',
    images: ['https://www.autointerviewai.com/static/images/og-interview-ready.png'],
    creator: '@ajiteshleo',
  },
}

export default function InterviewQuestionsHubPage() {
  const behavioralList = Object.values(BEHAVIORAL_QUESTIONS)
  const roleList = Object.values(ROLE_INTERVIEW_QUESTIONS)
  const nRoleQs = roleList.reduce((n, r) => n + r.topQuestions.length, 0)
  const categories = Array.from(new Set(roleList.map((r) => r.category)))
  const extraHubs = Object.values(ROLE_HUBS).filter((h) => !ROLE_INTERVIEW_QUESTIONS[h.slug])

  const hubFaqs = [
    {
      q: 'What is the STAR method and how should I use it?',
      a: 'STAR stands for Situation, Task, Action and Result. Use it for any "tell me about a time" question: one or two sentences of setup, most of your time on what you did, and a result you can point to, ideally with a number.',
    },
    {
      q: 'How long should an interview answer be?',
      a: 'A common rule of thumb for behavioral answers is one to two minutes spoken. Time yourself: the STAR builder and the "tell me about yourself" builder on this site show how long your written answer runs out loud.',
    },
    {
      q: 'Can I practise these questions out loud for free?',
      a: 'Yes, two ways. On this page: pick your role, start the timer, answer out loud (or type), tick the checklist and compare with the example answer; nothing is recorded or sent. For a full round with follow-up questions, the free mock interview uses a voice interviewer from Tough Tongue AI (our product).',
    },
    {
      q: 'Should I memorise the model answers?',
      a: 'No. Use them to see the shape of a strong answer, then write your own with your real numbers and say it out loud until it sounds like you, not a script.',
    },
  ]

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hubFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Interview question guides',
    url: 'https://www.autointerviewai.com/interview-questions',
    numberOfItems: behavioralList.length + roleList.length,
    itemListElement: [
      ...behavioralList.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.questionText,
        url: `https://www.autointerviewai.com/interview-questions/behavioral/${item.slug}`,
      })),
      ...roleList.map((item, idx) => ({
        '@type': 'ListItem',
        position: behavioralList.length + idx + 1,
        name: `${item.roleName} Interview Questions`,
        url: `https://www.autointerviewai.com/interview-questions/${item.slug}`,
      })),
    ],
  }

  const PRACTICE_STEPS = [
    {
      t: 'Answer cold (2 min)',
      d: 'Start the timer and answer before reading anything. This is what you would say today.',
    },
    {
      t: 'Check it (2 min)',
      d: 'Tick the checklist. Most first answers miss the result or spend too long on the setup.',
    },
    {
      t: 'Compare (3 min)',
      d: 'Read the example for its shape, not its words. Note the one thing it does that yours did not.',
    },
    {
      t: 'Answer again (3 min)',
      d: 'Say it once more with your own example and number. Stop when it fits in one to two minutes.',
    },
  ]

  const tools = [
    {
      href: '/tell-me-about-yourself',
      t: '"Tell me about yourself" builder',
      d: 'Three parts, a talk-time timer and 8 plain checks.',
    },
    {
      href: '/why-should-we-hire-you',
      t: '"Why should we hire you" builder',
      d: 'Their need, your proof, what you would do first; 9 checks.',
    },
    {
      href: '/star-method',
      t: 'STAR answer builder',
      d: 'Time split per part, "I" vs "we", a number in the result.',
    },
    {
      href: '/interview-prep-plan',
      t: 'Interview prep plan',
      d: 'A day-by-day plan from today to your interview date.',
    },
    {
      href: '/salary-negotiation',
      t: 'Salary negotiation scripts',
      d: 'Counter email and call script for India (CTC) and the US.',
    },
  ]

  return (
    <DomainLayout currentPath="/interview-questions">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <div className="bg-bg text-fg">
        <div className={`${container} pb-10 pt-8 md:pt-12`}>
          <Crumbs items={[{ label: 'Home', href: '/' }, { label: 'Interview questions' }]} />
          <div className="mt-8 grid items-start gap-10 md:grid-cols-12">
            <header className="md:col-span-5">
              <div className="inline-flex rounded-full bg-sun-soft px-3 py-1 text-caption font-semibold text-fg">
                {behavioralList.length} common · {roleList.length} roles · free, no login
              </div>
              <h1 className="mt-4 text-h1 font-bold tracking-[-0.02em] text-fg md:text-display">
                Interview questions, with answers you can say out loud
              </h1>
              <p className="mt-4 max-w-[46ch] text-body-lg text-fg-2">
                Pick your role, answer one question with the timer, tick what you covered, then
                compare with an example answer.
              </p>
              <div className="mt-6 flex flex-wrap items-start gap-3">
                <a href="#behavioral" className={btnSecondary}>
                  All common questions
                </a>
                <a href="#roles" className={btnSecondary}>
                  By role
                </a>
              </div>
            </header>
            <div className="md:col-span-7">
              <QuestionPractice sets={PRACTICE_SETS} />
            </div>
          </div>

          <section aria-labelledby="how-title" className="mt-16">
            <h2 id="how-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Ten minutes a question: how to practise
            </h2>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PRACTICE_STEPS.map((p, k) => (
                <li
                  key={p.t}
                  className={`rounded-3xl p-5 shadow-lift ${k === 0 ? 'bg-sun-soft' : 'bg-surface ring-1 ring-border'}`}
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-fg text-caption font-bold text-white">
                    {k + 1}
                  </span>
                  <h3 className="mt-3 text-body font-semibold leading-snug text-fg">{p.t}</h3>
                  <p className="mt-1.5 text-small leading-relaxed text-fg-2">{p.d}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Behavioral */}
        <section
          id="behavioral"
          aria-labelledby="beh-title"
          className="scroll-mt-24 border-t border-border py-14 md:py-20"
        >
          <div className={container}>
            <SectionHead
              id="beh-title"
              k={`Behavioral · ${behavioralList.length} questions · STAR and story answers`}
              title="The behavioral questions almost every interview asks"
              sub="Each guide: the short answer, a strong vs weak comparison, a model answer broken down sentence by sentence, and the mistakes that cost points."
            />
            <ol className="mt-8 grid gap-3 md:grid-cols-2">
              {behavioralList.map((q, idx) => (
                <li key={q.slug}>
                  <Link
                    href={`/interview-questions/behavioral/${q.slug}`}
                    className="group relative flex h-full gap-4 rounded-3xl bg-surface p-5 ring-1 ring-border transition duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sun-soft text-caption font-bold tabular-nums text-fg"
                    >
                      {idx + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-h4 font-bold text-fg group-hover:underline">
                        &ldquo;{q.questionText}&rdquo;
                      </span>
                      <span className="mt-1.5 line-clamp-2 block text-small text-fg-2">
                        {q.psychologyInsight}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Tools */}
        <section aria-labelledby="tools-title" className="border-t border-border py-14 md:py-20">
          <div className={container}>
            <SectionHead
              id="tools-title"
              k="Free tools · run in your browser · no AI, no sign-up"
              title="Write your own answer, then time it"
              sub="Model answers show the shape. These tools help you fill it with your story."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {tools.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="group flex h-full flex-col rounded-3xl bg-surface p-5 ring-1 ring-border transition duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <span className="text-h4 font-bold text-fg group-hover:underline">{t.t}</span>
                    <span className="mt-1.5 text-small text-fg-2">{t.d}</span>
                    <span className="mt-auto pt-4 text-small font-semibold text-signal">
                      Open tool →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Roles */}
        <section
          id="roles"
          aria-labelledby="roles-title"
          className="scroll-mt-24 border-t border-border py-14 md:py-20"
        >
          <div className={container}>
            <SectionHead
              id="roles-title"
              k={`By role · ${roleList.length} roles · ${categories.length} fields`}
              title="Questions for your role"
              sub="Technical and situational questions with model answers. Roles marked 'Full hub' also have interview rounds, pay data and a CV template."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {roleList.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/interview-questions/${r.slug}`}
                    className="group flex h-full flex-col rounded-3xl bg-surface p-5 ring-1 ring-border transition duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-6 items-center rounded-full bg-bg px-2.5 text-caption font-medium text-fg-2 ring-1 ring-border">
                        {r.category}
                      </span>
                      {ROLE_HUBS[r.slug] && (
                        <span className="inline-flex h-6 items-center rounded-full bg-leaf-soft px-2.5 text-caption font-semibold text-leaf-ink">
                          Full hub
                        </span>
                      )}
                    </span>
                    <span className="mt-3 text-h4 font-bold text-fg group-hover:underline">
                      {r.roleName}
                    </span>
                    <span className="mt-1.5 line-clamp-2 text-small text-fg-2">
                      {r.heroDescription}
                    </span>
                    <span className="mt-auto pt-4 text-caption font-semibold text-fg-3">
                      {r.topQuestions.length} questions with model answers
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {extraHubs.length > 0 && (
              <p className="mt-6 text-small text-fg-2">
                Not listed? These role hubs have their own question banks:{' '}
                {extraHubs.map((h, i) => (
                  <span key={h.slug}>
                    {i > 0 && ', '}
                    <Link href={`/${h.slug}`} className={link}>
                      {h.roleName}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="border-t border-border py-14 md:py-20">
          <div className={container}>
            <div className="max-w-3xl">
              <h2 id="faq-title" className="text-h2 font-bold tracking-[-0.02em] text-fg">
                Questions people ask
              </h2>
              <div className="mt-6">
                <Faq faqs={hubFaqs} />
              </div>
            </div>
          </div>
        </section>

        <MockInterviewCTA
          title="Reading answers is not the same as saying them."
          questions={behavioralList.slice(0, 4).map((q) => q.questionText)}
        />
      </div>
    </DomainLayout>
  )
}
