'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Motion on every page (Rahul, Dec 3 2026: "every page should look good with animation").
 * As the reader scrolls, section headings, cards, charts, tables and FAQs rise softly into place;
 * cards in a grid follow one another. Content is always in the HTML and visible without JS:
 * this only adds the `lcm` class to <html> when the browser can animate, and never under
 * prefers-reduced-motion. Anything already on screen at load is shown at once (no flash).
 * Pages with their own reveal (role hubs, Learn AI, PG course use [data-reveal]) are left alone.
 */
const TARGETS = [
  'main h2',
  'main .grid > *',
  'main details',
  'main figure',
  'main table',
  'main dl',
  'main ol > li.list-none',
  'main .not-prose',
  'main blockquote',
].join(',')

export default function SiteMotion() {
  const path = usePathname()

  useEffect(() => {
    let reduce = false
    try {
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      reduce = true
    }
    // Crawlers that run JavaScript (Bingbot, Googlebot, AI fetchers) do not scroll, so the hidden
    // below-the-fold cards would stay at opacity 0 for them. Never animate for a bot.
    const bot = /bot|crawl|spider|slurp|bing|google|preview|fetch|headless/i.test(
      navigator.userAgent
    )
    if (reduce || bot || typeof IntersectionObserver === 'undefined') return
    const root = document.documentElement
    let io: IntersectionObserver | null = null
    // Once an element has risen into place, drop the marker. React rewrites className on
    // interactive cards (buttons that change colour when picked), which would wipe 'lcm-in'
    // and hide the element again; without the marker nothing can hide it.
    const timers: number[] = []
    const settle = (el: Element) => {
      timers.push(
        window.setTimeout(() => {
          el.removeAttribute('data-lcm')
          el.classList.remove('lcm-in')
          ;(el as HTMLElement).style.transitionDelay = ''
        }, 1100)
      )
    }
    const t = window.setTimeout(() => {
      const vh = window.innerHeight
      const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS))
        .filter(
          (el) =>
            !el.closest('[data-reveal], header, nav, footer, [data-lcm-skip]') &&
            !el.hasAttribute('data-lcm')
        )
        .slice(0, 600)
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('lcm-in')
              io?.unobserve(e.target)
              settle(e.target)
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      )
      for (const el of els) {
        const r = el.getBoundingClientRect()
        el.setAttribute('data-lcm', '')
        if (r.top < vh && r.bottom > 0) {
          el.classList.add('lcm-in')
          settle(el)
          continue
        }
        // cards in a grid come in one after another
        const parent = el.parentElement
        if (parent?.classList.contains('grid')) {
          const i = Array.prototype.indexOf.call(parent.children, el)
          el.style.transitionDelay = `${(i % 6) * 70}ms`
        }
        io.observe(el)
      }
      root.classList.add('lcm')
    }, 60)
    return () => {
      window.clearTimeout(t)
      timers.forEach((x) => window.clearTimeout(x))
      io?.disconnect()
    }
  }, [path])

  return null
}
