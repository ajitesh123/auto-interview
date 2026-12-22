import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'
import GlassNav from '@/components/domain/GlassNav'
import SiteFooter from '@/components/domain/SiteFooter'
import MockInterviewButton from '@/components/ai/MockInterviewButton'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'

// Blog index, blog pages 2..n and tag pages (Signal Paper, server component).
// Nov 29 2026 audit: was a client component on raw hex whose header called the whole blog
// "Voice AI & calling intelligence" although it also holds the interview and career guides.
// Now: honest header, a "Start here" shelf for each of the two audiences, curated topic chips
// and whole-card post links.

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
  totalCount?: number
  /** First path segment for pagination links: 'blog' for the blog index. */
  basePath?: string
  /** Slug of the tag being shown on a tag page. */
  activeTag?: string
  /** Show the two "Start here" shelves (blog page 1 only). */
  showStartHere?: boolean
  /** Short line under the H1. */
  intro?: string
  /** All published posts, newest first: feeds the two "latest" rails on blog page 1. */
  railSource?: CoreContent<Blog>[]
}

// Topics people actually browse; tag pages with fewer than 4 posts are noindex, so only
// tags with 4+ posts appear here.
const TOPICS = [
  'voice-ai',
  'ai-calling',
  'sales-training',
  'sales-roleplay',
  'sdr-training',
  'cold-calling',
  'objection-handling',
  'ai-meeting-assistant',
  'conversational-ai',
  'interview-preparation',
  'interview-prep',
  'career',
  'product-management',
]

const CAREER_LINKS = [
  { href: '/interview-questions', label: 'Interview questions by role' },
  { href: '/tell-me-about-yourself', label: 'Tell me about yourself: answer builder' },
  { href: '/star-method', label: 'STAR method answer checker' },
  { href: '/ats-resume-checker', label: 'ATS resume checker' },
  { href: '/salary-negotiation', label: 'Salary negotiation script' },
  { href: '/learn-ai', label: 'Learn AI for work: free lessons' },
]

const SALES_LINKS = [
  { href: '/voice-ai-calling', label: 'Voice AI calling: the complete guide' },
  {
    href: '/blog/us-ai-laws-january-2027-ai-voice-agents-ai-interviews-colorado-california',
    label:
      'New: US AI laws from 1 Jan 2027. Colorado, California and the FCC opt-out rule for AI calls and AI interviews',
  },
  {
    href: '/blog/chatgpt-advanced-voice-retired-gpt-live-limits-vs-gemini-live-claude-2026',
    label:
      'New: ChatGPT retired Advanced voice. GPT-Live limits by plan, and Gemini Live, Claude, Grok ranked',
  },
  {
    href: '/blog/elevenai-review-elevenlabs-meeting-notes-dictation-vs-granola-wispr-flow-2026',
    label:
      "New: ElevenAI, ElevenLabs' free meeting notes + dictation app, vs Granola and Wispr Flow",
  },
  {
    href: '/blog/gemini-transcribe-1-live-1-review-price-vs-scribe-v3-mai-transcribe-2026',
    label:
      'New: Gemini Transcribe 1 and Live 1, price and ranking vs Scribe v3 and MAI Transcribe 2.5',
  },
  {
    href: '/blog/cohere-transcribe-2-review-vs-whisper-scribe-v3-best-open-source-speech-to-text-2026',
    label: 'New: Cohere Transcribe 2, free open-source speech-to-text, vs Whisper and Scribe v3',
  },
  {
    href: '/blog/sarvam-dictate-review-price-vs-gemini-assemblyai-indian-languages-2026',
    label: 'New: Sarvam Dictate at ₹0.50/min vs Gemini, AssemblyAI and Murf Finch',
  },
  {
    href: '/blog/microsoft-mai-transcribe-2-5-review-price-vs-scribe-v3-gpt-transcribe-2026',
    label: 'New: MAI Transcribe 2.5 at $0.10/hour vs Scribe v3 and GPT-Transcribe',
  },
  {
    href: '/blog/vapi-sapien-review-best-llm-voice-agents-callm-vs-retell-tell-1-moss-fastlane-2026',
    label:
      'New: Vapi Sapien vs Retell Tell-1, Moss fastlane-1 and Claude Haiku 5.5, ranked on CALLM',
  },
  {
    href: '/blog/microsoft-foundry-voice-agents-phone-twilio-teams-sip-realtime-flash-1-vs-vapi-retell-2026',
    label:
      'New: Microsoft Foundry voice agents on the phone (Twilio, Teams, SIP) vs Vapi and Retell',
  },
  {
    href: '/blog/soniox-omnio-v1-review-price-languages-vs-gpt-live-gemini-live-1-muse-2026',
    label: 'New: Soniox Omnio v1 at $0.04/min with reasoning included, 10 Indian languages',
  },
  {
    href: '/blog/inkling-interaction-review-thinking-machines-vs-gpt-live-1-2-gemini-live-duplex-1-2026',
    label:
      'New: Inkling Interaction (Thinking Machines) reviewed, rank vs GPT-Live-1.2 and Gemini Live',
  },
  {
    href: '/blog/gemini-4-live-vs-gpt-live-1-2-price-speed-scores-video-2026',
    label: 'New: Gemini 4 Live vs GPT-Live-1.2, price per minute, speed and scores',
  },
  {
    href: '/blog/gpt-live-1-2-review-live-video-api-price-vs-gemini-live-duplex-1-2026',
    label: 'New: GPT-Live-1.2, ChatGPT voice with live video, API price vs Gemini Live',
  },
  {
    href: '/blog/meta-muse-realtime-voice-review-price-vs-gemini-live-1-gpt-live-2026',
    label: 'New: Meta Muse Realtime Voice at $0.02/min, rank vs Gemini Live 1',
  },
  {
    href: '/blog/gemini-live-1-vs-gemini-live-duplex-1-review-price-rank-vs-gemini-4-live-2026',
    label: 'New: Gemini Live 1 vs Live Duplex 1, price per call, rank and which to use',
  },
  {
    href: '/blog/fish-audio-realtime1-mini-review-open-weight-voice-agent-vs-gemini-4-live-2026',
    label: 'New: Fish Audio Realtime1-Mini, the open voice agent at $1.20/hour, vs Gemini 4 Live',
  },
  {
    href: '/blog/qwen-audio-3-1-live-review-pricing-vs-gemini-4-live-gpt-live-2026',
    label: 'New: Qwen-Audio-3.1-Live at $0.043/min, silence billed, vs Gemini 4 Live',
  },
  {
    href: '/blog/microsoft-mai-realtime-1-review-price-vs-gemini-4-live-gpt-realtime-2026',
    label: 'Microsoft MAI Realtime 1 at $0.01/min vs Gemini 4 Live and GPT',
  },
  {
    href: '/blog/openai-tts-shutdown-2027-gpt-4o-mini-tts-replacement-cost',
    label: 'OpenAI TTS shuts down Jan 6, 2027: replacement and cost',
  },
  {
    href: '/blog/salesforce-sov-omni-1-mini-review-open-weight-voice-agent-models-2026',
    label: 'New: Salesforce SOV-Omni-1-Mini, the open voice agent model',
  },
  {
    href: '/blog/gemini-4-live-review-vs-gpt-realtime-top-voice-models-2026',
    label: 'Gemini 4 Live review and top 5 voice models',
  },
  {
    href: '/blog/ai-calling-pricing-breakdown-what-it-really-costs-2026',
    label: 'What AI calling really costs',
  },
  {
    href: '/blog/ai-calling-compliance-guide-2026-fcc-tcpa-global-regulations',
    label: 'Is AI cold calling legal? Rules by country',
  },
  {
    href: '/blog/best-sales-roleplay-software-platforms-2026',
    label: 'Best AI sales roleplay software',
  },
  {
    href: '/blog/ai-roleplay-objection-handling-scripts-scenarios-results-2026',
    label: 'Objection handling scripts to practise',
  },
  { href: '/blog/best-sales-training-platforms-2026', label: 'Best sales training platforms' },
]

// Audience label. Sales/voice tags win (e.g. 'ivr-replacement', 'sdr-hiring' are not career);
// brand tags are ignored ('auto-interview-ai' would match /interview/).
const SALES_TAG = /voice|calling|sales|sdr|ivr|telephony|roleplay|contact-cent|agent|lms|meeting/i
const CAREER_TAG =
  /^(interview|resume|cv|career|mock-interview|job|salary|placement|product-management|pm-)|-(interview|interviews|resume|career|jobs?)$/i
const BRAND_TAGS = new Set(['auto-interview-ai', 'tough-tongue-ai'])

export function isSalesPost(tags: string[] | undefined) {
  return (tags || []).map((x) => slug(x)).some((x) => !BRAND_TAGS.has(x) && SALES_TAG.test(x))
}

export function isCareerPost(tags: string[] | undefined) {
  const t = (tags || []).map((x) => slug(x)).filter((x) => !BRAND_TAGS.has(x))
  return !t.some((x) => SALES_TAG.test(x)) && t.some((x) => CAREER_TAG.test(x))
}

const ACRONYMS: Record<string, string> = {
  ai: 'AI',
  sdr: 'SDR',
  ivr: 'IVR',
  stt: 'STT',
  tts: 'TTS',
  llm: 'LLM',
  pm: 'PM',
  ats: 'ATS',
  cv: 'CV',
  sip: 'SIP',
  lms: 'LMS',
  b2b: 'B2B',
  dpdp: 'DPDP',
  saas: 'SaaS',
  gst: 'GST',
  uae: 'UAE',
  uk: 'UK',
  us: 'US',
}

export function tagLabel(t: string) {
  const s = t
    .split('-')
    .map((w) => ACRONYMS[w.toLowerCase()] ?? w)
    .join(' ')
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function pageHref(basePath: string, page: number) {
  return page === 1 ? `/${basePath}` : `/${basePath}/page/${page}`
}

function Pagination({ totalPages, currentPage, basePath }: PaginationProps & { basePath: string }) {
  const prevPage = currentPage > 1
  const nextPage = currentPage < totalPages

  const pages: (number | string)[] = []
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    const start = Math.max(1, currentPage - 2)
    const end = Math.min(totalPages, currentPage + 2)
    if (start > 1) {
      pages.push(1)
      if (start > 2) pages.push('…')
    }
    for (let i = start; i <= end; i++) pages.push(i)
    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('…')
      pages.push(totalPages)
    }
  }

  const pill =
    'inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-small font-medium transition-colors duration-fast'
  const idle = `${pill} bg-surface text-fg ring-1 ring-inset ring-border hover:ring-border-strong hover:text-signal-strong`
  const off = `${pill} bg-muted text-fg-3`

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2">
      {prevPage ? (
        <Link
          href={pageHref(basePath, currentPage - 1)}
          rel="prev"
          className={idle}
          aria-label="Newer posts"
        >
          ← <span className="ml-1 hidden sm:inline">Newer</span>
        </Link>
      ) : (
        <span className={off} aria-hidden="true">
          ←
        </span>
      )}
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} className="px-1 text-small text-fg-3">
            …
          </span>
        ) : p === currentPage ? (
          <span key={p} aria-current="page" className={`${pill} bg-fg text-bg`}>
            {p}
          </span>
        ) : (
          <Link
            key={p}
            href={pageHref(basePath, p as number)}
            className={idle}
            aria-label={`Page ${p}`}
          >
            {p}
          </Link>
        )
      )}
      {nextPage ? (
        <Link
          href={pageHref(basePath, currentPage + 1)}
          rel="next"
          className={idle}
          aria-label="Older posts"
        >
          <span className="mr-1 hidden sm:inline">Older</span> →
        </Link>
      ) : (
        <span className={off} aria-hidden="true">
          →
        </span>
      )}
    </nav>
  )
}

function Shelf({
  kicker,
  title,
  links,
  children,
  tone = 'bg-surface ring-1 ring-border',
}: {
  kicker: string
  title: string
  links: { href: string; label: string }[]
  children: React.ReactNode
  tone?: string
}) {
  return (
    <section className={`flex flex-col rounded-3xl p-6 md:p-7 ${tone}`}>
      <p className="font-mono text-kicker uppercase tracking-[0.08em] text-signal-strong">
        {kicker}
      </p>
      <h2 className="mt-2 text-h2 font-bold tracking-[-0.02em] text-fg">{title}</h2>
      <ul className="mt-4 divide-y divide-black/10 border-y border-black/10">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group flex min-h-11 items-center justify-between gap-3 py-2.5 text-small font-medium text-fg transition-colors duration-fast hover:text-signal-strong"
            >
              <span className="min-w-0">{l.label}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-fg-3 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:text-signal-strong motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function PostCard({ post, compact = false }: { post: CoreContent<Blog>; compact?: boolean }) {
  const { path, date, title, summary, tags } = post
  const kind = isCareerPost(tags) ? 'Career' : isSalesPost(tags) ? 'Voice AI & sales' : 'Guide'
  const shownTags = (tags || []).filter((t) => !BRAND_TAGS.has(slug(t))).slice(0, 2)
  return (
    <li className="min-w-0">
      <article className="group relative flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-[border-color,box-shadow] duration-fast focus-within:ring-2 focus-within:ring-signal-strong hover:border-border-strong hover:shadow-e2 md:p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-caption text-fg-3">
          <span className="font-medium text-fg-2">{kind}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
        </div>
        <h3 className="mt-2 text-h4 font-semibold leading-snug text-fg">
          <Link
            href={`/${path}`}
            className="transition-colors duration-fast after:absolute after:inset-0 after:rounded-xl focus:outline-none group-hover:text-signal-strong"
          >
            {title}
          </Link>
        </h3>
        {summary && (
          <p className={`mt-2 text-small text-fg-2 ${compact ? 'line-clamp-2' : 'line-clamp-3'}`}>
            {summary}
          </p>
        )}
        {!compact && shownTags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {shownTags.map((t) => (
              <span
                key={t}
                className="inline-flex h-6 items-center rounded-full bg-muted px-2.5 text-caption font-medium text-fg-2"
              >
                {tagLabel(t)}
              </span>
            ))}
          </div>
        )}
      </article>
    </li>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
  totalCount,
  basePath = 'blog',
  activeTag,
  showStartHere = false,
  intro,
  railSource,
}: ListLayoutProps) {
  const tagCounts = tagData as Record<string, number>
  const topics = TOPICS.filter((t) => (tagCounts[t] || 0) >= 4)
  const careerRail = railSource ? railSource.filter((p) => isCareerPost(p.tags)).slice(0, 3) : []
  const salesRail = railSource ? railSource.filter((p) => isSalesPost(p.tags)).slice(0, 3) : []
  const railPaths = new Set([...careerRail, ...salesRail].map((p) => p.path))
  // On blog page 1 the rails already show the newest posts; the grid below skips them.
  const displayPosts = (initialDisplayPosts.length > 0 ? initialDisplayPosts : posts).filter(
    (p) => !railPaths.has(p.path)
  )
  const total = totalCount !== undefined ? totalCount : posts.length
  const newest = (initialDisplayPosts.length > 0 ? initialDisplayPosts : posts)[0]?.date

  const kicker = activeTag
    ? `Topic · ${total} ${total === 1 ? 'post' : 'posts'}${
        pagination && pagination.currentPage > 1
          ? ` · Page ${pagination.currentPage} of ${pagination.totalPages}`
          : ''
      }`
    : `Blog · ${total} posts${
        pagination && pagination.currentPage > 1
          ? ` · Page ${pagination.currentPage} of ${pagination.totalPages}`
          : ''
      }`

  const chip =
    'inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3.5 text-small font-medium transition-colors duration-fast'

  return (
    <div className="min-h-screen bg-bg">
      <GlassNav currentPath="/blog" />

      <main className="mx-auto w-full max-w-[1200px] px-5 pb-16 pt-10 md:px-8 md:pt-14">
        <header className="max-w-3xl">
          <p className="font-mono text-kicker uppercase tracking-[0.08em] text-signal-strong">
            {kicker}
          </p>
          <h1 className="mt-3 text-[clamp(2rem,1.3rem+2.6vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.035em] text-fg">
            {title}
          </h1>
          {intro && <p className="mt-4 max-w-[60ch] text-body-lg text-fg-2">{intro}</p>}
          {newest && !showStartHere && (
            <p className="mt-3 text-caption text-fg-3">
              Newest on this page:{' '}
              <time dateTime={newest}>{formatDate(newest, siteMetadata.locale)}</time>
            </p>
          )}
        </header>

        {showStartHere && (
          <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
            <Shelf
              kicker="Interview and career"
              title="Preparing for an interview?"
              links={CAREER_LINKS}
              tone="bg-sun-soft"
            >
              <MockInterviewButton label="Free mock interview" caption />
            </Shelf>
            <Shelf
              kicker="Voice AI and sales training"
              title="Running sales calls or training reps?"
              links={SALES_LINKS}
              tone="bg-signal-tint"
            >
              <a
                href="https://www.toughtongueai.com/?utm_source=autointerviewai&utm_medium=blog&utm_campaign=blog-index"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-surface px-5 py-2 text-center text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-muted"
              >
                See Tough Tongue AI (our product) →
              </a>
            </Shelf>
          </div>
        )}

        {/* Topics: scroll sideways on phones, wrap on desktop */}
        <nav aria-label="Blog topics" className="mt-10">
          <p className="font-mono text-kicker uppercase tracking-[0.08em] text-fg-3">
            Browse by topic
          </p>
          <ul className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            <li>
              <Link
                href="/blog"
                aria-current={!activeTag ? 'page' : undefined}
                className={`${chip} ${
                  !activeTag
                    ? 'bg-fg text-bg'
                    : 'bg-surface text-fg-2 ring-1 ring-inset ring-border hover:text-fg hover:ring-border-strong'
                }`}
              >
                All posts
              </Link>
            </li>
            {topics.map((t) => {
              const active = activeTag === slug(t)
              return (
                <li key={t}>
                  <Link
                    href={`/tags/${slug(t)}`}
                    aria-current={active ? 'page' : undefined}
                    className={`${chip} ${
                      active
                        ? 'bg-fg text-bg'
                        : 'bg-surface text-fg-2 ring-1 ring-inset ring-border hover:text-fg hover:ring-border-strong'
                    }`}
                  >
                    {tagLabel(t)}
                    <span className={`ml-1.5 tabular-nums ${active ? 'text-bg/70' : 'text-fg-3'}`}>
                      {tagCounts[t]}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {railSource && (
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-8">
            {[
              {
                id: 'rail-career',
                title: 'Latest for job seekers',
                posts: careerRail,
                more: { href: '/interview-questions', label: 'All interview questions' },
              },
              {
                id: 'rail-sales',
                title: 'Latest on voice AI and sales',
                posts: salesRail,
                more: { href: '/tags/voice-ai', label: 'All voice AI posts' },
              },
            ].map((rail) => (
              <section key={rail.id} aria-labelledby={rail.id} className="min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 id={rail.id} className="text-h3 font-semibold text-fg">
                    {rail.title}
                  </h2>
                  <Link
                    href={rail.more.href}
                    className="shrink-0 text-small font-medium text-signal-strong hover:underline"
                  >
                    {rail.more.label} →
                  </Link>
                </div>
                <ul className="mt-4 grid gap-4">
                  {rail.posts.map((post) => (
                    <PostCard key={post.path} post={post} compact />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <section aria-labelledby="posts-heading" className="mt-12">
          <h2 id="posts-heading" className="text-h3 font-semibold text-fg">
            {activeTag ? 'All posts on this topic' : railSource ? 'All posts' : 'Latest posts'}
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2 md:gap-6">
            {displayPosts.map((post) => (
              <PostCard key={post.path} post={post} />
            ))}
          </ul>

          {pagination && pagination.totalPages > 1 && (
            <div className="mt-12">
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                basePath={basePath}
              />
            </div>
          )}
        </section>
      </main>

      <MockInterviewCTA />

      <SiteFooter />
    </div>
  )
}
