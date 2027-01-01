import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import NextStepPicker from '@/components/resources/NextStepPicker'
import ResignationLetterMaker from '@/components/resignation/ResignationLetterMaker'
import { PICKER_ROLES } from '@/data/pickerRoles'
import { type LetterId, lastDay, LETTERS, longDate, SAMPLE, write } from '@/data/resignation/engine'
import { publisherRef } from '@/lib/siteEntities'

const PAGE_URL = 'https://www.autointerviewai.com/resignation-letter'
const UPDATED = '2027-01-01'
const TITLE = 'Resignation Letter Maker: 7 Letters and Emails (Free, Word)'
const DESC =
  'Free resignation letter format and maker: simple, email, immediate, personal reasons, early release, relieving letter request and goodbye. Copy or download in Word.'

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
const link =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'

/** All read for the notice period calculator (27 Nov 2026); same documents, same wording. */
const SRC = {
  wages: {
    label: 'Code on Wages, 2019, s.17(2) (India Code)',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/15793/1/aA2019-29.pdf',
  },
  era: {
    label: 'Employment Rights Act 1996, s.86(2) (legislation.gov.uk)',
    url: 'https://legislation.gov.uk/ukpga/1996/18/section/86',
  },
  mn: {
    label: 'Minnesota Department of Labor and Industry, Termination FAQs',
    url: 'https://dli.mn.gov/business/employment-practices/termination-faqs',
  },
  acas: {
    label: 'Acas, When the notice period starts (updated 24 Nov 2025)',
    url: 'https://www.acas.org.uk/notice-periods/when-the-notice-period-starts',
  },
}

const SAMPLE_LWD = longDate(lastDay(SAMPLE))
const THIRTY = longDate(lastDay({ ...SAMPLE, notice: 30 }))
const NINETY = longDate(lastDay({ ...SAMPLE, notice: 90 }))

/** What each letter is for and what people get wrong, shown above the full text. */
const NOTES: Record<LetterId, { use: string; include: string }> = {
  simple: {
    use: 'Use this when you are serving your full notice. It works for most jobs and is the version HR will file.',
    include: 'Your role, your last working day, the handover, and a request to confirm the date.',
  },
  email: {
    use: 'Use this when your company accepts resignations by email. Talk to your manager first, then send it the same day.',
    include:
      'The last working day in the subject line, so nobody has to open the email to find it.',
  },
  immediate: {
    use: 'Use this when you cannot serve notice at all. It is a request: until the company agrees, your contract still applies.',
    include:
      'The date you want, and the three ways it can be settled: waiver, leave set-off or pay.',
  },
  personal: {
    use: 'Use this when the reason is private. You do not owe anyone the details.',
    include:
      'One line for the reason, a line saying you would rather keep it private, and your last day.',
  },
  early: {
    use: 'Use this after your resignation is accepted and your new company wants you sooner.',
    include:
      'The exact date you want, a handover that finishes before it, and a question about the buyout amount.',
  },
  relieving: {
    use: 'Use this in your last week, and again if the documents have not arrived. Ask for dates, not promises.',
    include:
      'A numbered list, so HR can answer line by line: relieving letter, settlement breakup, payslip and Form 16, PF exit date.',
  },
  goodbye: {
    use: 'Use this on your last day, for the people you worked with.',
    include: 'Who to ask about your work from tomorrow, and how to reach you.',
  },
}

const H2: Record<LetterId, string> = {
  simple: 'Simple resignation letter format',
  email: 'Resignation email sample',
  immediate: 'Immediate resignation letter (no notice)',
  personal: 'Resignation letter for personal reasons',
  early: 'Early release request email (notice buyout)',
  relieving: 'Relieving letter and full and final settlement email',
  goodbye: 'Goodbye email to colleagues',
}

const AVOID: { dont: string; instead: string; why: string }[] = [
  {
    dont: '“I am thinking of leaving” or “I may resign”',
    instead: '“I am resigning from my position as Data Analyst.”',
    why: 'The notice clock needs a clear date and a clear statement.',
  },
  {
    dont: 'A list of complaints',
    instead: 'One neutral line, or nothing. Save feedback for the exit interview.',
    why: 'The letter stays in your file, and managers get called for references.',
  },
  {
    dont: '“My last day will be as per policy”',
    instead: `“My last working day will be ${SAMPLE_LWD}.”`,
    why: 'If you do not name a date, someone else will pick it.',
  },
  {
    dont: 'The name and pay of your new company',
    instead: '“I have accepted another opportunity.”',
    why: 'You do not have to tell them, and it invites a counter-offer talk.',
  },
]

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What should a resignation letter say?',
    a: 'Five things: that you are resigning and from which role, your last working day, what you will hand over, a short thank you, and a request to confirm the date in writing. The reason is optional. Keep it under one page.',
  },
  {
    q: 'How do I write a simple resignation letter?',
    a: `Start with the date and your manager’s name. Write "I am resigning from my position as [role] at [company]." Add your notice period and last working day. Say what you will hand over, thank them for one real thing, and sign off. The maker on this page fills this in from your details.`,
  },
  {
    q: 'Can I resign by email?',
    a: 'Most companies accept it, but check your contract: some ask for a signed letter or a form on the HR portal. Send the email to your manager and HR together, and keep a copy outside your work account.',
  },
  {
    q: 'How do I work out my last working day?',
    a: `Count your notice from the day after you resign, in calendar days, unless your contract says otherwise. Resign on ${longDate(SAMPLE.resign)} and 30 days ends ${THIRTY}, 60 days ends ${SAMPLE_LWD} and 90 days ends ${NINETY}.`,
  },
  {
    q: 'Can I leave without serving notice?',
    a: 'You can ask, and many employers agree to a waiver, a leave set-off or a buyout. If they do not agree and you leave anyway, the contract usually lets them recover pay for the days you missed, and the relieving letter may be held up until that is settled.',
  },
  {
    q: 'How soon must final pay arrive in India?',
    a: 'The Code on Wages says wages due on resignation are paid within two working days. Many company policies still say 45 to 60 days for the full settlement, so ask HR for the date in writing.',
  },
  {
    q: 'How much notice do I have to give in the UK and the US?',
    a: 'In the UK, the legal minimum is one week once you have worked there for a month; your contract can ask for more. In most US states no law requires notice, and two weeks is a courtesy.',
  },
]

const AFTER: { when: string; what: string; href?: string; cta?: string }[] = [
  {
    when: 'Before you send it',
    what: 'Get the new offer signed and check the notice clause in your contract.',
    href: '/job-offer-comparison',
    cta: 'Compare the two offers',
  },
  {
    when: 'The same day',
    what: 'Work out the exact last day, with leave set-off and the buyout cost.',
    href: '/notice-period-calculator',
    cta: 'Notice period calculator',
  },
  {
    when: 'If they counter-offer',
    what: 'Decide your number before the meeting, and what you would say no to.',
    href: '/salary-negotiation',
    cta: 'Salary negotiation scripts',
  },
  {
    when: 'In your last week',
    what: 'Ask for the settlement breakup. Around five years in? Check your gratuity.',
    href: '/gratuity-calculator',
    cta: 'Gratuity calculator',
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

export default function ResignationLetterPage() {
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
        { '@type': 'ListItem', position: 2, name: 'Resignation letter', item: PAGE_URL },
      ],
    },
  ]

  return (
    <DomainLayout currentPath="/resignation-letter">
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
            <span className="text-fg-2">Resignation letter</span>
          </nav>
          <header className="mt-3 max-w-3xl">
            <p className={`${kicker} text-signal`}>7 letters and emails · Updated 1 Jan 2027</p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              Resignation letter maker
            </h1>
            <p className="mt-3 text-body-lg text-fg-2">
              Pick the letter, add your details, copy it or download it in Word. Your last working
              day is worked out for you.
            </p>
          </header>
        </div>

        <div className={container} id="maker" style={{ scrollMarginTop: 88 }}>
          <h2 className="sr-only">Make your resignation letter</h2>
          <ResignationLetterMaker />
        </div>

        <div className={`${container} space-y-16 py-12 md:space-y-20 md:py-16`}>
          <section
            aria-label="In short"
            className="rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-8"
          >
            <div className={`${kicker} text-signal-ink`}>In short</div>
            <p className="mt-3 max-w-prose text-body text-fg">
              A resignation letter needs five things: that you are resigning and from which role,
              your last working day, what you will hand over, a short thank you, and a request to
              confirm the date in writing. The reason is optional. Keep it to one page, tell your
              manager before you send it, and keep a copy outside your work email.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {LETTERS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-bg px-4 text-small font-semibold text-fg ring-1 ring-border hover:bg-sun-soft"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {LETTERS.map((l, i) => {
            const w = write(l.id, SAMPLE)
            return (
              <Section
                key={l.id}
                id={l.id}
                meta={`${i + 1} of ${LETTERS.length} · ${l.when}`}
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
                      <p className="text-small font-semibold text-fg">Make sure it has</p>
                      <p className="mt-1 text-small text-fg-2">{NOTES[l.id].include}</p>
                      <p className="mt-4 text-small font-semibold text-fg">Before you send it</p>
                      <p className="mt-1 text-small text-fg-2">{l.tip}</p>
                      <a
                        href={`#make-${l.id}`}
                        className="mt-4 inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-small font-semibold text-white hover:bg-fg/85"
                      >
                        Put my details in
                      </a>
                    </div>
                  </aside>
                </div>
              </Section>
            )
          })}
          <p className="!mt-6 text-caption text-fg-3">
            Names and companies in these samples are made up.
          </p>

          <Section
            id="avoid"
            meta="4 lines to fix"
            title="What not to write in a resignation letter"
          >
            <div
              className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
              role="region"
              aria-label="What not to write"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[640px] text-left text-small">
                <thead className="bg-muted text-fg-2">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Don’t write
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Write this
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Why
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {AVOID.map((r) => (
                    <tr key={r.dont}>
                      <th scope="row" className="px-5 py-4 align-top font-medium text-fg">
                        {r.dont}
                      </th>
                      <td className="px-5 py-4 align-top text-fg">{r.instead}</td>
                      <td className="px-5 py-4 align-top text-fg-2">{r.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section
            id="after"
            meta="4 steps · in order"
            title="What to do before and after you resign"
          >
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AFTER.map((a, i) => (
                <li key={a.when} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-signal-tint text-small font-bold text-signal-ink">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-h4 font-semibold text-fg">{a.when}</h3>
                  <p className="mt-1 text-small text-fg-2">{a.what}</p>
                  {a.href && (
                    <Link href={a.href} className={`${link} mt-3 inline-block text-small`}>
                      {a.cta}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </Section>

          <Section
            id="next"
            meta="The next job"
            title="Now, what are you preparing for?"
            intro="Notice periods are the best study time you will get. Pick your role and where you are, and see what to do first."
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
            <div className="mt-6 max-w-3xl text-caption text-fg-3">
              <p>
                General information, not legal advice. Your contract and your state’s rules come
                first. Sources:{' '}
                {Object.values(SRC).map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && '; '}
                    <a href={s.url} target="_blank" rel="noopener" className={link}>
                      {s.label}
                    </a>
                  </span>
                ))}
                .
              </p>
            </div>
          </Section>
        </div>
      </div>
    </DomainLayout>
  )
}
