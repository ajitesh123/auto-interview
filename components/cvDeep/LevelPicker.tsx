'use client'

import { useState } from 'react'
import type { CvDeep } from '@/data/cvDeep/types'

/**
 * "Which one are you?" picker: three sample resume tops (made-up numbers in [brackets]).
 * All three panels are in the server HTML; the buttons only toggle which one shows.
 */
export default function LevelPicker({ levels, role }: { levels: CvDeep['levels']; role: string }) {
  const [active, setActive] = useState(levels[1]?.id ?? levels[0].id)
  const [copied, setCopied] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(id)
      setTimeout(() => setCopied(null), 1600)
    } catch {
      setFailed(true) // clipboard blocked: the text is on the page to select by hand
    }
  }
  return (
    <div className="lc-rise rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-7">
      <p className="text-small font-semibold text-signal-strong">Try it · pick your level</p>
      <h2 className="mt-1 text-h4 font-bold text-fg">{role} resume examples by level</h2>
      <p className="mt-1 text-small text-fg-2">
        What the top of your resume should say. Pick the one closest to you.
      </p>
      <div role="group" aria-label="Experience level" className="mt-4 flex flex-wrap gap-2">
        {levels.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={active === l.id}
            aria-controls={`panel-${l.id}`}
            onClick={() => setActive(l.id)}
            className={`min-h-11 rounded-full px-4 text-small font-semibold transition-colors duration-fast ${
              active === l.id
                ? 'bg-signal text-white'
                : 'bg-muted text-fg-2 hover:bg-signal-tint hover:text-fg'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
      {levels.map((l) => {
        const text = [
          l.headline,
          l.summary,
          ...l.bullets.map((b) => `• ${b}`),
          `Skills: ${l.skills}`,
        ].join('\n')
        return (
          <div
            key={l.id}
            id={`panel-${l.id}`}
            aria-label={`${l.label} example`}
            hidden={active !== l.id}
            className="mt-5"
          >
            <p className="text-caption text-fg-3">{l.who}</p>
            <div className="mt-2 rounded-2xl bg-bg p-4 ring-1 ring-border md:p-5">
              <p className="text-small font-bold text-fg">{l.headline}</p>
              <p className="mt-2 text-small leading-relaxed text-fg-2">{l.summary}</p>
              <ul className="mt-3 space-y-2">
                {l.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-small leading-relaxed text-fg">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                    />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-caption text-fg-3">
                <span className="font-semibold text-fg-2">Skills line: </span>
                {l.skills}
              </p>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-caption text-fg-3" aria-live="polite">
                {copied === l.id
                  ? 'Copied. Paste it into your resume and swap in your numbers.'
                  : failed
                    ? 'Copy is blocked here: select the text above instead.'
                    : 'Made-up numbers in [brackets]: swap in your own.'}
              </p>
              <button
                type="button"
                onClick={() => copy(l.id, text)}
                className="min-h-11 rounded-full bg-sun px-4 text-small font-semibold text-fg transition-transform duration-fast hover:-translate-y-0.5"
              >
                Copy this block
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
