import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import MockInterviewButton from '@/components/ai/MockInterviewButton'
import { CopyButton } from '@/components/roleKits/KitClient'
import { CV_ROLES } from '@/data/cvRolesData'
import type { CVRoleData } from '@/data/cvRolesData'
import { ROLE_KITS } from '@/data/roleKits'
import { ROLE_HUBS } from '@/data/roleHubs'
import { CV_DEEP } from '@/data/cvDeep'
import LevelPicker from '@/components/cvDeep/LevelPicker'
import CampusResumePreview from '@/components/roleKits/CampusResumePreview'
import StartInBuilderButton from '@/components/roleKits/StartInBuilderButton'
import CAMPUS from '@/data/roleKits/campusResumes.json'
import { cvRoleToResumeData, sampleToResumeData } from '@/lib/cvPrefill'
import type { CampusExtras } from '@/lib/cvPrefill'
import LessonCards from '@/components/blog/LessonCards'
import QuickCheck from '@/components/blog/QuickCheck'
import { Figure, BarList } from '@/components/viz'
import type { CvDeep } from '@/data/cvDeep/types'

interface PageProps {
  params: Promise<{
    role: string
  }>
}

const UPDATED = '18 Nov 2026'
/** Pages reworked after UPDATED, by slug. */
const UPDATED_ON: Record<string, string> = { fresher: '1 Jan 2027' }
const HARVARD_PAGE =
  'https://careerservices.fas.harvard.edu/resources/bullet-point-resume-template/'

export async function generateStaticParams() {
  return Object.keys(CV_ROLES).map((role) => ({
    role,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { role } = await params
  const roleData = CV_ROLES[role]

  if (!roleData) {
    return {
      title: 'Resume Template Not Found',
    }
  }

  return {
    title: roleData.metaTitle,
    description: roleData.metaDescription,
    alternates: {
      canonical: `https://www.autointerviewai.com/cv-templates/${roleData.slug}`,
    },
    openGraph: {
      title: roleData.metaTitle,
      description: roleData.metaDescription,
      url: `https://www.autointerviewai.com/cv-templates/${roleData.slug}`,
      siteName: 'Auto Interview AI',
      images: [
        {
          url: 'https://www.autointerviewai.com/static/images/og-interview-ready.png',
          width: 1200,
          height: 630,
          alt: `${roleData.roleName} Resume Template`,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: roleData.metaTitle,
      description: roleData.metaDescription,
      images: ['https://www.autointerviewai.com/static/images/og-interview-ready.png'],
      creator: '@ajiteshleo',
    },
  }
}

const FRESHER_FORMAT = [
  ['Name and contact', 'Name, phone, email, city and one link such as LinkedIn or GitHub.'],
  [
    'Education',
    'Degree, college, year and marks. Add Class XII and Class X for campus placements.',
  ],
  [
    'Internships',
    'Company, role, dates, and two or three lines on what you did. Skip it if you have none.',
  ],
  ['Projects', 'What you built, the tools you used and what came of it. Two good ones are enough.'],
  [
    'Positions of responsibility',
    'Clubs, fests, sports or volunteering, with the size of the team or event.',
  ],
  ['Skills', 'Tools and languages you can answer questions on. Leave out “hard-working”.'],
]

/** Nearby jobs for each page, closest first. Every role is linked from at least one other. */
const RELATED: Record<string, string[]> = {
  'software-engineer': [
    'full-stack-developer',
    'devops-engineer',
    'frontend-developer',
    'machine-learning-engineer',
    'cybersecurity-analyst',
  ],
  'product-manager': [
    'business-analyst',
    'scrum-master',
    'ui-ux-designer',
    'data-analyst',
    'marketing-manager',
  ],
  'sales-sdr': [
    'account-executive',
    'customer-success-manager',
    'marketing-manager',
    'business-analyst',
    'fresher',
  ],
  'data-analyst': [
    'business-analyst',
    'data-scientist',
    'financial-analyst',
    'product-manager',
    'fresher',
  ],
  fresher: [
    'internship-resume',
    'data-analyst',
    'software-engineer',
    'sales-sdr',
    'human-resources-specialist',
  ],
  'devops-engineer': [
    'software-engineer',
    'cybersecurity-analyst',
    'full-stack-developer',
    'machine-learning-engineer',
    'scrum-master',
  ],
  'frontend-developer': [
    'full-stack-developer',
    'ui-ux-designer',
    'software-engineer',
    'devops-engineer',
    'internship-resume',
  ],
  'full-stack-developer': [
    'frontend-developer',
    'software-engineer',
    'devops-engineer',
    'ui-ux-designer',
    'internship-resume',
  ],
  'data-scientist': [
    'machine-learning-engineer',
    'data-analyst',
    'business-analyst',
    'software-engineer',
    'financial-analyst',
  ],
  'machine-learning-engineer': [
    'data-scientist',
    'software-engineer',
    'devops-engineer',
    'data-analyst',
    'full-stack-developer',
  ],
  'cybersecurity-analyst': [
    'devops-engineer',
    'software-engineer',
    'business-analyst',
    'data-analyst',
    'fresher',
  ],
  'ui-ux-designer': [
    'frontend-developer',
    'product-manager',
    'marketing-manager',
    'full-stack-developer',
    'internship-resume',
  ],
  'account-executive': [
    'sales-sdr',
    'customer-success-manager',
    'marketing-manager',
    'business-analyst',
    'financial-analyst',
  ],
  'customer-success-manager': [
    'account-executive',
    'sales-sdr',
    'product-manager',
    'business-analyst',
    'human-resources-specialist',
  ],
  'financial-analyst': [
    'business-analyst',
    'data-analyst',
    'data-scientist',
    'account-executive',
    'internship-resume',
  ],
  'business-analyst': [
    'data-analyst',
    'product-manager',
    'scrum-master',
    'financial-analyst',
    'customer-success-manager',
  ],
  'scrum-master': [
    'business-analyst',
    'product-manager',
    'software-engineer',
    'devops-engineer',
    'human-resources-specialist',
  ],
  'marketing-manager': [
    'sales-sdr',
    'product-manager',
    'ui-ux-designer',
    'account-executive',
    'business-analyst',
  ],
  'human-resources-specialist': [
    'scrum-master',
    'marketing-manager',
    'customer-success-manager',
    'business-analyst',
    'fresher',
  ],
  'internship-resume': [
    'fresher',
    'data-analyst',
    'software-engineer',
    'marketing-manager',
    'financial-analyst',
  ],
}

type Sample = NonNullable<CVRoleData['sample']>

/** The sample as plain text, in the same order as on the page, to paste into a Word file. */
const sampleText = (s: Sample) =>
  [
    s.name,
    s.headline,
    s.contact,
    `\nSUMMARY\n${s.summary}`,
    '\nEXPERIENCE',
    ...s.experience.map(
      (e) => `${e.role}, ${e.org}, ${e.dates}\n${e.bullets.map((b) => `• ${b}`).join('\n')}\n`
    ),
    ...(s.projects?.length
      ? [`PROJECTS\n${s.projects.map((p) => `${p.name}: ${p.line}`).join('\n')}\n`]
      : []),
    `SKILLS\n${s.skills.join('\n')}`,
    `\nEDUCATION\n${s.education}`,
  ].join('\n')

function SampleResume({ s }: { s: Sample }) {
  const h = 'mt-6 border-b border-border pb-1 text-small font-bold text-fg'
  return (
    <div className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8 md:p-10">
      <h3 className="text-h3 font-bold text-fg">{s.name}</h3>
      <p className="mt-1 text-body text-fg">{s.headline}</p>
      <p className="mt-1 break-words text-small text-fg-2">{s.contact}</p>
      <h4 className={h}>Summary</h4>
      <p className="mt-2 text-body text-fg-2">{s.summary}</p>
      <h4 className={h}>Experience</h4>
      {s.experience.map((e) => (
        <div key={e.role + e.org} className="mt-3">
          <p className="flex flex-wrap justify-between gap-x-4 text-body text-fg">
            <span>
              <span className="font-semibold">{e.role}</span>, {e.org}
            </span>
            <span className="text-small text-fg-2">{e.dates}</span>
          </p>
          <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-body text-fg-2">
            {e.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      ))}
      {s.projects && s.projects.length > 0 && (
        <>
          <h4 className={h}>Projects</h4>
          {s.projects.map((p) => (
            <p key={p.name} className="mt-2 text-body text-fg-2">
              <span className="font-semibold text-fg">{p.name}: </span>
              {p.line}
            </p>
          ))}
        </>
      )}
      <h4 className={h}>Skills</h4>
      <ul className="mt-2 space-y-1 text-body text-fg-2">
        {s.skills.map((k) => (
          <li key={k}>{k}</li>
        ))}
      </ul>
      <h4 className={h}>Education</h4>
      <p className="mt-2 text-body text-fg-2">{s.education}</p>
    </div>
  )
}

const pl = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const link =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'
const btnSecondary =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-sun-soft'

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
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-24 py-10 md:py-14">
      <header className="max-w-2xl">
        <div className={`${kicker} text-signal`}>{meta}</div>
        <h2 id={`${id}-t`} className="mt-2 text-h2 font-bold tracking-[-0.02em] text-fg">
          {title}
        </h2>
        {intro && <p className="mt-3 text-body text-fg-2">{intro}</p>}
      </header>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  )
}

function DeepMistakes({ deep, short }: { deep: CvDeep; short: string }) {
  return (
    <>
      <Section
        id="mistakes"
        meta={pl(deep.mistakes.length, 'mistake')}
        title={`${short} resume mistakes, and the fix`}
      >
        <ul className="space-y-3">
          {deep.mistakes.map((m) => (
            <li key={m.mistake} className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="flex gap-3 rounded-2xl bg-sun-soft p-4 text-small ring-1 ring-inset ring-sun/40">
                <span aria-hidden="true" className="mt-0.5 font-bold text-fg">
                  ✕
                </span>
                <span className="text-fg">{m.mistake}</span>
              </div>
              <div className="flex gap-3 rounded-2xl bg-leaf-soft p-4 text-small ring-1 ring-inset ring-leaf/25">
                <span aria-hidden="true" className="mt-0.5 font-bold text-leaf">
                  ✓
                </span>
                <span className="text-fg-2">{m.fix}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 max-w-2xl">
          <QuickCheck
            q={deep.check.q}
            options={deep.check.options}
            answer={deep.check.answer}
            why={deep.check.why}
          />
        </div>
      </Section>
      <Section id="related" meta="Once the resume is ready" title="What comes after the resume">
        <ul className="grid gap-4 md:grid-cols-3">
          {deep.related.map((x, i) => (
            <li key={x.href}>
              <Link
                href={x.href}
                className={`lc-rise flex h-full flex-col rounded-3xl p-5 shadow-lift transition-transform duration-base hover:-translate-y-1 ${['bg-sun text-fg', 'bg-signal text-white', 'bg-leaf-soft text-fg'][i % 3]}`}
              >
                <span className="text-h4 font-bold">{x.title}</span>
                <span
                  className={`mt-1.5 text-small ${i % 3 === 1 ? 'text-white/85' : 'text-fg-2'}`}
                >
                  {x.body}
                </span>
                <span className="mt-auto pt-3 text-caption font-semibold">Open →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}

export default async function RoleCVPage({ params }: PageProps) {
  const { role } = await params
  const roleData = CV_ROLES[role]

  if (!roleData) {
    notFound()
  }

  const related = (RELATED[roleData.slug] ?? []).map((s) => CV_ROLES[s]).filter(Boolean)
  const sample = roleData.sample
  const hub = ROLE_HUBS[roleData.slug]
  const kit = ROLE_KITS[roleData.slug] && hub
  const r = roleData.roleName
  const deep = CV_DEEP[roleData.slug]
  const short = r.replace(/\s*\(.*\)$/, '')
  const updated = deep?.updated ?? roleData.updated ?? UPDATED_ON[roleData.slug] ?? UPDATED
  const faqs = deep ? deep.faqs : roleData.faqs
  // The sample on this page in the resume builder's shape (lib/cvPrefill.ts)
  const prefill = deep
    ? sampleToResumeData(
        deep.sample,
        (CAMPUS as unknown as Record<string, CampusExtras>)[roleData.slug]
      )
    : sample
      ? sampleToResumeData(sample)
      : cvRoleToResumeData(roleData)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autointerviewai.com' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Resume (CV) templates',
        item: 'https://www.autointerviewai.com/cv-templates',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${short} resume template`,
        item: `https://www.autointerviewai.com/cv-templates/${roleData.slug}`,
      },
    ],
  }

  const ctaQuestions = [
    'Walk me through your resume in two minutes.',
    'Pick one bullet on your CV. How did you measure that result?',
    deep?.ctaWhy ?? `Why ${short}, and why now?`,
  ]

  return (
    <DomainLayout currentPath="/cv-templates">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="bg-bg text-fg">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
          {/* ---------- Hero ---------- */}
          <div className="pb-10 pt-8 md:pb-14 md:pt-12">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-caption text-fg-3"
            >
              <Link href="/" className="hover:text-fg">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/cv-templates" className="hover:text-fg">
                Resume (CV) templates
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-fg-2">{short}</span>
            </nav>

            <div
              className={
                deep ? 'mt-8 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10' : 'mt-8'
              }
            >
              <header className="max-w-3xl">
                <div className={`${kicker} text-signal`}>
                  {roleData.category} · Free Word template · No sign-up · Updated {updated}
                </div>
                <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg md:text-display">
                  {roleData.heroTitle}
                </h1>
                <p className="mt-4 max-w-[60ch] text-body-lg text-fg-2">
                  {deep ? (
                    <>
                      {deep.answer.slice(0, deep.answer.indexOf('. ') + 1)}
                      <span className="max-md:hidden">
                        {deep.answer.slice(deep.answer.indexOf('. ') + 1)}
                      </span>
                    </>
                  ) : (
                    roleData.heroDescription
                  )}
                </p>
                <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                  <StartInBuilderButton data={prefill} roleName={short} note={Boolean(deep)} />
                  {deep ? (
                    <a href={deep.docx} download className={btnSecondary}>
                      <DownloadIcon />
                      Download the Word CV
                    </a>
                  ) : (
                    <Link href="/cv-templates#ats" className={btnSecondary}>
                      <DownloadIcon />
                      Get the Word file, no tables
                    </Link>
                  )}
                </div>
                {deep && (
                  <p className="mt-4 text-small text-fg-3">
                    {`On this page: 3 resume examples · ${deep.scan.n} real job posts counted · ${deep.bulletBank.reduce((n, g) => n + g.bullets.length, 0)} bullets to fill in · the Word template · ${pl(faqs.length, 'FAQ')}`}
                  </p>
                )}
              </header>
              {deep && <LevelPicker levels={deep.levels} role={short} />}
            </div>

            {kit && (
              <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-sun-soft p-5 text-small sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <span>
                  <span className="block font-semibold text-fg">
                    Have the template? Now write each line.
                  </span>
                  <span className="text-fg-2">
                    Our {kit.shortName} guide shows how, and has the campus table CV in Word.
                  </span>
                </span>
                <Link
                  href={`/${roleData.slug}/resume`}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-surface px-5 py-2 font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-surface/70"
                >
                  {kit.roleName} resume, line by line →
                </Link>
              </div>
            )}
          </div>

          {roleData.slug === 'fresher' && (
            <Section
              id="format"
              meta="One page · in this order"
              title="Resume format for freshers, section by section"
              intro={
                <>
                  Want it already laid out? Our student resume is a one-page Word file with marks,
                  projects and positions filled in as a made-up sample.{' '}
                  <a href={CV_DEEP['internship-resume'].docx} download className={link}>
                    Download the student resume in Word
                  </a>
                  .
                </>
              }
            >
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {FRESHER_FORMAT.map(([t, b], i) => (
                  <li key={t} className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sun text-small font-bold text-fg"
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-3 text-h4 font-bold text-fg">{t}</h3>
                    <p className="mt-1 text-small text-fg-2">{b}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 max-w-prose text-body text-fg-2">
                When it is full, save it as a PDF and check it in the{' '}
                <Link href="/ats-resume-checker" className={link}>
                  free ATS resume checker
                </Link>
                . If a portal accepts only Word, use the{' '}
                <a
                  href="/downloads/resume-templates/ats-friendly-resume-format-fresher.docx"
                  download
                  className={link}
                >
                  fresher format with no tables
                </a>
                . All our roles are on the{' '}
                <Link href="/cv-templates" className={link}>
                  resume format in Word
                </Link>{' '}
                page.
              </p>
            </Section>
          )}

          {sample && !deep && (
            <>
              <Section
                id="sample"
                meta="Full sample · made-up person and numbers"
                title={`${short} resume sample, one page`}
              >
                <div className="mb-4 flex justify-end">
                  <CopyButton text={sampleText(sample)} label="Copy the sample" />
                </div>
                <SampleResume s={sample} />
              </Section>
              {roleData.layout && (
                <Section id="layout" meta="Section by section" title="What to put where">
                  <dl className="grid gap-4 md:grid-cols-2">
                    {roleData.layout.map((l) => (
                      <div
                        key={l.part}
                        className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border"
                      >
                        <dt className="text-h4 font-bold text-fg">{l.part}</dt>
                        <dd className="mt-1 text-body text-fg-2">{l.note}</dd>
                      </div>
                    ))}
                  </dl>
                </Section>
              )}
            </>
          )}

          {deep && (
            <>
              {/* ---------- First skim ---------- */}
              <section aria-labelledby="skim-t" className="scroll-mt-24 py-6 md:py-10">
                <h2 id="skim-t" className="text-h2 font-bold tracking-[-0.02em] text-fg">
                  What the recruiter checks first on your {short} resume
                </h2>
                <LessonCards numbered cards={deep.firstSkim} />
              </section>

              {/* ---------- Keyword scan ---------- */}
              <Section
                id="keywords"
                meta={`${deep.scan.n} live job posts · read ${deep.scan.date}`}
                title={`The words ${short} job posts actually use`}
                intro={
                  <>
                    We opened {deep.scan.n} live {short.toLowerCase()} posts ({deep.scan.split}) and
                    counted how many mention each skill. Put the top words in your bullets where
                    they are true for you, then check one post with the{' '}
                    <Link href="/resume-keyword-checker" className={link}>
                      free resume keyword checker
                    </Link>
                    .
                  </>
                }
              >
                <Figure
                  label={`Keyword scan · ${deep.scan.n} posts`}
                  title={`How many of ${deep.scan.n} ${short} job posts mention each term`}
                  sub={deep.scan.method}
                  source={deep.scan.posts.map((p) => ({ label: p.company, url: p.url }))}
                  updated={deep.scan.date}
                  note={deep.scan.rare}
                  table={{
                    head: ['Company', 'Job title', 'Location', 'What it asks for'],
                    rows: deep.scan.posts.map((p) => [p.company, p.title, p.location, p.asks]),
                  }}
                >
                  <BarList
                    rows={deep.scan.terms.map((t) => ({
                      label: t.term,
                      value: t.count,
                      display: `${t.count} of ${deep.scan.n}`,
                      note: t.note,
                    }))}
                    max={deep.scan.n}
                    collapseAfter={12}
                  />
                </Figure>
                <div className="grid items-start gap-4 md:grid-cols-[1.1fr_1fr]">
                  <div className="rounded-3xl bg-sun-soft p-5 md:p-6">
                    <p className="text-small font-semibold text-fg">Experience the posts ask for</p>
                    <p className="mt-2 text-body leading-relaxed text-fg-2">{deep.scan.years}</p>
                  </div>
                  <ul className="grid gap-3">
                    <li className="text-small font-semibold text-fg">
                      {deep.statedTitle ?? 'Pay, quota and book size the posts state'}
                    </li>
                    {deep.scan.stated.map((x, i) => (
                      <li
                        key={`${x.label}-${i}`}
                        className="rounded-2xl bg-surface p-4 ring-1 ring-border"
                      >
                        <p className="text-caption text-fg-3">{x.label}</p>
                        <p className="mt-0.5 text-body font-bold text-fg">{x.value}</p>
                        <a
                          href={x.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-caption text-signal-strong underline underline-offset-2"
                        >
                          {x.source}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Section>

              {/* ---------- Summaries ---------- */}
              <Section
                id="summary"
                meta="3 levels · 2–3 lines each"
                title={`${short} resume summary examples`}
                intro="The two or three lines under your name. Lead with the number this role is judged on, then what you want next."
              >
                <ul className="grid gap-4 md:grid-cols-3">
                  {deep.levels.map((l, i) => (
                    <li
                      key={l.id}
                      className={`lc-rise rounded-3xl p-5 shadow-lift ${['bg-sun-soft', 'bg-surface ring-1 ring-border', 'bg-signal-tint'][i % 3]}`}
                    >
                      <h3 className="text-small font-bold text-fg">{l.label}</h3>
                      <p className="text-caption text-fg-3">{l.who}</p>
                      <p className="mt-2 text-small leading-relaxed text-fg">{l.summary}</p>
                    </li>
                  ))}
                </ul>
              </Section>

              {/* ---------- Bullet bank ---------- */}
              <Section
                id="bullets"
                meta={`${deep.bulletBank.reduce((n, g) => n + g.bullets.length, 0)} bullets · fill the [brackets]`}
                title={`${short} resume bullet bank`}
                intro="One result per bullet: what you did, the number that proves it, how you did it. Replace every [bracket] with your own figure and be ready to explain it in the interview."
              >
                <div className="grid gap-4 md:grid-cols-2">
                  {deep.bulletBank.map((g, i) => (
                    <div
                      key={g.area}
                      className={`lc-rise rounded-3xl p-5 shadow-lift md:p-6 ${['bg-surface ring-1 ring-border', 'bg-signal-tint', 'bg-leaf-soft', 'bg-sun-soft'][i % 4]}`}
                    >
                      <h3 className="text-h4 font-bold text-fg">{g.area}</h3>
                      <ul className="mt-3 space-y-2.5">
                        {g.bullets.map((b) => (
                          <li key={b} className="flex gap-2 text-small leading-relaxed text-fg">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                            />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Section>
            </>
          )}

          {/* ---------- Download ---------- */}
          {deep && (
            <Section
              id="template"
              meta="Word (.docx) · one page · free"
              title={`The ${short} Word template, filled with a sample`}
              intro="The one-page table CV used by Indian campuses and many recruiters: education with marks, experience with a label on each line, activities and positions of responsibility. Every name, company and number in it is made up; replace each line with your own."
            >
              <CampusResumePreview slug={roleData.slug} sample={deep.sample} />
              <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                <StartInBuilderButton data={prefill} roleName={short} />
                <a href={deep.docx} download className={btnSecondary}>
                  <DownloadIcon />
                  Download this Word CV
                </a>
                <a href="#download" className={btnSecondary}>
                  Prefer a plain US-style resume?
                </a>
              </div>
            </Section>
          )}

          <Section
            id="download"
            meta="Word and Google Docs · free"
            title={
              deep ? `A plain ${short} resume without tables` : `${short} resume files for Word`
            }
          >
            <div className="rounded-3xl bg-sun-soft p-5 sm:p-8">
              <Link href="/cv-templates#ats" className={btnSecondary}>
                <DownloadIcon />
                Table-free Word resume
              </Link>
              <p className="mt-4 max-w-prose text-small text-fg-2">
                Or use Harvard&apos;s free bullet template (
                <a href={HARVARD_PAGE} target="_blank" rel="noopener noreferrer" className={link}>
                  source
                </a>
                ; we are not affiliated):{' '}
                <a
                  href={roleData.docxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  Word
                </a>{' '}
                ·{' '}
                <a
                  href={roleData.gdocsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  Google Docs
                </a>
              </p>
            </div>
          </Section>

          {!deep && (
            <>
              {/* ---------- Keywords ---------- */}
              <Section
                id="keywords"
                meta={`${roleData.atsKeywords.length} terms`}
                title={`${short} resume keywords`}
                intro={
                  <>
                    Use only what you have done. To compare with one post, try the{' '}
                    <Link href="/resume-keyword-checker" className={link}>
                      resume keyword checker
                    </Link>
                    .
                  </>
                }
              >
                {sample ? (
                  <dl className="grid gap-4 sm:grid-cols-2">
                    {roleData.skillsMatrix.map((g) => (
                      <div
                        key={g.category}
                        className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border"
                      >
                        <dt className="text-h4 font-bold text-fg">{g.category}</dt>
                        <dd className="mt-2 text-body text-fg-2">{g.skills.join(', ')}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <ul className="flex flex-wrap gap-2">
                    {roleData.atsKeywords.map((kw) => (
                      <li
                        key={kw}
                        className="max-w-full break-words rounded-full bg-surface px-3 py-1.5 text-caption font-medium text-fg ring-1 ring-border"
                      >
                        {kw}
                      </li>
                    ))}
                  </ul>
                )}
              </Section>

              {/* ---------- Bullets ---------- */}
              <Section
                id="bullets"
                meta={`${roleData.sampleBullets.length} samples · made-up numbers`}
                title={`${short} resume bullet examples`}
              >
                <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {roleData.sampleBullets.map((item, idx) => (
                    <li
                      key={item.heading}
                      className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border md:p-6"
                    >
                      <div className={`${kicker} text-fg-3`}>
                        {sample
                          ? item.heading
                          : `${String(idx + 1).padStart(2, '0')} · ${item.heading}`}
                      </div>
                      <p className="mt-3 text-body text-fg">{item.bullet}</p>
                      <p className="mt-3 rounded-2xl bg-sun-soft px-4 py-3 text-small text-fg-2">
                        {item.metric}
                      </p>
                    </li>
                  ))}
                </ol>
              </Section>
            </>
          )}
          {/* ---------- Skills ---------- */}
          {!deep && !sample && (
            <Section
              id="skills"
              meta={pl(roleData.skillsMatrix.length, 'group')}
              title={`${short} skills, grouped`}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {roleData.skillsMatrix.map((matrix) => (
                  <div
                    key={matrix.category}
                    className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border"
                  >
                    <h3 className="text-h4 font-bold text-fg">{matrix.category}</h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {matrix.skills.map((skill) => (
                        <li
                          key={skill}
                          className="inline-flex h-7 items-center rounded-full bg-muted px-2.5 text-caption font-medium text-fg-2"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {deep ? (
            <DeepMistakes deep={deep} short={short} />
          ) : (
            <>
              {/* ---------- Do / Don't ---------- */}
              <Section
                id="rules"
                meta={pl(roleData.dosAndDonts.length, 'mistake')}
                title={`${short} resume mistakes, and the fix`}
              >
                <ul className="space-y-3">
                  {roleData.dosAndDonts.map((rule) => (
                    <li key={rule.do} className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div className="flex gap-3 rounded-2xl bg-sun-soft p-4 text-small ring-1 ring-inset ring-sun/40">
                        <span aria-hidden="true" className="mt-0.5 font-semibold text-fg">
                          ✕
                        </span>
                        <span className="text-fg">{rule.dont}</span>
                      </div>
                      <div className="flex gap-3 rounded-2xl bg-leaf-soft p-4 text-small ring-1 ring-inset ring-leaf/25">
                        <span aria-hidden="true" className="mt-0.5 font-semibold text-leaf">
                          ✓
                        </span>
                        <span className="text-fg-2">{rule.do}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Section>
            </>
          )}
          {/* ---------- Next steps ---------- */}
          {!deep && (
            <Section id="next" meta="Next" title={`After the ${short} resume`}>
              <ul className="flex flex-wrap gap-3">
                {[
                  { href: '/ats-resume-checker', t: 'Check the finished file' },
                  { href: '/cover-letter', t: 'Write the cover letter' },
                  hub
                    ? { href: `/${roleData.slug}`, t: `${hub.roleName} interview guide` }
                    : {
                        href: `/interview-questions/${roleData.slug}`,
                        t: `${short} interview questions`,
                      },
                ].map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className={btnSecondary}>
                      {c.t} <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <MockInterviewButton
                  label={`Practise ${short} questions out loud`}
                  caption={false}
                />
              </div>
            </Section>
          )}

          {/* ---------- FAQ ---------- */}
          <Section id="faq" meta={pl(faqs.length, 'question')} title={`${short} resume FAQs`}>
            <div className="max-w-3xl space-y-3">
              {faqs.map((faq, i) => (
                <details
                  key={faq.q}
                  open={i === 0}
                  className="group rounded-3xl bg-surface p-5 ring-1 ring-border"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-fg [&::-webkit-details-marker]:hidden">
                    <h3 className="text-body font-semibold">{faq.q}</h3>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-fg-3 transition-transform duration-base group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <p className="mt-2 max-w-prose text-body text-fg-2">{faq.a}</p>
                </details>
              ))}
            </div>
          </Section>

          {/* ---------- Other roles ---------- */}
          <section aria-labelledby="roles-t" className="py-10 md:py-14">
            <h2 id="roles-t" className={`${kicker} text-fg-3`}>
              Close to {short}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {related.map((x) => (
                <li key={x.slug}>
                  <Link href={`/cv-templates/${x.slug}`} className={btnSecondary}>
                    {x.roleName.replace(/\s*\(.*\)$/, '')}{' '}
                    {CV_DEEP[x.slug] ? 'resume examples' : 'resume template'}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {deep && (
          <MockInterviewCTA
            roleName={r}
            title="Your resume gets the call. Practise what comes next."
            questions={ctaQuestions}
          />
        )}
      </div>
    </DomainLayout>
  )
}
