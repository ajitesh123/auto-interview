import Link from 'next/link'
import type { ReactNode } from 'react'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import { CV_FAQ } from '@/components/CVTemplatesPage'
import { CV_ROLES } from '@/data/cvRolesData'
import { CV_DEEP } from '@/data/cvDeep'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { KIT_PATHS, ROLE_KITS } from '@/data/roleKits'
import CAMPUS from '@/data/roleKits/campusResumes.json'
import { cvRoleToResumeData, sampleToResumeData } from '@/lib/cvPrefill'
import type { CampusExtras } from '@/lib/cvPrefill'
import type { ResumeData } from '@/lib/resumeStore'
import CvStartPicker from './CvStartPicker'
import type { CvStartOption } from './CvStartPicker'
import StartInBuilderButton, { PrefillProvider } from './StartInBuilderButton'

// The /cv-templates index in the Lesson Cards theme (25 Dec 2026): pick a role and start in the
// builder first, the reading after. FAQ text stays in components/CVTemplatesPage.tsx (CV_FAQ),
// the one source for the visible FAQ and the FAQPage schema.

const HARVARD = {
  page: 'https://careerservices.fas.harvard.edu/resources/bullet-point-resume-template/',
  files: [
    {
      label: 'Word (.docx)',
      href: 'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    },
    {
      label: 'Accessible Word (.docx)',
      href: 'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/02/Accessible-MCS-Resume-Template-Bullet-Points.docx',
    },
    {
      label: 'Google Docs (makes a copy)',
      href: 'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    },
  ],
}

const RULES = [
  ['Real text', 'No text boxes, icons or skill bars; a parser cannot read a picture.'],
  ['Plain headings', 'Education, Experience, Skills: the words a system looks for.'],
  ['Contact in the body', 'Some systems skip the page header and footer.'],
  [
    'Simple layout',
    'Harvard’s is one column. Ours use plain tables for labels, marks and dates, the Indian campus format.',
  ],
  ['Skills in the post’s words', 'Recruiters search for them. Check with the keyword checker.'],
]

const STEPS = [
  ['Download', 'Your role’s Word template, or Harvard’s.'],
  ['Replace every line', 'Keep the layout; write your own numbers.'],
  ['Check against the post', 'Paste both into the free keyword checker.'],
  ['Practise out loud', 'A voice mock interview on your CV.'],
]

const kicker = 'text-caption font-semibold uppercase tracking-[0.08em] text-signal'
const link =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'
const card = 'rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border'
const pill =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-sun-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal'
const rowLink =
  'flex min-h-11 items-center text-small font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  )
}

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
        <div className={kicker}>{meta}</div>
        <h2 id={`${id}-t`} className="mt-2 text-h2 font-bold tracking-[-0.02em] text-fg">
          {title}
        </h2>
        {intro && <p className="mt-3 text-body text-fg-2">{intro}</p>}
      </header>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default function CvTemplatesIndex() {
  const kitRoles = ROLE_HUB_LIST.filter((h) => ROLE_KITS[h.slug])
  const editions = Object.values(CV_ROLES)
  const campus = CAMPUS as unknown as Record<string, CampusExtras>

  // Every sample CV on this page, converted once for the builder (lib/cvPrefill.ts)
  const prefills: Record<string, ResumeData> = {}
  const options: CvStartOption[] = []
  kitRoles.forEach((h) => {
    const key = `kit:${h.slug}`
    prefills[key] = sampleToResumeData(ROLE_KITS[h.slug].resume.sample, campus[h.slug])
    options.push({
      key,
      name: h.roleName,
      group: 'One-page table CV, Word file included',
      href: KIT_PATHS.resume(h.slug),
      docx: `/downloads/resume-templates/${h.slug}-resume-template.docx`,
    })
  })
  editions.forEach((role) => {
    const key = `cv:${role.slug}`
    const deep = CV_DEEP[role.slug]
    prefills[key] = deep
      ? sampleToResumeData(deep.sample, campus[role.slug])
      : cvRoleToResumeData(role)
    options.push({
      key,
      name: role.roleName,
      group: 'By job title',
      href: `/cv-templates/${role.slug}`,
      docx: deep?.docx,
    })
  })

  return (
    <PrefillProvider items={prefills}>
      <div className="bg-bg text-fg">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
          {/* ---------- Hero: short, then the thing to do ---------- */}
          <div className="pb-6 pt-8 md:pt-12">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-caption text-fg-3">
              <Link href="/" className="hover:text-fg">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-fg-2">Resume (CV) templates</span>
            </nav>

            <header className="mt-6 max-w-3xl">
              <div className={kicker}>
                Free · {kitRoles.length} Word templates by role + Harvard&apos;s · No sign-up ·
                Updated 17 Nov 2026
              </div>
              <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg md:text-display">
                Free resume (CV) templates an ATS can read
              </h1>
              <p className="mt-4 max-w-[56ch] text-body-lg text-fg-2">
                Pick your role. Start from a filled sample in the free builder, or download the
                one-page Word file.
              </p>
            </header>

            <div className="mt-6">
              <CvStartPicker options={options} />
            </div>
            <p className="mt-4 text-small text-fg-2">
              Not sure yet?{' '}
              <a href="#by-role" className={link}>
                See every role
              </a>{' '}
              or{' '}
              <a href="#harvard" className={link}>
                get Harvard&apos;s bullet template
              </a>
              .
            </p>
          </div>

          {/* ---------- Our Word templates ---------- */}
          <Section
            id="by-role"
            meta={`Our templates · ${kitRoles.length} roles · Word (.docx) · one page`}
            title="One-page Word CV templates by role"
            intro="The one-page table format Indian recruiters and placement cells know: education with marks, experience with a label beside every bullet, positions of responsibility and skills. Each comes with a made-up sample for the role and a guide with bullet examples and keywords from real job posts."
          >
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {kitRoles.map((h) => (
                <li key={h.slug} className={`${card} flex flex-col`}>
                  <h3 className="text-h4 font-bold text-fg">{h.roleName}</h3>
                  <div className="mt-4 flex flex-col gap-2">
                    <StartInBuilderButton
                      prefillKey={`kit:${h.slug}`}
                      roleName={h.roleName}
                      label="Start in the builder"
                      size="md"
                      full
                    />
                    <a
                      href={`/downloads/resume-templates/${h.slug}-resume-template.docx`}
                      download
                      aria-label={`Download ${h.roleName} Word template (.docx)`}
                      className={`${pill} w-full`}
                    >
                      <DownloadIcon />
                      Word template
                    </a>
                  </div>
                  <div className="mt-2 flex flex-col">
                    <Link href={KIT_PATHS.resume(h.slug)} className={rowLink}>
                      {h.shortName} CV guide, sample and bullets
                    </Link>
                    <Link href={KIT_PATHS.lor(h.slug)} className={rowLink}>
                      Letter of recommendation for {h.shortName}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-caption text-fg-3">
              Every name, company, college and number in the samples is made up. No photo, age,
              gender or date of birth, on purpose. Opens in Word, Google Docs and LibreOffice.
            </p>
          </Section>

          {/* ---------- Harvard ---------- */}
          <Section
            id="harvard"
            meta="Third-party · Harvard FAS Mignone Center · page updated 14 Oct 2026"
            title="Harvard’s bullet-point resume template"
            intro="For US and UK applications, the best-known free starting point is the bullet template from Harvard’s Mignone Center for Career Success. We link to its own files; we are not affiliated with Harvard."
          >
            <div className={`${card} sm:p-8`}>
              <p className="max-w-prose text-body text-fg-2">
                A one-column resume with bullet points under each entry, in Word or Google Docs.
                Harvard publishes it as a template &ldquo;to build out your first draft of your
                resume.&rdquo; There is also an accessible Word version.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {HARVARD.files.map((f) => (
                  <a
                    key={f.href}
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={pill}
                  >
                    {f.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
              <p className="mt-4 text-caption text-fg-3">
                Source:{' '}
                <a href={HARVARD.page} target="_blank" rel="noopener noreferrer" className={link}>
                  Harvard FAS Mignone Center, Bullet Point Resume Template
                </a>{' '}
                (opened 17 Nov 2026).
              </p>
            </div>
          </Section>

          {/* ---------- Role editions ---------- */}
          <Section
            id="editions"
            meta={`${editions.length} roles · Harvard-style Word template + bullet bank`}
            title="Resume templates by job title"
            intro="Twenty more job titles, each with the Harvard-style template plus bullet examples, keywords and mistakes to avoid."
          >
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {editions.map((role) => (
                <li key={role.slug} className={`${card} flex flex-col`}>
                  <span className="inline-flex h-6 items-center self-start rounded-full bg-sun-soft px-2.5 text-caption font-medium text-fg-2">
                    {role.category}
                  </span>
                  <Link
                    href={`/cv-templates/${role.slug}`}
                    className="group mt-2 flex min-h-11 items-center text-h4 font-bold text-fg hover:text-signal-strong"
                  >
                    <span>
                      {role.roleName} resume template{' '}
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-fast group-hover:translate-x-0.5"
                      >
                        &rarr;
                      </span>
                    </span>
                  </Link>
                  <div className="mt-auto pt-3">
                    <StartInBuilderButton
                      prefillKey={`cv:${role.slug}`}
                      roleName={role.roleName}
                      label="Start in the builder"
                      size="md"
                      tone="secondary"
                      full
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-small text-fg-2">
              Prefer to fill in a form?{' '}
              <Link href="/free-resume-builder" className={link}>
                The free resume builder
              </Link>{' '}
              walks you through seven sections and downloads a Word file.
            </p>
          </Section>

          {/* ---------- How it works + what keeps a CV readable ---------- */}
          <Section
            id="how"
            meta="How to use a template"
            title="From template to interview in four steps"
            intro="Download a one-page Word template for your role, filled with a made-up sample you replace line by line, or Harvard’s bullet template for US and UK applications. Every one is real text with plain headings, no text boxes or images, so an applicant tracking system can read it. Then check it against a job post and practise the interview out loud."
          >
            <ol
              aria-label="From template to interview in four steps"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {STEPS.map(([t, b], i) => (
                <li key={t} className={card}>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sun text-small font-bold text-fg"
                  >
                    {i + 1}
                  </span>
                  <span className="mt-3 block text-h4 font-bold text-fg">{t}</span>
                  <span className="mt-1 block text-small text-fg-2">{b}</span>
                </li>
              ))}
            </ol>
            <aside
              aria-label="What keeps a CV readable by an ATS"
              className="mt-6 max-w-3xl rounded-3xl bg-sun-soft p-5 sm:p-8"
            >
              <h3 className="text-h4 font-bold text-fg">What keeps a CV readable by an ATS</h3>
              <ol className="mt-4 space-y-3">
                {RULES.map(([t, b], i) => (
                  <li key={t} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface text-caption font-semibold text-fg"
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-small font-semibold text-fg">{t}</span>
                      <span className="block text-small text-fg-2">{b}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-caption text-fg-2">
                Why the words matter more than the layout:{' '}
                <Link href="/resume-keyword-checker#ats" className={link}>
                  what an ATS really does
                </Link>
              </p>
            </aside>
          </Section>

          {/* ---------- Next step ---------- */}
          <Section
            id="next"
            meta="Free tools · run in your browser · nothing uploaded"
            title="Before you send it"
          >
            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  href: '/resume-keyword-checker',
                  t: 'Resume keyword checker',
                  b: 'Paste a job post and your CV: missing skills, must-haves and 8 format checks.',
                },
                {
                  href: '/star-method',
                  t: 'STAR method answer builder',
                  b: 'Turn your best CV bullet into a 2-minute interview story.',
                },
                {
                  href: '/cover-letter',
                  t: 'Cover letter templates',
                  b: 'For the posts that ask for one.',
                },
              ].map((c, i) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className={`group rounded-3xl p-5 shadow-lift transition-transform duration-base hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${['bg-surface ring-1 ring-border', 'bg-sun-soft', 'bg-leaf-soft'][i]}`}
                >
                  <span className="block text-h4 font-bold text-fg">{c.t} &rarr;</span>
                  <span className="mt-1 block text-small text-fg-2">{c.b}</span>
                </Link>
              ))}
            </div>
          </Section>

          {/* ---------- FAQ ---------- */}
          <Section id="faq" meta={`FAQ · ${CV_FAQ.length} questions`} title="Resume template FAQ">
            <div className="max-w-3xl space-y-3">
              {CV_FAQ.map((f, i) => (
                <details
                  key={f.q}
                  open={i < 2}
                  className="group rounded-3xl bg-surface p-5 ring-1 ring-border"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-body font-semibold text-fg [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-fg-3 transition-transform duration-base group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <p className="mt-2 max-w-prose text-body text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
          </Section>
        </div>

        <MockInterviewCTA
          title="Your CV gets you the interview. Practise the interview."
          questions={[
            'Walk me through your resume.',
            'Tell me about the project on your CV you are proudest of.',
            'What number on your resume are you most proud of, and how did you get it?',
            'Why are you leaving your current role?',
          ]}
        />
      </div>
    </PrefillProvider>
  )
}
