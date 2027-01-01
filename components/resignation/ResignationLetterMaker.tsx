'use client'

import { type ReactNode, useEffect, useMemo, useState } from 'react'
import {
  BLANK,
  gaps,
  type Inputs,
  lastDay,
  type LetterId,
  LETTERS,
  longDate,
  REASONS,
  SAMPLE,
  write,
} from '@/data/resignation/engine'

const KEY = 'aia.resignation.v1'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const field =
  'mt-1.5 h-12 w-full min-w-0 rounded-2xl bg-bg px-4 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal'
const btn1 =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-fg px-6 text-small font-semibold text-white transition-colors duration-fast hover:bg-fg/85'
const btn2 =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted'

function today(): string {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    // eslint-disable-next-line jsx-a11y/label-has-associated-control
    <label className="block min-w-0">
      <span className="text-small font-medium text-fg">{label}</span>
      {hint && <span className="block text-caption text-fg-3">{hint}</span>}
      {children}
    </label>
  )
}

/** The letter with its unfilled gaps marked, so nobody sends "[your name]". */
function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/g).map((t, i) =>
        /^\[[^\]]+\]$/.test(t) ? (
          <mark key={i} className="rounded bg-sun px-1 text-fg">
            {t}
          </mark>
        ) : (
          t
        )
      )}
    </>
  )
}

export default function ResignationLetterMaker() {
  const [inputs, setInputs] = useState<Inputs>(SAMPLE)
  const [id, setId] = useState<LetterId>('simple')
  const [edited, setEdited] = useState<string | null>(null)
  const [msg, setMsg] = useState('')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || 'null') as Partial<Inputs> | null
      if (v && typeof v === 'object') {
        const m = { ...BLANK, ...v } as Inputs
        ;(Object.keys(BLANK) as (keyof Inputs)[]).forEach((k) => {
          if (typeof m[k] !== typeof BLANK[k])
            (m as unknown as Record<string, unknown>)[k] = BLANK[k]
        })
        if (!['days', 'weeks', 'months'].includes(m.unit)) m.unit = 'days'
        if (!REASONS.some((r) => r.id === m.reason)) m.reason = 'none'
        setInputs(m)
      }
    } catch {
      /* blocked storage: the maker still works */
    }
    setLoaded(true)
    // "Put your details in this one" links further down the page: #make-early opens that letter.
    const fromHash = () => {
      const want = window.location.hash.replace('#make-', '') as LetterId
      if (!LETTERS.some((l) => l.id === want)) return
      setId(want)
      setEdited(null)
      document.getElementById('maker')?.scrollIntoView()
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(KEY, JSON.stringify(inputs))
    } catch {
      /* ignore */
    }
  }, [inputs, loaded])

  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(''), 4000)
    return () => clearTimeout(t)
  }, [msg])

  const letter = useMemo(() => write(id, inputs), [id, inputs])
  const info = LETTERS.find((l) => l.id === id) ?? LETTERS[0]
  const text = edited ?? letter.body
  const open = gaps(`${letter.subject} ${text}`)
  const lwd = lastDay(inputs)
  const isEmail = info.kind === 'Email'

  const set = <K extends keyof Inputs>(k: K, v: Inputs[K]) => {
    setInputs((i) => ({ ...i, [k]: v }))
    setEdited(null)
  }
  const pick = (l: LetterId) => {
    setId(l)
    setEdited(null)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(isEmail ? `Subject: ${letter.subject}\n\n${text}` : text)
      setMsg(
        open.length
          ? `Copied. Still to fill: ${open.join(', ')}.`
          : 'Copied. Read it once before you send it.'
      )
    } catch {
      setMsg('Could not copy here. Select the text and copy it instead.')
    }
  }

  const word = async () => {
    try {
      const { Document, Packer, Paragraph, TextRun } = await import('docx')
      const run = (t: string) => new TextRun({ text: t, font: 'Calibri', size: 22 })
      const lines = (isEmail ? `Subject: ${letter.subject}\n\n${text}` : text).split('\n')
      const doc = new Document({
        sections: [
          {
            properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
            children: lines.map(
              (t) => new Paragraph({ children: [run(t)], spacing: { after: 60 } })
            ),
          },
        ],
      })
      const url = URL.createObjectURL(await Packer.toBlob(doc))
      const a = document.createElement('a')
      a.href = url
      a.download = `${info.name.toLowerCase().replace(/[^a-z]+/g, '-')}.docx`
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 2000)
      setMsg('Word file downloaded.')
    } catch {
      setMsg('Could not make the Word file here. Copy the text instead.')
    }
  }

  return (
    <div>
      <div
        className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap"
        role="group"
        aria-label="Which letter do you need?"
      >
        {LETTERS.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={id === l.id}
            onClick={() => pick(l.id)}
            className={`min-h-11 shrink-0 rounded-2xl px-4 py-2 text-left transition-colors duration-fast ${
              id === l.id
                ? 'bg-signal-tint ring-2 ring-inset ring-signal'
                : 'bg-surface ring-1 ring-inset ring-border hover:ring-border-strong'
            }`}
          >
            <span className="block text-small font-semibold text-fg">{l.name}</span>
            <span className="block text-caption text-fg-2">{l.when}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        <form
          id="your-details"
          className="order-last min-w-0 scroll-mt-28 space-y-4 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-6 lg:order-none lg:col-span-5"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Your details"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className={`${kicker} text-fg-3`}>Your details</div>
            <div className="flex gap-2">
              <button
                type="button"
                className="min-h-11 rounded-full bg-sun-soft px-4 text-caption font-semibold text-fg hover:bg-sun"
                onClick={() => {
                  setInputs({ ...BLANK, resign: today() })
                  setEdited(null)
                  setMsg('Cleared. The date is set to today.')
                }}
              >
                Start mine
              </button>
              <button
                type="button"
                className="min-h-11 rounded-full px-3 text-caption font-medium text-fg-2 underline underline-offset-2 hover:text-fg"
                onClick={() => {
                  setInputs(SAMPLE)
                  setEdited(null)
                }}
              >
                Sample
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name">
              <input
                className={field}
                value={inputs.myName}
                onChange={(e) => set('myName', e.target.value)}
                autoComplete="name"
              />
            </Field>
            <Field label="Your role">
              <input
                className={field}
                value={inputs.role}
                onChange={(e) => set('role', e.target.value)}
                autoComplete="organization-title"
              />
            </Field>
            <Field label="Company">
              <input
                className={field}
                value={inputs.company}
                onChange={(e) => set('company', e.target.value)}
                autoComplete="organization"
              />
            </Field>
            <Field label="Manager’s name">
              <input
                className={field}
                value={inputs.manager}
                onChange={(e) => set('manager', e.target.value)}
                autoComplete="off"
              />
            </Field>
            <Field label="Resignation date">
              <input
                type="date"
                className={field}
                value={inputs.resign}
                onChange={(e) => set('resign', e.target.value)}
              />
            </Field>
            <div className="min-w-0">
              <span className="text-small font-medium text-fg">Notice period</span>
              <div className="flex gap-2">
                <input
                  aria-label="Notice length"
                  type="number"
                  min={0}
                  max={400}
                  inputMode="numeric"
                  className={`${field} !w-20 shrink-0`}
                  value={Number.isFinite(inputs.notice) ? inputs.notice : ''}
                  onChange={(e) =>
                    set(
                      'notice',
                      Math.max(0, Math.min(400, Math.floor(Number(e.target.value) || 0)))
                    )
                  }
                />
                <select
                  aria-label="Notice unit"
                  className={field}
                  value={inputs.unit}
                  onChange={(e) => set('unit', e.target.value as Inputs['unit'])}
                >
                  <option value="days">days</option>
                  <option value="weeks">weeks</option>
                  <option value="months">months</option>
                </select>
              </div>
            </div>
          </div>
          <p
            className="rounded-2xl bg-success-soft px-4 py-3 text-small text-fg"
            aria-live="polite"
          >
            Last working day:{' '}
            <strong className="font-semibold">{lwd ? longDate(lwd) : 'add a valid date'}</strong>
            <span className="block text-caption text-fg-2">
              Calendar days, counted from the day after you resign. Your contract may count
              differently.
            </span>
          </p>
          {id === 'early' && (
            <Field label="The last day you want instead">
              <input
                type="date"
                className={field}
                value={inputs.early}
                onChange={(e) => set('early', e.target.value)}
              />
            </Field>
          )}
          <Field label="Reason" hint="Optional. You can leave it out.">
            <select
              className={field}
              value={inputs.reason}
              onChange={(e) => set('reason', e.target.value as Inputs['reason'])}
            >
              {REASONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="One thing you are thankful for" hint="Finish the line: Thank you for…">
            <input
              className={field}
              value={inputs.thanks}
              onChange={(e) => set('thanks', e.target.value)}
              placeholder="the chance to lead my first project"
              autoComplete="off"
            />
          </Field>
          <Field label="What you will hand over">
            <input
              className={field}
              value={inputs.handover}
              onChange={(e) => set('handover', e.target.value)}
              placeholder="the client tracker and two open projects"
              autoComplete="off"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Personal phone">
              <input
                className={field}
                type="tel"
                value={inputs.phone}
                onChange={(e) => set('phone', e.target.value)}
                autoComplete="tel"
              />
            </Field>
            <Field label="Personal email">
              <input
                className={field}
                type="email"
                value={inputs.email}
                onChange={(e) => set('email', e.target.value)}
                autoComplete="email"
              />
            </Field>
          </div>
          <p className="text-caption text-fg-3">
            Nothing you type leaves your browser. It is saved on this device only.
          </p>
        </form>

        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-3xl bg-surface p-4 shadow-lift ring-1 ring-border sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-h4 font-bold text-fg">{info.name}</h3>
              <span className={`${kicker} text-fg-3`}>{info.kind}</span>
            </div>
            {isEmail && (
              <p className="mt-3 break-words rounded-2xl px-4 py-2.5 text-small ring-1 ring-border">
                <span className="text-fg-3">Subject: </span>
                <span className="font-medium text-fg">
                  <Marked text={letter.subject} />
                </span>
              </p>
            )}
            {edited === null ? (
              <div className="mt-3 whitespace-pre-wrap break-words rounded-2xl bg-bg p-4 text-body text-fg ring-1 ring-border sm:p-5">
                <Marked text={text} />
              </div>
            ) : (
              <textarea
                aria-label="Edit the letter"
                className="mt-3 min-h-[420px] w-full rounded-2xl bg-bg p-4 text-body text-fg ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-signal sm:p-5"
                value={edited}
                onChange={(e) => setEdited(e.target.value)}
              />
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={btn1} onClick={copy}>
                Copy
              </button>
              <button type="button" className={btn2} onClick={word}>
                Word file
              </button>
              <button
                type="button"
                className={btn2}
                onClick={() => setEdited(edited === null ? letter.body : null)}
              >
                {edited === null ? 'Edit the text' : 'Undo my edits'}
              </button>
              <a
                href="#your-details"
                className="inline-flex min-h-11 items-center px-2 text-small font-semibold text-signal-strong underline underline-offset-2 lg:hidden"
              >
                Put in my details ↓
              </a>
            </div>
            <p className="mt-2 min-h-5 text-small text-signal-ink" aria-live="polite">
              {msg}
            </p>
            {open.length > 0 && (
              <p className="text-small text-fg-2">
                Still to fill: <strong className="font-semibold text-fg">{open.join(', ')}</strong>
              </p>
            )}
            <p className="mt-2 border-t border-border pt-3 text-small text-fg-2">{info.tip}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
