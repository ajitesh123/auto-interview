'use client'

import { useState } from 'react'
import {
  computeQuote,
  inr,
  usd,
  SAMPLE_QUOTES,
  SAMPLE_SHARED,
  US_SAMPLE_QUOTES,
  US_SAMPLE_SHARED,
  SALES_SAMPLE_QUOTES,
  SALES_SAMPLE_SHARED,
  type Quote,
  type QuoteKind,
  type Shared,
} from '@/data/trainingQuotes'

const field =
  'mt-1 h-11 w-full rounded-xl bg-surface px-3 text-small text-fg ring-1 ring-inset ring-border-strong tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-signal'

type Market = 'in' | 'us'

const kindsFor = (m: Market): { id: QuoteKind; label: string; price: string }[] => {
  const c = m === 'us' ? '$' : '₹'
  const base: { id: QuoteKind; label: string; price: string }[] = [
    { id: 'person', label: 'Per participant', price: `Price per participant (${c})` },
    { id: 'day', label: 'Per trainer-day', price: `Price per trainer-day (${c})` },
    {
      id: 'batch',
      label: 'Per batch',
      price: `Price per batch, whole ${m === 'us' ? 'program' : 'programme'} (${c})`,
    },
  ]
  return m === 'us'
    ? [...base, { id: 'seat', label: 'Per seat a year', price: 'Price per seat per year ($)' }]
    : base
}

function Num({
  label,
  value,
  onChange,
  step = 1,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  step?: number
}) {
  const [text, setText] = useState(String(value))
  return (
    <label className="block min-w-0">
      <span className="text-caption font-medium text-fg">{label}</span>
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step={step}
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          const n = Number(e.target.value)
          if (e.target.value !== '' && Number.isFinite(n)) onChange(n)
        }}
        onBlur={() => setText(String(value))}
        className={field}
      />
    </label>
  )
}

/**
 * Puts per-participant, per-day and per-batch training quotes on one scale: cost per learner-hour.
 * market="us": dollars, no GST, and a per-seat yearly licence option (hours each person completes).
 */
export default function TrainingQuoteCompare({
  market = 'in',
  preset,
}: {
  market?: Market
  /** 'sales': India sales training page, a 20-rep team (made-up quotes). */
  preset?: 'sales'
}) {
  const us = market === 'us'
  const sales = !us && preset === 'sales'
  const money = us ? usd : inr
  const KINDS = kindsFor(market)
  const [shared, setShared] = useState<Shared>(
    us ? US_SAMPLE_SHARED : sales ? SALES_SAMPLE_SHARED : SAMPLE_SHARED
  )
  const [quotes, setQuotes] = useState<Quote[]>(
    us ? US_SAMPLE_QUOTES : sales ? SALES_SAMPLE_QUOTES : SAMPLE_QUOTES
  )

  const setQuote = (i: number, patch: Partial<Quote>) =>
    setQuotes((qs) => qs.map((q, j) => (j === i ? { ...q, ...patch } : q)))

  const results = quotes.map((q) => computeQuote(q, shared))
  const valid = results.map((r, i) => ({ r, i })).filter((x) => x.r && x.r.perLearnerHour > 0) as {
    r: NonNullable<(typeof results)[number]>
    i: number
  }[]
  const best = valid.length
    ? valid.reduce((a, b) => (b.r.perLearnerHour < a.r.perLearnerHour ? b : a))
    : null

  return (
    <section
      aria-label="Training quote comparer"
      className="not-prose my-8 rounded-3xl bg-white p-5 shadow-lift ring-1 ring-border md:p-7"
    >
      <p className="text-small font-semibold text-signal-strong">Tool · compare training quotes</p>
      <p className="mt-1.5 text-h4 font-bold leading-snug text-fg">
        Three quotes, three formats: which costs least per hour of learning?
      </p>
      <p className="mt-2 text-small text-fg-2">
        The starting numbers are made up. Type in your own quotes. Nothing leaves your browser.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Num
          label="People to train"
          value={shared.people}
          onChange={(n) => setShared((s) => ({ ...s, people: n }))}
        />
        <Num
          label="Learning hours per day"
          value={shared.hoursPerDay}
          step={0.5}
          onChange={(n) => setShared((s) => ({ ...s, hoursPerDay: n }))}
        />
        {us ? (
          <p className="flex min-h-11 items-end pb-2.5 text-caption text-fg-2">
            No tax added: sales tax on training varies by state, so type quotes with tax included.
          </p>
        ) : (
          <label className="flex min-h-11 items-end gap-2 pb-2.5 text-small text-fg">
            <input
              type="checkbox"
              checked={shared.addGst}
              onChange={(e) => setShared((s) => ({ ...s, addGst: e.target.checked }))}
              className="h-5 w-5 accent-signal"
            />
            Quotes exclude GST: add 18%
          </label>
        )}
      </div>
      {(shared.people < 1 || shared.hoursPerDay < 0.5) && (
        <p className="mt-2 text-small font-medium text-fg" role="status">
          Enter at least 1 person and half an hour a day; the results below use the nearest valid
          number.
        </p>
      )}

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {quotes.map((q, i) => {
          const r = results[i]
          const kind = KINDS.find((k) => k.id === q.kind) ?? KINDS[0]
          const isBest = best?.i === i && valid.length > 1
          return (
            <div
              key={i}
              className={`rounded-2xl p-4 ring-2 ${isBest ? 'bg-leaf-soft ring-leaf' : 'bg-muted ring-transparent'}`}
            >
              <label className="block">
                <span className="text-caption font-medium text-fg">Name</span>
                <input
                  type="text"
                  value={q.name}
                  maxLength={40}
                  onChange={(e) => setQuote(i, { name: e.target.value })}
                  className={field}
                />
              </label>
              <fieldset className="mt-3">
                <legend className="text-caption font-medium text-fg">How it is priced</legend>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {KINDS.map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      aria-pressed={q.kind === k.id}
                      onClick={() => setQuote(i, { kind: k.id })}
                      className={`min-h-9 rounded-full px-3 text-caption font-medium ring-1 ring-inset transition-colors duration-fast ${
                        q.kind === k.id
                          ? 'bg-signal text-white ring-signal'
                          : 'bg-surface text-fg ring-border-strong hover:bg-white'
                      }`}
                    >
                      {k.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="col-span-2">
                  <Num
                    label={kind.price}
                    value={q.price}
                    onChange={(n) => setQuote(i, { price: n })}
                  />
                </div>
                {q.kind === 'seat' ? (
                  <div className="col-span-2">
                    <Num
                      label="Hours each person completes in the year"
                      value={q.hoursPerSeat ?? 0}
                      step={0.5}
                      onChange={(n) => setQuote(i, { hoursPerSeat: n })}
                    />
                  </div>
                ) : (
                  <Num
                    label="Days"
                    value={q.days}
                    step={0.5}
                    onChange={(n) => setQuote(i, { days: n })}
                  />
                )}
                {q.kind === 'seat' ? null : q.kind !== 'person' ? (
                  <Num
                    label="Max people per batch"
                    value={q.batchSize}
                    onChange={(n) => setQuote(i, { batchSize: n })}
                  />
                ) : (
                  <div />
                )}
                {q.kind !== 'seat' && (
                  <div className="col-span-2">
                    <Num
                      label={`Travel, venue, material per batch (${us ? '$' : '₹'})`}
                      value={q.extras}
                      onChange={(n) => setQuote(i, { extras: n })}
                    />
                  </div>
                )}
              </div>
              {r ? (
                <dl className="mt-4 space-y-1 text-small text-fg" aria-live="polite">
                  {(q.kind === 'day' || q.kind === 'batch') && (
                    <div className="flex justify-between gap-2">
                      <dt>Batches</dt>
                      <dd className="tabular-nums">{r.batches}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <dt>Total{shared.addGst ? ' with GST' : ''}</dt>
                    <dd className="font-semibold tabular-nums">{money(r.total)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Per learner</dt>
                    <dd className="tabular-nums">{money(r.perLearner)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Per learner-hour</dt>
                    <dd className="font-bold tabular-nums">{money(r.perLearnerHour)}</dd>
                  </div>
                </dl>
              ) : null}
              {r && r.perLearnerHour === 0 && (
                <p className="mt-2 text-caption text-fg-2">
                  Enter the hours of learning to see the cost per learner-hour.
                </p>
              )}
              {!r && <p className="mt-4 text-small text-fg-2">Check the numbers in this quote.</p>}
              {isBest && (
                <p className="mt-2 text-caption font-semibold text-leaf-ink">
                  Lowest per learner-hour
                </p>
              )}
            </div>
          )
        })}
      </div>

      <p className="mt-4 text-small text-fg-2">
        Cheapest per hour is not the same as best. Before you pick, ask who the named trainer is,
        how many people sit in one batch, and what happens after the last session (practice,
        coaching, a follow-up check).
      </p>
    </section>
  )
}
