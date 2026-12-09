'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { PathStep } from './crackPath'

// The role's whole path in one strip. Server-rendered (all steps and links are in the HTML);
// the browser only remembers which steps are ticked on this device.

const TONES = ['bg-sun-soft', 'bg-signal-tint', 'bg-leaf-soft', 'bg-surface ring-1 ring-border']

export default function CrackPath({
  slug,
  shortName,
  steps,
}: {
  slug: string
  shortName: string
  steps: PathStep[]
}) {
  const key = `path:${slug}`
  const [done, setDone] = useState<string[]>([])
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '[]')
      if (Array.isArray(v)) setDone(v)
    } catch {
      /* progress is a convenience only */
    }
  }, [key])
  const toggle = (id: string) =>
    setDone((p) => {
      const next = p.includes(id) ? p.filter((x) => x !== id) : [...p, id]
      try {
        localStorage.setItem(key, JSON.stringify(next))
      } catch {
        /* private mode */
      }
      return next
    })
  const count = steps.filter((s) => done.includes(s.id)).length
  const nextId = steps.find((s) => !done.includes(s.id))?.id

  return (
    <section
      id="path"
      aria-labelledby="path-t"
      className="mt-12 scroll-mt-28 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-small font-semibold text-signal-strong">
            Your path · {steps.length} steps · everything on this site, in order
          </p>
          <h2 id="path-t" className="mt-2 text-h2 font-bold leading-tight text-fg">
            Crack the {shortName} interview, step by step
          </h2>
        </div>
        <div className="w-full max-w-[260px]">
          <div className="flex items-baseline justify-between text-caption font-semibold text-fg-2">
            <span>Your progress</span>
            <span className="tabular-nums">
              {count} of {steps.length} done
            </span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-leaf transition-[width] duration-slow ease-out"
              style={{ width: `${(count / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, i) => {
          const on = done.includes(s.id)
          const isNext = s.id === nextId
          const ext = s.href.startsWith('/')
          const inner = (
            <>
              <span className="flex items-center justify-between gap-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-small font-bold ${
                    on ? 'bg-leaf text-white' : 'bg-fg text-bg'
                  }`}
                >
                  {on ? '✓' : i + 1}
                </span>
                <span className="text-caption font-semibold text-fg-2">{s.time}</span>
              </span>
              <span className="mt-3 block text-body font-bold leading-snug text-fg">{s.title}</span>
              <span className="mt-1.5 line-clamp-2 block text-small leading-snug text-fg-2">
                {s.line}
              </span>
            </>
          )
          const cls = `block rounded-t-3xl p-4 pb-3 ${TONES[i % TONES.length]}`
          return (
            <li
              key={s.id}
              className={`lc-rise flex flex-col overflow-hidden rounded-3xl transition-transform duration-base hover:-translate-y-1 ${
                isNext ? 'ring-2 ring-signal' : ''
              } ${TONES[i % TONES.length]}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {ext ? (
                <Link href={s.href} className={`${cls} flex-1`}>
                  {inner}
                </Link>
              ) : (
                <a href={s.href} className={`${cls} flex-1`}>
                  {inner}
                </a>
              )}
              <label className="flex min-h-11 cursor-pointer items-center gap-2 px-4 pb-3 text-caption font-semibold text-fg-2">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggle(s.id)}
                  className="h-4 w-4 rounded accent-leaf"
                />
                {on ? 'Done' : isNext ? 'Up next · tick when done' : 'Mark as done'}
              </label>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
