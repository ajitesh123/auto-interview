'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

/**
 * "What should I do next?" for /resources (recovery plan step 6, 25 Dec 2026). The visitor picks
 * their role and where they are in the job hunt; the card lists the free tools to use, in order,
 * with the time each takes. Every plan is rendered on the server (the ones not chosen carry the
 * hidden attribute), so all the words are in the page HTML. Choosing a role only swaps links for
 * that role's own pages. The role choice is remembered on this device; nothing is sent anywhere.
 */

export type PickerRole = {
  slug: string
  name: string
  guide: string
  questions: { href: string; count: number }
  resume?: string
  salary?: string
  cases?: { href: string; count: number }
}

type Step = { title: string; why: string; mins: number; href: string; cta: string }
type Situation = 'none' | 'applying' | 'interview' | 'offer'
type When = 'tomorrow' | 'week' | 'later'

const SITUATIONS: { id: Situation; label: string }[] = [
  { id: 'none', label: 'I have no resume yet' },
  { id: 'applying', label: 'I am applying' },
  { id: 'interview', label: 'I have an interview' },
  { id: 'offer', label: 'I have an offer' },
]

const WHENS: { id: When; label: string }[] = [
  { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'week', label: 'This week' },
  { id: 'later', label: 'In 2+ weeks' },
]

function plan(sit: Situation, when: When, r?: PickerRole): Step[] {
  const guide: Step = {
    title: r ? `Read the ${r.name} guide` : 'Read the guide for your role',
    why: 'What the job is day to day, what each round tests and what it pays.',
    mins: 30,
    href: r ? r.guide : '/#roles',
    cta: r ? 'Open the guide' : 'Pick a role',
  }
  const questions: Step = {
    title: r ? `Practise ${r.questions.count} ${r.name} questions` : 'Practise real questions',
    why: 'Answer out loud first, then check what the interviewer listens for.',
    mins: 30,
    href: r ? r.questions.href : '/interview-questions',
    cta: 'Practise',
  }
  const mock: Step = {
    title: 'Take a free mock interview',
    why: 'A voice interviewer follows up on what you actually said. Reading answers is not the same as saying them.',
    mins: 15,
    href: '/free-mock-interview',
    cta: 'Start',
  }
  const check: Step = {
    title: 'Score your resume for the job',
    why: 'Paste the job post or pick your target role. Fix the three items worth the most points.',
    mins: 5,
    href: '/ats-resume-checker',
    cta: 'Check my resume',
  }

  if (sit === 'none')
    return [
      ...(r?.resume
        ? [
            {
              title: `See a sample resume for ${r.name}`,
              why: 'See which lines a strong resume for this role has before you write yours.',
              mins: 10,
              href: r.resume,
              cta: 'See the sample',
            },
          ]
        : []),
      {
        title: 'Build your resume',
        why: 'Bring an old CV or tap through small questions. Each line gets written and scored. PDF and Word.',
        mins: 20,
        href: '/free-resume-builder',
        cta: 'Open the builder',
      },
      { ...check, title: 'Score it like a hiring system', mins: 3 },
      {
        title: 'Write the cover letter',
        why: 'Part by part, with 10 checks and samples to compare against.',
        mins: 15,
        href: '/cover-letter',
        cta: 'Write it',
      },
    ]

  if (sit === 'applying')
    return [
      check,
      {
        title: 'Ask for a referral',
        why: 'A short note to someone at the company: a way in that is not the apply button.',
        mins: 10,
        href: '/referral-message',
        cta: 'Write the note',
      },
      {
        title: 'Fix your LinkedIn headline',
        why: 'Recruiters search by role and skill. Ten checks, including the 220-character limit.',
        mins: 5,
        href: '/linkedin-headline-checker',
        cta: 'Check it',
      },
      guide,
    ]

  if (sit === 'offer')
    return [
      {
        title: 'Work out the in-hand pay',
        why: 'Monthly take-home on FY 2026-27 tax, old vs new regime, PF and variable pay.',
        mins: 5,
        href: '/salary-calculator',
        cta: 'Calculate',
      },
      ...(r?.salary
        ? [
            {
              title: `See what ${r.name} roles pay`,
              why: 'Reported pay and posted ranges for the role, with sources and dates.',
              mins: 5,
              href: r.salary,
              cta: 'See the pay',
            },
          ]
        : []),
      {
        title: 'Compare the offers on real money',
        why: 'Bonus clawback, ESOPs and rent, side by side.',
        mins: 10,
        href: '/job-offer-comparison',
        cta: 'Compare',
      },
      {
        title: 'Ask for more, in writing',
        why: 'A counter email, a call script and replies to "this is our max budget".',
        mins: 15,
        href: '/salary-negotiation',
        cta: 'Get the words',
      },
      {
        title: 'Check your notice period',
        why: 'Last working day, leave set-off and buyout cost for the joining date they want.',
        mins: 5,
        href: '/notice-period-calculator',
        cta: 'Calculate',
      },
      {
        title: 'Write your resignation letter',
        why: 'Seven letters and emails, with your last working day filled in.',
        mins: 5,
        href: '/resignation-letter',
        cta: 'Write it',
      },
    ]

  // interview
  if (when === 'tomorrow')
    return [
      {
        title: 'Prepare "Tell me about yourself"',
        why: 'It is usually the first question. Three parts, timed out loud, plus a 30-second version.',
        mins: 15,
        href: '/tell-me-about-yourself',
        cta: 'Build it',
      },
      questions,
      mock,
      {
        title: 'Prepare "Why should we hire you"',
        why: 'Their need, your proof with a number, what you would do first.',
        mins: 10,
        href: '/why-should-we-hire-you',
        cta: 'Build it',
      },
    ]
  if (when === 'week')
    return [
      guide,
      {
        title: 'Write five STAR stories',
        why: 'A conflict, a failure, a deadline, a time you led, the work you are proudest of. Most behavioural questions fit one of them.',
        mins: 45,
        href: '/star-method',
        cta: 'Write a story',
      },
      r?.cases
        ? {
            title: `Play ${r.cases.count} ${r.name} interview cases`,
            why: 'One decision at a time, the way the interviewer reveals it, with a 30-second close.',
            mins: 20,
            href: r.cases.href,
            cta: 'Play a case',
          }
        : {
            title: 'Practise guesstimates',
            why: 'Nine estimates with editable assumptions and a published answer to check against.',
            mins: 20,
            href: '/guesstimate-practice',
            cta: 'Practise',
          },
      { ...questions, mins: 60 },
      { ...mock, title: 'Take two mock interviews', why: mock.why, mins: 30 },
    ]
  return [
    {
      title: 'Make a day-by-day plan',
      why: 'From your interview date and free hours, with a calendar file.',
      mins: 5,
      href: '/interview-prep-plan',
      cta: 'Make my plan',
    },
    guide,
    { ...check, why: 'Recruiters re-read it before the call. Make it match the job post.' },
    {
      title: 'Learn the AI basics',
      why: 'Most roles now get an AI question. LLMs, prompts, RAG, agents and evals, each with a worked example.',
      mins: 60,
      href: '/learn-ai',
      cta: 'Start a lesson',
    },
    { ...mock, title: 'Take a mock interview each week', why: mock.why },
  ]
}

function total(steps: Step[]) {
  const m = steps.reduce((n, s) => n + s.mins, 0)
  if (m < 60) return `about ${m} minutes`
  const h = Math.floor(m / 60)
  const rest = m % 60
  return `about ${h} hr${rest ? ` ${rest} min` : ''}`
}

const KEY = 'resources-next-step:v1'

function PlanList({ steps, hidden, id }: { steps: Step[]; hidden?: boolean; id: string }) {
  return (
    <div id={id} hidden={hidden}>
      <p className="mt-4 text-caption font-semibold text-fg-2">
        {steps.length} steps · {total(steps)}
      </p>
      <ol className="mt-2 space-y-2">
        {steps.map((s, i) => (
          <li
            key={s.title + s.href}
            className="flex gap-3 rounded-2xl bg-bg p-3.5 ring-1 ring-border"
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-caption font-bold ${
                i === 0 ? 'bg-signal text-white' : 'bg-fg text-white'
              }`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-small font-bold text-fg">
                {s.title} <span className="font-semibold text-fg-3">· {s.mins} min</span>
              </p>
              <p className="mt-0.5 text-caption text-fg-2">{s.why}</p>
              <Link
                href={s.href}
                className={`mt-2 inline-flex min-h-11 items-center rounded-full px-4 text-caption font-semibold transition-colors ${
                  i === 0
                    ? 'bg-fg text-white hover:bg-fg/85'
                    : 'bg-surface text-fg ring-1 ring-border-strong hover:bg-sun-soft'
                }`}
              >
                {s.cta} →
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function NextStepPicker({ roles }: { roles: PickerRole[] }) {
  const [slug, setSlug] = useState('')
  const [sit, setSit] = useState<Situation>('none')
  const [when, setWhen] = useState<When>('week')

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(KEY)
      if (v && roles.some((r) => r.slug === v)) setSlug(v)
    } catch {
      /* private mode: the choice is not remembered */
    }
  }, [roles])

  const role = roles.find((r) => r.slug === slug)
  const chooseRole = (v: string) => {
    setSlug(v)
    try {
      window.localStorage.setItem(KEY, v)
    } catch {
      /* ignore */
    }
  }

  const chip = (on: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-4 text-caption font-semibold ring-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
      on ? 'bg-fg text-white ring-fg' : 'bg-surface text-fg ring-border-strong hover:bg-sun-soft'
    }`

  return (
    <div className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-6">
      <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
        Your next step · free, no sign-up
      </p>
      <h2 className="mt-1.5 text-h4 font-bold text-fg">What should I do next?</h2>

      <label htmlFor="np-role" className="mt-4 block text-caption font-semibold text-fg-2">
        1. Your role
      </label>
      <select
        id="np-role"
        value={slug}
        onChange={(e) => chooseRole(e.target.value)}
        className="mt-1.5 min-h-11 w-full rounded-2xl bg-bg px-3 text-small font-semibold text-fg ring-1 ring-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
      >
        <option value="">Any role / not listed</option>
        {roles.map((r) => (
          <option key={r.slug} value={r.slug}>
            {r.name}
          </option>
        ))}
      </select>

      <p className="mt-4 text-caption font-semibold text-fg-2" id="np-sit">
        2. Where are you?
      </p>
      <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-labelledby="np-sit">
        {SITUATIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={sit === s.id}
            onClick={() => setSit(s.id)}
            className={chip(sit === s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div hidden={sit !== 'interview'}>
        <p className="mt-4 text-caption font-semibold text-fg-2" id="np-when">
          3. When is it?
        </p>
        <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-labelledby="np-when">
          {WHENS.map((w) => (
            <button
              key={w.id}
              type="button"
              aria-pressed={when === w.id}
              onClick={() => setWhen(w.id)}
              className={chip(when === w.id)}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite">
        {SITUATIONS.filter((s) => s.id !== 'interview').map((s) => (
          <PlanList
            key={s.id}
            id={`np-plan-${s.id}`}
            steps={plan(s.id, when, role)}
            hidden={sit !== s.id}
          />
        ))}
        {WHENS.map((w) => (
          <PlanList
            key={w.id}
            id={`np-plan-interview-${w.id}`}
            steps={plan('interview', w.id, role)}
            hidden={sit !== 'interview' || when !== w.id}
          />
        ))}
      </div>
      <p className="mt-3 text-caption text-fg-3">
        Your role choice is remembered on this device only.
      </p>
    </div>
  )
}
