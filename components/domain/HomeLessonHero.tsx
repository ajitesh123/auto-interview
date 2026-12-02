'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type React from 'react'

/**
 * Homepage hero, the "Lesson Cards + Mitra" board Rahul approved (Dec 3, 2026): a huge headline,
 * Mitra waving "Pick a card", then a row of tilted cards you can actually play. Each card is a tiny
 * lesson that ends on a real page. Numbers are from the site's own data (AmbitionBox, Nov 2026).
 */

const card =
  'lc-card relative flex h-[340px] w-[264px] shrink-0 snap-center flex-col rounded-[22px] p-5 shadow-lift transition-transform duration-base ease-out [rotate:var(--r)] hover:-translate-y-2 hover:[rotate:0deg] sm:h-[360px] sm:w-[280px]'

function OpenerCard() {
  const [pick, setPick] = useState<null | 0 | 1>(null)
  const opts = [
    '“I cut sign-up drop-off from 30% to 12% in three weeks by…”',
    '“I am a passionate, hard-working team player who…”',
  ]
  return (
    <div
      className={`${card} bg-surface ring-1 ring-border`}
      style={{ '--r': '-4deg' } as React.CSSProperties}
    >
      <p className="text-caption font-medium text-fg-3">Pick the stronger opener</p>
      <p className="mt-2 text-h4 font-bold leading-snug text-fg">“Tell me about yourself.”</p>
      <div className="mt-4 space-y-2.5">
        {opts.map((o, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setPick(i as 0 | 1)}
            className={`w-full rounded-2xl p-3 text-left text-caption leading-snug transition-colors duration-fast ${
              pick === null
                ? 'bg-surface ring-2 ring-border hover:ring-border-strong'
                : i === 0
                  ? 'bg-leaf-soft ring-2 ring-leaf'
                  : pick === 1
                    ? 'bg-danger-soft ring-2 ring-danger/60'
                    : 'opacity-50 ring-2 ring-border'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
      {pick !== null && (
        <p className="lc-pop mt-3 text-caption leading-snug text-fg-2">
          <b className={pick === 0 ? 'text-leaf-ink' : 'text-fg'}>
            {pick === 0 ? 'Right.' : 'Not quite.'}
          </b>{' '}
          A number and a result beat adjectives.
        </p>
      )}
      <Link
        href="/tell-me-about-yourself"
        className="mt-auto text-caption font-semibold text-signal-strong"
      >
        Build your answer →
      </Link>
    </div>
  )
}

function PayCard() {
  const [g, setG] = useState(35)
  const [shown, setShown] = useState(false)
  return (
    <div className={`${card} bg-sun text-fg`} style={{ '--r': '2deg' } as React.CSSProperties}>
      <p className="text-caption font-medium">Guess the pay</p>
      <p className="mt-2 text-h3 font-bold leading-tight">Chief of Staff at Google India?</p>
      <input
        aria-label="Your guess in lakh rupees a year"
        type="range"
        min={10}
        max={90}
        value={g}
        onChange={(e) => {
          setG(Number(e.target.value))
          setShown(false)
        }}
        className="mt-7 w-full accent-[rgb(var(--fg))]"
      />
      <div className="mt-1 flex justify-between text-caption">
        <span>₹10 L</span>
        <b className="tabular-nums">₹{g} L</b>
        <span>₹90 L</span>
      </div>
      {shown ? (
        <div className="lc-pop mt-3 rounded-2xl bg-surface p-3">
          <p className="text-[1.75rem] font-bold tabular-nums leading-none tracking-[-0.02em]">
            ₹56.1 L
          </p>
          <p className="mt-1 text-caption text-fg-2">
            Average of 30 reports · AmbitionBox ·{' '}
            <b>
              {Math.abs(g - 56.1) <= 8 ? 'close!' : g > 56.1 ? 'you went high' : 'you went low'}
            </b>
          </p>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShown(true)}
          className="mt-4 rounded-full bg-fg py-2.5 text-small font-semibold text-white transition-transform duration-fast hover:-translate-y-0.5"
        >
          Reveal
        </button>
      )}
      <Link href="/founders-office/salary" className="mt-auto text-caption font-semibold">
        Pay at 67 companies →
      </Link>
    </div>
  )
}

const STAR = [
  ['S', 'The situation', 'One line of context: team, goal, problem.'],
  ['T', 'Your task', 'What you owned, not the team.'],
  ['A', 'What you did', 'Two or three actions, in order. Say “I”.'],
  ['R', 'The result', 'A number, a date, and what you learned.'],
]

function StarCard() {
  const [open, setOpen] = useState(2)
  return (
    <div
      className={`${card} bg-signal text-white`}
      style={{ '--r': '-2deg' } as React.CSSProperties}
    >
      <p className="text-caption font-medium text-white/80">Build a STAR answer</p>
      <div className="mt-3 space-y-2">
        {STAR.map(([k, t, tip], i) => (
          <button
            key={k}
            type="button"
            onClick={() => setOpen(i)}
            className={`block w-full rounded-xl px-3 py-2 text-left text-caption transition-colors duration-fast ${
              open === i ? 'bg-white text-signal-ink' : 'bg-white/15 hover:bg-white/25'
            }`}
          >
            <b>{k}</b> · {t}
            {open === i && <span className="lc-rise mt-1 block font-normal text-fg-2">{tip}</span>}
          </button>
        ))}
      </div>
      <Link href="/star-method" className="mt-auto text-caption font-semibold text-white">
        Write yours step by step →
      </Link>
    </div>
  )
}

function SayCard() {
  return (
    <div
      className={`${card} bg-surface ring-1 ring-border`}
      style={{ '--r': '3deg' } as React.CSSProperties}
    >
      <p className="text-caption font-medium text-fg-3">Say it out loud</p>
      <p className="mt-2 text-h3 font-bold leading-tight text-fg">
        “Walk me through a project you’re proud of.”
      </p>
      <Link
        href="/free-mock-interview"
        aria-label="Start a free mock interview"
        className="group relative mx-auto mt-auto flex h-20 w-20 items-center justify-center rounded-full bg-fg text-white"
      >
        <span className="cta-ping absolute inset-0 rounded-full bg-fg/30" aria-hidden="true" />
        <svg viewBox="0 0 12 16" className="relative h-7 w-6" aria-hidden="true">
          <rect x="3" y="0" width="6" height="10" rx="3" fill="currentColor" />
          <path
            d="M1 7a5 5 0 0 0 10 0M6 12v4"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
          />
        </svg>
      </Link>
      <p className="mt-3 text-center text-caption text-fg-2">
        An AI interviewer asks the follow-ups
      </p>
    </div>
  )
}

function AipmCard() {
  const [open, setOpen] = useState(false)
  return (
    <div
      className={`${card} bg-leaf-soft ring-1 ring-leaf/30`}
      style={{ '--r': '-3deg' } as React.CSSProperties}
    >
      <p className="text-caption font-medium text-leaf-ink">AI PM · asked a lot</p>
      <p className="mt-2 text-h4 font-bold leading-snug text-fg">
        “How would you measure an AI feature that is sometimes wrong?”
      </p>
      {open ? (
        <ul className="mt-3 space-y-1.5 text-caption text-fg">
          {['A user-level success metric', 'What a wrong answer costs', 'How users recover'].map(
            (t, i) => (
              <li key={t} className="lc-rise flex gap-2" style={{ animationDelay: `${i * 90}ms` }}>
                <span className="text-leaf-ink">✓</span>
                {t}
              </li>
            )
          )}
        </ul>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-4 rounded-full bg-fg py-2.5 text-small font-semibold text-white"
        >
          What they listen for
        </button>
      )}
      <Link href="/aipm" className="mt-auto text-caption font-semibold text-leaf-ink">
        30 AI PM questions →
      </Link>
    </div>
  )
}

export default function HomeLessonHero() {
  const [motion, setMotion] = useState(false)
  useEffect(() => {
    try {
      setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    } catch {
      setMotion(false)
    }
  }, [])
  return (
    <section className="overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="mx-auto flex w-full max-w-[1200px] items-end justify-between gap-4 px-5 md:px-8">
        <div className="min-w-0">
          <h1 className="lc-rise text-[clamp(2.6rem,1.2rem+5.6vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.045em] text-fg">
            Learn interviews
            <br />
            by doing them.
          </h1>
          <p
            className="lc-rise mt-5 max-w-[40ch] text-body-lg text-fg-2"
            style={{ animationDelay: '120ms' }}
          >
            Bite-size cards for every round. Answer, get feedback, then practise out loud.
          </p>
          <div className="lc-rise mt-7 flex flex-wrap gap-3" style={{ animationDelay: '220ms' }}>
            <Link
              href="/free-mock-interview"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-small font-semibold text-white transition-transform duration-fast hover:-translate-y-0.5"
            >
              Start free <span aria-hidden="true">→</span>
            </Link>
            <a
              href="#roles"
              className="inline-flex h-12 items-center rounded-full bg-surface px-6 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted"
            >
              Pick your role
            </a>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={motion ? '/static/mitra/idle.webp' : '/static/mitra/idle-still.webp'}
              alt=""
              width={64}
              height={74}
              className="ml-auto h-[74px] w-[64px] drop-shadow-[0_8px_10px_rgba(20,20,20,0.2)] sm:hidden"
            />
          </div>
        </div>
        <div className="relative hidden shrink-0 sm:block">
          <div className="mitra-bubble absolute -left-24 top-2 rounded-2xl rounded-br-md bg-surface px-3.5 py-2 text-small font-semibold text-fg shadow-e2 ring-1 ring-border">
            Pick a card.
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={motion ? '/static/mitra/idle.webp' : '/static/mitra/idle-still.webp'}
            alt="Mitra, the Auto Interview owl"
            width={168}
            height={198}
            className="h-auto w-[132px] drop-shadow-[0_14px_16px_rgba(20,20,20,0.2)] md:w-[168px]"
          />
        </div>
      </div>

      <div
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-10 pt-4 [perspective:1200px] [scrollbar-width:none] md:mt-14 md:gap-7 md:px-[max(2rem,calc((100vw-1200px)/2+2rem))] [&::-webkit-scrollbar]:hidden"
        aria-label="Practice cards"
      >
        <OpenerCard />
        <PayCard />
        <StarCard />
        <SayCard />
        <AipmCard />
      </div>
    </section>
  )
}
