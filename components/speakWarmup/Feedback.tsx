'use client'

import { useState, type ReactNode, type Ref } from 'react'
import Link from 'next/link'
import { compare, type Analysis, type CompareRow, type Counts } from '@/data/speakWarmup/analyse'

const STAR: [keyof NonNullable<Counts['star']>, string][] = [
  ['situation', 'Situation'],
  ['task', 'Task'],
  ['action', 'Action'],
  ['result', 'Result'],
]
const changeText = (r: CompareRow) =>
  r.change === 'better'
    ? 'Better'
    : r.change === 'worse'
      ? 'Slipped'
      : r.ok
        ? 'Both good'
        : r.before === r.after
          ? 'Same'
          : 'Similar'

/** What the rules found in one answer. Counts, not a mark. */
export default function Feedback({
  a,
  previous,
  attempt,
  listenFor,
  guide,
  headingRef,
  children,
}: {
  a: Analysis
  previous: Counts | null
  attempt: number
  listenFor: string[]
  guide: string
  headingRef: Ref<HTMLHeadingElement>
  /** Playback, then the try-again and next buttons */
  children: ReactNode
}) {
  const [ticks, setTicks] = useState<boolean[]>([])
  const rows = previous ? compare(previous, a) : []
  const better = rows.filter((r) => r.change === 'better').length
  const slipped = rows.filter((r) => r.change === 'worse').length

  return (
    <div className="lc-rise mt-5">
      <h4
        ref={headingRef}
        tabIndex={-1}
        className="scroll-mt-28 text-body font-semibold text-fg outline-none"
      >
        {attempt > 1 ? `Try ${attempt}: what we counted` : 'What we counted'}
      </h4>

      <div className={`mt-3 grid gap-3 ${a.good ? 'sm:grid-cols-2' : ''}`}>
        {a.good && (
          <div className="rounded-2xl bg-leaf-soft p-4">
            <p className="text-caption font-semibold text-leaf-ink">Went well</p>
            <p className="mt-1 text-body leading-snug text-fg">{a.good}</p>
          </div>
        )}
        <div className="rounded-2xl bg-sun-soft p-4">
          <p className="text-caption font-semibold text-sun-ink">
            {a.fix === 'none' ? 'Next' : 'Fix this first'}
          </p>
          <p className="mt-1 text-h4 font-semibold text-fg">{a.fixTitle}</p>
          <p className="mt-1 text-small text-fg-2">{a.fixBody}</p>
        </div>
      </div>

      {rows.length > 0 && (
        <div className="mt-3 rounded-2xl bg-signal-tint p-4">
          <p className="text-small font-semibold text-signal-ink">
            {better
              ? `Better than your last try on ${better} ${better === 1 ? 'count' : 'counts'}`
              : 'Compared with your last try'}
            {slipped ? `, slipped on ${slipped}` : ''}
          </p>
          <table className="mt-2 w-full text-left text-small">
            <thead className="sr-only">
              <tr>
                <th scope="col">Count</th>
                <th scope="col">Last try</th>
                <th scope="col">This try</th>
                <th scope="col">Change</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-border align-top">
                  <th scope="row" className="py-2 pr-2 font-medium text-fg">
                    {r.label}
                  </th>
                  <td className="py-2 pr-2 tabular-nums text-fg-2">{r.before}</td>
                  <td className="py-2 pr-2 font-semibold tabular-nums text-fg">{r.after}</td>
                  <td
                    className={`py-2 text-right text-caption font-semibold ${
                      r.change === 'better'
                        ? 'text-leaf-ink'
                        : r.change === 'worse'
                          ? 'text-sun-ink'
                          : 'text-fg-2'
                    }`}
                  >
                    {changeText(r)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {rows.length === 0 && (
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {a.checks.map((c) => (
            <li key={c.id} className="rounded-2xl bg-bg px-4 py-3">
              <p className="text-caption text-fg-2">{c.label}</p>
              <p className="mt-0.5 text-body font-semibold tabular-nums text-fg">
                {c.value}
                {c.ok && (
                  <span className="ml-1.5 text-leaf-ink">
                    <span aria-hidden="true">✓</span>
                    <span className="sr-only"> on target</span>
                  </span>
                )}
              </p>
            </li>
          ))}
        </ul>
      )}

      {a.star && (
        <div className="mt-3">
          <p className="text-small text-fg-2">
            Story parts we found signs of (we only look for words that usually mark each part):
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {STAR.map(([k, label]) => (
              <li
                key={k}
                className={`inline-flex min-h-8 items-center rounded-full px-3 text-caption font-semibold ${
                  a.star?.[k] ? 'bg-leaf-soft text-leaf-ink' : 'bg-muted text-fg-2'
                }`}
              >
                {label}: {a.star?.[k] ? 'found' : 'not found'}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">{children}</div>

      <div className="mt-6 border-t border-border pt-5">
        <p className="text-small font-semibold text-fg">
          Now you check it. Tick what your answer covered:
        </p>
        <ul className="mt-2 space-y-2">
          {listenFor.map((c, k) => (
            <li key={c}>
              <label
                className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-2xl p-3 text-small leading-snug text-fg ring-1 transition-colors duration-fast ${
                  ticks[k] ? 'bg-leaf-soft ring-leaf' : 'bg-surface ring-border'
                }`}
              >
                <input
                  type="checkbox"
                  checked={Boolean(ticks[k])}
                  onChange={() =>
                    setTicks(listenFor.map((_, j) => (j === k) !== Boolean(ticks[j])))
                  }
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[rgb(var(--leaf))]"
                />
                <span>{c}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-small text-fg-2">
          These are the points interviewers listen for, from{' '}
          <Link
            href={guide}
            className="font-semibold text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal"
          >
            the question guide
          </Link>
          .
        </p>
      </div>

      <details className="group mt-4 rounded-2xl ring-1 ring-border" open>
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-small font-semibold text-fg [&::-webkit-details-marker]:hidden">
          Your words{a.fillers > 0 ? ', filler words marked' : ''}
          <span aria-hidden="true" className="transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="px-4 pb-4">
          <p className="whitespace-pre-wrap break-words text-body leading-relaxed text-fg">
            {a.segments.map((s, k) =>
              s.filler ? (
                <mark key={k} className="rounded-md bg-sun px-1 text-fg">
                  {s.text}
                </mark>
              ) : (
                <span key={k}>{s.text}</span>
              )
            )}
          </p>
          {a.fillerList.length > 0 && (
            <p className="mt-3 text-small text-fg-2">
              {a.fillerList.map((f) => `${f.label}: ${f.count}`).join(' · ')}
            </p>
          )}
          <p className="mt-2 text-caption text-fg-2">
            {a.seconds !== null
              ? 'Speech-to-text makes mistakes and often leaves out “um” and “uh”, so the real count may be higher. '
              : ''}
            “Like” is counted only where it clearly adds nothing.
          </p>
        </div>
      </details>
    </div>
  )
}
