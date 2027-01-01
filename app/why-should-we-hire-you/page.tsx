import type { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import type { ReactNode } from 'react'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import WswhyBuilder from '@/components/wswhyBuilder/WswhyBuilder'
import WswhySplit, { NeedMap } from '@/components/wswhyBuilder/WswhySplit'
import { Figure, Insight, RangeList } from '@/components/viz'
import { analyse, DEFAULT_WPM, fmtSec, KEYS, PARTS, words } from '@/data/wswhy/engine'
import { STRONG, VARIANTS, WEAK } from '@/data/wswhy/samples'

const PAGE_URL = 'https://www.autointerviewai.com/why-should-we-hire-you'
const UPDATED = '2027-01-01'
const TITLE = 'Why Should We Hire You? 10 Sample Answers + Free Builder'
const DESC =
  '10 full sample answers to “Why should we hire you?” for freshers, career changers, sales, analysts and engineers, plus a free answer builder.'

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

// Every quote below was opened and re-checked word for word on 26 Nov 2026.
const SRC = {
  naukri: {
    label: 'Naukri, Why should I hire you (7 Jan 2026)',
    url: 'https://www.naukri.com/blog/why-should-i-hire-you/',
  },
  roberthalf: {
    label: 'Robert Half (27 Sep 2024)',
    url: 'https://www.roberthalf.com/us/en/insights/landing-job/how-to-answer-why-should-we-hire-you',
  },
  walters: {
    label: 'Robert Walters (20 Jun 2025)',
    url: 'https://www.robertwalters.co.uk/insights/career-advice/blog/interview-question-why-we-should-hire-you.html',
  },
  bright: {
    label: 'Bright Network, graduate career advice',
    url: 'https://www.brightnetwork.co.uk/graduate-career-advice/telephone-video-interviews/how-to-answer-why-should-we-hire-you/',
  },
  alabama: {
    label: 'University of Alabama Career Center',
    url: 'https://career.sa.ua.edu/develop/interview-skills/interview-questions/strength-and-weakness-questions/',
  },
  ncs: {
    label: 'National Careers Service (UK government), Top 10 interview questions',
    url: 'https://nationalcareers.service.gov.uk/careers-advice/top-10-interview-questions',
  },
  muse: {
    label: 'The Muse (updated 30 Apr 2024)',
    url: 'https://www.themuse.com/advice/3-better-ways-to-answer-why-should-we-hire-you',
  },
  indeed: {
    label: 'Indeed for employers (21 Feb 2025)',
    url: 'https://www.indeed.com/hire/c/info/why-should-we-hire-you-interview-question',
  },
}

// Full sample answers, written for this page. Every person, employer and number is made up. They are
// built in different ways on purpose, so the page shows ten routes to an answer, not one template.
const ANSWERS: {
  id: string
  who: string
  job: string
  shape: string
  say: string[]
  why: string
}[] = [
  {
    id: 'fresher',
    who: 'Fresher',
    job: 'B.Sc graduate, trainee on an IT service desk',
    shape: 'One story, told straight',
    say: [
      'I can give you one example instead of a list. In my third year our department lost its lab assistant, and 120 juniors had nobody to report computer faults to. I put up a shared form, asked two classmates to join me, and we closed 86 faults in one semester. Most took ten minutes. One took nine days because a part had to be ordered, so I told that class every second day where it stood.',
      'Your trainees start on the service desk. That is the job I was doing, without the title. Give me the ticket queue in week one and I will be useful while I am still in training.',
    ],
    why: 'It proves ownership with something from college, and it ends on the task a trainee is really given first.',
  },
  {
    id: 'career-change',
    who: 'Career changer',
    job: 'Hotel front office manager to project coordinator',
    shape: 'Name the doubt first',
    say: [
      'You may be wondering why you would hire a hotel manager to coordinate projects, so let me start there. For five years I ran the front office of a 140-room hotel, and every wedding was a project: a fixed date, a budget, about a dozen suppliers and a client who changed their mind. I ran 26 of them last year and none started late. I used one tracker, with one owner and one date for each task.',
      'I have not worked with developers before. I have sat in on a friend’s planning meetings for two months so the words are not new to me. I would need your help to learn the product. I would not need help chasing an owner for a date.',
    ],
    why: 'It says the doubt out loud before the interviewer does, then answers it with work that has the same shape.',
  },
  {
    id: 'data-analyst',
    who: 'Data analyst',
    job: 'Three years at a food delivery app',
    shape: 'One number, from question to decision',
    say: [
      'Because your post asks for someone who can explain a number, not only pull it. Last year our repeat orders fell 4% in a month, and everyone blamed pricing. I split the fall by city in SQL. Most of it came from two cities, and both had just moved to a new delivery partner. I took one chart to the operations head, not twelve. The partner was given a limit on late deliveries, and repeat orders were back to normal in seven weeks.',
      'You can test me on this. Give me any table you like, today if there is time. In the job, I would start with the number your managers argue about most.',
    ],
    why: 'It follows a single question from the data to what the company did about it, and it invites a test.',
  },
  {
    id: 'product-manager',
    who: 'Product manager',
    job: 'Four years in seller tools, moving to invoicing software',
    shape: 'Pick up what they told you',
    say: [
      'You said earlier that small shops sign up and then never send a first invoice. That is the problem I would like you to hire me for. At my last company 58% of new sellers stopped before their first listing. I sat with nine of them, and seven were stuck on the same tax field. We let them skip it until their first payout, and ten weeks later the share who stopped was down to 41%.',
      'Your answer may not be a tax field. But I would watch ten shops try to send an invoice before I wrote one requirement, and you would have those recordings in my second week.',
    ],
    why: 'It uses the interviewer’s own problem, so it cannot be recited to another company.',
  },
  {
    id: 'sales',
    who: 'Sales',
    job: 'Account executive, software for mid-size companies',
    shape: 'Numbers first, then the habit behind one of them',
    say: [
      'Three numbers. I closed 118% of target last year, on a target of ₹2.4 crore. My deals took 41 days from first call to signature, and the team average was 63. I lost one customer out of 22.',
      'The second number is the one that matters here, because you told me deals get stuck in procurement. I ask who signs, and what they need to see, on the first call. I send the security form before anyone asks for it. So give me the ten deals that have sat longest in your pipeline. By the end of my first month you will know if I was worth hiring.',
    ],
    why: 'Sales interviewers want figures. This gives three, picks the one that fits their problem and explains how it happens.',
  },
  {
    id: 'customer-success',
    who: 'Customer success',
    job: 'Manager of 35 accounts, moving to school software',
    shape: 'Start from the customer',
    say: [
      'Let me answer with a customer. A clinic group with 14 branches wrote to us in March to cancel. Their reception staff had gone back to paper. I asked for two weeks, not a discount. I sat in the busiest branch, cut the booking form from eleven fields to five, and trained one person per branch to train the rest. They renewed in April and added three branches in August.',
      'I look after 35 accounts, and 33 of them renewed last year. Your schools buy and then go quiet. I would ring the quiet ones in my first two weeks, long before their renewal dates.',
    ],
    why: 'It shows the work at the worst moment, a cancellation, and only then gives the overall renewal number.',
  },
  {
    id: 'software-engineer',
    who: 'Software engineer',
    job: 'Backend engineer, three years in Go',
    shape: 'Answer the job post line by line',
    say: [
      'Your post asks for two things: Go, and somebody calm on call. On Go, I have written it every working day for three years. Last spring I rebuilt how our notification service reads its queue, and messages that used to wait 40 seconds at peak now leave in under two.',
      'On call, I was on the rota for that same service. After my second bad night I wrote the runbook, and night alerts went from about nine a month to two. One thing is not in your post: I like reading old code. You mentioned a payments module that nobody wants to open. I would happily start there.',
    ],
    why: 'Each requirement gets its own proof, in the order the post lists them, so the interviewer can tick them off.',
  },
  {
    id: 'career-break',
    who: 'Returning after a break',
    job: 'Payroll executive, three years away for caregiving',
    shape: 'Past, one line on the break, then recent work',
    say: [
      'Before my break I ran payroll for 600 people for six years and never missed a pay date. I then spent three years looking after my father. That ended in June, and I am ready to work full time.',
      'I knew you would want something recent. So since August I have run the monthly payroll for a friend’s 18-person company, and I have finished the course for the software you use. My last live payroll was this month, not three years ago. I could sit beside whoever runs yours for one cycle and take over one location in the next.',
    ],
    why: 'The break gets two plain sentences and no apology. The rest removes the real worry, which is rusty skills.',
  },
  {
    id: 'internal-move',
    who: 'Internal move',
    job: 'Support lead applying for operations analyst in the same company',
    shape: 'Evidence they can check today',
    say: [
      'You can check all of this with people in the next room. I have been on our support team for two and a half years. I wrote the refund checklist the whole floor uses, and when the finance export broke in May, I found the 212 orders it had dropped. I already know our systems, and I know where the data is wrong.',
      'The gap is reporting. I have built four reports, not forty. My manager knows I have applied and has agreed a four-week handover. I would fix the returns report first, because I am the one who takes the calls when it is wrong.',
    ],
    why: 'It uses the one advantage an outsider cannot have, admits the gap, and deals with the handover before anyone asks.',
  },
  {
    id: 'new-industry',
    who: 'No experience in the industry',
    job: 'Marketer from a gym chain, applying to an insurance company',
    shape: 'What carries over, what does not',
    say: [
      'I have never worked in insurance, so let me split my answer. What carries over: for four years I marketed gyms, which people also mean to buy and keep putting off. I brought the cost of a paid sign-up down from ₹1,150 to ₹720 by asking for something small first, a free fitness check.',
      'What does not carry over is what an insurance advert may promise. I have read the public rules and your last 20 adverts, and I have a page of questions. For the first month I would ask your compliance team to check everything I write. Then I would test one small first step on your term plan page.',
    ],
    why: 'Splitting the answer makes the honest part short and the useful part specific. It also shows homework.',
  },
]

const STEPS: { t: string; b: string; quote: string; src: { label: string; url: string } }[] = [
  {
    t: 'Choose one need from the job post',
    b: 'Read the first three duties and look for anything said twice. Pick the one you can prove best. Leave the others for later questions.',
    quote: '“Connect your abilities directly to the job requirements.”',
    src: SRC.roberthalf,
  },
  {
    t: 'Find a time you did that work',
    b: 'It does not need the same job title. Ask yourself who had the problem, what you did, and what was different afterwards.',
    quote: '“Plan your answers around 2 or 3 examples that are relevant to the job.”',
    src: SRC.ncs,
  },
  {
    t: 'Add a number you can explain',
    b: 'People, days, rupees, errors, customers kept. Be ready to say how you counted it, because that is the natural next question.',
    quote: '“Listen for concrete examples and achievements.” (advice to employers)',
    src: SRC.indeed,
  },
  {
    t: 'Finish on the first job you would take on',
    b: 'Name a task in this team, not a promise to work hard. If you learned about a problem during the interview, use that one.',
    quote: '“End with a clear and positive statement about the value you bring.”',
    src: SRC.walters,
  },
]

const MISTAKES: {
  mistake: string
  quote: string
  src: { label: string; url: string }
  check: string
}[] = [
  {
    mistake: 'Adjectives instead of proof',
    quote: 'Avoid general phrases like “I’m a hard worker” or “I’m good with people.”',
    src: SRC.walters,
    check: 'Shows it instead of claiming it',
  },
  {
    mistake: 'A list of skills',
    quote:
      '“A simple list of your skills is boring, and it doesn’t mean you actually have those skills.”',
    src: SRC.bright,
    check: 'Your proof has a number',
  },
  {
    mistake: 'Putting down the other candidates',
    quote: '“Don’t try to put down your competition to make yourself look better.”',
    src: SRC.bright,
    check: 'No putting down others',
  },
  {
    mistake: 'Why the job suits you',
    quote: '“Talk about what you can bring to the role, not why the role is right for you.”',
    src: SRC.bright,
    check: 'About them, not what you want',
  },
  {
    mistake: 'Sounding desperate',
    quote: '“Expressing desperation isn’t a winning strategy.”',
    src: SRC.roberthalf,
    check: 'About them, not what you want',
  },
  {
    mistake: 'Promising too much',
    quote: '“Exaggerations can backfire if you’re hired and can’t deliver.”',
    src: SRC.roberthalf,
    check: 'No over-claiming',
  },
  {
    mistake: 'Arrogance',
    quote: '“Confidence is good, but arrogance is off-putting.”',
    src: SRC.walters,
    check: 'No over-claiming',
  },
  {
    mistake: 'The same answer as everyone',
    quote: '“Responses to this question can often sound the same.”',
    src: SRC.alabama,
    check: 'Tied to what the job post asks for',
  },
]

const A_STRONG = analyse(STRONG.answer, STRONG.length, DEFAULT_WPM)
const A_WEAK = analyse(WEAK.answer, WEAK.length, DEFAULT_WPM)
const wordsAt = (sec: number) => Math.round((sec / 60) * DEFAULT_WPM)
const secondsFor = (t: string) => Math.round((words(t) / DEFAULT_WPM) * 60)

const FAQ = [
  {
    q: 'What is a good one-line answer to “Why should we hire you?”',
    a: 'One need and one proof in the same sentence: “You need the monthly accounts closed on time, and I have closed them on time for 11 months in a row at a company your size.” On an application form, write two or three sentences in the same order. The form gives you no chance to add the example later.',
  },
  {
    q: 'What do I say if I have no work experience at all?',
    a: 'Use something you were responsible for: a project, a club budget, tuition students, a family shop. Say what would have gone wrong without you and what changed, with one number you can defend. The fresher answer on this page uses computer faults in a college lab, not an internship.',
  },
  {
    q: 'How is this different from “Why do you want to work here?”',
    a: 'This question is about what the company gets. The other one is about what draws you to it. If your answer talks about learning, growth or the brand, you are answering the wrong one. Save those lines.',
  },
  {
    q: 'What if I do not meet one of the requirements?',
    a: 'Build the answer on a requirement you do meet. If the gap is obvious, name it once, say what you have already done about it, and move on, as the career changer and new industry answers above do. Do not claim a skill you cannot show.',
  },
  {
    q: 'What if my best number is confidential?',
    a: 'Give a share or a before and after instead of the amount: “cut by about a third” says enough. Tell them you are rounding and why. Never invent a figure, because you may be asked how you measured it.',
  },
  {
    q: 'They asked it at the very end. Do I repeat myself?',
    a: 'No. Use what you heard in the last hour. Pick the problem the interviewer spent the most time on and answer that, even if you had prepared something else. The product manager answer on this page starts this way.',
  },
  {
    q: 'Should the answer change between HR and the hiring manager?',
    a: 'Keep the same proof and change the detail. With HR, say what you did and what changed in everyday words. With the hiring manager, name the tool, the size of the work and the choice you made, because they can judge it.',
  },
  {
    q: 'What if they ask “Why should we not hire you?”',
    a: 'Name one real gap that is not the core of the job, and what you do about it: “I have not used your CRM. I have switched CRMs twice, and both times I was working normally by the second week.” Skip jokes and hidden boasts such as “I work too hard”.',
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
  { id: 'samples', label: '10 sample answers' },
  { id: 'steps', label: 'How to build yours' },
  { id: 'example', label: 'Weak vs strong' },
  { id: 'mistakes', label: 'What not to say' },
  { id: 'length', label: 'How long' },
  { id: 'variants', label: 'Other wordings' },
  { id: 'faq', label: 'FAQ' },
]

export default function WhyShouldWeHireYouPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Why Should We Hire You Answer Builder',
      url: PAGE_URL,
      description: DESC,
      applicationCategory: 'EducationalApplication',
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
        { '@type': 'ListItem', position: 2, name: 'Why should we hire you', item: PAGE_URL },
      ],
    },
  ]

  return (
    <DomainLayout currentPath="/why-should-we-hire-you">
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
            <span className="text-fg-2">Why should we hire you</span>
          </nav>
          <header className="mt-6 max-w-3xl">
            <p className={`${kicker} text-signal`}>Free tool · Updated 1 Jan 2027</p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              &ldquo;Why should we hire you?&rdquo; sample answers and builder
            </h1>
            <p className="mt-3 max-w-2xl text-body-lg text-fg-2">
              Build your own answer here, or go straight to ten full examples.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {['10 full sample answers', 'Free builder', 'No sign-up'].map((c) => (
                <li key={c} className={chip}>
                  {c}
                </li>
              ))}
            </ul>
          </header>
        </div>

        <div className={container}>
          <Section
            lead
            id="builder"
            meta="The builder · about 10 minutes"
            title="Build your own answer from the job post"
            intro="Paste 2 to 4 things the job post asks for, then write three short parts. It times the answer and shows which needs you have proved."
          >
            <WswhyBuilder />
            <div className="lc-rules-wrap mt-8">
              <h2 className="text-h3 font-bold tracking-[-0.01em] text-fg">
                How do you answer &ldquo;Why should we hire you?&rdquo;
              </h2>
              <p className="mt-3 max-w-prose text-body text-fg-2">
                Name the one thing this job needs most, prove you have done it with one example and
                a number, and say what you would take on first. That is the whole answer. Naukri
                gives the same recipe as{' '}
                <a href={SRC.naukri.url} target="_blank" rel="noopener" className={link}>
                  &ldquo;Strengths + Proof + Value for Company&rdquo;
                </a>
                . Say it in under a minute, which is about {wordsAt(60)} words at a calm pace.
              </p>
            </div>
          </Section>

          {/* ---------- After the tool: find your sample + jump list ---------- */}
          <div className="grid gap-5 pb-4 lg:grid-cols-12">
            <nav
              aria-label="Find a sample answer"
              className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-8 lg:col-span-7"
            >
              <p className={`${kicker} text-fg-3`}>Find the answer closest to you</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ANSWERS.map((x) => (
                  <li key={x.id}>
                    <a
                      href={`#${x.id}`}
                      className="inline-flex min-h-11 items-center rounded-full bg-bg px-4 text-small font-semibold text-fg ring-1 ring-border transition-colors duration-fast hover:bg-sun-soft"
                    >
                      {x.who}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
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
            id="samples"
            meta={`${ANSWERS.length} examples with made-up details`}
            title="“Why should we hire you?” sample answers"
            intro="Each person builds the answer in a different way. Borrow the way that suits you and put your own facts in it. The people, results and numbers are invented."
          >
            <div className="grid items-start gap-4 lg:grid-cols-2">
              {ANSWERS.map((x) => (
                <article
                  key={x.id}
                  id={x.id}
                  className="min-w-0 scroll-mt-28 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-7"
                >
                  <h3 className="text-h4 font-bold text-fg">{x.who}</h3>
                  <p className="mt-1 text-small text-fg-3">
                    {x.job} · {secondsFor(x.say.join(' '))} seconds out loud
                  </p>
                  <p className="mt-3 inline-flex rounded-full bg-signal-tint px-3 py-1 text-caption font-semibold text-signal-ink">
                    {x.shape}
                  </p>
                  <blockquote className="mt-4 space-y-3 text-body text-fg">
                    {x.say.map((t, n) => (
                      <p key={n}>
                        {n === 0 && '“'}
                        {t}
                        {n === x.say.length - 1 && '”'}
                      </p>
                    ))}
                  </blockquote>
                  <p className="mt-4 rounded-2xl bg-leaf-soft px-4 py-3 text-small text-fg-2">
                    <strong className="font-semibold text-fg">Why it works:</strong> {x.why}
                  </p>
                </article>
              ))}
            </div>
          </Section>

          <Section
            id="steps"
            meta="How to build yours"
            title="How to write your answer in four steps"
            intro="Do this once per job, with the job post open. The quotes are from two recruiters, the UK careers service and a guide written for employers."
          >
            <ol className="grid gap-4 md:grid-cols-2">
              {STEPS.map((x, n) => (
                <li key={x.t} className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-signal-tint text-small font-semibold text-signal-ink">
                      {n + 1}
                    </span>
                    <h3 className="text-h4 font-bold text-fg">{x.t}</h3>
                  </div>
                  <p className="mt-3 text-body text-fg-2">{x.b}</p>
                  <p className="mt-3 text-small text-fg-3">
                    {x.quote}{' '}
                    <a href={x.src.url} target="_blank" rel="noopener" className={link}>
                      {x.src.label.split(' (')[0].split(',')[0]}
                    </a>
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          <Section
            id="example"
            meta="Weak vs strong · the same made-up student, twice"
            title={`Same student: ${A_WEAK.passed} of ${A_WEAK.checks.length} checks vs ${A_STRONG.passed} of ${A_STRONG.checks.length}`}
            intro="A final-year B.Tech student applying for a role that asks for Java, REST APIs and debugging. We ran both versions through the builder’s checks."
          >
            <div className="grid gap-6 lg:grid-cols-2">
              {[
                { name: 'Weak version', a: A_WEAK },
                { name: 'Strong version', a: A_STRONG },
              ].map(({ name, a }) => (
                <Figure
                  key={name}
                  label={`${name} · ${a.totalWords} words · ${fmtSec(a.seconds)} at ${DEFAULT_WPM} wpm`}
                  title={`${a.passed} of ${a.checks.length} checks pass; ${a.needs.filter((n) => n.inProof).length} of ${a.needs.length} job needs proved`}
                  source="Auto Interview AI answer builder, run on a fictional answer"
                  updated="Nov 2026"
                  table={{
                    head: ['Part', 'Words', 'Share'],
                    rows: KEYS.map((k) => [PARTS[k].name, a.words[k], `${a.share[k]}%`]),
                  }}
                >
                  <WswhySplit words={a.words} />
                  <div className="mt-4">
                    <NeedMap needs={a.needs} />
                  </div>
                  <blockquote className="mt-4 text-small leading-relaxed text-fg-2">
                    &ldquo;{a.text}&rdquo;
                  </blockquote>
                </Figure>
              ))}
            </div>
            <Insight title="The fix was evidence, not confidence">
              The weak version claims four qualities (hard worker, quick learner, passionate, better
              than others) and proves none; it ends on what the student wants. The strong one is{' '}
              {A_STRONG.totalWords - A_WEAK.totalWords} words longer and makes no claims at all: two
              Java APIs, a bug that was double-paying 40 drivers a week, an app with 1,200
              complaints filed, and the tickets the student could take on first.
            </Insight>
          </Section>

          <Section
            id="mistakes"
            meta={`Mistakes · ${MISTAKES.length} named by recruiters and career services`}
            title="What not to say"
            intro="The last column is the builder check that looks for it as you type."
          >
            <div
              className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
              role="region"
              aria-label="Common mistakes"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[680px] text-left text-small">
                <thead className="bg-muted text-fg-2">
                  <tr>
                    <th scope="col" className="sticky left-0 bg-muted px-4 py-3 font-medium">
                      Mistake
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      In their words
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Builder check
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {MISTAKES.map((m) => (
                    <tr key={m.mistake}>
                      <th
                        scope="row"
                        className="sticky left-0 bg-surface px-4 py-3 align-top font-medium text-fg"
                      >
                        {m.mistake}
                      </th>
                      <td className="px-4 py-3 align-top text-fg-2">
                        {m.quote}{' '}
                        <a href={m.src.url} target="_blank" rel="noopener" className={link}>
                          {m.src.label.split(' (')[0].split(',')[0]}
                        </a>
                      </td>
                      <td className="px-4 py-3 align-top text-fg-2">{m.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-caption text-fg-3 md:hidden">Swipe the table sideways →</p>
          </Section>

          <Section
            id="length"
            meta="Answer length · 5 sources opened 26 Nov 2026"
            title="How long should the answer be?"
            intro="Aim for 30 to 60 seconds. No guide we opened goes past about two minutes, and a short answer leaves room for follow-up questions."
          >
            <Figure
              label="Recommended length of a 'why should we hire you' answer, in minutes"
              title="Advice runs from 30 seconds to about 2 minutes"
              source={[SRC.walters, SRC.naukri, SRC.roberthalf, SRC.muse, SRC.alabama]}
              updated="Nov 2026"
              table={{
                head: ['Source', 'What it says', 'Minutes'],
                rows: [
                  [
                    'Robert Walters (recruiter)',
                    '“Aim for 30 to 60 seconds when speaking.”',
                    '0.5–1',
                  ],
                  [
                    'Naukri',
                    '“Around 45–60 seconds is enough to make your point clearly.”',
                    '0.75–1',
                  ],
                  [
                    'Robert Half (recruiter)',
                    '“Aim for a response that’s one to two minutes long.”',
                    '1–2',
                  ],
                  ['The Muse', 'Keep your answer “under two minutes”', 'under 2'],
                  [
                    'University of Alabama',
                    '“Your response should be about two minutes”',
                    'about 2',
                  ],
                ],
              }}
            >
              <RangeList
                domain={[0, 2.5]}
                ticks={5}
                format={{ suffix: ' min', decimals: 1 }}
                rule={{ value: 2, label: 'About two minutes: the longest any source suggests' }}
                rows={[
                  {
                    label: 'Robert Walters',
                    sub: 'recruiter',
                    min: 0.5,
                    max: 1,
                    display: '30–60 s',
                  },
                  { label: 'Naukri (India)', min: 0.75, max: 1, display: '45–60 s' },
                  { label: 'Robert Half', sub: 'recruiter', min: 1, max: 2, display: '1–2 min' },
                  { label: 'The Muse', sub: 'upper limit', min: 0, max: 2, display: 'under 2 min' },
                  {
                    label: 'Univ. of Alabama',
                    sub: 'about',
                    min: 1.75,
                    max: 2,
                    display: 'about 2 min',
                  },
                ]}
              />
            </Figure>
            <P>
              Our ten samples run between{' '}
              {Math.min(...ANSWERS.map((x) => secondsFor(x.say.join(' '))))} and{' '}
              {Math.max(...ANSWERS.map((x) => secondsFor(x.say.join(' '))))} seconds at{' '}
              {DEFAULT_WPM} words a minute. If yours runs over, cut the background before you cut
              the example.
            </P>
          </Section>

          <Section
            id="variants"
            meta={`Other wordings · ${VARIANTS.length} versions of the question`}
            title="Other ways they ask the same question"
            intro="The same preparation covers all five. Only the emphasis moves."
          >
            <div
              className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
              role="region"
              aria-label="Variants of the question"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[560px] text-left text-small">
                <thead className="bg-muted text-fg-2">
                  <tr>
                    <th scope="col" className="sticky left-0 bg-muted px-4 py-3 font-medium">
                      If they say
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Adjust the answer
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Seen in
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {VARIANTS.map((v) => (
                    <tr key={v.q}>
                      <th
                        scope="row"
                        className="sticky left-0 bg-surface px-4 py-3 align-top font-medium text-fg"
                      >
                        &ldquo;{v.q}&rdquo;
                      </th>
                      <td className="px-4 py-3 align-top text-fg-2">{v.adjust}</td>
                      <td className="px-4 py-3 align-top text-fg-2">
                        <a href={v.seen.url} target="_blank" rel="noopener" className={link}>
                          {v.seen.label}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-caption text-fg-3 md:hidden">Swipe the table sideways →</p>
            <P>
              It often comes right after the opener, so build that one too with the{' '}
              <Link href="/tell-me-about-yourself" className={link}>
                &ldquo;Tell me about yourself&rdquo; builder
              </Link>
              . Your Proof part doubles as a story for the &ldquo;Tell me about a
              time&hellip;&rdquo; questions: expand it with the{' '}
              <Link href="/star-method" className={link}>
                STAR answer builder
              </Link>
              . More on this question, with examples by job type, in our{' '}
              <Link href="/interview-questions/behavioral/why-should-we-hire-you" className={link}>
                behavioural question guide
              </Link>
              .
            </P>
          </Section>

          <Section
            id="faq"
            meta={`FAQ · ${FAQ.length} questions`}
            title="More questions about this answer"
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
                ['/tell-me-about-yourself', 'Opener', 'Tell me about yourself builder'],
                ['/star-method', 'Next question', 'STAR answer builder'],
                ['/interview-prep-plan', 'Plan', 'Interview prep plan by date'],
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
              Sources (opened and quotes re-checked 26 Nov 2026):{' '}
              {Object.values(SRC).map((s, i) => (
                <span key={s.url}>
                  {i > 0 && '; '}
                  <a href={s.url} target="_blank" rel="noopener" className={link}>
                    {s.label}
                  </a>
                </span>
              ))}
              . Sample people, employers and numbers are made up. Not affiliated with any
              organisation named here.
            </p>
          </Section>
        </div>

        <MockInterviewCTA
          title="Now say it to someone who pushes back."
          body="A voice interviewer asks “Why should we hire you?”, follows up on your proof (“how did you measure that?”), and tells you what landed and what ran long."
          questions={[
            'Why should we hire you?',
            'Why should we hire you over other candidates?',
            'What would you do in your first 90 days?',
            'Tell me about yourself.',
          ]}
        />
      </div>
    </DomainLayout>
  )
}
