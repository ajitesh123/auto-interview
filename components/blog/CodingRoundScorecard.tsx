'use client'

import { useState } from 'react'
import { AREAS, BEHAVIOURS, PLACES, scoreRound } from '@/data/codingRoundScore'

/**
 * Tick what you did in a practice coding round; see the weakest area, the drill for each miss
 * and where to practise it. Rules only, runs in the browser. Every label and drill is in the
 * server HTML (nothing ticked by default, so every drill is listed).
 */
export default function CodingRoundScorecard() {
  const [checked, setChecked] = useState<string[]>([])
  const r = scoreRound(checked)
  const toggle = (id: string) =>
    setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  return (
    <section
      aria-label="Coding round self-review"
      className="not-prose my-8 rounded-3xl bg-white p-5 shadow-lift ring-1 ring-border md:p-7"
    >
      <p className="text-small font-semibold text-signal-strong">
        Tool · score your practice round
      </p>
      <p className="mt-1.5 text-h4 font-bold leading-snug text-fg">
        You just solved a problem out loud. What did you actually do?
      </p>
      <p className="mt-2 text-small text-fg-2">
        Tick only what you did without a hint. The four areas are the ones interviewers grade (Tech
        Interview Handbook rubric). Nothing leaves your browser.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {AREAS.map((a) => {
          const ar = r.areas.find((x) => x.id === a.id)
          return (
            <fieldset key={a.id} className="rounded-2xl bg-bg p-4 ring-1 ring-inset ring-border">
              <legend className="sr-only">{a.name}</legend>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-small font-bold text-fg">{a.name}</p>
                <p className="text-caption font-semibold tabular-nums text-fg-2">
                  {ar?.got ?? 0} / {ar?.of ?? 3}
                </p>
              </div>
              <ul className="mt-2 space-y-2">
                {BEHAVIOURS.filter((b) => b.area === a.id).map((b) => (
                  <li key={b.id}>
                    <label className="flex cursor-pointer items-start gap-2.5 text-small text-fg">
                      <input
                        type="checkbox"
                        checked={checked.includes(b.id)}
                        onChange={() => toggle(b.id)}
                        className="mt-1 h-4 w-4 shrink-0 accent-signal"
                      />
                      <span>{b.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          )
        })}
      </div>

      <div className="mt-5 rounded-2xl bg-sun-soft p-4 md:p-5" aria-live="polite">
        <p className="text-h4 font-bold tabular-nums text-fg">
          {r.total} of {r.of}
        </p>
        <p className="mt-1 text-small text-fg">{r.verdict}</p>
        {r.weakest.length > 0 && r.weakest.length < AREAS.length && (
          <p className="mt-2 text-small text-fg">
            <strong>Weakest area:</strong>{' '}
            {r.weakest.map((id) => AREAS.find((a) => a.id === id)?.name).join(' and ')}
          </p>
        )}
        {r.places.length > 0 && (
          <p className="mt-2 text-small text-fg">
            <strong>Where to practise next:</strong>{' '}
            {r.places.map((p) => `${PLACES[p.place]} (${p.count})`).join('; ')}
          </p>
        )}
      </div>

      {r.missed.length > 0 && (
        <div className="mt-5">
          <p className="text-small font-bold text-fg">
            Your drills ({r.missed.length}) for the next practice rounds
          </p>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-small text-fg-2">
            {r.missed.map((b) => (
              <li key={b.id}>
                <span className="font-semibold text-fg">
                  {AREAS.find((a) => a.id === b.area)?.name}:
                </span>{' '}
                {b.drill}
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}
