'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { CaseGame } from '@/data/caseGames/types'

/**
 * Playable interview cases (25 Dec 2026). One decision at a time: pick, see why, move on, get a
 * score and the 30-second close. Every round, option and explanation is in the server HTML (parts
 * not yet reached are hidden with the `hidden` attribute), so search and AI crawlers read it all.
 */

const VERDICT = {
  2: { label: 'Strong move', box: 'bg-leaf-soft ring-leaf', tag: 'text-leaf' },
  1: { label: 'Fair, but there is better', box: 'bg-sun-soft ring-sun', tag: 'text-sun-ink' },
  0: { label: 'Common mistake', box: 'bg-[#FDECEC] ring-[#E5A3A3]', tag: 'text-[#B42318]' },
} as const

/**
 * The data lists the strong move first. On screen the order is fixed per round (same on the server
 * and in the browser, so no hydration mismatch) but varies, so the first option is not always right.
 */
function order(id: string, round: number, n: number): number[] {
  let h = round * 7 + 3
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 9973
  const idx = Array.from({ length: n }, (_, k) => k)
  const shift = h % n
  const rotated = idx.map((_, k) => idx[(k + shift) % n])
  return h % 2 ? rotated.reverse() : rotated
}

function grade(score: number, max: number) {
  const r = score / max
  if (r >= 0.88)
    return { label: 'Interview ready', line: 'You made the strong move almost every time.' }
  if (r >= 0.63)
    return { label: 'Good instincts', line: 'Right direction. Replay the rounds you missed.' }
  if (r >= 0.38)
    return { label: 'Getting there', line: 'Read the reasons, then play it once more.' }
  return {
    label: 'Worth another go',
    line: 'Everyone starts here. The reasons below are the lesson.',
  }
}

function OneCase({ game, roleName }: { game: CaseGame; roleName: string }) {
  const n = game.rounds.length
  const [round, setRound] = useState(0)
  const [picks, setPicks] = useState<(number | null)[]>(() => Array(n).fill(null))
  const [best, setBest] = useState<number | null>(null)
  const done = round >= n
  const score = picks.reduce<number>(
    (s, p, i) => s + (p === null ? 0 : game.rounds[i].options[p].pts),
    0
  )
  const max = n * 2
  const key = `case-game:${game.id}`

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(key)
      const n = v === null ? NaN : Number(v)
      if (Number.isFinite(n)) setBest(n)
    } catch {
      /* private mode: no saved score */
    }
  }, [key])

  useEffect(() => {
    if (!done) return
    if (best === null || score > best) {
      setBest(score)
      try {
        window.localStorage.setItem(key, String(score))
      } catch {
        /* ignore */
      }
    }
  }, [done, score, best, key])

  const reset = () => {
    setPicks(Array(n).fill(null))
    setRound(0)
  }

  return (
    <div className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8">
      <div className="flex flex-wrap items-center gap-2 text-caption font-semibold">
        <span className="rounded-full bg-signal/10 px-3 py-1 text-signal">{game.type}</span>
        <span className="rounded-full bg-bg px-3 py-1 text-fg-2">{game.minutes} minutes</span>
        {best !== null && (
          <span className="rounded-full bg-leaf-soft px-3 py-1 text-leaf">
            Your best: {best}/{max}
          </span>
        )}
      </div>
      <h3 className="mt-3 text-h3 font-bold tracking-[-0.01em] text-fg">{game.title}</h3>
      <p className="mt-3 rounded-2xl bg-bg p-4 text-body text-fg-2">{game.prompt}</p>
      <details className="mt-3 text-small text-fg-2">
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-fg underline decoration-border-strong underline-offset-4">
          Practice numbers used in this case
        </summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {game.assumptions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </details>

      {/* progress */}
      <div
        className="mt-6 flex items-center gap-2"
        aria-label={`Round ${Math.min(round + 1, n)} of ${n}`}
      >
        {game.rounds.map((_, i) => {
          const p = picks[i]
          const c =
            p === null
              ? i === round
                ? 'bg-signal'
                : 'bg-border'
              : game.rounds[i].options[p].pts === 2
                ? 'bg-leaf'
                : game.rounds[i].options[p].pts === 1
                  ? 'bg-sun'
                  : 'bg-[#E5A3A3]'
          return <span key={i} className={`h-2 flex-1 rounded-full transition-colors ${c}`} />
        })}
        <span className="ml-1 text-caption font-semibold tabular-nums text-fg-2">
          {score}/{max}
        </span>
      </div>

      {game.rounds.map((r, i) => {
        const pick = picks[i]
        return (
          <div key={i} hidden={i !== round} className={i === round ? 'kc-in mt-6' : undefined}>
            <p className="text-caption font-semibold uppercase tracking-[0.08em] text-fg-3">
              Round {i + 1} of {n}
            </p>
            <p className="mt-1 text-body text-fg-2">{r.scene}</p>
            {r.data && (
              <dl className="mt-3 divide-y divide-border overflow-hidden rounded-2xl ring-1 ring-border">
                {r.data.map((d) => (
                  <div
                    key={d.label}
                    className="flex items-baseline justify-between gap-4 bg-bg px-4 py-2.5"
                  >
                    <dt className="text-small text-fg-2">{d.label}</dt>
                    <dd className="text-right text-small font-semibold tabular-nums text-fg">
                      {d.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="mt-4 text-h4 font-bold leading-snug text-fg">{r.q}</p>
            <div className="mt-3 grid gap-2.5">
              {order(game.id, i, r.options.length).map((j) => {
                const o = r.options[j]
                const shown = pick !== null
                const v = VERDICT[o.pts]
                return (
                  <button
                    key={j}
                    type="button"
                    disabled={shown}
                    aria-pressed={pick === j}
                    onClick={() => setPicks((ps) => ps.map((p, k) => (k === i ? j : p)))}
                    className={`min-h-12 rounded-2xl px-4 py-3 text-left text-body ring-1 transition-all ${
                      shown
                        ? `${v.box} ${pick === j ? 'ring-2' : 'opacity-80'}`
                        : 'bg-surface text-fg ring-border hover:-translate-y-0.5 hover:ring-border-strong'
                    }`}
                  >
                    <span className="font-semibold text-fg">{o.text}</span>
                    <span
                      hidden={!shown}
                      className={`mt-1.5 text-small text-fg-2 ${shown ? 'block' : ''}`}
                    >
                      <span className={`font-semibold ${v.tag}`}>
                        {pick === j ? 'Your pick. ' : ''}
                        {v.label}.
                      </span>{' '}
                      {o.why}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                disabled={pick === null}
                onClick={() => setRound(i + 1)}
                className="inline-flex min-h-11 items-center rounded-full bg-fg px-6 text-small font-semibold text-white transition-opacity disabled:opacity-30"
              >
                {i === n - 1 ? 'See my score' : 'Next round'}
              </button>
            </div>
          </div>
        )
      })}

      <div hidden={!done} className={done ? 'lc-pop mt-6' : undefined}>
        <div className="rounded-2xl bg-sun-soft p-5 text-center">
          <p className="text-caption font-semibold uppercase tracking-[0.08em] text-sun-ink">
            Your score
          </p>
          <p className="mt-1 text-[2.5rem] font-bold tabular-nums leading-none text-fg">
            {score}
            <span className="text-h4 text-fg-2">/{max}</span>
          </p>
          <p className="mt-2 text-h4 font-bold text-fg">{grade(score, max).label}</p>
          <p className="mt-1 text-small text-fg-2">{grade(score, max).line}</p>
        </div>
        <div className="mt-4 rounded-2xl bg-leaf-soft p-5">
          <p className="text-caption font-semibold uppercase tracking-[0.08em] text-leaf">
            The 30-second close a strong candidate gives
          </p>
          <p className="mt-2 text-body text-fg">{game.close}</p>
        </div>
        <p className="mt-4 text-body text-fg-2">
          <span className="font-semibold text-fg">What this case teaches:</span> {game.lesson}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-border-strong hover:bg-bg"
          >
            Play again
          </button>
          <Link
            href="/free-mock-interview"
            className="inline-flex min-h-11 items-center rounded-full bg-signal px-5 text-small font-semibold text-white hover:opacity-90"
          >
            Now say it out loud: free {roleName} mock interview
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function CaseGames({ games, roleName }: { games: CaseGame[]; roleName: string }) {
  const [active, setActive] = useState(0)
  return (
    <div className="space-y-4">
      {games.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a case">
          {games.map((g, i) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-small font-semibold ring-1 transition-colors ${
                active === i
                  ? 'bg-fg text-white ring-fg'
                  : 'bg-surface text-fg ring-border hover:bg-sun-soft'
              }`}
            >
              Case {i + 1}: {g.type}
            </button>
          ))}
        </div>
      )}
      {games.map((g, i) => (
        <div key={g.id} hidden={i !== active}>
          <OneCase game={g} roleName={roleName} />
        </div>
      ))}
    </div>
  )
}
