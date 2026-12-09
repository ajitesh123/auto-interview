'use client'

import { useState } from 'react'
import CashJars from '@/components/voiceAi/CashJars'
import {
  FIELDS,
  RATE_PRESETS,
  START,
  TTAI,
  sliderRange,
  costPerMeeting,
  type Currency,
  type Key,
} from '@/data/costPerMeeting'

const SYM: Record<Currency, string> = { usd: '$', inr: '₹' }
const LOCALE: Record<Currency, string> = { usd: 'en-US', inr: 'en-IN' }

export default function CostPerMeeting() {
  const [currency, setCurrency] = useState<Currency>('usd')
  const [vals, setVals] = useState<Record<Key, number>>(START.usd)
  const [text, setText] = useState<Partial<Record<Key, string>>>({})
  const sym = SYM[currency]
  const money = (n: number | null) =>
    n === null
      ? '—'
      : `${sym}${n.toLocaleString(LOCALE[currency], { maximumFractionDigits: n < 10 ? 2 : 0, minimumFractionDigits: n < 10 ? 2 : 0 })}`
  const num = (n: number) => n.toLocaleString(LOCALE[currency], { maximumFractionDigits: 0 })
  const presets = RATE_PRESETS[currency]
  const isOurs = presets.some((p) => p.ours && p.rate === vals.rate)
  const r = costPerMeeting(vals)
  const max = Math.max(r.aiCost, r.humanCost, 1)

  const commit = (f: (typeof FIELDS)[number], raw: string) => {
    const n = Number(raw)
    const clamped =
      raw.trim() === '' || !Number.isFinite(n) ? vals[f.key] : Math.min(f.max, Math.max(f.min, n))
    setVals((p) => ({ ...p, [f.key]: clamped }))
    setText((p) => ({ ...p, [f.key]: undefined }))
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-5 md:p-6">
      <div
        role="radiogroup"
        aria-label="Currency"
        className="mb-4 inline-flex rounded-full bg-muted p-1"
      >
        {(['usd', 'inr'] as Currency[]).map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={currency === c}
            onClick={() => {
              setCurrency(c)
              setVals(START[c])
              setText({})
            }}
            className={`min-h-9 rounded-full px-4 text-small font-semibold transition-colors duration-fast ${
              currency === c ? 'bg-signal text-white shadow-e1' : 'text-fg-2 hover:text-fg'
            }`}
          >
            {c === 'usd' ? 'USD ($)' : 'INR (₹)'}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="AI cost per minute presets">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setVals((v) => ({ ...v, rate: p.rate }))
              setText((t) => ({ ...t, rate: undefined }))
            }}
            aria-pressed={vals.rate === p.rate}
            className={`min-h-9 rounded-full px-3 py-1.5 text-caption ring-1 ring-inset transition-colors duration-fast ${
              p.ours ? 'font-bold' : 'font-medium'
            } ${
              vals.rate === p.rate
                ? p.ours
                  ? 'bg-sun text-fg ring-sun'
                  : 'bg-signal-tint text-signal-strong ring-signal/30'
                : p.ours
                  ? 'bg-sun-soft text-fg ring-sun hover:bg-sun'
                  : 'bg-surface text-fg-2 ring-border-strong hover:bg-muted'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      {currency === 'inr' && (
        <p className="mt-3 text-caption text-fg-3">
          Other AI calling platforms bill in USD: switch to USD ($) to compare them.
        </p>
      )}

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
        <div className="grid grid-cols-1 content-start gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.key} className="flex min-w-0 flex-col gap-1.5">
              <span className="text-small font-medium text-fg">
                {f.key === 'rate' || f.key === 'human' ? `${f.label}, ${sym}` : f.label}
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={f.min}
                max={f.max}
                step={f.step}
                value={text[f.key] ?? String(vals[f.key])}
                onChange={(e) => {
                  const raw = e.target.value
                  setText((p) => ({ ...p, [f.key]: raw }))
                  const n = Number(raw)
                  if (raw.trim() !== '' && Number.isFinite(n))
                    setVals((p) => ({ ...p, [f.key]: Math.min(f.max, Math.max(f.min, n)) }))
                }}
                onBlur={(e) => commit(f, e.target.value)}
                className="h-11 w-full rounded-lg border border-border-input bg-surface px-3 text-body tabular-nums text-fg focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/20"
              />
              {(() => {
                const sr = sliderRange(f.key, currency)
                return (
                  <input
                    type="range"
                    aria-label={`${f.label} slider`}
                    min={sr.min}
                    max={sr.max}
                    step={sr.step}
                    value={Math.min(sr.max, Math.max(sr.min, vals[f.key]))}
                    onChange={(e) => {
                      const n = Number(e.target.value)
                      setVals((p) => ({ ...p, [f.key]: n }))
                      setText((p) => ({ ...p, [f.key]: undefined }))
                    }}
                    className="mt-1 h-6 w-full cursor-pointer accent-signal"
                  />
                )
              })()}
              {f.hint && <span className="text-caption text-fg-3">{f.hint}</span>}
            </label>
          ))}
        </div>
        <CashJars
          sym={sym}
          callers={r.callers}
          humanCost={r.humanCost}
          aiCost={r.aiCost}
          humanAmount={money(r.humanCost)}
          aiAmount={
            isOurs
              ? `${money(r.minutes * TTAI[currency].low)}–${money(r.minutes * TTAI[currency].high)}`
              : money(r.aiCost)
          }
          aiLabel={isOurs ? 'Tough Tongue AI' : 'AI agent'}
        />
      </div>

      <div className="mt-6 border-t border-border pt-5" aria-live="polite">
        <p className="text-body text-fg">
          <span className="font-semibold">{num(r.meetings)} meetings a month</span> from{' '}
          {num(r.connects)} connects and {num(r.minutes)} talk minutes.
        </p>
        <dl className="mt-4 space-y-4">
          {[
            {
              k: isOurs
                ? 'Tough Tongue AI, per-minute cost only'
                : 'AI agent, per-minute cost only',
              total: r.aiCost,
              per: r.aiPerMeeting,
              note: `${num(r.minutes)} min × ${sym}${vals.rate}`,
            },
            {
              k: `Human callers (${r.callers})`,
              total: r.humanCost,
              per: r.humanPerMeeting,
              note: `${num(vals.dials)} dials ÷ (${vals.perDay} × ${vals.days} days), rounded up`,
            },
          ].map((row, i) => (
            <div key={row.k}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <dt className="text-small font-medium text-fg">{row.k}</dt>
                <dd className="text-small tabular-nums text-fg">
                  <span className="font-semibold">{money(row.total)}</span> / month ·{' '}
                  <span className="font-semibold">{money(row.per)}</span> per meeting
                </dd>
              </div>
              <div
                className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-muted"
                aria-hidden="true"
              >
                <div
                  className={`h-full rounded-full transition-[width] duration-slow ease-out ${i === 0 ? 'bg-signal' : 'bg-fg-3'}`}
                  style={{ width: `${Math.max(0.5, (row.total / max) * 100)}%` }}
                />
              </div>
              <p className="mt-1 text-caption text-fg-3">{row.note}</p>
            </div>
          ))}
        </dl>
        <p className="mt-5 rounded-lg bg-warn-soft px-4 py-3 text-small text-fg-2">
          <span className="font-semibold text-fg">Read this before you compare. </span>
          The AI line is talk minutes only (minutes on voicemail and unanswered calls are not
          counted): it leaves out set-up, engineering, prompt work, numbers, compliance checks and
          the person who reviews calls. Both lines use the same connect and meeting rates; whether
          an AI agent books as many meetings as your team is the thing to test on your own calls.
        </p>
      </div>
    </div>
  )
}
