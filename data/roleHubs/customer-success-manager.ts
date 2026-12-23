import type { RoleHub } from './types'

// Customer success manager role hub (CSM, customer success associate/executive, enterprise CSM,
// technical CSM, Microsoft CSAM). Brief: docs/briefs/2026-12-23-customer-success-manager-hub.md
// Sources opened on 2026-12-23 (day run, cloud; no browser pane):
// - Interview reports: one Glassdoor review page (RVW URL) per question, main review only (the other
//   reviews shown under it are ignored so a question never takes another review's date or city), and
//   AmbitionBox company interview pages for the CSM title. Aggregator "top 50 questions" lists are not used.
//   The reading tool returns text through a summariser: close paraphrases say "(paraphrased)".
// - Pay: AmbitionBox profile and company pages (RANGES only; averages are locked from the cloud; each page's
//   own "updated" date shown). US: pay-transparency ranges printed on job posts, read 23 Dec 2026.
// - Story: Customer Success Association history page, Battery Ventures and Gainsight press releases,
//   Wiley, WEF (LinkedIn Emerging Jobs 2020), Inc42 (LinkedIn India 2018), Gainsight CS Index (Jan 2025),
//   ChurnZero 2026 study (Oct 2026).
// - Metric definitions: Gainsight glossary (net retention), SaaS Capital 2025 retention benchmarks.
// - Video: none yet. YouTube oEmbed could not be reached from the cloud (CLAUDE.md rule: verify first).

const gd = (path: string) => `https://www.glassdoor.com/Interview/${path}`
const abProfile = (r: string) => `https://ambitionbox.com/profile/${r}-salary`
const ab = (c: string) =>
  `https://www.ambitionbox.com/salaries/${c}-salaries/customer-success-manager`
const abInt = (c: string, t = 'customer-success-manager') =>
  `https://www.ambitionbox.com/interviews/${c}-interview-questions/${t}`

const CSA_HISTORY =
  'https://www.customersuccessassociation.com/library/the-history-of-customer-success-part-1/'
const BATTERY_GAINSIGHT = 'https://battery.com/blog/gainsight-case-study'
const PULSE_2013 =
  'https://www.gainsight.com/press/release/gainsight-announces-pulse-2013-conference-to-advance-customer-success-best-practices/'
const WILEY_BOOK =
  'https://www.wiley-vch.de/en/areas-interest/finance-economics-law/customer-success-978-1-119-16796-9'
const WEF_LINKEDIN_2020 =
  'https://www.weforum.org/stories/emerging-technologies/the-us-s-top-15-emerging-jobs-of-2020-according-to-linkedin/'
const INC42_LINKEDIN_2018 =
  'https://inc42.com/buzz/here-are-the-top-10-emerging-jobs-in-india-from-the-linkedin-report/'
const GAINSIGHT_INDEX_2025 =
  'https://www.gainsight.com/press/new-customer-success-index-report-from-gainsight-reveals-how-ai-is-reshaping-cs-strategies/'
const CHURNZERO_2026 = 'https://churnzero.com/press-release/ai-research-customer-growth/'
const GAINSIGHT_NRR = 'https://www.gainsight.com/glossary/entry/net-retention/'
const SAAS_CAPITAL_NRR =
  'https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/'

const customerSuccessManager: RoleHub = {
  slug: 'customer-success-manager',
  roleName: 'Customer Success Manager',
  shortName: 'CSM',
  metaTitle: 'Customer Success Manager Interview Questions 2026: 45 Real Ones',
  metaDescription:
    'CSM interview prep: 45 questions candidates reported at HubSpot, Salesforce, Microsoft, Zendesk, Okta, Gainsight, Freshworks and Adobe, with answers, the mock QBR round and pay.',
  keywords: [
    'customer success manager interview questions',
    'customer success manager interview questions and answers',
    'csm interview questions',
    'customer success interview questions',
    'customer success manager mock qbr presentation',
    'hubspot customer success manager interview',
    'salesforce customer success manager interview',
    'microsoft csam interview',
    'technical customer success manager interview questions',
    'customer success manager salary in india',
    'customer success manager salary',
    'customer success executive interview questions',
  ],
  heroTitle:
    'Customer success manager interview prep: adoption, renewals, escalations and the mock QBR',
  heroDescription:
    '45 questions candidates reported at HubSpot, Salesforce, Microsoft, Zendesk, Okta, Gainsight, Datadog, Freshworks and Adobe, each with a model answer, plus the rounds, the presentation task and pay ranges.',
  directAnswer:
    'A customer success manager interview checks three things: that you can get a customer to use the product and see value, that you can keep and grow the account (renewals, churn risk, upsell), and that you stay calm with an unhappy customer. In the reports we read, most loops ended with a task: a mock business review or case presentation (Zendesk, Gong, Salesforce, Gainsight, Freshworks), a roleplay with managers playing the customer (Microsoft, HubSpot) or a take-home task (Stripe, Zendesk).',
  lastUpdated: '2026-12-23',
  story: {
    summary:
      'The Customer Success Association traces the first customer success department to Vantive in 1996–97. Salesforce built a large customer success group in 2005 to stop customers leaving, and as software moved to subscriptions, keeping customers became as important as winning them. LinkedIn listed customer success manager among India’s top emerging jobs in 2018.',
    born: {
      when: '1996–97',
      what: 'Marie Alexander creates a Customer Success department at Vantive',
    },
    rise: {
      when: '2018–2020',
      what: 'LinkedIn lists customer success among emerging jobs in India and the US',
    },
    milestones: [
      {
        when: '1996–97',
        title: 'The first customer success department',
        detail:
          'Vantive’s CEO hired Marie Alexander to run services; in 1996–97 she created a department called Customer Success, later running customer success, support, documentation and training worldwide.',
        sourceLabel: 'Customer Success Association, History of Customer Success, Part 1',
        sourceUrl: CSA_HISTORY,
      },
      {
        when: '2005',
        title: 'Salesforce builds “Customers For Life”',
        detail:
          'Salesforce was adding customers fast but losing many. It built what the Customer Success Association calls the largest customer success department in the industry at the time, focused on adoption and retention rather than renewals or upsell.',
        sourceLabel: 'Customer Success Association, History of Customer Success, Part 1',
        sourceUrl: CSA_HISTORY,
      },
      {
        when: 'Feb 2013',
        title: 'JBara becomes Gainsight',
        detail:
          'Battery Ventures invested in JBara Software, installed Nick Mehta as CEO and renamed the company Gainsight, a software company built around customer success.',
        sourceLabel: 'Battery Ventures, Gainsight case study',
        sourceUrl: BATTERY_GAINSIGHT,
      },
      {
        when: '30 May 2013',
        title: 'The first Pulse conference',
        detail:
          'Gainsight held its first annual Pulse conference on customer success best practices at the Four Seasons in San Francisco.',
        sourceLabel: 'Gainsight press release, 23 Apr 2013',
        sourceUrl: PULSE_2013,
      },
      {
        when: 'Apr 2016',
        title: 'The “Customer Success” book',
        detail:
          'Nick Mehta, Dan Steinman and Lincoln Murphy publish Customer Success: How Innovative Companies Are Reducing Churn and Growing Recurring Revenue (Wiley).',
        sourceLabel: 'Wiley-VCH',
        sourceUrl: WILEY_BOOK,
      },
      {
        when: '2018',
        title: 'An emerging job in India',
        detail:
          'LinkedIn’s emerging jobs report for India ranked customer success manager 6th of 10, based on growth from 2013 to 2017.',
        sourceLabel: 'Inc42, 8 Sep 2018',
        sourceUrl: INC42_LINKEDIN_2018,
      },
      {
        when: 'Dec 2019',
        title: 'An emerging job in the US',
        detail:
          'LinkedIn’s US Emerging Jobs 2020 list ranked customer success specialist 6th of 15, with 34% annual growth.',
        sourceLabel: 'World Economic Forum, 20 Dec 2019',
        sourceUrl: WEF_LINKEDIN_2020,
      },
      {
        when: 'Oct 2026',
        title: 'AI enters the CS team',
        detail:
          'In ChurnZero’s 2026 study of 580 customer success and revenue leaders, 81% said AI had cut time spent on manual tasks and 61% said AI factored into headcount planning.',
        sourceLabel: 'ChurnZero, 2026 Customer Revenue Leadership Study',
        sourceUrl: CHURNZERO_2026,
      },
    ],
    why: [
      'Subscription software is paid every month or year, so a customer who stops using it stops paying: keeping customers became a revenue job.',
      'Companies now report net revenue retention (NRR): how much of last year’s revenue from existing customers they still have, after upgrades and losses. The CSM owns much of that number.',
      'Indian SaaS companies (Freshworks, Zoho, and many smaller ones) and global firms’ India teams hire CSMs; AmbitionBox lists about 9,100 customer success manager salaries in India.',
    ],
  },
  aiAngle:
    'AI tools can now summarise calls, flag accounts whose usage is falling and draft business reviews; Gainsight’s Jan 2025 index found 52% of CS teams already had AI in their workflows. What stays with you is judgment and trust: deciding which risk is real, what to say to an unhappy executive, and what to ask for at renewal. Learn to read a health score and question it.',
  mustKnow:
    'Our advice for every CSM question: tie the answer to the customer’s outcome, not your activity. “I ran 12 training sessions” is activity; “their team went from 40% to 85% weekly active users, and they renewed for two years” is an outcome. Interviewers in the reports we read kept asking how you measure success, what your KPIs were and what the ROI was for the customer.',
  whatTheRoleIs: [
    'A customer success manager looks after a group of customers (a “book of business”) after the sale: getting them set up, making sure they use the product, checking they are getting value, and keeping them at renewal. Many CSMs also find upgrade (expansion) opportunities.',
    'Titles vary: customer success associate or executive (junior, often many smaller accounts), CSM, enterprise or strategic CSM (a few large accounts), technical CSM or technical account manager (more product and integration depth), and at Microsoft, customer success account manager (CSAM).',
    'CSMs are not support agents: support fixes a ticket; the CSM owns the relationship and the plan. In some companies the CSM owns the renewal number; in others a separate renewals or account manager does. Ask in the interview.',
  ],
  expectationLabels: {
    nav: 'High-touch vs scaled CS',
    title: 'What hiring managers expect: enterprise (high-touch) vs scaled and mid-market CS',
    sub: 'Enterprise CSMs run a few big relationships; scaled and mid-market CSMs run many accounts with playbooks and data.',
    a: 'Enterprise / strategic CSM',
    b: 'Mid-market, commercial and scaled CSM',
    aNote: 'Salesforce, Microsoft, Gong enterprise',
    differenceTitle: 'How the CSM role differs from nearby roles',
  },
  expectations: {
    b2b: {
      headline: 'Enterprise: can you run an executive relationship and a business review?',
      points: [
        'Expect a presentation: Gong asked a strategic/enterprise CSM candidate for a QBR presentation (San Francisco, reported Nov 2022); a Salesforce candidate presented a case study to a panel (New York, Apr 2019).',
        'Expect questions about executives: Okta asked about experience with C-level executives; Salesforce asked how you build trust.',
        'A Microsoft CSAM loop included a service-review roleplay with three managers playing the customer (New York, Jun 2024).',
        'Expect commercial questions: Zendesk asked the ARR of your last book of business.',
      ],
      metrics: [
        'Gross and net revenue retention (GRR, NRR)',
        'Renewal rate and expansion revenue',
        'Executive sponsor engagement',
        'Success plan goals met',
      ],
    },
    b2c: {
      headline: 'Mid-market and scaled: can you manage many accounts with a process?',
      points: [
        'Expect process questions: Gong asked “Describe your current customer success process with customers?”',
        'Expect adoption questions: Okta asked how you get a customer to adopt a cloud service.',
        'A Zendesk customer success candidate did a take-home roleplay of an intro call with a customer (Lisbon, Jun 2025).',
        'Expect KPIs and book size: Freshworks asked about the customer base you managed and the ARR of those accounts.',
      ],
      metrics: [
        'Logo churn and gross revenue retention',
        'Product adoption and weekly active users',
        'Time to value after onboarding',
        'Health score, NPS and CSAT',
      ],
    },
    difference: [
      'Versus customer support: support solves tickets as they come; the CSM plans ahead with the account and is measured on retention and adoption.',
      'Versus account manager or account executive: they are measured mainly on new revenue; the CSM mainly on keeping and growing existing customers. In some companies the roles merge.',
      'Versus implementation or onboarding specialist: they run the setup project; the CSM owns the relationship for the whole contract.',
      'Versus technical account manager: the TAM goes deeper on architecture and integrations; Snowflake’s TAM loop asked about data pipelines and data modelling.',
    ],
  },
  skills: [
    {
      area: 'Relationship and communication',
      items: [
        'Running a kickoff, a check-in and an executive business review',
        'Saying no or delivering bad news without losing trust',
        'Explaining the product to non-technical people',
        'Written follow-ups with owners and dates',
      ],
    },
    {
      area: 'Retention and growth',
      items: [
        'Success plans: the customer’s goals, owners and dates',
        'Spotting churn risk early: usage, sponsor change, support spikes',
        'Renewal planning 90–120 days ahead',
        'Finding expansion: more seats, more teams, more products',
      ],
    },
    {
      area: 'Metrics',
      items: [
        'NRR and GRR, logo churn, renewal rate',
        'Health scores and what feeds them',
        'Adoption: active users, feature use, time to value',
        'NPS and CSAT, and what to do with them',
      ],
    },
    {
      area: 'Tools and product',
      items: [
        'A CRM (Salesforce, HubSpot) and a CS platform (Gainsight, ChurnZero, Totango)',
        'Basic SQL or a BI tool to read usage data',
        'For technical CSM roles: APIs, SSO, integrations, the cloud basics',
        'Deep knowledge of the product you would support',
      ],
    },
  ],
  getHired: {
    intro:
      'A CSM CV is read for the size of the book you managed and what happened to it: retention, renewals, adoption and expansion. Moving from support, sales, teaching, account management or consulting is common; show customer outcomes with numbers. The strong bullets below are illustrative; use your own numbers.',
    bullets: [
      {
        weak: 'Managed customer accounts.',
        strong:
          'Owned 45 mid-market accounts worth ₹6 crore ARR; gross retention 94% and net retention 108% over FY25.',
      },
      {
        weak: 'Handled onboarding.',
        strong:
          'Rebuilt the onboarding plan into a 30-day checklist; median time to first live workflow fell from 41 to 19 days.',
      },
      {
        weak: 'Reduced churn.',
        strong:
          'Set up a usage-drop alert and a recovery call playbook; saved 7 of 11 flagged accounts (₹48 lakh ARR) before renewal.',
      },
      {
        weak: 'Worked with sales on upsells.',
        strong:
          'Found expansion in 9 accounts through quarterly reviews; passed ₹1.1 crore of qualified pipeline to sales, ₹70 lakh closed.',
      },
    ],
    resumeTips: [
      'Put the size of your book at the top of each job: number of accounts, ARR, segment.',
      'Lead with outcomes: retention, renewals, adoption, expansion, NPS or CSAT movement.',
      'Name the tools: Salesforce or HubSpot CRM, Gainsight, ChurnZero, Zendesk, Intercom, SQL or a BI tool.',
      'Coming from support or sales? Show one customer you kept or grew, with the number.',
      'Keep it to one page; recruiters scan for retention, renewal, onboarding, QBR and the product category.',
    ],
    channels: [
      {
        name: 'SaaS career pages and LinkedIn',
        how: 'Search “Customer Success Manager”, “Customer Success Associate”, “Customer Success Executive”, “Client Success Manager” and “Customer Success Account Manager”. AmbitionBox’s CSM salary page shows city ranges for Bengaluru, New Delhi, Mumbai, Gurugram and Pune.',
      },
      {
        name: 'Referrals',
        how: 'One Freshworks candidate who was selected came through a referral (AmbitionBox, Mar 2024). CS teams are small; a referral from a current CSM gets read.',
      },
      {
        name: 'From support or sales inside the company',
        how: 'Support, onboarding and inside sales roles are common ways into CS. Ask to shadow a CSM on renewals and take over a few accounts.',
      },
      {
        name: 'Message the CS manager',
        how: 'Send one specific observation about how their customers use the product (from reviews on G2 or their community) and one idea. It shows the customer instinct the job needs.',
      },
    ],
    outreach: {
      title: 'A note to a customer success manager or team lead',
      body: 'Hi [Name], I am applying for the [role] at [Company] ([link]).\n\nI read [20] recent reviews of [product]. The most common complaint was [one thing, e.g. setup takes weeks]. At [my company] I [result with a number: cut onboarding from X to Y days / kept N of M at-risk accounts].\n\nCould I have 15 minutes to learn how your team runs onboarding?\n\n[Your name]',
      note: 'Keep it under 90 words, one observation only. One follow-up after 4–5 days, then stop.',
    },
    proofOfWork: {
      title: 'A one-page success plan and a 10-minute mock QBR',
      why: 'Most loops we read ended with a presentation or roleplay: a QBR presentation (Gong), a panel presentation in role-play mode (Zendesk), a case study (Salesforce, Freshworks), an EBR exercise (Gainsight) or a service-review roleplay (Microsoft). Building one before the interview rehearses the hardest round.',
      steps: [
        'Pick the company’s product and a typical customer from its case studies.',
        'Write a one-page success plan: the customer’s goals, three milestones, owners, dates and the metric for each.',
        'Turn it into a 5-slide review: goals, what was achieved, usage, risks, next quarter’s plan and one ask.',
        'Practise presenting it in 10 minutes and answering a hard question: “Why should we renew?”',
      ],
    },
  },
  process: [
    {
      companyType: 'HubSpot (Bengaluru, Jun 2025; Sydney, Jul 2021)',
      rounds: [
        'HR or recruiter screen',
        'Hiring manager interview',
        'Assignment or case-study roleplay with a CSM (Sydney: 30 minutes plus 15 minutes of questions)',
        'Culture rounds with a senior manager, a director or an internal stakeholder',
      ],
    },
    {
      companyType: 'Salesforce (Los Angeles, Oct 2016; New York, Apr 2019)',
      rounds: [
        'Phone interview with the future manager',
        'One-to-one interviews with team members',
        'Panel where the candidate presents a programme they ran or a case study',
        'Final call with the manager’s manager (Los Angeles)',
      ],
    },
    {
      companyType: 'Microsoft CSAM (New York, Jun 2024)',
      rounds: [
        'Service-review roleplay with three managers playing the customer',
        'Final round with two managers',
      ],
    },
    {
      companyType: 'Gainsight (interview Apr 2022, reported Jul 2022)',
      rounds: [
        'Recruiter screen',
        'Hiring manager interview',
        'Executive business review (EBR) exercise',
        'CCAT cognitive test',
        'Executive interview',
      ],
    },
    {
      companyType: 'Freshworks, India (AmbitionBox reports, 2021 and Mar 2024)',
      rounds: [
        'Round 1: technical (API, SSO, chatbots, past work, STAR behavioural) or HR',
        'Round 2: case-study presentation on a Freshworks product to a panel of three',
        'Round 3: HR and culture fit',
      ],
    },
  ],
  pay: {
    title: 'Pay: India ranges by title and company (AmbitionBox), US posted ranges',
    headline: 'India CSM ₹4.1–26 LPA (AmbitionBox) · US posted base about $89k–$244k',
    intro:
      'AmbitionBox shows a range of ₹4.1 lakh to ₹26 lakh a year for customer success managers in India (about 9,100 salaries, 2–12 years of experience) and ₹2–11 lakh for junior titles (customer success executive and associate). Company ranges for the CSM title run from ₹4.2–9 lakh at Classplus to ₹13.1–40 lakh at SAP and ₹16.7–55.5 lakh at IBM. US job posts we read show base ranges from $89,000 (Datadog, Boston) to $244,200 (Salesforce, San Francisco).',
    tables: [
      {
        region: 'India: range by job title (AmbitionBox)',
        tab: 'India · by title',
        currency: 'INR (₹, lakh per annum, lowest to highest typical salary)',
        rows: [
          {
            band: 'Customer Success Account Manager (388 salaries)',
            experience: '2–14 yrs · page dated 9 Mar 2025',
            value: '₹5–26.8 LPA',
            url: abProfile('customer-success-account-manager'),
          },
          {
            band: 'Customer Success Manager (about 9,100 salaries)',
            experience: '2–12 yrs · page dated 10 Mar 2025',
            value: '₹4.1–26 LPA',
            url: abProfile('customer-success-manager'),
          },
          {
            band: 'Client Success Manager (776 salaries)',
            experience: '1–13 yrs · page dated 15 Mar 2025',
            value: '₹3.1–25.3 LPA',
            url: abProfile('client-success-manager'),
          },
          {
            band: 'Customer Success Engineer (587 salaries)',
            experience: '1–9 yrs · page dated 9 Mar 2025',
            value: '₹3–22 LPA',
            url: abProfile('customer-success-engineer'),
          },
          {
            band: 'Senior Customer Success Executive (270 salaries)',
            experience: '1–8 yrs · page dated 21 Jan 2025',
            value: '₹3–12.4 LPA',
            url: abProfile('senior-customer-success-executive'),
          },
          {
            band: 'Customer Success Associate (about 1,600 salaries)',
            experience: 'Under 1–7 yrs · page dated 24 Mar 2025',
            value: '₹2.2–11 LPA',
            url: abProfile('customer-success-associate'),
          },
          {
            band: 'Customer Success Executive (about 1,300 salaries)',
            experience: 'Under 1–6 yrs · page dated 12 Mar 2025',
            value: '₹2–9.2 LPA',
            url: abProfile('customer-success-executive'),
          },
        ],
        note: 'Ranges printed on each AmbitionBox profile page, read 23 Dec 2026 (the pages carry their own “updated” dates from Jan to Mar 2025). The CSM page also shows ranges by experience: 2 years ₹3–15 L, 4 years ₹4.1–20 L, 6 years ₹4.5–24.3 L; and by city: Bengaluru ₹4.5–28 L, Gurugram ₹5–25.2 L, Mumbai ₹4.6–25.2 L. AmbitionBox does not say whether these are base or total pay. Averages are not shown because they could not be read from our side.',
        sourceLabel: 'AmbitionBox salary profile pages',
        sourceUrl: abProfile('customer-success-manager'),
        asOf: 'Read Dec 23, 2026 (pages dated Jan–Mar 2025)',
      },
      {
        region: 'India: range by company, Customer Success Manager title (AmbitionBox)',
        tab: 'India · by company',
        currency: 'INR (₹, lakh per annum, lowest to highest typical salary)',
        rows: [
          {
            band: 'IBM (17 reports)',
            experience: '2–14 yrs · Jun 2025',
            value: '₹16.7–55.5 LPA',
            url: ab('ibm'),
          },
          {
            band: 'SAP (22 reports)',
            experience: '3–20 yrs · Mar 2025',
            value: '₹13.1–40 LPA',
            url: ab('sap'),
          },
          {
            band: 'Adobe (158 reports)',
            experience: '3–11 yrs · Feb 2025',
            value: '₹8.5–29.8 LPA',
            url: ab('adobe'),
          },
          {
            band: 'Cisco (18 reports)',
            experience: '5–14 yrs · Jul 2024',
            value: '₹12.3–29 LPA',
            url: ab('cisco'),
          },
          {
            band: 'Zscaler (45 reports)',
            experience: '2–10 yrs · Sep 2024',
            value: '₹8.3–25.5 LPA',
            url: ab('zscaler-softech'),
          },
          {
            band: 'HCLTech (41 reports)',
            experience: '5–13 yrs · May 2025',
            value: '₹5–19 LPA',
            url: ab('hcl-technologies'),
          },
          {
            band: 'Byju’s (49 reports)',
            experience: '2–6 yrs · Mar 2025',
            value: '₹4.8–12.1 LPA',
            url: ab('byjus'),
          },
          {
            band: 'Classplus (83 reports)',
            experience: '3–7 yrs · May 2025',
            value: '₹4.2–9 LPA',
            url: ab('classplus'),
          },
        ],
        note: 'Salary range on each company’s AmbitionBox page for the title Customer Success Manager, read 23 Dec 2026; only companies with 10 or more reports are shown, and the month beside the experience range is the page’s own “updated” date. The same title means different work: enterprise software CSMs at SAP, IBM and Adobe usually look after fewer, larger accounts than edtech CSMs.',
        sourceLabel: 'AmbitionBox company salary pages',
        sourceUrl: ab('adobe'),
        asOf: 'Read Dec 23, 2026',
      },
      {
        region: 'United States: base ranges on job posts (pay transparency)',
        tab: 'US · job posts',
        currency: 'USD ($ per year, base unless marked OTE)',
        rows: [
          {
            band: 'Salesforce, Customer Success Manager (San Francisco)',
            experience: 'California base hiring range',
            value: '$168,397–$244,200',
            url: 'https://themuse.com/jobs/salesforce/customer-success-manager-cb9ba0',
          },
          {
            band: 'Asana, Named CSM, Asana Gov (New York)',
            experience: 'Estimated base',
            value: '$160,000–$181,600',
            url: 'https://asana.com/jobs/apply/7523749',
          },
          {
            band: 'Atlassian, Customer Success Manager, DX (US zone A)',
            experience: 'Base for new hires; zones B and C lower',
            value: '$120,960–$157,920',
            url: 'https://www.atlassian.com/company/careers/details/26305',
          },
          {
            band: 'Asana, CSM (AI Success Architect), US remote',
            experience: 'Estimated base',
            value: '$116,800–$148,800',
            url: 'https://asana.com/jobs/apply/8349347',
          },
          {
            band: 'Zendesk, Customer Success Manager, Scaled (Austin)',
            experience: 'On-target earnings (OTE)',
            value: '$105,000–$157,000 OTE',
            url: 'https://themuse.com/jobs/zendesk/customer-success-manager-scaled',
          },
          {
            band: 'Datadog, Commercial CSM, Key Accounts (Boston)',
            experience: 'Estimated yearly salary',
            value: '$89,000–$118,000',
            url: 'https://careers.datadoghq.com/detail/7128703/',
          },
        ],
        note: 'Ranges printed on each job post (or the listing that copies it), read 23 Dec 2026. Posts say bonuses, commissions or equity may be added (Atlassian, Asana, Datadog, Salesforce). These are posted hiring ranges for single openings, not survey averages. Manager roles are posted higher.',
        sourceLabel: 'Company job posts',
        sourceUrl: 'https://www.atlassian.com/company/careers/details/26305',
        asOf: 'Read Dec 23, 2026',
      },
    ],
  },
  hiring: {
    title: 'Which customer success titles are most common in India',
    segments: true,
    intro:
      'One way to see where the jobs are: how many salaries AmbitionBox has collected for each customer success title in India. Customer Success Manager leads with about 9,100, far ahead of the junior titles (associate about 1,600, executive about 1,300).',
    companies: [
      { name: 'Customer Success Manager', count: 9100, segment: 'Mid level' },
      { name: 'Customer Success Associate', count: 1600, segment: 'Entry level' },
      { name: 'Customer Success Executive', count: 1300, segment: 'Entry level' },
      { name: 'Client Success Manager', count: 776, segment: 'Mid level' },
      { name: 'Customer Success Engineer', count: 587, segment: 'Technical' },
      { name: 'Customer Success Account Manager', count: 388, segment: 'Mid level' },
      { name: 'Senior Customer Success Executive', count: 270, segment: 'Entry to mid' },
    ],
    method:
      'Number of salaries shown on each AmbitionBox profile page (rounded by AmbitionBox, e.g. “9.1k”), read 23 Dec 2026; pages dated Jan–Mar 2025. This counts salary reports, not open jobs or new hires.',
    sourceLabel: 'AmbitionBox salary profile pages',
    sourceUrl: abProfile('customer-success-manager'),
    countLabel: 'salary reports',
    figureSub: 'Salaries reported on AmbitionBox for each title, India.',
    asOf: 'Read Dec 23, 2026',
  },
  questionGroups: [
    {
      id: 'why',
      title: 'About you and why customer success',
      blurb:
        'Short and specific: one customer you helped with a number, one reason this company, and nothing you cannot back up.',
      questions: [
        {
          q: 'Why do you want to work at HubSpot? (Asked at HubSpot, Customer Success Manager, per Glassdoor)',
          answer:
            'Tie three things together: the product, its customers and you. “HubSpot sells to growing businesses that need marketing, sales and service in one place, and a CSM there helps small teams get value fast. I have spent [two years] helping [type of customers] adopt [tool], and the part I enjoy is the first 90 days, when a customer either builds a habit or drifts.” Name one thing you used or read (the free CRM, the Academy courses, a recent product launch) so it is clear you looked.',
          lookFor:
            'Real knowledge of the product and its customers, and a believable link to the candidate’s own customer work.',
          criteria: [
            'Names something real about the product',
            'Knows who the customers are',
            'Links it to own experience',
            'Avoids generic praise',
          ],
          source: {
            label: 'Glassdoor, HubSpot CSM (Bengaluru)',
            url: 'https://www.glassdoor.co.uk/Interview/HubSpot-Interview-E227605-RVW98197823.htm',
          },
          reportedAt: 'Jun 2025',
        },
        {
          q: 'Take me through your background, what has led you to this moment in applying for a role with HubSpot? (Asked at HubSpot, Customer Success Manager, per Glassdoor)',
          answer:
            'Use 60–90 seconds and three beats. Past: the one thread through your jobs (“every role I have had has been about helping customers get results from software”). Proof: one customer outcome with a number (“at [company] I took 40 accounts from 60% to 85% active use, and 38 renewed”). Now: why this move (“I want to own the whole customer journey, not one part of it, at a company whose customers are the kind I know”). Stop there and let them ask.',
          lookFor: 'A clear, short story that leads to customer success, with one concrete result.',
          criteria: [
            'Under 90 seconds',
            'One thread across jobs',
            'One customer outcome with a number',
            'A reason for this move',
          ],
          source: {
            label: 'Glassdoor, HubSpot CSM (Sydney)',
            url: 'https://www.glassdoor.com.au/Interview/HubSpot-Interview-E227605-RVW49722851.htm',
          },
          reportedAt: 'Jul 2021',
        },
        {
          q: 'How would you measure your success in this role? (Asked at HubSpot, Customer Success Manager, per Glassdoor)',
          answer:
            'Answer with the customer’s results first, then the company’s. “For my customers: are they reaching the goals they bought the product for, and how fast (time to value, active use of the features that matter)? For the business: gross retention and renewals in my book, expansion, and health scores moving the right way. And one leading signal I would check weekly: accounts whose usage or sponsor changed.” Ask how they measure it; it tells you whether the role owns renewals.',
          lookFor:
            'Outcome metrics (retention, adoption, time to value) rather than activity counts, and a question back about how the team measures success.',
          criteria: [
            'Customer outcome first',
            'Names retention or NRR/GRR',
            'A leading indicator, not just lagging',
            'Asks how they measure it',
          ],
          source: {
            label: 'Glassdoor, HubSpot CSM',
            url: 'https://www.glassdoor.com/Interview/HubSpot-Interview-E227605-RVW74225261.htm',
          },
          reportedAt: 'Mar 2023 (interview Sep 2022)',
          round: 'First round',
        },
        {
          q: 'Why Customer Success at Intercom? What product are you a power user of and how do you know that you’re a power user? (Asked at Intercom, Customer Success Manager, per Glassdoor)',
          answer:
            'For the second part, pick a product you really use deeply and prove it with behaviour, not feelings: “Notion: I use databases with relations and filtered views to run my job search, I have built 6 templates other people copied, and I use keyboard shortcuts for most actions.” Then turn it into the CS lesson: “I became a power user because one template solved a real problem in week one. That is what I would look for with Intercom customers: the first workflow that makes them come back.”',
          lookFor:
            'Evidence of deep product use, an understanding of what makes users stick, and a link to how the candidate would drive adoption.',
          criteria: [
            'Specific product and features',
            'Proof by behaviour',
            'Explains what made them stick',
            'Links it to customer adoption',
          ],
          source: {
            label: 'Glassdoor, Intercom CSM (San Francisco)',
            url: 'https://www.glassdoor.co.nz/Interview/Intercom-Interview-E1035935-RVW28990442.htm',
          },
          reportedAt: 'Sep 2019',
          round: 'Video interview',
        },
        {
          q: 'How would you overcome your lack of industry experience to be effective? (Asked at Salesforce, Customer Success Manager, per Glassdoor; paraphrased into the second person)',
          answer:
            'Agree, then show a plan and a track record of learning fast. “You are right that I have not worked in [industry]. In my last role I moved into [new area] and was running customer reviews within six weeks, because I did three things: I read the customers’ own reports, I sat in on every call I could, and I asked each customer what a great year looks like for them. Here I would do the same, and I would lean on the account team for context in the first month.”',
          lookFor:
            'Honesty about the gap, a concrete learning plan and evidence the candidate has ramped quickly before.',
          criteria: [
            'Admits the gap',
            'A concrete 30-day learning plan',
            'Past example of ramping fast',
            'Uses the customer as a teacher',
          ],
          source: {
            label: 'Glassdoor, Salesforce CSM (Indianapolis)',
            url: 'https://www.glassdoor.ca/Interview/Salesforce-Interview-E11159-RVW16132289.htm',
          },
          reportedAt: 'Jul 2017',
        },
        {
          q: 'What is your experience dealing with C-level executives? (Asked at Okta, Customer Success Manager, per Glassdoor; typo fixed)',
          answer:
            'Give one example with an executive, what they cared about and what you did. “At [company], the COO of one of my largest accounts was our sponsor. She did not care about features; she cared about cutting onboarding time for her branch staff. I brought a one-page review every quarter: her goal, the number, one risk and one ask. When the renewal came, she argued for a two-year term internally.” If you have little executive experience, say so and describe how you would prepare: their goals, their language (money and risk), and short meetings.',
          lookFor:
            'Comfort with executives, talking in business outcomes and risk, and short, prepared meetings.',
          criteria: [
            'A real executive example',
            'Knows what the executive cared about',
            'Business language, not features',
            'A result tied to the relationship',
          ],
          source: {
            label: 'Glassdoor, Okta CSM',
            url: 'https://www.glassdoor.ie/Interview/Okta-Interview-E444756-RVW25544735.htm',
          },
          reportedAt: 'Apr 2019',
          round: 'Recruiter phone screen',
        },
        {
          q: 'Tell me about a time you were curious? Why did you opt to suggest this set of Stripe products instead of others? (Asked at Stripe, Customer Success Manager, per Glassdoor; the second part is about the take-home task)',
          answer:
            'For curiosity, pick a time you asked a question nobody asked and it changed something: “A customer’s usage looked healthy, but I wondered why only one region was active. I asked, found the other two regions had been told to wait for a contract change, and got them live a quarter earlier.” For the product choice, defend it from the customer’s goal: what they want (for example, launching in a new country and cutting failed payments), which products serve that, what you left out and why (cost, effort, not needed yet), and what you would add next year.',
          lookFor:
            'Genuine curiosity that led to a result, and product recommendations reasoned from the customer’s goals, with trade-offs.',
          criteria: [
            'A question that changed something',
            'Recommendation tied to the customer’s goal',
            'Says what was left out and why',
            'A next step for later',
          ],
          source: {
            label: 'Glassdoor, Stripe CSM (Chicago)',
            url: 'https://www.glassdoor.co.in/Interview/Stripe-Interview-E671932-RVW102679130.htm',
          },
          reportedAt: 'Feb 2026',
          round: 'Final, after a take-home',
        },
        {
          q: 'About your current job, highlights, customer wins. (Asked at Freshworks, Customer Success Manager, per AmbitionBox)',
          answer:
            'Prepare two customer wins in the same shape: the customer and their problem, what you did, the result with a number, and what you learned. One should be a save (an account at risk that stayed), one a growth story (adoption or an upgrade). Keep each under two minutes. For example: “A 200-seat retailer had 30% of agents logging in after go-live. I ran role-based training and set up two automations their team leads had asked for; in eight weeks active use was 80% and they added 50 seats at renewal.”',
          lookFor: 'Concrete customer outcomes with numbers, and the candidate’s own part in them.',
          criteria: [
            'Two prepared wins',
            'Problem, action, result',
            'A number in each',
            'Clear about own role',
          ],
          source: {
            label: 'AmbitionBox, Freshworks CSM interviews',
            url: abInt('freshworks'),
          },
          reportedAt: 'Mar 2024',
          round: 'Round 2, one-on-one',
        },
      ],
    },
    {
      id: 'adoption',
      title: 'Onboarding, adoption and value',
      blurb:
        'The first 90 days decide most renewals. Show you can find the customer’s goal, get them live fast and prove the value.',
      questions: [
        {
          q: 'How do you get a customer to adopt a cloud service? (Asked at Okta, Customer Success Manager, per Glassdoor)',
          answer:
            'Use a short sequence. (1) Find the goal they bought it for and agree one measurable outcome (for an identity product: “all 2,000 staff log in with single sign-on by March”). (2) Find the people: an executive sponsor, a project owner and the champions in each team. (3) Get one workflow live quickly so people see value in week one or two. (4) Train by role, not by feature list. (5) Watch usage data weekly and follow up on teams that lag. (6) Show the result in the quarterly review and pick the next use case.',
          lookFor:
            'A structured adoption plan tied to the customer’s goal, with people, quick wins and usage tracking.',
          criteria: [
            'Starts from the customer’s goal',
            'Names sponsor and champions',
            'A quick first win',
            'Tracks usage and follows up',
          ],
          source: {
            label: 'Glassdoor, Okta CSM (Raleigh)',
            url: 'https://www.glassdoor.co.nz/Interview/Okta-Interview-E444756-RVW66434410.htm',
          },
          reportedAt: 'Jul 2022',
        },
        {
          q: 'If you could only ask three questions for a new customer implementation project, what would you ask and why? (Asked at Intercom, Customer Success Manager, per Glassdoor)',
          answer:
            'One good set: (1) “What has to be true in 90 days for this purchase to be a success, and how will you measure it?” (the goal and the metric). (2) “Who decides, who does the work, and who will use it every day?” (sponsor, owner, users). (3) “What could stop this going live: other projects, data, security reviews, people?” (risks). Explain why each matters: without the goal you cannot prove value; without the people nothing moves; without the risks you are surprised in week six.',
          lookFor:
            'Questions about the goal, the people and the risks, with a clear reason for each.',
          criteria: [
            'Goal and success metric',
            'Sponsor, owner and users',
            'Risks and blockers',
            'Explains why each matters',
          ],
          source: {
            label: 'Glassdoor, Intercom CSM (San Francisco)',
            url: 'https://www.glassdoor.co.nz/Interview/Intercom-Interview-E1035935-RVW28990442.htm',
          },
          reportedAt: 'Sep 2019',
        },
        {
          q: 'Explain our product to a nontechnical audience. (Asked at Intercom, Customer Success Manager, per Glassdoor)',
          answer:
            'Use the problem, the product in one sentence, and an everyday example. For Intercom: “When customers have a question on your website or app, they want an answer now, not an email in two days. Intercom puts a chat window in your product, answers the common questions automatically and passes the rest to your team with the customer’s history attached. It is like a front desk that never closes and remembers everyone.” Avoid jargon (omnichannel, workflows, tickets) until they ask.',
          lookFor:
            'A clear, jargon-free explanation built on the customer’s problem, with an everyday comparison.',
          criteria: [
            'Starts with the problem',
            'One-sentence description',
            'An everyday comparison',
            'No jargon',
          ],
          source: {
            label: 'Glassdoor, Intercom CSM (San Francisco)',
            url: 'https://www.glassdoor.co.nz/Interview/Intercom-Interview-E1035935-RVW28990442.htm',
          },
          reportedAt: 'Sep 2019',
        },
        {
          q: 'Describe inbound marketing and how it helps businesses. (Asked at HubSpot, Customer Success Manager, per Glassdoor)',
          answer:
            'Inbound marketing means attracting customers with useful content and experiences (blog posts, guides, search, social, free tools) so they come to you, instead of interrupting them with cold ads and calls. It helps because people who find you while looking for an answer are already interested, the content keeps working after it is published, and you can follow each visitor from first visit to customer in a CRM. Give one example: a small accounting firm that writes GST guides, captures emails with a free checklist and turns readers into clients.',
          lookFor:
            'A correct definition, why it works, and an example tied to the customers HubSpot serves.',
          criteria: [
            'Correct definition',
            'Contrasts with interruption marketing',
            'Why it works',
            'A concrete small-business example',
          ],
          source: {
            label: 'Glassdoor, HubSpot CSM (Dublin)',
            url: 'https://www.glassdoor.co.in/Interview/HubSpot-Interview-E227605-RVW100645665.htm',
          },
          reportedAt: 'Oct 2025',
        },
        {
          q: 'What can a customer gain from using Salesforce? What is their ROI? (Asked at Salesforce, Customer Success Manager, per Glassdoor)',
          answer:
            'Talk about outcomes and how you would measure them for a specific customer. Gains: one view of every customer, less time on manual updates and reports, better forecasts, faster service. ROI = (value gained − cost) ÷ cost. For a 50-rep sales team: if the CRM saves each rep 3 hours a week of admin at ₹800 an hour, that is 50 × 3 × 48 weeks × ₹800 = ₹57.6 lakh a year, before any extra deals. Compare that with licences and setup. Then say you would agree the measures with the customer at kickoff, not at renewal.',
          lookFor:
            'Business outcomes, a simple ROI method with numbers, and measuring it with the customer from the start.',
          criteria: [
            'Outcomes, not features',
            'Correct ROI formula',
            'A worked number',
            'Agrees measures at kickoff',
          ],
          source: {
            label: 'Glassdoor, Salesforce CSM (New York)',
            url: 'https://www.glassdoor.com/Interview/Salesforce-Interview-E11159-RVW15949654.htm',
          },
          reportedAt: 'Jul 2017',
        },
        {
          q: 'How can I measure the ROI? (Asked at Zendesk, Customer Success Manager, per Glassdoor)',
          answer:
            'The reviewer’s tip for the case round was to study Zendesk’s published customer stories and work out the potential ROI. Pick the customer’s main goal and a before-and-after measure: tickets solved per agent, first response time, share of questions answered by self-service. Turn it into money: for example, 20% of 10,000 monthly tickets moved to the help centre at ₹60 per ticket saves ₹1.2 lakh a month. Compare with the cost, and show it in every business review so the renewal is about proof, not price.',
          lookFor:
            'A before-and-after measure tied to the customer’s goal, turned into money, and used in reviews.',
          criteria: [
            'Before-and-after baseline',
            'Tied to the customer’s goal',
            'Converts to money',
            'Used at reviews and renewal',
          ],
          source: {
            label: 'Glassdoor, Zendesk CSM (Düsseldorf)',
            url: 'https://www.glassdoor.ie/Interview/Zendesk-Interview-E360923-RVW83034045.htm',
          },
          reportedAt: 'Jan 2024',
          round: 'Case study',
        },
      ],
    },
    {
      id: 'retention',
      title: 'Churn, renewals and growth',
      blurb:
        'Retention is the number most CSMs are judged on. Show you spot risk early, act on it, and know the maths of NRR and GRR.',
      questions: [
        {
          q: 'How would you hold a customer accountable despite a new point of contact with a preferred system? (Asked at HubSpot, Customer Success Manager, per Glassdoor; typo fixed)',
          answer:
            'Treat a new contact who prefers another tool as a churn risk and act in the first two weeks. Meet them early and listen: what worked in their old system, what they need to show their boss. Re-sell the original goal with evidence: the success plan the company agreed, the results so far, the cost and disruption of switching. Find what they would gain personally from staying and give them a quick win. Keep the executive sponsor informed. If there are real gaps, take them to product and agree a plan in writing.',
          lookFor:
            'Seeing a contact change as a risk, rebuilding the relationship fast, and using the agreed goals and evidence to keep the account on track.',
          criteria: [
            'Treats it as churn risk',
            'Meets and listens early',
            'Uses the success plan and results',
            'Keeps the sponsor involved',
          ],
          source: {
            label: 'Glassdoor, HubSpot CSM (Berlin; a review shown on this page)',
            url: 'https://www.glassdoor.co.in/Interview/HubSpot-Interview-E227605-RVW81825356.htm',
          },
          reportedAt: 'Jul 2026',
        },
        {
          q: 'How would you prevent churn? (Asked at Atlassian, Customer Advocate role, per Glassdoor)',
          answer:
            'Churn is usually decided months before the renewal date, so prevent it with early signals and a routine. Signals: usage falling, the sponsor or champion leaving, many or angry support tickets, unpaid invoices, a merger, silence. Routine: a health score you check weekly, a success plan with the customer’s goals, a business review every quarter, and a renewal plan 90–120 days out. When an account turns red, call within days, find the real cause, agree a recovery plan with dates and bring in product or support as needed. (This report was for a customer advocate role, a nearby job.)',
          lookFor:
            'Knowing the early warning signs, a regular routine and fast action when an account turns red.',
          criteria: [
            'Names early warning signals',
            'Health score and reviews',
            'Renewal plan well ahead',
            'Fast recovery plan when red',
          ],
          source: {
            label: 'Glassdoor, Atlassian Customer Advocate (Amsterdam)',
            url: 'https://www.glassdoor.co.uk/Interview/Atlassian-Interview-E115699-RVW96268685.htm',
          },
          reportedAt: 'Mar 2025',
        },
        {
          q: 'Tell me about your experience of upsell and cross-sell. (Asked at Adobe, Customer Success Manager, per AmbitionBox)',
          answer:
            'Show that growth came from value, not pushing. “I upsell only when the customer has a goal the product can serve better. At [company], a customer using us for one team hit their goals in two quarters; in the review I showed the result and asked which other team had the same problem. We ran a pilot with their finance team and they added 120 seats, about ₹18 lakh ARR. I found the opportunity and the sales rep closed it.” Be clear about who closes: in many companies the CSM finds and the account executive sells.',
          lookFor:
            'Expansion that follows proven value, a concrete example with a number, and clarity on the hand-off to sales.',
          criteria: [
            'Growth follows proven value',
            'A concrete example with a number',
            'Clear CSM vs sales roles',
            'No pushy selling',
          ],
          source: {
            label: 'AmbitionBox, Adobe CSM interviews',
            url: abInt('adobe'),
          },
          reportedAt: 'Mar 2024',
          round: 'HR',
        },
        {
          q: 'Practice question (ours, not reported): Your book started the year at ₹10 crore ARR. Customers added ₹1.5 crore in upgrades, cut ₹0.5 crore by reducing seats, and ₹1 crore churned. What are your NRR and GRR?',
          answer:
            'Net revenue retention (NRR) = (start + expansion − contraction − churn) ÷ start = (10 + 1.5 − 0.5 − 1) ÷ 10 = 10 ÷ 10 = 100%. Gross revenue retention (GRR) = (start − contraction − churn) ÷ start = (10 − 0.5 − 1) ÷ 10 = 8.5 ÷ 10 = 85%. GRR leaves out upgrades, so it can never be above 100% (definitions from Gainsight’s glossary). Then interpret: “Upgrades hid a churn problem; GRR of 85% is below the roughly 90% median Gainsight cites from the KBCM and Sapphire 2024 survey of private SaaS companies, so I would look at why ₹1.5 crore was lost before celebrating 100% NRR.” New customers never count in either number.',
          lookFor:
            'Correct formulas and arithmetic, knowing that GRR excludes expansion and new customers count in neither, and a sensible reading of the result.',
          criteria: [
            'NRR = 100%',
            'GRR = 85%',
            'Explains GRR excludes upgrades',
            'Interprets the gap',
          ],
          source: {
            label:
              'Practice question written by Auto Interview AI; definitions: Gainsight glossary',
            url: GAINSIGHT_NRR,
          },
        },
        {
          q: 'Practice question (ours, not reported): How would you build a customer health score for our product?',
          answer:
            'Start from what predicts renewal, not what is easy to count. Pick 4–5 signals: product use (weekly active users against seats bought, use of the features that deliver the main outcome), outcomes (progress against the success plan), relationship (sponsor engaged, last executive meeting), support (number and severity of tickets), and commercial (late payments, budget news). Weight them, score each account green, amber or red, and test the score against last year’s renewals and churns: did red accounts actually churn more? Revisit the weights every quarter, and never let a green score replace a conversation.',
          lookFor:
            'Signals that predict renewal, a simple weighting, and checking the score against real past outcomes.',
          criteria: [
            'Usage, outcome, relationship, support signals',
            'Simple weighting and colours',
            'Tests against past churn',
            'Reviews it regularly',
          ],
          source: { label: 'Practice question written by Auto Interview AI' },
        },
        {
          q: 'Practice question (ours, not reported): Ninety days before renewal, your customer’s new finance head asks for a 20% discount or they will look at competitors. What do you do?',
          answer:
            'Do not answer the price first; find out what is behind it. (1) Ask questions: is it budget pressure, a competitor quote, or doubt about value? Who decides? (2) Rebuild the value case with their own numbers: the goals in the success plan, what was achieved, usage, and what switching would cost them in time and risk. (3) Bring your account executive or renewals owner in early and agree what you can offer. (4) If you give something, trade it: a longer term, more seats, a case study or a reference, rather than a free cut. (5) If the value really is not there, say what you will fix and by when. Write the outcome down and tell your manager early, not in the last week.',
          lookFor:
            'Finding the real reason behind the ask, defending value with evidence, involving the renewal owner, and trading rather than giving discounts.',
          criteria: [
            'Asks why before talking price',
            'Value case with the customer’s numbers',
            'Involves the renewal owner early',
            'Trades, does not just discount',
          ],
          source: { label: 'Practice question written by Auto Interview AI' },
        },
      ],
    },
    {
      id: 'metrics',
      title: 'Your book, your KPIs and your process',
      blurb:
        'Interviewers ask for numbers: how many accounts, how much ARR, which KPIs. Know yours before the call.',
      questions: [
        {
          q: 'What were your KPIs for your last job? What was the ARR for your last book of business? (Asked at Zendesk, Customer Success Manager, per Glassdoor)',
          answer:
            'Answer with exact numbers and the result against target. “I managed 38 mid-market accounts worth about $2.4M ARR. My KPIs were gross retention (target 90%, I delivered 93%), net retention (target 105%, I delivered 110%), onboarding completed within 45 days, and quarterly business reviews with every account over $50k.” If your company did not track ARR per CSM, say what you did own (number of accounts, renewals handled, CSAT) and estimate the book size honestly.',
          lookFor:
            'Exact book size, KPIs with targets and results, and honesty where numbers were not tracked.',
          criteria: [
            'Number of accounts and ARR',
            'KPIs named with targets',
            'Results against target',
            'Honest about estimates',
          ],
          source: {
            label: 'Glassdoor, Zendesk CSM (San Francisco)',
            url: 'https://www.glassdoor.co.uk/Interview/Zendesk-Interview-E360923-RVW85375140.htm',
          },
          reportedAt: 'Mar 2024',
          round: 'HR screen',
        },
        {
          q: 'Describe your current KPIs. Customer base managed. ARR of those accounts. (Asked at Freshworks, Customer Success Manager, per AmbitionBox; three questions from one review, joined here)',
          answer:
            'Same preparation as the Zendesk question, in India terms: “I handle 60 SMB and mid-market accounts, about ₹4.5 crore ARR. I am measured on gross retention, renewals on time, product adoption (active agents against licences) and CSAT. Last year I renewed 54 of 60, and expansion took net retention to 106%.” Add one thing you changed in how you work, such as a usage alert or an onboarding checklist, because it shows you improve the process, not just run it.',
          lookFor: 'A clear picture of the book (count, ARR, segment) and the KPIs with results.',
          criteria: [
            'Account count and segment',
            'ARR in ₹ or $',
            'KPIs with results',
            'One process improvement',
          ],
          source: {
            label: 'AmbitionBox, Freshworks CSM interviews',
            url: abInt('freshworks'),
          },
          reportedAt: 'Mar 2024',
          round: 'Round 2, one-on-one',
        },
        {
          q: 'Describe your current customer success process with customers. (Asked at Gong, Customer Success Manager, per Glassdoor)',
          answer:
            'Walk through the lifecycle in stages with what happens and what you measure at each. Handover from sales (goals and promises written down) → kickoff (success plan, sponsor, dates) → onboarding (first workflow live, target date) → adoption (usage reviews, training by role) → quarterly business reviews (results against goals, next goals) → renewal (plan 90–120 days out) → expansion (new teams or products). Add how you run the book: segment accounts by size and health, spend most time on large and at-risk ones, and use automated emails for the rest.',
          lookFor:
            'A clear end-to-end process with metrics at each stage and a way to prioritise across the book.',
          criteria: [
            'Stages from handover to renewal',
            'A measure for each stage',
            'Prioritises by size and health',
            'Mentions scaled or automated touches',
          ],
          source: {
            label: 'Glassdoor, Gong CSM',
            url: 'https://www.glassdoor.co.uk/Interview/Gong-Interview-E1722176-RVW25068286.htm',
          },
          reportedAt: 'Mar 2019',
        },
        {
          q: 'What was the average deal size of deals you have closed before? (Asked at Datadog, Customer Success Manager, per Glassdoor)',
          answer:
            'Give the honest number and the context: “Renewals in my book averaged about $35k ACV; the expansions I sourced averaged $12k, and the largest was $80k.” If you have not closed deals yourself, say what you did contribute (“I identified the opportunity and built the business case; the account executive closed it”) and give the size of those deals. Datadog asks because its CSMs work close to revenue; show you are comfortable talking money.',
          lookFor:
            'Comfort with commercial numbers, honesty about the candidate’s role in deals, and context for the figure.',
          criteria: [
            'A clear number',
            'Renewal vs expansion split',
            'Honest about own role',
            'Comfortable with revenue talk',
          ],
          source: {
            label: 'Glassdoor, Datadog CSM (Singapore)',
            url: 'https://www.glassdoor.com/Interview/Datadog-Interview-RVW86055245.htm',
          },
          reportedAt: 'Apr 2024',
        },
        {
          q: 'Describe a customer or sale you are most proud of. (Asked at Datadog, Customer Success Manager, per Glassdoor)',
          answer:
            'Pick a story with a hard start and a measurable end. Situation: the account and why it was at risk or stuck. Task: what you owned. Action: two or three specific things you did (not “we”). Result: retention, usage or revenue with numbers, plus what the customer said. For example: a customer threatening to leave after a failed rollout, a recovery plan with weekly calls and two fixes from product, renewed for two years with 30% more licences. End with what you now do differently.',
          lookFor:
            'A specific STAR story with the candidate’s own actions and a measurable result.',
          criteria: [
            'Clear situation and stakes',
            'Own actions, not “we”',
            'Measurable result',
            'A lesson learned',
          ],
          source: {
            label: 'Glassdoor, Datadog CSM (Denver)',
            url: 'https://www.glassdoor.com/Interview/Datadog-Interview-RVW84454874.htm',
          },
          reportedAt: 'Feb 2024',
        },
        {
          q: 'What is your best achievement in the past 3 years, the one you are most proud of? (Asked at Atlassian, Customer Success Manager, per Glassdoor)',
          answer:
            'Choose a customer achievement if you can, because it is the job. Keep it to two minutes and quantify it. If your best achievement is not about customers, link it: “I built our first onboarding playbook from scratch; new customers went live in 3 weeks instead of 7, and every CSM on the team now uses it.” Mention why it mattered to you, briefly, so they hear what motivates you.',
          lookFor:
            'A recent, quantified achievement relevant to customer success, and a glimpse of motivation.',
          criteria: [
            'Within the last three years',
            'Quantified result',
            'Relevant to customers',
            'Says why it mattered',
          ],
          source: {
            label: 'Glassdoor, Atlassian CSM',
            url: 'https://www.glassdoor.co.in/Interview/Atlassian-Interview-E115699-RVW55747875.htm',
          },
          reportedAt: 'Nov 2021 (interview Sep 2019)',
        },
      ],
    },
    {
      id: 'difficult',
      title: 'Escalations and difficult customers',
      blurb:
        'A common question in the reports we read. Stay calm, own the communication, fix the cause and protect the relationship.',
      questions: [
        {
          q: 'How do you approach a customer that has a bad reaction with support? (Asked at Microsoft, CSAM, per Glassdoor)',
          answer:
            'Listen first, then own the follow-through even though support made the mistake. Call them, let them explain fully, and repeat back what went wrong and what it cost them. Do not blame the support team. Check the ticket history yourself, get the right engineer or manager on it, and give the customer one owner (you), a plan and a date for the next update. After it is fixed, review what caused it with support and tell the customer what will change. In the next business review, show the support numbers honestly.',
          lookFor:
            'Empathy, ownership without blaming colleagues, a clear plan with dates and fixing the root cause.',
          criteria: [
            'Listens and acknowledges',
            'No blaming support',
            'One owner, a plan, dates',
            'Fixes the root cause',
          ],
          source: {
            label: 'Glassdoor, Microsoft CSAM (a later review shown on this page)',
            url: 'https://www.glassdoor.ca/Interview/Microsoft-Interview-E1651-RVW88693487.htm',
          },
          reportedAt: 'Oct 2026',
        },
        {
          q: 'How would you manage a customer escalation? (Asked at Zendesk, Customer Success Manager, per Glassdoor)',
          answer:
            'Use a clear sequence. (1) Respond fast and acknowledge: same day, a call if possible. (2) Get the facts: what happened, who is affected, how bad, since when. (3) Assemble the internal team (support, engineering, product, account executive) and agree one owner. (4) Agree a plan and an update rhythm with the customer, and keep it even when there is no news. (5) Fix and confirm with the customer that it is fixed. (6) Hold a short review: cause, what changes, and how you rebuild trust, such as an executive call or a credit if your company offers one.',
          lookFor: 'Speed, structure, one owner, regular updates and a review afterwards.',
          criteria: [
            'Fast acknowledgement',
            'Facts before promises',
            'Internal team and one owner',
            'Update rhythm and post-review',
          ],
          source: {
            label: 'Glassdoor, Zendesk CSM (London)',
            url: 'https://www.glassdoor.com/Interview/Zendesk-Interview-E360923-RVW80655793.htm',
          },
          reportedAt: 'Oct 2023',
        },
        {
          q: 'How do you handle a customer who is experiencing an outage? (Asked at Okta, Customer Success Manager, per Glassdoor)',
          answer:
            'During the outage your job is information and calm, not fixing servers. Confirm the incident with your engineering or status team, tell the customer what you know, what you do not know and when the next update will come (for example every 30 minutes), and keep to it. Help with workarounds. Escalate if their business impact is severe. Afterwards, share the root-cause report, explain what will stop it happening again, and check in with the sponsor a week later, because trust is rebuilt after the outage, not during it.',
          lookFor:
            'Honest, regular communication during the incident, and follow-up with the root cause and prevention.',
          criteria: [
            'Confirms facts internally',
            'Regular, honest updates',
            'Workarounds and escalation',
            'Root-cause follow-up',
          ],
          source: {
            label: 'Glassdoor, Okta CSM (Raleigh)',
            url: 'https://www.glassdoor.co.nz/Interview/Okta-Interview-E444756-RVW66434410.htm',
          },
          reportedAt: 'Jul 2022',
        },
        {
          q: 'What is an example of a difficult customer interaction you’ve had, and how did you resolve it? (Asked at Asana, Customer Success Manager, per Glassdoor)',
          answer:
            'Pick a real one where you were tested, not a mild complaint. Situation: who, what made it difficult (angry, unfair, threatening to leave). Action: how you stayed calm, listened, separated the person from the problem, said no to what you could not do and offered what you could. Result: what happened to the account, with a number if possible. Lesson: one thing you now do earlier. Keep the customer’s dignity in the story; interviewers notice if you mock them.',
          lookFor:
            'A real, hard example, calm handling, clear limits and a good outcome or lesson.',
          criteria: [
            'A genuinely hard case',
            'Calm and respectful',
            'Clear about what could not be done',
            'Outcome and lesson',
          ],
          source: {
            label: 'Glassdoor, Asana CSM',
            url: 'https://www.glassdoor.co.in/Interview/Asana-Interview-E567443-RVW44616747.htm',
          },
          reportedAt: 'Mar 2021',
        },
        {
          q: 'How do you deal in high stress, fast paced environments? (Asked at Gainsight, Enterprise Customer Success Manager, per Glassdoor)',
          answer:
            'Show a method and an example. Method: triage by customer impact and renewal date, block time for the few accounts that matter most this week, write everything down so nothing depends on memory, and ask for help early. Example: “In my last quarter I had 14 renewals and two escalations at once. I listed them by ARR and risk, handed two low-risk renewals to automated reminders with a check-in, and spent mornings on the escalations. All 14 renewed.” Avoid saying you never feel stress.',
          lookFor:
            'A clear prioritisation method, a real example and healthy habits rather than claims of being unaffected.',
          criteria: [
            'Prioritises by impact',
            'Writes things down',
            'Real example with outcome',
            'Asks for help early',
          ],
          source: {
            label: 'Glassdoor, Gainsight Enterprise CSM - PX',
            url: 'https://www.glassdoor.co.uk/Interview/Gainsight-Interview-E711880-RVW54277765.htm',
          },
          reportedAt: 'Oct 2021',
        },
        {
          q: 'Describe a situation when you were able to display your integrity in your project. (Asked at Adobe, Customer Success Manager, per AmbitionBox; the text is cut on the page, and the rest concerns a customer who accidentally shared credit-card details)',
          answer:
            'For the card case: do not use, copy or forward the details. Tell the customer straight away that they shared sensitive data, delete it from the chat or email where you can, and follow your company’s security process (usually reporting it to the security or privacy team). Suggest they contact their bank if the details were exposed in a shared channel. Then give a story of your own: a time you told a customer the truth when it cost you something, such as admitting a feature would not meet their need before they bought more seats.',
          lookFor:
            'Correct handling of sensitive data, following process, and a personal example of honesty with a cost.',
          criteria: [
            'Does not use or keep the data',
            'Tells the customer',
            'Follows the security process',
            'A personal honesty example',
          ],
          source: {
            label: 'AmbitionBox, Adobe CSM interviews',
            url: abInt('adobe'),
          },
          reportedAt: 'Before Feb 2021',
          round: 'HR',
        },
        {
          q: 'Describe a time you added value for a customer. (Asked at Datadog, Customer Success Manager, per Glassdoor)',
          answer:
            'Pick value the customer did not ask for but noticed. “While reviewing a customer’s usage I saw they were paying for alerts nobody acted on; their on-call engineers were ignoring 70% of them. I proposed a clean-up session, we cut alerts by half and set up two dashboards their VP wanted. Their incident response time fell, and the VP mentioned it in the renewal call.” Show that you looked at their data and their goals, not just answered requests.',
          lookFor: 'Proactive value based on the customer’s data or goals, with a visible result.',
          criteria: [
            'Proactive, not requested',
            'Based on data or goals',
            'Measurable result',
            'Customer noticed it',
          ],
          source: {
            label: 'Glassdoor, Datadog CSM (Denver)',
            url: 'https://www.glassdoor.com/Interview/Datadog-Interview-RVW87386229.htm',
          },
          reportedAt: 'May 2024',
        },
        {
          q: 'Tell me about a time where you went above and beyond for a customer. (Asked at HubSpot, Customer Success Manager, per Glassdoor)',
          answer:
            'Choose a story where the extra effort was smart, not just long hours: you saw a problem early, did something outside your job description and it changed the result. Give the numbers and what the customer did afterwards (renewed, referred another company, spoke at an event). Close with how you made it repeatable, for example turning a one-off fix into a guide for other customers.',
          lookFor:
            'Initiative beyond the job description, a measurable effect, and turning it into something repeatable.',
          criteria: [
            'Beyond the job description',
            'Smart effort, not just hours',
            'Measurable effect',
            'Made repeatable',
          ],
          source: {
            label: 'Glassdoor, HubSpot CSM (Sydney)',
            url: 'https://www.glassdoor.com.au/Interview/HubSpot-Interview-E227605-RVW49722851.htm',
          },
          reportedAt: 'Jul 2021',
        },
        {
          q: 'Describe how you manage difficult interactions with customers. (Asked at Amazon, Customer Success Manager, per Glassdoor)',
          answer:
            'Give your method in four steps, then a short example. Listen without interrupting and name the feeling (“I can hear this has cost your team a week”). Restate the problem and check you have it right. Say what you will do and by when, and what you cannot do and why. Follow up before the deadline. At Amazon, link it to a leadership principle such as Customer Obsession or Earn Trust, and use a STAR story with data.',
          lookFor:
            'A repeatable method, clear commitments and an example; at Amazon, a link to the leadership principles.',
          criteria: [
            'Listens and acknowledges',
            'Restates the problem',
            'Clear commitments and limits',
            'Follows up early',
          ],
          source: {
            label: 'Glassdoor, Amazon CSM (Santa Monica)',
            url: 'https://www.glassdoor.co.in/Interview/Amazon-Interview-E6036-RVW93470462.htm',
          },
          reportedAt: 'Dec 2024',
        },
      ],
    },
    {
      id: 'trust',
      title: 'Trust, executives and working with other teams',
      blurb:
        'CSMs win by being trusted by the customer and by their own sales, product and support teams.',
      questions: [
        {
          q: 'How do you build trust? (Asked at Salesforce, Customer Success Manager, per Glassdoor)',
          answer:
            'Trust comes from doing what you say, telling the truth early, and caring about their result. Be specific: “I send a written summary within a day of every meeting, with owners and dates, and I keep my dates. When something will slip, I tell them before they find out. And I sometimes advise against buying more when it would not help them.” Add an example where honesty kept an account, such as telling a customer a feature was a year away so they could plan around it.',
          lookFor:
            'Concrete behaviours (follow-through, early bad news, honest advice) and an example.',
          criteria: [
            'Does what they say',
            'Bad news early',
            'Honest even when it costs',
            'A concrete example',
          ],
          source: {
            label: 'Glassdoor, Salesforce CSM (Atlanta)',
            url: 'https://clear.glassdoor.nl/Interview/Salesforce-Interview-E11159-RVW92595592.htm',
          },
          reportedAt: 'Nov 2024',
        },
        {
          q: 'How do you build trust and long-term relationships with clients? (Asked at monday.com, Customer Success Manager, per Glassdoor)',
          answer:
            'Add the long-term part to the Salesforce answer: relationships with more than one person (sponsor, owner, users, finance), so the account survives when your contact leaves; regular reviews tied to their goals, not just product updates; and helping their career, for example giving your champion the numbers they need to look good in their own review. Mention how you keep in touch between meetings without spamming: a useful tip, a relevant customer story, an early look at a feature they asked for.',
          lookFor:
            'Several relationships in each account, reviews tied to goals, and helping the champion succeed.',
          criteria: [
            'Multiple contacts per account',
            'Reviews tied to their goals',
            'Helps the champion succeed',
            'Useful touches between meetings',
          ],
          source: {
            label: 'Glassdoor, monday.com CSM (New York)',
            url: 'https://www.glassdoor.co.in/Interview/monday-com-Interview-E725019-RVW101584493.htm',
          },
          reportedAt: 'Dec 2025',
        },
        {
          q: 'Describe your experience acting as a trusted advisor and voice of the customer internally. (Asked at Zendesk, Customer Success Executive, per Glassdoor)',
          answer:
            'Two sides. Trusted advisor: a time the customer asked your advice on how to run their process, not just the product. Voice of the customer: a time you brought customer feedback to product with evidence and it changed something. “Eight of my accounts were exporting data to spreadsheets every week to build one report. I collected examples, sized it (₹1.4 crore ARR affected) and took it to the product manager. It went on the roadmap and shipped two quarters later; I told each customer personally.”',
          lookFor:
            'Advice beyond the product, feedback to product backed by evidence and size, and closing the loop with customers.',
          criteria: [
            'Advice beyond the product',
            'Feedback with evidence',
            'Sized the impact',
            'Closed the loop with customers',
          ],
          source: {
            label: 'Glassdoor, Zendesk Customer Success Executive',
            url: 'https://www.glassdoor.com/Interview/Zendesk-Interview-E360923-RVW75901001.htm',
          },
          reportedAt: 'Apr 2023',
          round: 'Hiring manager (Zoom)',
        },
        {
          q: 'Tell me about how you work with sales. (Asked at Asana, Customer Success Manager, per Glassdoor)',
          answer:
            'Cover the three hand-offs. Sales to CS: you join late-stage calls on big deals and get the customer’s goals and promises in writing before kickoff. CS to sales: you pass expansion opportunities with context (who, what problem, size) and join the call. Renewals: agree who owns what 120 days out. Give an example of fixing friction: “Reps were promising integrations we did not have; I set up a short handover form and a monthly review with the sales manager, and onboarding escalations fell.”',
          lookFor:
            'Clear hand-offs both ways, shared ownership of renewals and an example of improving the relationship.',
          criteria: [
            'Sales-to-CS handover',
            'CS-to-sales expansion leads',
            'Renewal ownership agreed',
            'Example of fixing friction',
          ],
          source: {
            label: 'Glassdoor, Asana CSM',
            url: 'https://www.glassdoor.co.in/Interview/Asana-Interview-E567443-RVW48875197.htm',
          },
          reportedAt: 'Jun 2021',
        },
        {
          q: 'Tell me about a time you had to give someone feedback. (Asked at Gainsight, Customer Experience team, per Glassdoor)',
          answer:
            'Use a specific case and a simple method: private, soon after the event, about the behaviour and its effect, not the person, and ending with an agreed change. “A colleague’s handovers to me were missing the customer’s goals, so two kickoffs started cold. I asked for 15 minutes, showed the two examples and how they affected the customer, and asked how we could fix it. We agreed a five-line template; the next handovers were complete.” Mention how you take feedback too.',
          lookFor:
            'Timely, private, specific feedback focused on behaviour and impact, with a result.',
          criteria: [
            'Private and timely',
            'Behaviour and impact',
            'Agreed change',
            'Result afterwards',
          ],
          source: {
            label: 'Glassdoor, Gainsight (Customer Experience)',
            url: 'https://www.glassdoor.co.in/Interview/Gainsight-Interview-E711880-RVW62190413.htm',
          },
          reportedAt: 'Apr 2022',
        },
        {
          q: 'Which type of customers are you most experienced with? (Asked at monday.com, Customer Success Manager, per Glassdoor)',
          answer:
            'Be precise: segment (SMB, mid-market, enterprise), industry, region, the roles you dealt with and the deal sizes. “Mostly mid-market companies of 200–2,000 staff in retail and logistics in India and the Middle East, with operations heads as sponsors and ACVs of ₹8–40 lakh.” Then connect it to their customers and be honest about gaps: “monday.com also serves enterprise teams; I have handled three enterprise accounts and would want to learn your enterprise playbook.”',
          lookFor:
            'A precise description of segment, industry and buyers, linked to the company’s customers, with gaps admitted.',
          criteria: [
            'Segment and size',
            'Industry and region',
            'Buyer roles and deal sizes',
            'Links to their customers',
          ],
          source: {
            label: 'Glassdoor, monday.com CSM (Tel Aviv)',
            url: 'https://www.glassdoor.com/Interview/monday-com-Interview-E725019-RVW100895170.htm',
          },
          reportedAt: 'Oct 2025',
        },
      ],
    },
    {
      id: 'technical',
      title: 'Technical CSM questions',
      blurb:
        'Technical CSMs and TAMs get product and cloud questions. Know the basics of your product category well enough to explain them simply.',
      questions: [
        {
          q: 'What is your experience with identity and access management? (Asked at Okta, Customer Success Manager, per Glassdoor)',
          answer:
            'Know the basics before saying what you have done. Identity and access management (IAM) controls who can sign in to which apps and what they can do: single sign-on (one login for many apps, often using SAML or OpenID Connect), multi-factor authentication, automatic creation and removal of accounts when people join or leave (provisioning, often SCIM), and access policies. Then give your experience honestly: “I helped a 1,500-person customer roll out SSO to 20 apps; the hard part was getting each app owner to test before the cut-over date.”',
          lookFor:
            'Correct basic concepts (SSO, MFA, provisioning) and honest, specific experience.',
          criteria: [
            'Defines IAM simply',
            'SSO, MFA, provisioning',
            'Honest experience',
            'Knows rollout pitfalls',
          ],
          source: {
            label: 'Glassdoor, Okta CSM (Raleigh)',
            url: 'https://www.glassdoor.co.nz/Interview/Okta-Interview-E444756-RVW66434410.htm',
          },
          reportedAt: 'Jul 2022',
        },
        {
          q: 'What’s the difference between IaaS and PaaS? (Asked at Google Cloud, Customer Success Manager, per Glassdoor)',
          answer:
            'Infrastructure as a service (IaaS) rents you the building blocks: virtual machines, storage and networks (Google Compute Engine, AWS EC2). You manage the operating system, runtime and app. Platform as a service (PaaS) also runs the operating system and runtime for you, so you only bring your code and data (Google App Engine, Cloud Run). Software as a service (SaaS) is the finished app (Gmail, Salesforce). The trade-off: IaaS gives the most control and the most work; PaaS less control and faster delivery. Say which a customer would choose and why.',
          lookFor:
            'Accurate definitions, who manages what, examples, and the trade-off for a customer.',
          criteria: [
            'Correct IaaS definition',
            'Correct PaaS definition',
            'Examples of each',
            'Control vs speed trade-off',
          ],
          source: {
            label: 'Glassdoor, Google Cloud CSM (New York)',
            url: 'https://www.glassdoor.co.uk/Interview/Google-Cloud-Interview-E3162960-RVW81381802.htm',
          },
          reportedAt: 'Oct 2023',
        },
        {
          q: 'Understanding of API, SSO, chatbots, previous work experience; behavioural questions (use the STAR method to answer). (Asked at Freshworks, Customer Success Manager, per AmbitionBox)',
          answer:
            'Have one plain-language line for each. An API lets two systems talk to each other: “when a ticket is closed in our helpdesk, the API updates the order in the customer’s Shopify store.” SSO lets staff log in once with their company account (Google, Microsoft, Okta) to many apps. A chatbot answers common questions automatically and hands the rest to an agent. Then show you used them: a customer you helped set up an integration or SSO, and what it changed. For behavioural questions, STAR: situation, task, action, result.',
          lookFor:
            'Simple, correct explanations of API, SSO and chatbots, practical experience with them, and structured behavioural answers.',
          criteria: [
            'Explains API simply',
            'Explains SSO and chatbots',
            'A real integration example',
            'STAR structure',
          ],
          source: {
            label: 'AmbitionBox, Freshworks CSM interviews',
            url: abInt('freshworks'),
          },
          reportedAt: 'Before May 2021',
          round: 'Round 1, technical',
        },
        {
          q: 'Questions on data pipelines, Snowflake and data modelling concepts. (Asked at Snowflake, Technical Account Manager, per Glassdoor)',
          answer:
            'Prepare the basics. A data pipeline moves data from sources (apps, databases, events) into a warehouse, often load first and transform later (ELT) with tools such as Fivetran and dbt. Snowflake separates storage from compute, so teams can run separate warehouses that scale up or pause, and pay for what they use. Data modelling: fact tables (events, orders) and dimension tables (customers, products) in a star schema. As a TAM, link each to customer value: cost control (auto-suspend idle warehouses), performance (right-size warehouses, clustering) and reliability of pipelines.',
          lookFor:
            'Correct basics of pipelines, Snowflake architecture and modelling, linked to customer cost and performance.',
          criteria: [
            'ELT pipeline basics',
            'Storage vs compute separation',
            'Star schema basics',
            'Links to customer cost and speed',
          ],
          source: {
            label: 'Glassdoor, Snowflake Technical Account Manager (Menlo Park)',
            url: 'https://www.glassdoor.co.in/Interview/Snowflake-Interview-E928471-RVW104082417.htm',
          },
          reportedAt: 'May 2026 (interview Apr 2026)',
        },
        {
          q: 'Describe your daily tech stack workflow. (Asked at Datadog, Customer Success Manager, per Glassdoor)',
          answer:
            'Walk through a real day by tool and purpose: “I start in Gainsight with my health dashboard and tasks, check Salesforce for renewals in the next 120 days, review product usage in Looker for my top accounts, handle customer threads in Slack Connect and email, join calls on Zoom with Gong recording, and log notes and next steps back in the CRM.” For a technical CSM role, add the product itself: how you test what a customer reports, read their configuration or logs, and reproduce issues before going to support.',
          lookFor:
            'A believable, organised workflow across CRM, CS platform, data and communication tools, with hands-on product use for technical roles.',
          criteria: [
            'Tools named with purpose',
            'Starts from priorities',
            'Uses data on usage',
            'Hands-on with the product',
          ],
          source: {
            label: 'Glassdoor, Datadog CSM',
            url: 'https://www.glassdoor.com/Interview/Datadog-Interview-RVW71125895.htm',
          },
          reportedAt: 'Nov 2022 (interview Apr 2022)',
          round: 'Technical presentation',
        },
        {
          q: 'Do you know how to write APIs? (Asked at Zendesk, Customer Success Manager, per Glassdoor)',
          answer:
            'Answer honestly at the level you have. Most CSM roles need you to understand APIs, not build them: what an endpoint, a request and a response are, what an API key or token does, what a webhook is (the system calls you when something happens), and how to read API documentation to tell a customer whether something is possible. If you have done more, give an example: “I used Postman to test the customer’s webhook and found their endpoint was rejecting our payload.” Do not overclaim.',
          lookFor:
            'An honest level of API knowledge, the right basic terms, and a practical example.',
          criteria: [
            'Honest about level',
            'Endpoint, request, response, token',
            'Knows webhooks',
            'A practical example',
          ],
          source: {
            label: 'Glassdoor, Zendesk CSM (San Francisco)',
            url: 'https://www.glassdoor.co.uk/Interview/Zendesk-Interview-E360923-RVW85375140.htm',
          },
          reportedAt: 'Mar 2024',
          round: 'HR screen',
        },
        {
          q: 'Describe your every work day. (Asked at Adobe, Customer Success Manager, per AmbitionBox)',
          answer:
            'Show rhythm and priorities rather than a list of meetings. Morning: health dashboard, alerts, escalations and renewals coming up. Midday: customer calls (onboarding, check-ins, one business review a week). Afternoon: internal work (product feedback, sales hand-offs, success plans) and written follow-ups. Weekly: a review of at-risk accounts with your manager. Say how you protect time for the big accounts and how you handle surprises.',
          lookFor: 'A clear daily and weekly rhythm with priorities, customer time and follow-up.',
          criteria: [
            'Starts with priorities and risk',
            'Customer time and reviews',
            'Internal work and follow-ups',
            'Weekly risk review',
          ],
          source: {
            label: 'AmbitionBox, Adobe CSM interviews',
            url: abInt('adobe'),
          },
          reportedAt: 'Before Feb 2021',
          round: 'HR',
        },
      ],
    },
  ],
  plans: [
    {
      days: 'Days 1–7',
      title: 'If your interview is next week',
      tasks: [
        'Use the product (free trial or demo) and read three customer stories on the company’s site.',
        'Write down your book: number of accounts, ARR, segment, KPIs and results against target.',
        'Write and rehearse “tell me about yourself” in 90 seconds with one customer outcome in it.',
        'Prepare four stories: a save, an expansion, an escalation and a disagreement with a colleague.',
        'Learn the NRR and GRR formulas and work the practice question on this page.',
      ],
    },
    {
      days: 'Days 8–14',
      title: 'Two weeks out',
      tasks: [
        'Build a 5-slide mock business review for a typical customer of the company (proof-of-work section).',
        'Practise the escalation and outage answers out loud, with a timer.',
        'For technical CSM roles: revise APIs, SSO, webhooks and the cloud basics for the product category.',
        'Read reviews of the product on G2 or Capterra and note the top three complaints and praises.',
        'Prepare five questions to ask: book size, who owns renewals, how health is measured, tools, ramp time.',
      ],
    },
    {
      days: 'Days 15–30',
      title: 'A month out',
      tasks: [
        'Write a one-page success plan and a 30-60-90 day plan for the role.',
        'Practise a renewal conversation where the customer asks for a discount.',
        'Send five notes to CS managers with one observation each.',
        'Learn the CS platform and CRM named in the post (Gainsight, ChurnZero, Salesforce, HubSpot).',
        'One mock interview every other day; record and listen back.',
      ],
    },
  ],
  resources: [
    {
      title: 'Customer Success Manager resume examples and Word CV',
      url: '/cv-templates/customer-success-manager',
      kind: 'Our guide',
      why: 'Sample resumes, bullets with retention and ARR numbers, keywords and a one-page Word template.',
      free: true,
    },
    {
      title: 'Customer success scenario practice questions',
      url: '/interview-questions/customer-success-manager',
      kind: 'Our guide',
      why: 'More scenario practice: at-risk accounts, renewals and escalations.',
      free: true,
    },
    {
      title: 'Gainsight glossary: net revenue retention',
      url: GAINSIGHT_NRR,
      kind: 'Guide',
      why: 'Plain definitions of NRR and GRR with formulas.',
      free: true,
    },
    {
      title: 'SaaS Capital retention benchmarks (2025)',
      url: SAAS_CAPITAL_NRR,
      kind: 'Guide',
      why: 'Survey of private B2B SaaS companies: net retention by contract size.',
      free: true,
    },
    {
      title: 'Sales interview prep',
      url: '/sales',
      kind: 'Our guide',
      why: 'A nearby role if you want to own new revenue; also useful for expansion and renewal questions.',
      free: true,
    },
    {
      title: 'Free mock interview',
      url: '/free-mock-interview',
      kind: 'Our guide',
      why: 'Practise escalation, renewal and “tell me about yourself” answers out loud and get feedback.',
      free: true,
    },
  ],
  related: [
    {
      label: 'Customer Success Manager resume examples',
      href: '/cv-templates/customer-success-manager',
    },
    {
      label: 'Customer success scenario practice questions',
      href: '/interview-questions/customer-success-manager',
    },
    { label: 'Sales interview prep', href: '/sales' },
    { label: 'Account Executive resume examples', href: '/cv-templates/account-executive' },
    { label: 'Product Manager interview prep', href: '/product-manager' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a customer success manager interview?',
      a: 'In the reports we read: tell me about yourself and why this company, how you would measure success, how you drive adoption, how you prevent churn and handle a new contact who wants another tool, your KPIs and the ARR of your book, escalations and outages, building trust with executives, working with sales, and, for technical roles, APIs, SSO and cloud basics. Most loops also had a presentation, roleplay or take-home task.',
    },
    {
      q: 'What is the mock QBR or presentation round in a CSM interview?',
      a: 'A task where you present to interviewers playing the customer. Reports we read: a QBR presentation at Gong, a panel presentation in role-play mode at Zendesk, an executive business review exercise at Gainsight, a case study to a panel at Salesforce and Freshworks, a service-review roleplay with three managers at Microsoft, and take-home tasks at Stripe (an account strategy) and Zendesk (an intro call roleplay). Prepare a 5-slide review: goals, results, usage, risks and next steps.',
    },
    {
      q: 'What does a customer success manager do?',
      a: 'A CSM looks after a group of customers after the sale: onboarding, making sure they use the product and get value, regular business reviews, spotting churn risk, and keeping and growing the account at renewal. Support fixes tickets; the CSM owns the relationship and the plan.',
    },
    {
      q: 'What is the salary of a customer success manager in India?',
      a: 'AmbitionBox shows ₹4.1–26 lakh a year for the title customer success manager in India (about 9,100 salaries, 2–12 years, page dated Mar 2025) and ₹2–11 lakh for customer success executives and associates. Company ranges include ₹4.2–9 lakh at Classplus, ₹8.5–29.8 lakh at Adobe, ₹13.1–40 lakh at SAP and ₹16.7–55.5 lakh at IBM (pages dated Jul 2024 to Jun 2025, read 23 Dec 2026).',
    },
    {
      q: 'How much does a customer success manager earn in the US?',
      a: 'US job posts we read on 23 Dec 2026 showed base ranges from $89,000–$118,000 (Datadog commercial CSM, Boston) and $120,960–$157,920 (Atlassian, top pay zone) to $168,397–$244,200 (Salesforce, San Francisco). Zendesk posted $105,000–$157,000 on-target earnings for a scaled CSM in Austin. Many posts add bonus, commission or equity.',
    },
    {
      q: 'What is the difference between NRR and GRR?',
      a: 'Net revenue retention counts revenue kept from existing customers after upgrades, downgrades and churn; gross revenue retention counts only downgrades and churn, so it can never be above 100%. Gainsight’s glossary cites private SaaS medians of about 101% NRR and 90% GRR from the KBCM and Sapphire 2024 survey.',
    },
    {
      q: 'How many rounds are there in a CSM interview?',
      a: 'Usually three to five. Reports we read: HubSpot, an HR screen, a hiring manager, a case-study roleplay and culture rounds; Gainsight, a recruiter, a hiring manager, an EBR exercise, a CCAT test and an executive; Microsoft CSAM, a phone call, a service-review roleplay and a final with two managers; Freshworks India, a technical or HR round, a case presentation and HR.',
    },
    {
      q: 'Can a fresher become a customer success manager?',
      a: 'Usually through a junior title first. AmbitionBox shows customer success executive and associate profiles with experience from under one year, while the CSM profile starts at about two years. Support, onboarding and inside sales roles are common ways in; show one customer outcome with a number on your CV.',
    },
  ],
}

export default customerSuccessManager
