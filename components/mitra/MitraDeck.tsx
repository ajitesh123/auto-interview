'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * "Pick a card." (Rahul, Dec 3 2026: "it should be magical"). Poke Mitra and he really moves:
 * a full-body feather shake, then a big smile with a little hop (a cut-out of the Veo clip made
 * in Rahul's Gemini, played about 2.2x), sparkles and a "Hoo-hoo!", and then the cards fly out
 * of him one by one. Click a card to go.
 * Escape, a second poke or a click outside puts the cards back. Under reduced motion the cards
 * just fade in place. The owl image is passed in so the same deck works anywhere on the site.
 */
/** Owl images: a still, and the poke animation (animated WebP, plays once per poke) */
export interface OwlSprite {
  still: string
  anim: string
  width: number
  height: number
  className?: string
  alt?: string
}

// The poke clip: 62 frames at 41 ms. Shake 0–1.1 s, smile and hop 1.4–2.2 s.
const ANIM_MS = 2550
const SMILE_MS = 1450
const CARDS_MS = 1800

// One decoded copy per clip; each poke gets a fresh object URL so the clip restarts at frame 1.
const blobs = new Map<string, Promise<Blob | null>>()
function loadClip(src: string) {
  if (!blobs.has(src))
    blobs.set(
      src,
      fetch(src)
        .then((r) => (r.ok ? r.blob() : null))
        .catch(() => null)
    )
  return blobs.get(src)!
}

export interface DeckOption {
  title: string
  sub: string
  tag?: string
  href: string
  tone: 'sun' | 'blue' | 'leaf' | 'white'
  /** short title for the small boxes */
  short?: string
}

const TONE = {
  sun: 'bg-sun text-fg',
  blue: 'bg-signal text-white',
  leaf: 'bg-leaf-soft text-fg ring-1 ring-leaf/30',
  white: 'bg-surface text-fg ring-1 ring-border',
} as const

// Final positions (px from the owl's centre) and tilt: a hand of cards fanned up and to the left.
const FAN_WIDE = [
  { x: -24, y: -222, r: 5 },
  { x: -196, y: -170, r: -3 },
  { x: -290, y: -48, r: -8 },
  { x: -272, y: 84, r: -14 },
]
const FAN_NARROW = [
  { x: -214, y: -218, r: -4 },
  { x: -48, y: -236, r: 4 },
  { x: -214, y: -102, r: -2 },
  { x: -48, y: -120, r: 5 },
]
const SPARKS = [
  [-60, -70],
  [40, -80],
  [-80, 10],
  [60, -10],
  [-20, -105],
  [10, 40],
]

export default function MitraDeck({
  options,
  owl,
  label = 'Pick a card.',
  narrow = false,
  bubbleClass = '',
  fan: fanProp,
  onOpenChange,
  openSignal = 0,
  compact = false,
  back,
  sprite,
}: {
  options: DeckOption[]
  owl?: ReactNode
  /** real animation: shake, smile, then cards (replaces `owl`) */
  sprite?: OwlSprite
  /** text of the "Pick a card." bubble; null hides the bubble */
  label?: string | null
  /** compact cards (phones) */
  narrow?: boolean
  bubbleClass?: string
  /** custom card positions (px from the owl's centre) */
  fan?: { x: number; y: number; r: number }[]
  onOpenChange?: (open: boolean) => void
  /** bump to open the deck from outside (e.g. clicking a speech bubble) */
  openSignal?: number
  /** small boxes (title only) for the corner Mitra */
  compact?: boolean
  /** where the round "back" button sits (px from the owl's centre) */
  back?: { x: number; y: number }
}) {
  const [open, setOpen] = useState(false)
  const [poke, setPoke] = useState(0)
  const [src, setSrc] = useState(sprite?.still)
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    try {
      setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    } catch {
      setReduce(false)
    }
  }, [])
  // the real clip plays on poke (not under reduced motion)
  const animated = !!sprite && !reduce
  const ref = useRef<HTMLDivElement>(null)
  const timer = useRef<number>()
  const fan = fanProp ?? (narrow ? FAN_NARROW : FAN_WIDE)
  // With the real clip, wait for the shake and the smile before the cards come out
  const base = animated ? CARDS_MS : 560

  const play = useCallback(async () => {
    if (!sprite || reduce) return
    const blob = await loadClip(sprite.anim)
    if (!blob) return
    const url = URL.createObjectURL(blob)
    setSrc(url)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setSrc(sprite.still)
      URL.revokeObjectURL(url)
    }, ANIM_MS)
  }, [sprite, reduce])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    onOpenChange?.(open)
  }, [open, onOpenChange])
  useEffect(() => {
    if (!openSignal) return
    setOpen(true)
    setPoke((p) => p + 1)
    play()
  }, [openSignal, play])

  const toggle = useCallback(() => {
    setOpen((o) => {
      if (!o) play()
      return !o
    })
    setPoke((p) => p + 1)
  }, [play])

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const out = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', key)
    window.addEventListener('mousedown', out)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('mousedown', out)
    }
  }, [open])

  return (
    <div ref={ref} className="mitra-deck relative">
      {!open && label && (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          className={`mitra-bubble absolute z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-2xl rounded-br-md bg-surface px-3.5 py-2 text-small font-semibold text-fg shadow-e2 ring-1 ring-border transition-[background-color,opacity] duration-fast hover:bg-sun-soft ${bubbleClass}`}
        >
          {label}
          <span aria-hidden="true" className="mitra-hint">
            ✦
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={toggle}
        onPointerEnter={() => sprite && loadClip(sprite.anim)}
        onFocus={() => sprite && loadClip(sprite.anim)}
        aria-expanded={open}
        aria-label={open ? 'Put the cards back' : 'Poke Mitra to pick a card'}
        className="relative block"
      >
        {sprite ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={sprite.alt ?? ''}
            width={sprite.width}
            height={sprite.height}
            decoding="async"
            className={`block select-none ${sprite.className ?? ''}`}
            draggable={false}
          />
        ) : (
          <span key={poke} className={`block ${poke ? 'mitra-poke' : ''}`}>
            {owl}
          </span>
        )}
        {/* the happy moment after the wiggle: a "Hoo-hoo!" and a burst of sparkles */}
        {poke > 0 && open && (
          <span
            key={`h${poke}`}
            aria-hidden="true"
            className="mitra-hoo pointer-events-none absolute -top-7 left-1/2 whitespace-nowrap rounded-full bg-sun px-2.5 py-1 text-caption font-bold text-fg shadow-e2"
            style={{ animationDelay: animated ? `${SMILE_MS - 600}ms` : '0ms' }}
          >
            Hoo-hoo!
          </span>
        )}
        {/* sparkles on every poke */}
        {poke > 0 && (
          <span
            key={`s${poke}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {SPARKS.map(([x, y], i) => (
              <span
                key={i}
                className="mitra-spark absolute left-1/2 top-1/2 text-[14px] text-sun"
                style={
                  {
                    '--sx': `${x}px`,
                    '--sy': `${y}px`,
                    animationDelay: `${(animated ? SMILE_MS : 420) + i * 35}ms`,
                  } as React.CSSProperties
                }
              >
                ✦
              </span>
            ))}
          </span>
        )}
      </button>

      {/* the cards: always in the DOM so they can animate both ways */}
      <div
        className={`absolute left-1/2 top-1/2 z-30 ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        {options.map((o, i) => {
          const p = fan[i % fan.length]
          return (
            <a
              key={o.href}
              href={o.href}
              target={o.href.startsWith('http') ? '_blank' : undefined}
              rel={o.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              tabIndex={open ? 0 : -1}
              className={`mitra-card absolute flex flex-col justify-between shadow-e3 ${TONE[o.tone]} ${
                compact
                  ? 'h-[54px] w-[128px] rounded-xl px-3 py-2'
                  : narrow
                    ? 'h-[100px] w-[158px] rounded-2xl p-3'
                    : 'h-[116px] w-[188px] rounded-2xl p-3.5'
              }`}
              style={
                {
                  '--x': `${p.x}px`,
                  '--y': `${p.y}px`,
                  '--r': `${p.r}deg`,
                  // cards come out after the wiggle and the happy hop
                  '--d': `${open ? base + i * 80 : (options.length - 1 - i) * 40}ms`,
                } as React.CSSProperties
              }
              data-open={open || undefined}
            >
              {compact ? (
                <span className="flex h-full items-center justify-between gap-1.5 text-small font-bold leading-tight">
                  {o.short ?? o.title}
                  <span aria-hidden="true">→</span>
                </span>
              ) : (
                <>
                  <span>
                    {o.tag && (
                      <span
                        className={`block text-[11px] font-semibold uppercase tracking-[0.06em] ${o.tone === 'blue' ? 'text-white/75' : 'text-fg-3'}`}
                      >
                        {o.tag}
                      </span>
                    )}
                    <span className="mt-0.5 block text-body font-bold leading-tight">
                      {o.title}
                    </span>
                  </span>
                  <span
                    className={`flex items-end justify-between gap-2 text-caption leading-snug ${o.tone === 'blue' ? 'text-white/85' : 'text-fg-2'}`}
                  >
                    {o.sub}
                    <span aria-hidden="true" className="font-bold">
                      →
                    </span>
                  </span>
                </>
              )}
            </a>
          )
        })}
        {back && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            aria-label="Put the cards back"
            className="mitra-card absolute flex h-10 w-10 items-center justify-center rounded-full bg-fg text-body font-bold text-white shadow-e3"
            style={
              {
                '--x': `${back.x}px`,
                '--y': `${back.y}px`,
                '--r': '0deg',
                '--d': `${open ? base + options.length * 80 : 0}ms`,
              } as React.CSSProperties
            }
            data-open={open || undefined}
          >
            ×
          </button>
        )}
      </div>
    </div>
  )
}
