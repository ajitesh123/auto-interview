'use client'

import { useState } from 'react'
import {
  BUCKETS,
  SAVING_PER_RIGHT,
  THRESHOLDS,
  WRONG_COSTS,
  bestThreshold,
  evaluate,
} from '@/data/aiThreshold'

const money = (n: number) => `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US')}`

/**
 * The core AI PM decision: where to set the confidence cutoff for a support bot. Pick a cutoff
 * and the cost of a wrong answer; see precision, recall, tickets handled, mistakes and net value
 * a week. Made-up numbers, labelled on the page. Rules only, runs in the browser; the default
 * state and the full table are in the server HTML.
 */
export default function AiThresholdTradeoff() {
  const [threshold, setThreshold] = useState(0.5)
  const [costId, setCostId] = useState<string>('mid')
  const cost = WRONG_COSTS.find((c) => c.id === costId) ?? WRONG_COSTS[1]
  const r = evaluate(threshold, cost.cost)
  const best = bestThreshold(cost.cost)
  const totalTickets = BUCKETS.reduce((s, b) => s + b.tickets, 0)

  return (
    <section
      aria-label="Confidence cutoff trade-off for an AI support bot"
      className="not-prose my-8 rounded-3xl bg-white p-5 shadow-lift ring-1 ring-border md:p-7"
    >
      <p className="text-small font-semibold text-signal-strong">Tool · make the AI PM call</p>
      <p className="mt-1.5 text-h4 font-bold leading-snug text-fg">
        Your support bot is sure of some answers and guessing on others. Where do you draw the line?
      </p>
      <p className="mt-2 text-small text-fg-2">
        The bot gives each of {totalTickets.toLocaleString('en-US')} weekly tickets a confidence
        score. It answers every ticket at or above your cutoff; people take the rest. A right answer
        saves ${SAVING_PER_RIGHT} of agent time. All numbers are made up for practice.
      </p>

      <fieldset className="mt-5">
        <legend className="text-small font-bold text-fg">1. What does a wrong answer cost?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {WRONG_COSTS.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === costId}
              onClick={() => setCostId(c.id)}
              className={`rounded-full px-3.5 py-2 text-small font-semibold ring-1 ring-inset transition ${
                c.id === costId
                  ? 'bg-signal text-white ring-signal'
                  : 'bg-bg text-fg ring-border hover:ring-signal'
              }`}
            >
              {c.label} (${c.cost})
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="text-small font-bold text-fg">
          2. Set the cutoff: the bot answers when its confidence is at least…
        </legend>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {THRESHOLDS.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === threshold}
              onClick={() => setThreshold(t)}
              className={`min-w-[3.25rem] rounded-xl px-3 py-2 text-small font-semibold tabular-nums ring-1 ring-inset transition ${
                t === threshold
                  ? 'bg-signal text-white ring-signal'
                  : 'bg-bg text-fg ring-border hover:ring-signal'
              }`}
            >
              {t.toFixed(1)}
            </button>
          ))}
        </div>
      </fieldset>

      {r && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
          <div className="rounded-2xl bg-bg p-4 ring-1 ring-inset ring-border">
            <p className="text-caption font-semibold text-fg-2">Bot answers</p>
            <p className="mt-1 text-h4 font-bold tabular-nums text-fg">{r.handled}</p>
            <p className="text-caption text-fg-2">{r.toHumans} go to people</p>
          </div>
          <div className="rounded-2xl bg-bg p-4 ring-1 ring-inset ring-border">
            <p className="text-caption font-semibold text-fg-2">Precision</p>
            <p className="mt-1 text-h4 font-bold tabular-nums text-fg">{r.precision}%</p>
            <p className="text-caption text-fg-2">
              {r.right} right, {r.wrong} wrong
            </p>
          </div>
          <div className="rounded-2xl bg-bg p-4 ring-1 ring-inset ring-border">
            <p className="text-caption font-semibold text-fg-2">Recall</p>
            <p className="mt-1 text-h4 font-bold tabular-nums text-fg">{r.recall}%</p>
            <p className="text-caption text-fg-2">of tickets it could get right</p>
          </div>
          <div
            className={`rounded-2xl p-4 ring-1 ring-inset ring-border ${
              r.net >= 0 ? 'bg-leaf-soft' : 'bg-sun-soft'
            }`}
          >
            <p className="text-caption font-semibold text-fg-2">Net value a week</p>
            <p className="mt-1 text-h4 font-bold tabular-nums text-fg">{money(r.net)}</p>
            <p className="text-caption text-fg-2">
              {r.right}×${SAVING_PER_RIGHT} − {r.wrong}×${cost.cost}
            </p>
          </div>
        </div>
      )}

      <p className="mt-4 rounded-2xl bg-sun-soft p-4 text-small text-fg">
        {best === null
          ? 'Pick a cutoff to see the trade-off.'
          : best === threshold
            ? `This is the cutoff with the most value when a wrong answer costs $${cost.cost}. Now change the cost and watch the best cutoff move.`
            : `At a $${cost.cost} mistake, the most value comes at a cutoff of ${best.toFixed(1)}. Try it, then change the cost.`}
      </p>

      <details className="mt-4 rounded-2xl bg-bg p-4 ring-1 ring-inset ring-border">
        <summary className="cursor-pointer text-small font-bold text-fg">
          Every cutoff at a ${cost.cost} mistake (table)
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-caption tabular-nums text-fg">
            <thead className="text-fg-2">
              <tr>
                <th className="py-1 pr-3 font-semibold">Cutoff</th>
                <th className="py-1 pr-3 font-semibold">Bot answers</th>
                <th className="py-1 pr-3 font-semibold">Wrong</th>
                <th className="py-1 pr-3 font-semibold">Precision</th>
                <th className="py-1 pr-3 font-semibold">Recall</th>
                <th className="py-1 font-semibold">Net a week</th>
              </tr>
            </thead>
            <tbody>
              {THRESHOLDS.map((t) => {
                const row = evaluate(t, cost.cost)
                if (!row) return null
                return (
                  <tr key={t} className={t === best ? 'font-bold' : ''}>
                    <td className="py-1 pr-3">
                      {t.toFixed(1)}
                      {t === best ? ' (best)' : ''}
                    </td>
                    <td className="py-1 pr-3">{row.handled}</td>
                    <td className="py-1 pr-3">{row.wrong}</td>
                    <td className="py-1 pr-3">{row.precision}%</td>
                    <td className="py-1 pr-3">{row.recall}%</td>
                    <td className="py-1">{money(row.net)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  )
}
