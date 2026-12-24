'use client'

import { useState } from 'react'

/**
 * A one-question check inside a blog post (Dec 2026). The question, every option and the
 * explanation are in the HTML from the start (the explanation sits in a <details>), so crawlers
 * and AI answer engines read the full answer; picking an option just reveals it with a verdict.
 *
 * <QuickCheck q="…" options={['A', 'B', 'C']} answer={1} why="…" />
 */
export default function QuickCheck({
  q,
  options,
  answer,
  why,
  label = 'Quick check',
}: {
  q: string
  options: string[]
  answer: number
  why: string
  label?: string
}) {
  const [pick, setPick] = useState<number | null>(null)
  return (
    <section
      aria-label={label}
      className="not-prose my-8 rounded-3xl bg-sun-soft p-5 shadow-lift ring-1 ring-sun/40 md:p-7"
    >
      <p className="text-small font-semibold text-sun-ink">{label}</p>
      <p className="mt-1.5 text-h4 font-bold leading-snug text-fg">{q}</p>
      <div className="mt-4 grid gap-2.5">
        {options.map((o, i) => {
          const state =
            pick === null
              ? 'bg-surface ring-border hover:ring-border-strong'
              : i === answer
                ? 'bg-leaf-soft ring-leaf'
                : i === pick
                  ? 'bg-danger-soft ring-danger/60'
                  : 'bg-surface opacity-60 ring-border'
          return (
            <button
              key={o}
              type="button"
              onClick={() => setPick(i)}
              aria-pressed={pick === i}
              className={`flex min-h-11 items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-small text-fg ring-2 transition-colors duration-fast ${state}`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-caption font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              {o}
            </button>
          )
        })}
      </div>
      <details open={pick !== null} className="group mt-4" aria-live="polite">
        <summary className="flex min-h-11 cursor-pointer list-none items-center text-small font-semibold text-fg">
          {pick === null
            ? 'Show the answer'
            : pick === answer
              ? 'Right.'
              : `Not quite: the answer is ${String.fromCharCode(65 + answer)}.`}
        </summary>
        <p className="mt-2 text-small leading-relaxed text-fg-2">
          <b className="text-fg">Answer {String.fromCharCode(65 + answer)}.</b> {why}
        </p>
      </details>
    </section>
  )
}
