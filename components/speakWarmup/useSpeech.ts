'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { joinSession, readSession, type HeardPiece } from '@/data/speakWarmup/transcript'

/* The browser's own speech-to-text (Web Speech API), made safe for a one to two minute answer:
   - it stops by itself after a silence, so it is restarted until the person taps stop
   - Android Chrome repeats itself, so text is rebuilt by data/speakWarmup/transcript.ts
   - every way it can fail ends in a named problem, so the page can offer the typing box */

export type SpeechProblem = 'refused' | 'no-mic' | 'network' | 'language' | 'failed'
export type SpeechStatus = 'idle' | 'starting' | 'listening' | 'stopping'

interface RecResult {
  isFinal: boolean
  0: { transcript: string; confidence: number }
}
interface Recogniser {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  start(): void
  stop(): void
  abort(): void
  onstart: (() => void) | null
  onresult: ((e: { results: ArrayLike<RecResult> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}

/** Longest answer we listen to. Most answers should be done long before. */
const MAX_SECONDS = 240

function recogniserClass(): (new () => Recogniser) | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as Record<string, unknown>
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as (new () => Recogniser) | null
}

export function phoneKind(): 'android' | 'ios' | null {
  if (typeof navigator === 'undefined') return null
  if (/android/i.test(navigator.userAgent)) return 'android'
  if (/iP(hone|ad|od)/.test(navigator.userAgent)) return 'ios'
  if (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) return 'ios'
  return null
}

const PROBLEMS: Record<string, SpeechProblem> = {
  'not-allowed': 'refused',
  'service-not-allowed': 'refused',
  'audio-capture': 'no-mic',
  network: 'network',
  'language-not-supported': 'language',
}

export interface SpeechDone {
  text: string
  seconds: number
  problem: SpeechProblem | null
}

export function useSpeech(lang: string, onDone: (r: SpeechDone) => void) {
  /** null until the browser has been checked */
  const [supported, setSupported] = useState<boolean | null>(null)
  const [status, setStatus] = useState<SpeechStatus>('idle')
  const [live, setLive] = useState({ settled: '', interim: '' })
  const [seconds, setSeconds] = useState(0)

  const done = useRef(onDone)
  useEffect(() => {
    done.current = onDone
  })

  const run = useRef({
    wanted: false,
    active: false,
    answer: '',
    session: '',
    startedAt: 0,
    stoppedAt: 0,
    sessionAt: 0,
    quick: 0,
    lang: 'en-IN',
  })
  const rec = useRef<Recogniser | null>(null)
  const timers = useRef<{ restart?: number; stop?: number }>({})

  useEffect(() => setSupported(recogniserClass() !== null), [])

  const letGo = useCallback(() => {
    window.clearTimeout(timers.current.restart)
    window.clearTimeout(timers.current.stop)
    const r = rec.current
    rec.current = null
    if (!r) return
    r.onstart = r.onresult = r.onerror = r.onend = null
    try {
      r.abort()
    } catch {
      /* already stopped */
    }
  }, [])

  const finish = useCallback(
    (problem: SpeechProblem | null) => {
      const s = run.current
      if (!s.active) return
      s.active = false
      s.wanted = false
      letGo()
      const text = joinSession(s.answer, s.session, phoneKind() !== null)
      const end = s.stoppedAt || Date.now()
      const secs = s.startedAt ? (end - s.startedAt) / 1000 : 0
      setStatus('idle')
      done.current({ text, seconds: secs, problem })
    },
    [letGo]
  )

  const listen = useCallback(() => {
    const Rec = recogniserClass()
    const s = run.current
    if (!Rec) return finish('failed')
    const phone = phoneKind()
    const r = new Rec()
    rec.current = r
    r.lang = s.lang
    // Android repeats itself far more in continuous mode; short sessions, restarted, are cleaner
    r.continuous = phone !== 'android'
    r.interimResults = true
    r.maxAlternatives = 1
    r.onstart = () => {
      s.sessionAt = Date.now()
      if (!s.startedAt) s.startedAt = Date.now()
      if (s.wanted) setStatus('listening')
    }
    r.onresult = (e) => {
      const pieces: HeardPiece[] = []
      for (let i = 0; i < e.results.length; i++) {
        const x = e.results[i]
        if (x?.[0]) pieces.push({ text: x[0].transcript || '', final: x.isFinal })
      }
      const { settled, interim } = readSession(pieces, phone !== null)
      s.session = `${settled} ${interim}`.trim()
      s.quick = 0
      setLive({ settled: joinSession(s.answer, settled, phone !== null), interim })
    }
    r.onerror = (e) => {
      // "no-speech" and "aborted" are followed by onend, which listens again
      const problem = PROBLEMS[e.error]
      if (problem) finish(problem)
    }
    r.onend = () => {
      if (rec.current !== r) return
      rec.current = null
      s.answer = joinSession(s.answer, s.session, phone !== null)
      s.session = ''
      setLive({ settled: s.answer, interim: '' })
      if (!s.wanted) return finish(null)
      const short = !s.sessionAt || Date.now() - s.sessionAt < 400
      s.sessionAt = 0
      s.quick = short ? s.quick + 1 : 0
      if (s.quick > 5) return finish('failed')
      timers.current.restart = window.setTimeout(listen, short ? 300 : 80)
    }
    try {
      r.start()
    } catch {
      finish('failed')
    }
  }, [finish])

  const start = useCallback(() => {
    letGo()
    run.current = {
      wanted: true,
      active: true,
      answer: '',
      session: '',
      startedAt: 0,
      stoppedAt: 0,
      sessionAt: 0,
      quick: 0,
      lang,
    }
    setLive({ settled: '', interim: '' })
    setSeconds(0)
    setStatus('starting')
    listen()
  }, [lang, letGo, listen])

  const stop = useCallback(() => {
    const s = run.current
    if (!s.active || !s.wanted) return
    s.wanted = false
    s.stoppedAt = Date.now()
    window.clearTimeout(timers.current.restart)
    if (!rec.current) return finish(null)
    setStatus('stopping')
    // The last words arrive just after stop; do not wait for ever
    timers.current.stop = window.setTimeout(() => finish(null), 1500)
    try {
      rec.current.stop()
    } catch {
      finish(null)
    }
  }, [finish])

  /** Stop and throw the words away */
  const cancel = useCallback(() => {
    run.current.active = false
    run.current.wanted = false
    letGo()
    setStatus('idle')
  }, [letGo])

  useEffect(() => {
    if (status !== 'listening') return
    const t = window.setInterval(() => {
      const secs = (Date.now() - run.current.startedAt) / 1000
      setSeconds(secs)
      if (secs >= MAX_SECONDS) stop()
    }, 250)
    const hidden = () => document.visibilityState === 'hidden' && stop()
    document.addEventListener('visibilitychange', hidden)
    return () => {
      window.clearInterval(t)
      document.removeEventListener('visibilitychange', hidden)
    }
  }, [status, stop])

  useEffect(
    () => () => {
      run.current.active = false
      run.current.wanted = false
      letGo()
    },
    [letGo]
  )

  return { supported, status, live, seconds, start, stop, cancel }
}
