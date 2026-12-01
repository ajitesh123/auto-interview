'use client'

import { useEffect, useState } from 'react'
import {
  quoteAll,
  builtInYear,
  money,
  BUILT_IN,
  CHECKED,
  type Billing,
} from '@/data/paidMeetingAssistants'

const KEY = 'aia-paid-meeting-cost-v1'

/**
 * Team cost tool for /blog/best-ai-meeting-assistant-tough-tongue-ai-2026.
 * Arithmetic over list prices in data/paidMeetingAssistants.ts. No AI, nothing sent.
 */
export default function PaidMeetingCost() {
  const [seatsText, setSeatsText] = useState('10')
  const [billing, setBilling] = useState<Billing>('annual')
  const [crm, setCrm] = useState(true)
  const [coaching, setCoaching] = useState(false)
  const [botFree, setBotFree] = useState(false)

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null')
      if (s) {
        setSeatsText(String(s.seats ?? 10))
        setBilling(s.billing === 'monthly' ? 'monthly' : 'annual')
        setCrm(!!s.crm)
        setCoaching(!!s.coaching)
        setBotFree(!!s.botFree)
      }
    } catch {
      /* storage unavailable */
    }
  }, [])

  const parsed = seatsText.trim() === '' ? NaN : Number(seatsText)
  const seats = Number.isFinite(parsed) ? Math.min(1000, Math.max(1, Math.round(parsed))) : 10

  const valid = Number.isFinite(parsed) && parsed >= 1
  useEffect(() => {
    if (!valid) return
    try {
      localStorage.setItem(KEY, JSON.stringify({ seats, billing, crm, coaching, botFree }))
    } catch {
      /* storage unavailable */
    }
  }, [valid, seats, billing, crm, coaching, botFree])

  const { fit, out } = quoteAll({ seats, billing, crm, coaching, botFree })
  const field = 'mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-body text-fg'

  return (
    <section
      aria-label="What a paid AI meeting assistant costs your team"
      className="not-prose my-8 rounded-2xl border border-border bg-surface p-4 md:p-6"
    >
      <p className="font-mono text-caption uppercase tracking-[0.06em] text-signal-strong">
        Team cost tool · list prices read {CHECKED}
      </p>
      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="min-w-0 text-small font-medium text-fg">
          People who need notes (seats, 1–1,000)
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={1000}
            step={1}
            value={seatsText}
            onChange={(e) => setSeatsText(e.target.value)}
            onBlur={() => setSeatsText(String(seats))}
            className={field}
          />
        </label>
        <label className="min-w-0 text-small font-medium text-fg">
          Billing
          <select
            value={billing}
            onChange={(e) => setBilling(e.target.value as Billing)}
            className={field}
          >
            <option value="annual">Pay yearly</option>
            <option value="monthly">Pay monthly</option>
          </select>
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {(
          [
            ['Sync notes to our CRM', crm, setCrm],
            ['Score or coach sales calls', coaching, setCoaching],
            ['No bot may join the call', botFree, setBotFree],
          ] as [string, boolean, (b: boolean) => void][]
        ).map(([label, on, set]) => (
          <label
            key={label}
            className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-small transition-colors duration-fast motion-reduce:transition-none ${
              on
                ? 'border-signal bg-signal-tint text-fg'
                : 'border-border bg-surface text-fg-2 hover:border-border-strong'
            }`}
          >
            <input
              type="checkbox"
              className="accent-signal"
              checked={on}
              onChange={(e) => set(e.target.checked)}
            />
            {label}
          </label>
        ))}
      </div>

      <p className="mt-5 text-body text-fg" aria-live="polite">
        {fit.length > 0 ? (
          <>
            <strong>{fit.length}</strong> tools fit. A year for {seats}{' '}
            {seats === 1 ? 'person' : 'people'} runs from{' '}
            <strong>{money(fit[0].year as number)}</strong> ({fit[0].vendor.name}) to{' '}
            <strong>{money(fit[fit.length - 1].year as number)}</strong> (
            {fit[fit.length - 1].vendor.name}).
          </>
        ) : (
          <>
            No tool with a published price fits these needs. Untick one, or ask Gong or Clari for a
            quote.
          </>
        )}
      </p>

      <ol className="mt-4 space-y-2">
        {fit.map((q, i) => (
          <li
            key={q.vendor.id}
            className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-lg border p-3 text-small ${
              i === 0 ? 'border-signal/40 bg-signal-tint' : 'border-border bg-surface'
            }`}
          >
            <span className="min-w-0">
              <a
                href={q.vendor.url}
                target="_blank"
                rel="noopener"
                className="font-semibold text-fg underline decoration-border underline-offset-2 hover:decoration-signal"
              >
                {q.vendor.name}
              </a>{' '}
              <span className="text-fg-2">
                {q.plan?.name} · {money(q.perSeat as number)} a seat a month
                {q.seatsBilled > seats && ` · billed for ${q.seatsBilled} seats (minimum)`}
                {q.unlabeled && ' · billing period not labelled'}
              </span>
              {q.plan?.cap && <span className="block text-caption text-fg-3">{q.plan.cap}</span>}
            </span>
            <span className="font-semibold tabular-nums text-fg">
              {money(q.year as number)} a year
            </span>
          </li>
        ))}
      </ol>

      {out.length > 0 && (
        <details className="mt-3 text-small text-fg-2">
          <summary className="cursor-pointer text-fg">
            Why {out.length} others are not listed
          </summary>
          <ul className="mt-2 space-y-1">
            {out.map((q) => (
              <li key={q.vendor.id}>
                <span className="font-medium text-fg">{q.vendor.name}:</span> {q.why}
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="mt-5 border-t border-border pt-4">
        <p className="text-small font-medium text-fg">
          If you already pay for your meeting platform
        </p>
        <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {BUILT_IN.map((b) => (
            <li key={b.id} className="rounded-lg border border-border bg-muted/40 p-3 text-small">
              <span className="font-semibold text-fg">{b.name}</span>
              <span className="block tabular-nums text-fg">
                {money(builtInYear(b, seats))} a year extra (list)
              </span>
              <span className="block text-caption text-fg-3">{b.addOnNote}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-caption text-fg-3">
        Cheapest published plan per tool that meets your ticks, at list price (promotions ignored),
        before tax. Where a vendor does not label which price is yearly, the lower one is used for
        yearly. Not a ranking of note quality. Your choices are saved on this device only; nothing
        you type leaves this page.
      </p>
    </section>
  )
}
