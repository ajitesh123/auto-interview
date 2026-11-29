'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CHECKED,
  FX_DEFAULT,
  LANGS,
  PLATFORMS,
  coverage,
  inrRange,
  langName,
  type LangId,
} from '@/data/hindiVoiceAi'

/** String state while typing, clamped number on blur. */
function NumField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  hint,
  decimals = false,
  precision,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  min: number
  max: number
  step?: number
  hint?: string
  decimals?: boolean
  precision?: number
}) {
  const [text, setText] = useState(String(value))
  const [focus, setFocus] = useState(false)
  useEffect(() => {
    if (!focus) setText(String(value))
  }, [value, focus])
  const norm = (n: number) => {
    const c = Math.max(min, Math.min(max, n))
    const p = precision ?? (decimals ? 1 : 0)
    return Math.round(c * 10 ** p) / 10 ** p
  }
  return (
    <label className="block min-w-0">
      <span className="text-small font-medium text-fg">{label}</span>
      <input
        type="number"
        inputMode={decimals || (precision ?? 0) > 0 ? 'decimal' : 'numeric'}
        min={min}
        max={max}
        step={step}
        value={text}
        onFocus={() => setFocus(true)}
        onChange={(e) => {
          setText(e.target.value)
          const n = parseFloat(e.target.value)
          if (Number.isFinite(n) && n >= min && n <= max) onChange(norm(n))
        }}
        onBlur={() => {
          setFocus(false)
          const n = parseFloat(text)
          const v = Number.isFinite(n) ? norm(n) : value
          setText(String(v))
          if (v !== value) onChange(v)
        }}
        className="mt-1 h-11 w-full rounded-lg border border-border-input bg-surface px-3 text-body tabular-nums text-fg"
      />
      {hint && <span className="mt-1 block text-caption text-fg-3">{hint}</span>}
    </label>
  )
}

const STORE = 'aia-hindi-voice-picker-v1'

const pill =
  'inline-flex min-h-10 items-center rounded-full px-4 py-2 text-small font-medium ring-1 ring-inset transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal'
const on = 'bg-signal text-white ring-signal'
const off = 'bg-surface text-fg ring-border-strong hover:bg-muted'

interface State {
  langs: LangId[]
  minutes: number
  fx: number
  onlyPriced: boolean
  india: boolean
}

const DEFAULT: State = {
  langs: ['hi'],
  minutes: 10000,
  fx: FX_DEFAULT,
  onlyPriced: false,
  india: false,
}
const IDS = LANGS.map((l) => l.id) as LangId[]

/** Which Hindi / Indian-language voice AI fits: language coverage, monthly cost, hosting. No AI; inputs stay on this device. */
export default function HindiVoicePicker() {
  const [s, setS] = useState<State>(DEFAULT)
  const hydrated = useRef(false)

  useEffect(() => {
    try {
      const v = JSON.parse(window.localStorage.getItem(STORE) || 'null')
      if (v && Array.isArray(v.langs)) {
        setS({
          langs: Array.from(new Set(v.langs as string[])).filter((l): l is LangId =>
            IDS.includes(l as LangId)
          ),
          minutes: Number.isFinite(v.minutes)
            ? Math.round(Math.min(Math.max(v.minutes, 100), 1000000))
            : DEFAULT.minutes,
          fx: Number.isFinite(v.fx)
            ? Math.round(Math.min(Math.max(v.fx, 50), 150) * 100) / 100
            : DEFAULT.fx,
          onlyPriced: !!v.onlyPriced,
          india: !!v.india,
        })
      }
    } catch {
      /* storage blocked: keep defaults */
    }
  }, [])

  useEffect(() => {
    // Skip the first run (defaults), so a stored state is never overwritten before it loads.
    if (!hydrated.current) {
      hydrated.current = true
      return
    }
    try {
      window.localStorage.setItem(STORE, JSON.stringify(s))
    } catch {
      /* ignore */
    }
  }, [s])

  const toggle = (id: LangId) =>
    setS((x) => ({
      ...x,
      langs: x.langs.includes(id) ? x.langs.filter((l) => l !== id) : [...x.langs, id],
    }))

  const rows = useMemo(() => {
    const want = s.langs
    return PLATFORMS.filter((p) => !p.ours)
      .filter((p) => !s.onlyPriced || (p.published && p.covers === 'all'))
      .filter((p) => !s.india || p.hosting.status === 'yes')
      .map((p) => {
        const cov = coverage(p, want)
        const c = p.published ? (p.cost?.(s.minutes, s.fx) ?? null) : null
        return { p, cov, c }
      })
      .sort(
        (a, b) =>
          a.cov.missing.length - b.cov.missing.length ||
          (a.p.covers === 'all' ? 0 : 1) - (b.p.covers === 'all' ? 0 : 1) ||
          (a.c ? a.c.low : Infinity) - (b.c ? b.c.low : Infinity) ||
          b.p.langs.length - a.p.langs.length
      )
  }, [s])

  const full = rows.filter((r) => r.cov.missing.length === 0)
  const cheapest = full.find((r) => r.c && r.p.covers === 'all')
  const summary =
    s.langs.length === 0
      ? 'Pick at least one language.'
      : `${full.length} of ${rows.length} platforms name all ${s.langs.length} language${s.langs.length > 1 ? 's' : ''} you picked` +
        (cheapest
          ? `; the lowest published all-in price is ${cheapest.p.name} at ${inrRange(cheapest.c!.low, cheapest.c!.high)} a month.`
          : '.')

  return (
    <div className="not-prose my-8 rounded-2xl border border-border bg-surface p-5 md:p-7">
      <div className="font-mono text-kicker uppercase tracking-[0.08em] text-signal-strong">
        Free tool · no AI · nothing leaves your browser
      </div>
      <h3 className="mt-2 text-h3 font-semibold text-fg">
        Which voice AI covers my languages, and what will it cost?
      </h3>

      <fieldset className="mt-5 min-w-0">
        <legend className="text-small font-medium text-fg">
          Languages your callers speak (plus English)
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {LANGS.map((l) => {
            const pressed = s.langs.includes(l.id)
            return (
              <button
                key={l.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => toggle(l.id)}
                className={`${pill} ${pressed ? on : off}`}
              >
                {l.name}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <NumField
          label="Connected minutes a month"
          value={s.minutes}
          onChange={(n) => setS((x) => ({ ...x, minutes: n }))}
          min={100}
          max={1000000}
          step={100}
          hint="Talk time, not dialled time"
        />
        <NumField
          label="₹ per US dollar"
          value={s.fx}
          onChange={(n) => setS((x) => ({ ...x, fx: n }))}
          min={50}
          max={150}
          step={0.01}
          precision={2}
          hint={`Default: RBI reference rate, 19 Nov 2026`}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={s.onlyPriced}
          onClick={() => setS((x) => ({ ...x, onlyPriced: !x.onlyPriced }))}
          className={`${pill} ${s.onlyPriced ? on : off}`}
        >
          Only all-in published prices
        </button>
        <button
          type="button"
          aria-pressed={s.india}
          onClick={() => setS((x) => ({ ...x, india: !x.india }))}
          className={`${pill} ${s.india ? on : off}`}
        >
          Data must stay in India
        </button>
      </div>

      <p aria-live="polite" className="mt-5 rounded-xl bg-muted p-4 text-body font-medium text-fg">
        {summary}
      </p>

      <ol className="mt-4 space-y-2">
        {rows.map(({ p, cov, c }) => (
          <li key={p.id} className="rounded-xl border border-border p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-body font-semibold text-fg">{p.name}</span>
              <span className="text-small tabular-nums text-fg">
                {c
                  ? `${p.covers === 'fee' ? 'Fee only: ' : p.covers === 'speech' ? 'Plus LLM: ' : ''}${inrRange(c.low, c.high)} / month`
                  : p.published
                    ? 'Enterprise / quote at this volume'
                    : 'Quote only'}
              </span>
            </div>
            <div className="mt-1 text-small text-fg-2">
              {s.langs.length === 0
                ? `${p.langs.length} Indian languages named`
                : cov.missing.length === 0
                  ? `Names all ${s.langs.length} picked`
                  : `Missing: ${cov.missing.map(langName).join(', ')}`}
              {p.unnamedExtra ? ` · ${p.unnamedExtra}` : ''}
            </div>
            <div className="mt-1 text-caption text-fg-3">
              {c?.note ? `${c.note}. ` : ''}
              {p.covers === 'fee' ? 'Platform fee only; speech and LLM extra. ' : ''}
              {p.covers === 'speech' ? 'LLM billed by usage on top. ' : ''}
              {p.phoneIncluded ? 'Phone line included. ' : 'Phone line extra. '}
              Data in India: {p.hosting.status}.
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-caption text-fg-3">
        Prices read {CHECKED} from each vendor&apos;s page, excluding GST. &quot;Named&quot; means
        the vendor lists the language; it does not measure quality. Run the 20-call test below
        before you sign.
      </p>
    </div>
  )
}
