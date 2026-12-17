import type { RoleHub } from './types'

// Product Analyst role hub. Brief: docs/briefs/2026-12-18-product-analyst-hub.md
// Research queued in docs/research/2026-12-07-product-analyst-hub.md (aggregator questions are not used as
// "asked at" reports). Sources opened on 2026-12-18 (night run, browser pane signed in to AmbitionBox):
// - AmbitionBox: Product Analyst salary profile (1.4k salaries, updated 16 Dec 2026; percentiles from the page's
//   structured data, base pay) and 17 company pages (average, range, number of reports and page date each).
//   AmbitionBox Product Analyst interview questions (questions tagged with company and days ago, read 18 Dec 2026).
// - Glassdoor: Google Product Analyst (London, Jul 2025; and 2022), magicpin, GlowRoad, ZeroCodeHR, Meesho.
//   GeeksforGeeks: DeltaX Product Analyst campus interview (17 Apr 2024).
// - Apollo.io people search (free search only, zero credits): strict title "Product Analyst", India, started in
//   the last 670 days: 3,242; by employer size 713 / 793 / 692 / 1,039. Hidden on the page (Rahul, Nov 14).
// - Story: Wikipedia (Google Analytics launched Nov 2005 after the Urchin acquisition; Mixpanel founded 2009;
//   Amplitude founded 2014).
// - Video: Jay Feng, "Meta (Facebook) Product Sense Mock Interview: Friend Requests Down" (oEmbed 18 Dec 2026).

const ab = (c: string) => `https://www.ambitionbox.com/salaries/${c}-salaries/product-analyst`
const AB_Q = {
  label: 'AmbitionBox, Product Analyst interview questions',
  url: 'https://www.ambitionbox.com/profiles/product-analyst/interview-questions',
}

const productAnalyst: RoleHub = {
  slug: 'product-analyst',
  roleName: 'Product Analyst',
  shortName: 'Product Analyst',
  metaTitle: 'Product Analyst Interview Questions 2026: 21 Real, With Answers',
  metaDescription:
    'Product analyst interview prep: 21 questions candidates reported at Google, District, NoBroker, magicpin and InCred, with answers, the rounds and pay at 17 Indian companies.',
  keywords: [
    'product analyst interview questions',
    'product analyst interview questions and answers',
    'product analyst interview questions for freshers',
    'product analytics interview questions',
    'product metrics interview questions',
    'north star metric',
    'product analyst salary in india',
    'product analyst sql interview questions',
    'google product analyst interview',
  ],
  heroTitle: 'Product Analyst interview prep',
  heroDescription:
    'The person who tells a product team what users actually do and whether a change worked. 21 questions candidates reported at Google, District, NoBroker, magicpin, InCred and DeltaX, each with a model answer and what the interviewer listens for, the rounds, and pay at 17 Indian companies from employee reports.',
  directAnswer:
    'A product analyst measures how people use a product and turns it into decisions: which metric matters, why it moved, and whether a new feature worked. Interviews test four things: product metrics (success metrics, north star, churn, retention), diagnosing a metric drop, SQL, and experiments (A/B tests), often with a guesstimate or a product design question.',
  lastUpdated: '2026-12-18',
  story: {
    summary:
      'Product analytics started as web analytics: Google bought Urchin and launched Google Analytics in November 2005. Event-based tools like Mixpanel (2009) and Amplitude (2014) let teams track what users do inside an app, not just page views. Consumer apps in India then built product analyst teams next to product managers to read that data every day.',
    born: { when: 'Nov 2005', what: 'Google Analytics launches after Google buys Urchin' },
    rise: {
      when: '2009–2014',
      what: 'Mixpanel and Amplitude make in-app event analytics standard',
    },
    milestones: [
      {
        when: 'Nov 2005',
        title: 'Web analytics for everyone',
        detail:
          'Google launched Google Analytics in November 2005 after acquiring Urchin. Any website could now see its traffic, and “conversion rate” became a word product teams used.',
        sourceLabel: 'Wikipedia: Google Analytics',
        sourceUrl: 'https://en.wikipedia.org/wiki/Google_Analytics',
      },
      {
        when: '2009',
        title: 'From page views to events',
        detail:
          'Mixpanel was founded in 2009 to track what users do (sign up, search, pay) rather than which pages they view. Funnels, cohorts and retention curves came with it.',
        sourceLabel: 'Wikipedia: Mixpanel',
        sourceUrl: 'https://en.wikipedia.org/wiki/Mixpanel',
      },
      {
        when: '2014',
        title: 'Product analytics becomes a category',
        detail:
          'Amplitude, founded in 2014, built its product around behavioural analytics for product teams. Product analyst became a job of its own, next to the product manager.',
        sourceLabel: 'Wikipedia: Amplitude',
        sourceUrl: 'https://en.wikipedia.org/wiki/Amplitude_(company)',
      },
    ],
    why: [
      'Indian consumer apps (Zomato, Blinkit, CRED, Zepto, Swiggy) ship changes every week and need someone to say whether each one worked.',
      'Experiments replaced opinions: a product analyst designs and reads the A/B tests that decide what ships.',
      'It is a common first step into product management for analytical graduates.',
    ],
  },
  aiAngle:
    'AI assistants now write first-draft SQL and summarise dashboards, so the analyst’s value moves to asking the right question and checking the answer. AI products also need new metrics: Google’s Product Analyst loop reported in Jul 2025 asked how to explain precision and recall to a non-technical person. Practise defining success metrics for an AI feature (answer quality, how often users accept or edit it, cost per query) as well as for normal features.',
  mustKnow:
    'Every product analyst answer starts with the user and the goal, then picks a metric. For “success metrics for X”: say what X is for, choose one north star metric that captures that value, add two or three supporting metrics and one guardrail. For “metric Y dropped”: check the data first, then segment, then form a hypothesis you can test. Interviewers mark structure more than the exact metric you pick.',
  whatTheRoleIs: [
    'A product analyst sits with a product team and answers: how are users using this, what changed, and did our release work? A typical week: SQL on event data, a funnel or cohort analysis, setting up or reading an A/B test, building a dashboard, and presenting a recommendation to the product manager.',
    'Titles vary: Product Analyst, Senior Product Analyst, Product Data Analyst, Data Scientist (Product Analytics) at Meta and some US companies, and Business Analyst at some Indian apps doing the same work.',
    'The core skills are SQL, product metrics, experiments and clear communication; Python and a BI tool (Tableau, Looker, Power BI, or Mixpanel and Amplitude themselves) help.',
  ],
  expectationLabels: {
    nav: 'Consumer app vs B2B',
    title: 'What hiring managers expect: consumer app vs B2B product',
    sub: 'Same SQL, different metrics. Know which product you are interviewing for.',
    a: 'Consumer app (Zomato, Blinkit, CRED, Swiggy)',
    b: 'B2B and SaaS product (DeltaX, Gritstone, eClinicalWorks)',
    aNote: 'Millions of users, weekly experiments',
    differenceTitle: 'How a product analyst differs from nearby roles',
  },
  expectations: {
    b2b: {
      headline: 'Consumer app: find what moves engagement, retention and orders',
      points: [
        'Huge event data; funnels, cohorts and retention curves every week.',
        'A/B tests decide what ships; you design them and read the results.',
        'Interviews ask metric cases (north star, success metrics, a metric drop), SQL and guesstimates.',
        'Pay is highest here in our table: Blinkit, Zomato, CRED and Zepto average ₹21–25 LPA on AmbitionBox.',
      ],
      metrics: [
        'Daily and monthly active users',
        'Retention by cohort',
        'Conversion through key funnels',
        'Orders or revenue per user',
      ],
    },
    b2c: {
      headline:
        'B2B or SaaS product: understand how customers use the product to keep and grow accounts',
      points: [
        'Fewer users, more depth: feature adoption, account health, churn and expansion.',
        'Closer to requirements and design: DeltaX’s campus loop asked for a product design task with an SRS.',
        'Interviews lean on SQL basics, SDLC, product metrics and a design or case task.',
        'Pay is lower in our table: eClinicalWorks averages ₹13.2 LPA and Cognizant ₹5 LPA on AmbitionBox.',
      ],
      metrics: [
        'Feature adoption per account',
        'Logo and revenue churn',
        'Time to value for new customers',
        'Support tickets per account',
      ],
    },
    difference: [
      'Versus data analyst: a data analyst may support any team (finance, operations); a product analyst works on one product’s users and experiments.',
      'Versus product manager: the PM decides what to build; the product analyst shows what is happening and whether it worked.',
      'Versus data scientist (product analytics): at Meta and some US firms this is the same job; in India the data scientist title usually adds modelling.',
      'Versus business analyst: in many Indian apps the titles overlap; product analysts focus on in-app user behaviour, business analysts on business metrics like GMV and operations.',
    ],
  },
  skills: [
    {
      area: 'Product metrics',
      items: [
        'North star metric and supporting metrics',
        'Funnels, cohorts, retention and churn',
        'Engagement: DAU, MAU, stickiness, frequency',
        'Guardrail metrics and trade-offs',
      ],
    },
    {
      area: 'Diagnosis and experiments',
      items: [
        'Root cause of a metric drop: data check, segment, hypothesis',
        'A/B tests: hypothesis, sample size, significance, guardrails',
        'Precision vs recall in plain words',
        'Regression basics, including multicollinearity',
      ],
    },
    {
      area: 'SQL and tools',
      items: [
        'Joins (left vs right), keys, GROUP BY',
        'Window functions: rolling sums, ranks',
        'Python basics: list comprehensions, pandas',
        'Excel, and one BI or product analytics tool',
      ],
    },
    {
      area: 'Product thinking',
      items: [
        'Designing for a specific user group (blind users, a community)',
        'Guesstimates with clear assumptions',
        'Requirements basics: SDLC, SRS',
        'Explaining a finding in three sentences',
      ],
    },
  ],
  getHired: {
    intro:
      'Recruiters skim a product analyst CV for three things: a product question you answered, the data and method, and the decision it changed. Freshers get interviews through campus drives (DeltaX, magicpin and others hire campus product analysts) and referrals. The strong bullets below are illustrative, with made-up numbers: copy the shape, not the figures.',
    bullets: [
      {
        weak: 'Created dashboards for the product team.',
        strong:
          'Built a weekly retention dashboard (SQL + Looker) by signup cohort; it showed week-2 retention fell 6 points for users who skipped onboarding, and the PM made onboarding mandatory.',
      },
      {
        weak: 'Ran A/B tests.',
        strong:
          'Designed and read 9 A/B tests on checkout in 6 months (power analysis, guardrails on refunds); 3 shipped and lifted conversion 4.1% in total.',
      },
      {
        weak: 'Did funnel analysis.',
        strong:
          'Found that 38% of users dropped at the address step on Android 10; a fix to location permission recovered 11K orders a week.',
      },
      {
        weak: 'Good with SQL and Python.',
        strong:
          'Wrote the event-level SQL models used by 4 product teams (12 tables, window functions for sessions); cut ad-hoc data requests by half.',
      },
    ],
    resumeTips: [
      'Start each bullet with the product question, then the method, then the decision and the number.',
      'Name the tools as the job post does: SQL, Python, Mixpanel or Amplitude, Tableau or Looker.',
      'Show experiments: how many, what you measured, what shipped.',
      'Freshers: one product teardown or analysis of a public dataset with a clear recommendation.',
      'Keep it to one page; Indian campus drives expect the table format with marks.',
    ],
    channels: [
      {
        name: 'Campus drives',
        how: 'Product startups such as DeltaX and magicpin hire campus product analysts with an online test, a task and several interviews.',
      },
      {
        name: 'Referrals',
        how: 'Ask a product analyst or PM at the company, with one line on a product analysis you did and its result.',
      },
      {
        name: 'Career pages and LinkedIn',
        how: 'Search “Product Analyst”, “Associate Product Analyst” and “Business Analyst – Product”. Read the skills list: SQL and experiments means product analytics.',
      },
      {
        name: 'Internal moves',
        how: 'Data and business analysts often move into product analyst roles by taking on experiment analysis for a product team.',
      },
    ],
    outreach: {
      title: 'A referral ask product analysts answer',
      body: 'Hi [Name], I am applying for [role, link] at [Company].\n\nI analysed [product question] using [data/method] and found [finding], which led to [decision]. Write-up: [link].\n\nWould you be open to referring me? Happy to answer any question first.',
      note: 'Send it to someone on that product team. One follow-up after 5–6 days, then stop.',
    },
    proofOfWork: {
      title: 'Do one product teardown with numbers',
      why: 'Case rounds ask “how would you measure this?”. A teardown of their own product gives you ready answers and something to link.',
      steps: [
        'Pick the company’s main app and one journey (ordering, payment, search).',
        'Write the north star metric, three supporting metrics and one guardrail, with reasons.',
        'Pick one likely problem in the journey and design an A/B test for a fix: hypothesis, metric, sample size, duration.',
        'Put it on one page and practise explaining it in two minutes.',
      ],
    },
  },
  process: [
    {
      companyType: 'Global tech (Google)',
      rounds: [
        'Google Product Analyst (London, Jul 2025): two rounds, five interviews in total',
        'Four technical interviews: coding, applied analytics, experiments and modelling',
        'One Googleyness and leadership interview',
        'Topics reported: success metrics for Google Meet, low Google Chat adoption, precision and recall, multicollinearity',
      ],
    },
    {
      companyType: 'Indian consumer apps (Meesho, magicpin, District, NoBroker)',
      rounds: [
        'Meesho (reported 2021): a product manager on your internship, a difficult SQL assignment, then SQL and experience',
        'magicpin: Python basics such as list comprehensions; a last round with guesstimates and problem solving',
        'Recent questions (AmbitionBox, Dec 2026): north star metric of supply at District; flights in the air in India and a community food app at NoBroker',
        'Expect metrics, a guesstimate and SQL in almost every loop',
      ],
    },
    {
      companyType: 'B2B and campus hiring (DeltaX)',
      rounds: [
        'Online aptitude test',
        'Product design task: design a web app for a client’s needs and write an SRS for it',
        'Design review: three face-to-face rounds on features, user issues and edge cases, the last with the founder',
        'Cultural round with the team lead, including a messy Excel sheet to make sense of',
      ],
    },
  ],
  pay: {
    title: 'Pay: India overall and by company (AmbitionBox)',
    headline: 'India average ₹12 LPA · top 10% earn ₹20 LPA (AmbitionBox)',
    intro:
      'AmbitionBox puts the average product analyst in India at ₹12 lakh a year, from 1,400 salaries with 0 to 10 years of experience (updated 16 Dec 2026); the top 10% earn ₹20 lakh or more. The company matters most: averages run from ₹5 LPA at Cognizant to ₹25.3 LPA at Blinkit across the 17 companies below. Several company averages rest on fewer than 10 reports, so read them as a guide.',
    tables: [
      {
        region: 'India: all product analysts (AmbitionBox)',
        tab: 'India · overall',
        currency: 'INR (₹, lakh per annum)',
        rows: [
          { band: '10th percentile', experience: 'Lowest tenth', value: '₹4.8 LPA' },
          { band: '25th percentile', experience: 'Lower quarter', value: '₹6.5 LPA' },
          { band: 'Median', experience: 'Middle report', value: '₹12 LPA' },
          { band: '75th percentile', experience: 'Upper quarter', value: '₹14.5 LPA' },
          { band: '90th percentile', experience: 'Top tenth', value: '₹20 LPA' },
        ],
        note: 'Employee-reported salaries, 0–10 years of experience, 1,400 reports. By city: Gurugram ₹13.3 LPA, Bengaluru ₹12.8 LPA, New Delhi ₹12.1 LPA. By industry: financial services ₹14.8 LPA, internet ₹13.5 LPA.',
        sourceLabel: 'AmbitionBox, Product Analyst salary',
        sourceUrl: 'https://www.ambitionbox.com/profile/product-analyst-salary',
        asOf: 'Updated Dec 16, 2026',
      },
      {
        region: 'India: average by company (AmbitionBox)',
        tab: 'India · by company',
        currency: 'INR (₹, lakh per annum, average of employee reports)',
        rows: [
          {
            band: 'Blinkit (5 reports)',
            experience: '1–2 yrs',
            value: '₹25.3 LPA',
            url: ab('blinkit'),
          },
          {
            band: 'Zomato / Eternal (11 reports)',
            experience: '0–5 yrs',
            value: '₹22.3 LPA',
            url: ab('zomato'),
          },
          { band: 'CRED (7 reports)', experience: '2–3 yrs', value: '₹22.1 LPA', url: ab('cred') },
          {
            band: 'Angel One (5 reports)',
            experience: '3–9 yrs',
            value: '₹21.6 LPA',
            url: ab('angel-one'),
          },
          {
            band: 'Zepto (6 reports)',
            experience: '1–6 yrs',
            value: '₹21.2 LPA',
            url: ab('zepto'),
          },
          {
            band: 'Slice (6 reports)',
            experience: '0–2 yrs',
            value: '₹19.9 LPA',
            url: ab('slice'),
          },
          {
            band: 'Physics Wallah (4 reports)',
            experience: '3–4 yrs',
            value: '₹17.9 LPA',
            url: ab('physicswallah'),
          },
          {
            band: 'Swiggy (4 reports)',
            experience: '1–4 yrs',
            value: '₹17.4 LPA',
            url: ab('swiggy'),
          },
          {
            band: 'Spinny (8 reports)',
            experience: '1–3 yrs',
            value: '₹15.6 LPA',
            url: ab('spinny'),
          },
          {
            band: 'Nykaa (4 reports)',
            experience: '2–10 yrs',
            value: '₹15.5 LPA',
            url: ab('nykaa'),
          },
          {
            band: 'eClinicalWorks (27 reports)',
            experience: '4–9 yrs',
            value: '₹13.2 LPA',
            url: ab('eclinicalworks'),
          },
          {
            band: 'Cars24 (5 reports)',
            experience: '5–8 yrs',
            value: '₹12.4 LPA',
            url: ab('cars24'),
          },
          { band: 'Uber (4 reports)', experience: '4–6 yrs', value: '₹11.2 LPA', url: ab('uber') },
          {
            band: 'Flipkart (4 reports)',
            experience: '2–7 yrs',
            value: '₹10.6 LPA',
            url: ab('flipkart'),
          },
          {
            band: 'Amazon (4 reports)',
            experience: '4–5 yrs',
            value: '₹7.8 LPA',
            url: ab('amazon'),
          },
          {
            band: 'Paytm (24 reports)',
            experience: '0–6 yrs',
            value: '₹6.7 LPA',
            url: ab('paytm'),
          },
          {
            band: 'Cognizant (69 reports)',
            experience: '1–6 yrs',
            value: '₹5 LPA',
            url: ab('cognizant'),
          },
        ],
        note: 'Average of employee-reported salaries on each company’s AmbitionBox page, read 18 Dec 2026 (pages last reviewed between 1 Aug and 17 Dec 2026). Companies with fewer than 4 reports are left out. Small samples move a lot: treat a 4-report average as a rough guide, and check the experience range next to it.',
        sourceLabel: 'AmbitionBox company salary pages',
        sourceUrl: 'https://www.ambitionbox.com/profile/product-analyst-salary',
        asOf: 'Read Dec 18, 2026',
      },
    ],
  },
  hiring: {
    title: 'Where people started Product Analyst jobs in India, 2025–26',
    segments: true,
    intro:
      '3,242 people in India started a strict “Product Analyst” title in the last 670 days; 1,039 joined companies of more than 5,000 people.',
    companies: [
      { name: '200 people or fewer', count: 713, segment: 'Startups and small firms' },
      { name: '201–1,000 people', count: 793, segment: 'Scale-ups' },
      { name: '1,001–5,000 people', count: 692, segment: 'Large companies' },
      { name: 'Over 5,000 people', count: 1039, segment: 'Big Tech and large consumer apps' },
    ],
    method:
      'Counted in Apollo.io (free people search, no credits): people in India whose current title strictly matches “Product Analyst”, started in the last 670 days, split by employer headcount.',
    sourceLabel: 'Apollo.io people data',
    asOf: 'Dec 18, 2026',
  },
  questionGroups: [
    {
      id: 'metrics',
      title: 'Product metrics and product sense',
      blurb:
        'The heart of the interview. Start with the product’s goal and its users, pick one north star metric, add supporting and guardrail metrics, and explain why.',
      questions: [
        {
          q: 'What success metrics would you track for Google Meet to evaluate its performance? (Asked at Google, Product Analyst, per Glassdoor)',
          answer:
            'Start with the goal: Meet exists so people can hold meetings that work, inside Google Workspace.\n\nNorth star: weekly meeting-minutes in successful meetings (meetings with at least two participants that are not dropped early). It rises only when people use Meet and the calls work.\n\nSupporting metrics:\n- Adoption: weekly active hosts and participants; share of Workspace users who use Meet.\n- Quality: join success rate, time to join, call drops, audio and video quality scores.\n- Engagement: meetings per user, share of recurring meetings, feature use (screen share, captions, recording).\n- Retention: users who host again within 7 days.\n\nGuardrails: complaints and support tickets, battery or CPU use, and meeting quality for users on slow networks (important in India).\n\nSay how you would segment: consumer vs Workspace, mobile vs desktop, country.',
          lookFor:
            'A goal-first structure, one north star with a reason, supporting metrics across adoption, quality and retention, and guardrails.',
          criteria: [
            'States the product’s goal first',
            'One north star metric with a reason',
            'Supporting metrics: adoption, quality, engagement',
            'At least one guardrail',
            'Segments the analysis',
          ],
          source: {
            label: 'Glassdoor, Google Product Analyst (London)',
            url: 'https://www.glassdoor.co.in/Interview/Google-Interview-E9079-RVW98486534.htm',
          },
          reportedAt: 'Jul 2025',
          round: 'Applied analytics',
        },
        {
          q: 'Adoption of Google Chat is low. How would you investigate the cause? (Asked at Google, Product Analyst, per Glassdoor)',
          answer:
            'Define “low” first: compared with what? With Gmail users, with a target, with last quarter, or with Slack inside the same companies?\n\n1. Check the data: is Chat usage tracked correctly on every platform?\n2. Funnel: aware → tried → used again → used weekly. Where is the biggest drop? Low awareness is a different problem from people trying it once and leaving.\n3. Segment: company size, country, admins who turned Chat off, users whose company also pays for Slack or Teams, mobile vs desktop.\n4. Hypotheses: Chat is hidden in Gmail; network effects (colleagues are elsewhere); missing features; admin policies; notification noise.\n5. Test: user research and surveys for “why”, then experiments (a better entry point in Gmail, inviting teammates) and measure weekly active use.\n\nEnd with which hypothesis you would test first and why.',
          lookFor: 'Defining the baseline, a funnel, segmentation, hypotheses and a test plan.',
          criteria: [
            'Defines “low” against a baseline',
            'Uses an adoption funnel',
            'Segments (company, platform, admin settings)',
            'Lists testable hypotheses',
            'Picks a first experiment',
          ],
          source: {
            label: 'Glassdoor, Google Product Analyst (London)',
            url: 'https://www.glassdoor.co.in/Interview/Google-Interview-E9079-RVW98486534.htm',
          },
          reportedAt: 'Jul 2025',
          round: 'Applied analytics',
        },
        {
          q: 'Describe the north star metric of supply. (Asked at District, per AmbitionBox)',
          answer:
            'District sells tickets for movies, events and dining, so “supply” is what customers can book: shows, events, restaurant tables.\n\nA north star for supply should capture bookable value that customers actually use, not just listings. A good candidate: weekly bookable, sold inventory, such as seats or tables sold from partner supply, or the share of customer searches that find an available option nearby at the time they want.\n\nWhy not the number of partners or listings? Those can grow while customers still find nothing they want.\n\nSupporting metrics: active partners, new partners, inventory per city and time slot, fill rate, cancellations by partners. Guardrail: partner churn and partner payout times.\n\nSay the trade-off: chasing fill rate can push partners to list less, so watch inventory too.',
          lookFor:
            'Understanding the business, a supply north star tied to customer value, and supporting and guardrail metrics.',
          criteria: [
            'Explains what supply means for the business',
            'North star tied to used, bookable supply',
            'Explains why listings count is weaker',
            'Supporting metrics and a partner guardrail',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Interview',
        },
        {
          q: 'Explain the 10 most important metrics you would track as an analyst at Zomato. (Asked at GlowRoad, per Glassdoor)',
          answer:
            'Group them so the list makes sense, from the customer to the business.\n\nCustomers:\n1. Monthly transacting users\n2. Orders per user per month (frequency)\n3. Month-1 and month-3 retention by cohort\n4. Search-to-order conversion\n\nOrders and experience:\n5. Average order value\n6. Delivery time (median and 90th percentile)\n7. Order cancellations and complaint rate\n\nSupply:\n8. Active restaurants and the share of searches with a good option within 30 minutes\n9. Delivery partner utilisation (orders per partner hour)\n\nBusiness:\n10. Contribution margin per order\n\nSay which is the north star (for example, orders delivered on time) and which are guardrails (complaints, margin).',
          lookFor:
            'A structured list covering demand, experience, supply and economics, with a north star named.',
          criteria: [
            'Groups metrics logically',
            'Covers customers, experience, supply, economics',
            'Includes retention and delivery quality',
            'Names a north star and guardrails',
          ],
          source: {
            label: 'Glassdoor, GlowRoad Product Analyst',
            url: 'https://www.glassdoor.co.in/Interview/GlowRoad-Interview-E2275005-RVW51017768.htm',
          },
          round: 'Interview',
        },
        {
          q: 'Can you explain what KPIs are, and which product metrics you would use? (Asked at Gritstone Technologies, per AmbitionBox)',
          answer:
            'A KPI (key performance indicator) is a number that shows whether you are achieving a specific goal. It must be tied to a goal, measurable, and owned by someone.\n\nExample for a food app: goal “more repeat customers”, KPI “share of new users who order again within 30 days”, target 40% by March.\n\nCommon product metric families (the AARRR or “pirate” framework):\n- Acquisition: new sign-ups, cost per install.\n- Activation: users who complete the first key action (first order).\n- Retention: users active again in week 1, month 1.\n- Revenue: average revenue per user, conversion to paid.\n- Referral: invites sent and accepted.\n\nKPIs are the few you pick from these for the current goal; the rest are diagnostics.',
          lookFor:
            'A clear definition, a goal-linked example, and a framework for product metrics.',
          criteria: [
            'Defines KPI tied to a goal',
            'Gives a concrete example with a target',
            'Uses a framework (AARRR or similar)',
            'Separates KPIs from diagnostic metrics',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Interview',
        },
        {
          q: 'What is churn rate, and what is customer retention? (Asked at Gritstone Technologies, per AmbitionBox)',
          answer:
            'Churn rate is the share of customers who stop using or paying in a period: customers lost during the month ÷ customers at the start of the month. If you start with 1,000 subscribers and 50 cancel, monthly churn is 5%.\n\nRetention is the opposite view: the share still active after a period. Product teams usually show it as a cohort curve: of users who signed up in January, what share were active in week 1, week 2, month 3?\n\nThings to say:\n- Define “active” carefully (opened the app vs placed an order).\n- Separate logo churn (customers) from revenue churn (money), for B2B.\n- A curve that flattens means you have found users who stay; one that keeps falling means the product is not sticky yet.\n- To reduce churn, find what retained users did early that churned users did not (the “aha” action).',
          lookFor:
            'Correct formulas, a cohort view, a careful definition of active, and how to act on it.',
          criteria: [
            'Churn formula with an example',
            'Retention as a cohort curve',
            'Defines “active”',
            'Says how to reduce churn',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Interview',
        },
        {
          q: 'How would you design a cab booking app specifically for blind users? (Asked at InCred Finance, per AmbitionBox)',
          answer:
            'Start with the users and their hardest moments, not the screens.\n\nUsers: people who are blind or have low vision, mostly using a screen reader (TalkBack on Android in India) or voice.\n\nHardest moments: booking without seeing a map, confirming the pickup point, finding the right car when it arrives, and knowing where you are during the ride.\n\nDesign:\n1. Voice-first booking: “Book a cab to home” with confirmation read back.\n2. Full screen-reader support: every button labelled, no information only in colour or maps.\n3. Pickup: use the exact current location and let the user call or message the driver in one tap; the driver sees an “assist needed” flag.\n4. Finding the car: the driver is prompted to call out or come to the user; haptic and audio cues when the car is close.\n5. During the ride: spoken updates on progress and arrival; safety share with a contact.\n\nMetrics: booking completion rate for screen-reader users, time to find the car, cancellations, ratings. Test with blind users before and after launch.',
          lookFor:
            'User empathy, the real pain points, concrete accessible features, and success metrics.',
          criteria: [
            'Identifies the hardest moments',
            'Voice and screen-reader first',
            'Solves the pickup and finding-the-car problem',
            'Defines success metrics',
            'Tests with real users',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Product sense',
        },
        {
          q: 'How would you design a food application tailored to a specific community’s needs? (Asked at NoBroker, per AmbitionBox)',
          answer:
            'Pick a community and make it concrete; that is what the interviewer wants to see.\n\nExample: residents of a large gated society (NoBroker’s home turf).\n\nNeeds: home cooks in the society want to sell; residents want trusted, homemade food with short delivery; delivery is easy inside the gates but outsiders are restricted.\n\nProduct:\n1. Sellers: verified residents list daily menus with cut-off times.\n2. Buyers: see only food from their society, with ratings from neighbours.\n3. Delivery: pickup from the seller’s flat or a resident runner, no gate entry issues.\n4. Trust: hygiene checklist, photo of the kitchen, easy refunds.\n\nMetrics: weekly orders per society, repeat buyers, active sellers, order completion before cut-off.\nLaunch: pilot in 3 large societies, then expand if repeat rate is high.',
          lookFor:
            'Choosing a specific community, real needs, a focused product and measurable success.',
          criteria: [
            'Picks a specific community',
            'Lists real needs of both sides',
            'Designs around trust and delivery',
            'Defines metrics and a pilot',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Product sense',
        },
      ],
    },
    {
      id: 'experiments',
      title: 'Experiments and statistics',
      blurb:
        'Expect to design and read an A/B test, and to explain a statistical idea in plain words. Google’s loop had a whole interview on experiments.',
      questions: [
        {
          q: 'What is A/B testing? (Asked at Gritstone Technologies, per AmbitionBox)',
          answer:
            'An A/B test randomly splits users into two groups: A sees the current version, B sees the change. Because the split is random, any difference in the metric is caused by the change, not by who the users are.\n\nSteps:\n1. Hypothesis: “A one-tap reorder button will increase repeat orders.”\n2. Primary metric (repeat orders per user) and guardrails (cancellations, app crashes).\n3. Sample size from the baseline rate and the smallest lift worth detecting; run whole weeks.\n4. Run it without peeking and stopping early.\n5. Analyse: the lift, its confidence interval and significance; check guardrails.\n6. Decide: ship, do not ship, or iterate.\n\nMention one pitfall: novelty effects, or network effects when users in A and B interact.',
          lookFor: 'Why randomisation matters, the full process, and at least one pitfall.',
          criteria: [
            'Explains random assignment and causality',
            'Hypothesis, metric and guardrails',
            'Sample size and duration',
            'A pitfall (peeking, novelty, network effects)',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Interview',
        },
        {
          q: 'How would you explain precision and recall to a non-technical person? (Asked at Google, Product Analyst, per Glassdoor)',
          answer:
            'Use one example and keep the words simple.\n\n“Imagine a spam filter. Precision answers: of the emails it put in spam, how many were really spam? Low precision means it hides your real emails. Recall answers: of all the spam that arrived, how much did it catch? Low recall means spam still reaches your inbox.”\n\nThen the trade-off: “If you make the filter stricter, it catches more spam (higher recall) but also hides more real emails (lower precision). We choose the balance based on which mistake costs more: missing an important email is worse than seeing some spam, so we keep precision high.”',
          lookFor:
            'A relatable example, correct definitions in plain words, and the trade-off tied to cost.',
          criteria: [
            'Uses a concrete everyday example',
            'Correct precision definition',
            'Correct recall definition',
            'Explains the trade-off and how to choose',
          ],
          source: {
            label: 'Glassdoor, Google Product Analyst (London)',
            url: 'https://www.glassdoor.co.in/Interview/Google-Interview-E9079-RVW98486534.htm',
          },
          reportedAt: 'Jul 2025',
          round: 'Modelling',
        },
        {
          q: 'What is multicollinearity in linear regression, how do you measure it, and does it hurt prediction accuracy or the reliability of the weights? (Asked at Google, Product Analyst, per Glassdoor)',
          answer:
            'Multicollinearity is when two or more features are strongly correlated with each other, for example “time in app” and “screens viewed”.\n\nMeasure it: a correlation matrix for pairs, and the variance inflation factor (VIF) for each feature: VIF = 1/(1 − R²) from regressing that feature on the others. VIF above about 5 to 10 is a warning sign.\n\nEffect: it barely hurts prediction accuracy on similar data, because the correlated features together still carry the signal. It badly hurts the reliability of individual weights: coefficients become unstable, can flip sign, and have wide confidence intervals, so you cannot say which feature matters.\n\nFixes if you need interpretable weights: drop or combine correlated features, use ridge regression, or use PCA (and lose some interpretability).',
          lookFor: 'Definition, VIF, the prediction-vs-weights distinction, and fixes.',
          criteria: [
            'Defines multicollinearity with an example',
            'Measures with correlation and VIF',
            'Prediction mostly fine, weights unreliable',
            'Gives fixes (drop, combine, ridge)',
          ],
          source: {
            label: 'Glassdoor, Google Product Analyst (London)',
            url: 'https://www.glassdoor.co.in/Interview/Google-Interview-E9079-RVW98486534.htm',
          },
          reportedAt: 'Jul 2025',
          round: 'Modelling',
        },
      ],
    },
    {
      id: 'sql',
      title: 'SQL, Python and data handling',
      blurb:
        'Every loop has some SQL; Meesho candidates reported a difficult SQL assignment. Write the query, then say what each part does and which edge case you checked.',
      questions: [
        {
          q: 'Find the rolling sum for the previous 7 days using SQL. (Asked at Google, Product Analyst, per Glassdoor)',
          answer:
            'Aggregate to one row per day first, then use a window frame.\n\n```sql\nWITH daily AS (\n  SELECT activity_date, SUM(amount) AS total\n  FROM events\n  GROUP BY activity_date\n)\nSELECT activity_date,\n       SUM(total) OVER (\n         ORDER BY activity_date\n         ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n       ) AS rolling_7d\nFROM daily\nORDER BY activity_date;\n```\n\nThe edge case to raise: ROWS counts rows, so if some days have no data, the window covers more than 7 calendar days. Fix it by joining to a calendar table so every date has a row (with 0), or use RANGE with an interval where the database supports it. Ask whether “previous 7 days” includes today.',
          lookFor: 'A correct window query, aggregating first, and the missing-dates edge case.',
          criteria: [
            'Aggregates to daily first',
            'Window frame 6 PRECEDING to CURRENT ROW',
            'Handles missing dates (calendar table or RANGE)',
            'Clarifies whether today is included',
          ],
          source: {
            label: 'Glassdoor, Google Product Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Google-Interview-E9079-RVW68034786.htm',
          },
          reportedAt: '2022',
          round: 'SQL',
        },
        {
          q: 'What is the difference between a left join and a right join, and when do you use which? (Asked at Dashverse, per AmbitionBox)',
          answer:
            "A LEFT JOIN keeps every row of the left table and adds matching rows from the right; where there is no match, the right side is NULL. A RIGHT JOIN does the same with the tables swapped.\n\nThey are interchangeable: A LEFT JOIN B gives the same rows as B RIGHT JOIN A. Most teams use only LEFT JOIN and put the table they want to keep first, which is easier to read.\n\nWhen to use: keep all users and attach their orders (users with no orders show NULL), then count them to find users who never ordered:\n```sql\nSELECT u.user_id\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.user_id\nWHERE o.order_id IS NULL;\n```\n\nTrap to mention: a filter on the right table in WHERE (o.status = 'delivered') turns the LEFT JOIN into an inner join; put it in the ON clause instead if you want to keep all users.",
          lookFor: 'Correct semantics, the equivalence, a practical use and the WHERE-filter trap.',
          criteria: [
            'Defines both joins correctly',
            'Notes they are mirror images',
            'Gives a “never ordered” example',
            'Mentions the WHERE vs ON trap',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'SQL',
        },
        {
          q: 'How is SQL used in product analysis? (Asked at Gritstone Technologies, per AmbitionBox)',
          answer:
            'Give four everyday uses, each with the kind of query.\n\n1. Funnels: count users at each step (viewed product → added to cart → paid) with conditional COUNT(DISTINCT user_id) or one CTE per step.\n2. Cohorts and retention: group users by signup week, then count who is active in later weeks (join events to signups, DATEDIFF, GROUP BY).\n3. Experiments: compare the metric between control and treatment, joining an assignment table to events.\n4. Segmentation and diagnosis: break a metric down by platform, city or app version to find where it moved.\n\nMention data hygiene: deduplicate events, use the right time zone, and exclude test or internal users before any analysis.',
          lookFor:
            'Concrete product uses (funnel, cohort, experiment, segmentation) and data hygiene.',
          criteria: [
            'Funnel queries',
            'Cohort and retention queries',
            'Experiment analysis',
            'Data cleaning points',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Interview',
        },
        {
          q: 'What is the difference between a unique key and a primary key? (Asked at ZeroCodeHR, per Glassdoor)',
          answer:
            'Both stop duplicate values in a column (or set of columns). The differences:\n\n- A table has one primary key; it can have many unique keys.\n- A primary key cannot contain NULL; a unique key usually allows NULL (how many NULLs depends on the database).\n- The primary key is the main identifier other tables refer to with foreign keys (orders.user_id → users.user_id).\n- Many databases build the primary key as the clustered index by default.\n\nExample: users.user_id is the primary key; users.email and users.phone are unique keys, since two users cannot share them but a phone may be missing.',
          lookFor: 'Count, NULL handling, the foreign-key role, and an example.',
          criteria: [
            'One primary key vs many unique keys',
            'NULL handling',
            'Primary key referenced by foreign keys',
            'A concrete example',
          ],
          source: {
            label: 'Glassdoor, ZeroCodeHR Product Analyst',
            url: 'https://www.glassdoor.co.in/Interview/ZeroCodeHR-Interview-E5084277-RVW93152991.htm',
          },
          round: 'Interview',
        },
        {
          q: 'What is a list comprehension? Write one to square every number from 1 to 9. (Asked at magicpin, per Glassdoor)',
          answer:
            'A list comprehension builds a list in one readable line from an iterable, optionally with a condition.\n\n```python\nsquares = [n * n for n in range(1, 10)]\n# [1, 4, 9, 16, 25, 36, 49, 64, 81]\n```\n\nWith a condition: [n * n for n in range(1, 10) if n % 2 == 0] gives [4, 16, 36, 64].\n\nNote: range(1, 10) stops before 10. For product data, the same idea in pandas is a vectorised column: df["x_sq"] = df["x"] ** 2, which is faster than looping.',
          lookFor: 'Correct syntax, the range boundary, and a condition example.',
          criteria: ['Correct comprehension', 'range(1, 10) boundary', 'Shows a filtered version'],
          source: {
            label: 'Glassdoor, magicpin Product Analyst',
            url: 'https://www.glassdoor.co.in/Interview/magicpin-Interview-E1047239-RVW78819824.htm',
          },
          round: 'Technical',
        },
        {
          q: 'You get a messy Excel sheet: work out what each row of data means. (Asked at DeltaX, Product Analyst, per GeeksforGeeks)',
          answer:
            'Treat it like detective work and talk through it.\n\n1. Look before you change anything: headers, units, blank rows, merged cells, totals mixed into data rows.\n2. Find the grain: what does one row represent? A user, an order, a day, a campaign? Check for an ID column and whether it repeats.\n3. Profile each column: type, range, blanks, odd values (dates stored as text, currency in two formats).\n4. Form hypotheses (“this looks like daily ad spend per campaign”) and check them with sums: do the rows add up to a total somewhere?\n5. Clean in a copy: split combined columns, fix types, remove duplicates and subtotal rows; note every change.\n6. Summarise: “Each row is one campaign-day; spend is in INR; 4% of rows are duplicates.”\n\nThe candidate who reported this said it was the hardest part because they had not prepared for it: practise on a messy public dataset.',
          lookFor: 'A calm method: find the grain, profile, hypothesise, check, clean in a copy.',
          criteria: [
            'Inspects before editing',
            'Identifies what one row represents',
            'Profiles columns and checks totals',
            'Cleans in a copy and documents changes',
          ],
          source: {
            label: 'GeeksforGeeks, DeltaX Product Analyst interview experience',
            url: 'https://www.geeksforgeeks.org/?p=1220268',
          },
          reportedAt: 'Apr 2024',
          round: 'Cultural round with team lead',
        },
      ],
    },
    {
      id: 'cases',
      title: 'Guesstimates, design tasks and process',
      blurb:
        'Startups test structured thinking with a guesstimate or a small design task. Say your structure first and state every assumption.',
      questions: [
        {
          q: 'Estimate the number of flights in the air over India at a given moment. (Asked at NoBroker, per AmbitionBox)',
          answer:
            'Clarify: domestic and international flights over Indian airspace, at a busy daytime hour.\n\nRoute: departures per day × average flight time ÷ hours of operation.\n\n- Domestic departures a day: assume about 3,200 (many hundreds of routes, the busiest airports handling several hundred each).\n- Average domestic flight: about 1.75 hours.\n- Most flights run over roughly 18 hours a day.\n- Domestic in the air ≈ 3,200 × 1.75 ÷ 18 ≈ 310.\n- Add international and overflights passing through Indian airspace: say another 100 to 150.\n- Total ≈ 400 to 450 at a busy hour; fewer at night.\n\nSanity check: compare with a live flight-tracking map of India, and say which assumption you would check first (daily departures).',
          lookFor: 'A clear formula, stated assumptions, time-of-day variation and a sanity check.',
          criteria: [
            'Clarifies scope and time',
            'Departures × flight time ÷ operating hours',
            'Adds international and overflights',
            'Sanity check and weakest assumption',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Guesstimate',
        },
        {
          q: 'Design a web application to meet a client’s needs, and write an SRS explaining how each feature solves a client problem. (Asked at DeltaX, Product Analyst, per GeeksforGeeks)',
          answer:
            'This is a take-home design task, then a review. Structure your write-up:\n\n1. Client problems: list them in the client’s words, ranked by impact.\n2. Users: who uses the app and their main job to be done.\n3. Features: one or two per problem, each with a line on which problem it solves. Cut anything that does not map to a problem.\n4. SRS: functional requirements per feature, non-functional ones (speed, security, roles), and acceptance criteria.\n5. Flows: the main user journey as a simple diagram or numbered steps.\n6. Edge cases and errors: what happens when data is missing, a user has no access, or a payment fails.\n7. Metrics: how the client will know it works.\n\nThe reporter advises against copying from the internet: interviewers question every feature and edge case in the review rounds.',
          lookFor: 'Problem-to-feature traceability, a usable SRS, edge cases and success metrics.',
          criteria: [
            'Starts from ranked client problems',
            'Every feature maps to a problem',
            'Functional and non-functional requirements',
            'Edge cases covered',
            'Success metrics',
          ],
          source: {
            label: 'GeeksforGeeks, DeltaX Product Analyst interview experience',
            url: 'https://www.geeksforgeeks.org/?p=1220268',
          },
          reportedAt: 'Apr 2024',
          round: 'Product design task',
        },
        {
          q: 'Explain the SDLC (software development life cycle). (Asked at Gritstone Technologies, per AmbitionBox)',
          answer:
            'SDLC is the set of stages software goes through: plan, requirements, design, build, test, deploy and maintain.\n\nFor a product analyst, say where you fit:\n- Plan and requirements: size the opportunity with data and define the success metric before anything is built.\n- Design: check event tracking is in the spec, so you can measure the feature.\n- Test: verify events fire correctly in staging.\n- Deploy: launch behind an A/B test or a gradual rollout.\n- Maintain: monitor the metric and report whether the feature worked.\n\nAdd that most product teams run this in short Agile sprints, so the cycle repeats every two weeks in small pieces.',
          lookFor: 'Correct stages and the analyst’s role in each, plus the Agile note.',
          criteria: [
            'Names the stages in order',
            'Places the analyst in each stage',
            'Mentions tracking and A/B rollout',
            'Notes Agile iteration',
          ],
          source: AB_Q,
          reportedAt: 'Dec 2026',
          round: 'Interview',
        },
      ],
    },
    {
      id: 'behavioural',
      title: 'Your experience',
      blurb:
        'Every loop asks about your past work. Pick one analysis where your finding changed a decision, and know its numbers.',
      questions: [
        {
          q: 'What did you do during your internship? (Asked at Meesho, Product Analyst, per Glassdoor)',
          answer:
            'Tell it as one analysis with a result, not a list of tasks, in about 90 seconds.\n\nExample shape: “At [company] I worked with the growth team. The question was why new users dropped after their first order. I pulled 3 months of order data with SQL and built cohort retention by acquisition channel. Users from one referral campaign retained 12 points worse; they had come for a one-time discount. I recommended capping that discount and moving budget to a channel with better retention, and the team changed the campaign the next month.”\n\nBe ready for follow-ups: the exact query logic, how you defined “retained”, what you would do differently. Meesho’s reported loop followed this with a hard SQL assignment, so expect your SQL claims to be tested.',
          lookFor:
            'A specific question, the method, the finding with a number, and the decision it changed.',
          criteria: [
            'One clear question',
            'The method (SQL, cohort, funnel)',
            'A finding with a number',
            'The decision it led to',
            'Ready for detail follow-ups',
          ],
          source: {
            label: 'Glassdoor, Meesho Product Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Meesho-Interview-E1503776-RVW26543517.htm',
          },
          reportedAt: '2021',
          round: 'Product manager round',
        },
      ],
    },
  ],
  plans: [
    {
      days: 'Days 1–7',
      title: 'If your interview is next week',
      tasks: [
        'Learn the metric toolkit: north star, AARRR, funnels, cohorts, churn and retention.',
        'Practise 3 “success metrics for X” and 3 “metric dropped” cases out loud.',
        '15 SQL queries: joins, GROUP BY, window functions (rolling sums, ranks).',
        'Know A/B testing end to end and explain precision vs recall in plain words.',
        'One mock interview, then fix the weakest answer.',
      ],
    },
    {
      days: 'Days 8–14',
      title: 'Two weeks out',
      tasks: [
        'Do a teardown of the company’s app: north star, supporting metrics, one A/B test you would run.',
        'Work through every question on this page without looking at the answers.',
        'Practise 5 guesstimates with a timer.',
        'Prepare two stories about an analysis that changed a decision.',
        'Two more mock interviews.',
      ],
    },
    {
      days: 'Days 15–30',
      title: 'A month out',
      tasks: [
        'Build one cohort retention analysis on a public dataset and publish the write-up.',
        'Learn the basics of a product analytics tool (Mixpanel or Amplitude free tiers).',
        'Read the company’s blog or annual report to learn its main metrics.',
        'Daily 20 minutes of SQL.',
        'One mock interview a week.',
      ],
    },
  ],
  resources: [
    {
      title: 'Data Analyst concepts and quiz',
      url: '/data-analyst/concepts',
      kind: 'Our guide',
      why: 'SQL, statistics and metric basics shared with product analyst interviews.',
      free: true,
    },
    {
      title: 'Product Manager concepts',
      url: '/product-manager/concepts',
      kind: 'Our guide',
      why: 'Product sense and metrics concepts product analysts are expected to know.',
      free: true,
    },
    {
      title: 'Trustworthy Online Controlled Experiments (Kohavi, Tang, Xu)',
      url: 'https://experimentguide.com/',
      kind: 'Book',
      why: 'The reference on A/B testing for product teams.',
    },
    {
      title: 'LeetCode SQL 50',
      url: 'https://leetcode.com/studyplan/top-sql-50/',
      kind: 'Tool',
      why: 'Joins, aggregations and window functions for the SQL rounds.',
      free: true,
    },
    {
      title: 'Guesstimate practice',
      url: '/guesstimate-practice',
      kind: 'Our guide',
      why: 'Nine guesstimates with structures and sanity checks.',
      free: true,
    },
    {
      title: 'Free mock interview',
      url: '/free-mock-interview',
      kind: 'Our guide',
      why: 'Answer metric and case questions out loud and get feedback.',
      free: true,
    },
  ],
  related: [
    { label: 'Data Analyst interview prep', href: '/data-analyst' },
    { label: 'Business Analyst interview prep', href: '/business-analyst' },
    { label: 'Product Manager interview prep', href: '/product-manager' },
    { label: 'Data Scientist interview prep', href: '/data-scientist' },
    { label: 'Guesstimate practice', href: '/guesstimate-practice' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a product analyst interview?',
      a: 'Mostly four kinds: product metrics (success metrics for a product, north star, churn and retention), diagnosing a metric change (low adoption, a drop), SQL (joins, window functions such as rolling sums), and experiments (A/B testing, explaining precision and recall). Startups add guesstimates and small product design tasks.',
    },
    {
      q: 'What is the salary of a product analyst in India?',
      a: 'AmbitionBox puts the average at ₹12 lakh a year from 1,400 salaries (0–10 years of experience, updated 16 Dec 2026), with the top 10% at ₹20 lakh or more. Company averages in our table run from ₹5 LPA (Cognizant) to ₹25.3 LPA (Blinkit); consumer apps such as Zomato, CRED and Zepto average above ₹21 LPA.',
    },
    {
      q: 'What is the difference between a product analyst and a data analyst?',
      a: 'A data analyst can support any team, such as finance or operations. A product analyst works with one product team on how users behave in the product and whether changes worked, so interviews focus more on product metrics and A/B tests.',
    },
    {
      q: 'Is SQL required for a product analyst?',
      a: 'Yes. Every loop we read tested some SQL, from join basics to window functions, and Meesho candidates reported a difficult SQL assignment. Python helps but is tested more lightly.',
    },
    {
      q: 'How do I become a product analyst as a fresher?',
      a: 'Learn SQL, product metrics and A/B testing, then do one product teardown or public-data analysis with a clear recommendation. Apply through campus drives (DeltaX and magicpin hire campus product analysts) and referrals, and practise metric cases out loud.',
    },
    {
      q: 'What is a north star metric?',
      a: 'The single metric that best captures the value a product gives its users and predicts long-term success, such as orders delivered on time for a food app. Teams pair it with a few supporting metrics and guardrails so they do not grow it in harmful ways.',
    },
  ],
}

export default productAnalyst
