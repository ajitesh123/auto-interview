'use client'

import { useState, type Ref } from 'react'
import { bestOf, clock, met, TYPED_WPM, type Counts, type FixId } from '@/data/speakWarmup/analyse'
import { DARK, PRIMARY, SECONDARY } from './ui'

const TIP: Partial<Record<FixId, string>> = {
  short: 'say a bit more, with one example',
  long: 'make answers shorter',
  we: 'say “I” for your own part',
  action: 'say what you did',
  result: 'finish with the result',
  number: 'add one number',
  fillers: 'swap filler words for a pause',
  fast: 'slow down a little',
  slow: 'close the long gaps',
  setup: 'set the scene and the goal first',
}

const lengthOf = (c: Counts) =>
  c.seconds !== null ? clock(c.seconds) : `about ${clock((c.words / TYPED_WPM) * 60)}`

/** The thing to fix that came up most often in the best tries */
function commonFix(best: (Counts | null)[]) {
  const n = new Map<FixId, number>()
  for (const b of best) if (b && TIP[b.fix]) n.set(b.fix, (n.get(b.fix) ?? 0) + 1)
  const top = [...n].sort((a, b) => b[1] - a[1])[0]
  return top ? TIP[top[0]] : null
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    /* older phones and in-app browsers */
  }
  const box = document.createElement('textarea')
  box.value = text
  box.style.position = 'fixed'
  box.style.opacity = '0'
  document.body.appendChild(box)
  box.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  box.remove()
  return ok
}

export default function RoundDone({
  role,
  round,
  questions,
  tries,
  hasNext,
  onNext,
  onAgain,
  voiceHref,
  headingRef,
}: {
  role: string
  round: number
  questions: string[]
  tries: Counts[][]
  hasNext: boolean
  onNext: () => void
  onAgain: () => void
  voiceHref: string
  headingRef: Ref<HTMLHeadingElement>
}) {
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null)
  const best = questions.map((_, k) => {
    const t = tries[k] ?? []
    const b = bestOf(t)
    return b < 0 ? null : t[b]
  })
  const answered = best.filter(Boolean).length
  const tip = commonFix(best)

  const line = (b: Counts, k: number) =>
    `${met(b)} of ${b.checks.length} checks met, ${lengthOf(b)}, filler words: ${b.fillers}${
      (tries[k]?.length ?? 0) > 1 ? `, best of ${tries[k].length} tries` : ''
    }`

  const summary = [
    `Say it out loud: ${role}, round ${round}`,
    ...questions.map((q, k) => {
      const b = best[k]
      return `${k + 1}. ${q}\n   ${b ? line(b, k) : 'Skipped'}`
    }),
    tip ? `Work on next: ${tip}` : '',
    'https://www.autointerviewai.com/free-mock-interview',
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <div className="lc-rise mt-6">
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="scroll-mt-28 text-h3 font-bold text-fg outline-none"
      >
        Round done: {answered} of {questions.length} answered
      </h3>
      {tip && (
        <div className="mt-3 rounded-2xl bg-sun-soft p-4">
          <p className="text-caption font-semibold text-sun-ink">Came up most often</p>
          <p className="mt-1 text-h4 font-semibold text-fg">Next time, {tip}.</p>
        </div>
      )}
      <ol className="mt-3 space-y-2">
        {questions.map((q, k) => {
          const b = best[k]
          return (
            <li key={q} className="rounded-2xl bg-bg px-4 py-3">
              <p className="text-small font-semibold leading-snug text-fg">
                {k + 1}. {q}
              </p>
              <p className="mt-1 text-small tabular-nums text-fg-2">{b ? line(b, k) : 'Skipped'}</p>
            </li>
          )
        })}
      </ol>
      <p className="mt-2 text-caption text-fg-2">
        Checks are simple counts: length, pace, filler words, a number, your part, a result. They do
        not say if an answer is right.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {hasNext && (
          <button type="button" onClick={onNext} className={PRIMARY}>
            Next 5 questions
          </button>
        )}
        <button type="button" onClick={onAgain} className={hasNext ? SECONDARY : PRIMARY}>
          Do this round again
        </button>
        <button
          type="button"
          onClick={async () => setCopied((await copyText(summary)) ? 'yes' : 'no')}
          className={SECONDARY}
        >
          {copied === 'yes' ? 'Copied' : 'Copy my summary'}
        </button>
      </div>
      <p role="status" className="text-small text-fg-2">
        {copied === 'yes' && <span className="mt-2 block">Summary copied. Paste it anywhere.</span>}
        {copied === 'no' && <span className="mt-2 block">Copy did not work in this browser.</span>}
      </p>

      <div className="mt-5 rounded-2xl bg-signal-tint p-4">
        <p className="text-small text-fg">
          Next step: a voice interviewer who asks follow-up questions. It may ask you to sign in.
        </p>
        <a href={voiceHref} className={`${DARK} mt-3`}>
          Go to the voice interview
        </a>
      </div>
    </div>
  )
}
