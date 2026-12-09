'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Two glass jars: the human calling team's jar is full of coins, the AI agent's holds only its
 * share. Coins keep falling in (more for the human side). Piles pour in when the jars scroll into
 * view. All motion stops under prefers-reduced-motion (css/tailwind.css, .cash-jars).
 */
const FULL = 16

function coins(n: number) {
  return Array.from({ length: Math.min(n, FULL) }, (_, i) => ({
    r: `${((i * 47) % 50) - 25}deg`,
    d: `${i * 0.05}s`,
  }))
}

function stream(n: number, period: number, spread: number) {
  return Array.from({ length: n }, (_, i) => ({
    l: `${((i * 53) % (2 * spread)) - spread - 16}px`,
    d: `${(i * period) / n}s`,
    t: `${period}s`,
    s: `${180 + ((i * 67) % 240)}deg`,
  }))
}

function Coin({
  sym,
  className,
  style,
}: {
  sym: string
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <span
      className={`flex items-center justify-center rounded-full font-black ${className ?? ''}`}
      style={{
        background:
          'radial-gradient(circle at 32% 28%, #FFF6C8 0, #FFD338 30%, #E8A800 72%, #B37A00 100%)',
        boxShadow:
          'inset 0 -3px 0 rgba(120,70,0,.35), inset 0 2px 0 rgba(255,255,255,.6), 0 4px 8px rgba(120,80,0,.3)',
        color: '#9A6500',
        textShadow: '0 1px 0 rgba(255,255,255,.6)',
        ...style,
      }}
    >
      {sym}
    </span>
  )
}

function Jar({
  sym,
  count,
  falling,
  label,
  amount,
  accent,
  shown,
}: {
  sym: string
  count: number
  falling: ReturnType<typeof stream>
  label: string
  amount: string
  accent?: boolean
  shown: boolean
}) {
  return (
    <div className="relative flex flex-col items-center gap-2 pt-20">
      {/* coins falling in, forever */}
      {shown && (
        <div
          className="pointer-events-none absolute left-1/2 top-0 z-10 h-0 w-0"
          aria-hidden="true"
        >
          {falling.map((f, i) => (
            <Coin
              key={i}
              sym={sym}
              className="jar-fall absolute top-0 h-8 w-8 text-[14px]"
              style={
                {
                  left: f.l,
                  animationDuration: f.t,
                  animationDelay: f.d,
                  '--spin': f.s,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}
      {/* open rim */}
      <div
        className="relative z-20 h-5 w-[120px] rounded-[50%] sm:w-40"
        style={{
          border: '5px solid #3A4866',
          background: 'rgba(255,255,255,.35)',
          boxShadow: '0 4px 10px rgba(20,20,20,.2), inset 0 3px 6px rgba(20,20,20,.25)',
        }}
        aria-hidden="true"
      />
      {/* glass */}
      <div
        className="relative -mt-1.5 h-48 w-[132px] overflow-hidden sm:h-56 sm:w-44"
        style={{
          borderRadius: '32px 32px 44px 44px',
          background:
            'linear-gradient(90deg, rgba(255,255,255,.75) 0, rgba(255,255,255,.25) 22%, rgba(255,255,255,.08) 55%, rgba(255,255,255,.45) 100%)',
          border: '2px solid rgba(255,255,255,.9)',
          boxShadow:
            'inset 0 0 0 1px rgba(20,20,20,.08), inset 0 -20px 40px rgba(74,108,247,.10), 0 30px 40px -20px rgba(20,20,20,.35)',
        }}
        aria-hidden="true"
      >
        {shown && (
          <div className="absolute inset-x-0 bottom-1.5 flex flex-wrap-reverse justify-center px-2.5">
            {coins(count).map((c, i) => (
              <Coin
                key={i}
                sym={sym}
                className="jar-drop -mx-0.5 -my-1 h-9 w-9 text-[16px]"
                style={
                  {
                    '--rot': c.r,
                    transform: `rotate(${c.r})`,
                    animationDelay: c.d,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}
        <div
          className="jar-shine absolute left-4 top-5 h-40 w-3 rounded-full"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,0))',
          }}
        />
        <div className="absolute right-5 top-8 h-20 w-1.5 rounded-full bg-white/70" />
      </div>
      <div
        className="-mt-1 h-3 w-36 rounded-[50%] sm:w-44"
        style={{ background: 'radial-gradient(ellipse, rgba(20,20,20,.25), rgba(20,20,20,0) 70%)' }}
        aria-hidden="true"
      />
      <p
        className={`mt-1 text-center text-small font-bold ${accent ? 'text-signal-strong' : 'text-fg-2'}`}
      >
        {label}
      </p>
      <p className="text-center text-h3 font-black tabular-nums text-fg">
        {amount}
        <span className="text-small font-semibold text-fg-2"> / month</span>
      </p>
    </div>
  )
}

export default function CashJars({
  sym,
  callers,
  humanCost,
  aiCost,
  humanAmount,
  aiAmount,
  aiLabel,
}: {
  sym: string
  callers: number
  humanCost: number
  aiCost: number
  humanAmount: string
  aiAmount: string
  aiLabel: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const ratio = humanCost > 0 ? aiCost / humanCost : 0
  const aiCount = humanCost > 0 ? Math.max(1, Math.round(FULL * Math.min(1, ratio))) : 1
  const aiFalling = stream(
    Math.max(1, Math.min(5, Math.round(5 * ratio * 4))),
    ratio > 0.15 ? 1.8 : 3.2,
    34
  )

  return (
    <div
      ref={ref}
      className="cash-jars relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 p-5 shadow-lift md:p-6"
      style={{
        background: 'radial-gradient(120% 90% at 50% 0%, #FFFFFF 0, #EEF1FF 55%, #DCE3FF 100%)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-body font-bold text-fg">Same calls, two ways to pay</p>
        <span
          className="rounded-full px-3.5 py-1.5 text-small font-bold text-white"
          style={{
            background: 'linear-gradient(180deg,#3BB56A,#2FA45B)',
            boxShadow: '0 8px 18px -6px rgba(47,164,91,.6)',
          }}
        >
          {callers} caller{callers === 1 ? '' : 's'} or 1 AI agent
        </span>
      </div>
      <div className="mt-auto flex items-end justify-around gap-2">
        <Jar
          sym={sym}
          count={FULL}
          falling={stream(5, 1.8, 56)}
          label={`Human team (${callers} caller${callers === 1 ? '' : 's'})`}
          amount={humanAmount}
          shown={shown}
        />
        <Jar
          sym={sym}
          count={aiCount}
          falling={aiFalling}
          label={aiLabel}
          amount={aiAmount}
          accent
          shown={shown}
        />
      </div>
    </div>
  )
}
