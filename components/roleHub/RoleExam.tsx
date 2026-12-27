'use client'

// Role exam + "your prep" board on a role guide. No AI, no login: progress lives in this browser
// (localStorage, every read and write in try/catch). Every question, option and explanation is in
// the server-rendered HTML; this file only records clicks and works out the score.

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

export interface ExamItem {
  q: string
  options: string[]
  answer: number
  why: string
  concept: string
  group: string
  groupLabel: string
}

interface Props {
  slug: string
  roleName: string
  items: ExamItem[]
  caseIds: string[]
  pathTotal: number
  conceptsHref: string
  passMark: number
}

const get = (k: string): string | null => {
  try {
    return localStorage.getItem(k)
  } catch {
    return null
  }
}
const set = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v)
  } catch {
    /* storage blocked: the exam still works for this visit */
  }
}
const list = (k: string): unknown[] => {
  try {
    const v = JSON.parse(get(k) || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

export default function RoleExam({
  slug,
  roleName,
  items,
  caseIds,
  pathTotal,
  conceptsHref,
  passMark,
}: Props) {
  const total = items.length
  const [picks, setPicks] = useState<(number | null)[]>(() => items.map(() => null))
  const [best, setBest] = useState<number | null>(null)
  const [board, setBoard] = useState({ path: 0, cases: 0, explained: 0 })
  const [done, setDone] = useState(false)

  const examKey = `exam:${slug}`

  useEffect(() => {
    const b = Number(get(examKey))
    setBest(Number.isFinite(b) && b > 0 ? Math.min(b, total) : null)
    setBoard({
      path: Math.min(list(`path:${slug}`).length, pathTotal),
      cases: caseIds.filter((id) => {
        const v = Number(get(`case-game:${id}`))
        return Number.isFinite(v) && v > 0
      }).length,
      explained: list(`concepts:${slug}`).length,
    })
  }, [examKey, slug, caseIds, pathTotal, total])

  const answered = picks.filter((p) => p !== null).length
  const score = picks.reduce<number>((s, p, i) => (p === items[i].answer ? s + 1 : s), 0)

  // Weak areas: groups with at least one wrong answer, worst first.
  const weak = useMemo(() => {
    const m = new Map<string, { label: string; wrong: number; concept: string }>()
    picks.forEach((p, i) => {
      if (p === null || p === items[i].answer) return
      const it = items[i]
      const cur = m.get(it.group) || { label: it.groupLabel, wrong: 0, concept: it.concept }
      cur.wrong += 1
      m.set(it.group, cur)
    })
    return [...m.values()].sort((a, b) => b.wrong - a.wrong)
  }, [picks, items])

  const finish = () => {
    setDone(true)
    if (best === null || score > best) {
      set(examKey, String(score))
      setBest(score)
    }
  }
  const restart = () => {
    setPicks(items.map(() => null))
    setDone(false)
  }

  const passed = score >= passMark
  const passedBefore = best !== null && best >= passMark
  const allCases = caseIds.length > 0 && board.cases >= caseIds.length

  const tiles = [
    { label: 'Path steps done', value: `${board.path} of ${pathTotal}`, href: '#path' },
    {
      label: 'Cases played',
      value: `${board.cases} of ${caseIds.length}`,
      href: '#play-a-case',
    },
    { label: 'Concepts you can explain', value: String(board.explained), href: conceptsHref },
    {
      label: 'Exam best',
      value: best === null ? 'Not taken' : `${best} of ${total}`,
      href: '#role-exam',
      badge: passedBefore,
    },
  ]

  return (
    <div data-lcm-skip>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((t) => (
          <a
            key={t.label}
            href={t.href}
            className="flex min-h-24 flex-col justify-between rounded-3xl bg-surface p-4 shadow-lift ring-1 ring-border transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
          >
            <span className="text-caption font-semibold text-fg-2">{t.label}</span>
            <span className="mt-2 flex items-center gap-2 text-h3 font-bold text-fg">
              {t.value}
              {t.badge && (
                <span className="rounded-full bg-leaf-soft px-2.5 py-1 text-caption font-semibold text-fg">
                  Passed
                </span>
              )}
            </span>
          </a>
        ))}
      </div>
      <p className="mt-2 text-caption text-fg-3">Saved in this browser only. No login.</p>

      <ol className="mt-8 space-y-4">
        {items.map((it, i) => {
          const pick = picks[i]
          const got = pick !== null
          return (
            <li
              key={it.q}
              className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-6"
            >
              <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
                Question {i + 1} of {total} · {it.groupLabel}
              </p>
              <p className="mt-2 text-body font-semibold text-fg">{it.q}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {it.options.map((o, j) => {
                  const right = j === it.answer
                  const mine = pick === j
                  const tone = !got
                    ? 'bg-bg ring-border hover:ring-signal'
                    : right
                      ? 'bg-leaf-soft ring-leaf'
                      : mine
                        ? 'bg-sun-soft ring-sun'
                        : 'bg-bg ring-border opacity-70'
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={got || done}
                      aria-pressed={mine}
                      onClick={() =>
                        setPicks((cur) => cur.map((v, k) => (k === i && v === null ? j : v)))
                      }
                      className={`flex min-h-11 items-center rounded-2xl px-4 py-2 text-left text-small font-medium text-fg ring-1 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal ${tone}`}
                    >
                      {o}
                      {got && right && <span className="ml-auto pl-2 text-caption">Right</span>}
                      {got && mine && !right && (
                        <span className="ml-auto pl-2 text-caption">Your pick</span>
                      )}
                    </button>
                  )
                })}
              </div>
              <p hidden={!got} className="mt-3 rounded-2xl bg-bg p-3 text-small text-fg-2">
                <span className="font-semibold text-fg">Why: </span>
                {it.why}
              </p>
            </li>
          )
        })}
      </ol>

      <div className="mt-6 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8">
        {!done ? (
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-body text-fg-2">
              {answered} of {total} answered. Pass mark: {passMark} of {total}.
            </p>
            <button
              type="button"
              disabled={answered < total}
              onClick={finish}
              className="inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-small font-semibold text-bg transition disabled:opacity-40"
            >
              {answered < total ? `Answer all ${total} to see your score` : 'See my score'}
            </button>
          </div>
        ) : (
          <div>
            <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
              Your {roleName} exam
            </p>
            <p className="mt-2 text-h2 font-bold text-fg">
              {score} of {total}. {passed ? 'Passed.' : 'Not yet.'}
            </p>
            <p className="mt-2 text-body text-fg-2">
              {passed
                ? `You know the ideas ${roleName} interviewers test. Now practise saying them out loud.`
                : `You need ${passMark} to pass. Read the ideas you missed, then try again.`}
            </p>
            {weak.length > 0 && (
              <div className="mt-4">
                <p className="text-small font-semibold text-fg">Work on these first</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {weak.map((w) => (
                    <li key={w.label}>
                      <Link
                        href={`${conceptsHref}#c-${w.concept}`}
                        className="inline-flex min-h-11 items-center rounded-full bg-sun-soft px-4 text-small font-semibold text-fg"
                      >
                        {w.label} · {w.wrong} missed
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              {passed && !allCases && caseIds.length > 0 && (
                <a
                  href="#play-a-case"
                  className="inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-small font-semibold text-bg"
                >
                  Next: play the cases →
                </a>
              )}
              {passed && (
                <Link
                  href="/free-mock-interview"
                  className={`inline-flex min-h-11 items-center rounded-full px-5 text-small font-semibold ${allCases || caseIds.length === 0 ? 'bg-fg text-bg' : 'bg-bg text-fg ring-1 ring-border'}`}
                >
                  Free mock interview, out loud →
                </Link>
              )}
              {!passed && (
                <Link
                  href={conceptsHref}
                  className="inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-small font-semibold text-bg"
                >
                  Read the {roleName} concepts →
                </Link>
              )}
              <button
                type="button"
                onClick={restart}
                className="inline-flex min-h-11 items-center rounded-full bg-bg px-5 text-small font-semibold text-fg ring-1 ring-border"
              >
                Take it again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
