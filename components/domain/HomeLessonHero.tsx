'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

/**
 * Homepage hero, the "Lesson Cards + Mitra" board Rahul approved (Dec 3, 2026): a huge headline,
 * Mitra waving "Pick a card", then a row of tilted cards you can actually play. Each card is a tiny
 * lesson that ends on a real page. Numbers are from the site's own data (AmbitionBox, Nov 2026).
 */

// Full-size cards: a fixed width only in the phone scroller; on wider screens they fill a grid
// column, so no card ever sits on top of another.
const card =
  'lc-card relative flex min-h-[340px] w-[272px] shrink-0 snap-center flex-col rounded-[22px] p-5 shadow-lift transition-transform duration-base ease-out hover:-translate-y-1.5 sm:w-auto'

function OpenerCard() {
  const [pick, setPick] = useState<null | 0 | 1>(null)
  const opts = [
    '“I cut sign-up drop-off from 30% to 12% in three weeks by…”',
    '“I am a passionate, hard-working team player who…”',
  ]
  return (
    <div className={`${card} bg-surface ring-1 ring-border`}>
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
    <div className={`${card} bg-sun text-fg`}>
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
    <div className={`${card} bg-signal text-white`}>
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
    <div className={`${card} bg-surface ring-1 ring-border`}>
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
    <div className={`${card} bg-leaf-soft ring-1 ring-leaf/30`}>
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

const GUESS = [
  ['People in Bengaluru', 'Start from the city’s population.'],
  ['Who drinks chai', 'Take a share, and say why.'],
  ['Cups a day each', 'How often, on an ordinary day.'],
]

function GuessCard() {
  const [step, setStep] = useState(0)
  return (
    <div className={`${card} bg-surface ring-1 ring-border`}>
      <p className="text-caption font-medium text-fg-3">Build a guesstimate</p>
      <p className="mt-2 text-h4 font-bold leading-snug text-fg">
        “How many cups of chai are sold in Bengaluru each day?”
      </p>
      <ol className="mt-4 space-y-2">
        {GUESS.slice(0, step).map(([t, tip], i) => (
          <li key={t} className="lc-rise rounded-xl bg-sun-soft px-3 py-2 text-caption">
            <b>
              {i + 1}. {t}
            </b>
            <span className="block text-fg-2">{tip}</span>
          </li>
        ))}
      </ol>
      {step < GUESS.length ? (
        <button
          type="button"
          onClick={() => setStep(step + 1)}
          className="mt-3 rounded-full bg-fg py-2.5 text-small font-semibold text-white"
        >
          {step === 0 ? 'Show the first step' : 'Next step'}
        </button>
      ) : (
        <p className="lc-pop mt-3 text-caption font-semibold text-fg">
          Multiply, then sanity-check the number out loud.
        </p>
      )}
      <Link
        href="/guesstimate-practice"
        className="mt-auto pt-3 text-caption font-semibold text-signal-strong"
      >
        Practise with real answers →
      </Link>
    </div>
  )
}

const PICKS = [
  { slug: 'fde', label: 'Forward Deployed Engineer', tone: 'bg-signal text-white' },
  { slug: 'aipm', label: 'AI Product Manager', tone: 'bg-leaf-soft text-fg' },
  { slug: 'chief-of-staff', label: 'Chief of Staff', tone: 'bg-sun text-fg' },
  { slug: 'ai-engineer', label: 'AI Engineer', tone: 'bg-surface text-fg ring-1 ring-border' },
]

/** Mitra's "Pick a card." opens four role cards that go straight to those guides. */
function PickMenu({ id, open, onClose }: { id: string; open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  if (!open) return null
  return (
    <div
      id={id}
      className="lc-pop absolute right-0 top-full z-30 mt-3 w-[300px] rounded-3xl bg-surface p-3 shadow-e3 ring-1 ring-border"
    >
      <p className="px-2 pb-2 pt-1 text-caption font-semibold text-fg-3">Pick your role</p>
      <div className="grid grid-cols-2 gap-2">
        {PICKS.map((p) => (
          <Link
            key={p.slug}
            href={`/${p.slug}`}
            className={`flex min-h-[84px] flex-col justify-between rounded-2xl p-3 text-small font-bold leading-snug transition-transform duration-fast hover:-translate-y-0.5 ${p.tone}`}
          >
            {p.label}
            <span aria-hidden="true" className="text-caption font-semibold opacity-80">
              Open →
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export type RailRole = {
  slug: string
  name: string
  short: string
  question: string
  company?: string
  questions: number
  pay?: string
}

const TONES = [
  { box: 'bg-sun text-fg', sub: 'text-fg/70', chip: 'bg-white/70' },
  { box: 'bg-signal text-white', sub: 'text-white/75', chip: 'bg-white/20' },
  { box: 'bg-leaf-soft text-fg ring-1 ring-leaf/25', sub: 'text-fg-2', chip: 'bg-white/80' },
  { box: 'bg-surface text-fg ring-1 ring-border', sub: 'text-fg-2', chip: 'bg-muted' },
]

function RoleCard({ r, i, hidden }: { r: RailRole; i: number; hidden?: boolean }) {
  const t = TONES[i % TONES.length]
  return (
    <Link
      href={`/${r.slug}`}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      className={`flex h-[300px] w-[272px] shrink-0 flex-col rounded-[22px] p-5 shadow-lift transition-transform duration-base ease-out hover:-translate-y-1.5 ${t.box}`}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-h3 font-bold leading-tight">{r.short}</span>
        <span
          className={`rounded-full px-2.5 py-1 text-caption font-semibold tabular-nums ${t.chip}`}
        >
          {r.questions} questions
        </span>
      </span>
      <span className={`mt-1 text-caption ${t.sub}`}>{r.name}</span>
      {r.question && (
        <span className="mt-4 line-clamp-4 text-body font-semibold leading-snug">
          “{r.question}”
        </span>
      )}
      <span className={`mt-auto text-caption ${t.sub}`}>
        {r.company ? `Asked at ${r.company}` : 'Practice question'}
        {r.pay ? ` · ${r.pay}` : ''}
      </span>
      <span className="mt-2 text-small font-semibold">Open the guide →</span>
    </Link>
  )
}

function RoleRail({ roles }: { roles: RailRole[] }) {
  return (
    <div className="lc-rail group relative mt-10 md:mt-14" aria-label="Role guides">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bg to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bg to-transparent md:w-24" />
      <div className="lc-rail-scroll overflow-x-auto pb-8 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="lc-marquee flex w-max gap-5 px-5 md:gap-6">
          {roles.map((r, i) => (
            <RoleCard key={r.slug} r={r} i={i} />
          ))}
          {/* second copy makes the loop seamless; hidden from screen readers and keyboard */}
          {roles.map((r, i) => (
            <RoleCard key={`${r.slug}-b`} r={r} i={i} hidden />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HomeLessonHero({ roles }: { roles: RailRole[] }) {
  const [motion, setMotion] = useState(false)
  const [picks, setPicks] = useState(false)
  const closePicks = () => setPicks(false)
  useEffect(() => {
    try {
      setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    } catch {
      setMotion(false)
    }
  }, [])
  return (
    <section className="overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="relative z-20 mx-auto flex w-full max-w-[1200px] items-end justify-between gap-4 px-5 md:px-8">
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
            <div className="relative ml-auto sm:hidden">
              <button
                type="button"
                onClick={() => setPicks(!picks)}
                aria-expanded={picks}
                aria-controls="mitra-picks-sm"
                aria-label="Mitra: pick a role"
                className="block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={motion ? '/static/mitra/stand.webp' : '/static/mitra/stand-still.webp'}
                  alt=""
                  width={64}
                  height={74}
                  className="h-[74px] w-[64px] drop-shadow-[0_8px_10px_rgba(20,20,20,0.2)]"
                />
              </button>
              <PickMenu id="mitra-picks-sm" open={picks} onClose={closePicks} />
            </div>
          </div>
        </div>
        <div className="relative hidden shrink-0 sm:block">
          <button
            type="button"
            onClick={() => setPicks(!picks)}
            aria-expanded={picks}
            aria-controls="mitra-picks"
            className="mitra-bubble absolute -left-28 top-2 z-10 inline-flex items-center gap-1.5 rounded-2xl rounded-br-md bg-surface px-3.5 py-2 text-small font-semibold text-fg shadow-e2 ring-1 ring-border transition-colors duration-fast hover:bg-sun-soft"
          >
            Pick a card. <span aria-hidden="true">{picks ? '×' : '▾'}</span>
          </button>
          <button
            type="button"
            onClick={() => setPicks(!picks)}
            aria-label="Mitra: pick a role"
            className="block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={motion ? '/static/mitra/stand.webp' : '/static/mitra/stand-still.webp'}
              alt="Mitra, the Auto Interview owl"
              width={168}
              height={198}
              className="h-auto w-[132px] drop-shadow-[0_14px_16px_rgba(20,20,20,0.2)] transition-transform duration-base hover:-translate-y-1 md:w-[168px]"
            />
          </button>
          <PickMenu id="mitra-picks" open={picks} onClose={closePicks} />
        </div>
      </div>

      <RoleRail roles={roles} />

      <div className="mx-auto mt-14 w-full max-w-[1200px] px-5 md:mt-20 md:px-8">
        <p className="text-small font-semibold text-signal-strong">Try a card · 30 seconds each</p>
        <h2 className="mt-2 text-[clamp(1.9rem,1.3rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-fg">
          Practise one thing right now.
        </h2>
      </div>
      <div
        className="mx-auto mt-8 flex w-full max-w-[1200px] snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible md:px-8 lg:grid-cols-3 lg:gap-6 [&::-webkit-scrollbar]:hidden"
        aria-label="Practice cards"
      >
        <OpenerCard />
        <PayCard />
        <StarCard />
        <SayCard />
        <AipmCard />
        <GuessCard />
      </div>
    </section>
  )
}
