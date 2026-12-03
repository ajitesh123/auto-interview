'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import MitraDeck, { type DeckOption } from './MitraDeck'
import { AIPM_COURSE, COMMS_COURSE, CONSULTING_COURSE, DEMO_URL, FDE_COURSE } from './courses'

/**
 * Mitra, the site's owl buddy. Small, once per page, bottom-right (Rahul, Dec 3 2026).
 * Poke him and he wiggles and deals four cards (Rahul picked these, Dec 3):
 *   1. one card that fits the page (that role's AI coach course, or a demo on blog posts)
 *   2. a free mock interview  3. the role guides  4. a free demo
 * After the reader has scrolled a bit or spent a few seconds, he says one short line; the line
 * can be closed for the session. Never covers content, never blocks.
 * The homepage has its own big Mitra in the hero, so there is no floating one there.
 */

const HIDE_ON = ['/free-mock-interview', '/certificate', '/design']
// Tools with their own sticky bar at the bottom on phones: the owl moves up there.
const STICKY_BAR = [
  '/tell-me-about-yourself',
  '/why-should-we-hire-you',
  '/star-method',
  '/guesstimate-practice',
]

const MOCK: DeckOption = {
  tag: 'Free · 10 minutes',
  title: 'Mock interview',
  sub: 'Answer out loud, get feedback',
  href: '/free-mock-interview',
  tone: 'blue',
}
const ROLES: DeckOption = {
  tag: 'On this site',
  title: 'Role guides',
  sub: 'Questions, pay and prep by role',
  href: '/#roles',
  tone: 'leaf',
}
const DEMO: DeckOption = {
  tag: 'Tough Tongue AI',
  title: 'Free demo',
  sub: '30 minutes with the team',
  href: DEMO_URL,
  tone: 'white',
}

function pageCard(path: string): DeckOption {
  if (path.startsWith('/blog')) return { ...DEMO, tone: 'sun', tag: 'For your team' }
  if (/^\/(aipm|product-manager)/.test(path)) return { ...AIPM_COURSE, tone: 'sun' }
  if (/^\/(fde|ai-engineer|gtm-engineer)/.test(path)) return { ...FDE_COURSE, tone: 'sun' }
  if (
    /^\/(management-consultant|strategy-and-operations|guesstimate|founders-office|chief-of-staff)/.test(
      path
    )
  )
    return { ...CONSULTING_COURSE, tone: 'sun' }
  return { ...COMMS_COURSE, tone: 'sun' }
}

function cardsFor(path: string): DeckOption[] {
  const first = pageCard(path)
  const last = first.href === DEMO_URL ? { ...COMMS_COURSE, tone: 'white' as const } : DEMO
  return [first, MOCK, ROLES, last]
}

function lineFor(path: string): string {
  if (/\/salary/.test(path)) return 'Want this job? I have cards for that.'
  if (path.startsWith('/learn-ai')) return 'Learnt something? Poke me to practise it.'
  if (path.startsWith('/blog')) return 'Poke me. I have a few cards for you.'
  if (/(questions|interview|tell-me|why-should|star-method|guesstimate)/.test(path))
    return 'Ready to say it out loud? Poke me.'
  if (/(cv|resume|cover-letter|linkedin|referral)/.test(path))
    return 'CV done? Poke me for what’s next.'
  return 'Hi, I’m Mitra. Poke me!'
}

// Cards fan up and to the left of the corner owl.
const FAN_WIDE = [
  { x: -46, y: -150, r: 3 },
  { x: -248, y: -142, r: -3 },
  { x: -46, y: -284, r: -2 },
  { x: -248, y: -276, r: 4 },
]
const FAN_NARROW = [
  { x: -62, y: -132, r: 3 },
  { x: -228, y: -126, r: -3 },
  { x: -62, y: -246, r: -2 },
  { x: -228, y: -240, r: 4 },
]

export default function MitraBuddy() {
  const path = usePathname() || '/'
  const [shown, setShown] = useState(false)
  const [talk, setTalk] = useState(false)
  const [animate, setAnimate] = useState(false)
  const [narrow, setNarrow] = useState(false)
  const [open, setOpen] = useState(false)
  const [signal, setSignal] = useState(0)
  const onOpenChange = useCallback((o: boolean) => {
    setOpen(o)
    if (o) setTalk(false)
  }, [])

  useEffect(() => {
    setShown(false)
    setTalk(false)
    let dismissed = false
    try {
      dismissed = sessionStorage.getItem('mitra-quiet') === '1'
    } catch {
      dismissed = false
    }
    let reduce = false
    try {
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setNarrow(window.matchMedia('(max-width: 639px)').matches)
    } catch {
      reduce = false
    }
    const show = () => {
      setShown(true)
      if (!reduce) setAnimate(true)
      if (!dismissed) {
        setTalk(true)
        window.setTimeout(() => setTalk(false), 9000)
      }
      window.removeEventListener('scroll', onScroll)
    }
    const onScroll = () => {
      if (window.scrollY > Math.min(900, window.innerHeight * 0.6)) show()
    }
    const t = window.setTimeout(show, 7000)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('scroll', onScroll)
    }
  }, [path])

  if (path === '/' || HIDE_ON.some((p) => path.startsWith(p))) return null
  const isBlog = path.startsWith('/blog/')
  // Blog posts have the floating nav pill in the corner: sit above it
  const bottom = isBlog
    ? 'bottom-24'
    : STICKY_BAR.some((p) => path.startsWith(p))
      ? 'bottom-20 lg:bottom-5'
      : 'bottom-3 sm:bottom-5'

  const quiet = () => {
    setTalk(false)
    try {
      sessionStorage.setItem('mitra-quiet', '1')
    } catch {
      /* private mode: just hide for now */
    }
  }

  return (
    <div
      className={`pointer-events-none fixed right-3 z-40 flex items-end gap-2 transition-[opacity,transform] duration-slow ease-out sm:right-5 print:hidden ${bottom} ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
      aria-hidden={!shown}
    >
      {talk && !open && (
        <div className="mitra-bubble pointer-events-auto relative mb-9 max-w-[200px] rounded-2xl rounded-br-md bg-surface px-3.5 py-2.5 text-small font-medium leading-snug text-fg shadow-lift ring-1 ring-border sm:max-w-[230px]">
          <button
            type="button"
            onClick={() => setSignal((n) => n + 1)}
            className="text-left hover:text-signal-strong"
          >
            {lineFor(path)}{' '}
            <span aria-hidden="true" className="mitra-hint">
              ✦
            </span>
          </button>
          <button
            type="button"
            onClick={quiet}
            aria-label="Hide Mitra’s message"
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-surface text-[13px] leading-none text-fg-3 shadow-e1 ring-1 ring-border hover:text-fg"
          >
            ×
          </button>
        </div>
      )}
      <div className="pointer-events-auto">
        <MitraDeck
          label={null}
          narrow={narrow}
          fan={narrow ? FAN_NARROW : FAN_WIDE}
          options={cardsFor(path)}
          onOpenChange={onOpenChange}
          openSignal={signal}
          owl={
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={
                animate && shown
                  ? '/static/mitra/stand-sm.webp'
                  : '/static/mitra/stand-sm-still.webp'
              }
              alt=""
              width={64}
              height={74}
              className="h-[60px] w-[52px] object-contain drop-shadow-[0_8px_10px_rgba(20,20,20,0.22)] transition-transform duration-base hover:-translate-y-1 sm:h-[74px] sm:w-[64px]"
              decoding="async"
            />
          }
        />
      </div>
    </div>
  )
}
