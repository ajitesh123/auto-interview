import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import RecommendationLetterMaker from '@/components/recommendation/RecommendationLetterMaker'
import NextStepPicker from '@/components/resources/NextStepPicker'
import { PICKER_ROLES } from '@/data/pickerRoles'
import { type LetterId, LETTERS, SAMPLES, write } from '@/data/recommendation/engine'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { KIT_PATHS, ROLE_KITS } from '@/data/roleKits'
import { publisherRef } from '@/lib/siteEntities'

const PAGE_URL = 'https://www.autointerviewai.com/letter-of-recommendation'
const UPDATED = '2027-01-01'
const TITLE = 'Letter of Recommendation: Template, 7 Samples, Free Maker'
const DESC =
  'Recommendation letter templates for a job, student, intern or character reference, plus the email to ask for one. Fill it in, then copy or save in Word.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ['/static/images/og-interview-ready.png'],
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: 'Auto Interview AI',
    type: 'website',
  },
  twitter: { card: 'summary', title: TITLE, description: DESC },
}

const container = 'mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'

const H2: Record<LetterId, string> = {
  job: 'Recommendation letter sample for a job (employee)',
  student: 'Letter of recommendation sample for a student',
  internship: 'Internship recommendation letter sample',
  character: 'Character reference letter sample',
  linkedin: 'LinkedIn recommendation example',
  ask: 'How to ask for a letter of recommendation (email sample)',
  thanks: 'Thank-you note after a recommendation',
}
const NOTES: Record<LetterId, { use: string; works: string }> = {
  job: {
    use: 'Written by someone who managed the person, or a client who paid for their work.',
    works:
      'It gives one piece of work and what changed, then a plain “I would hire her again”. That sentence is the one employers look for.',
  },
  student: {
    use: 'Written by a teacher who marked their work or guided a project. For MS, MBA and scholarship applications.',
    works:
      'The story could only be about this student. A letter that fits anyone in the class helps nobody.',
  },
  internship: {
    use: 'Written by the person who gave the intern their tasks, usually in the last week.',
    works:
      'It names work the company still uses. That answers the real question about an intern: did they finish anything?',
  },
  character: {
    use: 'Written by someone who knows the person outside work: a neighbour, coach, community leader or family friend.',
    works:
      'It says what the writer does not know. Being honest about that makes the rest easier to believe.',
  },
  linkedin: {
    use: 'Public and short. Anyone you worked with can write one.',
    works: 'Two short paragraphs, one story. No “hard-working team player”.',
  },
  ask: {
    use: 'For the person applying. Send this before you send any forms.',
    works:
      'It reminds them how they know you, gives the deadline and makes it easy to say no. A slow yes is worse than a quick no.',
  },
  thanks: {
    use: 'Send it as soon as the letter is in. Most people forget.',
    works: 'You may need the same person again. Telling them the result is the part they remember.',
  },
}

const WEAK: { weak: string; strong: string; why: string }[] = [
  {
    weak: 'Priya is hard-working and sincere.',
    strong: 'Priya rebuilt the weekly sales report that 60 store managers depend on.',
    why: 'Anyone can be called hard-working. Only Priya did this.',
  },
  {
    weak: 'He was one of my best students.',
    strong: 'Karan asks the question that shows where the class has misunderstood something.',
    why: 'A habit you saw says more than a rank you cannot prove.',
  },
  {
    weak: 'She would be an asset to any organisation.',
    strong: 'I would hire her again.',
    why: 'Short, personal and hard to fake.',
  },
  {
    weak: 'He has no weaknesses.',
    strong: 'I have never managed him at work, so I can speak only about the person.',
    why: 'Saying what you do not know makes the rest believable.',
  },
]

const PARTS: [string, string][] = [
  ['Who you are to them', 'Your role, where, and for how long. One or two sentences.'],
  ['One piece of work', 'What they did, told as a small story, with what changed because of it.'],
  ['One or two strengths', 'Habits you saw yourself, not adjectives.'],
  [
    'A clear recommendation',
    '“I would hire her again” or “I believe he is ready for this programme”.',
  ],
  ['How to reach you', 'Your title and an email or phone number that works.'],
]

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What should a letter of recommendation include?',
    a: 'Five things: how you know the person and for how long, one piece of work with what changed because of it, one or two strengths you saw yourself, a clear sentence that you recommend them, and how to reach you. One page is enough.',
  },
  {
    q: 'Who should write my recommendation letter?',
    a: 'The person who saw your work most closely, not the person with the biggest title. For a job that is usually a direct manager. For a degree it is a teacher who marked your work or guided your project.',
  },
  {
    q: 'What is the difference between a recommendation letter and a reference letter?',
    a: 'A recommendation letter supports one application and is usually addressed to that employer or university. A reference letter is more general and can be used more than once. Many people use the two names for the same thing, so send whichever the form asks for.',
  },
  {
    q: 'Can I write my own recommendation letter?',
    a: 'You can send notes or a draft if the writer asks for one, but they must check it, change it and agree with every line, because it goes out in their name. Many universities ask the writer to upload it directly and say so on the form. Never send a letter the writer has not seen.',
  },
  {
    q: 'How do I ask for a recommendation letter?',
    a: 'Ask by email or in person, well before the deadline. Say what it is for, remind them of the work you did together, and give them an easy way to say no. Once they agree, send your CV, the deadline and a half-page of notes. The email sample on this page has the wording.',
  },
  {
    q: 'How long should a recommendation letter be?',
    a: 'One page, about 200 to 350 words, unless the form gives a limit. A short letter with one real story is stronger than two pages of praise.',
  },
  {
    q: 'What if I cannot write a good letter for someone?',
    a: 'Say no early and kindly: “I do not know your work well enough to write a strong letter.” It gives them time to ask someone who does.',
  },
]

function Section({
  id,
  meta,
  title,
  intro,
  children,
}: {
  id: string
  meta: string
  title: string
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-32">
      <header className="max-w-2xl">
        <p className={`${kicker} text-signal`}>{meta}</p>
        <h2 id={`${id}-t`} className="mt-2 text-h2 font-bold tracking-[-0.02em] text-fg">
          {title}
        </h2>
        {intro && <p className="mt-3 text-body text-fg-2">{intro}</p>}
      </header>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default function LetterOfRecommendationPage() {
  const roleLetters = ROLE_HUB_LIST.filter((h) => ROLE_KITS[h.slug])
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': PAGE_URL,
      name: TITLE,
      url: PAGE_URL,
      description: DESC,
      dateModified: UPDATED,
      inLanguage: 'en',
      publisher: publisherRef,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autointerviewai.com' },
        { '@type': 'ListItem', position: 2, name: 'Letter of recommendation', item: PAGE_URL },
      ],
    },
  ]

  return (
    <DomainLayout currentPath="/letter-of-recommendation">
      <div className="bg-bg text-fg">
        {schema.map((s, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))}

        <div className={`${container} pb-6 pt-8 md:pt-12`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-caption text-fg-3">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-fg">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg-2">Letter of recommendation</span>
          </nav>
          <header className="mt-3 max-w-3xl">
            <p className={`${kicker} text-signal`}>7 letters and notes · Updated 1 Jan 2027</p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              Letter of recommendation maker
            </h1>
            <p className="mt-3 text-body-lg text-fg-2">
              Pick who it is for, add one true story, and copy the letter or download it in Word.
            </p>
          </header>
        </div>

        <div className={container} id="maker" style={{ scrollMarginTop: 88 }}>
          <h2 className="sr-only">Make your recommendation letter</h2>
          <RecommendationLetterMaker />
        </div>

        <div className={`${container} space-y-16 py-12 md:space-y-20 md:py-16`}>
          <Section
            id="format"
            meta="5 parts · one page"
            title="Recommendation letter format"
            intro="A recommendation letter says how you know someone, tells one story about their work, and ends with a clear yes. Keep it to one page, in this order."
          >
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PARTS.map(([t, b], i) => (
                <li key={t} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-signal-tint text-small font-bold text-signal-ink">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-h4 font-semibold text-fg">{t}</h3>
                  <p className="mt-1 text-small text-fg-2">{b}</p>
                </li>
              ))}
            </ol>
          </Section>

          {LETTERS.map((l, i) => {
            const w = write(l.id, SAMPLES[l.id])
            return (
              <Section
                key={l.id}
                id={l.id}
                meta={`Sample ${i + 1} of ${LETTERS.length} · ${l.when}`}
                title={H2[l.id]}
                intro={NOTES[l.id].use}
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="min-w-0 lg:col-span-8">
                    <div className="rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-7">
                      {l.kind === 'Email' && (
                        <p className="mb-4 border-b border-border pb-3 text-small text-fg-2">
                          Subject: <strong className="font-semibold text-fg">{w.subject}</strong>
                        </p>
                      )}
                      <div className="whitespace-pre-wrap break-words text-body text-fg">
                        {w.body}
                      </div>
                    </div>
                  </div>
                  <aside className="min-w-0 lg:col-span-4">
                    <div className="rounded-3xl bg-sun-soft p-5">
                      <p className="text-small font-semibold text-fg">Why it works</p>
                      <p className="mt-1 text-small text-fg-2">{NOTES[l.id].works}</p>
                      <p className="mt-4 text-small font-semibold text-fg">Before you send it</p>
                      <p className="mt-1 text-small text-fg-2">{l.tip}</p>
                      <a
                        href={`#make-${l.id}`}
                        className="mt-4 inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-small font-semibold text-white hover:bg-fg/85"
                      >
                        Fill this one in
                      </a>
                    </div>
                  </aside>
                </div>
              </Section>
            )
          })}
          <p className="!mt-6 text-caption text-fg-3">
            People, companies and colleges in these samples are made up.
          </p>

          <Section id="weak" meta="4 lines to fix" title="Weak lines and what to write instead">
            <ul className="grid gap-4 md:grid-cols-2">
              {WEAK.map((r) => (
                <li key={r.weak} className="rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-6">
                  <p className="text-caption font-semibold text-fg-3">Weak</p>
                  <p className="text-body text-fg-2 line-through decoration-fg-3/50">{r.weak}</p>
                  <p className="mt-3 text-caption font-semibold text-success">Better</p>
                  <p className="text-body font-medium text-fg">{r.strong}</p>
                  <p className="mt-3 text-small text-fg-2">{r.why}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            id="roles"
            meta={`${roleLetters.length} roles`}
            title="Recommendation letters by role"
            intro="What to praise changes with the job. Each of these has its own sample, the qualities that matter and a brief to send your writer."
          >
            <ul className="flex flex-wrap gap-2">
              {roleLetters.map((h) => (
                <li key={h.slug}>
                  <Link
                    href={KIT_PATHS.lor(h.slug)}
                    className="inline-flex min-h-11 items-center rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-border hover:bg-sun-soft"
                  >
                    {h.roleName} letter
                  </Link>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            id="next"
            meta="While you wait for the letter"
            title="What are you preparing for?"
            intro="The letter opens the door. Pick your role and see what to do before the interview."
          >
            <div className="max-w-2xl">
              <NextStepPicker roles={PICKER_ROLES} />
            </div>
          </Section>

          <Section id="faq" meta={`FAQ · ${FAQ.length} questions`} title="Quick answers">
            <div className="max-w-3xl space-y-3">
              {FAQ.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-2xl bg-surface ring-1 ring-border open:shadow-lift"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-fg">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="text-fg-3 transition-transform duration-base group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-body text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </DomainLayout>
  )
}
