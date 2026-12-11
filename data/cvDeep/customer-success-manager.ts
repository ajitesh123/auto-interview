import type { CvDeep } from './types'

// Keyword scan: 14 Customer Success Manager posts opened on 11 Dec 2026 (8 India, 6 US / remote).
// Counts = number of posts that mention the term (or an obvious variant) in the job text.
const customerSuccessManager: CvDeep = {
  updated: '11 Dec 2026',
  lastmod: '2026-12-11',
  answer:
    'A Customer Success Manager resume should prove you keep and grow customers: the book you managed (accounts and revenue), your renewal or retention rate, the expansion you drove, and how you got customers to adopt the product. In the 14 live CSM posts we read on 11 Dec 2026, "adoption" appeared in 12, "retention" and "renewal" in 11 each and "expansion or upsell" in 10, while CS tools like Gainsight were named in only one.',
  firstSkim: [
    {
      tag: 'First line',
      title: 'Your book, in numbers',
      body: 'How many accounts and how much revenue you owned (for example 45 accounts, ₹6 Cr ARR). Nine of the 14 posts talk about a portfolio or book of business.',
    },
    {
      tag: 'Next',
      title: 'Retention and renewals',
      body: 'Gross or net revenue retention, renewal rate, churn you prevented. Eleven posts ask for retention and eleven for renewals.',
    },
    {
      tag: 'Then',
      title: 'Adoption you caused',
      body: 'Onboarding time, active users, features switched on. Adoption was in 12 of 14 posts, as many as any skill except communication.',
    },
    {
      tag: 'Last',
      title: 'Who you worked with',
      body: 'Executive sponsors, business reviews, product feedback that shipped. Stakeholders appeared in 7 posts, executives in 6, cross-functional work in 10.',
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
        'Kept [94]% gross revenue retention across [45] accounts ([₹6 Cr] ARR) in [2025], up from [88]%',
        'Grew the book to [112]% net revenue retention: [₹1.08 Cr] expansion from [9] accounts adding seats or modules',
        'Raised weekly active users from [41]% to [63]% of licensed seats with a 30-60-90 adoption plan',
        'Ran [38] business reviews with executive sponsors; [3] product requests from them shipped',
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
      area: 'Retention and renewals',
      bullets: [
        'Kept [X]% gross revenue retention across [X] accounts ([₹/$X] ARR) in [year]',
        'Renewed [X] of [X] accounts due in [year], [X] of them early or on multi-year terms',
        'Saved [X] at-risk accounts ([₹/$X]) with a recovery plan agreed with the sponsor',
      ],
    },
    {
      area: 'Expansion',
      bullets: [
        'Reached [X]% net revenue retention: [₹/$X] from [X] accounts adding seats or modules',
        'Passed [X] expansion leads to sales; [X] closed for [₹/$X]',
        'Moved [X] accounts from monthly to annual plans',
      ],
    },
    {
      area: 'Adoption and onboarding',
      bullets: [
        'Cut time to first value from [X] to [X] days with a [X]-step onboarding plan',
        'Raised active users from [X]% to [X]% of licensed seats in [X] months',
        'Trained [X] customer admins; support tickets per account fell [X]%',
      ],
    },
    {
      area: 'Executives and the product team',
      bullets: [
        'Ran [X] business reviews with executive sponsors, each ending with an agreed goal for next quarter',
        'Brought [X] customer requests to the product team; [X] shipped',
        'Built the health score with [X] signals now used for [X] accounts',
      ],
    },
  ],
  mistakes: [
    {
      mistake: '"Managed customer relationships" with no book size.',
      fix: 'State the book: number of accounts and the revenue they pay. It is the first thing a hiring manager uses to compare you with the opening.',
    },
    {
      mistake: 'Retention figures with no definition ("95% retention").',
      fix: 'Say which: gross revenue retention, net revenue retention or logo retention, and for which year.',
    },
    {
      mistake: 'A long list of CS tools.',
      fix: 'In the posts we read, tools were named rarely (Gainsight in 1 of 14). One line of tools is enough; spend the space on outcomes.',
    },
    {
      mistake: 'Support work written as success work ("resolved 1,200 tickets").',
      fix: 'Switching from support? Turn tickets into accounts: which accounts you onboarded, renewed or saved, and what changed for them.',
    },
    {
      mistake: 'Expansion credited only to you when sales closed it.',
      fix: 'Say what you did: "found and passed 12 expansion leads; sales closed 7 for ₹40L". Honest credit reads as senior.',
    },
  ],
  check: {
    q: 'In 14 live Customer Success Manager posts read on 11 Dec 2026, which of these appeared in the most posts?',
    options: ['Gainsight', 'Adoption', 'Zendesk', 'SQL'],
    answer: 1,
    why: 'Adoption appeared in 12 of 14 posts. Gainsight was named in 1, Zendesk and SQL in none. Write about the adoption you caused before you list tools.',
  },
  faqs: [
    {
      q: 'What should a Customer Success Manager put on a resume?',
      a: 'Your book (number of accounts and revenue), your retention and renewal results, the expansion you drove, and the adoption you caused (onboarding time, active users). Then who you worked with: executive sponsors, sales and the product team. In 14 live posts we read, the outcome words that came up most were adoption (12), retention (11), renewal (11) and expansion (10).',
    },
    {
      q: 'Should I list NRR or GRR on a customer success resume?',
      a: 'List the one you were measured on, and say which it is. Gross revenue retention shows how much you kept; net revenue retention adds expansion. If you have both, give both for the same year. Three of the 14 posts we read named NRR and three named GRR.',
    },
    {
      q: 'What metrics should a Customer Success Manager include on a resume?',
      a: 'Book size (accounts and ARR), gross and net revenue retention, renewal rate, churn saved, expansion revenue, time to onboard, active users as a share of seats, and customer scores such as NPS or CSAT if you owned them.',
    },
    {
      q: 'How do I write a Customer Success Manager resume with no CSM experience?',
      a: 'Show the customer success parts of your current job: accounts you onboarded, renewals you helped with, at-risk customers you spotted, training you ran. Support, account management and implementation roles all count. Entry posts in the US asked for 2+ years; India posts usually asked for 3+.',
    },
    {
      q: 'What is the difference between a Customer Success Manager and an Account Manager resume?',
      a: 'A CSM resume leads with adoption, retention and the customer reaching their goal; an account manager resume leads with renewals and upsell revenue against a target. Many companies mix the two, so mirror the words in the post: in our sample, 10 of 14 CSM posts also asked for expansion or upsell.',
    },
    {
      q: 'How long should a customer success manager resume be?',
      a: 'One page for most people; two pages only with long enterprise experience. Put the book size and retention numbers in the top third.',
    },
    {
      q: 'Which customer success tools should I put on my resume?',
      a: 'Only the ones you used every week, in a single line. Of the 14 posts we read, Salesforce was named in 3, and Gainsight, Totango and ChurnZero in one post each. Outcomes matter far more than tool names.',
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
      title: 'Customer Success Manager interview questions',
      body: 'What CSM interviewers ask after they read your resume, with answers.',
    },
    {
      href: '/star-method',
      title: 'Turn a bullet into a story',
      body: 'Your best retention save, told in STAR form and timed out loud.',
    },
    {
      href: '/salary-negotiation',
      title: 'Negotiate the offer',
      body: 'How to ask for more once the offer comes.',
    },
  ],
}

export default customerSuccessManager
