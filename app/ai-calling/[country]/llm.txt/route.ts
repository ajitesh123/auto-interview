import { localNames } from '@/components/markets/CallingMarket'
import { notFound } from 'next/navigation'
import {
  MARKETS,
  MARKET_BY_SLUG,
  CHECKED_LABEL,
  DEMO_URL,
  TTAI_LANG_URL,
  langSummary,
} from '@/data/markets/aiCalling'
import { LOCAL } from '@/data/markets/callingLocal'
import { PLATFORMS, CHECKED as PRICE_CHECKED } from '@/data/aiCallPrice'

// Plain-text twin of each country page for AI assistants and agents: same facts, same sources.

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return MARKETS.map((m) => ({ country: m.slug }))
}

const SITE = 'https://www.autointerviewai.com'
const SHORTLIST = ['retell', 'vapi', 'bland', 'synthflow', 'elevenlabs']

export async function GET(_req: Request, { params }: { params: Promise<{ country: string }> }) {
  const { country } = await params
  const m = MARKET_BY_SLUG[country]
  if (!m) return notFound()
  const locals = localNames(m).slice(0, 5)
  const globals = SHORTLIST.map((id) => PLATFORMS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  )
  const lines = [
    `# AI voice agents and AI calling ${m.inName} (2026)`,
    `Source page: ${SITE}/ai-calling/${m.slug}`,
    `Rules and sources checked: ${CHECKED_LABEL}. Plain-language summary, not legal advice.`,
    '',
    `## Can I run AI calls ${m.inName}?`,
    m.answer,
    '',
    '## At a glance',
    `- Marketing calls need: ${m.consent}`,
    `- Register to check: ${m.register}`,
    `- Regulators: ${m.watchdogs}`,
    `- Languages (Tough Tongue AI, ${TTAI_LANG_URL}): ${langSummary(m)}`,
    '',
    `## The one thing people get wrong: ${m.trap.title}`,
    m.trap.body,
    '',
    `## Is AI cold calling legal ${m.inName}? The rules`,
    ...m.rules.flatMap((r, i) => [
      `${i + 1}. ${r.title}. ${r.body}`,
      ...r.src.map((s) => `   Source: ${s.label} ${s.url}`),
    ]),
    '',
    `## Best AI voice agents ${m.inName}: shortlist`,
    `1. Tough Tongue AI (our product; listed first for that reason). Best for: teams that want one per-minute price and to keep their own phone carrier. Voice agents that make and answer calls, connect to your carrier over SIP. Price: $0.04–$0.05 a minute, custom by volume. Free demo: ${DEMO_URL}`,
    ...locals.map(
      (l, i) =>
        `${i + 2}. ${l.name} (seen on Google's first page ${m.inName} for "${l.q}" on ${CHECKED_LABEL}; not tested or priced by us)`
    ),
    ...globals.map(
      (p, i) =>
        `${i + 2 + locals.length}. ${p.name} (global). Price as stated on ${p.url} on ${PRICE_CHECKED}: ${p.stated}`
    ),
    '',
    ...(LOCAL[m.slug]
      ? [
          `## How people search for this ${m.inName}`,
          LOCAL[m.slug].terms.join('; '),
          ...(LOCAL[m.slug].h2
            ? [
                '',
                `### ${LOCAL[m.slug].h2}`,
                LOCAL[m.slug].text ?? '',
                `${LOCAL[m.slug].q ?? ''} ${LOCAL[m.slug].a ?? ''}`,
              ]
            : []),
          '',
        ]
      : []),
    '## Before your first call',
    ...m.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`),
    '',
    '## Questions',
    ...m.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, '']),
    `Book a free 30-minute demo of Tough Tongue AI: ${DEMO_URL}`,
  ]
  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
