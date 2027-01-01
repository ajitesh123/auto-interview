import { Metadata } from 'next'
import DomainLayout from '@/components/domain/DomainLayout'
import Link from 'next/link'
import ResumeGame from '@/components/resumeGame/ResumeGame'
import QuickCheck from '@/components/blog/QuickCheck'

const PROMISES = ['Free, no sign-up', 'PDF and Word', 'No watermark', 'Stays on your device']

// What the builder does today (checked against components/resumeGame, 1 Jan 2027).
const BUILDER_FACTS = [
  {
    title: 'It fills itself from your old CV',
    body: 'Drop in a PDF or Word file. Your jobs, dates, marks and lines go to the right places, and you fix what we misread.',
    tone: 'bg-sun-soft',
  },
  {
    title: 'You tap, it writes the line',
    body: 'Pick what you did, fill in a gap such as how many people, and a full line appears. Every gap shows an example.',
    tone: 'bg-leaf-soft',
  },
  {
    title: 'Only weak lines get questions',
    body: 'No number? A weak first word? You get one small question about that line, and your score moves when you answer.',
    tone: 'bg-signal-tint',
  },
]

const STEPS = [
  {
    n: 1,
    title: 'Bring an old CV, or start from zero',
    body: 'With an old CV there is very little to type. With none, you begin with your name and one story.',
  },
  {
    n: 2,
    title: 'Answer small questions',
    body: 'Fill a gap, swap a weak first word, hunt for a number, or cut a long line. Skip anything you do not know.',
  },
  {
    n: 3,
    title: 'Pick a look and download',
    body: 'Six one-column designs. Take the PDF to apply and the Word file to edit later.',
  },
]

// Illustrative bullets with made-up numbers: the point is the shape, not the figures.
const FIXES = [
  {
    weak: 'Responsible for handling customer queries.',
    strong:
      'Resolved 40+ customer tickets a day at 94% satisfaction; wrote 12 help articles that cut repeat tickets by a fifth.',
    why: 'Starts with what you did, then the number, then the result.',
  },
  {
    weak: 'Worked on the college fest.',
    strong:
      'Led a 14-person sponsorship team for the college fest; raised ₹6.2 lakh from 9 sponsors, 30% above the previous year.',
    why: 'Names your role, the size of the team and the outcome.',
  },
  {
    weak: 'Good knowledge of Excel and SQL.',
    strong:
      'Built a weekly sales report in SQL and Excel used by 3 regional managers; cut reporting time from 4 hours to 30 minutes.',
    why: 'Shows the skill in use instead of listing it.',
  },
]

// "Would you shortlist it?" game: one line of each pair is stronger. Numbers are made up.
const GAME = [
  {
    q: 'Round 1. Two interns worked on the same project. Whose line gets the interview?',
    options: [
      'Helped the marketing team with social media posts and campaigns.',
      'Wrote 24 Instagram posts for a product launch; the launch reel reached 41,000 views, 3 times the page average.',
    ],
    answer: 1,
    why: 'The second line says exactly what was done, how much, and what came of it. "Helped with" hides your part.',
  },
  {
    q: 'Round 2. Which skills line is stronger for a data analyst job?',
    options: [
      'SQL (joins, window functions), Excel (pivot tables, XLOOKUP), Power BI, Python (pandas)',
      'Hard-working, quick learner, team player, good communication, MS Office',
    ],
    answer: 0,
    why: 'Recruiters and resume scanners search for the tools named in the job post. Soft-skill words are on every resume and prove nothing; show them in your experience lines instead.',
  },
  {
    q: 'Round 3. You have no work experience. Which project line is stronger?',
    options: [
      'Made a website for my final-year project using HTML, CSS and JavaScript.',
      'Built a canteen pre-order site (HTML, CSS, JavaScript) used by 180 students in its first month; cut the lunch queue from 20 minutes to 6.',
    ],
    answer: 1,
    why: 'A project counts as experience when it shows who used it and what changed. Same project, same skills, very different line.',
  },
]

const ROLES: [string, string][] = [
  ['fresher', 'Fresher'],
  ['internship-resume', 'Internship'],
  ['software-engineer', 'Software Engineer'],
  ['data-analyst', 'Data Analyst'],
  ['data-scientist', 'Data Scientist'],
  ['business-analyst', 'Business Analyst'],
  ['product-manager', 'Product Manager'],
  ['financial-analyst', 'Financial Analyst'],
  ['marketing-manager', 'Marketing Manager'],
  ['sales-sdr', 'Sales (SDR)'],
  ['account-executive', 'Account Executive'],
  ['ui-ux-designer', 'UI/UX Designer'],
  ['full-stack-developer', 'Full-Stack Developer'],
  ['customer-success-manager', 'Customer Success'],
  ['human-resources-specialist', 'HR'],
]

const FAQS = [
  {
    q: 'Is the resume builder free?',
    a: 'Yes. You can make a resume, pick from six designs and download it as PDF and Word, with no sign-up, no payment and no watermark.',
  },
  {
    q: 'Can I use my old CV?',
    a: 'Yes. Drop in a PDF or Word file and the builder fills in your details, jobs, dates, education and lines. It can misread an unusual layout, so check each step. A scanned picture of a CV has no text to read; paste the text instead.',
  },
  {
    q: 'I have no work experience. What do I put?',
    a: 'Projects, college events, volunteering and internships all count. Choose “A project” or “College life” and the builder shows the things students most often do, each with gaps to fill.',
  },
  {
    q: 'Does the builder write my resume with AI?',
    a: 'No. It uses ready sentences with gaps that you fill, and fixed rules that spot weak lines. It never adds a fact or a number you did not give.',
  },
  {
    q: 'Can I get a PDF?',
    a: 'Yes, and a Word file too. Both are made from the same page, so they match. The PDF is real text, not a picture, so hiring software can read it.',
  },
  {
    q: 'Where is my resume stored?',
    a: 'In your own browser, on your device. We do not receive your CV or your answers. If you clear your browser data or use another device, it will not be there, so download a copy.',
  },
  {
    q: 'Is a CV the same as a resume?',
    a: 'For most jobs in India and the US, yes: a one-page summary of your education, work and skills. In the UK "CV" is the usual word. Academic CVs are longer and list publications; this builder makes the one-page kind.',
  },
  {
    q: 'Will an ATS read this resume?',
    a: 'All six designs use one column and standard section headings, the layout parsers handle most reliably. Test your finished file in our free ATS resume checker to see exactly what a parser reads.',
  },
]

const NEXT = [
  {
    href: '/cv-templates',
    title: 'Templates by role',
    body: 'Filled-in sample resumes and Word files for 20 roles.',
    tone: 'bg-sun-soft',
  },
  {
    href: '/ats-resume-checker',
    title: 'Check it',
    body: 'See what a parser reads from your finished file.',
    tone: 'bg-surface',
  },
  {
    href: '/cover-letter',
    title: 'Cover letter',
    body: 'Build one in the same sitting, with six samples.',
    tone: 'bg-surface',
  },
  {
    href: '/free-mock-interview',
    title: 'Practise the interview',
    body: 'Answer out loud and get feedback.',
    tone: 'bg-leaf-soft',
  },
]

export const metadata: Metadata = {
  title: 'Free Resume Builder & CV Maker: PDF and Word, No Sign-Up',
  description:
    'Free resume builder: drop in your old CV or tap through short questions, then download a PDF or Word file. Six designs, no sign-up, no watermark.',
  keywords:
    'resume builder, cv builder, professional resume, resume templates, ATS resume, free resume builder, resume creator, online resume builder',
  alternates: {
    canonical: 'https://www.autointerviewai.com/free-resume-builder',
  },
  openGraph: {
    title: 'Free Resume Builder and CV Maker | Auto Interview AI',
    description: 'Drop in an old CV or tap through short questions. PDF and Word, no sign-up.',
    url: 'https://www.autointerviewai.com/free-resume-builder',
    siteName: 'Auto Interview AI',
    images: [
      {
        url: 'https://www.autointerviewai.com/static/images/og-interview-ready.png',
        width: 1200,
        height: 630,
        alt: 'Free Resume Builder',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Resume Builder and CV Maker | Auto Interview AI',
    description: 'Drop in an old CV or tap through short questions. PDF and Word, no sign-up.',
    images: ['https://www.autointerviewai.com/static/images/og-interview-ready.png'],
    creator: '@ajiteshleo',
  },
}

export default function BuildResume() {
  return (
    <DomainLayout currentPath="/free-resume-builder">
      {/* FAQ Schema for AI Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <div className="mx-auto w-full max-w-[1200px] px-5 py-10 md:px-8 md:py-14">
        <header className="max-w-3xl">
          <p className="text-small font-semibold text-fg-3">Free resume maker · PDF and Word</p>
          <h1 className="mt-2 text-[clamp(1.9rem,1.4rem+2vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em] text-fg">
            Free resume builder and CV maker
          </h1>
          <p className="mt-4 max-w-[56ch] text-body-lg text-fg-2">
            Bring an old CV, or tap through a few small questions. It writes the lines, you add the
            facts.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PROMISES.map((p) => (
              <li
                key={p}
                className="lc-pop rounded-full bg-surface px-3.5 py-1.5 text-small font-semibold text-fg ring-1 ring-border"
              >
                {p}
              </li>
            ))}
          </ul>
        </header>

        <div
          id="builder"
          className="mt-8 scroll-mt-28 rounded-3xl bg-surface p-4 shadow-lift ring-1 ring-border sm:p-6"
        >
          <ResumeGame />
        </div>

        <ul aria-label="What the builder does" className="mt-4 grid gap-3 sm:grid-cols-3">
          {BUILDER_FACTS.map((f) => (
            <li key={f.title} className={`rounded-3xl p-5 ${f.tone}`}>
              <h2 className="text-body font-bold leading-snug text-fg">{f.title}</h2>
              <p className="mt-1 text-small leading-relaxed text-fg-2">{f.body}</p>
            </li>
          ))}
        </ul>

        <section aria-labelledby="how-title" className="mt-16">
          <h2 id="how-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
            How it works
          </h2>
          <ol className="mt-5 grid gap-3 md:grid-cols-3">
            {STEPS.map((st) => (
              <li key={st.n} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-fg text-caption font-bold text-white">
                  {st.n}
                </span>
                <h3 className="mt-3 text-body font-semibold leading-snug text-fg">{st.title}</h3>
                <p className="mt-1.5 text-small leading-relaxed text-fg-2">{st.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="fix-title" className="mt-16">
          <div className="max-w-2xl">
            <h2 id="fix-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Fix a weak line before you type it
            </h2>
            <p className="mt-2 text-body text-fg-2">
              Tap a line to see a stronger version. The numbers are made up: copy the shape, then
              use your own.
            </p>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {FIXES.map((f) => (
              <details
                key={f.weak}
                className="group rounded-3xl bg-surface ring-1 ring-border open:bg-leaf-soft"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-caption font-bold uppercase tracking-[0.06em] text-fg-3">
                      Weak
                    </span>
                    <span className="mt-1 block text-body font-semibold leading-snug text-fg">
                      {f.weak}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 text-h4 leading-none text-fg-3 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-caption font-bold uppercase tracking-[0.06em] text-fg-3">
                    Stronger
                  </p>
                  <p className="mt-1 text-small leading-relaxed text-fg">{f.strong}</p>
                  <p className="mt-3 text-caption leading-relaxed text-fg-2">{f.why}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="game-title" className="mt-16 max-w-3xl">
          <h2 id="game-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
            Would you shortlist it? A 1-minute game
          </h2>
          <p className="mt-2 text-body text-fg-2">
            Recruiters spend seconds on a resume. Pick the line you would call for an interview.
          </p>
          {GAME.map((g, i) => (
            <QuickCheck
              key={g.q}
              q={g.q}
              options={g.options}
              answer={g.answer}
              why={g.why}
              label={`Round ${i + 1} of ${GAME.length}`}
            />
          ))}
        </section>

        <section aria-labelledby="roles-title" className="mt-16">
          <div className="max-w-2xl">
            <h2 id="roles-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Rather start from a filled-in sample?
            </h2>
            <p className="mt-2 text-body text-fg-2">
              Pick your role for sample resumes, the keywords job posts ask for and a Word file.
            </p>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {ROLES.map(([slug, label]) => (
              <li key={slug}>
                <Link
                  href={`/cv-templates/${slug}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-border transition-colors hover:bg-sun-soft"
                >
                  {label} resume
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq-title" className="mt-16 max-w-3xl">
          <h2 id="faq-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
            Questions people ask
          </h2>
          <div className="mt-5 space-y-2">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-surface ring-1 ring-border">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-body font-semibold text-fg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-fg-3 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-4 pb-4 text-small leading-relaxed text-fg-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="next-title" className="mt-16">
          <h2 id="next-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
            Resume done? Next steps
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {NEXT.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={`block h-full rounded-3xl p-5 ring-1 ring-border transition-shadow hover:shadow-lift ${n.tone}`}
                >
                  <span className="block text-body font-semibold text-fg">{n.title} →</span>
                  <span className="mt-1.5 block text-small leading-relaxed text-fg-2">
                    {n.body}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </DomainLayout>
  )
}
