'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import CubeLogo from '@/components/CubeLogo'

/**
 * Header menu, grouped by what a visitor came to do (Dec 2026 proposal):
 * Roles · Interview prep · Resume · Learn · For teams, plus About and the one blue CTA.
 * Every page that was in the old flat menu is still one click away inside a group.
 * Desktop: each group opens a small panel of lesson cards (click or hover, Esc closes).
 * Phones and small laptops: one sheet with the same groups.
 */

type Item = { href: string; label: string; note?: string }
type Group = { id: string; label: string; items: Item[]; tone: string; all?: Item }

const GROUPS: Group[] = [
  {
    id: 'roles',
    label: 'Roles',
    tone: 'bg-sun-soft',
    items: [
      { href: '/aipm', label: 'AI Product Manager' },
      { href: '/fde', label: 'Forward Deployed Engineer' },
      { href: '/founders-office', label: 'Founder’s Office' },
      { href: '/chief-of-staff', label: 'Chief of Staff' },
      { href: '/ai-engineer', label: 'AI Engineer' },
      { href: '/product-manager', label: 'Product Manager' },
      { href: '/software-engineer', label: 'Software Engineer' },
      { href: '/data-scientist', label: 'Data Scientist' },
      { href: '/data-analyst', label: 'Data Analyst' },
      { href: '/business-analyst', label: 'Business Analyst' },
      { href: '/product-analyst', label: 'Product Analyst' },
      { href: '/sales', label: 'Sales (SDR, AE)' },
      { href: '/marketing-manager', label: 'Marketing Manager' },
      { href: '/financial-analyst', label: 'Financial Analyst' },
      { href: '/customer-success-manager', label: 'Customer Success Manager' },
      { href: '/gtm-engineer', label: 'GTM Engineer' },
      { href: '/growth', label: 'Growth' },
      { href: '/strategy-and-operations', label: 'Strategy & Operations' },
      { href: '/management-consultant', label: 'Management Consultant' },
    ],
    all: { href: '/#roles', label: 'Questions, pay, CV and prep plan for each role' },
  },
  {
    id: 'prep',
    label: 'Interview prep',
    tone: 'bg-signal-tint',
    items: [
      { href: '/free-mock-interview', label: 'Free mock interview', note: 'Answer out loud' },
      { href: '/interview-questions', label: 'Interview Q&A', note: 'Model answers' },
      { href: '/tell-me-about-yourself', label: 'Tell me about yourself', note: 'Builder' },
      { href: '/star-method', label: 'STAR answer builder', note: 'Behavioural' },
      { href: '/why-should-we-hire-you', label: 'Why should we hire you', note: 'Builder' },
      { href: '/guesstimate-practice', label: 'Guesstimates', note: 'Practice' },
      { href: '/interview-prep-plan', label: 'Prep plan', note: 'Day by day' },
      { href: '/salary-negotiation', label: 'Salary negotiation', note: 'What to say' },
    ],
  },
  {
    id: 'resume',
    label: 'Resume',
    tone: 'bg-leaf-soft',
    items: [
      { href: '/cv-templates', label: 'CV templates', note: 'Word, by role' },
      { href: '/free-resume-builder', label: 'Free resume builder', note: 'Play it like a game' },
      { href: '/ats-resume-checker', label: 'ATS resume checker' },
      { href: '/resume-keyword-checker', label: 'Keyword checker' },
      { href: '/cover-letter', label: 'Cover letter' },
      { href: '/linkedin-headline-checker', label: 'LinkedIn headline' },
      { href: '/referral-message', label: 'Referral message' },
      { href: '/find-jobs', label: 'Find jobs' },
      { href: '/letter-of-recommendation', label: 'Recommendation letter' },
      { href: '/resignation-letter', label: 'Resignation letter' },
    ],
  },
  {
    id: 'learn',
    label: 'Learn',
    tone: 'bg-sun-soft',
    items: [
      { href: '/learn-ai', label: 'Learn AI', note: 'Short lessons' },
      { href: '/paul-graham', label: 'Paul Graham & YC', note: 'Startup course' },
      { href: '/resources', label: 'Resources', note: 'Checked links' },
      { href: '/blog', label: 'Blog' },
      { href: '/salary-calculator', label: 'Salary calculator', note: 'CTC to in-hand' },
      { href: '/job-offer-comparison', label: 'Compare offers' },
      { href: '/gratuity-calculator', label: 'Gratuity calculator' },
      { href: '/notice-period-calculator', label: 'Notice period calculator' },
    ],
  },
  {
    id: 'teams',
    label: 'For teams',
    tone: 'bg-signal-tint',
    items: [
      { href: '/cold-call-practice', label: 'Cold calling practice', note: 'Sales roleplay' },
      { href: '/ai-calling-roi-calculator', label: 'AI calling ROI calculator' },
      { href: '/voice-ai-calling', label: 'Voice AI calling' },
      { href: '/ai-calling', label: 'AI calling by country', note: 'Rules and languages' },
      { href: '/ai-sales-training', label: 'AI sales training' },
      { href: 'https://cal.com/ajitesh/30min', label: 'Book a free demo', note: '30 minutes' },
    ],
  },
]

function isActive(path: string, href: string) {
  if (href.startsWith('http') || href.startsWith('/#')) return false
  return path === href || path.startsWith(`${href}/`)
}

function ItemLink({ it, path, onGo }: { it: Item; path: string; onGo: () => void }) {
  const ext = it.href.startsWith('http')
  const active = isActive(path, it.href)
  return (
    <Link
      href={it.href}
      onClick={onGo}
      target={ext ? '_blank' : undefined}
      rel={ext ? 'noopener noreferrer' : undefined}
      className={`group flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-small transition-colors duration-fast hover:bg-white ${
        active ? 'bg-white font-bold text-fg' : 'font-semibold text-fg'
      }`}
    >
      <span>
        {it.label}
        {it.note && <span className="block text-caption font-normal text-fg-2">{it.note}</span>}
      </span>
      <span
        aria-hidden="true"
        className="text-fg-3 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:text-signal-strong"
      >
        →
      </span>
    </Link>
  )
}

const GlassNav: React.FC<{ currentPath?: string }> = () => {
  const path = usePathname() || '/'
  const [open, setOpen] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const hoverTimer = useRef<number>()

  useEffect(() => {
    setOpen(null)
    setMobileOpen(false)
  }, [path])

  useEffect(() => {
    if (!open && !mobileOpen) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null)
        setMobileOpen(false)
      }
    }
    const out = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null)
    }
    window.addEventListener('keydown', key)
    window.addEventListener('mousedown', out)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('mousedown', out)
    }
  }, [open, mobileOpen])

  const enter = (id: string) => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setOpen(id), 90)
  }
  const leave = () => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setOpen(null), 160)
  }
  const close = () => {
    setOpen(null)
    setMobileOpen(false)
  }

  return (
    <nav
      ref={ref}
      aria-label="Main"
      className="nav-bar sticky top-0 z-50 border-b border-border/80 bg-bg/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 md:px-6">
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <CubeLogo size={24} />
          <span className="text-[16px] font-bold tracking-[-0.02em] text-fg">
            Auto Interview AI
          </span>
        </Link>

        {/* Desktop groups */}
        <ul className="hidden items-center gap-1 lg:flex">
          {GROUPS.map((g) => {
            const here = g.items.some((it) => isActive(path, it.href))
            const isOpen = open === g.id
            return (
              <li
                key={g.id}
                className="relative"
                onMouseEnter={() => enter(g.id)}
                onMouseLeave={leave}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`menu-${g.id}`}
                  onClick={() => setOpen(isOpen ? null : g.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition-colors duration-fast ${
                    isOpen || here
                      ? 'bg-surface font-semibold text-fg shadow-e1 ring-1 ring-border'
                      : 'font-medium text-fg-2 hover:bg-surface hover:text-fg'
                  }`}
                >
                  {g.label}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    className={`h-3 w-3 transition-transform duration-base ${isOpen ? 'rotate-180' : ''}`}
                  >
                    <path
                      d="M3 4.5 6 7.5 9 4.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
                {isOpen && (
                  <div
                    id={`menu-${g.id}`}
                    className={`nav-panel absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-3xl p-3 shadow-e3 ring-1 ring-border ${g.tone} ${
                      g.items.length > 6 ? 'w-[560px]' : 'w-[340px]'
                    }`}
                  >
                    <div
                      className={`grid gap-1 ${g.items.length > 6 ? 'grid-cols-2' : 'grid-cols-1'}`}
                    >
                      {g.items.map((it) => (
                        <ItemLink key={it.href} it={it} path={path} onGo={close} />
                      ))}
                    </div>
                    {g.all && (
                      <Link
                        href={g.all.href}
                        onClick={close}
                        className="mt-2 flex items-center justify-between rounded-2xl bg-fg px-4 py-3 text-small font-semibold text-white"
                      >
                        {g.all.label} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full px-3.5 py-2 text-sm font-medium !text-fg-2 transition-colors hover:bg-surface hover:!text-fg"
          >
            About
          </Link>
          <Link
            href="/free-mock-interview"
            className="inline-flex items-center justify-center rounded-full bg-signal px-4 py-2 text-sm font-semibold !text-white shadow-e1 transition-colors hover:bg-signal-strong"
          >
            Free mock interview
          </Link>
        </div>

        {/* Phones and small laptops */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-fg shadow-e1 ring-1 ring-border lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
        >
          {mobileOpen ? 'Close' : 'Menu'}
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeWidth={2}
              d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'}
            />
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="menu-mobile"
          className="nav-panel max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-bg px-4 pb-6 pt-1 lg:hidden"
        >
          <Link
            href="/free-mock-interview"
            onClick={close}
            className="mb-3 flex items-center justify-between rounded-3xl bg-signal px-5 py-4 text-body font-bold text-white shadow-lift"
          >
            Free mock interview <span aria-hidden="true">→</span>
          </Link>
          <div className="grid gap-3">
            {GROUPS.map((g) => (
              <details
                key={g.id}
                className={`group rounded-3xl ${g.tone} p-2`}
                open={g.id === 'roles'}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-body font-bold text-fg">
                  {g.label}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-base group-open:rotate-180"
                  >
                    ▾
                  </span>
                </summary>
                <div className="grid gap-0.5 sm:grid-cols-2">
                  {g.items.map((it) => (
                    <ItemLink key={it.href} it={it} path={path} onGo={close} />
                  ))}
                </div>
              </details>
            ))}
            <Link
              href="/about"
              onClick={close}
              className="rounded-3xl bg-surface px-5 py-3 text-body font-semibold text-fg ring-1 ring-border"
            >
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default GlassNav
