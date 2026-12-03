'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

/**
 * Mitra, the site's owl buddy (Rahul, Dec 3 2026: "small avatar looks pretty cool... once on
 * every page, bottom right, not big"). One small owl in the bottom-right corner that appears
 * after the reader has engaged (scrolled a bit or spent a few seconds), says one short line
 * that fits the page, and takes them to the free mock interview on Tough Tongue AI.
 *
 * - Not a pop-up: it never covers content, never blocks, and the line can be dismissed.
 * - Light: a 7 KB still first; the animated loop (about 170 KB) loads only once it is shown,
 *   and never under prefers-reduced-motion.
 * - Dismissing hides the line for the session; the owl stays as a small button.
 */

const HIDE_ON = ['/free-mock-interview', '/certificate', '/design']
// Tools with their own sticky bar at the bottom on phones: the owl moves up there.
const STICKY_BAR = [
  '/tell-me-about-yourself',
  '/why-should-we-hire-you',
  '/star-method',
  '/guesstimate-practice',
]

function lineFor(path: string): string {
  if (path === '/') return 'Hi, I’m Mitra. Want to practise an interview out loud?'
  if (/\/salary/.test(path)) return 'Want this job? Rehearse the interview first.'
  if (path.startsWith('/learn-ai'))
    return 'Can you explain this out loud? Try it in a mock interview.'
  if (path.startsWith('/paul-graham')) return 'Pitch it out loud. I’ll play the interviewer.'
  if (/(questions|interview|tell-me|why-should|star-method|guesstimate)/.test(path))
    return 'Ready? Answer these out loud with an AI interviewer.'
  if (/(cv|resume|cover-letter|linkedin|referral)/.test(path))
    return 'CV done? Next, practise the interview.'
  return 'Practise this interview out loud. It’s free.'
}

const DEMO_URL = 'https://cal.com/ajitesh/30min'

export default function MitraBuddy() {
  const path = usePathname() || '/'
  const [shown, setShown] = useState(false)
  const [talk, setTalk] = useState(false)
  const [animate, setAnimate] = useState(false)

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

  // The homepage hero has its own Mitra; once per page means no floating one there.
  if (path === '/' || HIDE_ON.some((p) => path.startsWith(p))) return null
  // Blog posts have the floating nav pill in the bottom-right corner: sit above it
  const lifted = STICKY_BAR.some((p) => path.startsWith(p)) || path.startsWith('/blog/')
  // Blog posts point to a free product demo instead of the mock interview (Dec 2026, Rahul)
  const isBlog = path.startsWith('/blog/')
  const href = isBlog ? DEMO_URL : '/free-mock-interview'
  const line = isBlog ? 'Want to see Tough Tongue AI? Book a free demo.' : lineFor(path)
  const ext = isBlog ? { target: '_blank', rel: 'noopener noreferrer' } : {}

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
      className={`pointer-events-none fixed right-3 z-40 flex items-end gap-2 transition-[opacity,transform] duration-slow ease-out sm:right-5 print:hidden ${
        lifted
          ? path.startsWith('/blog/')
            ? 'bottom-24'
            : 'bottom-20 lg:bottom-5'
          : 'bottom-3 sm:bottom-5'
      } ${shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
      aria-hidden={!shown}
    >
      {talk && (
        <div className="mitra-bubble pointer-events-auto relative mb-9 max-w-[200px] rounded-2xl rounded-br-md bg-surface px-3.5 py-2.5 text-small font-medium leading-snug text-fg shadow-lift ring-1 ring-border sm:max-w-[230px]">
          <Link href={href} {...ext} className="hover:text-signal-strong">
            {line}
          </Link>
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
      <Link
        href={href}
        {...ext}
        aria-label={isBlog ? 'Mitra: book a free demo' : 'Mitra: practise a free mock interview'}
        title={isBlog ? 'Book a free demo' : 'Practise a free mock interview'}
        className="mitra-owl pointer-events-auto block h-[60px] w-[52px] shrink-0 transition-transform duration-base hover:-translate-y-1 sm:h-[74px] sm:w-[64px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            animate && shown ? '/static/mitra/stand-sm.webp' : '/static/mitra/stand-sm-still.webp'
          }
          alt=""
          width={64}
          height={74}
          className="h-full w-full object-contain drop-shadow-[0_8px_10px_rgba(20,20,20,0.22)]"
          decoding="async"
        />
      </Link>
    </div>
  )
}
