'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

/**
 * The whole job hunt as six steps, each one a free tool on this site (25 Dec 2026). Ticks are saved
 * on the device only. All text is in the server HTML.
 */
const STEPS = [
  {
    id: 'resume',
    title: 'Build your resume',
    line: 'Bring an old CV or tap through small questions. Each line gets written and scored. PDF and Word.',
    href: '/free-resume-builder',
    cta: 'Open the builder',
    mins: '20 min',
  },
  {
    id: 'check',
    title: 'Check it like a hiring system',
    line: 'Get a score out of 100 for your target role and the three fixes worth most.',
    href: '/ats-resume-checker',
    cta: 'Check my resume',
    mins: '3 min',
  },
  {
    id: 'letter',
    title: 'Write the cover letter',
    line: 'Part by part, with 10 checks and samples. Play "Spot the weak line" first.',
    href: '/cover-letter',
    cta: 'Write it',
    mins: '15 min',
  },
  {
    id: 'learn',
    title: 'Learn your role',
    line: 'What the job is, what it pays, the questions asked, and cases you can play.',
    href: '#roles',
    cta: 'Pick a role',
    mins: '30 min',
  },
  {
    id: 'practise',
    title: 'Practise out loud',
    line: 'Answer real questions to an AI interviewer and hear what was thin.',
    href: '/free-mock-interview',
    cta: 'Start a mock interview',
    mins: '15 min',
  },
  {
    id: 'offer',
    title: 'Handle the offer',
    line: 'Work out in-hand pay, compare offers, and get the words to negotiate.',
    href: '/salary-negotiation',
    cta: 'Prepare for the offer',
    mins: '10 min',
  },
] as const

const KEY = 'job-ready-path:v1'

export default function JobReadyPath() {
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [cases, setCases] = useState(0)

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(KEY)
      const parsed = v ? JSON.parse(v) : null
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) setDone(parsed)
      let n = 0
      for (let i = 0; i < window.localStorage.length; i++)
        if (window.localStorage.key(i)?.startsWith('case-game:')) n++
      setCases(n)
    } catch {
      /* private mode: ticks are not saved */
    }
  }, [])

  const toggle = (id: string) =>
    setDone((d) => {
      const next = { ...d, [id]: !d[id] }
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })

  const count = STEPS.filter((s) => done[s.id]).length
  const next = STEPS.find((s) => !done[s.id])

  return (
    <div className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
            Your path · saved on this device
          </p>
          <h2 className="mt-1.5 text-h3 font-bold tracking-[-0.01em] text-fg">
            From no resume to an offer, in six steps
          </h2>
        </div>
        <p className="text-small font-semibold tabular-nums text-fg" aria-live="polite">
          {count} of {STEPS.length} done
          {cases > 0 ? ` · ${cases} ${cases === 1 ? 'case' : 'cases'} played` : ''}
        </p>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-bg" aria-hidden="true">
        <div
          className="h-full rounded-full bg-leaf transition-all duration-500"
          style={{ width: `${(count / STEPS.length) * 100}%` }}
        />
      </div>
      <ol className="mt-5 space-y-3">
        {STEPS.map((s, i) => {
          const isDone = !!done[s.id]
          const isNext = next?.id === s.id
          return (
            <li
              key={s.id}
              className={`flex gap-3 rounded-2xl p-4 ring-1 transition-colors sm:gap-4 ${
                isDone
                  ? 'bg-leaf-soft ring-leaf/30'
                  : isNext
                    ? 'bg-sun-soft ring-sun/50'
                    : 'bg-bg ring-border'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(s.id)}
                aria-pressed={isDone}
                aria-label={`${isDone ? 'Mark not done' : 'Mark done'}: ${s.title}`}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-small font-bold ring-1 transition-colors ${
                  isDone
                    ? 'bg-leaf text-white ring-leaf'
                    : 'bg-surface text-fg ring-border-strong hover:bg-sun-soft'
                }`}
              >
                {isDone ? '✓' : i + 1}
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-body font-bold text-fg">
                  {s.title} <span className="text-caption font-semibold text-fg-3">· {s.mins}</span>
                </p>
                <p className="mt-0.5 text-small text-fg-2">{s.line}</p>
                <Link
                  href={s.href}
                  className={`mt-2.5 inline-flex min-h-11 items-center rounded-full px-4 text-small font-semibold ${
                    isNext
                      ? 'bg-fg text-white'
                      : 'bg-surface text-fg ring-1 ring-border-strong hover:bg-sun-soft'
                  }`}
                >
                  {s.cta} →
                </Link>
              </div>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-caption text-fg-3">
        Tap a number when you finish a step. Nothing is sent anywhere.
      </p>
    </div>
  )
}
