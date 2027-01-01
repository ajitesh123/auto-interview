import type { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import type { ReactNode } from 'react'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import ReferralBuilder, { Checks } from '@/components/referralMessage/ReferralBuilder'
import { CopyButton } from '@/components/roleKits/KitClient'
import { BarList, Figure, Flow, RangeList, StatRow } from '@/components/viz'
import {
  chars,
  checkMessage,
  DM_TARGET,
  FOLLOW_UP_WORKING_DAYS,
  linkedinMessage,
  NOTE_FREE,
  NOTE_PREMIUM,
  SAMPLES,
  WEAK_DM,
  words,
} from '@/data/referralMessage/engine'

const PAGE_URL = 'https://www.autointerviewai.com/referral-message'
const UPDATED = '2027-01-01'
const TITLE = 'Referral Message for a Job: LinkedIn and Email Samples'
const DESC =
  'Copy a referral message for a job: LinkedIn note, email to a stranger, message to a friend or alumnus, follow-up and thank-you. Free builder included.'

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

const container = 'mx-auto w-full max-w-[1200px] px-5 md:px-8'
const kicker = 'text-caption font-semibold uppercase tracking-[0.08em]'
const chip =
  'inline-flex min-h-8 items-center rounded-full bg-surface px-3 text-caption font-semibold text-fg-2 ring-1 ring-border'
const link =
  'font-medium text-signal-strong underline decoration-signal/30 underline-offset-2 hover:decoration-signal'

const SRC = {
  ashby: {
    label: 'Ashby, Talent Trends Report: Referrals (16 May 2025; 38M+ applications, 2021–2024)',
    url: 'https://www.ashbyhq.com/talent-trends-report/reports/referrals',
  },
  burks: {
    label:
      'Burks, Cowgill, Hoffman & Housman, The Value of Hiring through Employee Referrals, QJE 130(2), 2015',
    url: 'https://econpapers.repec.org/RePEc:oup:qjecon:v:130:y:2015:i:2:p:805-839',
  },
  nyfed: {
    label:
      'Brown, Setren & Topa, Do Informal Referrals Lead to Better Matches?, FRBNY Staff Report 568',
    url: 'https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr568.html',
  },
  microsoft: {
    label: 'Microsoft Careers, Hiring FAQs',
    url: 'https://careers.microsoft.com/v2/global/en/hiringfaqs.html',
  },
  jnj: {
    label: 'Johnson & Johnson Careers, Hiring FAQs',
    url: 'https://www.careers.jnj.com/ja-jp/how-we-hire/hiring-faqs/',
  },
  att: {
    label: 'AT&T Careers, Employee referral program',
    url: 'https://careers.att.jobs/employees/erp-referral-information',
  },
  accenture: {
    label: 'Accenture Careers (Australia), FAQs',
    url: 'https://www.accenture.com/au-en/careers/local/frequently-asked-questions',
  },
  infosys: {
    label: 'Infosys, Recruitment fraud alert',
    url: 'https://www.infosys.com/careers/apply/recruitment-fraud-alert.html',
  },
  happenstance: {
    label:
      'Happenstance, How to ask for a job referral on LinkedIn (26 Aug 2026), quoting LinkedIn Help',
    url: 'https://happenstance.ai/how-to/ask-for-a-job-referral-on-linkedin',
  },
  weekday: {
    label: 'Weekday, Referral message for job (Oct 2026)',
    url: 'https://www.weekday.works/post/referral-message-for-job',
  },
  taplio: {
    label: 'Taplio, LinkedIn referral request examples (Sep 2026)',
    url: 'https://taplio.com/blog/linkedin-referral-request-examples',
  },
  hireflow: {
    label: 'HireFlow, Referral request message examples (Sep 2026)',
    url: 'https://hireflow.net/blog/referral-request-message-examples-us-short-and-polite',
  },
  workat: {
    label:
      'workat.tech, LinkedIn job referrals (Microsoft engineer, c. 2021; marked possibly outdated)',
    url: 'https://workat.tech/general/article/linkedin-job-referrals-ys58hxrjj93f',
  },
  blind: {
    label: 'Blind, How to ask for a referral: advice from an engineering manager',
    url: 'https://www.teamblind.com/post/iMeq6kEY',
  },
}

const STRONG = linkedinMessage(SAMPLES[0].inputs)
const R_WEAK = checkMessage(WEAK_DM, 'dm')
const R_STRONG = checkMessage(STRONG, 'dm')

type Msg = { label: string; subject?: string; text: string; note?: boolean }

// Full messages, written for this page. The people, the job IDs and the links are made up, and
// Contoso is a fictional company. No message here repeats a sample from the builder.
const MESSAGES: {
  id: string
  h: string
  short: string
  intro: string
  msgs: Msg[]
  why: string
}[] = [
  {
    id: 'linkedin',
    h: 'How to ask for a referral on LinkedIn',
    short: 'LinkedIn note + message',
    intro: `Two steps. Send a short note with the connection request, and keep the referral question for the message after they accept. Each note here fits ${NOTE_FREE} characters.`,
    msgs: [
      {
        label: 'Connection note, someone who does the job',
        note: true,
        text: `Hi Sneha, I saw that you moved from testing into product at Contoso. I am applying for the Associate PM role there and have one question about the team. May I message you? Vikram`,
      },
      {
        label: 'Connection note, they posted that the team is hiring',
        note: true,
        text: `Hi Laura, you posted that your team needs a support engineer. That is my job today, at a smaller company. May I message you my resume and the job ID? Owen`,
      },
      {
        label: 'Message after they accept',
        text: `Hi Sneha, thank you for accepting.

I am applying for Associate Product Manager at Contoso (job ID KS-2207). I have been a QA lead for 3 years, and last year I wrote the specs for two features we shipped while our PM was on leave.

Would you be comfortable referring me? You do not know me, so please look at my resume first. If you would rather not, no problem. One tip on what the team looks for would help just as much.

Job: https://careers.contoso.example/jobs/KS-2207
Resume: https://drive.google.com/file/d/vikram-resume

Vikram`,
      },
    ],
    why: 'The note earns a yes to a small question. The message then admits they are strangers and lets Sneha judge the resume before deciding.',
  },
  {
    id: 'email',
    h: 'Referral email sample: to an employee you do not know',
    short: 'Email to a stranger',
    intro:
      'An email has room for facts, so give three that are quick to check. Say how you found them, and make no reply an acceptable reply.',
    msgs: [
      {
        label: 'Email',
        subject: 'Referral for Support Engineer, job ID R-3318',
        text: `Hi Laura,

I found your name on the Contoso engineering blog, under the article on clearing old support tickets. I would like to ask you for a referral for the Support Engineer role (job ID R-3318).

Three facts, so that you can decide quickly:
- I handle about 45 tickets a week at a 60-person software company.
- I wrote the help pages that cut our password tickets by 30%.
- I live in Leeds and can start four weeks after an offer.

Job: https://careers.contoso.example/jobs/R-3318
Resume: https://www.dropbox.com/s/owen-clarke-resume.pdf

If the form asks how you know me, please say that I wrote to you. I would not want you to claim more than that.

I am sure you get many of these. If it is a no, no problem, and no need to reply.

Kind regards,
Owen Clarke`,
      },
    ],
    why: 'It protects the reader. They are told exactly what to say about knowing you, so a referral does not put their name at risk.',
  },
  {
    id: 'friend',
    h: 'Referral message to a friend or former colleague',
    short: 'To a friend',
    intro:
      'Write the way you normally write to them. They already like you; what they lack is the job ID and five minutes, so do the work for them.',
    msgs: [
      {
        label: 'WhatsApp or text',
        text: `Hey Ritu, how is the new flat? I have a work favour to ask, and it is fine to say no.

Contoso has a Finance Analyst opening, job ID FA-118. You sat next to me through 3 years of month ends, so you know how I work. Would you refer me?

Here is what the form should need:
Aman Verma, aman@mail.example
Now: accounts executive, 30 days’ notice
Job: https://careers.contoso.example/jobs/FA-118
Resume: https://drive.google.com/file/d/aman-verma-resume

Either way, let us meet this month.`,
      },
    ],
    why: 'It reminds Ritu of something they saw themselves, which is what they can honestly write in the form.',
  },
  {
    id: 'alumni',
    h: 'Referral message to an alumnus of your college',
    short: 'To an alumnus',
    intro:
      'The same college gets your message opened. It does not make them know your work, so ask for advice first and let the referral follow.',
    msgs: [
      {
        label: 'LinkedIn message or email',
        text: `Hi Tariq, I am Meenal, civil engineering, 2022 batch.

You went from site engineering to planning at Contoso, and I am trying to make the same move. A Planning Engineer role is open (job ID PE-540).

Could I ask you two things, here or on a call? What did you have to learn first, and what does the team test in the first round?

I have 3 years on two metro sites. Resume: https://drive.google.com/file/d/meenal-resume

If you then think I fit, I would be grateful for a referral. If not, no problem, and please tell me what is missing.

Meenal`,
      },
    ],
    why: 'The two questions are ones only this person can answer. That is more flattering, and more useful, than “we went to the same college”.',
  },
  {
    id: 'fresher',
    h: 'Referral message for a fresher',
    short: 'For a fresher',
    intro:
      'With no job to point to, link to something they can open and try. Ask whether their company takes referrals for entry-level roles before you assume it.',
    msgs: [
      {
        label: 'LinkedIn message',
        text: `Hi Anita, I am a final-year computer science student, graduating in May 2027. I am applying for the Graduate Trainee role at Contoso (job ID GT-27).

I have no job experience yet, so here is something you can open instead: a bus timing app that 400 students on my campus use.

App and code: https://github.com/joel-example/campus-bus
Job: https://careers.contoso.example/jobs/GT-27
Resume: https://drive.google.com/file/d/joel-resume

Would you be open to referring me? If Contoso only takes referrals for experienced people, no worries, I will apply on the site.

Thank you,
Joel`,
      },
    ],
    why: 'One working project with real users answers “what can you do?” faster than a list of courses.',
  },
  {
    id: 'form-details',
    h: 'What to send when they say “sure, send me your details”',
    short: 'They said yes',
    intro:
      'Reply the same day with everything in one message. Write the last lines about yourself in the third person, so they can paste them.',
    msgs: [
      {
        label: 'Reply',
        text: `Thank you, Laura. Everything is below so you can copy it.

Name: Owen Clarke
Email: owen@mail.example
Role: Support Engineer, job ID R-3318
Current job: support analyst at a 60-person software company
How we know each other: Owen wrote to me after reading our blog
Why Owen: handles about 45 tickets a week and wrote the help pages that cut password tickets by 30%
Resume: https://www.dropbox.com/s/owen-clarke-resume.pdf

Is there anything else the form asks for?`,
      },
    ],
    why: 'Nobody has to open the resume to fill in a box, so the referral can be sent straight away.',
  },
  {
    id: 'follow-up',
    h: 'Referral follow-up message when they have not replied',
    short: 'Follow-up',
    intro: `Send one, about ${FOLLOW_UP_WORKING_DAYS} working days later. Add something new, such as a closing date, instead of “just checking”.`,
    msgs: [
      {
        label: 'Follow-up',
        text: `Hi Sneha, I wrote last week about the Associate Product Manager role (KS-2207). The posting closes on Friday, so I will apply on the site on Thursday evening.

If you would like to refer me before then, my resume is here: https://drive.google.com/file/d/vikram-resume

If not, no problem at all, and thank you for reading.

Vikram`,
      },
    ],
    why: 'It tells Sneha what happens if they do nothing, so silence is easy and a yes has a date.',
  },
  {
    id: 'thank-you',
    h: 'Thank-you message after a referral',
    short: 'Thank-you',
    intro:
      'Write twice: once when the referral goes through, and once when you know the result. The second message is the one people forget.',
    msgs: [
      {
        label: 'When the referral goes through',
        text: `Hi Laura, the email from Contoso arrived this morning, so your referral worked. Thank you. I have finished the application, and I will tell you when I hear about the first round.

Owen`,
      },
      {
        label: 'If you got the job',
        text: `Ritu, I got it! I start on 5 April. Thank you for putting your name next to mine. Lunch on my first day?

Aman`,
      },
      {
        label: 'If you did not',
        text: `Hi Laura, a short update. I got to the last round and they chose someone else. They said I need more Linux, which is fair, and I have started on it. Thank you again for the referral. If I can ever help you in return, please ask.

Owen`,
      },
    ],
    why: 'Telling them about a rejection is uncomfortable, and it is also what makes them willing to refer you again.',
  },
]

const FAQ = [
  {
    q: 'Is it rude to ask a stranger for a referral?',
    a: 'Not if the message is specific and easy to refuse. Some people are glad to refer a stranger with a good resume and some never do. If you are unsure which you have found, ask for a 10-minute chat or one piece of advice first.',
  },
  {
    q: 'Should I apply first or ask for the referral first?',
    a: 'It depends on the company. At AT&T and Johnson & Johnson the employee submits you first, and you then get an email link to apply, so ask first. An engineering manager on Blind says to apply anyway and not wait for a reply. Microsoft says a referral “does not replace the application process”, so there you apply either way. If you have already applied, say so in the message.',
  },
  {
    q: 'How do I find someone to ask?',
    a: 'Start with people who have seen your work, then people from your college. On LinkedIn, search People, filter by current company, then by school. Choose someone who does the job you want or sits in that team, because they can judge your resume.',
  },
  {
    q: 'What is the “Ask for a referral” button on LinkedIn?',
    a: 'Taplio describes it: in LinkedIn Jobs on a computer, filter by “In your network”, and some listings show the button next to a connection who works there. It opens a message that is already filled in. Replace that text with your own role, proof and resume link before you send it.',
  },
  {
    q: 'Can I ask two people at the same company?',
    a: 'Ask one, wait about a week, then ask the next. If both say yes, tell each of them about the other, so that they do not both submit you without knowing.',
  },
  {
    q: 'Can I ask a recruiter for a referral?',
    a: 'Ask a recruiter to look at your application instead. Filling the role is already their job, so send the job ID, your resume and two lines on why you fit. Keep the word referral for people who work in the team or know you.',
  },
  {
    q: 'What do I say if they say no?',
    a: 'One line: “No problem, thank you for telling me. I will apply on the site.” Do not ask for the reason and do not send your resume again. Some people only refer those they have worked with.',
  },
  {
    q: 'Does a referral guarantee an interview?',
    a: 'No. In the Ashby figures on this page, 40% of referred applicants reached an interview, so more than half did not. Treat it as a better chance of being read, and prepare as you would for any other application.',
  },
  {
    q: 'Should I pay for a referral?',
    a: 'No. Infosys, for example, says it “does not charge/accept any amount or security deposit from job seekers”. If someone offers to refer you for money, treat it as a scam.',
  },
]

function Section({
  id,
  meta,
  title,
  intro,
  lead,
  children,
}: {
  id: string
  meta: string
  title: string
  intro?: ReactNode
  /** The tool section: sits right under the hero, so its heading stays small. */
  lead?: boolean
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-t`}
      className={`scroll-mt-28 ${lead ? 'pb-10 pt-6 md:pb-14' : 'py-10 md:py-14'}`}
    >
      <header className="max-w-2xl">
        <p className={`${kicker} text-signal`}>{meta}</p>
        <h2
          id={`${id}-t`}
          className={`mt-2 font-bold tracking-[-0.02em] text-fg ${lead ? 'text-h3' : 'text-h2'}`}
        >
          {title}
        </h2>
        {intro && (
          <p className={`mt-2 text-fg-2 ${lead ? 'text-small' : 'text-body-lg'}`}>{intro}</p>
        )}
      </header>
      <div className={`${lead ? 'mt-5' : 'mt-6'} space-y-6`}>{children}</div>
    </section>
  )
}

function P({ children }: { children: ReactNode }) {
  return <p className="max-w-prose text-body text-fg-2 md:text-prose">{children}</p>
}

const SECTIONS = [
  { id: 'builder', label: 'Builder' },
  { id: 'messages', label: 'Messages to copy' },
  { id: 'example', label: 'Weak vs strong' },
  { id: 'timing', label: 'Length + timing' },
  { id: 'how', label: 'After you ask' },
  { id: 'why', label: 'Do referrals work' },
  { id: 'faq', label: 'FAQ' },
]

const EMPLOYERS: { org: string; quote: string; src: { label: string; url: string } }[] = [
  {
    org: 'Microsoft',
    quote: 'A referral does not replace the application process',
    src: SRC.microsoft,
  },
  {
    org: 'Johnson & Johnson',
    quote: 'That e-mail will invite you to apply for the job you were referred to.',
    src: SRC.jnj,
  },
  {
    org: 'AT&T (for employees)',
    quote: 'Select a job and find the Requisition ID at the end of the posting',
    src: SRC.att,
  },
  {
    org: 'Accenture',
    quote:
      'Reach out to current or former Accenture employees in your network to request a referral',
    src: SRC.accenture,
  },
]

export default function ReferralMessagePage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Referral Message Builder',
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
        { '@type': 'ListItem', position: 2, name: 'Referral message builder', item: PAGE_URL },
      ],
    },
  ]

  return (
    <DomainLayout currentPath="/referral-message">
      <div className="bg-bg text-fg">
        {schema.map((s, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))}

        {/* ---------- Hero: short, the tool comes right after ---------- */}
        <div className={`${container} pt-8 md:pt-12`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-caption text-fg-3">
            <Link href="/" className="hover:text-fg">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg-2">Referral message builder</span>
          </nav>
          <header className="mt-6 max-w-3xl">
            <p className={`${kicker} text-signal`}>Free tool · Updated 1 Jan 2027</p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              Referral message for a job: samples and builder
            </h1>
            <p className="mt-3 max-w-2xl text-body-lg text-fg-2">
              Put in the job and why you fit, and get the messages written. Or copy a full sample
              below.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {[`${MESSAGES.length} situations`, 'LinkedIn, email, WhatsApp', 'Free builder'].map(
                (c) => (
                  <li key={c} className={chip}>
                    {c}
                  </li>
                )
              )}
            </ul>
          </header>
        </div>

        <div className={container}>
          <Section
            lead
            id="builder"
            meta="The builder · about 3 minutes per person"
            title="Write your own referral message"
            intro="A made-up sample is loaded. Type over it and the messages change as you go."
          >
            <ReferralBuilder />
            <div className="lc-rules-wrap mt-8">
              <h2 className="text-h3 font-bold tracking-[-0.01em] text-fg">
                How do you ask for a job referral?
              </h2>
              <p className="mt-3 max-w-prose text-body text-fg-2">
                Pick one open role, then write to one person who works there. Say how you found
                them, name the role and its job ID, give one result that shows you can do it, and
                link your resume. Ask plainly if they would refer you, and make it easy to say no.
                Keep it under {DM_TARGET} words on LinkedIn.
              </p>
            </div>
          </Section>

          {/* ---------- After the tool: find your message + what to have ready ---------- */}
          <div className="grid gap-5 pb-4 lg:grid-cols-12">
            <aside
              aria-label="Have these ready before you write"
              className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-8 lg:col-span-7"
            >
              <div className={`${kicker} text-fg-3`}>Have these ready before you write</div>
              <ul className="mt-4 space-y-3 text-body text-fg-2">
                <li>
                  <strong className="font-semibold text-fg">The job ID and the link.</strong> A
                  Microsoft engineer on{' '}
                  <a href={SRC.workat.url} target="_blank" rel="noopener" className={link}>
                    workat.tech
                  </a>{' '}
                  asks for both, because the posting has to be found in the company&apos;s system.
                </li>
                <li>
                  <strong className="font-semibold text-fg">
                    Your resume as a view-only link.
                  </strong>{' '}
                  An engineering manager on{' '}
                  <a href={SRC.blind.url} target="_blank" rel="noopener" className={link}>
                    Blind
                  </a>{' '}
                  wants it in the first message, not after a reply.
                </li>
                <li>
                  <strong className="font-semibold text-fg">One result with a number.</strong> It
                  gives them something true to write about you.
                </li>
              </ul>
            </aside>
            <nav
              aria-label="On this page"
              className="min-w-0 rounded-3xl bg-sun-soft p-5 sm:p-8 lg:col-span-5"
            >
              <p className={`${kicker} text-sun-ink`}>On this page</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SECTIONS.map((x) => (
                  <li key={x.id}>
                    <a
                      href={`#${x.id}`}
                      className="inline-flex min-h-11 items-center rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-border-strong transition-colors duration-fast hover:bg-muted"
                    >
                      {x.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Section
            id="messages"
            meta="Full text · made-up people and a made-up company"
            title="Referral message samples to copy"
            intro="Find the person you are writing to. Change the facts, and change how it sounds too, because a message that reads like a template gets treated like one."
          >
            <nav aria-label="Jump to a message">
              <ul className="flex flex-wrap gap-2">
                {MESSAGES.map((x) => (
                  <li key={x.id}>
                    <a
                      href={`#${x.id}`}
                      className="inline-flex min-h-11 items-center rounded-full bg-surface px-4 text-small font-semibold text-fg ring-1 ring-border transition-colors duration-fast hover:bg-sun-soft"
                    >
                      {x.short}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            {MESSAGES.map((x) => (
              <article key={x.id} id={x.id} className="scroll-mt-28 border-t border-border pt-6">
                <h3 className="text-h3 font-bold tracking-[-0.01em] text-fg">{x.h}</h3>
                <p className="mt-2 max-w-prose text-body text-fg-2">{x.intro}</p>
                <div
                  className={`mt-4 grid items-start gap-4 ${x.msgs.length > 1 ? 'lg:grid-cols-3' : 'max-w-3xl'}`}
                >
                  {x.msgs.map((m) => (
                    <div
                      key={m.label}
                      className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="text-small font-semibold text-fg-2">{m.label}</h4>
                          <p className="text-caption text-fg-3">
                            {m.note ? `${chars(m.text)} characters` : `${words(m.text)} words`}
                          </p>
                        </div>
                        <CopyButton text={m.text} />
                      </div>
                      {m.subject && (
                        <p className="mt-2 border-b border-border pb-3 text-small text-fg-2">
                          Subject: <strong className="font-semibold text-fg">{m.subject}</strong>
                        </p>
                      )}
                      <div className="mt-3 whitespace-pre-wrap break-words text-body text-fg">
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 max-w-3xl rounded-2xl bg-leaf-soft px-4 py-3 text-small text-fg-2">
                  <strong className="font-semibold text-fg">Why it works:</strong> {x.why}
                </p>
              </article>
            ))}
          </Section>

          <Section
            id="example"
            meta="Weak vs strong · scored by the builder’s 8 checks"
            title={`Why this common message fails: ${R_WEAK.passed} of 8 checks against ${R_STRONG.passed}`}
            intro="The first one leaves all the work to the reader: which job, which resume, and why you. The second, from the builder, answers all three."
          >
            <div className="grid gap-6 lg:grid-cols-2">
              {[
                { name: 'Weak', text: WEAK_DM },
                { name: 'Strong', text: STRONG },
              ].map((m) => (
                <div key={m.name} className="min-w-0 space-y-4">
                  <div className="rounded-3xl bg-surface p-4 ring-1 ring-border md:p-5">
                    <div className={`${kicker} text-fg-3`}>
                      {m.name} · {words(m.text)} words · fictional
                    </div>
                    <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-small text-fg">
                      {m.text}
                    </pre>
                  </div>
                  {m.name === 'Weak' && <Checks text={m.text} channel="dm" />}
                </div>
              ))}
            </div>
          </Section>

          <Section
            id="timing"
            meta="Length and follow-up · 4 guides read 18 Nov 2026"
            title="How long to make it, and when to follow up"
            intro="Guides agree on short messages and a polite follow-up. They do not agree on the wait, so the builder uses five working days."
          >
            <Figure
              label="Advised wait before the first follow-up, in days"
              title="Advice runs from 4 days to 10 working days"
              source={[SRC.weekday, SRC.taplio, SRC.hireflow, SRC.workat]}
              updated="Nov 2026"
              table={{
                head: ['Guide', 'What it says'],
                rows: [
                  ['Weekday', '“After 4–5 days, once.”'],
                  ['Taplio', '“5 to 7 business days” (3–4 if the posting closes that week)'],
                  ['HireFlow', '“Wait ten business days”'],
                  ['workat.tech', '“at max 2-3 followups spread across 10-15 days”'],
                ],
              }}
            >
              <RangeList
                domain={[0, 12]}
                ticks={6}
                format={{ suffix: ' d' }}
                rule={{ value: FOLLOW_UP_WORKING_DAYS, label: 'This builder' }}
                rows={[
                  { label: 'Weekday', sub: 'calendar days', min: 4, max: 5, display: '4–5' },
                  { label: 'Taplio', sub: 'business days', min: 5, max: 7, display: '5–7' },
                  { label: 'HireFlow', sub: 'business days', min: 10, max: 10, display: '10' },
                ]}
              />
            </Figure>
            <StatRow
              stats={[
                {
                  label: 'First message, Weekday',
                  value: '50–80 words',
                  sub: '“50–80 words is enough”',
                  href: SRC.weekday.url,
                },
                {
                  label: 'Referral request, Taplio',
                  value: '< 100 words',
                  sub: '“3 to 5 sentences”',
                  href: SRC.taplio.url,
                },
                {
                  label: 'LinkedIn message, HireFlow',
                  value: '< 120 words',
                  sub: '“four to six sentences”',
                  href: SRC.hireflow.url,
                },
              ]}
            />
            <P>
              The connection note has a hard limit. LinkedIn Help, as{' '}
              <a href={SRC.happenstance.url} target="_blank" rel="noopener" className={link}>
                quoted by Happenstance
              </a>{' '}
              in August 2026, gives free accounts up to five personalised invitations at {NOTE_FREE}{' '}
              characters; Happenstance puts Premium at {NOTE_PREMIUM}. We could not open
              LinkedIn&apos;s own help page, so trust the counter you see when you add a note.
            </P>
          </Section>

          <Section
            id="how"
            meta={`How a referral works · ${EMPLOYERS.length} employer pages, opened 18 Nov 2026`}
            title="What happens after someone refers you"
            intro="Watch your inbox, including spam, after someone says yes. At some companies the link to apply comes by email."
          >
            <Flow
              label="What happens after you ask"
              steps={[
                { title: 'You ask', body: 'Role, job ID, link, resume link, one line of fit.' },
                {
                  title: 'They submit you',
                  body: 'In an internal portal, using the job’s requisition ID (AT&T).',
                },
                {
                  title: 'You get an email',
                  body: 'It invites you to apply for that job (Johnson & Johnson, AT&T).',
                },
                {
                  title: 'You apply',
                  body: 'A referral does not replace the application (Microsoft).',
                },
                {
                  title: 'A recruiter reviews',
                  body: 'J&J says you cannot check referral status; Microsoft shows it. Ask your referrer.',
                },
              ]}
            />
            <div
              className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
              role="region"
              aria-label="What employers say about referrals"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[560px] text-left text-small">
                <thead className="bg-muted text-fg-2">
                  <tr>
                    <th scope="col" className="sticky left-0 bg-muted px-4 py-3 font-medium">
                      Employer
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      What its careers page says
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {EMPLOYERS.map((e) => (
                    <tr key={e.org}>
                      <th
                        scope="row"
                        className="sticky left-0 bg-surface px-4 py-3 align-top font-medium text-fg"
                      >
                        <a href={e.src.url} target="_blank" rel="noopener" className={link}>
                          {e.org}
                        </a>
                      </th>
                      <td className="px-4 py-3 align-top text-fg-2">&ldquo;{e.quote}&rdquo;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section
            id="why"
            meta="Why ask · Ashby data, 38M+ applications, Jan 2021–Dec 2024"
            title="Referred applicants reached interview about 13 times as often as inbound"
            intro="Referrals were only about 1% of applications in Ashby's customer data, but they reached the interview stage far more often than people who applied cold."
          >
            <Figure
              label="Share of applicants who reached an interview, by source"
              title="40% of referred applicants got an interview; 3% of inbound did"
              source={[SRC.ashby]}
              updated="May 2025"
              table={{
                head: ['Source', 'Application to interview'],
                rows: [
                  ['Agency', '42%'],
                  ['Internal', '42%'],
                  ['Referral', '40%'],
                  ['Sourced by a recruiter', '25%'],
                  ['Inbound (applied cold)', '3%'],
                ],
              }}
            >
              <BarList
                emphasis
                format={{ suffix: '%' }}
                max={50}
                rows={[
                  { label: 'Agency', value: 42 },
                  { label: 'Internal', value: 42 },
                  { label: 'Referral', value: 40, highlight: true },
                  { label: 'Sourced by a recruiter', value: 25 },
                  { label: 'Inbound (applied cold)', value: 3 },
                ]}
              />
            </Figure>
            <StatRow
              stats={[
                {
                  label: 'Interviewed referrals who got to offer',
                  value: '16%',
                  sub: 'Ashby, 2021–2024; inbound: 6%',
                  href: SRC.ashby.url,
                },
                {
                  label: 'Applications that came from referrals',
                  value: '~1%',
                  sub: '2% in Q1 2021, under 1% by Q1 2024 (Ashby)',
                  href: SRC.ashby.url,
                },
                {
                  label: 'Referred vs not, in 9 large firms',
                  value: 'More likely hired',
                  sub: 'and more likely to accept (Burks et al., QJE 2015)',
                  href: SRC.burks.url,
                },
              ]}
            />
            <P>
              Ashby&apos;s numbers come from companies that use its hiring software, mostly tech
              firms, so treat them as a direction, not a promise. Academic work points the same way:
              a study of nine large firms found referred applicants more likely to be hired and more
              likely to accept offers (
              <a href={SRC.burks.url} target="_blank" rel="noopener" className={link}>
                Burks and colleagues, 2015
              </a>
              ), and a New York Fed paper found referred workers start with a wage edge that fades
              and stay longer (
              <a href={SRC.nyfed.url} target="_blank" rel="noopener" className={link}>
                Brown, Setren and Topa
              </a>
              ).
            </P>
          </Section>

          <Section
            id="faq"
            meta={`FAQ · ${FAQ.length} questions people ask`}
            title="Referral questions people ask"
          >
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-3xl bg-surface ring-1 ring-border"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-fg">
                    <h3 className="text-body font-medium">{f.q}</h3>
                    <span
                      aria-hidden="true"
                      className="text-fg-3 transition-transform duration-base group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <p className="max-w-prose px-5 pb-5 text-body text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                [
                  '/resume-keyword-checker',
                  'Before you send',
                  'Check your resume against the job post',
                ],
                [
                  '/interview-prep-plan',
                  'After the referral',
                  'Plan your interview prep, day by day',
                ],
                [
                  '/linkedin-headline-checker',
                  'They will look you up',
                  'Check your LinkedIn headline',
                ],
              ].map(([href, k, t]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-3xl bg-surface px-5 py-4 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className={`block ${kicker} text-fg-3`}>Up next · {k}</span>
                  <span className="mt-1 block text-h4 font-bold text-fg">{t}</span>
                </Link>
              ))}
            </div>
            <p className="max-w-prose text-caption text-fg-3">
              Sources (opened 18 Nov 2026):{' '}
              {Object.values(SRC).map((s, i) => (
                <span key={s.url}>
                  {i > 0 && '; '}
                  <a href={s.url} target="_blank" rel="noopener" className={link}>
                    {s.label}
                  </a>
                </span>
              ))}
              . People, companies, job IDs and links in the samples are made up. Not affiliated with
              LinkedIn or any employer named here.
            </p>
          </Section>
        </div>

        <MockInterviewCTA
          title="The referral gets you the interview. Now win it."
          body="A voice interviewer asks the questions a recruiter asks after a referral, follows up on your answers, and tells you what was strong and what was thin."
          questions={[
            'Walk me through your resume.',
            'Why do you want to join this company?',
            'Tell me about a time you worked under a tight deadline.',
            'What would you do in your first 90 days in this role?',
          ]}
        />
      </div>
    </DomainLayout>
  )
}
