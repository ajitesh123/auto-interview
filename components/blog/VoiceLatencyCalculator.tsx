'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  STAGES,
  PRESETS,
  TURN_DEFAULTS,
  FIXES,
  HUMAN,
  band,
  total,
  type Budget,
  type StageId,
} from '@/data/voiceLatency'
import { RAMP, SERIES } from '@/components/viz/util'

/** String state while typing, clamped number on blur. */
function NumField({
  label,
  hint,
  value,
  onChange,
  min = 0,
  max = 10000,
}: {
  label: string
  hint?: string
  value: number
  onChange: (n: number) => void
  min?: number
  max?: number
}) {
  const [text, setText] = useState(String(value))
  const [focus, setFocus] = useState(false)
  useEffect(() => {
    if (!focus) setText(String(value))
  }, [value, focus])
  const norm = (v: number) => Math.round(Math.max(min, Math.min(max, v)))
  return (
    <label className="block min-w-0">
      <span className="text-small font-medium text-fg">{label}</span>
      <span className="mt-1 flex items-center gap-2">
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={10}
          value={text}
          onFocus={() => setFocus(true)}
          onChange={(e) => {
            setText(e.target.value)
            const v = parseFloat(e.target.value)
            if (Number.isFinite(v) && v >= min && v <= max) onChange(norm(v))
          }}
          onBlur={() => {
            setFocus(false)
            const v = parseFloat(text)
            const out = Number.isFinite(v) ? norm(v) : 0
            setText(String(out))
            if (out !== value) onChange(out)
          }}
          className="h-11 w-full min-w-0 rounded-lg border border-border-input bg-surface px-3 text-body tabular-nums text-fg"
        />
        <span className="text-small text-fg-3">ms</span>
      </span>
      {hint && <span className="mt-1 block text-caption text-fg-3">{hint}</span>}
    </label>
  )
}

const STORE = 'aia-voice-latency-calc-v1'
const IDS = STAGES.map((s) => s.id)
// Ordered blue ramp for pipeline stages, series amber for the tool call, grey for 'other'.
const GREY = '#A3A3A3'
const COLORS: Record<StageId, string> = {
  endpoint: RAMP[4],
  stt: RAMP[3],
  llm: RAMP[2],
  tool: SERIES[1],
  tts: RAMP[1],
  network: RAMP[0],
  buffer: GREY,
}

const pill =
  'inline-flex min-h-11 items-center rounded-full px-4 py-2 text-small font-medium ring-1 ring-inset transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal'
const on = 'bg-signal text-white ring-signal'
const off = 'bg-surface text-fg ring-border-strong hover:bg-muted'

const DEFAULT = PRESETS[0]
const MARKS = [HUMAN.longGap, 1000, 1400]

/** Latency budget calculator: no AI, inputs stay on this device. */
export default function VoiceLatencyCalculator() {
  const [b, setB] = useState<Budget>({ ...DEFAULT.budget })
  const [preset, setPreset] = useState<string>(DEFAULT.id)
  const [turnDefault, setTurnDefault] = useState<string>('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const v = JSON.parse(window.localStorage.getItem(STORE) || 'null')
      if (v && v.b && typeof v.b === 'object') {
        const next = { ...DEFAULT.budget }
        for (const id of IDS) {
          const x = Number(v.b[id])
          if (Number.isFinite(x)) next[id] = Math.round(Math.max(0, Math.min(10000, x)))
        }
        setB(next)
        setPreset(typeof v.preset === 'string' ? v.preset : '')
        setTurnDefault(typeof v.turnDefault === 'string' ? v.turnDefault : '')
      }
    } catch {
      /* storage blocked: keep defaults */
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORE, JSON.stringify({ b, preset, turnDefault }))
    } catch {
      /* ignore */
    }
  }, [b, preset, turnDefault, ready])

  const sum = total(b)
  const verdict = band(sum)
  const biggest = useMemo(
    () => STAGES.reduce((m, s) => (b[s.id] > b[m.id] ? s : m), STAGES[0]),
    [b]
  )
  const share = sum > 0 ? Math.round((b[biggest.id] / sum) * 100) : 0
  const presetObj = PRESETS.find((p) => p.id === preset)
  const td = TURN_DEFAULTS.find((t) => t.id === turnDefault)
  const scaleMax = Math.max(2500, sum)
  // Show a marker label only when it sits at least 18% from the last label shown.
  const markLabels = MARKS.reduce<number[]>((shown, m) => {
    const last = shown[shown.length - 1]
    if (last === undefined || ((m - last) / scaleMax) * 100 >= 18) shown.push(m)
    return shown
  }, [])

  const set = (id: StageId, v: number) => {
    setB((x) => ({ ...x, [id]: v }))
    setPreset('')
    if (id === 'endpoint') setTurnDefault('')
  }

  return (
    <div className="not-prose my-8 rounded-xl border border-border bg-surface p-5 md:p-6">
      <p className="font-mono text-kicker uppercase tracking-[0.08em] text-signal-strong">
        Latency budget calculator · free · no sign-up
      </p>
      <h3 className="mt-2 text-h3 font-semibold text-fg">
        How long will your caller wait for a reply?
      </h3>
      <p className="mt-1 max-w-[60ch] text-small text-fg-2">
        Start from a published budget, then type your own numbers from your platform’s call logs.
        Everything stays in this browser.
      </p>

      <fieldset className="mt-5 min-w-0">
        <legend className="text-small font-medium text-fg">Start from</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={preset === p.id}
              onClick={() => {
                setB({ ...p.budget })
                setPreset(p.id)
                setTurnDefault('')
              }}
              className={`${pill} ${preset === p.id ? on : off}`}
            >
              {p.label}
            </button>
          ))}
        </div>
        {presetObj && <p className="mt-2 text-caption text-fg-3">{presetObj.note}</p>}
      </fieldset>

      <label className="mt-5 block min-w-0">
        <span className="text-small font-medium text-fg">
          Use a platform’s default end-of-turn wait
        </span>
        <select
          value={turnDefault}
          onChange={(e) => {
            const t = TURN_DEFAULTS.find((x) => x.id === e.target.value)
            setTurnDefault(e.target.value)
            if (t) {
              setB((x) => ({ ...x, endpoint: t.ms }))
              setPreset('')
            }
          }}
          className="mt-1 h-11 w-full rounded-lg border border-border-input bg-surface px-3 text-body text-fg"
        >
          <option value="">Keep my number</option>
          {TURN_DEFAULTS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.platform}: {t.value}
            </option>
          ))}
        </select>
        {td && <span className="mt-1 block text-caption text-fg-3">{td.note}</span>}
      </label>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {STAGES.map((s) => (
          <NumField
            key={s.id}
            label={s.label}
            hint={s.what}
            value={b[s.id]}
            onChange={(v) => set(s.id, v)}
          />
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-muted p-4 md:p-5">
        <p className="text-small text-fg-2">Your caller hears the first word after</p>
        <p className="mt-1 text-h2 font-semibold tabular-nums text-fg">
          {sum.toLocaleString('en-US')} ms
        </p>
        <p className="mt-1 text-small font-semibold text-fg">
          {sum > 0 ? verdict.label : 'Enter at least one stage'}
        </p>
        {sum > 0 && <p className="mt-1 text-small text-fg-2">{verdict.body}</p>}

        <div
          className="relative mt-4 h-4 w-full overflow-hidden rounded-full bg-surface ring-1 ring-inset ring-border"
          aria-hidden="true"
        >
          <div className="flex h-full">
            {STAGES.map((s) =>
              b[s.id] > 0 ? (
                <span
                  key={s.id}
                  className="vl-seg h-full"
                  style={{ width: `${(b[s.id] / scaleMax) * 100}%`, background: COLORS[s.id] }}
                />
              ) : null
            )}
          </div>
          {MARKS.map((m) => (
            <span
              key={m}
              className="absolute top-0 h-full w-px bg-fg"
              style={{ left: `${(m / scaleMax) * 100}%` }}
            />
          ))}
        </div>
        <div className="relative mt-1 h-4 text-caption text-fg-3" aria-hidden="true">
          {markLabels.map((m) => (
            <span
              key={m}
              className="absolute -translate-x-1/2"
              style={{ left: `${(m / scaleMax) * 100}%` }}
            >
              {m.toLocaleString('en-US')}
            </span>
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-caption text-fg-2">
          {STAGES.filter((s) => b[s.id] > 0).map((s) => (
            <li key={s.id} className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLORS[s.id] }} />
              {s.short} {b[s.id].toLocaleString('en-US')}
            </li>
          ))}
        </ul>

        {sum > 0 && (
          <p className="mt-4 text-small text-fg-2">
            <span className="font-semibold text-fg">
              Biggest stage: {biggest.label} ({share}%).
            </span>{' '}
            {FIXES[biggest.id]}
          </p>
        )}
        <p className="sr-only" aria-live="polite">
          {sum > 0
            ? `Total ${sum} milliseconds. ${verdict.label}. Biggest stage ${biggest.label}.`
            : 'Enter at least one stage.'}
        </p>
      </div>
      <p className="mt-3 text-caption text-fg-3">
        A budget is an average turn. Callers remember the slow ones, so run the same sum with your
        P95 numbers. Markers: 700 ms from conversation research; 1,000 ms is our suggested target;
        1,400 ms is Twilio’s published upper limit for a cascaded agent.
      </p>
      <style>{`
        .vl-seg{transition:width 320ms cubic-bezier(0.2,0,0,1)}
        @media (prefers-reduced-motion: reduce){.vl-seg{transition:none}}
      `}</style>
    </div>
  )
}
