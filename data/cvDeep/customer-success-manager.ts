import type { CvDeep } from './types'

// Keyword scan: 14 Customer Success Manager posts opened on 11 Dec 2026 (8 India, 6 US / remote).
// Counts = number of posts that mention the term (or an obvious variant) in the job text.
const customerSuccessManager: CvDeep = {
  updated: '1 Jan 2027',
  lastmod: '2027-01-01',
  answer:
    'Open a Customer Success Manager resume with your book of business: how many accounts, what they pay, and what share of that revenue you kept. Then show why they stayed, with the adoption you caused, the renewals you ran and the accounts you saved. The 14 live CSM posts we read on 11 Dec 2026 talk about adoption (12 posts) far more than about tools such as Gainsight (one post).',
  firstSkim: [
    {
      tag: 'First line',
      title: 'The size of your book',
      body: '“45 accounts, ₹6 Cr a year” tells a manager at once if you have handled a load like theirs. A pooled CSM can write the number of customers and the channel instead.',
    },
    {
      tag: 'Next',
      title: 'What you kept',
      body: 'Gross retention for one named year. If a big customer left for reasons outside your control, give the figure with and without it, and say so.',
    },
    {
      tag: 'Then',
      title: 'Why they stayed',
      body: 'The change in how customers used the product: admins trained, seats in use, a feature that became part of their week.',
    },
    {
      tag: 'Last',
      title: 'A hard conversation',
      body: 'A price rise, an outage, a sponsor who quit. One line on what you did proves more than “strong relationship skills”.',
    },
  ],
  scan: {
    date: '11 Dec 2026',
    n: 14,
    split: '8 in India (Bengaluru, Gurugram, Pune, Mumbai, Hyderabad, Chennai) and 6 in the US',
    method:
      'We opened each post and checked whether it mentions the term or a close variant (upsell / expansion, QBR / business review, and so on). A count is the number of posts, not the number of times a word appears. Posts that had closed or that we could not open were left out.',
    terms: [
      { term: 'SaaS', count: 14 },
      { term: 'Communication', count: 13 },
      { term: 'Adoption', count: 12 },
      { term: 'Value / value realisation', count: 12 },
      { term: 'Data or analytics', count: 12 },
      { term: 'Retention', count: 11 },
      { term: 'Renewal', count: 11 },
      { term: 'Expansion / upsell', count: 10 },
      { term: 'Training / enablement', count: 10 },
      { term: 'Cross-functional', count: 10 },
      { term: 'Onboarding', count: 9 },
      { term: 'Portfolio / book of business', count: 9 },
      { term: 'KPIs / metrics', count: 9 },
      { term: 'Churn', count: 8 },
      { term: 'Enterprise', count: 8 },
      { term: 'Stakeholders', count: 7 },
      { term: 'Executives / C-level', count: 6 },
      { term: 'Product feedback', count: 5 },
      { term: 'Business reviews (QBR)', count: 4 },
      { term: 'Health score', count: 4 },
      { term: 'Escalations', count: 4 },
      { term: 'At-risk accounts', count: 4 },
      { term: 'NRR (net revenue retention)', count: 3 },
      { term: 'GRR (gross revenue retention)', count: 3 },
      { term: 'Salesforce', count: 3 },
    ],
    rare: 'Gainsight, Totango and ChurnZero appeared in one post (the same one); HubSpot, Zendesk, Intercom, Jira, SQL, Excel and Hindi in none. Posts ask for outcomes far more than tools.',
    posts: [
      {
        company: 'Ushur',
        title: 'Customer Success Manager',
        location: 'Bengaluru, hybrid (US hours)',
        url: 'https://jobs.lever.co/ushur/0bf99a34-73d6-486e-8e17-b1d510ed0a62',
        asks: '5–10 years of experience',
      },
      {
        company: 'Multiplier',
        title: 'Customer Success Manager, Commercial',
        location: 'Bengaluru',
        url: 'https://careers.kula.ai/usemultiplier/33993',
        asks: '3–6+ years of experience',
      },
      {
        company: 'Vendavo',
        title: 'Digital Customer Success Manager',
        location: 'Bengaluru, hybrid',
        url: 'https://jobs.lever.co/vendavo/0c933bdb-aa3a-4694-be9e-b72852c107c7',
        asks: '3–5 years in customer success',
      },
      {
        company: 'Birdeye',
        title: 'Customer Success Manager, Mid-Market',
        location: 'Gurugram',
        url: 'https://birdeye.com/careers/jobdescription/b50ef69a-0a3e-4924-847d-f82fb45db283/',
        asks: '4+ years in SaaS, customer success or B2B account management',
      },
      {
        company: 'Icertis',
        title: 'Customer Success Manager',
        location: 'Pune, hybrid',
        url: 'https://jobs.lever.co/icertis/ab8915c6-a849-482f-9470-78113173e2e8',
        asks: '5+ years of customer-facing experience',
      },
      {
        company: 'Vymo',
        title: 'Customer Success Manager',
        location: 'Mumbai',
        url: 'https://talent.emcap.com/companies/vymo-3/jobs/68959662-customer-success-manager',
        asks: '6+ years in account management or customer success',
      },
      {
        company: 'Highspot',
        title: 'Customer Success Manager',
        location: 'Hyderabad, hybrid',
        url: 'https://jobs.lever.co/highspot/eb314f24-862d-4bab-962f-58fde8d65974',
        asks: '4–7 years, with at least 3 in customer success',
      },
      {
        company: 'Full Creative',
        title: 'Customer Success Manager',
        location: 'Chennai',
        url: 'https://fullcreative.recruitee.com/o/customer-success-manager',
        asks: '3–4 years of experience',
      },
      {
        company: 'PandaDoc',
        title: 'Customer Success Manager, US',
        location: 'Remote, US',
        url: 'https://www.pandadoc.com/careers/customer-success-manager-us-pooled-us',
        asks: '2–3 years of SaaS customer success',
      },
      {
        company: 'Ashby',
        title: 'Mid-Market Customer Success Manager, Americas',
        location: 'Remote, US',
        url: 'https://www.builtinnyc.com/job/mid-market-customer-success-manager-america/9930617',
        asks: 'At least 2 years of B2B SaaS customer success',
      },
      {
        company: 'Affinity',
        title: 'Strategic Customer Success Manager',
        location: 'New York / San Francisco',
        url: 'https://job-boards.greenhouse.io/affinity/jobs/7677963003',
        asks: '8+ years in enterprise customer success',
      },
      {
        company: 'Greenhouse',
        title: 'Customer Success Manager, Mid-Market',
        location: 'California, remote',
        url: 'https://www.remoterocketship.com/company/greenhouse-software/jobs/customer-success-manager-mid-market-california-remote/',
        asks: '2+ years of account management or customer success',
      },
      {
        company: 'Salesloft',
        title: 'Customer Success Manager',
        location: 'Remote, US',
        url: 'https://weworkremotely.com/remote-jobs/salesloft-customer-success-manager',
        asks: 'A proven track record (years not stated)',
      },
      {
        company: 'Frontify',
        title: 'Senior Enterprise Customer Success Manager',
        location: 'New York, hybrid',
        url: 'https://jobs.lever.co/frontify/686b5bba-e098-46cc-9d42-4a60aac13169',
        asks: '6+ years in customer success or account management',
      },
    ],
    years:
      'India posts asked for a minimum of 3 to 6 years, most often written as a range (3–5, 4–7, 5–10). US mid-market and pooled posts asked for 2+ years; enterprise and strategic posts for 6 to 8+.',
    stated: [
      {
        label: 'US mid-market book',
        value: 'About 60 customers, over $1.5M total ARR',
        source: 'Ashby',
        url: 'https://www.builtinnyc.com/job/mid-market-customer-success-manager-america/9930617',
      },
      {
        label: 'India pay, 2–12 years',
        value: '₹4.1L–₹26L a year (9.1k salaries; page last updated Mar 2025, read 11 Dec 2026)',
        source: 'AmbitionBox',
        url: 'https://www.ambitionbox.com/profile/customer-success-manager-salary',
      },
    ],
  },
  levels: [
    {
      id: 'switch',
      label: 'Support or AM moving to CSM',
      who: '1–3 years, first CSM role',
      headline: 'Customer Support Lead → Customer Success Manager | B2B SaaS',
      summary:
        'Support lead for a B2B SaaS product for [2] years; owned onboarding for [30] new accounts and the renewal calls for [12] of them. Looking for a first CSM role with a named book.',
      bullets: [
        'Onboarded [30] new accounts in [2025]; average time to first live use cut from [21] to [12] days with a fixed 4-call plan',
        'Ran the renewal call for [12] small accounts with my manager; [11] renewed',
        'Spotted [5] at-risk accounts from ticket trends and set up check-ins; [4] stayed past renewal',
        'Wrote [18] help articles that cut repeat tickets on billing by [35]%',
      ],
      skills: 'Onboarding · Renewals · Ticket analysis · Zendesk · Help-centre writing',
    },
    {
      id: 'mid',
      label: 'CSM with a book',
      who: '3–5 years, named accounts',
      headline: 'Customer Success Manager, Mid-Market | B2B SaaS | ₹6 Cr book',
      summary:
        'CSM for [45] mid-market accounts ([₹6 Cr] ARR); [94]% gross revenue retention and [112]% net revenue retention in [2025], driven by an adoption plan for every account.',
      bullets: [
        'Called [31] of [33] renewals correctly a quarter ahead; the two misses were both sponsor changes, so I now track sponsors monthly',
        'Found that accounts without a trained admin renewed least, ran [6] admin sessions, and moved [11] accounts from red to amber',
        'Turned a [₹14 lakh] downgrade into a smaller plan with a 2-year term by showing the customer which seats were in use',
        'Sent the product team one ranked list of requests each month, with the revenue behind each; [3] shipped',
      ],
      skills:
        'Retention · Expansion · Adoption plans · Business reviews · Salesforce · Health scores',
    },
    {
      id: 'senior',
      label: 'Enterprise CSM',
      who: '6+ years, large strategic accounts',
      headline: 'Senior Enterprise Customer Success Manager | $4M ARR book | BFSI',
      summary:
        'Enterprise CSM with [7] years in B2B SaaS; [8] strategic accounts worth [$4.2M] ARR, [99]% gross retention for [3] years, and [$900K] expansion through multi-team rollouts.',
      bullets: [
        'Retained [99]% gross revenue across [8] strategic accounts ([$4.2M] ARR) for [3] straight years',
        'Led a [5]-team rollout at the largest account; seats grew from [400] to [2,100] and ARR by [$520K]',
        'Saved [2] accounts flagged for churn ([$610K]) with a joint recovery plan signed by both sponsors',
        'Built the escalation playbook used by [14] CSMs; average time to resolve P1s fell from [5] to [2] days',
      ],
      skills:
        'Enterprise accounts · Executive sponsors · Escalations · Success plans · Gainsight · Salesforce',
    },
  ],
  bulletBank: [
    {
      area: 'Renewals and risk',
      bullets: [
        'Ran [X] renewals worth [₹/$X] in [year]; [X] closed before the notice date and [X] moved to a longer term',
        'Kept [account type] after their sponsor left: mapped [X] new users, met the new head in week one, and renewed at [X]% of the old value',
        'Forecast renewals each quarter within [X]% of the final figure by asking about budget [X] months ahead',
      ],
    },
    {
      area: 'Onboarding and handover from sales',
      bullets: [
        'Wrote the one-page handover that sales fills in before kickoff; customers stopped being asked the same [X] questions twice',
        'Got [X] accounts live in [X] days on average, down from [X], by setting up data import before the first call',
        'Agreed one success measure with each new customer in the first [X] days and reported on it every month',
      ],
    },
    {
      area: 'Usage and health',
      bullets: [
        'Spotted that [feature] use fell [X] weeks before most cancellations, and added it to the health score',
        'Brought [X] sleeping accounts back with a [X]-session clinic on [task]; seats in use rose from [X]% to [X]%',
        'Served [X] small accounts through monthly webinars and email, keeping [X]% of them without one-to-one calls',
      ],
    },
    {
      area: 'Growth and the voice of the customer',
      bullets: [
        'Passed sales [X] accounts that had hit their seat limit; [X] bought more, worth [₹/$X] a year',
        'Took an outage call with [customer], sent a dated fix plan the same day, and kept the [₹/$X] account',
        'Turned [X] customers into references by asking right after a good business review',
      ],
    },
  ],
  mistakes: [
    {
      mistake: '“Managed key client relationships”',
      fix: 'Count them and price them. “38 accounts paying $1.9M a year” can be compared with the job; “key clients” cannot.',
    },
    {
      mistake: '“95% retention” with no definition',
      fix: 'Is it customers or revenue, and for which year? Write “gross revenue retention, 2025”. An interviewer will ask you to work it out.',
    },
    {
      mistake: 'Net retention quoted alone',
      fix: 'A few large upgrades can hide many cancellations. Put the gross figure beside it, or expect the question.',
    },
    {
      mistake: 'A support CV with a new title',
      fix: 'Tickets closed is a support number. Regroup the same work by account: who you got live, who you kept, who you warned the team about.',
    },
    {
      mistake: 'Taking full credit for an upsell',
      fix: 'Say your part: “found 12 accounts ready for more seats; sales closed 7”. Sales leaders on the panel know how the deal was split.',
    },
  ],
  check: {
    q: 'In 14 live Customer Success Manager posts read on 11 Dec 2026, which of these appeared in the most posts?',
    options: ['Gainsight', 'Adoption', 'Zendesk', 'SQL'],
    answer: 1,
    why: 'Adoption, in 12 of 14. Gainsight was named once; Zendesk and SQL never. So the line about how customers used the product should sit above the line of tools.',
  },
  faqs: [
    {
      q: 'What should a Customer Success Manager put on a resume?',
      a: 'The book you looked after, the revenue you kept, and what you changed in how customers used the product. After that, one renewal you saved and one piece of customer feedback that reached the product. Tools go on a single line at the end.',
    },
    {
      q: 'How do I work out GRR and NRR for my own accounts?',
      a: 'Take the yearly revenue of your accounts on day one, say ₹6 Cr. Over the year, cancellations and downgrades take away ₹36 lakh: ₹5.64 Cr is left, so gross retention is 94%. Upgrades in the same accounts add ₹1.08 Cr: ₹6.72 Cr ÷ ₹6 Cr gives net retention of 112%. Leave out customers who joined during the year. (Made-up figures; they match the sample CV on this page.)',
    },
    {
      q: 'Should I list NRR or GRR on a customer success resume?',
      a: 'Give both if you can, for the same year. If you only know one, label it. Gross retention is the harder test of a CSM because upgrades cannot hide losses. Among the 14 posts we read, three named each term.',
    },
    {
      q: 'I do not have access to my retention numbers. What can I write?',
      a: 'Use what you can count yourself: accounts looked after, renewals you joined, customers taken live, days to go live, training sessions, seats in use. Ask your manager for a percentage you may quote before you leave the job.',
    },
    {
      q: 'How do I write a CSM resume with no CSM experience?',
      a: 'Support, implementation, account management and teaching all contain the work. Find the customers you got started, calmed down or kept, and write one line on each. US posts for pooled or mid-market roles asked for 2 years or more; posts in India asked for at least 3.',
    },
    {
      q: 'How is a CSM resume different from an account manager’s?',
      a: 'The account manager is measured on a sales target, so revenue won goes first. The CSM is measured on customers who stay, so retention and usage go first. Titles overlap, and 10 of the 14 CSM posts also asked for expansion or upsell, so keep one growth line near the top.',
    },
    {
      q: 'Which customer success tools should I name?',
      a: 'The ones you opened every day. Salesforce was in 3 of the 14 posts, and Gainsight, Totango and ChurnZero in one. If you built something in the tool, such as a health score or a renewal view, write about that instead.',
    },
  ],
  sample: {
    name: 'Meera Nair (sample)',
    headline: 'Customer Success Manager, Mid-Market | B2B SaaS',
    contact: 'Bengaluru · meera.nair@example.com · linkedin.com/in/example',
    summary:
      'CSM for 45 mid-market accounts (₹6 Cr ARR): 94% gross and 112% net revenue retention in 2025, driven by an adoption plan for every account.',
    experience: [
      {
        role: 'Customer Success Manager, Mid-Market',
        org: 'Brightdesk Software (fictional)',
        dates: "Jun '23 – Present",
        bullets: [
          'Kept 94% gross revenue retention across 45 accounts (₹6 Cr ARR) in 2025, up from 88%',
          'Reached 112% net revenue retention: ₹1.08 Cr expansion from 9 accounts adding seats or modules',
          'Raised weekly active users from 41% to 63% of licensed seats with a 30-60-90 adoption plan',
          'Ran 38 business reviews with executive sponsors; 3 product requests from them shipped',
        ],
      },
      {
        role: 'Customer Support Lead',
        org: 'Brightdesk Software (fictional)',
        dates: "Jul '21 – May '23",
        bullets: [
          'Onboarded 30 new accounts; time to first live use cut from 21 to 12 days',
          'Wrote 18 help articles that cut repeat billing tickets by 35%',
        ],
      },
    ],
    skills: [
      'Retention and renewals',
      'Expansion',
      'Onboarding and adoption',
      'Business reviews',
      'Health scores',
      'Salesforce',
      'Zendesk',
    ],
    education: 'BBA, Lakeview College (fictional), 2021',
  },
  docx: '/downloads/resume-templates/customer-success-manager-resume-template.docx',
  related: [
    {
      href: '/interview-questions/customer-success-manager',
      title: 'Questions CSM interviewers ask',
      body: 'Renewals, unhappy customers and the mock business review, with answers.',
    },
    {
      href: '/customer-success-manager',
      title: 'The CSM role guide',
      body: 'Rounds, the presentation task and pay for customer success managers.',
    },
    {
      href: '/salary-negotiation',
      title: 'Negotiate the offer',
      body: 'How to ask for more once the offer comes.',
    },
  ],
}

export default customerSuccessManager
