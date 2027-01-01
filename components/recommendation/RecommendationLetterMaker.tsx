'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  BLANK,
  FIELDS,
  gaps,
  type Inputs,
  type LetterId,
  LETTERS,
  type Pronoun,
  SAMPLES,
  write,
} from '@/data/recommendation/engine'

const KEY = 'aia.recommendation.v1'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const field =
  'mt-1.5 h-12 w-full min-w-0 rounded-2xl bg-bg px-4 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal'
const btn1 =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-fg px-6 text-small font-semibold text-white transition-colors duration-fast hover:bg-fg/85'
const btn2 =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted'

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

export default function RecommendationLetterMaker() {
  const [id, setId] = useState<LetterId>('job')
  // null = show each letter's own sample; once someone types, their details are kept across letters.
  const [mine, setMine] = useState<Inputs | null>(null)
  const [edited, setEdited] = useState<string | null>(null)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || 'null') as Partial<Inputs> | null
      if (v && typeof v === 'object') {
        const m = { ...BLANK }
        ;(Object.keys(BLANK) as (keyof Inputs)[]).forEach((k) => {
          if (typeof v[k] === 'string') (m as Record<string, string>)[k] = v[k] as string
        })
        if (!['she', 'he', 'they'].includes(m.pronoun)) m.pronoun = 'they'
        setMine(m)
      }
    } catch {
      /* blocked storage: the maker still works */
    }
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
    try {
      if (mine) localStorage.setItem(KEY, JSON.stringify(mine))
    } catch {
      /* ignore */
    }
  }, [mine])

  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(''), 4000)
    return () => clearTimeout(t)
  }, [msg])

  const inputs = mine ?? SAMPLES[id]
  const info = LETTERS.find((l) => l.id === id) ?? LETTERS[0]
  const letter = useMemo(() => write(id, inputs), [id, inputs])
  const text = edited ?? letter.body
  const open = gaps(`${letter.subject} ${text}`)
  const isEmail = info.kind === 'Email'
  const set = (k: keyof Inputs, v: string) => {
    setMine({ ...inputs, [k]: v })
    setEdited(null)
  }

  const full = isEmail ? `Subject: ${letter.subject}\n\n${text}` : text
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(full)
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
      const doc = new Document({
        sections: [
          {
            properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
            children: full.split('\n').map(
              (t) =>
                new Paragraph({
                  children: [new TextRun({ text: t, font: 'Calibri', size: 22 })],
                  spacing: { after: 60 },
                })
            ),
          },
        ],
      })
      const url = URL.createObjectURL(await Packer.toBlob(doc))
      const a = document.createElement('a')
      a.href = url
      a.download = `recommendation-letter-${id}.docx`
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
            onClick={() => {
              setId(l.id)
              setEdited(null)
            }}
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
          id="details"
          className="order-last min-w-0 scroll-mt-28 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-6 lg:order-none lg:col-span-5"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Letter details"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className={`${kicker} text-fg-3`}>{mine ? 'Your details' : 'Sample details'}</div>
            <div className="flex gap-2">
              <button
                type="button"
                className="min-h-11 rounded-full bg-sun-soft px-4 text-caption font-semibold text-fg hover:bg-sun"
                onClick={() => {
                  setMine({ ...BLANK })
                  setEdited(null)
                  setMsg('Cleared. Fill in what you know; gaps stay marked.')
                }}
              >
                Start mine
              </button>
              <button
                type="button"
                className="min-h-11 rounded-full px-3 text-caption font-medium text-fg-2 underline underline-offset-2 hover:text-fg"
                onClick={() => {
                  setMine(null)
                  setEdited(null)
                  try {
                    localStorage.removeItem(KEY)
                  } catch {
                    /* ignore */
                  }
                }}
              >
                Sample
              </button>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {FIELDS.filter((f) => info.fields.includes(f.key)).map((f) => (
              <label key={f.key} className={`block min-w-0 ${f.wide ? 'sm:col-span-2' : ''}`}>
                <span className="text-small font-medium text-fg">{f.label}</span>
                {f.hint && <span className="block text-caption text-fg-3">{f.hint}</span>}
                {f.key === 'result' || f.key === 'did' ? (
                  <textarea
                    className={`${field} !h-24 py-3`}
                    value={inputs[f.key]}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                ) : (
                  <input
                    className={field}
                    value={inputs[f.key]}
                    onChange={(e) => set(f.key, e.target.value)}
                    autoComplete="off"
                  />
                )}
              </label>
            ))}
            {id !== 'ask' && id !== 'thanks' && (
              <fieldset className="sm:col-span-2">
                <legend className="text-small font-medium text-fg">Refer to them as</legend>
                <div className="mt-1.5 flex gap-2">
                  {(['she', 'he', 'they'] as Pronoun[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      aria-pressed={inputs.pronoun === p}
                      onClick={() => set('pronoun', p)}
                      className={`min-h-11 flex-1 rounded-2xl text-small font-semibold text-fg ring-inset ${
                        inputs.pronoun === p
                          ? 'bg-signal-tint ring-2 ring-signal'
                          : 'bg-bg ring-1 ring-border'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
          </div>
          <p className="mt-4 text-caption text-fg-3">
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
                href="#details"
                className="inline-flex min-h-11 items-center px-2 text-small font-semibold text-signal-strong underline underline-offset-2 lg:hidden"
              >
                Put in the details ↓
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
