'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { ResourceSection } from '@/data/freeResources'

/**
 * Search and filter for the free resources library (25 Dec 2026). Every card is in the server HTML;
 * typing or picking a topic only hides the ones that do not match.
 */
export default function ResourceFinder({ sections }: { sections: ResourceSection[] }) {
  const [q, setQ] = useState('')
  const [topic, setTopic] = useState('')
  const [officialOnly, setOfficialOnly] = useState(false)
  const needle = q.trim().toLowerCase()

  const visible = useMemo(() => {
    const m = new Map<string, boolean>()
    for (const s of sections)
      for (const r of s.items) {
        const hay = `${r.title} ${r.publisher} ${r.format} ${r.why} ${s.title}`.toLowerCase()
        m.set(
          s.id + r.url,
          (!topic || topic === s.id) &&
            (!officialOnly || !!r.official) &&
            (!needle || needle.split(/\s+/).every((w) => hay.includes(w)))
        )
      }
    return m
  }, [sections, topic, officialOnly, needle])
  const count = [...visible.values()].filter(Boolean).length
  const chip = (on: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-4 text-small font-semibold ring-1 transition-colors ${
      on ? 'bg-fg text-white ring-fg' : 'bg-surface text-fg ring-border hover:bg-sun-soft'
    }`

  return (
    <div>
      <div className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-7">
        <label htmlFor="res-q" className="text-h4 font-bold text-fg">
          What are you looking for?
        </label>
        <input
          id="res-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try: casebook, resume template, SQL, behavioural"
          className="mt-3 w-full rounded-2xl bg-bg px-4 py-3 text-body text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal"
        />
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Topic">
          <button
            type="button"
            aria-pressed={!topic}
            onClick={() => setTopic('')}
            className={chip(!topic)}
          >
            Everything
          </button>
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={topic === s.id}
              onClick={() => setTopic(topic === s.id ? '' : s.id)}
              className={chip(topic === s.id)}
            >
              {s.title.split(':')[0]}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-small text-fg-2">
            <input
              type="checkbox"
              checked={officialOnly}
              onChange={(e) => setOfficialOnly(e.target.checked)}
              className="h-4 w-4 rounded border-border-strong accent-[#4A6CF7]"
            />
            Only from the original source (employer, school or author)
          </label>
          <p className="text-small font-semibold tabular-nums text-fg" aria-live="polite">
            {count} {count === 1 ? 'resource' : 'resources'}
          </p>
        </div>
      </div>

      <p
        hidden={count > 0}
        className="mt-8 rounded-3xl bg-sun-soft p-6 text-center text-body text-fg"
      >
        Nothing matches that. Try one word, such as “case” or “resume”, or clear the topic.
      </p>

      {sections.map((s) => {
        const any = s.items.some((r) => visible.get(s.id + r.url))
        return (
          <section key={s.id} id={s.id} hidden={!any} className="mt-12 scroll-mt-28">
            <h2 className="text-h3 font-bold tracking-[-0.01em] text-fg">{s.title}</h2>
            <p className="mt-2 max-w-3xl text-body text-fg-2">{s.intro}</p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {s.items.map((r) => {
                const internal = r.url.startsWith('/')
                const cls =
                  'group block rounded-3xl bg-surface p-5 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift'
                const body = (
                  <>
                    <div className="flex flex-wrap items-center gap-2 text-caption font-semibold">
                      <span className="rounded-full bg-bg px-2.5 py-1 text-fg-2">{r.format}</span>
                      {r.official && (
                        <span className="rounded-full bg-leaf-soft px-2.5 py-1 text-leaf">
                          From the source
                        </span>
                      )}
                    </div>
                    <div className="mt-2.5 text-body font-semibold text-fg group-hover:underline">
                      {r.title}
                      {!internal && <span aria-hidden="true"> ↗</span>}
                    </div>
                    <p className="mt-1 text-small text-fg-2">{r.why}</p>
                    <p className="mt-2 text-caption text-fg-3">{r.publisher}</p>
                  </>
                )
                return (
                  <div key={r.url} hidden={!visible.get(s.id + r.url)}>
                    {internal ? (
                      <Link href={r.url} className={cls}>
                        {body}
                      </Link>
                    ) : (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className={cls}>
                        {body}
                      </a>
                    )}
                  </div>
                )
              })}
            </div>
            {s.ours && (
              <div className="mt-4 flex flex-wrap gap-2">
                {s.ours.map((o) => (
                  <Link
                    key={o.href}
                    href={o.href}
                    className="inline-flex min-h-11 items-center rounded-full bg-sun-soft px-4 text-small font-semibold text-fg hover:bg-sun/40"
                  >
                    {o.label} →
                  </Link>
                ))}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
