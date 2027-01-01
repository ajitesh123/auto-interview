import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import DomainLayout from '@/components/domain/DomainLayout'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import RelatedTools from '@/components/RelatedTools'
import { AiPrompt, type AiPromptDef } from '@/components/ai/AiPrompt'
import CoverLetterBuilder from '@/components/coverLetterBuilder/CoverLetterBuilder'
import SpotTheWeakLine from '@/components/coverLetterBuilder/SpotTheWeakLine'
import { Figure, Flow, RangeList, StatRow } from '@/components/viz'
import {
  assemble,
  check,
  CLICHES,
  greeting,
  PARTS,
  signOff,
  TARGET,
} from '@/data/coverLetterBuilder/engine'
import { SAMPLE_POST, SAMPLES, WEAK } from '@/data/coverLetterBuilder/samples'
import { WEAK_LINE_ROUNDS } from '@/data/coverLetterBuilder/weakLineRounds'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import { ROLE_KITS } from '@/data/roleKits'
import { ROLE_COVER_LETTERS, coverLetterPath } from '@/data/roleCoverLetters'

const PAGE_URL = 'https://www.autointerviewai.com/cover-letter'
// 25 Dec 2026: Lesson Cards rebuild. Builder first, new "Spot the weak line" game, reading in cards.
// 1 Jan 2027: fill-in template added; examples moved up, right after it.
const UPDATED = '2027-01-01'
const TITLE = 'Cover Letter Examples, Template and Free Builder (Word)'
const DESC =
  '6 full cover letter examples, a template to copy, and a free builder that checks your letter and saves it as a Word file. No sign-up.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords:
    'cover letter, cover letter examples, cover letter template, cover letter format, cover letter builder, covering letter, cover letter for freshers, cover letter sample, cover letter template word',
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
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em] text-signal'
const flat = 'min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border'
const pillBtn = 'inline-flex min-h-11 items-center rounded-full px-5 text-small font-semibold'
const link =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'

// Every quote below was opened and re-checked word for word on 28 Nov 2026 (not re-opened for the
// 25 Dec 2026 layout rebuild, so the check date on the page stays 28 Nov).
const SRC = {
  mit: {
    label: 'MIT Career Advising & Professional Development',
    url: 'https://capd.mit.edu/resources/how-to-write-an-effective-cover-letter/',
  },
  ncs: {
    label: 'National Careers Service (UK government)',
    url: 'https://nationalcareers.service.gov.uk/careers-advice/covering-letter',
  },
  prospects: {
    label: 'Prospects (Jemma Smith, May 2025)',
    url: 'https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/cover-letters',
  },
  umich: {
    label: 'University of Michigan Career Center',
    url: 'https://careercenter.umich.edu/node/116',
  },
  internshala: {
    label: 'Internshala (updated 21 May 2024)',
    url: 'https://internshala.com/blog/cover-letter-for-internship/',
  },
  rg: {
    label: 'Resume Genius survey of 625 US hiring managers (2022–23)',
    url: 'https://resumegenius.com/blog/cover-letter-help/cover-letter-statistics',
  },
  resumego: {
    label: 'ResumeGo field experiment (2019–20)',
    url: 'https://www.resumego.net/research/cover-letters/',
  },
  yale: {
    label: 'Cui, Dias and Ye (Yale), arXiv 2509.25054 v2',
    url: 'https://arxiv.org/html/2509.25054v2',
  },
  topresume: {
    label: 'TopResume survey of 600 US hiring managers (May 2025)',
    url: 'https://topresume.com/career-advice/ai-in-hiring-survey',
  },
}

const GUIDANCE: { org: string; src: { label: string; url: string }; topic: string; say: string }[] =
  [
    {
      org: 'MIT CAPD',
      src: SRC.mit,
      topic: 'Length',
      say: '“A cover letter should be no longer than one page with a font size between 10-12 points.”',
    },
    {
      org: 'National Careers Service (UK)',
      src: SRC.ncs,
      topic: 'Paragraphs',
      say: '“It’s a short letter, usually 3 to 5 paragraphs long.”',
    },
    {
      org: 'Prospects',
      src: SRC.prospects,
      topic: 'Length',
      say: '“Typically, three to five concise paragraphs, cover letters should not exceed one A4 page.”',
    },
    {
      org: 'University of Michigan',
      src: SRC.umich,
      topic: 'Email',
      say: '“E-mail: Use body of e-mail as cover letter starting with salutation.”',
    },
    {
      org: 'MIT CAPD',
      src: SRC.mit,
      topic: 'No name',
      say: '“If you are not sure who to address the letter to, write “Dear Hiring Manager.””',
    },
    {
      org: 'Prospects',
      src: SRC.prospects,
      topic: 'No name',
      say: '“However, general greetings should only be used once you have exhausted all other methods of finding a named contact.”',
    },
    {
      org: 'National Careers Service (UK)',
      src: SRC.ncs,
      topic: 'Sign-off',
      say: '“If you know the name of the person you’re writing to, you should end the letter with ‘Yours sincerely’.”',
    },
    {
      org: 'Internshala',
      src: SRC.internshala,
      topic: 'Length',
      say: '“Keep your cover letter concise and to the point. Aim for around 250-300 words.”',
    },
  ]

/* ---------- worked numbers, all computed from the engine ---------- */

const STRONG = SAMPLES[0]
const R_STRONG = check(STRONG.draft, SAMPLE_POST)
const R_WEAK = check(WEAK, SAMPLE_POST)
const fullSamples = SAMPLES.filter((s) => s.draft.channel !== 'portal')
const fullWords = fullSamples.map((s) => check(s.draft).bodyWords)
const portalWords = SAMPLES.filter((s) => s.draft.channel === 'portal').map(
  (s) => check(s.draft).bodyWords
)
const weakWords = R_WEAK.bodyWords

const CHANNEL_ROWS: {
  channel: string
  top: string
  greet: string
  close: string
  length: string
  file: string
}[] = [
  {
    channel: 'Email body',
    top: 'Subject line: “Application for <role> – <your name>”. No address block.',
    greet: `${greeting({ manager: 'Ms Rao' })} or “Dear Hiring Manager,”`,
    close: `“${signOff({ manager: 'Ms Rao', channel: 'email' })}” + name, phone, LinkedIn`,
    length: `${TARGET.email.min}–${TARGET.email.max} words`,
    file: 'Letter in the email body (Michigan, Prospects); resume attached.',
  },
  {
    channel: 'PDF or Word file',
    top: 'Your name and contact line, the date, then the company.',
    greet: '“Dear Ms Rao,” or “Dear Hiring Manager,”',
    close: `“${signOff({ manager: 'Ms Rao', channel: 'attach' })}” + name`,
    length: 'One page, 10–12 pt (MIT)',
    file: 'Save as PDF unless the form asks for Word (Prospects).',
  },
  {
    channel: 'Portal text box (Naukri, Internshala, Greenhouse, Lever)',
    top: 'Nothing: the form already has your name and contact.',
    greet: 'Skip it; start with your opening line.',
    close: 'One line that asks for a call. No signature block.',
    length: `${TARGET.portal.min}–${TARGET.portal.max} words (our rule of thumb)`,
    file: 'Plain text. Line breaks between paragraphs.',
  },
  {
    channel: 'UK letter',
    top: 'Same as a file.',
    greet: '“Dear Ms Rao,” or, if no name after searching, a general greeting',
    close: `“${signOff({ manager: 'Ms Rao', channel: 'uk' })}” with a name; “${signOff({ manager: '', channel: 'uk' })}” with a general greeting`,
    length: 'One A4 page (Prospects)',
    file: 'PDF, or pasted into the email body (Prospects).',
  },
]

const DECISION: { situation: string; doThis: string }[] = [
  {
    situation: 'The form has a cover letter field marked required',
    doThis: 'Write a full letter for this job. It is part of the screen.',
  },
  {
    situation: 'The field is optional',
    doThis:
      'Write it if you can make it specific to this job. ResumeGo’s test found tailored letters beat no letter, and 81% of the professionals it surveyed valued tailored letters over generic ones.',
  },
  {
    situation: 'Naukri or Internshala asks a question in a text box',
    doThis:
      'That box is your cover letter. Use the portal format: the role, one proof with a number, one line of fit.',
  },
  {
    situation: 'You are emailing a recruiter, founder or hiring manager',
    doThis: 'Put the letter in the email body with a clear subject line, resume attached.',
  },
  {
    situation: 'You are changing careers, returning after a gap, or a fresher with no internship',
    doThis:
      'Always write one. Your resume alone cannot explain why a teacher fits a customer success job.',
  },
  {
    situation: 'No field, no email, easy-apply only',
    doThis: 'Skip it. Spend the time on your resume keywords and a referral message instead.',
  },
]

const MOVES: { label: string; weak: string; strong: string }[] = [
  {
    label: 'Opening',
    weak: '“I am writing to express my interest in the vacant position in your esteemed organisation.”',
    strong: 'Names the role, where it was posted, and one reason tied to the team’s product.',
  },
  {
    label: 'Proof',
    weak: '“I am a hard-working and passionate individual who is a quick learner and a team player.”',
    strong: 'One project: 40 minutes to under 6 per booking, 120 users, no-shows 31 to 9.',
  },
  {
    label: 'Job-post skills',
    weak: '“I have good knowledge of Java, Python and SQL.” A list, no proof.',
    strong: 'Java, SQL, Python, Git and unit testing appear inside the story of what was built.',
  },
  {
    label: 'Fit',
    weak: '“I believe I am a perfect fit for this role.”',
    strong:
      'Quotes the post (fix production bugs, talk to hospital admins) and says what the first month looks like.',
  },
  {
    label: 'Greeting and close',
    weak: '“Dear Sir/Madam” … “Kindly consider my application. I look forward to hearing from you.”',
    strong: '“Dear Ms Rao” … asks for a short call and thanks her.',
  },
]

// The fill-in letter in the Template section. Same five parts, in the same order, as the builder.
const TEMPLATE = [
  'Dear [Mr or Ms surname, or Hiring Manager],',
  'I am applying for the [job title] role at [company], which I found on [where you saw it]. [One reason you want this job, taken from the job post or the company’s own work.]',
  'At [company, college or project], I [what you did] for [who it was for]. Before that, [what the problem was]. I [the two or three steps you took], and [the result, with a number].',
  'Your post also asks for [a skill from the job post]. I used it when I [a second, shorter example with a result], so I can start on that part of the work from the first week.',
  'In my first month I would [one useful thing you would do, tied to something in the post]. I chose [company] because [a reason that would not fit any other company].',
  'I have attached my resume. I would welcome a short call about the role. Thank you for your time.',
  'Yours sincerely,',
  '[Your name] · [phone] · [email] · [LinkedIn or portfolio link]',
]

const AI_PROMPT: AiPromptDef = {
  id: 'cover-letter-edit',
  title: 'Tighten my cover letter (your facts only)',
  why: 'Paste the letter you built here and the job post. It edits; it does not invent.',
  prompt: `You are a recruiter who reads cover letters every day. Help me tighten my cover letter.

Rules:
- First ask me for: my current letter and the job post. Wait for both.
- Keep every fact, number, name and claim exactly as I wrote it. Never add a skill, result or employer I did not give you. If a paragraph has no number, ask me for one instead of inventing it.
- 250 to 400 words, 4 or 5 short paragraphs: the role and why; one proof story with a number; a second proof or how I closed a gap; why this company and what I would do first; a close that asks for a call.
- Plain English. Remove "I am writing to", "passionate", "esteemed", "team player" and similar phrases.
- Show me the changes as a list first, then the full letter.

Start by asking for my letter and the job post.`,
}

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is the correct cover letter format?',
    a: `A greeting, then 3 to 5 short paragraphs on one page: the role and why you want it, one or two proof stories with numbers, why this company and what you would do first, and a close that asks for a conversation. The UK National Careers Service and Prospects both describe 3 to 5 paragraphs; MIT says no longer than one page at 10 to 12 point. In an email the letter goes in the body with a subject line; in a portal box you drop the greeting and signature.`,
  },
  {
    q: 'Is there a free cover letter template I can copy?',
    a: 'Yes, on this page. Copy the template and replace everything in brackets with your own facts, or fill the same five parts in the builder and download the letter as a Word file. Both are free and need no sign-up.',
  },
  {
    q: 'How long should a cover letter be?',
    a: `Aim for ${TARGET.attach.min} to ${TARGET.attach.max} words. Internshala says “around 250-300 words”; hiring managers in Resume Genius’s survey preferred 400 words on average; MIT and Prospects cap it at one page. A Naukri or Internshala text box can be shorter: our samples there run ${Math.min(...portalWords)} to ${Math.max(...portalWords)} words.`,
  },
  {
    q: 'Is a cover letter necessary for freshers?',
    a: 'Only when someone will read it: a required or optional field on the form, an email to a person, or a portal question like Internshala’s. For easy-apply jobs with no field, put the time into your resume and a referral request. If you are a fresher with no internship, a short letter is often the only place to show a project with a result.',
  },
  {
    q: 'Should I put my cover letter in the email body or attach it?',
    a: 'In the body. The University of Michigan says “Use body of e-mail as cover letter starting with salutation”, and Prospects advises pasting the text into the email rather than attaching it so spam filters don’t catch it. Attach your resume as a PDF and add the letter as a PDF too only if the post asks for one.',
  },
  {
    q: 'Who do I address a cover letter to if there is no name?',
    a: 'Search first: the job post, the company’s LinkedIn page and team page often name the hiring manager or recruiter. If you still can’t find one, MIT suggests “Dear Hiring Manager”. Avoid “To whom it may concern” and “Respected Sir”.',
  },
  {
    q: 'Yours sincerely or yours faithfully?',
    a: 'This is a UK rule. The National Careers Service says to end with “Yours sincerely” if you know the person’s name, and “Yours faithfully” if you wrote “Dear Sir or Madam”. In India and the US, “Yours sincerely”, “Sincerely” or “Best regards” are all fine; the builder picks one for the format you choose.',
  },
  {
    q: 'What is the difference between a covering letter and a cover letter?',
    a: 'None. “Covering letter” is the older British and Indian name, “cover letter” the American one. Both mean the short letter that goes with your resume (CV).',
  },
  {
    q: 'What should I write in the Naukri or Internshala cover letter box?',
    a: `A short version of the same letter: the role and why, one proof with a number, and one line on fit or joining date, with no greeting block. Write it for this job, not from a copied template. Two of our samples are written for these boxes.`,
  },
  {
    q: 'Should I use ChatGPT or Claude to write my cover letter?',
    a: 'Use AI to edit a letter built from your own facts, not to write one from nothing. A Yale study of about 5 million Freelancer.com letters found the link between a letter’s tailoring and callbacks fell by 51% after an AI writing tool launched, because every letter started to look tailored. In a TopResume survey, 19.6% of recruiters said they would reject a candidate with an AI-generated resume or cover letter.',
  },
  {
    q: 'Do recruiters actually read cover letters?',
    a: 'Many say they do, though both numbers come from companies that sell resume services. In Resume Genius’s survey of 625 US hiring managers, 83% said they “always” or “frequently” read them. ResumeGo’s field test of 7,287 fictitious applications found letters tailored to the job had a 53% higher callback rate than no letter at all.',
  },
  {
    q: 'Can I use one cover letter for every job?',
    a: 'Keep one master draft, then change the opening, the proof you lead with and the fit paragraph for each job. The builder’s “Company named” and job-post checks fail a letter that could be sent anywhere unchanged.',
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
        <p className={kicker}>{meta}</p>
        <h2 id={`${id}-t`} className="mt-2 text-h2 font-bold tracking-[-0.01em] text-fg">
          {title}
        </h2>
        {intro && <p className="mt-3 text-body text-fg-2">{intro}</p>}
      </header>
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  )
}

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="mt-1 h-4 w-4 shrink-0 text-fg-2 transition-transform duration-base group-open:rotate-180"
    >
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const SECTIONS = [
  { id: 'builder', label: 'Builder' },
  { id: 'template', label: 'Template' },
  { id: 'samples', label: 'Examples' },
  { id: 'game', label: 'Spot the weak line' },
  { id: 'format', label: 'Format' },
  { id: 'length', label: 'Length' },
  { id: 'need', label: 'Do you need one?' },
  { id: 'example', label: 'Weak vs strong' },
  { id: 'ai', label: 'Using AI' },
  { id: 'roles', label: 'By role' },
  { id: 'faq', label: 'FAQ' },
]

const PROMISES = ['Free', 'No sign-up', 'Word file']

const lab = (st: string) => (st === 'pass' ? 'Pass' : st === 'warn' ? 'Fix' : 'Fix first')
const chip = (st: string) =>
  st === 'pass'
    ? 'bg-leaf-soft text-leaf-ink'
    : st === 'warn'
      ? 'bg-sun-soft text-sun-ink'
      : 'bg-[#FDECEC] text-[#B42318]'

type SampleDraft = (typeof SAMPLES)[number]['draft']

/** One letter, laid out as it would be sent. Sample date fixed so the build is stable. */
function LetterText({ draft }: { draft: SampleDraft }) {
  const L = assemble(draft, new Date(2026, 10, 28))
  return (
    <div className="space-y-3 break-words text-small leading-relaxed text-fg">
      {L.subject && (
        <p className="rounded-2xl bg-bg px-3 py-2 text-caption text-fg-2">
          <span className="font-semibold text-fg">Subject:</span> {L.subject}
        </p>
      )}
      {L.greeting && <p>{L.greeting}</p>}
      {L.paras.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
      {L.signOff && (
        <p>
          {L.signOff}
          <br />
          {L.signature[0]}
        </p>
      )}
    </div>
  )
}

function LetterCard({
  tone,
  title,
  sub,
  draft,
  open,
}: {
  tone: 'weak' | 'strong'
  title: string
  sub: string
  draft: SampleDraft
  open?: boolean
}) {
  return (
    <details className={`group ${flat}`} open={open}>
      <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3">
        <span className="min-w-0">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-caption font-semibold ${
              tone === 'weak' ? 'bg-[#FDECEC] text-[#B42318]' : 'bg-leaf-soft text-leaf-ink'
            }`}
          >
            {tone === 'weak' ? 'Before' : 'After'}
          </span>
          <span className="mt-2 block text-h4 font-bold text-fg">{title}</span>
          <span className="mt-1 block text-caption text-fg-3">{sub}</span>
        </span>
        <Chevron />
      </summary>
      <div className="mt-4">
        <LetterText draft={draft} />
      </div>
    </details>
  )
}

export default function CoverLetterPage() {
  const kits = ROLE_HUB_LIST.filter((h) => ROLE_KITS[h.slug])
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Cover Letter Builder',
      url: PAGE_URL,
      description: DESC,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (runs in the browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      dateModified: UPDATED,
      publisher: {
        '@type': 'Organization',
        name: 'Auto Interview AI',
        url: 'https://www.autointerviewai.com',
        parentOrganization: {
          '@type': 'Organization',
          name: 'Tough Tongue AI',
          url: 'https://www.toughtongueai.com',
        },
      },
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
        { '@type': 'ListItem', position: 2, name: 'Cover letter builder', item: PAGE_URL },
      ],
    },
  ]

  const anatomy = assemble(STRONG.draft, new Date(2026, 10, 28))
  const firstWords = (s: string, n = 11) => {
    const w = s.split(/\s+/)
    return w.length > n ? `${w.slice(0, n).join(' ')}…` : s
  }
  const anatomyParts = PARTS.filter((p) => (STRONG.draft[p.key] as string).trim())
  const nChecks = R_STRONG.checks.length

  return (
    <DomainLayout currentPath="/cover-letter">
      <div className="bg-bg text-fg">
        {schema.map((s, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))}

        {/* ---------- Hero: one promise, three chips, then the tool ---------- */}
        <div className={`${container} pb-6 pt-8 md:pt-12`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-caption text-fg-3">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-fg">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg-2">Cover letter builder</span>
          </nav>

          <header className="mt-3 max-w-3xl">
            <p className={kicker}>Cover letter builder · Updated 1 Jan 2027</p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              Cover letter builder, template and examples
            </h1>
            <p className="mt-3 text-body-lg text-fg-2">
              Write a one-page cover letter part by part, and see what to fix before you send it.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="What you get">
              {PROMISES.map((p, i) => (
                <li
                  key={p}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-small font-semibold text-fg ring-1 ring-border ${
                    i === 0 ? 'bg-sun-soft' : i === 1 ? 'bg-surface' : 'bg-leaf-soft'
                  }`}
                >
                  <span aria-hidden="true" className="text-leaf-ink">
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </header>
        </div>

        {/* ---------- The builder ---------- */}
        <div className={container}>
          <section id="builder" aria-labelledby="builder-t" className="scroll-mt-28">
            <h2 id="builder-t" className="sr-only">
              Write your cover letter, part by part
            </h2>
            <CoverLetterBuilder />
            <p className="mt-4 text-caption text-fg-3">
              Nothing you type leaves your browser. Your draft is saved on this device only. The
              checks are plain rules (word counts, phrase lists and the skill list from our{' '}
              <Link href="/resume-keyword-checker" className={link}>
                resume keyword checker
              </Link>
              ), not AI.
            </p>
          </section>
        </div>

        {/* ---------- In-page nav ---------- */}
        <nav
          aria-label="On this page"
          className="sticky top-16 z-40 mt-10 border-y border-border bg-bg"
        >
          <div className={`${container} flex gap-1 overflow-x-auto py-1.5`}>
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-small font-medium text-fg-2 hover:bg-sun-soft hover:text-fg"
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>

        <div className={`${container} space-y-16 py-12 md:space-y-20 md:py-16`}>
          {/* ---------- In short ---------- */}
          <section aria-labelledby="short-t">
            <p className={kicker}>In short</p>
            <h2 id="short-t" className="mt-2 text-h2 font-bold tracking-[-0.01em] text-fg">
              What is a cover letter, and what goes in it?
            </h2>
            <p className="mt-3 max-w-2xl text-body text-fg-2">
              A cover letter (covering letter) is a one-page note, usually {TARGET.attach.min} to{' '}
              {TARGET.attach.max} words in 3 to 5 short paragraphs. The builder above changes the
              format for an email, a PDF or a Naukri box, and {nChecks} checks tell you what to fix.
            </p>
            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              <li className="rounded-3xl bg-sun-soft p-5">
                <p className="text-h4 font-bold text-fg">One page, 3 to 5 paragraphs</p>
                <p className="mt-1.5 text-small text-fg-2">
                  Role and reason. A story with a number. Fit and first steps. A close that asks for
                  a call.
                </p>
              </li>
              <li className={flat}>
                <p className="text-h4 font-bold text-fg">Match the format to where it goes</p>
                <p className="mt-1.5 text-small text-fg-2">
                  Email: letter in the body with a subject line. Portal box: no greeting or
                  signature. File: PDF with your details and the date at the top.
                </p>
              </li>
              <li className="rounded-3xl bg-leaf-soft p-5">
                <p className="text-h4 font-bold text-fg">Specific beats polished</p>
                <p className="mt-1.5 text-small text-fg-2">
                  Name the company, use the job post&apos;s skills inside your proof, and cut stock
                  phrases like &ldquo;esteemed organisation&rdquo;.
                </p>
              </li>
            </ul>
          </section>

          {/* ---------- Template ---------- */}
          <Section
            id="template"
            meta="Cover letter template · copy and fill in"
            title="Cover letter template"
            intro="Copy the text, then replace everything in [brackets]. If you cannot fill a bracket with a fact, cut that sentence."
          >
            <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-3">
              <div className="min-w-0 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-7 lg:col-span-2">
                <p className="text-caption text-fg-3">Tap the letter once to select all of it.</p>
                <div className="mt-3 select-all space-y-3 break-words text-body leading-relaxed text-fg">
                  {TEMPLATE.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className="rounded-3xl bg-sun-soft p-5">
                  <h3 className="text-h4 font-bold text-fg">Want it as a Word file?</h3>
                  <p className="mt-1.5 text-small text-fg-2">
                    Fill the same five parts in the builder. It checks the letter and saves it as a
                    Word file.
                  </p>
                  <a
                    href="#builder"
                    className={`${pillBtn} mt-4 bg-signal text-white hover:opacity-90`}
                  >
                    Use the builder
                  </a>
                </div>
                <div className={flat}>
                  <h3 className="text-h4 font-bold text-fg">Sending it by email or portal?</h3>
                  <p className="mt-1.5 text-small text-fg-2">
                    Email: put the role and your name in the subject line, and the letter in the
                    body. Portal box: drop the greeting and the sign-off.
                  </p>
                </div>
              </div>
            </div>
          </Section>

          {/* ---------- Samples ---------- */}
          <Section
            id="samples"
            meta={`Cover letter examples · ${SAMPLES.length} in full, all fictional`}
            title="Cover letter examples for freshers, interns, career changers and experienced hires"
            intro="Every person, company and number below is made up. Open one in the builder and replace each line with your own facts. The checks will tell you what you missed."
          >
            <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
              {SAMPLES.map((s, i) => {
                const r = check(s.draft)
                return (
                  <details key={s.id} className={`group ${flat}`} open={i === 0}>
                    <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block text-h4 font-bold text-fg">{s.title}</span>
                        <span className="mt-1 block text-caption text-fg-3">
                          {s.who} · {r.bodyWords} words · {r.passed} of {r.checks.length} checks
                        </span>
                      </span>
                      <Chevron />
                    </summary>
                    <div className="mt-4">
                      <p className="rounded-2xl bg-sun-soft px-4 py-3 text-small text-fg">
                        <span className="font-semibold">Why it works:</span> {s.note}
                      </p>
                      <div className="mt-4">
                        <LetterText draft={s.draft} />
                      </div>
                      <a
                        href={`/cover-letter?sample=${s.id}#builder`}
                        className={`${pillBtn} mt-5 bg-signal text-white hover:opacity-90`}
                      >
                        Edit this sample in the builder
                      </a>
                    </div>
                  </details>
                )
              })}
            </div>
          </Section>

          {/* ---------- Game ---------- */}
          <Section
            id="game"
            meta={`Play · ${WEAK_LINE_ROUNDS.length} rounds`}
            title="Spot the weak line"
            intro="Two versions of the same sentence. Tap the one a recruiter would keep reading, then see why. It is the fastest way to learn what the checks look for."
          >
            <SpotTheWeakLine />
          </Section>

          {/* ---------- Format ---------- */}
          <Section
            id="format"
            meta="Cover letter format · 4 versions"
            title="The same letter, four formats"
            intro="What you write stays the same. What goes around it changes with where you send it. The builder switches between these for you."
          >
            <Flow
              label="The five parts, in order"
              steps={PARTS.map((p) => ({
                title: p.label.replace(/^\d · /, ''),
                body: p.job,
              }))}
            />

            <details className={`group ${flat}`}>
              <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="block text-h4 font-bold text-fg">
                    See the five parts in a real letter
                  </span>
                  <span className="mt-1 block text-caption text-fg-3">
                    Fictional fresher sample, email. {R_STRONG.bodyWords} words, {R_STRONG.passed}{' '}
                    of {nChecks} checks pass.
                  </span>
                </span>
                <Chevron />
              </summary>
              <div
                aria-label="The parts of a cover letter, labelled"
                className="mt-4 space-y-3 text-small leading-relaxed text-fg-2"
              >
                <p className="rounded-2xl bg-bg px-3 py-2 text-caption">
                  <span className="font-semibold text-fg">Subject:</span> {anatomy.subject}
                </p>
                <p>{anatomy.greeting}</p>
                <ol className="space-y-3">
                  {anatomyParts.map((p, i) => (
                    <li key={p.key} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-signal/10 text-caption font-semibold text-signal">
                        {i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-fg">
                          {p.label.replace(/^\d · /, '').replace(' (optional)', '')}
                        </span>
                        <span className="block break-words">
                          &ldquo;{firstWords(STRONG.draft[p.key] as string)}&rdquo;
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p>
                  {anatomy.signOff} {anatomy.signature[0]}
                </p>
              </div>
            </details>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {CHANNEL_ROWS.map((r, i) => (
                <div
                  key={r.channel}
                  className={i === 0 ? 'min-w-0 rounded-3xl bg-sun-soft p-5' : flat}
                >
                  <h3 className="text-h4 font-bold text-fg">{r.channel}</h3>
                  <dl className="mt-3 space-y-2.5 text-small">
                    {(
                      [
                        ['Top', r.top],
                        ['Greeting', r.greet],
                        ['Sign-off', r.close],
                        ['Length', r.length],
                        ['File', r.file],
                      ] as const
                    ).map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[4.75rem_1fr] gap-2">
                        <dt className="font-semibold text-fg-3">{k}</dt>
                        <dd className="min-w-0 break-words text-fg-2">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-h3 font-bold tracking-[-0.01em] text-fg">
                What careers services say
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {GUIDANCE.map((g, i) => (
                  <li key={i} className={flat}>
                    <p className={kicker}>{g.topic}</p>
                    <p className="mt-1.5 text-body text-fg">{g.say}</p>
                    <a
                      href={g.src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${link} mt-1 inline-flex min-h-11 items-center text-small`}
                    >
                      {g.org}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-caption text-fg-3">
                Each quote checked on its page on 28 Nov 2026.
              </p>
            </div>
          </Section>

          {/* ---------- Length ---------- */}
          <Section
            id="length"
            meta="How long · 2 sources + our samples"
            title={`Most advice lands between ${TARGET.attach.min} and ${TARGET.attach.max} words`}
          >
            <Figure
              label="Recommended length · words in the body"
              title={`Internshala says 250–300 words; hiring managers preferred 400 on average`}
              source={[
                { label: SRC.internshala.label, url: SRC.internshala.url },
                { label: SRC.rg.label, url: SRC.rg.url },
                { label: 'Our samples, counted by the builder', url: '#samples' },
              ]}
              updated="Nov 2026"
              table={{
                head: ['Source', 'Words'],
                rows: [
                  ['Internshala (internship letters)', '250–300'],
                  ['Resume Genius survey: average preferred length', '400'],
                  [
                    `Our ${fullSamples.length} full-letter samples`,
                    `${Math.min(...fullWords)}–${Math.max(...fullWords)}`,
                  ],
                  [
                    `Our ${portalWords.length} portal-box samples`,
                    `${Math.min(...portalWords)}–${Math.max(...portalWords)}`,
                  ],
                  ['The generic letter in “Weak vs strong”', String(weakWords)],
                ],
              }}
            >
              <RangeList
                rows={[
                  {
                    label: 'Internshala',
                    sub: 'internship cover letters',
                    min: 250,
                    max: 300,
                    href: SRC.internshala.url,
                  },
                  {
                    label: 'Resume Genius survey',
                    sub: 'average preferred, 625 US hiring managers',
                    min: 400,
                    max: 400,
                    mid: 400,
                    display: '400',
                    href: SRC.rg.url,
                  },
                  {
                    label: 'Our full-letter samples',
                    sub: `${fullSamples.length} letters on this page`,
                    min: Math.min(...fullWords),
                    max: Math.max(...fullWords),
                  },
                  {
                    label: 'Our portal-box samples',
                    sub: `${portalWords.length} Naukri / Internshala answers`,
                    min: Math.min(...portalWords),
                    max: Math.max(...portalWords),
                  },
                  {
                    label: 'The generic letter',
                    sub: 'what most people send (fictional)',
                    min: weakWords,
                    max: weakWords,
                    mid: weakWords,
                    display: String(weakWords),
                  },
                ]}
                domain={[0, 500]}
                rule={{ value: TARGET.attach.min, label: `${TARGET.attach.min} words` }}
              />
            </Figure>
            <div className="grid gap-3 md:grid-cols-2">
              <div className={flat}>
                <p className="text-h4 font-bold text-fg">One page is the same rule</p>
                <p className="mt-1.5 text-small text-fg-2">
                  Page limits say the same thing in a different unit: MIT and Prospects both stop at
                  one page. The builder&apos;s Word file uses 11 pt Calibri with 2 cm margins. Open
                  it and check it fits one page before you save the PDF.
                </p>
              </div>
              <div className="rounded-3xl bg-sun-soft p-5">
                <p className="text-h4 font-bold text-fg">When the length check fails</p>
                <p className="mt-1.5 text-small text-fg-2">
                  The check marks anything under {Math.round(TARGET.attach.min * 0.6)} or over{' '}
                  {Math.round(TARGET.attach.max * 1.15)} words as &ldquo;Fix first&rdquo;.
                </p>
              </div>
            </div>
          </Section>

          {/* ---------- Do you need one ---------- */}
          <Section
            id="need"
            meta="Do you need one? · 4 studies, all with caveats"
            title="Write one when someone will read it"
            intro="The best data on cover letters comes from companies that sell resume help, and the newest research says AI has made letters easier to fake. Read the numbers with that in mind."
          >
            <StatRow
              stats={[
                {
                  value: '83%',
                  label: 'of hiring managers say they “always” or “frequently” read cover letters',
                  sub: 'Resume Genius, 625 US hiring managers, 2022–23. Sells resume services.',
                  href: SRC.rg.url,
                },
                {
                  value: '60%',
                  label: 'of companies require a cover letter',
                  sub: 'Same Resume Genius survey (US companies).',
                  href: SRC.rg.url,
                },
                {
                  value: '53%',
                  label: 'higher callback rate for tailored letters than for no letter',
                  sub: 'ResumeGo, 7,287 fictitious applications, 2019–20. Sells resume services.',
                  href: SRC.resumego.url,
                },
                {
                  value: '51%',
                  label:
                    'drop in the link between letter tailoring and callbacks after an AI tool launched',
                  sub: 'Cui, Dias, Ye (Yale), Freelancer.com, 2023.',
                  href: SRC.yale.url,
                },
              ]}
            />
            <div>
              <h3 className="text-h3 font-bold tracking-[-0.01em] text-fg">What to do if…</h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {DECISION.map((d, i) => (
                  <li
                    key={d.situation}
                    className={i === DECISION.length - 1 ? 'rounded-3xl bg-sun-soft p-5' : flat}
                  >
                    <p className="text-body font-semibold text-fg">{d.situation}</p>
                    <p className="mt-1.5 text-small text-fg-2">{d.doThis}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          {/* ---------- Weak vs strong ---------- */}
          <Section
            id="example"
            meta={`Weak vs strong · ${R_WEAK.passed} of ${R_WEAK.checks.length} vs ${R_STRONG.passed} of ${nChecks} checks`}
            title="The letter most freshers send, and the fix"
            intro={`Same person, same job post (both fictional). The builder’s ${nChecks} checks, run on each letter with the post pasted in.`}
          >
            <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
              <LetterCard
                tone="weak"
                title={`Generic: ${R_WEAK.passed} of ${R_WEAK.checks.length} checks`}
                sub={`${R_WEAK.bodyWords} words · could be sent to any company`}
                draft={WEAK}
                open
              />
              <LetterCard
                tone="strong"
                title={`Specific: ${R_STRONG.passed} of ${nChecks} checks`}
                sub={`${R_STRONG.bodyWords} words · ${R_STRONG.keywords?.matched.length ?? 0} skills from the post used inside the story`}
                draft={STRONG.draft}
              />
            </div>

            <div
              className="overflow-x-auto rounded-3xl bg-surface shadow-lift ring-1 ring-border"
              role="region"
              aria-label="Checks on both letters"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full text-small">
                <caption className="sr-only">
                  Builder checks on the generic and the specific letter
                </caption>
                <thead className="bg-bg text-left text-fg-2">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Check
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Generic
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Specific
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {R_STRONG.checks.map((c) => {
                    const w = R_WEAK.checks.find((x) => x.id === c.id)
                    return (
                      <tr key={c.id}>
                        <th scope="row" className="px-4 py-3 text-left font-medium text-fg">
                          {c.label}
                        </th>
                        <td className="px-3 py-3">
                          {w && (
                            <span
                              className={`inline-flex h-7 items-center whitespace-nowrap rounded-full px-2.5 text-caption font-semibold ${chip(w.status)}`}
                            >
                              {lab(w.status)}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <span
                            className={`inline-flex h-7 items-center whitespace-nowrap rounded-full px-2.5 text-caption font-semibold ${chip(c.status)}`}
                          >
                            {lab(c.status)}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="text-h3 font-bold tracking-[-0.01em] text-fg">
                Five changes that made the difference
              </h3>
              <ol className="mt-4 space-y-3">
                {MOVES.map((m, i) => (
                  <li key={m.label} className={flat}>
                    <p className="text-h4 font-bold text-fg">
                      {i + 1}. {m.label}
                    </p>
                    <div className="mt-3 grid gap-2 text-small sm:grid-cols-2">
                      <p className="rounded-2xl bg-[#FDECEC] p-3 text-fg">
                        <span className="block font-semibold text-[#B42318]">Before</span>
                        {m.weak}
                      </p>
                      <p className="rounded-2xl bg-leaf-soft p-3 text-fg">
                        <span className="block font-semibold text-leaf-ink">After</span>
                        {m.strong}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          {/* ---------- Using AI ---------- */}
          <Section
            id="ai"
            meta="Using AI · 2 studies"
            title="Use AI to edit your facts, not to invent them"
          >
            <div className="grid gap-3 md:grid-cols-2">
              <div className={flat}>
                <p className={kicker}>Study 1 · Yale</p>
                <p className="mt-1.5 text-body text-fg-2">
                  Cover letters used to signal effort. A Yale team studied about 5 million letters
                  on Freelancer.com and found that after an AI writing tool launched, &ldquo;the
                  correlation between cover-letter tailoring and receiving a callback fell by
                  51%&rdquo; (
                  <a href={SRC.yale.url} target="_blank" rel="noopener noreferrer" className={link}>
                    Cui, Dias and Ye
                  </a>
                  ). Employers shifted to work history instead.
                </p>
              </div>
              <div className={flat}>
                <p className={kicker}>Study 2 · TopResume</p>
                <p className="mt-1.5 text-body text-fg-2">
                  In a{' '}
                  <a
                    href={SRC.topresume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                  >
                    TopResume survey of 600 US hiring managers
                  </a>{' '}
                  (May 2025), 19.6% of recruiters said they would reject a candidate with an
                  AI-generated resume or cover letter.
                </p>
              </div>
            </div>
            <div className="rounded-3xl bg-leaf-soft p-5 sm:p-6">
              <p className="text-h4 font-bold text-fg">So what still works?</p>
              <p className="mt-1.5 max-w-prose text-body text-fg-2">
                The part AI can&apos;t make up: your project, your number, your reason for this
                company. Build the letter here from your facts. Then, if you want, let an assistant
                tighten the wording with the prompt below. It is told never to add a fact you
                didn&apos;t give it.
              </p>
            </div>
            <div className="max-w-xl">
              <AiPrompt p={AI_PROMPT} />
            </div>
          </Section>

          {/* ---------- By role ---------- */}
          <Section
            id="roles"
            meta={`By role · ${kits.length} role kits`}
            title="Cover letters written for one role"
            intro="Each role kit has a sample cover letter for that job next to a one-page resume (CV) Word template and the keywords recruiters look for."
          >
            <ul className="flex flex-wrap gap-2">
              {kits.map((h) => (
                <li key={h.slug}>
                  <Link
                    href={
                      ROLE_COVER_LETTERS[h.slug]
                        ? coverLetterPath(h.slug)
                        : `/${h.slug}/resume#cover-letter`
                    }
                    className="inline-flex min-h-11 items-center rounded-full bg-surface px-4 text-small font-medium text-fg ring-1 ring-border hover:bg-sun-soft"
                  >
                    {h.roleName}
                    {ROLE_COVER_LETTERS[h.slug] ? ' · full guide + Word template' : ''}
                  </Link>
                </li>
              ))}
            </ul>
            <div>
              <h3 className="text-h4 font-bold text-fg">Next steps that pair with a letter</h3>
              <ul className="mt-3 grid gap-3 md:grid-cols-3">
                {(
                  [
                    ['/resume-keyword-checker', 'Check', 'Check your resume against the job post'],
                    ['/referral-message', 'Ask', 'Ask for a referral'],
                    [
                      '/why-should-we-hire-you',
                      'Prepare',
                      'Prepare “Why should we hire you?” for when they call',
                    ],
                  ] as const
                ).map(([href, k, t]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group block h-full rounded-3xl bg-surface p-5 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift"
                    >
                      <span className={`${kicker} block`}>{k}</span>
                      <span className="mt-1.5 block text-body font-semibold text-fg group-hover:underline">
                        {t}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          {/* ---------- FAQ ---------- */}
          <Section id="faq" meta={`FAQ · ${FAQ.length} questions`} title="Quick answers">
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <details key={f.q} className={`group ${flat}`} open={i < 2}>
                  <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3 text-fg">
                    <h3 className="text-body font-semibold">{f.q}</h3>
                    <Chevron />
                  </summary>
                  <p className="mt-2 max-w-prose text-body text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
            <details className={`group ${flat}`}>
              <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3">
                <h3 className="text-h4 font-bold text-fg">
                  Sources ({Object.keys(SRC).length} links)
                </h3>
                <Chevron />
              </summary>
              <ul className="mt-2 text-small text-fg-2">
                {Object.values(SRC).map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${link} inline-flex min-h-11 items-center`}
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
                <li className="py-2">
                  Stock-phrase list ({CLICHES.length} phrases) and portal word range: our own rules
                  of thumb, shown as such in the tool.
                </li>
              </ul>
              <p className="mt-2 text-caption text-fg-3">
                Opened 28 Nov 2026. Resume Genius, ResumeGo and TopResume sell resume services.
              </p>
            </details>
          </Section>
        </div>

        <MockInterviewCTA
          title="Letter sent? Practise the interview out loud."
          body="A voice interviewer asks the questions your letter invites (“tell me about that project”, “why us?”), follows up, and tells you what was strong and what was thin."
          questions={[
            'Walk me through the project in your cover letter.',
            'Why do you want to work here?',
            'Why should we hire you?',
            'Tell me about yourself.',
          ]}
        />
        <RelatedTools currentPage="/cover-letter" />
      </div>
    </DomainLayout>
  )
}
