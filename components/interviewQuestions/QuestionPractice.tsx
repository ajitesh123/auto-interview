'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export type PracticeQ = {
  q: string
  /** e.g. "System Design · Senior" or "Behavioral" */
  meta: string
  /** what a good answer must cover, ticked by the reader after answering */
  checks: string[]
  /** our own example answer, shown only after the reader has tried */
  model: string
  /** the full guide for this question or role */
  href: string
}

export type PracticeSet = { id: string; label: string; questions: PracticeQ[] }

/**
 * Practise-in-place for /interview-questions (Dec 2026, recovery plan step 4). Pick a set (common
 * behavioral questions or a role), answer the question out loud with the timer or type it, tick
 * what you covered, then compare with our example answer. Nothing is sent anywhere: the typed
 * answer lives in this tab only. The first card renders on the server, so the page HTML holds a
 * real question, its checklist and its example answer.
 */
export default function QuestionPractice({ sets }: { sets: PracticeSet[] }) {
  const [setId, setSetId] = useState(sets[0]?.id ?? '')
  const [i, setI] = useState(0)
  const [ticks, setTicks] = useState<boolean[]>([])
  const [shown, setShown] = useState(false)
  const [text, setText] = useState('')
  const [running, setRunning] = useState(false)
  const [secs, setSecs] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const set = sets.find((s) => s.id === setId) ?? sets[0]
  const card = set?.questions[i % (set?.questions.length || 1)]

  useEffect(() => {
    if (!running) return
    timer.current = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [running])

  if (!set || !card) return null

  const reset = () => {
    setTicks([])
    setShown(false)
    setText('')
    setRunning(false)
    setSecs(0)
  }
  const pick = (id: string) => {
    setSetId(id)
    setI(0)
    reset()
  }
  const next = () => {
    setI((i + 1) % set.questions.length)
    reset()
  }

  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  // rough guide: everyday speaking pace of about 130 words a minute
  const spoken = words ? Math.round((words / 130) * 60) : 0
  const t = secs || spoken
  const mmss = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
  const pace =
    t === 0
      ? ''
      : t < 45
        ? 'Short: add the example and the result.'
        : t <= 120
          ? 'Good length for a spoken answer.'
          : 'Long: cut the setup, keep what you did and the result.'
  const hit = ticks.filter(Boolean).length
  const verdict =
    hit === card.checks.length
      ? 'You covered everything. Now say it once more without notes.'
      : hit >= Math.ceil(card.checks.length / 2)
        ? 'Good start. Add what you missed and answer again.'
        : 'Use the checklist as your outline and try again.'

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-2 translate-y-3 rotate-[2deg] rounded-3xl bg-sun"
      />
      <section
        aria-label="Practise a question"
        className="relative rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-7"
      >
        <div role="group" aria-label="Choose questions" className="flex flex-wrap gap-2">
          {sets.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => pick(s.id)}
              aria-pressed={s.id === set.id}
              className={`rounded-full px-3 py-1.5 text-caption font-semibold transition-colors duration-fast ${
                s.id === set.id
                  ? 'bg-fg text-white'
                  : 'bg-muted text-fg-2 hover:bg-border hover:text-fg'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 text-caption text-fg-3">
          <span>{card.meta}</span>
          <span className="tabular-nums">
            {(i % set.questions.length) + 1} / {set.questions.length}
          </span>
        </div>
        <h3 className="mt-2 text-h3 font-bold leading-snug tracking-[-0.01em] text-fg">
          &ldquo;{card.q}&rdquo;
        </h3>

        {/* 1. answer */}
        <div className="mt-5 rounded-2xl bg-bg p-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-caption font-semibold text-fg">1. Answer it</span>
            <button
              type="button"
              onClick={() => setRunning(!running)}
              className={`rounded-full px-4 py-1.5 text-caption font-semibold text-white transition-colors duration-fast ${
                running ? 'bg-fg' : 'bg-signal hover:bg-signal-strong'
              }`}
            >
              {running ? 'Stop timer' : secs ? 'Resume timer' : 'Start timer and speak'}
            </button>
            <span className="font-mono text-small tabular-nums text-fg" aria-live="off">
              {mmss}
            </span>
            {pace && <span className="text-caption text-fg-2">{pace}</span>}
          </div>
          <label className="mt-3 block">
            <span className="sr-only">Or type your answer</span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              placeholder="No mic? Type your answer here. It stays in this tab and is never sent."
              className="w-full resize-y rounded-xl border border-border bg-surface p-3 text-small text-fg placeholder:text-fg-3 focus:border-signal focus:outline-none"
            />
          </label>
          {words > 0 && !secs && (
            <p className="mt-1 text-caption text-fg-3">
              {words} words, about {mmss} out loud at an everyday pace (rough guide).
            </p>
          )}
        </div>

        {/* 2. check */}
        <div className="mt-4">
          <span className="text-caption font-semibold text-fg">2. Tick what you covered</span>
          <ul className="mt-2 space-y-2">
            {card.checks.map((c, k) => (
              <li key={c}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-bg">
                  <input
                    type="checkbox"
                    checked={!!ticks[k]}
                    onChange={() => {
                      const n = [...ticks]
                      n[k] = !n[k]
                      setTicks(n)
                    }}
                    className="mt-1 h-4 w-4 accent-[#2FA45B]"
                  />
                  <span className="text-small leading-relaxed text-fg-2">{c}</span>
                </label>
              </li>
            ))}
          </ul>
          {hit > 0 && (
            <p className="mt-2 text-small font-semibold text-leaf" aria-live="polite">
              {hit}/{card.checks.length}. {verdict}
            </p>
          )}
        </div>

        {/* 3. compare */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShown(!shown)}
            aria-expanded={shown}
            className="text-caption font-semibold text-signal-strong hover:underline"
          >
            3. {shown ? 'Hide' : 'Compare with'} our example answer
          </button>
          {/* in the HTML either way, so the example is readable without script */}
          <div hidden={!shown} className="mt-2 rounded-2xl bg-sun-soft p-4">
            <p className="text-small leading-relaxed text-fg">{card.model}</p>
            <p className="mt-2 text-caption text-fg-3">
              Our own example, not a script to memorise: swap in your real work and numbers.{' '}
              <Link href={card.href} className="font-semibold text-signal-strong hover:underline">
                Full guide →
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
          <button
            type="button"
            onClick={next}
            className="rounded-full bg-fg px-5 py-2.5 text-small font-semibold text-white hover:bg-fg/85"
          >
            Next question →
          </button>
          <Link
            href="/free-mock-interview"
            className="rounded-full px-5 py-2.5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong hover:bg-muted"
          >
            Practise with a voice interviewer
          </Link>
        </div>
      </section>
    </div>
  )
}
