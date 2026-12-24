'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  band,
  bySlug,
  compute,
  defaults,
  type Driver,
  fmtCount,
  fmtDriver,
  gapWords,
  levers,
  lowerFirst,
  answerText,
  parseAmount,
  plausibleFixes,
  type Prompt,
  PROMPTS,
  ratio,
  type Values,
} from '@/data/guesstimate/engine'

const KEY = 'aia.guesstimate.v2'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const field =
  'mt-1.5 h-12 w-full min-w-0 rounded-2xl bg-bg px-4 text-body tabular-nums text-fg ring-1 placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal'
const linkCls =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'
const btn2 =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-strong disabled:opacity-50'
const btn1 =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-fg px-6 text-small font-semibold text-white transition-colors duration-fast hover:bg-fg/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-strong focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
const textBtn =
  'inline-flex min-h-11 items-center text-small font-medium text-fg-2 underline underline-offset-2 hover:text-fg'

type Saved = { slug: string; values: Record<string, Values>; revealed: string[] }

/** Known facts (population, days) start filled; guesses start empty, so you make them. */
function practiceStart(p: Prompt): Values {
  return Object.fromEntries(p.drivers.filter((d) => d.known).map((d) => [d.id, d.value]))
}

const toShown = (d: Driver, x: number | undefined, locale: 'in' | 'us') =>
  x === undefined || !Number.isFinite(x)
    ? ''
    : d.kind === 'pct'
      ? String(Math.round(x * 10000) / 100)
      : d.kind === 'count' && x >= 1e5
        ? fmtCount(x, locale)
        : String(x)

function fromShown(d: Driver, t: string): number {
  if (t.trim() === '') return NaN
  if (d.kind === 'count') return parseAmount(t)
  const n = Number(t.replace(/,/g, ''))
  return d.kind === 'pct' ? n / 100 : n
}

function DriverField({
  d,
  value,
  locale,
  onChange,
}: {
  d: Driver
  value: number | undefined
  locale: 'in' | 'us'
  onChange: (n: number) => void
}) {
  const [text, setText] = useState(toShown(d, value, locale))
  const [focus, setFocus] = useState(false)
  useEffect(() => {
    if (!focus) setText(toShown(d, value, locale))
  }, [d, value, focus, locale])
  const id = `g-${d.id}`
  const empty = text.trim() === ''
  const n = value as number
  const invalid = !empty && !Number.isFinite(n)
  const zeroBad = !empty && !invalid && n === 0 && d.min > 0
  const outside = !empty && !invalid && !zeroBad && (n < d.min || n > d.max)
  const warn = invalid || outside || zeroBad
  let hint = d.hint || (d.kind === 'count' ? 'You can type “145 crore” or “2 lakh”' : '')
  if (!empty && !warn && d.kind === 'count' && /^[\d.,\s]+$/.test(text))
    hint = `= ${fmtCount(n, locale)}${d.hint ? ` · ${d.hint}` : ''}`
  if (invalid) hint = 'Type a number, for example 20 crore or 1.5'
  else if (zeroBad) hint = 'Needs to be above 0'
  else if (outside)
    hint = `Outside what this tool accepts (${fmtDriver(d, d.min, locale)} to ${fmtDriver(d, d.max, locale)})`
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-small font-medium text-fg">
        {d.label}
        {d.unit && d.kind !== 'pct' && d.unit !== '×' && (
          <span className="font-normal text-fg-2"> ({d.unit})</span>
        )}
        {d.known && <span className="font-normal text-fg-3"> · a fact</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          inputMode={d.kind === 'count' ? 'text' : 'decimal'}
          autoComplete="off"
          className={`${field} ${d.kind === 'pct' || d.unit === '×' ? 'pr-8' : ''} ${
            warn ? 'ring-danger' : 'ring-border'
          }`}
          value={text}
          placeholder="Your guess"
          aria-invalid={warn || undefined}
          aria-describedby={`${id}-h`}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(e) => {
            const t = e.target.value
            setText(t)
            onChange(fromShown(d, t))
          }}
        />
        {(d.kind === 'pct' || d.unit === '×') && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 mt-[3px] -translate-y-1/2 text-small text-fg-3"
          >
            {d.kind === 'pct' ? '%' : '×'}
          </span>
        )}
      </div>
      <span
        id={`${id}-h`}
        className={`mt-1 block text-caption ${warn ? 'text-danger' : 'text-fg-3'}`}
      >
        {hint || ' '}
      </span>
    </div>
  )
}

function Timer() {
  const [left, setLeft] = useState(180)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!on) return
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [on])
  useEffect(() => {
    if (left === 0) setOn(false)
  }, [left])
  const mm = Math.floor(left / 60)
  const ss = String(left % 60).padStart(2, '0')
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="min-w-[3.5rem] text-small tabular-nums text-fg">
        {left === 0 ? 'Time' : `${mm}:${ss}`}
      </span>
      <button type="button" className={btn2} onClick={() => setOn((o) => !o)} disabled={left === 0}>
        {on ? 'Pause' : left === 180 ? 'Start 3-minute timer' : 'Resume'}
      </button>
      {left !== 180 && (
        <button
          type="button"
          className={textBtn}
          onClick={() => {
            setOn(false)
            setLeft(180)
          }}
        >
          Reset
        </button>
      )}
    </div>
  )
}

const shown = (p: Prompt, id: string, x: number) => {
  const d = p.drivers.find((q) => q.id === id)!
  return `${fmtDriver(d, x, p.locale)}${d.unit === '×' ? '×' : ''}`
}

function Equation({ p, v }: { p: Prompt; v: Values }) {
  const r = compute(p, v)
  if (!r.ok)
    return (
      <p className="text-small text-fg-2">
        Fill each box with your own number. The working appears here as you type.
      </p>
    )
  return (
    <ol className="space-y-2 text-small text-fg-2">
      {p.terms.map((t, i) => (
        <li key={t.label} className="leading-relaxed">
          <span className="font-medium text-fg">{t.label}:</span>{' '}
          {t.parts.map((q, j) => (
            <span key={q.id}>
              {j > 0 && <span className="text-fg-3">{q.op === 'mul' ? ' × ' : ' ÷ '}</span>}
              {j === 0 && q.op === 'div' && <span className="text-fg-3">1 ÷ </span>}
              <span className="tabular-nums">{shown(p, q.id, v[q.id])}</span>
            </span>
          ))}{' '}
          ={' '}
          <span className="font-semibold tabular-nums text-fg">
            {fmtCount(r.terms[i].value, p.locale)}
          </span>
        </li>
      ))}
      {(p.divisors.length > 0 || p.terms.length > 1) && (
        <li className="leading-relaxed">
          <span className="font-medium text-fg">Then:</span>{' '}
          <span className="tabular-nums">{fmtCount(r.sum, p.locale)}</span>
          {p.divisors.map((id) => (
            <span key={id}>
              <span className="text-fg-3"> ÷ </span>
              <span className="tabular-nums">{shown(p, id, v[id])}</span>
            </span>
          ))}{' '}
          ={' '}
          <span className="font-semibold tabular-nums text-fg">
            {fmtCount(r.estimate, p.locale)}
          </span>
        </li>
      )}
    </ol>
  )
}

function Reveal({ p, v }: { p: Prompt; v: Values }) {
  const r = compute(p, v)
  const q = ratio(p, v)
  const b = band(q)
  const ls = levers(p, v)
  const fixes = plausibleFixes(p, v)
  const top = Math.max(r.estimate, p.answer.value)
  const tone =
    b.key === 'close' || b.key === 'good'
      ? 'bg-success-soft text-success-strong'
      : b.key === 'order'
        ? 'bg-warn-soft text-warn'
        : 'bg-danger-soft text-danger'
  const fmtRange = (id: string, rg: [number, number]) =>
    rg[0] === rg[1] ? shown(p, id, rg[0]) : `${shown(p, id, rg[0])} to ${shown(p, id, rg[1])}`
  return (
    <div className="mt-6 space-y-6 border-t border-border pt-6">
      <div>
        <div className={`${kicker} text-fg-3`}>
          Published number · {p.answer.asOf} ·{' '}
          {p.answer.primary ? 'primary source' : 'news report quoting the publisher'}
        </div>
        <p className="mt-2 text-h3 font-bold tabular-nums tracking-[-0.01em] text-fg">
          {answerText(p)} {p.unit}
        </p>
        <p className="mt-1 text-small text-fg-2">
          {p.answer.what}
          {p.answer.derived ? ` (${p.answer.derived})` : ''}.{' '}
          <a href={p.answer.src.url} target="_blank" rel="noopener" className={linkCls}>
            {p.answer.src.label}
          </a>
          {p.answer.also && (
            <>
              {' '}
              · {p.answer.also.text} (
              <a href={p.answer.also.src.url} target="_blank" rel="noopener" className={linkCls}>
                source
              </a>
              )
            </>
          )}
        </p>
      </div>

      <div className="space-y-2.5">
        {[
          ['Your estimate', r.estimate, true],
          ['Published', p.answer.value, false],
        ].map(([t, val, mine]) => (
          <div key={String(t)}>
            <div className="flex items-baseline justify-between gap-3 text-small">
              <span className="text-fg-2">{t}</span>
              <span className="font-semibold tabular-nums text-fg">
                {mine ? fmtCount(Number(val), p.locale) : answerText(p)}
              </span>
            </div>
            <div className="mt-1 h-3 overflow-hidden rounded-full bg-muted">
              <span
                className={`block h-full rounded-full transition-[width] duration-slow ${
                  mine ? 'bg-signal' : 'bg-fg-3/60'
                }`}
                style={{ width: `${Math.max((Number(val) / top) * 100, 1)}%` }}
              />
            </div>
          </div>
        ))}
        <p className="flex flex-wrap items-center gap-2 pt-1 text-small">
          <span
            className={`inline-flex h-6 items-center rounded-full px-2.5 text-caption font-semibold ${tone}`}
          >
            {b.label}
          </span>
          <span className="text-fg">
            You were {gapWords(q)}. {b.note}
          </span>
        </p>
      </div>

      <div>
        <h4 className="text-h4 font-bold text-fg">What each assumption would need to be</h4>
        <p className="mt-1 max-w-prose text-small text-fg-2">
          One at a time, everything else as you set it. Inside one chain of × and ÷, every
          assumption needs the same size of change, so the useful question is which one could
          believably take that value.{' '}
          {fixes.length > 0 ? (
            <>
              Inside our plausible ranges:{' '}
              <strong className="font-semibold text-fg">
                {fixes.map((f) => lowerFirst(f.label)).join(', ')}
              </strong>
              . Question those first.
            </>
          ) : (
            <>
              <strong className="font-semibold text-fg">
                No single assumption gets there inside our ranges
              </strong>
              , so check the structure: a missing segment, or a unit slip (a day vs a month).
            </>
          )}
        </p>
        <div
          className="mt-3 overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
          role="region"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          aria-label="Assumption needed to match the published number"
        >
          <table className="w-full min-w-[520px] text-small tabular-nums">
            <thead className="bg-muted text-left text-fg-2">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Assumption
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  You said
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Needed to match
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Our range
                </th>
              </tr>
            </thead>
            <tbody>
              {ls.map((l) => {
                const d = p.drivers.find((x) => x.id === l.id)!
                const hi = l.plausible && !d.known
                return (
                  <tr key={l.id} className={`border-t border-border ${hi ? 'bg-signal-tint' : ''}`}>
                    <th scope="row" className="px-4 py-2.5 text-left font-medium text-fg">
                      {l.label}
                      {d.known && <span className="font-normal text-fg-3"> · a fact</span>}
                    </th>
                    <td className="px-4 py-2.5 text-fg-2">{shown(p, l.id, l.now)}</td>
                    <td className={`px-4 py-2.5 ${hi ? 'font-semibold text-fg' : 'text-fg-2'}`}>
                      {l.needed === null ? 'Cannot get there alone' : shown(p, l.id, l.needed)}
                      {hi && <span className="block text-caption font-normal">Plausible</span>}
                    </td>
                    <td className="px-4 py-2.5 text-fg-3">
                      {l.range ? fmtRange(l.id, l.range) : '—'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-caption text-fg-3">
          “Our range” is our judgement of a defensible value, not a published figure.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-signal-tint p-4 ring-1 ring-inset ring-signal/15">
          <div className={`${kicker} text-signal-ink`}>What this one teaches</div>
          <p className="mt-2 text-small text-fg">{p.lesson}</p>
        </div>
        <div className="rounded-3xl bg-surface p-4 ring-1 ring-border">
          <div className={`${kicker} text-fg-3`}>Say a second angle</div>
          <p className="mt-2 text-small text-fg-2">{p.check}</p>
        </div>
      </div>
    </div>
  )
}

export default function GuesstimatePractice() {
  const [slug, setSlug] = useState(PROMPTS[0].slug)
  const [values, setValues] = useState<Record<string, Values>>({})
  const [revealed, setRevealed] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)
  const [announce, setAnnounce] = useState('')

  useEffect(() => {
    let s: Partial<Saved> = {}
    try {
      s = JSON.parse(localStorage.getItem(KEY) || '{}')
    } catch {
      s = {}
    }
    const fromUrl = new URLSearchParams(window.location.search).get('q')
    const start = (fromUrl && bySlug(fromUrl)?.slug) || (s.slug && bySlug(s.slug)?.slug)
    if (start) setSlug(start)
    if (s.values && typeof s.values === 'object') setValues(s.values)
    if (Array.isArray(s.revealed)) setRevealed(s.revealed.filter((x) => bySlug(x)))
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      // NaN does not survive JSON, so empty boxes are simply left out.
      localStorage.setItem(KEY, JSON.stringify({ slug, values, revealed }))
    } catch {
      /* private mode: keep working without saving */
    }
  }, [slug, values, revealed, loaded])

  const p = bySlug(slug)!
  const v = useMemo(
    () => ({ ...practiceStart(p), ...(values[slug] || {}) }) as Values,
    [p, slug, values]
  )
  const full = useMemo(() => {
    const out: Values = {}
    for (const d of p.drivers) out[d.id] = typeof v[d.id] === 'number' ? v[d.id] : NaN
    return out
  }, [p, v])
  const r = compute(p, full)
  const isRevealed = revealed.includes(slug)
  const idx = PROMPTS.findIndex((x) => x.slug === slug)
  const next = PROMPTS[(idx + 1) % PROMPTS.length]
  const set = (id: string, n: number) =>
    setValues((all) => ({ ...all, [slug]: { ...(all[slug] || {}), [id]: n } }))
  const dflt = defaults(p)
  const isExample = p.drivers.every((d) => full[d.id] === dflt[d.id])

  const check = () => {
    setRevealed((x) => (x.includes(slug) ? x : [...x, slug]))
    setAnnounce(`Published: ${answerText(p)} ${p.unit}. You were ${gapWords(ratio(p, full))}.`)
  }

  const inTerm = (id: string) => p.terms.findIndex((t) => t.parts.some((q) => q.id === id))
  const groups = [
    ...p.terms.map((t, i) => ({
      title: p.terms.length > 1 ? t.label : 'Your assumptions',
      ds: p.drivers.filter((d) => inTerm(d.id) === i),
    })),
    ...(p.divisors.length
      ? [{ title: 'Then divide by', ds: p.drivers.filter((d) => p.divisors.includes(d.id)) }]
      : []),
  ]

  return (
    <div className="rounded-3xl bg-surface p-4 shadow-lift ring-1 ring-border md:p-6">
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      <div className={`${kicker} text-fg-3`}>
        Question {idx + 1} of {PROMPTS.length} · checked {revealed.length} · saved on this device
      </div>
      <div
        className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-2"
        role="group"
        aria-label="Choose a guesstimate"
      >
        {PROMPTS.map((x) => {
          const on = x.slug === slug
          const done = revealed.includes(x.slug)
          return (
            <button
              key={x.slug}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setSlug(x.slug)
                setAnnounce('')
              }}
              className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-small transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-strong ${
                on ? 'bg-fg text-bg' : 'bg-muted text-fg-2 hover:bg-border hover:text-fg'
              }`}
            >
              {done && (
                <span aria-hidden="true" className={on ? 'text-bg' : 'text-success-strong'}>
                  ✓
                </span>
              )}
              {x.short}
              {done && <span className="sr-only"> (checked)</span>}
            </button>
          )
        })}
      </div>

      <div className="mt-5">
        <div className={`${kicker} text-signal`}>
          {p.reported ? (
            <>
              Asked at {p.reported.who} · {p.reported.date} ·{' '}
              <a
                href={p.reported.src.url}
                target="_blank"
                rel="noopener"
                className="underline underline-offset-2"
              >
                {p.reported.src.label}
              </a>
            </>
          ) : (
            'Classic practice question'
          )}
        </div>
        <h3 className="mt-2 text-h3 font-bold tracking-[-0.01em] text-fg">{p.q}</h3>
        {p.reported && p.reported.text !== p.q && (
          <p className="mt-1 text-small text-fg-2">
            Reported as: “{p.reported.text}” Practise the national version here; it has a published
            answer to check against.
          </p>
        )}
        <p className="mt-3 max-w-prose text-small text-fg-2">
          <span className="font-semibold text-fg">Clarify first: </span>
          {p.clarify}
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {groups.map((g) => (
            <fieldset key={g.title} className="min-w-0">
              <legend className={`${kicker} text-fg-3`}>{g.title}</legend>
              <div className="mt-3 grid gap-x-4 gap-y-4 sm:grid-cols-2">
                {g.ds.map((d) => (
                  <DriverField
                    key={`${slug}-${d.id}`}
                    d={d}
                    value={v[d.id]}
                    locale={p.locale}
                    onChange={(n) => set(d.id, n)}
                  />
                ))}
              </div>
            </fieldset>
          ))}
          <div className="sticky bottom-0 z-10 -mx-4 flex items-center justify-between gap-3 border-t border-border bg-surface/95 px-4 py-3 lg:hidden">
            <span className="text-small text-fg-2">
              {isExample ? 'Worked example' : 'Your estimate'}:{' '}
              <span className="font-semibold tabular-nums text-fg">
                {r.ok ? `${fmtCount(r.estimate, p.locale)} ${p.unit}` : 'fill every box'}
              </span>
            </span>
            <a href="#g-working" className="shrink-0 text-small font-medium text-signal-strong">
              Working ↓
            </a>
          </div>
          <p className="text-caption text-fg-3">
            Facts start filled; the guesses are yours. Stuck? Load our worked example. Our numbers
            were written knowing the answer, so they show the method, not how close a first try
            usually lands. Nothing you type leaves this device.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div
            id="g-working"
            className="scroll-mt-32 rounded-2xl bg-bg p-4 ring-1 ring-border md:p-5 lg:sticky lg:top-24"
          >
            <div className={`${kicker} text-fg-3`}>Your working</div>
            <div className="mt-3">
              <Equation p={p} v={full} />
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <div className="text-small text-fg-2">
                {isExample ? 'Our worked example' : 'Your estimate'}
              </div>
              <div className="mt-1 text-h2 font-bold tabular-nums tracking-[-0.02em] text-fg">
                {r.ok ? fmtCount(r.estimate, p.locale) : '—'}{' '}
                <span className="text-body font-normal text-fg-2">{p.unit}</span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              {!isRevealed ? (
                <button type="button" className={btn1} disabled={!r.ok} onClick={check}>
                  Check against the real number
                </button>
              ) : (
                <button
                  type="button"
                  className={btn2}
                  onClick={() => {
                    setSlug(next.slug)
                    setAnnounce('')
                  }}
                >
                  Next: {next.short} →
                </button>
              )}
              {!isExample && (
                <button
                  type="button"
                  className={textBtn}
                  onClick={() => setValues((all) => ({ ...all, [slug]: defaults(p) }))}
                >
                  Load our worked example
                </button>
              )}
              {(values[slug] || isRevealed) && (
                <button
                  type="button"
                  className={textBtn}
                  onClick={() => {
                    setValues((all) => {
                      const n = { ...all }
                      delete n[slug]
                      return n
                    })
                    setRevealed((x) => x.filter((s) => s !== slug))
                    setAnnounce('')
                  }}
                >
                  Start this one again
                </button>
              )}
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <Timer key={slug} />
              <p className="mt-2 text-caption text-fg-3">
                Our practice target: say each step out loud as you type it, inside 3 minutes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {isRevealed && r.ok && <Reveal p={p} v={full} />}
    </div>
  )
}
