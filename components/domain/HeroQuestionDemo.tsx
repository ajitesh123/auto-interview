import Link from 'next/link'
import { ROLE_HUBS } from '@/data/roleHubs'

/**
 * Homepage hero, right column: the question bank shown working. Three real reported questions
 * (one per role) behind CSS-only radio tabs; when a tab opens, "what a strong answer covers"
 * ticks through its points and the coverage bar fills. No JavaScript: the radios switch the
 * panels through :has() in css/tailwind.css (.hq-*), and reduced motion shows the final state.
 * Every question, source, month and criterion is read from data/roleHubs at build time.
 */
const PICKS: { slug: string; tab: string; starts: string }[] = [
  { slug: 'product-manager', tab: 'Product', starts: 'How would you improve Google Calendar' },
  { slug: 'data-analyst', tab: 'Data', starts: 'How do you decide which kind of chart' },
  { slug: 'strategy-and-operations', tab: 'Strategy & Ops', starts: 'What are the key buckets' },
]

const ASKED = /\s*\(Asked at (.+?), per (.+?)\)\s*$/

const DEMOS = PICKS.flatMap((p) => {
  const hub = ROLE_HUBS[p.slug]
  if (!hub) return []
  const all = hub.questionGroups.flatMap((g) => g.questions)
  const q = all.find((x) => x.q.startsWith(p.starts))
  if (!q || !q.criteria || q.criteria.length < 3) return []
  const m = q.q.match(ASKED)
  return [
    {
      ...p,
      role: hub.roleName,
      total: all.length,
      question: m ? q.q.replace(ASKED, '') : q.q,
      company: m?.[1],
      site: m?.[2] ?? q.source?.label,
      when: q.reportedAt,
      round: q.round,
      criteria: q.criteria.slice(0, 4),
    },
  ]
})

export default function HeroQuestionDemo() {
  if (DEMOS.length === 0) return null
  return (
    <div className="hq">
      <div className="flex items-center justify-between gap-3 px-4 pb-1 pt-3">
        <h2 className="text-small font-semibold text-fg">A real interview question</h2>
        <span className="hidden text-caption text-fg-3 sm:inline">reported by candidates</span>
      </div>

      <fieldset className="min-w-0 px-3 pt-2">
        <legend className="sr-only">Pick a role</legend>
        <div className="flex flex-wrap gap-1.5">
          {DEMOS.map((d, i) => (
            <span key={d.slug} className="relative">
              <input
                type="radio"
                name="hq-role"
                id={`hq-r${i}`}
                defaultChecked={i === 0}
                className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
              <label
                htmlFor={`hq-r${i}`}
                className="pointer-events-none inline-flex h-11 items-center rounded-full bg-muted px-4 text-caption font-medium text-fg-2 transition-colors duration-fast peer-checked:bg-fg peer-checked:text-bg peer-focus-visible:ring-2 peer-focus-visible:ring-signal peer-focus-visible:ring-offset-2 peer-[:not(:checked):hover]:bg-border peer-[:not(:checked):hover]:text-fg"
              >
                {d.tab}
              </label>
            </span>
          ))}
        </div>
      </fieldset>

      {/* Without :has() support the Product panel shows and the tabs do nothing (acceptable). */}
      <div aria-live="polite">
        {DEMOS.map((d, i) => (
          <div
            key={d.slug}
            role="region"
            aria-label={`${d.role} question`}
            className={`hq-panel hq-p${i} px-4 pb-4 pt-4`}
          >
            <p className="flex flex-wrap gap-x-1.5 text-caption text-fg-3">
              {[
                d.company && `Asked at ${d.company}`,
                d.round && d.round !== 'Interview' ? d.round : undefined,
                [d.site, d.when].filter(Boolean).join(', '),
              ]
                .filter(Boolean)
                .map((part, k) => (
                  <span key={k} className="whitespace-nowrap">
                    {k > 0 && <span aria-hidden="true">· </span>}
                    {part}
                  </span>
                ))}
            </p>
            <p className="mt-2 font-serif text-h3 font-medium leading-snug text-fg">
              “{d.question}”
            </p>

            <div className="mt-4 rounded-xl border border-border bg-bg p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-kicker uppercase tracking-[0.08em] text-fg-3">
                  Strong answer covers
                </span>
                <span className="flex gap-1" aria-hidden="true">
                  {d.criteria.map((_, k) => (
                    <span
                      key={k}
                      className="hq-seg h-1.5 w-4 rounded-full bg-signal"
                      style={{ animationDelay: `${450 + k * 550}ms` }}
                    />
                  ))}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {d.criteria.map((c, k) => (
                  <li key={c} className="flex gap-2.5 text-small text-fg-2">
                    <span
                      aria-hidden="true"
                      className="hq-tick mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-signal bg-signal text-white"
                      style={{ animationDelay: `${450 + k * 550}ms` }}
                    >
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
                        <path
                          d="M2.5 6.2 5 8.5l4.5-5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 flex flex-col">
              <Link
                href={`/${d.slug}#questions`}
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-small font-semibold text-signal-strong"
              >
                All {d.total} {d.role} questions, with model answers
                <span
                  aria-hidden="true"
                  className="transition-transform duration-base group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="/free-mock-interview"
                className="inline-flex min-h-[44px] items-center text-small font-medium text-fg-2 underline decoration-border-strong underline-offset-4 transition-colors duration-fast hover:text-fg hover:decoration-fg"
              >
                Practise questions like this out loud →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
