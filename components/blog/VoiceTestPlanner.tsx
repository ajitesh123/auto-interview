'use client'

import { useEffect, useId, useState } from 'react'
import {
  plan,
  upperBound,
  pct,
  usd,
  RATE_PRESETS,
  TARGETS,
  CHECKED,
} from '@/data/voiceAgentTesting'

const KEY = 'aia-voice-test-planner-v1'

/** String state while typing, clamped number on blur. */
function NumField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  hint,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  min: number
  max: number
  step: number
  hint: string
}) {
  const [text, setText] = useState(String(value))
  const [focused, setFocused] = useState(false)
  const hintId = useId()
  useEffect(() => {
    if (!focused) setText(String(value))
  }, [value, focused])
  return (
    <label className="block min-w-0">
      <span className="text-small font-medium text-fg">{label}</span>
      <input
        aria-describedby={hintId}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={text}
        onFocus={() => setFocused(true)}
        onChange={(e) => {
          setText(e.target.value)
          const n = parseFloat(e.target.value)
          if (Number.isFinite(n) && n >= min && n <= max) onChange(n)
        }}
        onBlur={() => {
          setFocused(false)
          const n = parseFloat(text)
          const v = Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : value
          onChange(v)
          setText(String(v))
        }}
        className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-body tabular-nums text-fg"
      />
      <span id={hintId} className="mt-1 block text-caption text-fg-3">
        {hint}
      </span>
    </label>
  )
}

type Mode = 'plan' | 'check'

/**
 * Voice agent test planner for /blog/how-to-test-measure-ai-calling-audio-quality-latency-2026.
 * Binomial arithmetic over your inputs. No AI, nothing sent; inputs saved on this device only.
 */
export default function VoiceTestPlanner() {
  const [mode, setMode] = useState<Mode>('plan')
  const [target, setTarget] = useState<number>(0.05)
  const [scenarios, setScenarios] = useState(8)
  const [minutes, setMinutes] = useState(3)
  const [rateId, setRateId] = useState<string>('roark')
  const [agentPerMin, setAgentPerMin] = useState(0.1)
  const [ran, setRan] = useState(40)
  const [failed, setFailed] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null')
      if (s) {
        if (s.mode === 'check' || s.mode === 'plan') setMode(s.mode)
        const c = (v: unknown, lo: number, hi: number, d: number) =>
          typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d
        if (TARGETS.includes(s.target)) setTarget(s.target)
        setScenarios(Math.round(c(s.scenarios, 1, 60, 8)))
        setMinutes(c(s.minutes, 0.5, 30, 3))
        if (RATE_PRESETS.some((r) => r.id === s.rateId)) setRateId(s.rateId)
        setAgentPerMin(c(s.agentPerMin, 0, 5, 0.1))
        const r = Math.round(c(s.ran, 1, 100000, 40))
        setRan(r)
        setFailed(Math.min(r, Math.round(c(s.failed, 0, 100000, 0))))
      }
    } catch {
      /* storage unavailable */
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ mode, target, scenarios, minutes, rateId, agentPerMin, ran, failed })
      )
    } catch {
      /* storage unavailable */
    }
  }, [loaded, mode, target, scenarios, minutes, rateId, agentPerMin, ran, failed])

  const rate = RATE_PRESETS.find((r) => r.id === rateId) ?? RATE_PRESETS[0]
  const p = plan({ target, scenarios, minutes, toolPerMin: rate.perMin, agentPerMin })
  const f = Math.min(failed, ran)
  const ub = upperBound(ran, f)
  const observed = ran > 0 ? f / ran : 0

  const pill = (on: boolean) =>
    `rounded-full border px-3 py-1.5 text-small font-medium transition-colors whitespace-nowrap ${
      on
        ? 'border-signal bg-signal text-white'
        : 'border-border bg-surface text-fg-2 hover:border-signal/50'
    }`

  return (
    <section
      aria-label="Voice agent test planner"
      className="not-prose my-8 rounded-2xl border border-border bg-surface p-4 md:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-caption uppercase tracking-[0.06em] text-signal-strong">
          Test planner · no AI, nothing sent
        </p>
        <div role="group" aria-label="Mode" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={mode === 'plan'}
            className={pill(mode === 'plan')}
            onClick={() => setMode('plan')}
          >
            Plan a test run
          </button>
          <button
            type="button"
            aria-pressed={mode === 'check'}
            className={pill(mode === 'check')}
            onClick={() => setMode('check')}
          >
            Check my results
          </button>
        </div>
      </div>

      {mode === 'plan' ? (
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div className="min-w-0 space-y-4">
            <fieldset className="min-w-0">
              <legend className="text-small font-medium text-fg">
                Failure rate you want to rule out
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {TARGETS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={target === t}
                    className={pill(target === t)}
                    onClick={() => setTarget(t)}
                  >
                    1 in {Math.round(1 / t)}
                  </button>
                ))}
              </div>
            </fieldset>
            <NumField
              label="Critical scenarios"
              value={scenarios}
              onChange={(n) => setScenarios(Math.round(n))}
              min={1}
              max={60}
              step={1}
              hint="Each must meet the target on its own (the 8 ‘every plan’ ones above)"
            />
            <NumField
              label="Minutes per test call"
              value={minutes}
              onChange={setMinutes}
              min={0.5}
              max={30}
              step={0.5}
              hint="Average length of one simulated call"
            />
            <label className="block min-w-0">
              <span className="text-small font-medium text-fg">Testing tool price</span>
              <select
                value={rateId}
                onChange={(e) => setRateId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-body text-fg"
              >
                {RATE_PRESETS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
              <span className="mt-1 block text-caption text-fg-3">List prices read {CHECKED}</span>
            </label>
            <NumField
              label="Your agent’s own cost per minute (USD)"
              value={agentPerMin}
              onChange={setAgentPerMin}
              min={0}
              max={5}
              step={0.01}
              hint="From your voice platform’s invoice; 0.10 is only an example"
            />
          </div>

          <div className="min-w-0 rounded-xl border border-border bg-muted p-4">
            <p className="sr-only" aria-live="polite">
              {p.calls} test calls, about {usd(p.cost)} in total.
            </p>
            <p className="font-mono text-caption uppercase tracking-[0.06em] text-fg-3">
              Your pre-launch run
            </p>
            <p className="mt-2 font-serif text-h2 tabular-nums text-fg">
              {p.calls.toLocaleString('en-US')} test calls
            </p>
            <p className="mt-1 text-small text-fg-2">
              {p.perScenario} clean runs × {scenarios} scenario{scenarios === 1 ? '' : 's'} ·{' '}
              {Math.round(p.minutes).toLocaleString('en-US')} minutes
            </p>
            <dl className="mt-4 space-y-2 text-small">
              <div className="flex justify-between gap-3">
                <dt className="text-fg-2">Testing tool</dt>
                <dd className="tabular-nums text-fg">{usd(p.costTool)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-fg-2">Your agent’s minutes</dt>
                <dd className="tabular-nums text-fg">{usd(p.costAgent)}</dd>
              </div>
              <div className="flex justify-between gap-3 border-t border-border pt-2 font-semibold">
                <dt className="text-fg">Total</dt>
                <dd className="tabular-nums text-fg">{usd(p.cost)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-small text-fg-2">
              If all {p.perScenario} runs of a scenario pass, you can say its failure rate is at
              most {pct(target, 0)} (one-sided 95% confidence), for the kinds of callers you
              simulated. One failure means more runs, not a pass: switch to “Check my results”.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div className="min-w-0 space-y-4">
            <NumField
              label="Test calls you ran"
              value={ran}
              onChange={(n) => {
                const v = Math.round(n)
                setRan(v)
                if (failed > v) setFailed(v)
              }}
              min={1}
              max={100000}
              step={1}
              hint="For one scenario, or for a sample that matches your real call mix"
            />
            <NumField
              label="How many failed"
              value={failed}
              onChange={(n) => setFailed(Math.min(Math.round(n), ran))}
              min={0}
              max={100000}
              step={1}
              hint="A fail is any call that broke a pass rule"
            />
          </div>
          <div className="min-w-0 rounded-xl border border-border bg-muted p-4">
            <p className="sr-only" aria-live="polite">
              True failure rate could be up to {pct(ub)}.
            </p>
            <p className="font-mono text-caption uppercase tracking-[0.06em] text-fg-3">
              What your results prove
            </p>
            <p className="mt-2 font-serif text-h2 tabular-nums text-fg">up to {pct(ub)}</p>
            <p className="mt-1 text-small text-fg-2">
              {f} of {ran} failed ({pct(observed)} seen). The true failure rate could still be as
              high as {pct(ub)}, about 1 call in{' '}
              {ub > 0 ? Math.max(1, Math.round(1 / ub)).toLocaleString('en-US') : '∞'} (one-sided
              95% confidence, exact binomial).
            </p>
            <p className="mt-3 text-small text-fg-3">
              Fix the failure and rerun rather than averaging it away: a fixed bug resets the count.
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
