'use client'

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import {
  CEILING,
  CODE_START,
  compute,
  fmtDate,
  fmtService,
  gratuityFor,
  type Inputs,
  inr,
  isValidISO,
  type Kind,
  MAX_YEARS,
  QUICK,
  type Result,
  SAMPLE,
  serviceLength,
  validate,
  type Week,
  withService,
} from '@/data/gratuity/engine'

const KEY = 'aia.gratuity.v1'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const field =
  'mt-1.5 min-w-0 w-full rounded-2xl bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal'
const label = 'block text-small font-medium text-fg'
const hint = 'mt-1 block text-caption text-fg-3'
const linkCls =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'
const btn2 =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-signal'

const show = (n: number) => (n ? n.toLocaleString('en-IN') : '')

/** Rupee field that keeps what you type while focused and clamps on blur. Paise are dropped. */
function Money({
  id,
  value,
  onChange,
  max = 10_000_000,
  rupee = true,
  placeholder = '0',
}: {
  id: string
  value: number
  onChange: (n: number) => void
  max?: number
  rupee?: boolean
  placeholder?: string
}) {
  const [text, setText] = useState(show(value))
  const [focus, setFocus] = useState(false)
  useEffect(() => {
    if (!focus) setText(show(value))
  }, [value, focus])
  return (
    <div className="relative">
      {rupee && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 mt-[3px] -translate-y-1/2 text-small text-fg-3"
        >
          ₹
        </span>
      )}
      <input
        id={id}
        inputMode="numeric"
        className={`${field} ${rupee ? 'pl-7' : ''} tabular-nums`}
        value={text}
        placeholder={placeholder}
        autoComplete="off"
        onFocus={() => setFocus(true)}
        onChange={(e) => {
          const t = e.target.value.replace(/[^\d.,]/g, '')
          const whole = t.split('.')[0].replace(/,/g, '')
          setText(t)
          onChange(whole === '' ? 0 : Math.min(max, Number(whole)))
        }}
        onBlur={() => setFocus(false)}
      />
    </div>
  )
}

function Seg<T extends string>({
  name,
  labelledBy,
  value,
  options,
  onChange,
}: {
  name: string
  labelledBy: string
  value: T
  options: [T, string][]
  onChange: (v: T) => void
}) {
  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className="mt-1.5 flex flex-wrap gap-1.5">
      {options.map(([v, l]) => (
        <label
          key={v}
          className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-small ring-1 ring-inset transition-colors duration-fast has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal has-[:focus-visible]:ring-offset-2 ${
            value === v
              ? 'bg-fg font-semibold text-white ring-fg'
              : 'bg-bg text-fg-2 ring-border hover:bg-sun-soft hover:text-fg'
          }`}
        >
          <input
            type="radio"
            name={name}
            value={v}
            checked={value === v}
            onChange={() => onChange(v)}
            className="sr-only"
          />
          {l}
        </label>
      ))}
    </div>
  )
}

function Copy({ text, children }: { text: string; children: ReactNode }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className={btn2}
      onClick={() => {
        navigator.clipboard?.writeText(text).then(
          () => {
            setDone(true)
            setTimeout(() => setDone(false), 1800)
          },
          () => setDone(false)
        )
      }}
    >
      {done ? 'Copied' : children}
    </button>
  )
}

const STATUS: Record<Result['status'], string> = {
  eligible: 'You qualify',
  disputed: 'Arguable: 4 years + deemed days',
  'not-yet': 'Not yet due',
  'not-covered': 'No statutory gratuity',
}

/** Which dates the person typed. The others are worked back from years and months. */
type Known = { joined: boolean; lwd: boolean }

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`
const span = (r: Result) =>
  `${plural(r.service.years, 'year')} ${plural(r.service.months, 'month')}`

/** "1 year 4 months" still to go to reach the legal minimum. */
function toGo(r: Result): string {
  const left = Math.max(0, (r.minYears - r.service.years) * 12 - r.service.months)
  const y = Math.floor(left / 12)
  const m = left % 12
  return [y ? plural(y, 'year') : '', m ? plural(m, 'month') : ''].filter(Boolean).join(' ')
}

/** Anything beyond the two quick inputs that is changing the answer. */
function extrasOf(i: Inputs): string[] {
  const other = i.special + i.excluded + i.employerPf
  return [
    other > 0 ? `${inr(other)} of other monthly pay` : '',
    i.kind === 'fixed' ? 'fixed-term contract' : '',
    i.kind === 'death' ? 'death or disablement' : '',
    !i.covered ? 'employer not covered' : '',
    i.priorExempt > 0 ? 'earlier tax-free gratuity' : '',
    i.absent > 0 ? 'unpaid absence' : '',
  ].filter(Boolean)
}

export function requestEmail(i: Inputs, r: Result, known: Known): string {
  return [
    'Subject: Gratuity claim (Form IV) – request for payment',
    '',
    'Dear HR team,',
    '',
    `My last working day is ${known.lwd ? fmtDate(i.lwd) : '[last working day]'}. I joined on ${known.joined ? fmtDate(i.joined) : '[joining date]'}, so my continuous service is ${known.joined && known.lwd ? fmtService(r.service) : span(r)}, which counts as ${r.yearsCounted} year${r.yearsCounted === 1 ? '' : 's'} for gratuity under section 53 of the Code on Social Security, 2020.`,
    '',
    `Under the Code's definition of wages (section 2(88)), my wages for gratuity are ${inr(r.wage)} a month, so I estimate my gratuity at ${inr(r.wage)} ÷ 26 × 15 × ${r.yearsCounted} = ${inr(r.amount)}.`,
    '',
    'Please treat this email as my application under Rule 33 of the Social Security (Central) Rules, 2026 (Form IV attached), confirm the amount and the payment date, and share the working if your figure differs.',
    '',
    'Thank you,',
    '[Your name]',
    '[Employee ID]',
  ].join('\n')
}

/** `children` is the short written answer, shown between the quick card and the exact part. */
export default function GratuityCalculator({ children }: { children?: ReactNode }) {
  const [i, setI] = useState<Inputs>(QUICK)
  const [known, setKnown] = useState<Known>({ joined: false, lwd: false })
  const [open, setOpen] = useState(false)
  const [touched, setTouched] = useState(false)
  const exactRef = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (!raw) return
      const v = JSON.parse(raw) as Record<string, unknown>
      const num = (x: unknown, d: number) =>
        typeof x === 'number' && Number.isFinite(x) && x >= 0 ? Math.min(x, 10_000_000) : d
      if (typeof v.joined !== 'string' || !isValidISO(v.joined)) return
      // Saves from before Jan 2027 have no date flags, and were written even when nobody typed
      // anything: an untouched old example is not this person's data, so start fresh.
      const old = typeof v.joinedSet !== 'boolean'
      if (old && (Object.keys(SAMPLE) as (keyof Inputs)[]).every((k) => v[k] === SAMPLE[k])) return
      const next: Inputs = {
        joined: v.joined,
        lwd: typeof v.lwd === 'string' && isValidISO(v.lwd) ? v.lwd : QUICK.lwd,
        kind: (['regular', 'fixed', 'death'] as const).find((k) => k === v.kind) ?? 'regular',
        covered: v.covered !== false,
        basic: num(v.basic, QUICK.basic),
        da: num(v.da, 0),
        special: num(v.special, 0),
        specialAsWages: v.specialAsWages !== false,
        excluded: num(v.excluded, 0),
        employerPf: num(v.employerPf, 0),
        week: v.week === 'six' ? 'six' : 'five',
        absent: num(v.absent, 0),
        priorExempt: num(v.priorExempt, 0),
      }
      setI(next)
      setKnown(old ? { joined: true, lwd: true } : { joined: !!v.joinedSet, lwd: !!v.lwdSet })
      if (extrasOf(next).length > 0) setOpen(true)
    } catch {
      /* private window or bad data: keep the example */
    }
  }, [])

  useEffect(() => {
    if (!touched) return
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ ...i, joinedSet: known.joined, lwdSet: known.lwd })
      )
    } catch {
      /* ignore */
    }
  }, [i, known, touched])

  const err = validate(i)
  const r = useMemo(() => (err ? undefined : compute(i)), [i, err])
  const edit = (next: Inputs) => {
    setTouched(true)
    setI(next)
  }
  const set = <K extends keyof Inputs>(k: K, v: Inputs[K]) => {
    edit({ ...i, [k]: v })
    if (k === 'joined' || k === 'lwd') setKnown((p) => ({ ...p, [k]: true }))
  }
  const setYears = (years: number, months: number) => {
    const next = withService(i, years, months)
    edit(next)
    setKnown({ joined: false, lwd: known.lwd && next.lwd === i.lwd })
  }
  const svc =
    isValidISO(i.joined) && isValidISO(i.lwd) && i.joined <= i.lwd
      ? serviceLength(i.joined, i.lwd)
      : { years: 0, months: 0, days: 0 }
  const datesKnown = known.joined && known.lwd
  const extras = extrasOf(i)
  const openExact = () => {
    setOpen(true)
    requestAnimationFrame(() => exactRef.current?.scrollIntoView({ block: 'start' }))
  }
  const pays = r && (r.status === 'eligible' || r.status === 'disputed')
  const top = r ? Math.max(r.amount, r.oldAmount, 1) : 1
  const live = err
    ? err
    : r
      ? pays
        ? `Gratuity ${inr(r.amount)} for ${r.yearsCounted} years.`
        : `${STATUS[r.status]}.`
      : ''
  const [announce, setAnnounce] = useState('')
  useEffect(() => {
    const t = setTimeout(() => setAnnounce(live), 600)
    return () => clearTimeout(t)
  }, [live])

  return (
    <div className="space-y-6">
      {/* ---------- quick answer: two inputs, one number ---------- */}
      <div className="grid gap-4 rounded-3xl bg-surface p-4 shadow-lift ring-1 ring-border sm:p-8 lg:grid-cols-2 lg:gap-8">
        <form
          className="min-w-0 space-y-3"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Pay and service"
        >
          <div>
            <label htmlFor="g-wage" className={label}>
              Last monthly basic + DA
            </label>
            <Money
              id="g-wage"
              value={i.basic + i.da}
              placeholder="50,000"
              onChange={(n) => edit({ ...i, basic: n, da: 0 })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="min-w-0">
              <label htmlFor="g-years" className={label}>
                Years worked
              </label>
              <Money
                id="g-years"
                rupee={false}
                value={svc.years}
                max={MAX_YEARS}
                onChange={(n) => setYears(n, svc.months)}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="g-months" className={label}>
                Extra months
              </label>
              <select
                id="g-months"
                className={field}
                value={svc.months}
                onChange={(e) => setYears(svc.years, Number(e.target.value))}
              >
                {Array.from({ length: 12 }, (_, m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </form>

        <div
          className="min-w-0 rounded-3xl bg-sun-soft p-4 sm:p-5"
          role="region"
          aria-label="Your gratuity"
        >
          <p className="sr-only" aria-live="polite">
            {announce}
          </p>
          {err || !r || (svc.years === 0 && svc.months === 0 && !datesKnown) ? (
            <p className="text-body text-fg">
              {!(i.basic + i.da > 0)
                ? 'Enter your monthly basic + DA to see your gratuity.'
                : err || 'Enter the years you worked to see your gratuity.'}
            </p>
          ) : (
            <>
              <div className={`${kicker} text-sun-ink`}>
                {pays ? 'Your gratuity' : STATUS[r.status]}
              </div>
              {pays ? (
                <>
                  <div className="mt-1 break-words text-[2.25rem] font-bold tabular-nums leading-tight text-fg">
                    {inr(r.amount)}
                  </div>
                  <p className="mt-1 text-small text-fg-2">
                    {inr(r.wage)} ÷ 26 × 15 × {plural(r.yearsCounted, 'year')}
                    {r.capped ? ', capped at ₹20 lakh' : ''}
                    {r.status === 'eligible' && r.roundsUp
                      ? '. The last part-year is over 6 months, so it counts as a year'
                      : ''}
                    .
                  </p>
                  {r.status === 'eligible' && i.kind !== 'death' && r.amount > 0 && (
                    <p className="mt-1 text-small text-fg-2">
                      {r.taxable === 0
                        ? 'All of it is within the tax-free limit.'
                        : `Tax-free: ${inr(r.exempt)}. The other ${inr(r.taxable)} may be taxed.`}
                    </p>
                  )}
                  {r.status === 'disputed' && (
                    <p className="mt-1 text-small text-fg">
                      Under 5 years, so this is arguable, not certain. Some High Courts count 4
                      years plus enough days worked as 5; one does not.{' '}
                      <a href="#four-years" className={linkCls}>
                        See the rulings
                      </a>
                    </p>
                  )}
                </>
              ) : r.status === 'not-yet' ? (
                <>
                  <p className="mt-1 text-h3 font-bold text-fg">
                    The law asks for {plural(r.minYears, 'year')}: {toGo(r) || 'a few days'} to go
                  </p>
                  <p className="mt-1 text-small text-fg-2">
                    At {plural(r.minYears, 'year')} on this pay you would get{' '}
                    <strong className="font-semibold text-fg">
                      {inr(gratuityFor(r.wage, r.minYears))}
                    </strong>
                    .
                    {i.kind === 'regular' && r.regime === 'code' && svc.years >= 1
                      ? ` On a fixed-term contract you qualify after 1 year: ${inr(gratuityFor(r.wage, r.yearsCounted))} now.`
                      : ''}
                  </p>
                </>
              ) : (
                <p className="mt-1 text-small text-fg">
                  The law does not ask this employer to pay. If your appointment letter promises
                  gratuity, the same formula gives {inr(r.amount)}.
                </p>
              )}
              {r.status === 'eligible' && svc.months === 6 && svc.days === 0 && (
                <p className="mt-1 text-small text-fg-2">
                  Exactly 6 months does not count. One day more adds a full year.
                </p>
              )}
            </>
          )}
        </div>

        <div className="text-small text-fg-2 lg:col-span-2">
          {extras.length > 0 ? (
            <p>
              Also counting your exact details: {extras.join(', ')}.{' '}
              <button
                type="button"
                className={`min-h-11 ${linkCls}`}
                onClick={() =>
                  edit({ ...QUICK, joined: i.joined, lwd: i.lwd, basic: i.basic + i.da })
                }
              >
                Use only basic + DA
              </button>
            </p>
          ) : (
            <p>
              Is basic + DA less than half of your total monthly pay? Then your gratuity is higher
              since 21 Nov 2025.{' '}
              <button type="button" className={`min-h-11 ${linkCls}`} onClick={openExact}>
                Make it exact
              </button>
            </p>
          )}
        </div>
      </div>

      {children}

      {/* ---------- optional: exact dates, full payslip, tax, claim email ---------- */}
      <details
        ref={exactRef}
        id="exact"
        open={open}
        onToggle={(e) => {
          if (e.target === e.currentTarget) setOpen(e.currentTarget.open)
        }}
        className="group/exact scroll-mt-20"
      >
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-3xl bg-surface px-5 py-4 ring-1 ring-border hover:shadow-lift sm:px-8 [&::-webkit-details-marker]:hidden">
          <span>
            <span className="block text-h4 font-bold text-fg">Make it exact (optional)</span>
            <span className="block text-small text-fg-2">
              Your dates, full payslip, fixed-term contract, tax and a claim email
            </span>
          </span>
          <span
            aria-hidden="true"
            className="transition-transform duration-base group-open/exact:rotate-180"
          >
            ▾
          </span>
        </summary>
        <div className="mt-4 grid gap-6 lg:grid-cols-12">
          {/* ---------- inputs ---------- */}
          <form
            className="min-w-0 space-y-5 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8 lg:col-span-5"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Your service and pay"
          >
            <div className="flex items-center justify-between gap-3">
              <div className={`${kicker} text-signal`}>Your service</div>
              <button
                type="button"
                className={`min-h-11 px-1 text-small ${linkCls}`}
                onClick={() => {
                  edit(SAMPLE)
                  setKnown({ joined: true, lwd: true })
                }}
              >
                Load the example
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="g-joined" className={label}>
                  Date you joined
                </label>
                <input
                  id="g-joined"
                  type="date"
                  className={field}
                  value={i.joined}
                  onChange={(e) => set('joined', e.target.value)}
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="g-lwd" className={label}>
                  Last working day
                </label>
                <input
                  id="g-lwd"
                  type="date"
                  className={field}
                  value={i.lwd}
                  onChange={(e) => set('lwd', e.target.value)}
                />
              </div>
            </div>
            {!datesKnown && (
              <p className="rounded-2xl bg-sun-soft p-3 text-small text-fg">
                {known.lwd
                  ? 'The joining date is worked back from the years you typed. Put in your real one.'
                  : known.joined
                    ? 'The last working day is only filled in for you. Put in your real one.'
                    : 'These dates are only filled in from the years you typed. Put in your real ones.'}
              </p>
            )}
            <p className={hint}>
              Your notice period counts as service. Not sure of the last day?{' '}
              <Link href="/notice-period-calculator" className={linkCls}>
                Work it out from your resignation date
              </Link>
              .
            </p>

            <div>
              <span className={label} id="g-kind-l">
                How the job ends
              </span>
              <Seg<Kind>
                name="g-kind"
                labelledBy="g-kind-l"
                value={i.kind}
                onChange={(v) => set('kind', v)}
                options={[
                  ['regular', 'Resign, retire or retrenched'],
                  ['fixed', 'Fixed-term contract'],
                  ['death', 'Death or disablement'],
                ]}
              />
            </div>

            <div>
              <span className={label} id="g-cov-l">
                Employer
              </span>
              <Seg<'yes' | 'no'>
                name="g-cov"
                labelledBy="g-cov-l"
                value={i.covered ? 'yes' : 'no'}
                onChange={(v) => set('covered', v === 'yes')}
                options={[
                  ['yes', '10+ employees, or a factory'],
                  ['no', 'Never had 10+ employees'],
                ]}
              />
              <span className={hint}>
                The gratuity chapter covers every factory, mine, plantation, port and railway
                company, and any shop or establishment that had 10+ employees on any day in the last
                12 months.
              </span>
            </div>

            <div className="border-t border-border" aria-hidden="true" />
            <fieldset className="min-w-0 space-y-4">
              <legend className={`${kicker} mb-4 text-signal`}>Monthly pay (your payslip)</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="g-basic" className={label}>
                    Basic pay
                  </label>
                  <Money id="g-basic" value={i.basic} onChange={(n) => set('basic', n)} />
                </div>
                <div className="min-w-0">
                  <label htmlFor="g-da" className={label}>
                    Dearness allowance (DA)
                  </label>
                  <Money id="g-da" value={i.da} onChange={(n) => set('da', n)} />
                </div>
                <div className="min-w-0">
                  <label htmlFor="g-special" className={label}>
                    Special and other allowances
                  </label>
                  <Money id="g-special" value={i.special} onChange={(n) => set('special', n)} />
                </div>
                <div className="min-w-0">
                  <label htmlFor="g-excl" className={label}>
                    HRA, conveyance, LTA, overtime, bonus
                  </label>
                  <Money id="g-excl" value={i.excluded} onChange={(n) => set('excluded', n)} />
                </div>
                <div className="min-w-0">
                  <label htmlFor="g-pf" className={label}>
                    Employer PF contribution
                  </label>
                  <Money id="g-pf" value={i.employerPf} onChange={(n) => set('employerPf', n)} />
                </div>
              </div>
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-small text-fg-2">
                <input
                  type="checkbox"
                  className="mt-0.5 h-5 w-5 shrink-0 accent-signal"
                  checked={i.specialAsWages}
                  onChange={(e) => set('specialAsWages', e.target.checked)}
                />
                <span>
                  Count special allowance as wages. The Code excludes only the items on its list
                  (HRA, conveyance, overtime, commission, bonus, employer PF and a few more), so a
                  special allowance is wages unless your employer files it under one of them.
                </span>
              </label>
              <span className={hint}>
                Leave out the gratuity line and ESI shown in your CTC: the Ministry of Labour says
                gratuity, ESI and other retirement benefits are not part of the 50% test.
              </span>
            </fieldset>

            <details className="group rounded-2xl bg-bg ring-1 ring-border">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 text-small font-medium text-fg">
                More: working week, unpaid days, earlier gratuity
                <span
                  aria-hidden="true"
                  className="transition-transform duration-base group-open:rotate-180"
                >
                  ▾
                </span>
              </summary>
              <div className="space-y-4 px-4 pb-4">
                <div>
                  <span className={label} id="g-week-l">
                    Working week
                  </span>
                  <Seg<Week>
                    name="g-week"
                    labelledBy="g-week-l"
                    value={i.week}
                    onChange={(v) => set('week', v)}
                    options={[
                      ['five', 'Mon–Fri'],
                      ['six', 'Mon–Sat'],
                    ]}
                  />
                  <span className={hint}>
                    Used only for the 4-years-plus test: 190 days worked in a five-day week, 240 in
                    a six-day week, counted from your fourth anniversary. Paid leave, maternity
                    leave and accident absence count as days worked, so enter only unpaid days
                    below.
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="g-absent" className={label}>
                      Unpaid absence in year 5 (days)
                    </label>
                    <Money
                      id="g-absent"
                      rupee={false}
                      value={i.absent}
                      max={366}
                      onChange={(n) => set('absent', n)}
                    />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="g-prior" className={label}>
                      Tax-free gratuity already received
                    </label>
                    <Money
                      id="g-prior"
                      value={i.priorExempt}
                      onChange={(n) => set('priorExempt', n)}
                    />
                  </div>
                </div>
              </div>
            </details>
          </form>

          {/* ---------- result ---------- */}
          <div className="min-w-0 lg:col-span-7">
            <div
              className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8"
              aria-label="Your gratuity in detail"
              role="region"
            >
              {err || !r ? (
                <p className="text-body text-fg-2">{err}</p>
              ) : (
                <>
                  <div className="rounded-3xl bg-sun-soft p-5">
                    <div className={`${kicker} text-sun-ink`}>
                      {STATUS[r.status]} · {fmtService(r.service)}
                    </div>

                    {pays ? (
                      <>
                        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="break-words text-[2rem] font-bold tabular-nums leading-tight text-fg">
                            {inr(r.amount)}
                          </span>
                          <span className="text-small text-fg-2">
                            for {r.yearsCounted} year{r.yearsCounted === 1 ? '' : 's'}
                            {r.roundsUp
                              ? ' (the last part-year is over 6 months, so it counts)'
                              : ''}
                          </span>
                        </div>
                        {r.amount === 0 && (
                          <p className="mt-3 text-small text-fg-2">
                            Service under six months counts as zero years, so nothing is due yet.
                          </p>
                        )}
                        {r.status === 'disputed' && r.deemed && (
                          <p className="mt-3 rounded-2xl bg-surface p-4 text-small text-fg">
                            You have 4 full years and {r.deemed.worked} working days in year 5 (the
                            deemed-service line is {r.deemed.need}). The Madras and Delhi High
                            Courts counted this as 5 years; the Karnataka High Court did not. Your
                            employer may refuse; the figure is what you would claim.
                          </p>
                        )}
                      </>
                    ) : (
                      <div className="mt-3 space-y-2 text-body text-fg">
                        {r.status === 'not-yet' && r.minDate && (
                          <p>
                            <strong className="font-semibold">
                              {datesKnown
                                ? `You reach ${plural(r.minYears, 'year')} on ${fmtDate(r.minDate)}`
                                : `You need ${plural(r.minYears, 'year')}: ${toGo(r)} to go`}
                            </strong>
                            {datesKnown && r.daysToMin !== undefined && r.daysToMin > 0
                              ? `, ${plural(r.daysToMin, 'day')} after this last working day.`
                              : '.'}{' '}
                            {r.regime === 'code'
                              ? `Work until then (notice and leave count) and you would get ${inr(Math.min(r.perYear * Math.max(r.minYears, r.yearsCounted), CEILING))}.`
                              : 'Before 21 Nov 2025 everyone, fixed-term staff included, needed 5 years.'}
                          </p>
                        )}
                        {r.status === 'not-yet' && r.deemed && (
                          <p className="text-small text-fg-2">
                            4-years-plus test: {r.deemed.worked} working days in year 5 so far; the
                            deemed line is {r.deemed.need}, and even then courts are split.
                          </p>
                        )}
                        {r.status === 'not-covered' && (
                          <p>
                            Shops and offices that never had 10 employees are outside the gratuity
                            chapter, so the law does not require it. Check your appointment letter:
                            a promise there is enforceable, and the Code formula would give{' '}
                            {inr(r.amount)}.
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* old vs new bars */}
                  <div className="mt-6 space-y-3">
                    {[
                      {
                        k: `${pays ? '' : 'If you qualify: '}Basic + DA only (the old reading)`,
                        v: r.oldAmount,
                        w: r.oldWage,
                        hi: false,
                      },
                      {
                        k:
                          (pays ? '' : 'If you qualify: ') +
                          (r.regime === 'code'
                            ? 'Labour Code wages (from 21 Nov 2025)'
                            : 'Your exit is before 21 Nov 2025: old Act'),
                        v: r.amount,
                        w: r.wage,
                        hi: true,
                      },
                    ].map((b) => (
                      <div key={b.k}>
                        <div className="flex items-baseline justify-between gap-3 text-small">
                          <span className="text-fg-2">
                            {b.k} · wage {inr(b.w)}/month
                          </span>
                          <span className="font-semibold tabular-nums text-fg">{inr(b.v)}</span>
                        </div>
                        <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full transition-[width] duration-slow ease-out motion-reduce:transition-none ${
                              b.hi ? 'bg-signal' : 'bg-fg-3/50'
                            }`}
                            style={{ width: `${(b.v / top) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                    {pays && r.amount > r.oldAmount && (
                      <p className="text-small text-fg-2">
                        The Code adds{' '}
                        <strong className="font-semibold text-fg">
                          {inr(r.amount - r.oldAmount)}
                        </strong>{' '}
                        ({Math.round(((r.amount - r.oldAmount) / Math.max(1, r.oldAmount)) * 100)}%
                        more) because{' '}
                        {r.addBack > 0
                          ? `your excluded pay is over half of everything you earn, so ${inr(r.addBack)} is added back to wages`
                          : 'your special allowance counts as wages'}
                        .
                      </p>
                    )}
                  </div>

                  {/* working */}
                  <details className="group mt-6 rounded-2xl bg-bg ring-1 ring-border" open>
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 text-small font-semibold text-fg">
                      The working, step by step
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-base group-open:rotate-180"
                      >
                        ▾
                      </span>
                    </summary>
                    <ol className="space-y-3 px-4 pb-4 text-small text-fg-2">
                      <li>
                        <span className="font-semibold text-fg">1. Service.</span>{' '}
                        {datesKnown
                          ? `${fmtDate(i.joined)} to ${fmtDate(i.lwd)} = ${fmtService(r.service)}`
                          : span(r)}
                        .{' '}
                        {r.roundsUp
                          ? `The part-year is over 6 months, so it counts as ${r.yearsCounted} years.`
                          : `The part-year is 6 months or less, so ${r.service.years} completed years count.`}
                      </li>
                      {r.regime === 'code' ? (
                        <li>
                          <span className="font-semibold text-fg">2. Wages (s.2(88)).</span> All pay{' '}
                          {inr(r.remuneration)}; half is {inr(r.half)}. Excluded items total{' '}
                          {inr(r.excludedTotal)}
                          {r.addBack > 0
                            ? `, ${inr(r.addBack)} over half, so that much is added back: `
                            : ', not over half, so nothing is added back: '}
                          wages = {r.addBack > 0 ? `${inr(r.core)} + ${inr(r.addBack)} = ` : ''}
                          <strong className="font-semibold text-fg">{inr(r.wage)}</strong>.
                          {r.altWage !== r.wage &&
                            ` If special allowance is filed as excluded instead, wages are ${inr(r.altWage)} and gratuity ${inr(r.altAmount)}.`}
                        </li>
                      ) : (
                        <li>
                          <span className="font-semibold text-fg">2. Wages.</span> You leave before{' '}
                          {fmtDate(CODE_START)}, so the Payment of Gratuity Act applies: basic + DA
                          = {inr(r.oldWage)}.
                        </li>
                      )}
                      <li>
                        <span className="font-semibold text-fg">3. Formula (s.53).</span>{' '}
                        {inr(r.wage)} ÷ 26 × 15 = {inr(r.perYear)} a year × {r.yearsCounted} ={' '}
                        {inr(r.formula)}
                        {r.capped ? ', capped at ₹20,00,000 (the notified ceiling)' : ''}.
                      </li>
                      {pays && i.covered && i.kind !== 'death' && (
                        <li>
                          <span className="font-semibold text-fg">4. Tax.</span> Tax-free:{' '}
                          {inr(r.exempt)}, the least of the amount, basic + DA × 15/26 × years, and
                          your ₹20 lakh lifetime room ({inr(r.exemptRoom)} left). Taxable as salary:{' '}
                          <strong className="font-semibold text-fg">{inr(r.taxable)}</strong>. This
                          is the cautious reading: as of 30 Nov 2026 CBDT has not aligned the tax
                          rule with the Code.
                        </li>
                      )}
                    </ol>
                  </details>

                  {/* next step + CTC */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {r.nextStep && (
                      <div className="rounded-2xl bg-leaf-soft p-4">
                        <div className={`${kicker} text-leaf-ink`}>Timing</div>
                        <p className="mt-2 text-small text-fg">
                          {datesKnown ? 'Work through' : 'Work until you pass'}{' '}
                          <strong className="font-semibold">
                            {datesKnown
                              ? fmtDate(r.nextStep.date)
                              : `${plural(r.nextStep.years - 1, 'year')} 6 months`}
                          </strong>{' '}
                          and {r.nextStep.years} years count: +{inr(r.nextStep.gain)}.
                        </p>
                      </div>
                    )}
                    <div className="rounded-2xl p-4 ring-1 ring-border">
                      <div className={`${kicker} text-signal`}>Gratuity line in your CTC</div>
                      <p className="mt-2 text-small text-fg">
                        About <strong className="font-semibold">{inr(r.accrualMonthly)}</strong> a
                        month ({inr(r.accrualMonthly * 12)} a year) on these wages, vs{' '}
                        {inr(r.accrualMonthlyOld)} on basic + DA.
                      </p>
                    </div>
                  </div>

                  {pays && i.kind === 'death' && (
                    <p className="mt-5 text-small text-fg-2">
                      After a death, the nominee applies in Form IV, ordinarily within 30 days (a
                      legal heir within one year). Tax on gratuity paid to heirs differs from salary
                      rules: check with a tax adviser.
                    </p>
                  )}
                  {pays && i.kind !== 'death' && (
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Copy text={requestEmail(i, r, known)}>Copy my gratuity request email</Copy>
                      <span className="text-caption text-fg-3">
                        Saved on this device only. Nothing is sent anywhere.
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </details>
    </div>
  )
}
