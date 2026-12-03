import type { ReactNode } from 'react'

/**
 * Lesson Cards for blog posts (Dec 2026): a grid of short coloured cards, one idea each. Every word
 * is plain server-rendered HTML (search engines and AI answer engines read it as normal text);
 * the only motion is a gentle rise as the grid scrolls in, off under reduced motion.
 *
 * <LessonCards cards={[{ tag: 'Step 1', title: 'Plan', body: 'Two hours, one problem.' }]} />
 */
export interface LessonCard {
  title: string
  body?: ReactNode
  tag?: string
  /** sun, blue, leaf or white; default cycles through them */
  tone?: 'sun' | 'blue' | 'leaf' | 'white'
  href?: string
}

const TONES = {
  sun: 'bg-sun text-fg',
  blue: 'bg-signal text-white',
  leaf: 'bg-leaf-soft text-fg ring-1 ring-leaf/25',
  white: 'bg-surface text-fg ring-1 ring-border',
} as const
const CYCLE: (keyof typeof TONES)[] = ['sun', 'blue', 'leaf', 'white']

export default function LessonCards({
  cards,
  label,
  numbered = false,
}: {
  cards: LessonCard[]
  label?: string
  numbered?: boolean
}) {
  const cols =
    cards.length === 2 || cards.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
  return (
    <div className="not-prose my-8">
      {label && <p className="mb-3 text-small font-semibold text-signal-strong">{label}</p>}
      <ol className={`grid gap-4 ${cols}`}>
        {cards.map((c, i) => {
          const tone = c.tone ?? CYCLE[i % CYCLE.length]
          const sub = tone === 'blue' ? 'text-white/85' : 'text-fg-2'
          const inner = (
            <>
              <span className="flex items-center gap-2">
                {numbered && (
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-caption font-bold ${tone === 'blue' ? 'bg-white/20' : 'bg-white/80 ring-1 ring-black/5'}`}
                  >
                    {i + 1}
                  </span>
                )}
                {c.tag && <span className={`text-caption font-semibold ${sub}`}>{c.tag}</span>}
              </span>
              <span className="mt-2 block text-h4 font-bold leading-snug">{c.title}</span>
              {c.body && (
                <span className={`mt-1.5 block text-small leading-relaxed ${sub}`}>{c.body}</span>
              )}
              {c.href && <span className="mt-auto pt-3 text-caption font-semibold">Open →</span>}
            </>
          )
          const cls = `lc-rise flex h-full flex-col rounded-3xl p-5 shadow-lift transition-transform duration-base hover:-translate-y-1 ${TONES[tone]}`
          return (
            <li key={c.title} style={{ animationDelay: `${i * 70}ms` }} className="list-none">
              {c.href ? (
                <a href={c.href} className={cls}>
                  {inner}
                </a>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
