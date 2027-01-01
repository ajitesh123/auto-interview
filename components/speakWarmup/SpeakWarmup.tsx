'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  analyse,
  clock,
  countsOf,
  TARGET,
  type Analysis,
  type Counts,
} from '@/data/speakWarmup/analyse'
import type { SpeakRole } from '@/data/speakWarmup/questions'
import Feedback from './Feedback'
import RoundDone from './RoundDone'
import { DARK, PRIMARY, SECONDARY, TEXT_BUTTON } from './ui'
import { phoneKind, useSpeech, type SpeechDone, type SpeechProblem } from './useSpeech'
import { useRecorder } from './useRecorder'

/**
 * "Say it out loud": five real questions, answered by voice or by typing, with feedback from fixed
 * rules (data/speakWarmup/analyse.ts). No sign-in, no AI, nothing sent to us. Saved on the device:
 * role, place in the round and the counts. Never the person's words or voice.
 */

const KEY = 'speak-warmup-v1'
const ROUND = 5
const BAR_MAX = 150 // seconds shown on the timer bar

const ACCENTS = [
  { id: 'en-IN', label: 'Indian' },
  { id: 'en-US', label: 'US' },
  { id: 'en-GB', label: 'UK' },
]

const PROBLEM: Record<SpeechProblem | 'unsupported', string> = {
  unsupported:
    'This browser cannot turn speech into text. Type your answer here and you get the same feedback. To speak, open this page in Chrome, Edge or Safari.',
  refused:
    'The microphone is blocked for this page. Type your answer here instead. To speak, allow the microphone in your browser’s site settings, then tap “Try the microphone again”.',
  'no-mic': 'We could not find a microphone. Type your answer here instead.',
  network:
    'Speech-to-text lost its connection. Your words so far are kept below. Finish by typing, or try the microphone again.',
  language:
    'This browser cannot listen in the accent you picked. Choose another one above, or type your answer.',
  failed: 'The microphone did not start. Type your answer here, or try the microphone again.',
}

type Stage = 'ask' | 'type' | 'feedback' | 'done'

interface Place {
  slug: string
  set: number // which five
  i: number // which of the five
  tries: Counts[][]
  done: boolean
}

const fresh = (slug: string, set = 0): Place => ({ slug, set, i: 0, tries: [], done: false })

/** Anything may be in storage: an old version, or a half-written value */
function isCounts(c: unknown): c is Counts {
  const x = c as Counts
  return (
    Boolean(x) &&
    typeof x === 'object' &&
    typeof x.words === 'number' &&
    typeof x.fillers === 'number' &&
    (x.seconds === null || typeof x.seconds === 'number') &&
    typeof x.fix === 'string' &&
    Array.isArray(x.checks) &&
    x.checks.length > 0 &&
    x.checks.every((k) => k && typeof k.label === 'string' && typeof k.value === 'string')
  )
}

function load(roles: SpeakRole[]): { place: Place; lang: string } | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null')
    const role = roles.find((r) => r.slug === v?.slug)
    if (!role) return null
    const sets = Math.floor(role.questions.length / ROUND)
    const set = Number.isInteger(v.set) && v.set >= 0 && v.set < sets ? v.set : 0
    const i = Number.isInteger(v.i) && v.i >= 0 && v.i < ROUND ? v.i : 0
    const tries = Array.from({ length: ROUND }, (_, k) =>
      // The guides change: drop a try if its place now holds another question
      v.asked?.[k] === role.questions[set * ROUND + k].q && Array.isArray(v.tries?.[k])
        ? v.tries[k].filter(isCounts).slice(-10)
        : []
    )
    const lang = ACCENTS.some((a) => a.id === v.lang) ? v.lang : 'en-IN'
    return { place: { slug: role.slug, set, i, tries, done: v.done === true }, lang }
  } catch {
    return null
  }
}

export default function SpeakWarmup({
  roles,
  voiceHref = '#mock',
}: {
  roles: SpeakRole[]
  /** Where the full voice interview is */
  voiceHref?: string
}) {
  const [place, setPlace] = useState<Place>(() => fresh(roles[0].slug))
  const [lang, setLang] = useState('en-IN')
  const [ready, setReady] = useState(false)
  const [stage, setStage] = useState<Stage>('ask')
  const [typed, setTyped] = useState('')
  const [problem, setProblem] = useState<SpeechProblem | 'unsupported' | null>(null)
  const [silent, setSilent] = useState(false)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [say, setSay] = useState('') // for screen readers
  const [record, setRecord] = useState(false)
  const [phone, setPhone] = useState(false)

  const role = roles.find((r) => r.slug === place.slug) ?? roles[0]
  const questions = role.questions.slice(place.set * ROUND, place.set * ROUND + ROUND)
  const card = questions[place.i]
  const sets = Math.floor(role.questions.length / ROUND)
  const tries = place.tries[place.i] ?? []

  const recorder = useRecorder()
  const heading = useRef<HTMLHeadingElement>(null)
  const result = useRef<HTMLHeadingElement>(null)
  const box = useRef<HTMLTextAreaElement>(null)
  const stopButton = useRef<HTMLButtonElement>(null)
  const focusNext = useRef<'heading' | 'result' | 'box' | null>(null)

  /* ---- saved progress ---- */
  useEffect(() => {
    const saved = load(roles)
    if (saved) {
      setPlace(saved.place)
      setLang(saved.lang)
      if (saved.place.done) setStage('done')
    }
    setPhone(phoneKind() !== null)
    setReady(true)
  }, [roles])

  useEffect(() => {
    if (!ready) return
    const asked = roles
      .find((r) => r.slug === place.slug)
      ?.questions.slice(place.set * ROUND, place.set * ROUND + ROUND)
      .map((q) => q.q)
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...place, lang, asked }))
    } catch {
      /* private mode or full storage: the warm-up still works */
    }
  }, [place, lang, ready, roles])

  /* ---- move the focus to what just changed ---- */
  useEffect(() => {
    const to = focusNext.current
    focusNext.current = null
    if (to === 'heading') heading.current?.focus()
    if (to === 'result') result.current?.focus()
    if (to === 'box') box.current?.focus()
  })

  const showFeedback = (text: string, seconds: number | null) => {
    const a = analyse(text, { kind: card.kind, seconds })
    setAnalysis(a)
    setPlace((p) => {
      const next = Array.from({ length: ROUND }, (_, k) => p.tries[k] ?? [])
      next[p.i] = [...next[p.i], countsOf(a)].slice(-10)
      return { ...p, tries: next }
    })
    setStage('feedback')
    setSay('Feedback is ready.')
    focusNext.current = 'result'
  }

  const onSpeechDone = (r: SpeechDone) => {
    recorder.stop()
    if (r.problem) {
      setProblem(r.problem)
      setTyped(r.text)
      setStage('type')
      focusNext.current = 'box'
      return
    }
    if (!r.text.trim()) {
      setSilent(true)
      setSay('We did not hear any words.')
      return
    }
    showFeedback(r.text, r.seconds)
  }

  const speech = useSpeech(lang, onSpeechDone)
  const busy = speech.status !== 'idle'

  useEffect(() => {
    if (speech.supported === false) {
      setProblem('unsupported')
      setStage((s) => (s === 'ask' ? 'type' : s))
    }
  }, [speech.supported])

  /* The start button is gone once we listen: put keyboard users on Stop */
  useEffect(() => {
    if (speech.status === 'listening') stopButton.current?.focus({ preventScroll: true })
  }, [speech.status])

  /* ---- spoken status ---- */
  const mark = speech.seconds >= TARGET.max ? 2 : speech.seconds >= TARGET.min ? 1 : 0
  useEffect(() => {
    if (speech.status === 'starting') setSay('Starting the microphone.')
    else if (speech.status === 'listening')
      setSay(
        mark === 2
          ? 'Two minutes. Finish your point.'
          : mark === 1
            ? 'One minute. You can finish any time now.'
            : 'Listening.'
      )
  }, [speech.status, mark])

  const clearCard = useCallback(() => {
    speech.cancel()
    recorder.clear()
    setAnalysis(null)
    setTyped('')
    setSilent(false)
    setProblem((p) => (p === 'unsupported' ? p : null))
    setSay('')
  }, [speech, recorder])

  const firstStage: Stage = speech.supported === false ? 'type' : 'ask'

  const startSpeaking = () => {
    clearCard()
    setStage('ask')
    speech.start()
    if (record && !phone) recorder.start()
  }

  const startTyping = () => {
    speech.cancel()
    recorder.clear()
    setSilent(false)
    setStage('type')
    focusNext.current = 'box'
  }

  const again = () => {
    const wasTyped = analysis?.seconds === null
    if (wasTyped || speech.supported === false) {
      const keep = typed
      clearCard()
      setTyped(keep)
      setStage('type')
      focusNext.current = 'box'
    } else startSpeaking()
  }

  const goTo = (p: Place) => {
    clearCard()
    setPlace(p)
    setStage(p.done ? 'done' : firstStage)
    focusNext.current = p.done ? 'result' : 'heading'
  }
  const next = () =>
    goTo(place.i + 1 < ROUND ? { ...place, i: place.i + 1 } : { ...place, done: true })

  const last = tries[tries.length - 1]
  const micAgain = problem && problem !== 'unsupported' && problem !== 'no-mic'

  return (
    <div className="relative" data-lcm-skip>
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-2.5 rotate-[0.8deg] rounded-3xl bg-sun"
      />
      <div className="relative rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-7">
        <p role="status" aria-live="polite" className="sr-only">
          {say}
        </p>

        <div className="grid grid-cols-[3fr_2fr] gap-3">
          <label className="block text-small font-semibold text-fg">
            Role
            <select
              value={place.slug}
              disabled={busy}
              onChange={(e) => {
                clearCard()
                setPlace(fresh(e.target.value))
                setStage(firstStage)
              }}
              className="mt-1 block min-h-12 w-full rounded-xl border border-border-input bg-surface px-3 text-body font-normal text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal disabled:opacity-60"
            >
              {roles.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-small font-semibold text-fg">
            Your accent
            <select
              value={lang}
              disabled={busy}
              onChange={(e) => setLang(e.target.value)}
              className="mt-1 block min-h-12 w-full rounded-xl border border-border-input bg-surface px-3 text-body font-normal text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal disabled:opacity-60"
            >
              {ACCENTS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {stage === 'done' ? (
          <RoundDone
            role={role.name}
            round={place.set + 1}
            questions={questions.map((q) => q.q)}
            tries={place.tries}
            hasNext={place.set + 1 < sets}
            onNext={() => goTo(fresh(place.slug, place.set + 1))}
            onAgain={() => goTo(fresh(place.slug, place.set))}
            voiceHref={voiceHref}
            headingRef={result}
          />
        ) : (
          <>
            <div className="mt-5 flex items-center justify-between gap-3">
              <p className="text-small font-semibold text-fg-2">
                Question {place.i + 1} of {ROUND}
                {sets > 1 ? `, round ${place.set + 1}` : ''}
              </p>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {questions.map((q, k) => (
                  <span
                    key={q.q}
                    className={`h-2.5 rounded-full transition-all duration-slow ${
                      k === place.i ? 'w-7 bg-signal' : 'w-2.5'
                    } ${k !== place.i ? ((place.tries[k] ?? []).length ? 'bg-leaf' : 'bg-border-strong') : ''}`}
                  />
                ))}
              </div>
            </div>

            <div key={`${place.slug}-${place.set}-${place.i}`} className="lc-rise">
              <h3
                ref={heading}
                tabIndex={-1}
                className="mt-3 scroll-mt-28 text-h2 font-bold leading-tight text-fg outline-none"
              >
                {card.q}
              </h3>
              {card.company && (
                <p className="mt-1.5 text-small text-fg-2">Reported at {card.company}</p>
              )}
            </div>

            {stage === 'ask' && !busy && (
              <div className="mt-5">
                {silent ? (
                  <p className="mb-4 rounded-2xl bg-sun-soft p-4 text-small text-fg">
                    We did not hear any words. Check that your microphone is on and that no other
                    app is using it, then try again. Or type your answer.
                  </p>
                ) : last ? (
                  <p className="mb-4 rounded-2xl bg-bg p-4 text-small text-fg">
                    Your last try: {last.checks[0].value}, filler words: {last.fillers}. Say it
                    again to compare.
                  </p>
                ) : (
                  <p className="mb-4 text-body text-fg-2">
                    Take a breath, then answer as if the interviewer is in front of you. Aim for 1
                    to 2 minutes.
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={startSpeaking}
                    className={`${PRIMARY} min-h-14 w-full text-body sm:w-auto sm:px-8`}
                  >
                    <MicIcon />
                    {silent || last ? 'Speak again' : 'Start speaking'}
                  </button>
                  <button type="button" onClick={startTyping} className={SECONDARY}>
                    Type instead
                  </button>
                  <button type="button" onClick={next} className={SECONDARY}>
                    {last ? 'Next question' : 'Skip'}
                  </button>
                </div>
                <p className="mt-3 text-small text-fg-2">
                  Your browser turns speech into text. Chrome may send the audio to Google for that.
                  We receive nothing.
                </p>
                {recorder.supported && !phone && (
                  <label className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-small text-fg">
                    <input
                      type="checkbox"
                      checked={record}
                      onChange={(e) => setRecord(e.target.checked)}
                      className="h-5 w-5 accent-[rgb(var(--accent))]"
                    />
                    Record me too, so I can listen back
                  </label>
                )}
              </div>
            )}

            {stage === 'ask' && busy && (
              <div className="mt-5">
                {speech.status === 'starting' ? (
                  <p className="text-body text-fg">
                    Starting the microphone. If your browser asks, tap “Allow”.
                  </p>
                ) : (
                  <Timer seconds={speech.seconds} stopping={speech.status === 'stopping'} />
                )}
                <p className="mt-3 min-h-28 break-words rounded-2xl bg-bg p-4 text-body leading-relaxed text-fg">
                  {speech.live.settled || speech.live.interim ? (
                    <>
                      {speech.live.settled} <span className="text-fg-2">{speech.live.interim}</span>
                    </>
                  ) : (
                    <span className="text-fg-2">Your words will show up here as you speak.</span>
                  )}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    ref={stopButton}
                    onClick={speech.status === 'starting' ? startTyping : speech.stop}
                    disabled={speech.status === 'stopping'}
                    className={`${speech.status === 'starting' ? SECONDARY : DARK} min-h-14 w-full text-body sm:w-auto sm:px-8`}
                  >
                    {speech.status === 'starting' ? (
                      'Nothing happening? Type instead'
                    ) : speech.status === 'stopping' ? (
                      'Finishing…'
                    ) : (
                      <>
                        <span aria-hidden="true" className="h-3.5 w-3.5 rounded-sm bg-white" />
                        Stop and see feedback
                      </>
                    )}
                  </button>
                </div>
                {phone && speech.status === 'listening' && (
                  <p className="mt-3 text-small text-fg-2">
                    Your phone may beep after a pause. Keep talking, we are still listening.
                  </p>
                )}
              </div>
            )}

            {stage === 'type' && (
              <div className="mt-5">
                {problem && (
                  <p className="mb-4 rounded-2xl bg-sun-soft p-4 text-small text-fg" role="alert">
                    {PROBLEM[problem]}
                  </p>
                )}
                <label htmlFor="speak-box" className="text-small font-semibold text-fg">
                  Type it the way you would say it
                </label>
                <textarea
                  id="speak-box"
                  ref={box}
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  rows={7}
                  maxLength={6000}
                  className="mt-1 block w-full rounded-2xl border border-border-input bg-surface p-4 text-body text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!typed.trim()}
                    onClick={() => showFeedback(typed, null)}
                    className={PRIMARY}
                  >
                    See feedback
                  </button>
                  {speech.supported && problem !== 'no-mic' && (
                    <button type="button" onClick={startSpeaking} className={SECONDARY}>
                      <MicIcon />
                      {micAgain ? 'Try the microphone again' : 'Speak instead'}
                    </button>
                  )}
                  <button type="button" onClick={next} className={SECONDARY}>
                    {last ? 'Next question' : 'Skip'}
                  </button>
                </div>
                {recorder.supported && problem !== 'refused' && problem !== 'no-mic' && (
                  <div className="mt-3">
                    <p className="text-small text-fg-2">
                      Want to hear yourself? Record your answer out loud first, listen back, then
                      type the main lines.
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-5">
                      <button
                        type="button"
                        onClick={recorder.state === 'idle' ? recorder.start : recorder.stop}
                        className={TEXT_BUTTON}
                      >
                        {recorder.state === 'idle'
                          ? recorder.clip
                            ? 'Record again'
                            : 'Record myself'
                          : recorder.state === 'starting'
                            ? 'Starting… tap to cancel'
                            : 'Recording… tap to stop'}
                      </button>
                      <PlayButton recorder={recorder} />
                    </div>
                  </div>
                )}
              </div>
            )}

            {stage === 'feedback' && analysis && (
              <Feedback
                key={tries.length}
                a={analysis}
                previous={tries.length > 1 ? tries[tries.length - 2] : null}
                attempt={tries.length}
                listenFor={card.listenFor}
                guide={role.guide}
                headingRef={result}
              >
                <button type="button" onClick={again} className={PRIMARY}>
                  Try it again
                </button>
                <button type="button" onClick={next} className={SECONDARY}>
                  {place.i + 1 < ROUND ? 'Next question' : 'Finish the round'}
                </button>
                <PlayButton recorder={recorder} />
              </Feedback>
            )}
            {recorder.problem && (
              <p role="alert" className="mt-3 text-small text-fg">
                {recorder.problem}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function PlayButton({ recorder }: { recorder: ReturnType<typeof useRecorder> }) {
  if (!recorder.clip) return null
  return (
    <button type="button" onClick={recorder.play} className={`${TEXT_BUTTON} px-2`}>
      {recorder.playing ? 'Stop playing' : 'Listen to my recording'}
    </button>
  )
}

/** Time so far on a bar, with the 1 to 2 minute target marked */
function Timer({ seconds, stopping }: { seconds: number; stopping: boolean }) {
  const pct = (s: number) => `${Math.min(100, (s / BAR_MAX) * 100)}%`
  const note =
    seconds < TARGET.min
      ? 'Target: 1 to 2 minutes'
      : seconds <= TARGET.max
        ? 'In the target. Finish when you are ready'
        : 'Over 2 minutes. Finish your point'
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2.5 text-h3 font-bold tabular-nums text-fg">
          <span className="relative flex h-3 w-3" aria-hidden="true">
            {!stopping && (
              <span className="absolute inset-0 rounded-full bg-signal motion-safe:animate-ping" />
            )}
            <span className="relative h-3 w-3 rounded-full bg-signal" />
          </span>
          {clock(seconds)}
        </p>
        <p className="text-right text-small text-fg-2">{note}</p>
      </div>
      <div className="relative mt-2 h-3 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <span
          className="absolute inset-y-0 bg-leaf/30"
          style={{ left: pct(TARGET.min), width: pct(TARGET.max - TARGET.min) }}
        />
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-signal transition-[width] duration-base"
          style={{ width: pct(seconds) }}
        />
      </div>
    </div>
  )
}

function MicIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  )
}
