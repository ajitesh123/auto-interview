import type { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import type { ReactNode } from 'react'
import MockInterviewCTA from '@/components/ai/MockInterviewCTA'
import NegotiationBuilder from '@/components/negotiation/NegotiationBuilder'
import { BarList, Figure, Flow, Insight, StatRow } from '@/components/viz'
import { CopyButton } from '@/components/roleKits/KitClient'
import { checkMessage, WEAK } from '@/data/negotiation/engine'

const PAGE_URL = 'https://www.autointerviewai.com/salary-negotiation'
const UPDATED = '2027-01-01'
const TITLE = 'Salary Negotiation: Email Samples, Phone Script, Replies'
const DESC =
  'Counter-offer email samples, a phone script, and replies to “this is our maximum” and “what is your current CTC?” for India and the US. Free builder.'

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

const SRC = {
  pew: {
    label:
      'Pew Research Center, When negotiating starting salaries, most U.S. women and men don’t ask for higher pay (5 Apr 2023; 5,188 employed adults)',
    url: 'https://www.pewresearch.org/short-reads/2023/04/05/when-negotiating-starting-salaries-most-us-women-and-men-dont-ask-for-higher-pay/',
  },
  columbia: {
    label:
      'Columbia Business School, press release on Mason, Ames, Lee & Wiley, precise offers as anchors (Journal of Experimental Social Psychology, 2013)',
    url: 'https://business.columbia.edu/press-release/cbs-press-releases/new-research-shows-asking-precise-not-round-number-during',
  },
  pon: {
    label:
      'Harvard Program on Negotiation, Katie Shonk, How to Negotiate a Higher Salary after a Job Offer (29 Oct 2026)',
    url: 'https://www.pon.harvard.edu/daily/salary-negotiations/how-to-negotiate-a-higher-salary-after-a-job-offer',
  },
  aon: {
    label:
      'Aon, Salary Increase and Turnover Study, India (14 Oct 2026; 1,200+ organisations, 45 industries)',
    url: 'https://www.aon.com/apac/in-the-press/asia-newsroom/2026/aon-study-finds-salaries-in-india-projected-to-fise-9-1-in-2027-employers-balance-growth-and-cost-pressures',
  },
  wtw: {
    label: 'WTW, Salary Budget Planning Report, US (15 Jul 2026)',
    url: 'https://www.wtwco.com/en-us/news/2026/07/employers-shift-from-bigger-pay-budgets-to-smarter-pay-strategies-wtw-finds',
  },
  ca: {
    label: 'California Labor Commissioner, California Equal Pay Act FAQ',
    url: 'https://dir.ca.gov/dlse/California_Equal_Pay_Act.htm',
  },
  ny: {
    label: 'New York State, Salary history ban: what you need to know',
    url: 'https://www.ny.gov/salary-history-ban/salary-history-ban-what-you-need-know',
  },
  nyPay: {
    label: 'New York Governor, statewide pay transparency law takes effect (17 Sep 2023)',
    url: 'https://www.governor.ny.gov/news/governor-hochul-celebrates-new-yorks-statewide-pay-transparency-law-groundbreaking-legislation',
  },
  co: {
    label: 'Colorado CDLE, Equal Pay for Equal Work Act, C.R.S. 8-5-101 et seq.',
    url: 'https://cdle.colorado.gov/sites/cdle/files/co_equal_pay_for_equal_work_act_%E2%80%9Cepewa%E2%80%9D%29%2C_c.r.s_%C2%A7_8-5-101%2C_et_seq.pdf',
  },
  wa: {
    label: 'Washington State Legislature, RCW 49.58.110',
    url: 'https://app.leg.wa.gov/RCW/default.aspx?cite=49.58.110',
  },
  il: {
    label: 'Illinois Department of Labor, pay transparency press release (16 Dec 2024)',
    url: 'https://labor.illinois.gov/news/press-release.30746.html',
  },
  ma: {
    label: 'Mass.gov, Pay transparency in Massachusetts',
    url: 'https://www.mass.gov/info-details/pay-transparency-in-massachusetts',
  },
  revoked: {
    label: 'r/developersIndia, “remote offer revoked” after the candidate had resigned (Apr 2025)',
    url: 'https://www.reddit.com/r/developersIndia/comments/1k465cl/',
  },
}

const R_WEAK = checkMessage(WEAK)

type Part = { label: string; subject?: string; text: string }

// Full samples, written for this page. People, companies and amounts are made up. The builder above
// writes the same kinds of message from the reader's own numbers.
const SCRIPTS: {
  id: string
  q: string
  short: string
  intro: ReactNode
  parts: Part[]
  note: string
}[] = [
  {
    id: 'counter-offer-email',
    q: 'How do I write a counter-offer email?',
    short: 'Counter-offer email',
    intro:
      'Say yes to the job, give one reason, name one number, and ask for a reply by a date. The reason should be something they told you or something you can show.',
    parts: [
      {
        label: 'India, the role is bigger than the offer',
        subject: 'Operations Manager offer: the fixed pay',
        text: `Hi Kavita,

Thank you for the offer. I enjoyed meeting the warehouse team on Tuesday, and I would like to take this job.

One thing before I sign. The offer is ₹14 LPA fixed for running one site. When I met Suresh, he said the second site would come to me from April, which makes it two sites and about 90 people. For that job I am asking for ₹16.4 LPA fixed.

If you can do that, I will sign this week and join on 3 March.

Could you let me know by Thursday? If a ten-minute call is easier, I am free after 4 pm.

Regards,
Imran Shaikh`,
      },
      {
        label: 'US, you have another written offer',
        subject: 'Your offer: base salary',
        text: `Hi Alicia,

Thank you for the offer, and for answering my on-call questions so quickly.

I also have a written offer from another company at $128,000 base. Yours is $118,000. Yours is the team I want to join, so I would like to find a way to say yes. Would you move the base to $126,500?

If so, I will turn down the other offer and sign the same day. They need my answer on Friday, so a reply by noon on Thursday would help.

Thank you,
Ben Carter`,
      },
    ],
    note: 'Only mention another offer if you hold it in writing. You may be asked to show it.',
  },
  {
    id: 'phone-script',
    q: 'What do I say when I negotiate salary on the phone?',
    short: 'Phone script',
    intro:
      'This is the same Operations Manager offer, done as a call. The hard part is the silence after the number, so it is marked.',
    parts: [
      {
        label: 'Phone script',
        text: `You: Hi Kavita, is this a good time for five minutes? It is about the offer.

Kavita: Sure, go ahead.

You: Thank you again for it. I want this job. I have one question, about the fixed pay.

Kavita: Okay.

You: The offer is ₹14 lakh. With both sites in the role, I am asking for ₹16.4 lakh fixed.

(Stop. Count to five in your head. Do not explain it again.)

Kavita: That is well above what we planned.

You: I understand. What would help you take it to the person who approves it?

Kavita: Something on why the second site changes things.

You: I will send you two lines you can forward, in the next half hour. When shall I call you back?`,
      },
      {
        label: 'If she says yes on the call',
        text: `Thank you, that is great news. Could you send the revised letter today? I will read it tonight and sign it tomorrow.`,
      },
    ],
    note: 'Keep the number on a piece of paper in front of you. Say it once, the way you would say a phone number.',
  },
  {
    id: 'maximum-budget',
    q: 'What do I reply to “this is our maximum”?',
    short: '“This is our maximum”',
    intro:
      'First find out what is fixed: the job, or the level they put you at. If nothing moves, ask for the difference in a form that does not touch the band.',
    parts: [
      {
        label: 'On the call',
        text: `Thank you for checking. Is that the maximum for this level, or for this job at any level?

(If it is the level) What would the next level ask for, and where do you see me falling short of it?

(If it still cannot move) Then let us look at the rest of the package. The difference is ₹2.4 lakh. Can you approve a joining bonus, a pay review with the amount written down, or some of both?`,
      },
      {
        label: 'The email afterwards',
        subject: 'Re: Operations Manager offer',
        text: `Hi Kavita,

Thank you for going back to the business head. I accept that ₹14 LPA is the top of the band.

Could the letter include these two lines instead?
1. A joining bonus of ₹1.2 lakh, paid with my first salary.
2. A pay review in September, with fixed pay going to ₹15.2 LPA once both sites are running.

With those in, I will sign.

Regards,
Imran Shaikh`,
      },
    ],
    note: 'The bonus covers half the gap now and the review covers the other half later. A spoken promise of a review is worth very little, so ask for the month and the figure.',
  },
  {
    id: 'current-ctc',
    q: 'How do I answer “what is your current CTC?”',
    short: '“What is your current CTC?”',
    intro: (
      <>
        In India, tell the truth or wait to tell it, but never raise the figure: payslips are often
        checked later. In{' '}
        <a href="#us-law" className={link}>
          some US states
        </a>{' '}
        the employer is not allowed to ask.
      </>
    ),
    parts: [
      {
        label: 'You are happy to say it',
        text: `It is ₹9.2 lakh fixed, plus ₹80,000 variable. For this role I am looking at ₹13.5 lakh fixed, because it adds a team of six and I do not manage anyone today.`,
      },
      {
        label: 'Your current pay is low',
        text: `I am at ₹6.1 lakh fixed. I joined straight from college and have only had yearly increments since, so it does not say much about what this job pays. My number for this role is ₹9.6 lakh fixed.`,
      },
      {
        label: 'You would rather wait',
        text: `I am glad to share it once we both think this is a fit. So that we do not waste your time, what is the budget for the role? I will tell you straight away if it does not work for me.`,
      },
      {
        label: 'US',
        text: `I would rather talk about this job than my last one. I am looking for a base of $96,500. Is that inside your range?`,
      },
    ],
    note: 'Say “fixed” or “total” every time you give a number in India. Mixing the two is an easy way to agree to less than you meant.',
  },
  {
    id: 'ask-for-time',
    q: 'How do I ask for more time to decide on an offer?',
    short: 'Ask for time',
    intro: 'Ask for a day and an hour, not “some time”. Say what you will do with it.',
    parts: [
      {
        label: 'Email',
        subject: 'Offer received: my answer by Monday',
        text: `Hi Farah,

The offer letter has reached me. Thank you, I am very happy to have it.

I would like to read the bonus and notice clauses properly and talk it over at home. May I give you my answer by 5 pm on Monday?

If you have a deadline before that, tell me and I will work to it.

Regards,
Nikhil Rao`,
      },
      {
        label: 'If they offer it on a call',
        text: `Thank you, this is good news. I do not want to answer on the spot and then change my mind. Can I call you on Monday before five?`,
      },
    ],
    note: 'If you are waiting for another company, tell that company your Monday deadline too. It may speed them up.',
  },
  {
    id: 'joining-bonus',
    q: 'How do I ask for a joining bonus?',
    short: 'Joining bonus',
    intro:
      'Tie it to something you lose by moving, such as a yearly bonus or unvested shares. That gives the recruiter a figure to take for approval.',
    parts: [
      {
        label: 'Email',
        subject: 'Joining bonus request',
        text: `Hi Farah,

I have read the letter and I am happy with the role and the fixed pay. Moving now has one cost. My company pays its yearly bonus in April, and if I join you in February I lose ₹1,60,000.

Could you add a joining bonus of ₹1,60,000 to cover it?

If yes, please put three things in the letter: when it is paid, how long I have to stay, and whether the amount I would owe back gets smaller each month.

I can send last year’s bonus letter if that helps.

Regards,
Nikhil Rao`,
      },
    ],
    note: 'It is paid once. Do not let it replace a higher fixed salary that you would be paid every year.',
  },
  {
    id: 'notice-buyout',
    q: 'How do I ask the new company to pay my notice buyout?',
    short: 'Notice buyout',
    intro: (
      <>
        Work out the days and the cost first; the{' '}
        <Link href="/notice-period-calculator" className={link}>
          notice period calculator
        </Link>{' '}
        does both. Then give them two choices: pay and get you early, or wait and pay nothing.
      </>
    ),
    parts: [
      {
        label: 'Email',
        subject: 'Joining on 1 February: notice buyout',
        text: `Hi Deepa,

You asked if I could start on 1 February. My 90 days’ notice ends on 14 March. My employer will release me on 31 January if the remaining 42 days are paid for, and HR has put the cost at ₹1,26,000.

Would you cover that? Please tell me how you usually do it, as a direct payment or as a joining bonus, and how the tax works, so that the full amount is covered.

If it is not possible, I can start on 15 March at no cost to you.

Regards,
Sana Kulkarni`,
      },
    ],
    note: 'Get your current employer’s agreement to the early date in writing before you promise it to anyone.',
  },
  {
    id: 'confirm-in-writing',
    q: 'What do I send after they say yes?',
    short: 'After they say yes',
    intro: 'Write down what was agreed the same day, while everyone remembers it the same way.',
    parts: [
      {
        label: 'Email',
        subject: 'What we agreed today',
        text: `Hi Kavita,

Thank you for the call. This is what I noted:

- Fixed pay: ₹15.6 LPA
- Joining bonus: ₹80,000, with the first salary
- Pay review: September
- Start date: 3 March

Could you send a revised letter with these four points? I will sign it the day it arrives, and I will resign once it is signed by both of us.

Regards,
Imran Shaikh`,
      },
    ],
    note: 'If the letter comes back with a point missing, reply to this email and ask for it before you sign.',
  },
]

// Line by line, what is wrong with the weak draft (WEAK in data/negotiation/engine.ts).
const FIXES: { says: string; why: string; instead: string }[] = [
  {
    says: '“Sorry to ask, but is there any flexibility on the salary?”',
    why: 'It apologises, and it can be answered with a plain no.',
    instead: '“Before I sign, I would like to ask about the fixed pay.”',
  },
  {
    says: '“something around 18-20 LPA”',
    why: 'They hear 18. The top of a range rarely gets discussed.',
    instead: '“Could you take it to ₹19.3 LPA fixed?”',
  },
  {
    says: '“my rent and EMI have gone up a lot this year”',
    why: 'True, but it is not a reason the job is worth more.',
    instead: '“I cut weekly reporting from two days to two hours, and this role needs that.”',
  },
  {
    says: '“I hope this is ok.”',
    why: 'There is nothing for the recruiter to do next.',
    instead: '“Could you let me know by Thursday?”',
  },
]

const LAWS: {
  state: string
  history: ReactNode
  ranges: string
  src: { label: string; url: string }[]
}[] = [
  {
    state: 'California',
    history: 'Banned: an employer “cannot … seek salary history information”',
    ranges: '15+ employees must put the pay scale in any job posting; applicants can ask for it',
    src: [SRC.ca],
  },
  {
    state: 'New York State',
    history: 'Banned since 6 Jan 2020 (Labor Law 194-a)',
    ranges: '4+ employees, since 17 Sep 2023: minimum and maximum pay in postings',
    src: [SRC.ny, SRC.nyPay],
  },
  {
    state: 'Colorado',
    history: 'Banned: employers may not seek or rely on wage-rate history',
    ranges: 'Postings must show the pay or pay range (Equal Pay for Equal Work Act)',
    src: [SRC.co],
  },
  {
    state: 'Washington',
    history: 'Not checked here',
    ranges: '15+ employees, since 1 Jan 2023: wage scale or salary range plus benefits',
    src: [SRC.wa],
  },
  {
    state: 'Illinois',
    history: 'Not checked here',
    ranges: '15+ employees, since 1 Jan 2025: pay scale and benefits in postings',
    src: [SRC.il],
  },
  {
    state: 'Massachusetts',
    history: 'Not checked here',
    ranges: '25+ employees, since 29 Oct 2025: pay range in postings and on request',
    src: [SRC.ma],
  },
]

const FAQ = [
  {
    q: 'Will the company withdraw my offer if I negotiate?',
    a: 'One polite request with a reason is a normal part of hiring. Harvard’s Program on Negotiation says not negotiating is typically a mistake, and also that experienced hiring managers may reconsider an offer if they sense bad-faith bargaining. So no invented offers, no threats and no third or fourth round. We found no reliable figure for how often offers are withdrawn.',
  },
  {
    q: 'How much should I ask for?',
    a: 'Start from what people in the role are paid, not from your current pay. Choose the highest number you could explain to a stranger, and the lowest number you would accept. Say only the first one. If it is a round figure, make it exact, such as ₹19.3 LPA in place of ₹19 LPA.',
  },
  {
    q: 'How much hike should I ask for when switching jobs in India?',
    a: 'There is no fair standard percentage, because your current pay may already be low or high for the work. Aon found an average increase of 9% in 2026 for people in their existing jobs. That is a yardstick for an appraisal, not for a new role. Compare the offer with what the new role pays.',
  },
  {
    q: 'Can I negotiate more than once?',
    a: 'Ask once for the main number. After that, you can raise a different point, such as the joining date or a bonus, but do not send the same number again in new words. If the second answer is also no, decide whether you would take the job as it stands.',
  },
  {
    q: 'Can I negotiate after I have accepted the offer?',
    a: 'It is hard, and it can cost you goodwill, because you have already agreed to the number. Do it only if something has changed, such as a bigger role or a different city, and say what changed. If you said yes on the phone and have no letter yet, raise it today, once.',
  },
  {
    q: 'When should I resign from my current job?',
    a: 'After you have the final offer letter, signed. Not after a call, and not after an email saying yes. People in India have described offers being withdrawn after they had resigned; one such post is linked in the sources below.',
  },
  {
    q: 'My current company made a counter-offer. Should I stay?',
    a: 'Write down why you started looking. If the reason was pay alone, compare the two offers on the same basis: fixed, variable, bonus conditions. If it was the work, your manager or growth, ask what will change and by when, because more money does not fix those. Whatever you choose, tell the other company quickly.',
  },
  {
    q: 'Can freshers negotiate a campus or first job offer?',
    a: 'In campus hiring, one package is often set for the whole batch, so the base may not move. You can still ask about the location, the joining date, relocation money and the terms of any service bond. Off campus, ask once if you have another offer or a strong internship behind you.',
  },
  {
    q: 'What should I type in the “expected CTC” box on a job application?',
    a: 'The same number you would say on a call, with the word fixed or total if the box takes text: “19.3 LPA fixed”. Do not type 0. If you are not ready to commit, check what the role pays before you apply, not after.',
  },
  {
    q: 'Is it better to negotiate by email or on a call?',
    a: 'Email gives you time to choose words and leaves a record. A call lets you ask why and hear how firm the no is. A good mix is a short email with the number, a call to discuss it, and an email to confirm what was agreed.',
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
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  )
}

// The tool sits right under the hero: a short heading, the tool, then how it works.
function ToolSection({
  id,
  meta,
  title,
  intro,
  children,
}: {
  id: string
  meta: string
  title: string
  intro: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-28">
      <h2 id={`${id}-t`} className="text-h3 font-bold tracking-[-0.01em] text-fg">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
      <p className="mt-4 max-w-3xl text-small text-fg-2">
        <span className="font-semibold text-fg">{meta}.</span> {intro}
      </p>
    </section>
  )
}

function Promises({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="What you get">
      {items.map((p, i) => (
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
  )
}

function P({ children }: { children: ReactNode }) {
  return <p className="max-w-prose text-body text-fg-2 md:text-prose">{children}</p>
}

const SECTIONS = [
  { id: 'builder', label: 'Builder' },
  { id: 'scripts', label: 'Emails + scripts' },
  { id: 'steps', label: 'The steps' },
  { id: 'example', label: 'Fix a weak draft' },
  { id: 'does-it-work', label: 'Does asking work' },
  { id: 'benchmarks', label: 'Raise benchmarks' },
  { id: 'read-ctc', label: 'Read the CTC' },
  { id: 'us-law', label: 'US laws' },
  { id: 'faq', label: 'FAQ' },
]

export default function SalaryNegotiationPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Salary Negotiation Script Builder',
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
        { '@type': 'ListItem', position: 2, name: 'Salary negotiation scripts', item: PAGE_URL },
      ],
    },
  ]

  return (
    <DomainLayout currentPath="/salary-negotiation">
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
            <span className="text-fg-2">Salary negotiation scripts</span>
          </nav>

          <header className="mt-3 max-w-3xl">
            <p className={`${kicker} text-signal`}>India + US · Updated 1 Jan 2027</p>
            <h1 className="mt-3 text-h1 font-bold tracking-[-0.02em] text-fg sm:text-display">
              Salary negotiation emails and scripts
            </h1>
            <p className="mt-3 text-body-lg text-fg-2">
              Put in your offer and get the number to say. Or copy one of the full samples below.
            </p>
            <Promises items={['Free', `${SCRIPTS.length} situations`, 'India and US']} />
          </header>
        </div>

        {/* ---------- The tool ---------- */}
        <div className={container}>
          <ToolSection
            id="builder"
            meta="The builder · about 3 minutes"
            title="Your offer in, your words out"
            intro="A fictional sample is loaded so you can see the result. Change the numbers to yours; the number to say, the scripts and the checks update as you type."
          >
            <NegotiationBuilder />
          </ToolSection>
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
          {/* ---------- The direct answer + jump list ---------- */}
          <section aria-labelledby="how-t" className="grid items-start gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 id="how-t" className="text-h2 font-bold tracking-[-0.02em] text-fg">
                How do you negotiate salary after an offer?
              </h2>
              <p className="mt-4 max-w-prose text-body text-fg-2 md:text-prose">
                Say you want the job. Give one reason the role is worth more. Name one exact number,
                then stop talking. Harvard&apos;s Program on Negotiation advises against asking{' '}
                <a href={SRC.pon.url} target="_blank" rel="noopener" className={link}>
                  whether the offer is negotiable
                </a>
                : just begin. If the base cannot move, ask for the difference as a joining bonus, a
                notice buyout or a dated pay review. Sign only when it is all in the letter.
              </p>
            </div>
            <nav
              aria-label="Find the script you need"
              className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-8 lg:col-span-5"
            >
              <p className={`${kicker} text-signal`}>What do you need to say?</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SCRIPTS.map((x) => (
                  <li key={x.id}>
                    <a
                      href={`#${x.id}`}
                      className="inline-flex min-h-11 items-center rounded-full bg-bg px-4 text-small font-semibold text-fg ring-1 ring-border hover:bg-sun-soft"
                    >
                      {x.short}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          <Section
            id="scripts"
            meta="Full text · made-up people and amounts"
            title="Salary negotiation email samples and scripts"
            intro="Copy the one you need, then change the names, the numbers and the reason. The reason matters most, so do not leave ours in."
          >
            {SCRIPTS.map((x) => (
              <article
                key={x.id}
                id={x.id}
                className="scroll-mt-32 border-t border-border pt-6 first:border-t-0 first:pt-0"
              >
                <h3 className="text-h3 font-bold tracking-[-0.01em] text-fg">{x.q}</h3>
                <p className="mt-2 max-w-prose text-body text-fg-2">{x.intro}</p>
                <div
                  className={`mt-4 grid items-start gap-4 ${x.parts.length > 1 ? 'lg:grid-cols-2' : 'max-w-3xl'}`}
                >
                  {x.parts.map((m) => (
                    <div
                      key={m.label}
                      className="min-w-0 rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-6"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="text-small font-semibold text-fg-2">{m.label}</h4>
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
                <p className="mt-4 max-w-3xl rounded-2xl bg-sun-soft px-4 py-3 text-small text-fg">
                  {x.note}
                </p>
              </article>
            ))}
          </Section>

          <Section
            id="steps"
            meta="The steps · from offer to signed letter"
            title="Six steps, one round, everything in writing"
            intro="One clear round is enough. This is the order to do it in."
          >
            <Flow
              label="How a salary negotiation runs"
              steps={[
                {
                  title: 'Get it in writing',
                  body: 'Ask for the full offer letter and CTC breakup or package details.',
                },
                {
                  title: 'Ask for time',
                  body: 'A specific date, 2–3 working days out, with a reason.',
                },
                {
                  title: 'Counter once',
                  body: 'Thanks, one reason, one precise number. Then stop talking.',
                },
                {
                  title: 'Handle the reply',
                  body: '“Max budget”? Ask for the gap as a bonus, buyout or review.',
                },
                {
                  title: 'Get the revision',
                  body: 'The new number and every promise in a revised letter.',
                },
                {
                  title: 'Sign, then resign',
                  body: 'Give notice only after the signed letter arrives.',
                },
              ]}
            />
            <Insight title="Why one precise number">
              In the study behind a{' '}
              <a href={SRC.columbia.url} target="_blank" rel="noopener" className={link}>
                Columbia Business School release
              </a>
              , people in negotiation experiments (not salary talks specifically) who received a
              precise offer ($5,015 rather than $5,000) saw the person making it as better informed
              and conceded more. The builder does this for you: it moves a round ask up by about
              1.5%, to the nearest ₹5,000 or $250.
            </Insight>
          </Section>

          <Section
            id="example"
            meta={`Weak draft · passes ${R_WEAK.passed} of 8 builder checks`}
            title="How to fix a weak salary email, line by line"
            intro="Most of this draft is polite. It still fails, because the recruiter has no exact number to take for approval and no reason to go with it."
          >
            <blockquote className="max-w-3xl rounded-3xl bg-surface p-5 text-body text-fg ring-1 ring-border sm:p-6">
              {WEAK}
            </blockquote>
            <div
              className="overflow-x-auto rounded-3xl bg-surface ring-1 ring-border"
              role="region"
              aria-label="Line by line fixes"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[640px] text-left text-small">
                <thead className="bg-muted text-fg-2">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">
                      The draft says
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      What goes wrong
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Write this
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {FIXES.map((f) => (
                    <tr key={f.says}>
                      <th scope="row" className="px-4 py-3 align-top font-medium text-fg">
                        {f.says}
                      </th>
                      <td className="px-4 py-3 align-top text-fg-2">{f.why}</td>
                      <td className="px-4 py-3 align-top text-fg">{f.instead}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section
            id="does-it-work"
            meta="Does asking work · Pew Research Center, 5,188 US workers, Apr 2023"
            title="Two in three who asked got more; only about 3 in 10 asked"
            intro="Pew asked US workers about the last time they were hired. Most did not ask for more pay. Of those who did, most got at least part of what they asked for."
          >
            <Figure
              label="What happened when US workers asked for higher pay than offered"
              title="66% of those who asked got more than the first offer"
              source={[SRC.pew]}
              updated="Apr 2023"
              table={{
                head: ['Outcome after asking', 'Share of those who asked'],
                rows: [
                  ['Got more, but less than they asked for', '38%'],
                  ['Kept the first offer', '35%'],
                  ['Got what they asked for', '28%'],
                ],
              }}
            >
              <BarList
                emphasis
                format={{ suffix: '%' }}
                max={50}
                rows={[
                  { label: 'Got more, but less than asked', value: 38, highlight: true },
                  { label: 'Got what they asked for', value: 28, highlight: true },
                  { label: 'Kept the first offer', value: 35 },
                ]}
              />
            </Figure>
            <StatRow
              stats={[
                {
                  label: 'Men who asked for more',
                  value: '32%',
                  sub: 'Women: 28% (Pew, 2023)',
                  href: SRC.pew.url,
                },
                {
                  label: 'Did not ask: “didn’t feel comfortable”',
                  value: '38%',
                  sub: 'Women 42%, men 33%',
                  href: SRC.pew.url,
                },
                {
                  label: 'Ages 18–29 not comfortable asking',
                  value: '46%',
                  sub: 'Ages 65+: 19%',
                  href: SRC.pew.url,
                },
              ]}
            />
            <P>
              The shares add to 101% because Pew rounds each one. These are US workers describing
              their own hiring, so treat them as direction, not a promise; we found no survey of the
              same quality for India. Among those who did not ask, about as many felt uncomfortable
              asking (38%) as were happy with the offer (39%).
            </P>
          </Section>

          <Section
            id="benchmarks"
            meta="Raise benchmarks · Aon India Oct 2026, WTW US Jul 2026"
            title="Average pay rises were about 9% in India and 3.5% in the US in 2026"
            intro="Employer surveys of pay rises for people who stay in their jobs. Useful for an appraisal talk. For a switch, look at what the new role pays."
          >
            <Figure
              label="Projected average salary increase in India for 2027, selected industries"
              title="NBFCs top Aon’s 2027 India projection at 10.1%; tech consulting is lowest at 6.6% (9 of 17 industries shown)"
              source={[SRC.aon]}
              updated="Oct 2026"
              table={{
                head: ['Industry', 'Projected 2027 increase'],
                rows: [
                  ['NBFCs', '10.1%'],
                  ['Energy (oil, gas, power)', '9.9%'],
                  ['Real estate / infrastructure', '9.8%'],
                  ['Tech platforms and products', '9.5%'],
                  ['Global capability centres', '9.4%'],
                  ['Overall India', '9.1%'],
                  ['Banking', '8.5%'],
                  ['Chemicals', '8.0%'],
                  ['Tech consulting and services', '6.6%'],
                ],
              }}
            >
              <BarList
                format={{ suffix: '%', decimals: 1 }}
                max={12}
                rows={[
                  { label: 'NBFCs', value: 10.1 },
                  { label: 'Energy (oil, gas, power)', value: 9.9 },
                  { label: 'Real estate / infrastructure', value: 9.8 },
                  { label: 'Tech platforms and products', value: 9.5 },
                  { label: 'Global capability centres', value: 9.4 },
                  { label: 'Overall India', value: 9.1, highlight: true },
                  { label: 'Banking', value: 8.5 },
                  { label: 'Chemicals', value: 8.0 },
                  { label: 'Tech consulting and services', value: 6.6 },
                ]}
              />
            </Figure>
            <StatRow
              stats={[
                {
                  label: 'India, actual 2026',
                  value: '9%',
                  sub: 'Attrition rose to 18% (Aon)',
                  href: SRC.aon.url,
                },
                {
                  label: 'India, projected 2027',
                  value: '9.1%',
                  sub: '1,200+ organisations (Aon)',
                  href: SRC.aon.url,
                },
                {
                  label: 'US, actual 2026',
                  value: '3.5%',
                  sub: '2027 projected: 3.4% (WTW)',
                  href: SRC.wtw.url,
                },
              ]}
            />
            <P>
              For the role itself, use pay that people in the job report. Our salary pages collect
              it by company:{' '}
              <Link href="/product-manager/salary" className={link}>
                product manager
              </Link>
              ,{' '}
              <Link href="/data-analyst/salary" className={link}>
                data analyst
              </Link>
              ,{' '}
              <Link href="/ai-engineer/salary" className={link}>
                AI engineer
              </Link>
              ,{' '}
              <Link href="/fde/salary" className={link}>
                forward deployed engineer
              </Link>
              ,{' '}
              <Link href="/gtm-engineer/salary" className={link}>
                GTM engineer
              </Link>{' '}
              and{' '}
              <Link href="/founders-office/salary" className={link}>
                founder&apos;s office
              </Link>
              .
            </P>
          </Section>

          <Section
            id="read-ctc"
            meta="India · read the offer before you counter"
            title="Counter on fixed pay, not on a CTC full of one-time money"
            intro="Two offers with the same CTC can pay very different amounts each month. Before you name a number, split the CTC into what you will actually get."
          >
            <ul className="grid gap-3 md:grid-cols-2">
              {[
                [
                  'Variable pay',
                  'Counted at 100% in the CTC, but paid only if targets are met. Ask what was paid out last year.',
                ],
                [
                  'Joining or retention bonus',
                  'One-time money inside the CTC. It disappears in year two and often has a clawback.',
                ],
                [
                  'ESOPs',
                  'Sometimes added to CTC at a paper value. Ask for the number of options, strike price and vesting.',
                ],
                [
                  'Employer PF and gratuity',
                  'Part of CTC but not in your monthly salary. Your in-hand pay is lower than CTC ÷ 12.',
                ],
              ].map(([t, b]) => (
                <li key={t} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                  <span className="block text-small font-semibold text-fg">{t}</span>
                  <span className="mt-1 block text-small text-fg-2">{b}</span>
                </li>
              ))}
            </ul>
            <P>
              The builder works on fixed pay for this reason. To see what a CTC means each month,
              run it through the{' '}
              <Link href="/salary-calculator" className={link}>
                CTC to in-hand calculator
              </Link>
              ; with two offers, use the{' '}
              <Link href="/job-offer-comparison" className={link}>
                job offer comparison
              </Link>
              , which handles clawbacks and ESOPs.
            </P>
          </Section>

          <Section
            id="us-law"
            meta={`US rules · ${LAWS.length} state pages opened 19 Nov 2026`}
            title="In several US states, you can see the range and skip the salary-history question"
            intro="Pay-transparency laws put a range in the job post; salary-history bans stop employers asking what you earn now. Both help you anchor on the role. Check your own state; this is not legal advice."
          >
            <div
              className="overflow-x-auto rounded-2xl bg-surface ring-1 ring-border"
              role="region"
              aria-label="US state rules on salary history and pay ranges"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            >
              <table className="w-full min-w-[640px] text-left text-small">
                <thead className="bg-muted text-fg-2">
                  <tr>
                    <th scope="col" className="sticky left-0 bg-muted px-4 py-3 font-medium">
                      State
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Asking your salary history
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Pay range in job posts
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {LAWS.map((l) => (
                    <tr key={l.state}>
                      <th
                        scope="row"
                        className="sticky left-0 bg-surface px-4 py-3 align-top font-medium text-fg"
                      >
                        {l.src.map((s, i) => (
                          <a
                            key={s.url}
                            href={s.url}
                            target="_blank"
                            rel="noopener"
                            className={`${link} block`}
                          >
                            {i === 0 ? l.state : 'second source'}
                          </a>
                        ))}
                      </th>
                      <td className="px-4 py-3 align-top text-fg-2">{l.history}</td>
                      <td className="px-4 py-3 align-top text-fg-2">{l.ranges}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <P>
              &ldquo;Not checked here&rdquo; means we did not open that state&apos;s salary-history
              rule for this page, not that there is none. None of these rules apply in India, where
              employers commonly ask for your current CTC and payslips. See{' '}
              <a href="#current-ctc" className={link}>
                how to answer the current CTC question
              </a>
              .
            </P>
          </Section>

          <Section
            id="faq"
            meta={`FAQ · ${FAQ.length} questions people ask`}
            title="Salary negotiation questions"
          >
            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-3xl bg-surface ring-1 ring-border"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-fg">
                    <h3 className="text-body font-semibold">{f.q}</h3>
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
                ['/salary-calculator', 'Before you counter', 'CTC to in-hand calculator'],
                ['/job-offer-comparison', 'Two offers?', 'Compare your job offers'],
                ['/product-manager/salary', 'Know the market', 'What PMs are paid in India'],
              ].map(([href, k, t]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-3xl bg-surface p-5 ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className={`block ${kicker} text-signal`}>Up next · {k}</span>
                  <span className="mt-1 block text-h4 font-bold text-fg">{t}</span>
                </Link>
              ))}
            </div>
            <p className="max-w-prose text-caption text-fg-3">
              Sources (opened 19 Nov 2026; samples written 1 Jan 2027):{' '}
              {Object.values(SRC).map((s, i) => (
                <span key={s.url}>
                  {i > 0 && '; '}
                  <a href={s.url} target="_blank" rel="noopener" className={link}>
                    {s.label}
                  </a>
                </span>
              ))}
              . People, companies and amounts in the samples are made up. This page is general
              information, not legal or financial advice.
            </p>
          </Section>
        </div>

        <MockInterviewCTA
          title="Get the offer first. Practise the interview out loud."
          body="A voice interviewer asks the questions for your role, follows up on your answers, and tells you what was strong and what was thin, so you reach the offer stage with leverage."
          questions={[
            'Why are you looking to switch now?',
            'What are your salary expectations for this role?',
            'Tell me about a result you are proud of, with numbers.',
            'Why should we hire you over other candidates?',
          ]}
        />
      </div>
    </DomainLayout>
  )
}
