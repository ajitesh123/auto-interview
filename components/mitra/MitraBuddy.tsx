'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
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
  short: 'Mock interview',
  sub: 'Answer out loud, get feedback',
  href: '/free-mock-interview',
  tone: 'blue',
}
const ROLES: DeckOption = {
  tag: 'On this site',
  title: 'Role guides',
  short: 'Role guides',
  sub: 'Questions, pay and prep by role',
  href: '/#roles',
  tone: 'leaf',
}
const DEMO: DeckOption = {
  tag: 'Tough Tongue AI',
  title: 'Free demo',
  short: 'Free demo',
  sub: '30 minutes with the team',
  href: DEMO_URL,
  tone: 'white',
}

function pageCard(path: string): DeckOption {
  if (path.startsWith('/blog')) return { ...DEMO, tone: 'sun', tag: 'For your team' }
  if (/^\/(aipm|product-manager)/.test(path)) return { ...AIPM_COURSE, tone: 'sun' }
  if (/^\/(fde|ai-engineer|gtm-engineer|software-engineer)/.test(path))
    return { ...FDE_COURSE, tone: 'sun' }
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

// Four small boxes around the corner owl, plus a round "back" button (Rahul, Dec 3 2026)
const FAN = [
  { x: -28, y: -196, r: 3 },
  { x: -158, y: -146, r: -3 },
  { x: -204, y: -76, r: 2 },
  { x: -150, y: -6, r: -2 },
]
const BACK = { x: -74, y: -92 }

export default function MitraBuddy() {
  const path = usePathname() || '/'
  // Always visible (Rahul: "it should be seen every time"). The small animated loop loads once the
  // page is idle; until then the 7 KB still shows.
  const [animate, setAnimate] = useState(false)
  useEffect(() => {
    let reduce = false
    try {
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      reduce = false
    }
    if (reduce) return
    const t = window.setTimeout(() => setAnimate(true), 2500)
    return () => window.clearTimeout(t)
  }, [])
  // Phones: while the reader scrolls, the owl turns see-through so he never hides the words
  // under him (backlog Dec 6: "Mitra overlaps text at 390"); he comes back as soon as they stop.
  const [scrolling, setScrolling] = useState(false)
  useEffect(() => {
    let t: number | undefined
    const onScroll = () => {
      setScrolling(true)
      window.clearTimeout(t)
      t = window.setTimeout(() => setScrolling(false), 700)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(t)
    }
  }, [])

  if (path === '/' || HIDE_ON.some((p) => path.startsWith(p))) return null
  const isBlog = path.startsWith('/blog/')
  // Blog posts have the floating nav pill in the corner: sit above it
  // The resume builder keeps Previous / Next in a bar across the bottom at every width
  const bottom =
    isBlog || path.startsWith('/free-resume-builder')
      ? 'bottom-24'
      : STICKY_BAR.some((p) => path.startsWith(p))
        ? 'bottom-20 lg:bottom-5'
        : 'bottom-3 sm:bottom-5'

  return (
    <div
      className={`pointer-events-none fixed right-3 z-40 transition-opacity duration-300 sm:right-5 sm:opacity-100 print:hidden ${bottom} ${scrolling ? 'opacity-30' : 'opacity-100'}`}
    >
      <div className="pointer-events-auto" data-mitra>
        <MitraDeck
          label={null}
          compact
          fan={FAN}
          back={BACK}
          options={cardsFor(path)}
          sprite={{
            still: '/static/mitra/poke-sm-still.webp',
            anim: '/static/mitra/poke-sm.webp',
            width: 160,
            height: 125,
            className: 'h-[50px] w-[64px] sm:h-[75px] sm:w-[96px]',
          }}
        />
      </div>
    </div>
  )
}
