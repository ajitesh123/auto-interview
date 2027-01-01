'use client'

import { useMemo, useRef, useState } from 'react'
import {
  autoTidy,
  openerOf,
  chunksOf,
  NUMBERS,
  verbsFor,
  skipKeyOf,
  weakLeft,
  weakLines,
  withNumber,
  withVerb,
  type Need,
  type Weak,
} from '@/data/resumeGame/fix'
import type { FullResume } from '@/lib/resumeDoc/model'
import { calm, fly, hop, play } from './fx'
import { Card, HearIt, inputCls, linkBtn, primaryBtn, secondaryBtn, tile } from './bits'

function setLine(d: FullResume, w: Weak, line: string | null): FullResume {
  const edit = <T extends { bullets: string[] }>(list: T[]) =>
    list.map((e, i) =>
      i !== w.i
        ? e
        : {
            ...e,
            bullets:
              line === null
                ? e.bullets.filter((_, j) => j !== w.j)
                : e.bullets.map((b, j) => (j === w.j ? line : b)),
          }
    )
  if (w.sec === 'experience') return { ...d, experience: edit(d.experience) }
  if (w.sec === 'projects') return { ...d, projects: edit(d.projects) }
  return { ...d, leadership: edit(d.leadership) }
}
const TITLES: Record<Need, [string, string]> = {
  verb: ['Swap the opener', 'How did you really do it? Tap a stronger first word.'],
  number: ['Number hunt', 'Is there a number hiding in this story?'],
  trim: ['Cut it down', 'This one is long. Tap the parts a recruiter would not miss.'],
}

/** "About 12 a day, 5 days" → 60. For people who do not remember the total. */
function Guess({ onUse }: { onUse: (n: string) => void }) {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const n = Math.round(Number(a) * Number(b))
  return (
    <div className="mt-3 rounded-2xl bg-bg p-4">
      <p className="text-small font-semibold text-fg">Work it out</p>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-small text-fg">
        About
        <input
          aria-label="how many at a time"
          inputMode="decimal"
          className={`${inputCls} !w-24`}
          placeholder="12"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        each time, and I did it
        <input
          aria-label="how many times"
          inputMode="decimal"
          className={`${inputCls} !w-24`}
          placeholder="5"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
        times
        {n > 0 && Number.isFinite(n) && (
          <button type="button" className={secondaryBtn} onClick={() => onUse(String(n))}>
            Use {n.toLocaleString('en-IN')}
          </button>
        )}
      </div>
    </div>
  )
}

export default function FixRound({
  d,
  onChange,
  onNext,
  skipped,
  onSkip,
}: {
  d: FullResume
  onChange: (d: FullResume) => void
  onNext: () => void
  skipped: string[]
  onSkip: (k: string) => void
}) {
  const all = useMemo(() => weakLines(d), [d])
  const left = weakLeft(d, skipped)
  const top = useRef<HTMLDivElement>(null)
  const [fixed, setFixed] = useState(0)
  const [kind, setKind] = useState('')
  const [num, setNum] = useState('')
  const [guess, setGuess] = useState(false)
  const [cut, setCut] = useState<number[]>([])
  const [own, setOwn] = useState<string | null>(null)
  const w = left[0]
  const reset = () => {
    setKind('')
    setNum('')
    setGuess(false)
    setCut([])
    setOwn(null)
    window.requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }))
  }
  const [swap, setSwap] = useState('')
  const save = (line: string | null) => {
    if (line !== null) {
      fly(line)
      hop()
    }
    onChange(setLine(d, w, line))
    setFixed((n) => n + 1)
    reset()
  }

  if (!w) {
    return (
      <div ref={top} className="scroll-mt-60">
        <Card
          label="Polish"
          title={
            fixed
              ? `Done. ${fixed} ${fixed === 1 ? 'fix' : 'fixes'} made.`
              : all.length
                ? 'Nothing left to fix'
                : 'Your lines already look strong'
          }
          tone="bg-leaf-soft"
        >
          <p className="text-body text-fg">
            Every line you kept starts with what you did, or you chose to leave it as it is.
          </p>
          <button type="button" className={`mt-5 ${primaryBtn}`} onClick={onNext}>
            Next: your skills
          </button>
        </Card>
      </div>
    )
  }
  const need = w.needs[0]
  const nk = NUMBERS.find((n) => n.id === kind)
  const next = nk && num.trim() ? withNumber(w.line, nk, num) : ''
  const chunks = need === 'trim' ? chunksOf(w.line) : []
  const kept = chunks
    .filter((_, i) => !cut.includes(i))
    .join(' ')
    .replace(/[,;]\s*$/, '')
  return (
    <div ref={top} className="scroll-mt-60 space-y-4">
      <div className="flex items-center justify-between gap-4 text-small text-fg-2">
        <span>
          {left.length} {left.length === 1 ? 'line' : 'lines'} to go
          {fixed ? `, ${fixed} ${fixed === 1 ? 'fix' : 'fixes'} made` : ''}
        </span>
        <button type="button" className={linkBtn} onClick={onNext}>
          Skip the rest
        </button>
      </div>
      <Card
        key={skipKeyOf(need, w)}
        label={`${TITLES[need][0]}${w.where ? ` · ${w.where}` : ''}`}
        title={TITLES[need][1]}
      >
        <blockquote className="rounded-2xl bg-sun-soft p-4 text-body text-fg" data-rg-line>
          {swap ? (
            <>
              {openerOf(w.line) && <span className="rg-strike mr-1">{openerOf(w.line)}</span>}
              <span className="lc-pop inline-block rounded-md bg-sun px-1.5 font-semibold">
                {swap}
              </span>{' '}
              {w.line.slice(openerOf(w.line).length)}
            </>
          ) : (
            w.line
          )}
        </blockquote>
        {own !== null ? (
          <div className="mt-4">
            <textarea
              aria-label="Your line"
              className={`${inputCls} min-h-28`}
              value={own}
              onChange={(e) => setOwn(e.target.value)}
            />
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                className={primaryBtn}
                disabled={own.trim().split(/\s+/).length < 3}
                onClick={() => save(autoTidy(own))}
              >
                Save
              </button>
              <button type="button" className={linkBtn} onClick={() => setOwn(null)}>
                Back
              </button>
            </div>
          </div>
        ) : need === 'verb' ? (
          <div className="rg-tiles mt-4 grid gap-2">
            {verbsFor(w.line).map((v) => {
              const t = autoTidy(withVerb(w.line, v))
              return (
                <button
                  key={v}
                  type="button"
                  className={tile(false)}
                  disabled={!!swap}
                  onClick={() => {
                    play('swap')
                    if (calm()) return save(t)
                    setSwap(v)
                    window.setTimeout(() => {
                      setSwap('')
                      save(t)
                    }, 620)
                  }}
                >
                  <span className="rounded-md bg-sun px-1.5">{v}</span>
                  <span className="font-normal">{t.slice(v.length)}</span>
                </button>
              )
            })}
          </div>
        ) : need === 'number' ? (
          <div className="mt-4">
            <div
              className="rg-tiles flex flex-wrap gap-2"
              role="group"
              aria-label="What can you count?"
            >
              {NUMBERS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={kind === n.id}
                  className={tile(kind === n.id)}
                  onClick={() => {
                    play('tap')
                    setKind(n.id)
                    setNum('')
                  }}
                >
                  {n.ask}
                </button>
              ))}
            </div>
            {nk && (
              <div className="mt-4">
                <label className="block">
                  <span className="text-small font-semibold text-fg">{nk.ask}</span>
                  <span className="mt-1.5 flex items-center gap-2">
                    <input
                      inputMode={nk.id === 'money' ? 'text' : 'decimal'}
                      className={`${inputCls} !w-40`}
                      placeholder={`e.g. ${nk.eg}`}
                      value={num}
                      onChange={(e) => setNum(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && next) {
                          play('coin')
                          save(next)
                        }
                      }}
                    />
                    <span className="text-small text-fg-2">{nk.unit}</span>
                  </span>
                </label>
                {!guess && nk.id !== 'money' && nk.id !== 'better' && (
                  <button type="button" className={linkBtn} onClick={() => setGuess(true)}>
                    I don’t remember: help me work it out
                  </button>
                )}
                {guess && (
                  <Guess
                    onUse={(n) => {
                      setNum(n)
                      setGuess(false)
                    }}
                  />
                )}
              </div>
            )}
            {next && (
              <div className="mt-4 rounded-2xl bg-leaf-soft p-4" aria-live="polite">
                <p className="text-caption font-semibold text-fg-2">Your line now</p>
                <p className="mt-1 text-body font-medium text-fg">{next}</p>
                <button
                  type="button"
                  className={`mt-3 ${primaryBtn}`}
                  onClick={() => {
                    play('coin')
                    save(next)
                  }}
                >
                  Use this
                </button>
                <HearIt line={next} />
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {chunks.map((c, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={cut.includes(i)}
                  className={`${tile(false)} ${cut.includes(i) ? 'line-through opacity-50' : ''}`}
                  onClick={() => {
                    play('tap')
                    setCut(cut.includes(i) ? cut.filter((x) => x !== i) : [...cut, i])
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`mt-4 ${primaryBtn}`}
              disabled={!cut.length || kept.split(/\s+/).length < 4}
              onClick={() => {
                play('swap')
                save(autoTidy(kept))
              }}
            >
              Keep the rest
            </button>
          </div>
        )}
        {own === null && (
          <div className="mt-4 flex flex-wrap gap-x-4 border-t border-border pt-3">
            <button
              type="button"
              className={linkBtn}
              onClick={() => {
                onSkip(skipKeyOf(need, w))
                reset()
              }}
            >
              {need === 'number' ? 'No number for this one' : 'Keep it as it is'}
            </button>
            <button type="button" className={linkBtn} onClick={() => setOwn(w.line)}>
              Rewrite it myself
            </button>
            <button type="button" className={linkBtn} onClick={() => save(null)}>
              Delete this line
            </button>
          </div>
        )}
      </Card>
    </div>
  )
}
