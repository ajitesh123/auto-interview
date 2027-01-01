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

// Short answers for the common questions, written for this page: what to say, then a few spoken
// lines. Every person and number in them is made up. The full guides live on the linked pages.
const SHORT_ANSWERS: Record<string, { how: string; say: string }> = {
  'tell-me-about-yourself': {
    how: 'Who you are now, one or two things you have done that fit this job, and why this job is next. Keep it to about a minute.',
    say: 'I’m a support lead at a payments company, where I run a team of six. Last year I rewrote our help articles and repeat tickets fell by a fifth. I’d like to do that work full time, which is why I applied for this knowledge manager role.',
  },
  'what-is-your-greatest-weakness': {
    how: 'Name a real one that will not sink you in this job, then say what you do about it and what has changed.',
    say: 'I used to hold on to work until it was perfect, so people saw problems late. Now I share a rough version after two days. My manager’s last review said she no longer has to chase me for updates.',
  },
  'why-should-we-hire-you': {
    how: 'Take the main need in the job post, give one proof that you have met it before, and say what you would do first.',
    say: 'You need someone to bring order to monthly reporting. I did that at my last company: closing took nine days when I joined and four when I left. I would start by listing every report and who really uses it.',
  },
  'why-do-you-want-to-work-here': {
    how: 'One specific thing about the company that you checked yourself, tied to work you want to do.',
    say: 'I used your app to book my father’s tests, and the report was explained in plain language. I design patient information now, and I want to work where that is already taken seriously.',
  },
  'where-do-you-see-yourself-in-5-years': {
    how: 'Show that this job is a sensible step. Talk about skills and responsibility, not titles.',
    say: 'First I want to get very good at this job and run accounts without help. In five years I would like to be the person new joiners learn from, perhaps leading a small team.',
  },
  'describe-a-conflict-with-coworker': {
    how: 'Pick a disagreement about work, not a personality. Say what you did to understand the other side and how it ended.',
    say: 'A designer and I disagreed about a longer sign-up form. I asked to see her user notes first, then suggested we test both versions for two weeks. Hers lost fewer people, so we kept it, and I now ask for her notes at the start.',
  },
  'tell-me-about-a-time-you-failed': {
    how: 'Choose a real mistake, own it in one sentence, and spend most of the answer on the fix and what you changed.',
    say: 'I sent a price list to 30 customers with last year’s prices. I called each of them the same day, and we honoured the two orders already placed. Now a second person checks every price file before it goes out.',
  },
  'what-is-your-greatest-strength': {
    how: 'One strength the job needs, with one example that proves it.',
    say: 'I explain technical things simply. When our billing system changed, I wrote a one-page guide for the sales team, and their questions to us dropped from about ten a day to one or two.',
  },
  'why-are-you-leaving-your-current-job': {
    how: 'Talk about what you are moving towards. Do not criticise your employer.',
    say: 'I have learned a lot in three years, and my work is now mostly upkeep. I want to build something from the start again, and this role is a new team with a new product.',
  },
  'how-do-you-handle-stress-pressure': {
    how: 'Describe what you do, step by step, with one real case.',
    say: 'I write down what is due and what can wait, then tell people early. When two of us were off sick at month end, I moved three reports by two days, told the owners that morning, and the payroll still went out on time.',
  },
  'tell-me-about-a-time-you-showed-leadership': {
    how: 'You do not need the title. Show a problem nobody owned and how you got others to act.',
    say: 'Our store kept running out of the same five items. I was a part-timer, but I kept a list for two weeks and showed it to the manager with an idea for a daily check. We took turns, and the gaps stopped within a month.',
  },
  'how-do-you-prioritize-your-work': {
    how: 'Say your rule for choosing, then what you do when two things clash.',
    say: 'I do first what blocks other people, then what has a fixed date. If two managers need something on the same day, I show both of them my list and ask which should move, so it is agreed and not my guess.',
  },
  'tell-me-about-a-time-you-disagreed-with-your-manager': {
    how: 'Raise it in private, with facts and another option. Then say that you backed the final decision.',
    say: 'My manager wanted to drop a report. I checked and found two large clients opened it every week, so I showed her that in our one-to-one and offered a shorter version. She agreed. Had she said no, I would have helped close it well.',
  },
  'what-are-your-salary-expectations': {
    how: 'Ask for their range first. If they want a number, give a range you have checked, and keep it open.',
    say: 'Could you share the range for this role? From the posts I have seen for similar jobs in this city, I was expecting between X and Y, and I would look at the whole offer.',
  },
}

const N_COMMON = Object.keys(BEHAVIORAL_QUESTIONS).length
const N_ROLES = Object.keys(ROLE_INTERVIEW_QUESTIONS).length
const TITLE = `Interview Questions and Answers: ${N_COMMON} Common, ${N_ROLES} Roles`
const DESC = `${N_COMMON} common interview questions with short answers, questions for ${N_ROLES} roles, a timer to practise with, and how to prepare for a job interview. Free.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'interview questions and answers',
    'common interview questions and answers',
    'how to prepare for a job interview',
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
    title: TITLE,
    description: DESC,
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
    title: TITLE,
    description: DESC,
    images: ['https://www.autointerviewai.com/static/images/og-interview-ready.png'],
    creator: '@ajiteshleo',
  },
}

export default function InterviewQuestionsHubPage() {
  const behavioralList = Object.values(BEHAVIORAL_QUESTIONS)
  const roleList = Object.values(ROLE_INTERVIEW_QUESTIONS)
  const categories = Array.from(new Set(roleList.map((r) => r.category)))
  const extraHubs = Object.values(ROLE_HUBS).filter((h) => !ROLE_INTERVIEW_QUESTIONS[h.slug])

  const hubFaqs = [
    {
      q: 'What are the most common interview questions?',
      a: 'Expect "Tell me about yourself", "Why do you want to work here?", "Why should we hire you?", "What is your greatest strength?", "What is your greatest weakness?", "Why are you leaving your current job?" and a few that start with "Tell me about a time". This page has a short answer for each.',
    },
    {
      q: 'How do I prepare for a job interview?',
      a: 'Mark the main skills in the job post, read about the company, prepare three to five real stories, practise your opening answer with a timer, do one full round out loud, and write down two or three questions to ask them. The steps on this page link to a free tool for each part.',
    },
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

  const PREPARE: { t: string; d: string; href: string; cta: string }[] = [
    {
      t: 'Mark the job post',
      d: 'Underline the three skills it repeats. Most questions will come from those, and your resume should show them too.',
      href: '/ats-resume-checker',
      cta: 'Check your resume against the post',
    },
    {
      t: 'Read about the company',
      d: 'Know what it sells, who buys it, and one recent thing it did. Write one honest reason you want to work there.',
      href: '/interview-questions/behavioral/why-do-you-want-to-work-here',
      cta: 'Answer “Why do you want to work here?”',
    },
    {
      t: 'Prepare three to five stories',
      d: 'A win, a mistake, a conflict and a tight deadline cover most “Tell me about a time” questions.',
      href: '/star-method',
      cta: 'Build a STAR answer',
    },
    {
      t: 'Get your opening ready',
      d: '“Tell me about yourself” usually comes first. Write it, time it, and cut it to about a minute.',
      href: '/tell-me-about-yourself',
      cta: 'Time your opening answer',
    },
    {
      t: 'Do one full round out loud',
      d: 'Answers that read well can still come out badly. Practise with follow-up questions before the real day.',
      href: '/free-mock-interview',
      cta: 'Take a free mock interview',
    },
    {
      t: 'Plan your questions and your number',
      d: 'Ask two or three: “What would a good first three months look like?”, “What is hard about this job?”, “What happens next?” Know your salary range too.',
      href: '/salary-negotiation',
      cta: 'Prepare the salary talk',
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
            <header className="min-w-0 md:col-span-5">
              <div className="inline-flex rounded-full bg-sun-soft px-3 py-1 text-caption font-semibold text-fg">
                {behavioralList.length} common · {roleList.length} roles · free, no login
              </div>
              <h1 className="mt-4 text-h1 font-bold tracking-[-0.02em] text-fg md:text-display">
                Interview questions and answers you can say out loud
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
            <div className="min-w-0 md:col-span-7">
              <QuestionPractice sets={PRACTICE_SETS} />
            </div>
          </div>

          <section aria-labelledby="short-title" className="mt-16 max-w-[72ch]">
            <h2 id="short-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              What will they ask, and how do you answer?
            </h2>
            <p className="mt-2 text-body text-fg-2">
              Most job interviews mix three kinds of questions: about you (&ldquo;Tell me about
              yourself&rdquo;), about your past work (&ldquo;Tell me about a time&hellip;&rdquo;)
              and about the job itself. Answer in your first sentence, give one real example with a
              number, and stop within two minutes. Below are short answers to{' '}
              {behavioralList.length}{' '}
              <a href="#behavioral" className={link}>
                common questions
              </a>
              ,{' '}
              <a href="#prepare" className={link}>
                how to prepare
              </a>
              , and questions for{' '}
              <a href="#roles" className={link}>
                {roleList.length} roles
              </a>
              .
            </p>
          </section>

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
              k={`Common questions · ${behavioralList.length} with short answers`}
              title="Common interview questions and answers"
              sub="What to say, then a short example. The people and numbers are made up, so use your own. Each link opens a full guide with a strong and a weak answer."
            />
            <ol className="mt-8 grid gap-3 md:grid-cols-2">
              {behavioralList.map((q, idx) => {
                const a = SHORT_ANSWERS[q.slug]
                return (
                  <li
                    key={q.slug}
                    className="flex min-w-0 gap-4 rounded-3xl bg-surface p-5 ring-1 ring-border"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sun-soft text-caption font-bold tabular-nums text-fg"
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-h4 font-bold text-fg">{q.questionText}</h3>
                      {a && (
                        <>
                          <p className="mt-2 text-small leading-relaxed text-fg-2">{a.how}</p>
                          <p className="mt-3 rounded-2xl bg-leaf-soft px-4 py-3 text-small leading-relaxed text-fg">
                            <span className="font-semibold">Example:</span> &ldquo;{a.say}&rdquo;
                          </p>
                        </>
                      )}
                      <Link
                        href={`/interview-questions/behavioral/${q.slug}`}
                        aria-label={`Full guide: ${q.questionText}`}
                        className={`${link} mt-2 inline-flex min-h-11 items-center text-small`}
                      >
                        Full guide
                      </Link>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* Prepare */}
        <section
          id="prepare"
          aria-labelledby="prepare-title"
          className="scroll-mt-24 border-t border-border py-14 md:py-20"
        >
          <div className={container}>
            <SectionHead
              id="prepare-title"
              k={`Preparation · ${PREPARE.length} steps`}
              title="How to prepare for a job interview"
              sub="Do them in this order. If the interview is tomorrow, do steps 1, 4 and 5."
            />
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PREPARE.map((p, k) => (
                <li
                  key={p.t}
                  className="flex min-w-0 flex-col rounded-3xl bg-surface p-5 ring-1 ring-border"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-fg text-caption font-bold text-white">
                    {k + 1}
                  </span>
                  <h3 className="mt-3 text-body font-semibold leading-snug text-fg">{p.t}</h3>
                  <p className="mt-1.5 text-small leading-relaxed text-fg-2">{p.d}</p>
                  <Link
                    href={p.href}
                    className={`${link} mt-auto inline-flex min-h-11 items-center pt-2 text-small`}
                  >
                    {p.cta}
                  </Link>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-small text-fg-2">
              Have a date already? The{' '}
              <Link href="/interview-prep-plan" className={link}>
                interview prep plan
              </Link>{' '}
              turns it into a day-by-day list.
            </p>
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
