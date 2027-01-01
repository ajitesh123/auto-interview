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
import { CV_WORD_FILES } from './cvWordFiles'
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

// Same tests as /ats-resume-checker (data/atsFileCheck/checks.ts).
const RULES = [
  ['Real text', 'No text boxes, icons or skill bars. A parser cannot read a picture.'],
  [
    'Plain headings',
    'Use Experience, Education and Skills, so software files each part correctly.',
  ],
  ['Contact details in the page', 'Keep name, email and phone out of the Word header and footer.'],
  [
    'One column',
    'A sidebar can mix into your experience lines when software reads across the page.',
  ],
  [
    'Tables only if you send a PDF',
    'Our role templates use simple tables for labels and dates. In a Word file our checker marks that as a fix.',
  ],
  ['Skills in the job post’s words', 'Recruiters search for them. Add only the ones you have.'],
]

// Read from the Word files themselves (scripts/resume-templates/build.js), 1 Jan 2027.
const FORMAT: { part: string; what: string; bars: number }[] = [
  {
    part: 'Name and contact',
    what: 'Name, email, phone, one link and city, on one line.',
    bars: 1,
  },
  { part: 'Headline', what: 'One line: your role and what you work on.', bars: 1 },
  {
    part: 'Educational Background',
    what: 'Degree, Class XII and Class X, with marks and one achievement.',
    bars: 3,
  },
  {
    part: 'Professional Experience',
    what: 'Newest job first. Each line has a short label and one result.',
    bars: 6,
  },
  {
    part: 'Co-curricular and Projects',
    what: 'Projects, courses and competitions, with the year.',
    bars: 3,
  },
  { part: 'Extra-Curricular Activities', what: 'Sport, teaching, volunteering.', bars: 2 },
  { part: 'Positions of Responsibility', what: 'Clubs, fests and teams you ran.', bars: 2 },
  { part: 'Skills and Tools', what: 'One line of skills you can be asked about.', bars: 1 },
]

// Left: our role templates. Right: what lib/docxGenerator.ts writes for the builder's Classic layout.
const SPECS: [string, string, string][] = [
  ['Length', 'One page', 'One page if you keep it short'],
  ['Page size', 'A4', 'US Letter'],
  ['Margins', '1 cm on all sides', 'About 0.7 cm on all sides'],
  ['Font', 'Garamond, 9.5 to 10 pt', 'Calibri, 11 pt'],
  ['Headings', '10.5 pt, bold, on a grey bar', '11 pt, bold, with a line under'],
  ['Name', '14 pt, bold', '14 pt, bold, centred'],
  ['First section', 'Education', 'Education'],
]

// Scored with `npx tsx scripts/resume-templates/score-ats-simple.ts` on 1 Jan 2027: 99 and 100.
const ATS_SCORES = '99 and 100'
const ATS_FILES = [
  {
    name: 'ATS-friendly resume template (experienced)',
    order:
      'Summary, experience, projects, education, skills, certifications. A4, Calibri, one page.',
    href: '/downloads/resume-templates/ats-friendly-resume-template.docx',
  },
  {
    name: 'ATS-friendly resume format for freshers',
    order:
      'Education, internships, projects, positions of responsibility, skills, achievements. A4, Calibri, one page.',
    href: '/downloads/resume-templates/ats-friendly-resume-format-fresher.docx',
  },
]

const STEPS = [
  ['Download', 'The Word file for your role.'],
  ['Replace every line', 'Keep the layout; write your own numbers.'],
  ['Check against the post', 'Paste both into the free keyword checker.'],
  ['Save as PDF', 'In Word: File, Save As, PDF. Keep the Word copy to edit.'],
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
  kitRoles.forEach((h) => {
    const key = `kit:${h.slug}`
    prefills[key] = sampleToResumeData(ROLE_KITS[h.slug].resume.sample, campus[h.slug])
  })
  editions.forEach((role) => {
    const key = `cv:${role.slug}`
    const deep = CV_DEEP[role.slug]
    prefills[key] = deep
      ? sampleToResumeData(deep.sample, campus[role.slug])
      : cvRoleToResumeData(role)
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
                Free · {CV_WORD_FILES.length + ATS_FILES.length} Word files · No sign-up · Updated 1
                Jan 2027
              </div>
              <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg md:text-display">
                Resume format in Word, free to download
              </h1>
              <p className="mt-4 max-w-[56ch] text-body-lg text-fg-2">
                Pick your role and download a one-page resume (CV) as a Word file. Each one is
                filled with a made-up sample. Replace every line with your own.
              </p>
            </header>
            <p className="mt-4 text-small text-fg-2">
              No work experience yet? Start with the{' '}
              <Link href="/cv-templates/fresher" className={link}>
                resume format for freshers
              </Link>
              . Not your role?{' '}
              <a href="#editions" className={link}>
                See pages for {editions.length} job titles
              </a>
              .
            </p>
          </div>

          {/* ---------- Table-free templates (scripts/resume-templates/ats_simple.py) ---------- */}
          <section id="ats" aria-labelledby="ats-t" className="scroll-mt-24 pb-10">
            <h2 id="ats-t" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              ATS-friendly resume template in Word: no tables, one column
            </h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {ATS_FILES.map((f) => (
                <li key={f.href} className="flex flex-col rounded-3xl bg-sun-soft p-5 sm:p-6">
                  <h3 className="text-h4 font-bold text-fg">{f.name}</h3>
                  <p className="mt-2 text-small text-fg-2">{f.order}</p>
                  <a
                    href={f.href}
                    download
                    aria-label={`Download: ${f.name}, Word (.docx)`}
                    className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-fg px-6 text-small font-semibold text-white transition-transform duration-fast hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    <DownloadIcon />
                    Download Word file
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-prose text-small text-fg-2">
              Use these when a job portal wants a Word file. Plain headings, real bullet points,
              contact details in the page, no text boxes. With the sample text in them they score{' '}
              {ATS_SCORES} out of 100 in our own{' '}
              <Link href="/ats-resume-checker" className={link}>
                ATS resume checker
              </Link>
              . That is our score, not an employer&rsquo;s.
            </p>
          </section>

          {/* ---------- Our Word templates ---------- */}
          <section id="by-role" aria-labelledby="by-role-t" className="scroll-mt-24 pb-10 md:pb-14">
            <h2 id="by-role-t" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Download a resume template in Word, by role
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CV_WORD_FILES.map((f) => (
                <li key={f.slug} className={`${card} flex flex-col`}>
                  <h3 className="text-h4 font-bold text-fg">{f.name}</h3>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={f.docx}
                      download
                      aria-label={`Download the ${f.name} resume format in Word (.docx)`}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-fg px-5 text-small font-semibold text-white transition-transform duration-fast hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    >
                      <DownloadIcon />
                      Download Word file
                    </a>
                    <StartInBuilderButton
                      prefillKey={f.prefillKey}
                      roleName={f.name}
                      label="Start in the builder"
                      size="md"
                      tone="secondary"
                      full
                    />
                  </div>
                  <div className="mt-2 flex flex-col">
                    <Link href={f.guide} className={rowLink}>
                      {f.name} resume sample and bullets
                    </Link>
                    {f.lor && (
                      <Link href={f.lor} className={rowLink}>
                        {f.name} letter of recommendation
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-prose text-small text-fg-2">
              The layout is the one-page table format used for campus placements in India: education
              with marks, a short label beside every line, and positions of responsibility. Every
              name, company, college and number in the samples is made up. No photo, age, gender or
              date of birth, on purpose.
            </p>
          </section>

          {/* ---------- The format itself ---------- */}
          <Section
            id="format"
            meta="One page, top to bottom"
            title="What is the standard resume format?"
            intro="A standard resume is one page with your contact details first, then education and experience, then projects, positions and skills. This is the order our Word templates use."
          >
            <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
              <ol
                aria-label="Sections of a one-page resume, in order"
                className="divide-y divide-border rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8"
              >
                {FORMAT.map((f, i) => (
                  <li key={f.part} className="grid gap-2 py-3 sm:grid-cols-[1.3fr_1fr] sm:gap-6">
                    <div>
                      <h3 className="text-body font-semibold text-fg">
                        {i + 1}. {f.part}
                      </h3>
                      <p className="mt-0.5 text-small text-fg-2">{f.what}</p>
                    </div>
                    <div aria-hidden="true" className="hidden space-y-1.5 self-center sm:block">
                      {Array.from({ length: f.bars }, (_, k) => (
                        <span
                          key={k}
                          className={`block h-1.5 rounded-full ${i === 0 ? 'bg-fg' : 'bg-border-strong'} ${k === f.bars - 1 && f.bars > 1 ? 'w-2/3' : 'w-full'}`}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
              <div className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border">
                <table className="w-full text-left text-small">
                  <caption className="px-5 pt-5 text-left text-h4 font-bold text-fg">
                    Font, margins and length
                  </caption>
                  <thead className="text-caption text-fg-3">
                    <tr>
                      <td className="px-5 py-3" />
                      <th scope="col" className="px-3 py-3 font-semibold">
                        These Word files
                      </th>
                      <th scope="col" className="px-3 py-3 pr-5 font-semibold">
                        Our builder, Classic layout
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {SPECS.map(([k, a, b]) => (
                      <tr key={k} className="align-top">
                        <th scope="row" className="px-5 py-3 font-semibold text-fg">
                          {k}
                        </th>
                        <td className="px-3 py-3 text-fg-2">{a}</td>
                        <td className="px-3 py-3 pr-5 text-fg-2">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Section>

          {/* ---------- Fresher or experienced, resume or CV ---------- */}
          <Section
            id="which"
            meta="Same page, different order"
            title="Resume format for freshers and for experienced people"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-sun-soft p-5 sm:p-8">
                <h3 className="text-h4 font-bold text-fg">Resume format for freshers</h3>
                <p className="mt-2 text-small text-fg-2">
                  One page. Education first, then internships, projects, positions of responsibility
                  and skills. Treat a project like a job: what you built, with what, and what came
                  of it. In the builder, pick Classic.
                </p>
                <Link href="/cv-templates/fresher" className={`mt-2 ${rowLink}`}>
                  Fresher resume format, with sample lines
                </Link>
                <Link href="/cv-templates/internship-resume" className={rowLink}>
                  Internship resume format for students
                </Link>
              </div>
              <div className="rounded-3xl bg-leaf-soft p-5 sm:p-8">
                <h3 className="text-h4 font-bold text-fg">Resume format for experienced people</h3>
                <p className="mt-2 text-small text-fg-2">
                  Experience first, newest job at the top, then education in two or three lines. Cut
                  school marks and college clubs as your work grows. Two pages is fine if both are
                  full. In the builder, pick Compact, or Business school for a formal layout.
                </p>
                <Link href="/free-resume-builder" className={`mt-2 ${rowLink}`}>
                  Open the free resume builder
                </Link>
              </div>
            </div>
            <div className={`${card} mt-4 sm:p-8`}>
              <h3 className="text-h4 font-bold text-fg">
                Resume or CV: is the format different in India?
              </h3>
              <p className="mt-2 max-w-prose text-body text-fg-2">
                For most jobs, no. Indian job posts use both words for the same one or two page
                document, so a CV format in Word and a resume format in Word are the same file. The
                exception is an academic CV for research or teaching. That one is longer and lists
                publications, and these templates are not made for it.
              </p>
            </div>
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
            meta={`${editions.length} job titles · bullet examples and keywords`}
            title="Resume templates by job title"
            intro="Each page has a link to Harvard’s one-column template, with bullet examples, keywords and mistakes to avoid for that job."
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
              Would you rather tap than type?{' '}
              <Link href="/free-resume-builder" className={link}>
                The free resume builder
              </Link>{' '}
              fills itself from an old CV, or asks small questions, and gives you a PDF and a Word
              file.
            </p>
          </Section>

          {/* ---------- How it works + what keeps a CV readable ---------- */}
          <Section
            id="how"
            meta="How to use a template"
            title="How to use a resume format in Word"
            intro="Five steps from the download to the interview."
          >
            <ol
              aria-label="How to use a resume format in Word"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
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
              aria-label="What makes a resume format ATS-friendly"
              className="mt-6 max-w-3xl rounded-3xl bg-sun-soft p-5 sm:p-8"
            >
              <h3 className="text-h4 font-bold text-fg">
                What makes a resume format ATS-friendly?
              </h3>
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
              <p className="mt-4 text-small text-fg-2">
                We ran all {CV_WORD_FILES.length} role files through our own checker on 1 Jan 2027,
                with the sample text in them. As Word files they scored 80 to 86, because of the
                tables. Saved as PDF they scored 95 to 97. That is our score, not an employer’s. If
                a job portal accepts only Word, use the{' '}
                <a href="#ats" className={link}>
                  table-free templates
                </a>{' '}
                instead. Then test your finished file in the{' '}
                <Link href="/ats-resume-checker" className={link}>
                  free ATS resume checker
                </Link>
                .
              </p>
              <p className="mt-3 text-caption text-fg-2">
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
          <Section id="faq" meta={`FAQ · ${CV_FAQ.length} questions`} title="Resume format FAQ">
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
