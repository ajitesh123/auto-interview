'use client'

import { useState } from 'react'

export type PayBand = { label: string; avg: number; n?: number }

const fmt = (v: number) => `₹${v.toFixed(1)} L`

/**
 * "Guess first, then see" (Lesson Cards, Dec 2026). The reader guesses what people with a given
 * amount of experience report earning, then sees the real employee-reported average, and every
 * band on one small chart. Numbers come straight from the page's reported data (AmbitionBox).
 */
export default function GuessPay({
  role,
  bands,
  source,
  question,
  pickLabel,
  bandSuffix = ' yrs',
  href,
  hrefLabel,
}: {
  role: string
  bands: PayBand[]
  source: string
  /** Percentile mode: the question and which band is the answer (default: most-reported band). */
  question?: string
  pickLabel?: string
  bandSuffix?: string
  href?: string
  hrefLabel?: string
}) {
  const pick =
    (pickLabel && bands.find((b) => b.label === pickLabel)) ||
    bands.reduce((a, b) => ((b.n ?? 0) > (a.n ?? 0) ? b : a), bands[0])
  const max = Math.ceil(Math.max(...bands.map((b) => b.avg)) * 1.3)
  const min = Math.max(1, Math.floor(Math.min(...bands.map((b) => b.avg)) * 0.5))
  const [guess, setGuess] = useState(Math.round((min + max) / 2))
  const [shown, setShown] = useState(false)
  if (!pick) return null
  const diff = guess - pick.avg
  const close = Math.abs(diff) / pick.avg <= 0.15

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-2 translate-y-3 rotate-[2deg] rounded-3xl bg-signal/90"
      />
      <section
        aria-label="Guess the pay"
        className="relative rounded-3xl bg-sun p-5 text-fg shadow-lift sm:p-6"
      >
        <p className="text-caption font-semibold">Guess first, then see</p>
        <p className="mt-1.5 text-h3 font-bold leading-snug tracking-[-0.01em]">
          {question ?? (
            <>
              What does {/^[AEIOU]/.test(role) ? 'an' : 'a'} {role} with{' '}
              {pick.label.replace('-', '–')} years earn in India?
            </>
          )}
        </p>
        <label className="mt-5 block">
          <span className="sr-only">Your guess in lakh rupees a year</span>
          <input
            type="range"
            min={min}
            max={max}
            step={1}
            value={guess}
            onChange={(e) => {
              setGuess(Number(e.target.value))
              setShown(false)
            }}
            className="h-11 w-full accent-[rgb(var(--fg))]"
          />
        </label>
        <div className="mt-1 flex items-center justify-between text-caption font-medium">
          <span>₹{min} L</span>
          <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-small font-bold tabular-nums">
            Your guess: ₹{guess} L
          </span>
          <span>₹{max} L</span>
        </div>
        {!shown ? (
          <button
            type="button"
            onClick={() => setShown(true)}
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-fg px-5 text-small font-semibold text-white transition-transform duration-fast hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            Reveal the real number
          </button>
        ) : (
          <div className="lc-pop mt-4 rounded-2xl bg-surface p-4" aria-live="polite">
            <p className="text-caption text-fg-2">
              {question ? pick.label : `Reported average, ${pick.label.replace('-', '–')} yrs`}
            </p>
            <p className="text-[2.25rem] font-bold tabular-nums leading-none tracking-[-0.03em]">
              {fmt(pick.avg)}
            </p>
            <p className="mt-1 text-caption text-fg-2">
              {pick.n ? `${pick.n.toLocaleString('en-IN')} people reported · ` : ''}
              {source} ·{' '}
              <span className={close ? 'font-semibold text-leaf-ink' : 'font-semibold text-fg'}>
                {close
                  ? 'You were close!'
                  : diff > 0
                    ? `You guessed ₹${Math.abs(diff).toFixed(0)} L high`
                    : `You guessed ₹${Math.abs(diff).toFixed(0)} L low`}
              </span>
            </p>
            <ul className="mt-3 space-y-1.5" aria-label="Reported average by experience">
              {bands.map((b, k) => (
                <li
                  key={b.label}
                  className="grid grid-cols-[64px_1fr_64px] items-center gap-2 text-caption"
                >
                  <span className="truncate text-fg-2">
                    {b.label.replace('-', '–').replace(' percentile', '')}
                    {bandSuffix}
                  </span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-muted">
                    <span
                      className={`lc-fill block h-full rounded-full ${b === pick ? 'bg-signal' : 'bg-fg/70'}`}
                      style={{
                        width: `${Math.round((b.avg / Math.max(...bands.map((x) => x.avg))) * 100)}%`,
                        animationDelay: `${k * 60}ms`,
                      }}
                    />
                  </span>
                  <span className="text-right font-semibold tabular-nums">{fmt(b.avg)}</span>
                </li>
              ))}
            </ul>
            {href && (
              <a
                href={href}
                className="mt-3 inline-block text-caption font-semibold text-signal-strong"
              >
                {hrefLabel ?? 'See the full pay data'} →
              </a>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
