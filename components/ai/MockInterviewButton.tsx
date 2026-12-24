import Link from 'next/link'

/**
 * The one mock-interview call to action, used everywhere: a pill with a small moving voice
 * meter, so it reads as "this talks". Links to /free-mock-interview, which runs the Tough
 * Tongue AI voice interviewer. Default is the Lesson Cards blue, the site's one accent; `tone="ink"` for a
 * dark pill on a blue-tinted area, `tone="light"` for the rare ink band.
 */
export default function MockInterviewButton({
  label = 'Free mock interview',
  tone = 'signal',
  caption = true,
  role,
}: {
  label?: string
  tone?: 'signal' | 'ink' | 'light'
  caption?: boolean
  role?: string // e.g. "Data Analyst": used in the caption
}) {
  const ink = tone === 'ink'
  const sig = tone === 'signal'
  return (
    <span className="inline-flex max-w-full flex-col gap-1.5 lg:shrink-0">
      <Link
        href="/free-mock-interview"
        className={`group inline-flex min-h-12 max-w-full items-center gap-3 rounded-full py-2 pl-2 pr-5 text-small font-semibold leading-snug transition-[box-shadow,background-color,transform] duration-fast hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal motion-reduce:hover:translate-y-0 lg:h-12 lg:whitespace-nowrap lg:py-0 ${
          sig
            ? 'bg-signal text-white hover:bg-signal-strong'
            : ink
              ? 'bg-ink text-ink-fg hover:bg-ink-2'
              : 'bg-white text-ink hover:bg-white/90'
        }`}
      >
        <span
          aria-hidden="true"
          className={`flex h-8 w-8 shrink-0 items-center justify-center gap-[3px] rounded-full ${sig ? 'bg-white/20' : ink ? 'bg-white/10' : 'bg-ink'}`}
        >
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`mi-bar w-[3px] rounded-full ${sig ? 'bg-white' : ink ? 'bg-signal-on-ink' : 'bg-white'}`}
              style={{ animationDelay: `${i * 140}ms` }}
            />
          ))}
        </span>
        <span className="min-w-0">{label}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="h-4 w-4 shrink-0 transition-transform duration-base group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
      {caption && (
        <span className={`pl-2 text-caption ${tone === 'light' ? 'text-ink-fg-2' : 'text-fg-2'}`}>
          {role ? `${role} questions, out loud` : 'Out loud, with a voice interviewer'} · by Tough
          Tongue AI
        </span>
      )}
    </span>
  )
}
