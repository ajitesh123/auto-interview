'use client'

import { useEffect, useState } from 'react'
import { WEAK_LINE_ROUNDS, type WeakLineRound } from '@/data/coverLetterBuilder/weakLineRounds'

/**
 * "Spot the weak line" (25 Dec 2026). Five rounds: two versions of one cover letter sentence, tap
 * the stronger, see why. Every line, reason and the score card is in the server HTML; parts not
 * yet reached carry the `hidden` attribute, so nothing is fetched on click.
 */

const KEY = 'aia.coverLetter.weakLine.best'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'

/**
 * Which side the stronger line sits on. Worked out from the round id, so it is the same on the
 * server and in the browser (no hydration mismatch) but is not the same side every round.
 */
function strongFirst(id: string, i: number): boolean {
  let h = i * 7 + 3
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 9973
  return h % 2 === 0
}

function grade(score: number, n: number) {
  if (score === n)
    return { label: 'Recruiter’s eye', line: 'You picked the stronger line every time.' }
  if (score >= n - 2)
    return { label: 'Good eye', line: 'Read the reasons for the ones you missed below.' }
  return {
    label: 'Worth another go',
    line: 'The five rules below are the lesson. Read them, then play once more.',
  }
}

export default function SpotTheWeakLine({
  rounds = WEAK_LINE_ROUNDS,
}: {
  rounds?: WeakLineRound[]
}) {
  const n = rounds.length
  const [round, setRound] = useState(0)
  // true = picked the stronger line, false = picked the weak one, null = not answered yet
  const [picks, setPicks] = useState<(boolean | null)[]>(() => Array(n).fill(null))
  const [best, setBest] = useState<number | null>(null)
  const done = round >= n
  const score = picks.filter((p) => p === true).length

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(KEY)
      if (v !== null && Number.isFinite(Number(v))) setBest(Number(v))
    } catch {
      /* private mode: no saved score */
    }
  }, [])

  useEffect(() => {
    if (!done) return
    if (best === null || score > best) {
      setBest(score)
      try {
        window.localStorage.setItem(KEY, String(score))
      } catch {
        /* ignore */
      }
    }
  }, [done, score, best])

  const reset = () => {
    setPicks(Array(n).fill(null))
    setRound(0)
  }

  return (
    <div className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8">
      <div className="flex flex-wrap items-center gap-2 text-caption font-semibold">
        <span className="rounded-full bg-signal/10 px-3 py-1 text-signal">{n} rounds</span>
        <span className="rounded-full bg-bg px-3 py-1 text-fg-2">About 2 minutes</span>
        {best !== null && (
          <span className="rounded-full bg-leaf-soft px-3 py-1 text-leaf-ink">
            Your best: {best}/{n}
          </span>
        )}
      </div>

      {/* progress */}
      <div
        className="mt-5 flex items-center gap-2"
        role="img"
        aria-label={`Round ${Math.min(round + 1, n)} of ${n}, score ${score}`}
      >
        {rounds.map((r, i) => {
          const p = picks[i]
          const c =
            p === null ? (i === round ? 'bg-signal' : 'bg-border') : p ? 'bg-leaf' : 'bg-[#E5A3A3]'
          return <span key={r.id} className={`h-2 flex-1 rounded-full transition-colors ${c}`} />
        })}
        <span className="ml-1 text-caption font-semibold tabular-nums text-fg-2">
          {score}/{n}
        </span>
      </div>

      {rounds.map((r, i) => {
        const pick = picks[i]
        const shown = pick !== null
        const sides = strongFirst(r.id, i)
          ? (['strong', 'weak'] as const)
          : (['weak', 'strong'] as const)
        return (
          <div key={r.id} hidden={i !== round} className={i === round ? 'kc-in mt-6' : undefined}>
            <p className={`${kicker} text-fg-3`}>
              Round {i + 1} of {n} · {r.part}
            </p>
            <p className="mt-1 text-h4 font-bold leading-snug text-fg">
              Which line would make a recruiter keep reading?
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {sides.map((side, k) => {
                const isStrong = side === 'strong'
                const mine = shown && pick === isStrong
                return (
                  <button
                    key={side}
                    type="button"
                    disabled={shown}
                    aria-pressed={mine}
                    onClick={() => setPicks((ps) => ps.map((p, j) => (j === i ? isStrong : p)))}
                    className={`min-h-12 rounded-2xl p-4 text-left ring-1 transition-all ${
                      shown
                        ? `${isStrong ? 'bg-leaf-soft ring-leaf' : 'bg-[#FDECEC] ring-[#E5A3A3]'} ${
                            mine ? 'ring-2' : 'opacity-80'
                          }`
                        : 'bg-bg ring-border hover:-translate-y-0.5 hover:ring-border-strong'
                    }`}
                  >
                    <span className={`${kicker} block text-fg-3`}>Line {k === 0 ? 'A' : 'B'}</span>
                    <span className="mt-1.5 block break-words text-body text-fg">
                      &ldquo;{isStrong ? r.strong : r.weak}&rdquo;
                    </span>
                    <span
                      hidden={!shown}
                      className={`mt-2 text-small font-semibold ${shown ? 'block' : ''} ${
                        isStrong ? 'text-leaf-ink' : 'text-[#B42318]'
                      }`}
                    >
                      {isStrong ? 'Stronger: specific' : 'Weak: could be anyone'}
                      {mine ? ' · your pick' : ''}
                    </span>
                  </button>
                )
              })}
            </div>

            <div hidden={!shown} className={shown ? 'lc-pop mt-4' : undefined} aria-live="polite">
              <div className="rounded-2xl bg-sun-soft p-4">
                <p className={`${kicker} text-sun-ink`}>
                  {pick ? 'Right. Here is why' : 'Not this time. Here is why'}
                </p>
                <p className="mt-1.5 text-body text-fg">{r.why}</p>
                <p className="mt-2 text-small font-semibold text-fg">Rule: {r.rule}</p>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                disabled={!shown}
                onClick={() => setRound(i + 1)}
                className="inline-flex min-h-11 items-center rounded-full bg-fg px-6 text-small font-semibold text-white transition-opacity disabled:opacity-30"
              >
                {i === n - 1 ? 'See my score' : 'Next line'}
              </button>
            </div>
          </div>
        )
      })}

      <div hidden={!done} className={done ? 'lc-pop mt-6' : undefined}>
        <div className="rounded-2xl bg-sun-soft p-5 text-center">
          <p className={`${kicker} text-sun-ink`}>Your score</p>
          <p className="mt-1 text-[2.5rem] font-bold tabular-nums leading-none text-fg">
            {score}
            <span className="text-h4 text-fg-2">/{n}</span>
          </p>
          <p className="mt-2 text-h4 font-bold text-fg">{grade(score, n).label}</p>
          <p className="mt-1 text-small text-fg-2">{grade(score, n).line}</p>
        </div>
        <div className="mt-4 rounded-2xl bg-leaf-soft p-5">
          <p className={`${kicker} text-leaf-ink`}>Five rules to take into your own letter</p>
          <ol className="mt-2 space-y-1.5 text-body text-fg">
            {rounds.map((r, i) => (
              <li key={r.id} className="flex gap-2">
                <span className="font-semibold tabular-nums text-leaf-ink">{i + 1}.</span>
                <span className="min-w-0">
                  <span className="font-semibold">{r.part}:</span> {r.rule}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="#builder"
            className="inline-flex min-h-11 items-center rounded-full bg-signal px-5 text-small font-semibold text-white hover:opacity-90"
          >
            Now fix your own letter
          </a>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-border-strong hover:bg-bg"
          >
            Play again
          </button>
        </div>
      </div>

      <p className="mt-5 text-caption text-fg-3">
        Practice lines written by us. The people, projects and numbers in them are made up.
      </p>
    </div>
  )
}
