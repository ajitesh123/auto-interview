'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

export type DeckCard = {
  q: string
  role?: string
  company?: string
  round?: string
  criteria: string[]
}

/**
 * Lesson Cards practice deck (Dec 2026). One real interview question at a time: think of your
 * answer, reveal what interviewers listen for, tick what you covered, see your score, then say it
 * out loud in the free mock interview or take the next card. The question text is also on the
 * page in full, so nothing here is hidden from search. Motion is CSS only and stops under
 * prefers-reduced-motion.
 */
export default function PracticeDeck({
  cards,
  title = 'Warm up with real questions',
  compact = false,
  outLoudHref = '/free-mock-interview',
}: {
  cards: DeckCard[]
  title?: string
  compact?: boolean
  /** Where "Say it out loud" goes; on the mock interview page itself, the picker's anchor */
  outLoudHref?: string
}) {
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const [ticks, setTicks] = useState<boolean[]>([])
  const [done, setDone] = useState(0)
  const card = cards[i]
  const n = cards.length
  const hit = ticks.filter(Boolean).length
  const pct = card ? Math.round((hit / card.criteria.length) * 100) : 0
  const verdict = useMemo(() => {
    if (!open || !card) return ''
    if (pct >= 75) return 'Strong. That covers what they listen for.'
    if (pct >= 40) return 'Good start. Add the points you missed and try again.'
    return 'Worth another go. Use the points above as your outline.'
  }, [open, pct, card])
  if (!card) return null

  const next = () => {
    setI((i + 1) % n)
    setOpen(false)
    setTicks([])
    setDone(done + 1)
  }

  return (
    <div className="relative">
      {/* the stack behind: two tilted cards in sun and blue */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-2 translate-y-3 rotate-[2.5deg] rounded-3xl bg-sun"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-1 translate-y-1.5 -rotate-[1.5deg] rounded-3xl bg-signal/90"
      />
      <section
        aria-label={title}
        className="relative rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-6"
      >
        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-fg">{title}</span>
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
            <span
              className="block h-full rounded-full bg-leaf transition-[width] duration-slow ease-out"
              style={{ width: `${Math.round(((i + (open ? 1 : 0.35)) / n) * 100)}%` }}
            />
          </span>
          <span className="text-caption tabular-nums text-fg-3">
            {i + 1}/{n}
          </span>
        </div>

        <div key={i} className="lc-rise">
          <p className="mt-4 text-caption font-semibold text-signal-strong">
            {[card.role, card.round, card.company && `asked at ${card.company}`]
              .filter(Boolean)
              .join(' · ')}
          </p>
          <p
            className={`mt-1.5 font-semibold leading-snug tracking-[-0.01em] text-fg ${compact ? 'text-h4' : 'text-h3'}`}
          >
            “{card.q}”
          </p>

          {!open ? (
            <div className="mt-5 rounded-2xl bg-muted/70 p-4">
              <p className="text-small text-fg-2">
                Answer it in your head (or out loud) first. Then see what interviewers listen for.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOpen(true)
                  setTicks(card.criteria.map(() => false))
                }}
                className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 text-small font-semibold text-white transition-transform duration-fast hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                Reveal what they listen for
              </button>
            </div>
          ) : (
            <div className="mt-4">
              <p className="text-small font-medium text-fg-2">Tick what your answer covered:</p>
              <ul className="mt-2 space-y-2">
                {card.criteria.map((c, k) => (
                  <li key={k} className="lc-rise" style={{ animationDelay: `${k * 70}ms` }}>
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl p-3 text-small leading-snug ring-1 transition-colors duration-fast ${
                        ticks[k]
                          ? 'bg-leaf-soft text-fg ring-leaf'
                          : 'bg-surface text-fg ring-border hover:ring-border-strong'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={!!ticks[k]}
                        onChange={() => setTicks(ticks.map((t, j) => (j === k ? !t : t)))}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--leaf))]"
                      />
                      <span>{c}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center gap-3" aria-live="polite">
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <span
                    className="block h-full rounded-full bg-leaf transition-[width] duration-slow ease-out"
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="text-caption font-semibold tabular-nums text-fg">
                  {hit}/{card.criteria.length}
                </span>
              </div>
              {hit > 0 && <p className="mt-2 text-caption text-fg-2">{verdict}</p>}
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href={outLoudHref}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-signal px-5 text-small font-semibold text-white transition-colors duration-fast hover:bg-signal-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            Say it out loud
            <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            onClick={next}
            className="inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            Next card
          </button>
        </div>
        {done >= n && (
          <p className="mt-3 text-caption text-fg-3">
            You’ve been through all {n}. Pick a role below for the full question bank.
          </p>
        )}
      </section>
    </div>
  )
}
