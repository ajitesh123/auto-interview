import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

/**
 * Sound and movement for the resume game. Sounds are made in the browser (no files), quiet, and only
 * after a tap. Movement is switched off for people who ask their device for less of it.
 * Every call here is a nice-to-have: nothing may throw or block the game.
 */
const KEY = 'aia.resumeGame.sound'
let on: boolean | null = null
const subs = new Set<() => void>()
const soundOn = () => {
  if (on === null) {
    try {
      on = window.localStorage.getItem(KEY) !== 'off'
    } catch {
      on = true
    }
  }
  return on
}
export function setSound(v: boolean) {
  on = v
  try {
    window.localStorage.setItem(KEY, v ? 'on' : 'off')
  } catch {
    /* ignore */
  }
  if (!v) hush()
  subs.forEach((f) => f())
}
export const useSound = () =>
  useSyncExternalStore(
    (f) => {
      subs.add(f)
      return () => subs.delete(f)
    },
    soundOn,
    () => true
  )

export const calm = () => {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return true
  }
}

type Note = [hz: number, at: number, len: number, type?: OscillatorType]
const TUNES = {
  tap: [[520, 0, 0.05, 'triangle']],
  swap: [
    [330, 0, 0.07, 'triangle'],
    [660, 0.08, 0.12, 'triangle'],
  ],
  coin: [
    [880, 0, 0.07],
    [1319, 0.07, 0.2],
  ],
  add: [
    [523, 0, 0.1],
    [784, 0.09, 0.2],
  ],
  level: [
    [523, 0, 0.1],
    [659, 0.09, 0.1],
    [784, 0.18, 0.24],
  ],
  done: [
    [523, 0, 0.12],
    [659, 0.11, 0.12],
    [784, 0.22, 0.12],
    [1047, 0.33, 0.45],
  ],
} satisfies Record<string, Note[]>
export type Tune = keyof typeof TUNES
let ctx: AudioContext | null = null
export function play(name: Tune) {
  if (!soundOn()) return
  try {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    ctx ??= new AC()
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
    const t0 = ctx.currentTime + 0.01
    for (const [hz, at, len, type] of TUNES[name] as Note[]) {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = type ?? 'sine'
      o.frequency.value = hz
      g.gain.setValueAtTime(0.0001, t0 + at)
      g.gain.exponentialRampToValueAtTime(0.07, t0 + at + 0.012)
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len)
      o.connect(g).connect(ctx.destination)
      o.start(t0 + at)
      o.stop(t0 + at + len + 0.03)
    }
  } catch {
    /* no sound here: carry on */
  }
}

const COLOURS = ['#FFD338', '#4A6CF7', '#2FA45B', '#141414', '#FFF0BF']
/** Small paper bits from a point, or from the middle of an element. */
export function paper(from: Element | null, n = 26) {
  if (!from || calm()) return
  try {
    const r = from.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = Math.min(Math.max(r.top + r.height / 2, 80), window.innerHeight - 80)
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span')
      s.setAttribute('aria-hidden', 'true')
      const w = 6 + Math.random() * 6
      s.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;border-radius:2px;background:${COLOURS[i % COLOURS.length]};z-index:60;pointer-events:none`
      document.body.appendChild(s)
      const dx = (Math.random() - 0.5) * Math.min(420, window.innerWidth * 0.9)
      const up = -60 - Math.random() * 150
      const a = s.animate(
        [
          { transform: 'translate(0,0) rotate(0)', opacity: 1 },
          {
            transform: `translate(${dx * 0.7}px,${up}px) rotate(${dx}deg)`,
            opacity: 1,
            offset: 0.35,
            easing: 'ease-in',
          },
          {
            transform: `translate(${dx}px,${up + 320}px) rotate(${dx * 3}deg)`,
            opacity: 0,
          },
        ],
        { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(0.16,1,0.3,1)' }
      )
      a.onfinish = a.oncancel = () => s.remove()
      window.setTimeout(() => s.remove(), 2500)
    }
  } catch {
    /* ignore */
  }
}

const inView = (e: Element | null) => {
  if (!e) return null
  const r = e.getBoundingClientRect()
  return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight ? r : null
}
/** The finished line leaves the card and lands on the page (or on the score, on a phone). */
export function fly(text: string) {
  if (calm()) return
  try {
    const a = inView(document.querySelector('[data-rg-line]'))
    const b =
      inView(document.querySelector('[data-rg-page]')) ??
      inView(document.querySelector('[data-rg-score]'))
    if (!a || !b) return
    const s = document.createElement('span')
    s.textContent = text
    s.setAttribute('aria-hidden', 'true')
    s.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;max-width:${a.width}px;padding:12px 16px;border-radius:16px;background:#FFD338;color:#141414;font-weight:600;font-size:15px;line-height:1.4;z-index:60;pointer-events:none;transform-origin:0 0`
    document.body.appendChild(s)
    const dx = b.left + Math.min(b.width * 0.15, 60) - a.left
    const dy = b.top + Math.min(b.height * 0.35, window.innerHeight * 0.35) - a.top
    const m = s.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        {
          transform: `translate(${dx * 0.4}px,${dy * 0.5 - 50}px) scale(.8) rotate(-2deg)`,
          opacity: 1,
          offset: 0.45,
        },
        { transform: `translate(${dx}px,${dy}px) scale(.25)`, opacity: 0.2 },
      ],
      { duration: 620, easing: 'cubic-bezier(0.4,0,0.2,1)' }
    )
    m.onfinish = m.oncancel = () => s.remove()
    window.setTimeout(() => s.remove(), 1500)
  } catch {
    /* ignore */
  }
}

/** Mitra, the owl in the corner, hops when something good happens. */
export function hop() {
  if (calm()) return
  try {
    document
      .querySelector('[data-mitra]')
      ?.animate(
        [
          { transform: 'translateY(0) rotate(0)' },
          { transform: 'translateY(-22px) rotate(-7deg)', offset: 0.3 },
          { transform: 'translateY(0) rotate(5deg)', offset: 0.6 },
          { transform: 'translateY(-8px) rotate(0)', offset: 0.8 },
          { transform: 'translateY(0) rotate(0)' },
        ],
        { duration: 700, easing: 'ease-out' }
      )
  } catch {
    /* ignore */
  }
}

/** A number that counts to its new value. */
export function useCount(to: number) {
  const [n, setN] = useState(to)
  const now = useRef(to)
  useEffect(() => {
    const from = now.current
    if (from === to) return
    if (calm()) {
      now.current = to
      setN(to)
      return
    }
    let id = 0
    const t0 = performance.now()
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 650))
      now.current = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))
      setN(now.current)
      if (k < 1) id = window.requestAnimationFrame(step)
    }
    id = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(id)
  }, [to])
  return n
}

/* ---- "Hear it": only voices that live on the device, so the line is never sent anywhere ---- */
const pick = () => {
  try {
    const v = window.speechSynthesis
      .getVoices()
      .filter((x) => x.localService && /^en/i.test(x.lang))
    return v.find((x) => /in$/i.test(x.lang)) ?? v[0] ?? null
  } catch {
    return null
  }
}
export function useVoice() {
  const [has, setHas] = useState(false)
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const look = () => setHas(!!pick())
    look()
    const s = window.speechSynthesis
    s.addEventListener?.('voiceschanged', look)
    return () => {
      s.removeEventListener?.('voiceschanged', look)
      hush()
    }
  }, [])
  return has
}
export function say(line: string) {
  try {
    const voice = pick()
    if (!voice) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(line.replace(/₹\s?([\d,.]+)/g, '$1 rupees'))
    u.voice = voice
    u.lang = voice.lang
    u.rate = 0.96
    window.speechSynthesis.speak(u)
  } catch {
    /* ignore */
  }
}
export function hush() {
  try {
    window.speechSynthesis?.cancel()
  } catch {
    /* ignore */
  }
}
