import type { RoleHub } from './types'

// Financial analyst role hub (financial analyst, FP&A analyst, corporate finance analyst, finance analyst
// in banks and shared-service centres). Brief: docs/briefs/2026-12-22-financial-analyst-hub.md
// Sources opened on 2026-12-22 (day run, cloud; no browser pane):
// - Interview reports: Glassdoor review pages and Glassdoor question-list pages (each review shows its
//   company, job title and date), AmbitionBox company interview pages for the Financial Analyst title.
//   Aggregator "top 50 questions" lists are not used. The reading tool returns text through a summariser:
//   where the wording is a close paraphrase the question says "(paraphrased)".
// - Pay: AmbitionBox profile and company pages. From the cloud only the printed RANGE, the number of
//   salaries and the page's own "updated" date are visible; averages are locked. Pages say "annual salary"
//   and do not state base vs total. Goldman Sachs and Morgan Stanley are left out: their only figures
//   came from a reviews-page box with no date.
// - US Bureau of Labor Statistics, Occupational Outlook Handbook, Financial Analysts (page last modified
//   27 Aug 2026: May 2025 wages, 2025 jobs, 2025–35 projections).
// - Story: CFA Institute press release, 15 Jun 2023 ("60 years of the CFA Program").
// - Video: none yet. YouTube could not be reached to verify a video on this run (CLAUDE.md rule).

const abProfile = (r: string) => `https://www.ambitionbox.com/profile/${r}-salary`
const ab = (c: string) => `https://www.ambitionbox.com/salaries/${c}-salaries/financial-analyst`
const abInt = (c: string) =>
  `https://www.ambitionbox.com/interviews/${c}-interview-questions/financial-analyst`
const BLS_FA = 'https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm'
const CFA_60 = 'https://www.cfainstitute.org/about/press-releases/2023/60-years-cfa-program'

const financialAnalyst: RoleHub = {
  slug: 'financial-analyst',
  roleName: 'Financial Analyst',
  shortName: 'Financial Analyst',
  metaTitle: 'Financial Analyst Interview Questions 2026: 37 Real Ones',
  metaDescription:
    'Financial analyst interview prep: 37 questions candidates reported at Amazon, Google, Apple, Goldman Sachs, Deloitte, Oracle and TCS, with answers, rounds and pay.',
  keywords: [
    'financial analyst interview questions',
    'financial analyst interview questions and answers',
    'fp&a interview questions',
    'fp&a analyst interview questions',
    'finance analyst interview questions',
    'amazon financial analyst interview',
    'financial analyst technical interview questions',
    'variance analysis interview questions',
    'financial analyst salary in india',
    'fp&a analyst salary india',
    'financial analyst interview questions for freshers',
  ],
  heroTitle: 'Financial analyst interview prep: accounting, FP&A, valuation and the Excel round',
  heroDescription:
    '37 questions candidates reported at Amazon, Google, Apple, Goldman Sachs, Deloitte, Oracle, PwC and TCS, each with a model answer, plus the rounds, the case tasks and pay ranges.',
  directAnswer:
    'A financial analyst interview checks three things: that you know how the three financial statements work, that you can explain a number (a budget miss, a margin fall, a forecast) and that you can do it in Excel. In the reports we read, banks and big tech added a valuation or case question (WACC and DCF at PwC, break-even at Capital One, a vendor rating test at Amazon), Indian service firms such as TCS and Capgemini asked accounting basics, and Amazon built its rounds on leadership principles.',
  lastUpdated: '2026-12-22',
  story: {
    summary:
      'Financial analysis became a profession with its own exam in 1963, when the first Chartered Financial Analyst exam was held. The CFA Institute says the programme grew from an idea first conceived by Benjamin Graham. Today they work in investment firms, banks, consulting and other professional services, insurers and company finance teams (BLS).',
    born: { when: '15 Jun 1963', what: 'The first CFA exam is held in the United States' },
    rise: {
      when: '2025',
      what: 'The US counts 443,100 financial analyst jobs (BLS)',
    },
    milestones: [
      {
        when: '15 Jun 1963',
        title: 'The first CFA exam',
        detail:
          '284 professional investors sat the first Chartered Financial Analyst exam at 25 locations in the United States. About three months later 268 who passed were awarded the charter.',
        sourceLabel: 'CFA Institute, press release 15 Jun 2023',
        sourceUrl: CFA_60,
      },
      {
        when: '15 Jun 2023',
        title: 'Sixty years of the CFA Program',
        detail:
          'The CFA Institute said more than 190,000 people had earned the charter since the first exam in 1963.',
        sourceLabel: 'CFA Institute, press release 15 Jun 2023',
        sourceUrl: CFA_60,
      },
      {
        when: '2025',
        title: '443,100 financial analyst jobs in the US',
        detail:
          'The Bureau of Labor Statistics counts 377,200 financial and investment analysts and 66,000 financial risk specialists, and projects 7% growth from 2025 to 2035.',
        sourceLabel: 'US Bureau of Labor Statistics, Occupational Outlook Handbook',
        sourceUrl: BLS_FA,
      },
    ],
    why: [
      'Every company that spends money needs someone to plan it, track it and explain the gap between the plan and what happened.',
      'Banks, consulting firms and global companies run finance teams in India: AmbitionBox lists about 4,100 financial analyst salaries at Accenture, 2,600 at Wells Fargo and 1,700 at TCS alone.',
      'The role is a common first step towards FP&A manager, finance business partner, controller or CFO.',
    ],
  },
  aiAngle:
    'AI tools can now draft variance commentary, write Excel formulas and summarise reports, so the parts that stay with you are the judgment ones: which number matters, why it moved, and what the business should do. Learn to check an AI-written formula or summary against the source data; then spend your preparation on explaining numbers out loud.',
  mustKnow:
    'Our advice for every technical question: tie it back to the three statements. A change in depreciation, inventory, a bonus or a debt payment shows up in the income statement, the balance sheet and the cash flow statement; say where, in that order, and what happens to cash. Many accounting and modelling questions on this page are a version of that.',
  whatTheRoleIs: [
    'FP&A (financial planning and analysis) analysts build the budget and the forecast, compare actual results with them every month, and explain the gaps to managers. This is what “financial analyst” usually means at companies such as Amazon, Google, Apple and Oracle.',
    'In banks and investment firms, analysts value companies and securities, build models and write research or credit notes. Titles vary: investment banking analyst, equity research analyst, credit analyst, financial analyst.',
    'In India many “financial analyst” jobs sit in global capability and shared-service centres (Wells Fargo, Amex, JPMorgan, Deloitte, Genpact, TCS, Capgemini) and include record-to-report, month-end close and reporting. Read the job post closely: FP&A, accounting operations and valuation are different jobs.',
  ],
  expectationLabels: {
    nav: 'Company FP&A vs banks and firms',
    title: 'What hiring managers expect: company FP&A vs banks, advisory and finance operations',
    sub: 'Companies hire for planning and explaining numbers; banks and advisory firms for valuation and accuracy.',
    a: 'FP&A or corporate finance (inside a company)',
    b: 'Banks, advisory and finance operations centres',
    aNote: 'Amazon, Google, Apple, Oracle, Visa',
    differenceTitle: 'How financial analyst roles differ from nearby roles',
  },
  expectations: {
    b2b: {
      headline: 'FP&A: can you build a forecast and explain why actuals missed it?',
      points: [
        'Expect budget and forecast questions. Oracle asked “Difference between Forecast and Budget”.',
        'Expect a variance question: Google asked why a $500M expense projection could be off by $1M, and why operating margin could fall.',
        'Expect Excel or a case: Visa ran a round with an Excel workbook; Apple, a technical case study and a presentation to management (San Francisco, Feb 2026).',
        'Amazon rounds are built on leadership principles; some reviewers also got technical questions (Sunnyvale, Aug 2026: technical except the Bar Raiser).',
      ],
      metrics: [
        'Forecast accuracy (actual vs forecast)',
        'Operating expense vs budget',
        'Gross and operating margin',
        'Cash flow and working capital',
      ],
    },
    b2c: {
      headline: 'Banks, advisory and operations centres: do you know the technical basics cold?',
      points: [
        'Valuation: PwC asked about WACC, EBITDA and DCF; Visa about the time value of money.',
        'Accounting: Deloitte asked depreciation vs amortisation, TCS the golden rules of accounting.',
        'Markets: Goldman Sachs asked clean price vs dirty price, TCS capital vs money market.',
        'Process roles ask about record-to-report and the month-end process (TCS, Capgemini).',
      ],
      metrics: [
        'Accuracy and on-time close',
        'Model quality and assumptions',
        'Valuation range and the reasons behind it',
        'Ratios: margins, leverage, coverage, returns',
      ],
    },
    difference: [
      'Versus accountant: the accountant records what happened and closes the books; the financial analyst uses those numbers to plan and explain.',
      'Versus investment banking analyst: banking analysts value companies for deals and work longer deal hours; corporate financial analysts plan and track one company’s money.',
      'Versus business or data analyst: they analyse operations or product data; the financial analyst owns the money view: revenue, cost, margin and cash.',
      'Versus equity research analyst: research analysts value listed companies and publish views for investors; FP&A analysts work on one company from the inside.',
    ],
  },
  skills: [
    {
      area: 'Accounting',
      items: [
        'The three statements and how a change flows through them',
        'Accruals, depreciation, amortisation and working capital',
        'Month-end close and reconciliations',
        'Indian basics for local roles: golden rules, Ind AS, GST on costs',
      ],
    },
    {
      area: 'Planning and analysis',
      items: [
        'Budget, forecast and rolling forecast',
        'Variance analysis: price, volume and mix',
        'Unit economics and break-even',
        'One-page commentary a manager can act on',
      ],
    },
    {
      area: 'Valuation and corporate finance',
      items: [
        'Time value of money, NPV and IRR',
        'WACC, CAPM and DCF',
        'Multiples: EV/EBITDA, P/E',
        'Ratios: margins, leverage, liquidity, returns',
      ],
    },
    {
      area: 'Tools',
      items: [
        'Excel: lookups, SUMIFS, pivot tables, charts, a clean three-tab model',
        'An ERP or reporting tool named in the post (SAP, Oracle, Hyperion, Anaplan)',
        'Basic SQL or Power BI for bigger data',
        'PowerPoint for a one-slide summary',
      ],
    },
  ],
  getHired: {
    intro:
      'A finance CV is read for what you analysed, the size of it and what changed because of your work. Freshers can use internships, a college finance club, a CA or CFA level, or a model of a listed company. The strong bullets below are illustrative; use your own numbers.',
    bullets: [
      {
        weak: 'Prepared monthly reports.',
        strong:
          'Built the monthly opex report for a ₹40 crore cost base across 6 departments; cut the close-to-report time from 8 to 4 working days with one linked Excel model.',
      },
      {
        weak: 'Did variance analysis.',
        strong:
          'Explained a 6% marketing overspend as 4 points of timing and 2 points of rate; the CFO moved ₹1.2 crore to the next quarter instead of cutting campaigns.',
      },
      {
        weak: 'Worked on forecasting.',
        strong:
          'Rebuilt the quarterly revenue forecast by region and product; forecast error fell from 9% to 3% over three quarters.',
      },
      {
        weak: 'Interested in valuation.',
        strong:
          'Built a DCF of a listed Indian FMCG company from its annual report; tested three WACC cases and wrote a one-page note on why the market price implied 12% growth.',
      },
    ],
    resumeTips: [
      'Lead each job with one result: a report sped up, a forecast made more accurate, a cost found.',
      'Show the size of what you handled: the budget, the cost base, the number of entities.',
      'Name the tools the post names: Excel, SAP or Oracle, Hyperion or Anaplan, Power BI, SQL.',
      'List CA, CMA or CFA levels with the attempt date if passed.',
      'Keep it to one page with a short skills line; recruiters scan for FP&A, variance, forecast and month-end close.',
    ],
    channels: [
      {
        name: 'Campus and off-campus drives',
        how: 'Service firms (TCS, Capgemini, Genpact, Accenture) and bank operations centres hire B.Com, BBA and MBA freshers in batches with an aptitude test and a short technical round.',
      },
      {
        name: 'Career pages and LinkedIn',
        how: 'Search “Financial Analyst”, “FP&A Analyst”, “Finance Analyst”, “Business Finance” and “Corporate Finance Analyst”. Filter by city: Bengaluru, Hyderabad, Gurugram, Mumbai and Pune have most of them.',
      },
      {
        name: 'Message the finance manager',
        how: 'Send a short note with one observation from the company’s last quarterly results. It shows you can read a report, which is the job.',
      },
      {
        name: 'Accounting or audit first',
        how: 'Audit, accounts payable or record-to-report roles are common ways into FP&A after a year or two.',
      },
    ],
    outreach: {
      title: 'A note to a finance manager',
      body: 'Hi [Name], I am applying for the [role] at [Company] ([link]).\n\nI read your Q[ ] results: [one observation, e.g. operating margin moved from X% to Y% while revenue grew Z%]. My guess at the driver is [one sentence]. At [college/job] I [built / explained / cut] [result].\n\nCould I have 15 minutes to learn how your team plans the year?\n\n[Your name]',
      note: 'Keep it under 90 words, one observation only. One follow-up after 4–5 days, then stop.',
    },
    proofOfWork: {
      title: 'A one-page variance note on a real company',
      why: 'Several loops we read had an Excel round, a case or a test (Visa, Apple, Capital One, Amazon). A short note on a listed company’s latest results shows you can read statements and explain a number, and rehearses the hardest round.',
      steps: [
        'Pick a listed company and download its last two quarterly results.',
        'Put revenue, gross margin, operating expenses and operating profit side by side in Excel.',
        'Explain the biggest change in three bullets: price or volume, cost lines, one-offs.',
        'End with one question you would ask management; practise presenting it in three minutes.',
      ],
    },
  },
  process: [
    {
      companyType: 'Big tech FP&A (Amazon, Glassdoor reviews Aug–Sep 2026)',
      rounds: [
        'Online assessment (one report: rate vendors from their characteristics)',
        'Interviews built on Amazon leadership principles',
        'Technical questions in some loops (Sunnyvale: every round except the Bar Raiser; Nashville: all behavioural)',
        'Bar Raiser round, behavioural',
      ],
    },
    {
      companyType: 'Bank (Morgan Stanley, New York, Oct 2024)',
      rounds: [
        '30-minute HR screening call',
        'Online aptitude and technical assessment (60–90 minutes)',
        'One-hour video interview, technical and behavioural, with a junior analyst and an associate',
      ],
    },
    {
      companyType: 'Card and fintech companies (Capital One, Toronto, Aug 2025; Visa, Feb 2026)',
      rounds: [
        'First round: a simple profitability case plus behavioural questions (Capital One)',
        'In person: a one-hour case and a 30-minute behavioural interview back to back (Capital One)',
        'Technical round on video with an Excel workbook, run by the hiring manager (Visa)',
      ],
    },
    {
      companyType: 'India service firms (TCS, Feb 2025; Capgemini campus, Jan 2023)',
      rounds: [
        'Résumé shortlist and an aptitude test or an assignment with accounting questions',
        'Communication or one-on-one round: about you, your past role, record-to-report experience',
        'Technical round: accounting basics',
        'HR: shift timings and salary',
      ],
    },
  ],
  pay: {
    title: 'Pay: India ranges by title and company (AmbitionBox), US medians (BLS)',
    headline: '₹1–21.7 LPA at 16 firms (AmbitionBox) · US median $103,570',
    intro:
      'AmbitionBox shows a range of ₹2.1 lakh to ₹13 lakh a year for financial analysts in India (about 48,400 salaries) and ₹3.1 lakh to ₹18.5 lakh for senior financial analysts (about 17,400). Company ranges for the financial analyst title run from ₹1–8.5 lakh at TCS to ₹10.2–19 lakh at Amazon and ₹6.5–21.7 lakh at American Express. In the US the Bureau of Labor Statistics puts the median at $103,570 (May 2025).',
    tables: [
      {
        region: 'India: range by job title (AmbitionBox)',
        tab: 'India · by title',
        currency: 'INR (₹, lakh per annum, lowest to highest typical salary)',
        rows: [
          {
            band: 'Investment Banking Analyst (about 3,000 salaries)',
            experience: 'Under 1–4 yrs · page dated 10 Mar 2025',
            value: '₹2.4–30 LPA',
            url: abProfile('investment-banking-analyst'),
          },
          {
            band: 'FP&A Financial Analyst (329 salaries)',
            experience: 'Under 1–10 yrs · page dated 25 Mar 2025',
            value: '₹4.9–20 LPA',
            url: abProfile('fpa-financial-analyst'),
          },
          {
            band: 'Equity Analyst (497 salaries)',
            experience: 'Under 1–8 yrs · page dated 12 Mar 2025',
            value: '₹1.8–19.5 LPA',
            url: abProfile('equity-analyst'),
          },
          {
            band: 'Senior Financial Analyst (about 17,400 salaries)',
            experience: '2–10 yrs · page dated 28 Dec 2024',
            value: '₹3.1–18.5 LPA',
            url: abProfile('senior-financial-analyst'),
          },
          {
            band: 'Financial Analyst (about 48,400 salaries)',
            experience: '1–8 yrs · page dated 12 Mar 2025',
            value: '₹2.1–13 LPA',
            url: abProfile('financial-analyst'),
          },
        ],
        note: 'Ranges printed on each AmbitionBox profile page, read 22 Dec 2026 (the pages carry their own “updated” dates from Dec 2024 to Mar 2025). AmbitionBox does not say whether these are base or total pay. Averages are not shown here because they could not be read from our side.',
        sourceLabel: 'AmbitionBox salary profile pages',
        sourceUrl: abProfile('financial-analyst'),
        asOf: 'Read Dec 22, 2026 (pages dated Dec 2024–Mar 2025)',
      },
      {
        region: 'India: range by company, Financial Analyst title (AmbitionBox)',
        tab: 'India · by company',
        currency: 'INR (₹, lakh per annum, lowest to highest typical salary)',
        rows: [
          {
            band: 'American Express (339 reports)',
            experience: '0–8 yrs · Feb 2025',
            value: '₹6.5–21.7 LPA',
            url: ab('amex'),
          },
          {
            band: 'Amazon (515 reports)',
            experience: '0–9 yrs · Dec 2024',
            value: '₹10.2–19 LPA',
            url: ab('amazon'),
          },
          {
            band: 'Barclays (186 reports)',
            experience: '0–5 yrs · Jan 2025',
            value: '₹6.6–18 LPA',
            url: ab('barclays'),
          },
          {
            band: 'JPMorgan Chase (about 1,100 reports)',
            experience: '0–9 yrs · Jul 2025',
            value: '₹8.3–15.5 LPA',
            url: 'https://www.ambitionbox.com/salaries/jpmorgan-chase-and-co-dot-salaries/financial-analyst',
          },
          {
            band: 'Deloitte (842 reports)',
            experience: '0–8 yrs · Mar 2025',
            value: '₹2.9–12.6 LPA',
            url: ab('deloitte'),
          },
          {
            band: 'EY GDS (84 reports)',
            experience: '0–5 yrs · Feb 2025',
            value: '₹3–11.3 LPA',
            url: ab('eygbs'),
          },
          {
            band: 'Accenture (about 4,100 reports)',
            experience: '0–12 yrs · Mar 2025',
            value: '₹2.8–11 LPA',
            url: ab('accenture'),
          },
          {
            band: 'Genpact (438 reports)',
            experience: '1–9 yrs · Mar 2025',
            value: '₹1.3–10.5 LPA',
            url: ab('genpact'),
          },
          {
            band: 'HSBC (79 reports)',
            experience: '0–5 yrs · Feb 2025',
            value: '₹2.4–10 LPA',
            url: ab('hsbc-group'),
          },
          {
            band: 'Wells Fargo (about 2,600 reports)',
            experience: '0–7 yrs · Mar 2025',
            value: '₹2.1–9 LPA',
            url: ab('wells-fargo'),
          },
          {
            band: 'Capgemini (318 reports)',
            experience: '0–6 yrs · Mar 2025',
            value: '₹1.5–9 LPA',
            url: ab('capgemini'),
          },
          {
            band: 'Infosys (119 reports)',
            experience: '1–9 yrs · Mar 2025',
            value: '₹2.1–8.8 LPA',
            url: ab('infosys'),
          },
          {
            band: 'KPMG India (107 reports)',
            experience: '0–4 yrs · Mar 2025',
            value: '₹2–8.7 LPA',
            url: ab('kpmg-india'),
          },
          {
            band: 'TCS (about 1,700 reports)',
            experience: '0–9 yrs · Mar 2025',
            value: '₹1–8.5 LPA',
            url: ab('tcs'),
          },
          {
            band: 'Cognizant (99 reports)',
            experience: '1–6 yrs · Jan 2025',
            value: '₹1.5–8.2 LPA',
            url: ab('cognizant'),
          },
          {
            band: 'Wipro (about 1,000 reports)',
            experience: '0–6 yrs · Jan 2025',
            value: '₹1.6–8.1 LPA',
            url: ab('wipro'),
          },
        ],
        note: 'Salary range on each company’s AmbitionBox page for the title Financial Analyst, read 22 Dec 2026; the month beside the experience range is the page’s own “updated” date. Where AmbitionBox shows a fixed and variable split for most employees: American Express 90% fixed, Genpact 88% fixed. The same title means different work at different firms (FP&A at Amazon, reporting or operations at many service firms), which explains much of the spread. Goldman Sachs and Morgan Stanley are left out because their figures had no date.',
        sourceLabel: 'AmbitionBox company salary pages',
        sourceUrl: ab('amazon'),
        asOf: 'Read Dec 22, 2026',
      },
      {
        region: 'United States: annual wage (Bureau of Labor Statistics)',
        tab: 'US · BLS',
        currency: 'USD ($ per year, May 2025)',
        rows: [
          {
            band: 'Financial and investment analysts, top 10% earn more than',
            experience: 'All levels',
            value: '$180,860',
            url: BLS_FA,
          },
          {
            band: 'Financial and investment analysts in securities and investments, median',
            experience: 'All levels',
            value: '$124,370',
            url: BLS_FA,
          },
          {
            band: 'Financial risk specialists, median',
            experience: 'All levels',
            value: '$117,330',
            url: BLS_FA,
          },
          {
            band: 'Financial analysts (all), median',
            experience: 'All levels',
            value: '$103,570',
            url: BLS_FA,
          },
          {
            band: 'Financial and investment analysts, lowest 10% earn less than',
            experience: 'All levels',
            value: '$63,720',
            url: BLS_FA,
          },
        ],
        note: 'From the BLS Occupational Outlook Handbook page last modified 27 Aug 2026. Median pay for financial and investment analysts by industry: securities and financial investments $124,370, management of companies $101,760, professional, scientific and technical services $101,540, credit intermediation $100,120, insurance carriers $95,830. Nearby: budget analysts $91,640, financial managers $166,570.',
        sourceLabel: 'US Bureau of Labor Statistics, Occupational Outlook Handbook',
        sourceUrl: BLS_FA,
        asOf: 'May 2025 wages; read Dec 22, 2026',
      },
    ],
  },
  hiring: {
    title: 'How many financial analyst jobs there are in the US',
    segments: true,
    intro:
      'The US Bureau of Labor Statistics counts 443,100 financial analyst jobs in 2025: 377,200 financial and investment analysts and 66,000 financial risk specialists. It projects 7% growth from 2025 to 2035, about 32,000 more jobs, with about 29,500 openings a year.',
    companies: [
      {
        name: 'Financial and investment analysts',
        count: 377200,
        segment: 'Part of +7% projected by 2035',
      },
      {
        name: 'Financial risk specialists',
        count: 66000,
        segment: 'Part of +7% projected by 2035',
      },
    ],
    method:
      'Employment in 2025 from the BLS Occupational Outlook Handbook, Financial Analysts (page last modified 27 Aug 2026). The 7% projection is for both groups together. These are US jobs, not India, and not new hires. Typical entry: a bachelor’s degree.',
    sourceLabel: 'US Bureau of Labor Statistics',
    sourceUrl: BLS_FA,
    countLabel: 'jobs',
    figureSub: 'Jobs in the US in 2025, with the BLS projection for 2025 to 2035.',
    asOf: 'Read Dec 22, 2026',
  },
  questionGroups: [
    {
      id: 'why',
      title: 'About you and why finance',
      blurb:
        'Short and specific: one piece of analysis you did, one reason this company or team, and nothing you cannot back up.',
      questions: [
        {
          q: 'Tell me about yourself. Introduce yourself. (Asked at Goldman Sachs, Financial Analyst, per Glassdoor)',
          answer:
            'This was a recorded video answer with about 30 seconds to prepare and one take, so have a 60–90 second version ready. Use three beats: present (what you study or do now), one proof (a piece of analysis with a number: “I built the monthly cost report for a ₹40 crore budget and cut the time to close it by half”), and why this role (“I want to work on numbers that a business decision depends on, and this team does that for [division]”). End there. Do not list every job or every course.',
          lookFor:
            'A clear, short story with one concrete piece of finance work and a reason that fits the role.',
          criteria: [
            'Under 90 seconds',
            'One piece of analysis with a number',
            'A reason that fits this role',
            'Calm delivery on camera',
          ],
          source: {
            label: 'Glassdoor, Goldman Sachs Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Goldman-Sachs-Interview-E2800-RVW84716879.htm',
          },
          reportedAt: 'Jan 2026',
          round: 'Recorded video interview',
        },
        {
          q: 'Why do you want to work at Morgan Stanley? (Asked at Morgan Stanley, Financial Analyst, per Glassdoor)',
          answer:
            'Make it specific to the firm and the team, not to “a leading bank”. Read the latest annual report or results and pick one fact you can talk about, for example which business grew and what that means for the finance team you would join. Then link it to you: “I like work where the numbers feed a decision; a finance team supporting [business] does exactly that, and my [internship/role] in [area] is the closest thing I have done.” Close with what you want to learn there.',
          lookFor:
            'Evidence of research on the firm and a believable link between the team’s work and the candidate’s experience.',
          criteria: [
            'Names something real about the firm',
            'Links it to the team’s work',
            'Ties in own experience',
            'Avoids generic praise',
          ],
          source: {
            label: 'Glassdoor, Morgan Stanley Financial Analyst (New York)',
            url: 'https://www.glassdoor.com/Interview/Morgan-Stanley-Interview-E2282-RVW91524264.htm',
          },
          reportedAt: 'Oct 2024',
          round: 'First-round video interview',
        },
        {
          q: 'Walk me through your background, then give examples of financial analysis work you have done. (Asked at Citi, Financial Analyst, per Glassdoor)',
          answer:
            'Give the background in 30 seconds, then two examples in a fixed shape: the question the business had, the data you used, what you found, and what changed. Example: “Sales asked why discounts had grown. I pulled six months of invoices, split the discount by region and product, and found one region gave 80% of it on two products. The head of sales set a sign-off limit the next month.” Use your real numbers, and be ready to explain how you built it in Excel.',
          lookFor:
            'Examples with a clear business question, real data, a finding and an outcome, not a list of duties.',
          criteria: [
            'Short background',
            'Question, data, finding, result',
            'Explains the method',
            'Two different examples',
          ],
          source: {
            label: 'Glassdoor, Citi Financial Analyst (London)',
            url: 'https://www.glassdoor.com.au/Interview/Citi-Financial-Analyst-Interview-Questions-EI_IE8843.0,4_KO5,22.htm',
          },
          reportedAt: 'Jul 2025',
        },
        {
          q: 'What is finance? Tell us about your previous job role. (Asked at Capgemini, Financial Analyst, per Glassdoor)',
          answer:
            'A simple, confident definition works: “Finance is how a business gets money, decides where to spend it and checks whether the spending paid off. In a company that means raising and managing money, planning and budgeting, and reporting results.” Then move to your last role in two or three sentences: the process you owned (for example accounts payable or month-end reporting), its volume, and one improvement you made. Service firms want to know you can step into a process on day one.',
          lookFor:
            'A clear definition in plain words, then a concrete description of the process the candidate has run.',
          criteria: [
            'One-sentence definition',
            'Names the process owned',
            'Gives volume or scale',
            'One improvement made',
          ],
          source: {
            label: 'Glassdoor, Capgemini Financial Analyst (Airoli)',
            url: 'https://www.glassdoor.co.in/Interview/Capgemini-Interview-E3803-RVW97227183.htm',
          },
          reportedAt: 'May 2025',
          round: 'HR and manager round',
        },
        {
          q: 'What are the future trends in the finance sector? (Asked at EY, Finance Analyst, per Glassdoor)',
          answer:
            'Pick two or three trends and say what each means for a finance analyst’s work, rather than listing buzzwords. For example: automation and AI in reporting (less time preparing numbers, more time explaining them), real-time payments such as UPI in India (more data, faster cash), and stricter rules on data and disclosure. Give one example of how you would use one of them: “I would use an AI assistant to draft the first version of monthly variance comments, then check every number against the ledger.”',
          lookFor:
            'Two or three real trends, each tied to what changes in the analyst’s daily work.',
          criteria: [
            'Two or three real trends',
            'Says what each changes',
            'One personal example',
            'No unsupported numbers',
          ],
          source: {
            label: 'Glassdoor, EY Finance Analyst (New Delhi)',
            url: 'https://www.glassdoor.com/Interview/EY-Interview-E2784-RVW43834579.htm',
          },
          reportedAt: 'Mar 2025',
        },
      ],
    },
    {
      id: 'accounting',
      title: 'Accounting and the three statements',
      blurb:
        'The base of every finance interview. Say where a change shows up in the income statement, balance sheet and cash flow statement, in that order.',
      questions: [
        {
          q: 'Describe the three financial statements to someone who doesn’t know what they are. (Asked at Wells Fargo, Financial Analyst, per Glassdoor)',
          answer:
            'Use plain words and one link between them. The income statement shows what the business earned and spent over a period, ending in profit. The balance sheet is a snapshot on one date: what it owns (assets), what it owes (liabilities) and what belongs to the owners (equity). The cash flow statement shows how cash actually moved, split into operating, investing and financing. The link: profit flows into retained earnings on the balance sheet, and the cash flow statement starts from profit and adjusts for non-cash items such as depreciation to reach the change in cash, which matches the cash line on the balance sheet.',
          lookFor:
            'Plain-language definitions of all three and at least one correct link between them.',
          criteria: [
            'Period vs point-in-time',
            'Three cash flow sections',
            'Profit to retained earnings',
            'Cash ties to the balance sheet',
          ],
          source: {
            label: 'Glassdoor financial analyst questions list (Wells Fargo)',
            url: 'https://clear.glassdoor.nl/Interview/financial-analyst-interview-questions-SRCH_KO0,17.htm',
          },
          reportedAt: 'Oct 2014',
        },
        {
          q: 'Why are dividends not part of the income statement? (Asked at Dana Incorporated, Senior Financial Analyst, per Glassdoor)',
          answer:
            'Because a dividend is not a cost of running the business; it is a distribution of profit to the owners after profit has been earned. So it never reduces net income. It reduces retained earnings in equity on the balance sheet, and the cash paid appears in the financing section of the cash flow statement. Interest is different: it is a cost of borrowing, so it does go through the income statement.',
          lookFor:
            'Understands the difference between an expense and a distribution to owners, and where the dividend does show up.',
          criteria: [
            'Distribution, not an expense',
            'Reduces retained earnings',
            'Financing cash outflow',
            'Contrasts with interest',
          ],
          source: {
            label: 'Glassdoor financial analyst questions list (Dana Incorporated)',
            url: 'https://clear.glassdoor.nl/Interview/financial-analyst-interview-questions-SRCH_KO0,17.htm',
          },
          reportedAt: 'May 2010',
        },
        {
          q: 'What is the difference between depreciation and amortisation? (Asked at Deloitte, Financial Analyst, per Glassdoor)',
          answer:
            'Both spread the cost of a long-lived asset over the years it is used. Depreciation is for tangible assets such as machines, buildings and laptops; amortisation is for intangible assets such as software licences, patents and some acquired customer lists. Both are non-cash expenses: they lower profit and the asset’s book value, and are added back in the cash flow statement. Example: a ₹10 lakh machine with a 5-year life and no scrap value, on a straight line, gives ₹2 lakh of depreciation a year.',
          lookFor: 'Tangible vs intangible, non-cash, and how both move through the statements.',
          criteria: [
            'Tangible vs intangible',
            'Spreads cost over useful life',
            'Non-cash, added back',
            'A small worked example',
          ],
          source: {
            label: 'Glassdoor, Deloitte Financial Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Deloitte-Interview-E2763-RVW53973567.htm',
          },
          reportedAt: 'Aug 2026',
        },
        {
          q: 'What are the golden rules of accounting? (Asked at TCS, Financial Analyst, per AmbitionBox)',
          answer:
            'The three rules taught in Indian accounting, one per type of account. Personal accounts (people and firms): debit the receiver, credit the giver. Real accounts (assets): debit what comes in, credit what goes out. Nominal accounts (expenses, income, gains, losses): debit all expenses and losses, credit all income and gains. Example: you pay ₹5,000 rent in cash. Rent is nominal, an expense, so debit rent; cash is real and goes out, so credit cash. You can also give the modern version: debits increase assets and expenses, credits increase liabilities, equity and income.',
          lookFor: 'All three rules stated correctly with one journal entry worked out loud.',
          criteria: [
            'Personal, real, nominal',
            'Rule for each correct',
            'One worked entry',
            'Knows the modern equivalent',
          ],
          source: {
            label: 'AmbitionBox, TCS Financial Analyst interviews',
            url: abInt('tcs'),
          },
          reportedAt: 'Jun 2023',
          round: 'Technical',
        },
        {
          q: 'What is the difference between profit and revenue? (Asked at Capgemini, Financial Analyst, per AmbitionBox)',
          answer:
            'Revenue is the money earned from selling goods or services before any costs. Profit is what is left after costs. There are several profits: gross profit (revenue minus cost of goods sold), operating profit or EBIT (after operating expenses), and net profit (after interest and tax). Example: revenue ₹100, COGS ₹60, operating expenses ₹25, interest and tax ₹5: gross profit ₹40, operating profit ₹15, net profit ₹10. A business can grow revenue and still lose money if costs grow faster.',
          lookFor: 'A clear definition and the layers of profit, ideally with a small example.',
          criteria: [
            'Revenue is before costs',
            'Names gross, operating, net',
            'Small worked example',
            'Growth vs profitability point',
          ],
          source: {
            label: 'AmbitionBox, Capgemini Financial Analyst interviews',
            url: abInt('capgemini'),
          },
          round: 'One-on-one',
        },
        {
          q: 'How would you approach analysing the financial performance of a company using its financial statements? (Asked at Microsoft, Financial Analyst, per Glassdoor)',
          answer:
            'Work from growth to profit to cash to risk, and compare against last year and peers. 1) Growth: revenue by segment and why it moved. 2) Profitability: gross, operating and net margin over three years. 3) Cash: operating cash flow vs net profit (cash much lower than profit is a warning), capex, free cash flow. 4) Working capital: receivable, inventory and payable days. 5) Balance sheet risk: debt to equity, interest cover, liquidity. 6) Returns: ROE and ROCE. Finish with two or three conclusions and what you would ask management.',
          lookFor:
            'A structured order (growth, margins, cash, working capital, leverage, returns) and comparisons over time and with peers.',
          criteria: [
            'Structured order',
            'Profit vs cash check',
            'Compares over time and peers',
            'Ends with conclusions',
          ],
          source: {
            label: 'Glassdoor, Microsoft Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Microsoft-Interview-E1651-RVW1701845.htm',
          },
          reportedAt: 'Jul 2024',
        },
        {
          q: 'What is Ind AS? (Asked at Goldman Sachs, Financial Analyst, per AmbitionBox: reported as a one-line technical topic)',
          answer:
            'Ind AS are the Indian Accounting Standards, formulated by the ICAI, notified by the Ministry of Corporate Affairs and converged with IFRS, the international standards. They apply to listed companies and larger unlisted companies above set thresholds; smaller companies can use the older Indian GAAP (Accounting Standards). Two examples where Ind AS changed things: Ind AS 116 brought most leases onto the balance sheet, and Ind AS 115 sets how and when revenue is recognised. For an analyst this matters when comparing companies or years prepared under different rules.',
          lookFor:
            'Knows what Ind AS is, that it is converged with IFRS, who must use it, and one example standard.',
          criteria: [
            'Indian standards converged with IFRS',
            'Who must apply them',
            'One example standard',
            'Why it matters for comparisons',
          ],
          source: {
            label: 'AmbitionBox, Goldman Sachs Financial Analyst interviews',
            url: abInt('goldman-sachs'),
          },
          reportedAt: 'Dec 2024',
          round: 'Technical',
        },
        {
          q: 'Practice (our worked example, not a reported question): depreciation rises by ₹100 and the tax rate is 25%. Walk me through the three statements.',
          answer:
            'Income statement: pre-tax income falls by ₹100, tax falls by ₹25, so net income falls by ₹75. Cash flow statement: start from net income (−₹75) and add back depreciation (+₹100) because it is non-cash: operating cash flow rises by ₹25, the tax saved. Balance sheet: PP&E falls by ₹100 and cash rises by ₹25, so assets fall by ₹75; retained earnings fall by ₹75, so equity falls by ₹75. Both sides fall by ₹75 and it balances. Interviewers then often change one item (inventory bought with cash, a debt repayment), so practise the same three steps.',
          lookFor:
            'The three statements in order, the tax effect, the add-back, and a balance sheet that balances.',
          criteria: [
            'Net income −75 after tax',
            'Adds back depreciation',
            'Cash +25',
            'Balance sheet balances',
          ],
        },
      ],
    },
    {
      id: 'fpa',
      title: 'FP&A: budgets, forecasts and variances',
      blurb:
        'The daily work of most financial analysts. Show you can separate timing from real changes and price from volume.',
      questions: [
        {
          q: 'What is the difference between a forecast and a budget? (Asked at Oracle, Financial Analyst, Bengaluru, per Glassdoor)',
          answer:
            'A budget is the plan set before the year starts and approved by management; it is a target and usually does not change. A forecast is the current best estimate of where the year will land, updated during the year (monthly or quarterly) as actuals come in. You compare actuals against both: against budget to see if you are meeting the plan, against the latest forecast to see if you are where you expected to be. A rolling forecast always looks the same distance ahead, for example the next 12 months.',
          lookFor:
            'Target vs best estimate, fixed vs updated, and how each is used in the monthly review.',
          criteria: [
            'Budget is a fixed target',
            'Forecast is updated',
            'Compares actuals to both',
            'Mentions rolling forecasts',
          ],
          source: {
            label: 'Glassdoor, Oracle Financial Analyst (Bengaluru)',
            url: 'https://www.glassdoor.com/Interview/Oracle-Interview-E1737-RVW79960160.htm',
          },
          reportedAt: 'Jun 2025',
        },
        {
          q: 'Explain how forecasting is done for OPEX. (Asked at Oracle, Financial Analyst, per Glassdoor)',
          answer:
            'Split operating expenses by what drives them. People costs (usually the biggest): current headcount × cost per head, plus planned hires by month from their start dates, plus raises and bonus accruals. Fixed costs such as rent and licences: from contracts. Variable costs: a rate × a driver, for example cloud cost per customer or commissions as a percentage of bookings. Discretionary spend such as travel and marketing: from department plans. Then add known one-offs, compare with last year and the run-rate, and review it with each budget owner.',
          lookFor:
            'A driver-based method by cost type, with headcount handled in detail and a check against run-rate.',
          criteria: [
            'Splits cost by driver',
            'Headcount by month',
            'Contracts and one-offs',
            'Reviews with budget owners',
          ],
          source: {
            label: 'Glassdoor, Oracle Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Oracle-Interview-E1737-RVW79960160.htm',
          },
          reportedAt: 'Jun 2024',
        },
        {
          q: 'A $500M expense projection came in with a $1M variance: what could explain it? (Asked at Google, Financial Analyst, per Glassdoor, paraphrased; the reviewer advised preparing more than three explanations)',
          answer:
            'First size it: $1M on $500M is 0.2%, so ask whether it is even material before chasing it. Then list causes in groups. Timing: an invoice booked a month early or late, an accrual missing or reversed. Volume: more units, users or hires than planned. Rate or price: a vendor price increase, overtime, exchange rates for costs paid in other currencies. One-offs: a legal fee or a write-off. Errors: a mis-coded account or a double posting. Say how you would check each (ledger detail by vendor and month, headcount report, exchange rates) and which you would check first.',
          lookFor:
            'Materiality first, then several grouped causes (timing, volume, rate, one-off, error) and how to test each.',
          criteria: [
            'Checks materiality',
            'More than three causes, grouped',
            'Separates timing from real change',
            'Says how to verify each',
          ],
          source: {
            label: 'Glassdoor, Google Financial Analyst (Mountain View)',
            url: 'https://www.glassdoor.co.uk/Interview/Google-Interview-E9079-RVW981442.htm',
          },
          reportedAt: 'Jun 2011',
          round: 'Phone interview with the hiring manager’s manager (the technical one)',
        },
        {
          q: 'If operating margin decreased from a year before, name some reasons why this could be happening. (Asked at Google, Financial Analyst, per Glassdoor)',
          answer:
            'Operating margin is operating profit ÷ revenue, so it falls when revenue grows slower than costs. On the revenue side: lower prices or more discounts, a mix shift to lower-margin products or regions, a currency move. On the cost side: higher cost of sales (input prices, hosting, freight), operating expenses growing faster than revenue (hiring ahead of growth, marketing, R&D), one-offs (restructuring, legal), and more depreciation after big investments. Give a small example: revenue up 10% while opex grows 20% moves margin down even though revenue grew. Then say which data would tell you which one it is.',
          lookFor:
            'Defines the ratio, then splits causes between revenue (price, mix, currency) and costs (COGS, opex, one-offs, depreciation).',
          criteria: [
            'Defines operating margin',
            'Revenue-side causes',
            'Cost-side causes',
            'How to tell which it is',
          ],
          source: {
            label: 'Glassdoor, Google Financial Analyst (Mountain View)',
            url: 'https://www.glassdoor.co.uk/Interview/Google-Interview-E9079-RVW981442.htm',
          },
          reportedAt: 'Jun 2011',
          round: 'Phone interview with the hiring manager’s manager (the technical one)',
        },
        {
          q: 'Explain a time you built a forecast model. (Asked at Google, Financial Analyst, New York, per Glassdoor)',
          answer:
            'Tell it as a short story with the structure of the model. The purpose: what decision it served (hiring plan, cash, a quarterly target). The drivers: what you forecast from (for example customers × revenue per customer, by region). The layout: an inputs tab, a calculation tab, an output tab, no hard-coded numbers in formulas. The check: how you tested it against history (back-testing the last four quarters) and how accurate it turned out. The change: what someone did with it. If you have not built one at work, build one on a listed company’s data and say so.',
          lookFor:
            'A real model explained by purpose, drivers, layout, accuracy check and the decision it supported.',
          criteria: [
            'States the decision it served',
            'Names the drivers',
            'Clean inputs and outputs',
            'Tested against actuals',
          ],
          source: {
            label: 'Glassdoor, Google Financial Analyst (New York)',
            url: 'https://www.glassdoor.com/Interview/Google-Interview-E9079-RVW101475062.htm',
          },
          reportedAt: 'Nov 2025',
        },
      ],
    },
    {
      id: 'valuation',
      title: 'Valuation and corporate finance',
      blurb:
        'Asked most in banks, advisory and corporate finance teams. Know the definitions and be able to work one number out loud.',
      questions: [
        {
          q: 'WACC, EBITDA, DCF, cash flow. (Asked at PwC, Corporate Finance Analyst, per Glassdoor: the reported topics of the technical round)',
          answer:
            'Be ready to define each and link them. EBITDA is earnings before interest, tax, depreciation and amortisation: a rough measure of operating profit before financing and non-cash charges. Free cash flow to the firm is roughly EBIT × (1 − tax) + depreciation − capex − increase in working capital. A DCF values the business as the present value of those future cash flows plus a terminal value, discounted at the WACC. WACC is the weighted average cost of capital: cost of equity × equity share + cost of debt × (1 − tax) × debt share. Illustrative: 70% equity at 13% and 30% debt at 9% with 25% tax gives 0.7 × 13% + 0.3 × 6.75% ≈ 11.1%.',
          lookFor: 'Correct definitions, how they connect in a DCF, and a WACC worked out loud.',
          criteria: [
            'Defines EBITDA correctly',
            'Free cash flow formula',
            'DCF with terminal value',
            'Works a WACC example',
          ],
          source: {
            label: 'Glassdoor, PwC Corporate Finance Analyst',
            url: 'https://www.glassdoor.com/Interview/PwC-Interview-E8450-RVW83567497.htm',
          },
          reportedAt: 'Jan 2024',
          round: 'Technical round after HR and a group exercise',
        },
        {
          q: 'How would you value a company with two very different business lines, for example a tech company with one subscription service and one one-off purchase product? (Asked at PwC, Corporate Finance Analyst, Helsinki, per Glassdoor, paraphrased)',
          answer:
            'Value the parts separately and add them up: a sum-of-the-parts valuation. The subscription line has recurring revenue, so value it on its own cash flows or on multiples of comparable subscription businesses (for example EV/revenue or EV/EBITDA of peers), looking at churn and growth. The one-off product line is more cyclical, so use peers with similar sales patterns and a more conservative growth view. Allocate shared costs and the head office sensibly, add the parts, subtract net debt to get equity value, and explain why the market might still apply a discount to a mixed company.',
          lookFor:
            'Sum-of-the-parts reasoning, different methods or peers per segment, and the bridge from enterprise value to equity value.',
          criteria: [
            'Sum of the parts',
            'Different peers per segment',
            'Handles shared costs',
            'EV to equity bridge',
          ],
          source: {
            label: 'Glassdoor, PwC Corporate Finance Analyst (Helsinki)',
            url: 'https://www.glassdoor.com/Interview/PwC-Interview-E8450-RVW83567497.htm',
          },
          reportedAt: 'May 2023',
        },
        {
          q: 'What is the time value of money? (Asked at Visa, Financial Analyst, per Glassdoor)',
          answer:
            'Money today is worth more than the same money later, because it can be invested and earn a return, and because of inflation and risk. That is why we discount future cash flows. Present value = future value ÷ (1 + r)^n. Example: ₹1,10,000 received in one year, at a 10% rate, is worth ₹1,00,000 today; ₹1,21,000 in two years is also worth ₹1,00,000 today. This is the basis of NPV, IRR, loan payments and every DCF.',
          lookFor:
            'The idea, the reason (opportunity cost, inflation, risk), the formula and a worked example.',
          criteria: [
            'States the idea simply',
            'Gives the reasons',
            'Uses the PV formula',
            'Links to NPV and DCF',
          ],
          source: {
            label: 'Glassdoor, Visa Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Visa-Inc-Interview-E3035-RVW47398920.htm',
          },
          reportedAt: 'Feb 2026',
        },
        {
          q: 'How do you evaluate projects when resources are constrained? (Asked at Intel, Senior Finance Analyst, per Glassdoor)',
          answer:
            'When you cannot fund every project with a positive NPV, rank them by value per unit of the scarce resource. With limited capital, use the profitability index (present value of future cash flows ÷ initial investment) and fund the highest first until the money runs out; check combinations, because the best set is not always the top-ranked ones. If the constraint is engineers or factory hours, rank by NPV per engineer-month or per hour. Then add what numbers miss: strategic fit, risk, dependencies between projects, and whether a project can be delayed rather than cancelled.',
          lookFor:
            'Ranks by value per unit of the scarce resource, checks combinations and adds risk and strategy.',
          criteria: [
            'Uses NPV, not payback only',
            'Profitability index',
            'Checks combinations',
            'Adds risk and strategy',
          ],
          source: {
            label: 'Glassdoor, Intel Senior Finance Analyst',
            url: 'https://www.glassdoor.com/Interview/Intel-Corporation-Interview-E1519-RVW95983352.htm',
          },
          reportedAt: 'Jun 2019',
        },
        {
          q: 'Decompose the CAPM model and discuss its limitations. (Asked at Houlihan Lokey, Financial Analyst, per Glassdoor)',
          answer:
            'CAPM gives the cost of equity: risk-free rate + beta × equity risk premium. The risk-free rate is a government bond yield (for India, a 10-year G-sec); beta measures how much the stock moves with the market; the equity risk premium is the extra return investors expect from stocks over the risk-free rate. Limitations: it uses one risk factor only, betas from history are noisy and change, the premium is an estimate on which people disagree, and unlisted companies have no beta, so analysts borrow peers’ betas and adjust them for debt.',
          lookFor: 'All three parts named and explained, and several honest limitations.',
          criteria: [
            'Formula correct',
            'Explains each input',
            'Several limitations',
            'Peer beta for unlisted firms',
          ],
          source: {
            label: 'Glassdoor financial analyst questions list (Houlihan Lokey)',
            url: 'https://clear.glassdoor.nl/Interview/financial-analyst-interview-questions-SRCH_KO0,17.htm',
          },
          reportedAt: 'Jul 2014',
        },
        {
          q: 'What is a clean price and a dirty price? (Asked at Goldman Sachs, Financial Analyst, per AmbitionBox)',
          answer:
            'Both are prices of a bond. The clean price leaves out the interest that has built up since the last coupon date; the dirty price (full price) includes it. Dirty price = clean price + accrued interest. Bond prices are usually quoted clean so the price does not jump on each coupon date, but the buyer pays the dirty price, because the seller is owed the interest earned while they held the bond. Example: a bond with a ₹8 annual coupon, 3 months after the last coupon, has about ₹2 of accrued interest; quoted clean at ₹101, it settles at about ₹103.',
          lookFor: 'Correct definitions, the formula and why markets quote clean prices.',
          criteria: [
            'Clean excludes accrued interest',
            'Dirty = clean + accrued',
            'Why quotes are clean',
            'Small example',
          ],
          source: {
            label: 'AmbitionBox, Goldman Sachs Financial Analyst interviews',
            url: abInt('goldman-sachs'),
          },
          round: 'Technical',
        },
        {
          q: 'What financial ratios would you use to measure a company in hospitality? (Asked at Goldman Sachs, IBD Analyst, Bengaluru, per Glassdoor)',
          answer:
            'Use the sector’s own operating ratios first, then the standard financial ones. Hotel operating ratios: occupancy rate, average daily rate (ADR) and revenue per available room (RevPAR = occupancy × ADR). Profit: EBITDA margin and EBITDA per room. Balance sheet: debt to EBITDA and interest cover, because hotels carry heavy assets and debt. Returns: return on capital employed. Valuation: EV/EBITDA against listed peers. Mention seasonality and compare the same quarter year on year.',
          lookFor:
            'Industry-specific measures (occupancy, ADR, RevPAR) plus leverage, returns and seasonality.',
          criteria: [
            'Occupancy, ADR, RevPAR',
            'Margin and leverage ratios',
            'Returns on capital',
            'Handles seasonality',
          ],
          source: {
            label: 'Glassdoor, Goldman Sachs IBD Analyst (Bengaluru)',
            url: 'https://www.glassdoor.co.in/Interview/Goldman-Sachs-Interview-E2800-RVW92722482.htm',
          },
          reportedAt: 'Nov 2024',
        },
        {
          q: 'What is the difference between the capital market and the money market? (Asked at TCS, Financial Analyst, per AmbitionBox)',
          answer:
            'Both are where money is raised and lent; the difference is time. The money market is for short-term funds, up to one year: treasury bills, commercial paper, certificates of deposit, call money. It serves liquidity needs and is regulated in India mainly by the RBI. The capital market is for long-term funds, more than a year: shares and bonds, through new issues (primary market) and trading on exchanges (secondary market), regulated mainly by SEBI.',
          lookFor: 'Short vs long term, examples of instruments in each, and the regulators.',
          criteria: [
            'Up to a year vs longer',
            'Instruments in each',
            'Primary vs secondary',
            'RBI vs SEBI',
          ],
          source: {
            label: 'AmbitionBox, TCS Financial Analyst interviews',
            url: abInt('tcs'),
          },
          reportedAt: 'Jun 2023',
          round: 'Technical',
        },
      ],
    },
    {
      id: 'cases',
      title: 'Cases, Excel and tests',
      blurb:
        'Case and test rounds reward a clear structure said out loud and correct arithmetic. Practise in a real spreadsheet.',
      questions: [
        {
          q: 'Calculate the break-even for the business. (Asked at Capital One, Financial Analyst, Toronto, per Glassdoor)',
          answer:
            'Break-even volume = fixed costs ÷ contribution per unit, where contribution = price − variable cost per unit. Write the formula first, then fill in the case numbers. Illustrative: fixed costs ₹12 lakh a month, price ₹500, variable cost ₹300 gives ₹200 contribution, so break-even is 6,000 units a month (₹30 lakh revenue). Then say what moves it: a 10% price rise to ₹550 lifts contribution to ₹250 and cuts break-even to 4,800 units. State your assumptions, check units, and say what you would do with the result.',
          lookFor:
            'The formula, careful arithmetic said out loud, a sensitivity and a business conclusion.',
          criteria: [
            'States the formula first',
            'Correct arithmetic',
            'Shows a sensitivity',
            'Ends with a recommendation',
          ],
          source: {
            label: 'Glassdoor, Capital One Financial Analyst (Toronto)',
            url: 'https://www.glassdoor.co.uk/Interview/Capital-One-Interview-E3736-RVW101419718.htm',
          },
          reportedAt: 'Jun 2026',
          round: 'Case interview',
        },
        {
          q: 'How would you rate one of the given vendors depending on their characteristics? (Asked at Amazon, Financial Analyst, per Glassdoor)',
          answer:
            'This was an online assessment, so show a method. 1) List the criteria the data gives (price, delivery time, defect rate, payment terms, capacity). 2) Weight them by what the business cares about; say your weights out loud, for example cost 40%, quality 30%, delivery 20%, terms 10%. 3) Score each vendor on each criterion on the same scale. 4) Multiply and add to get a total score, and rank. 5) Check whether the winner changes if you change the weights, and name any deal-breaker (a defect rate above a limit) that overrides the score.',
          lookFor:
            'A weighted scoring method with stated weights, consistent scoring, a sensitivity check and deal-breakers.',
          criteria: [
            'Lists criteria from the data',
            'States weights and why',
            'Scores consistently',
            'Checks sensitivity',
          ],
          source: {
            label: 'Glassdoor, Amazon Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Amazon-Interview-E6036-RVW94461484.htm',
          },
          reportedAt: 'Sep 2026',
          round: 'Online assessment',
        },
        {
          q: 'Which of these three cars would you choose to buy and why? How would you go about making your decision? (Asked at Microsoft, Financial Analyst, per Glassdoor)',
          answer:
            'Treat it as a total cost of ownership decision plus needs. Ask what the car is for, how long you keep it and how far you drive. Then compare over the ownership period: purchase price minus resale value, fuel or charging cost (distance × cost per km), insurance, maintenance and financing cost; discount if the period is long. Add the non-money criteria (safety, space, reliability). Pick one, give the number that decided it, and say what would change your answer, for example driving twice as much favours the cheaper-to-run car.',
          lookFor:
            'Clarifying questions, a total cost of ownership comparison, non-financial factors and a clear pick.',
          criteria: [
            'Asks about use first',
            'Total cost of ownership',
            'Non-money factors',
            'Clear pick and what changes it',
          ],
          source: {
            label: 'Glassdoor, Microsoft Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Microsoft-Interview-E1651-RVW1701845.htm',
          },
          reportedAt: 'Jul 2012',
          round: 'Final-round business case',
        },
        {
          q: 'Do you have experience with Excel? Describe a project where you used it. (Asked at American Express, Financial Analyst, per Glassdoor)',
          answer:
            'Answer with one project and the functions you used, because the technical half of the round may test them. Example shape: “I built a monthly spend tracker from three ledger exports: Power Query to combine them, XLOOKUP to map cost centres, SUMIFS for the summary by department and month, a pivot table for the drill-down, and a chart for the review deck. It cut the report from a day to an hour.” Be ready to explain the difference between VLOOKUP and INDEX-MATCH or XLOOKUP, and how you check a model for errors.',
          lookFor:
            'A concrete project with named functions and a result, and confidence to be tested on them.',
          criteria: [
            'One concrete project',
            'Names real functions',
            'Gives the result',
            'Can explain lookups and checks',
          ],
          source: {
            label: 'Glassdoor, American Express Financial Analyst (New York)',
            url: 'https://www.glassdoor.co.uk/Interview/American-Express-Interview-E35-RVW101234188.htm',
          },
          reportedAt: 'Nov 2025',
          round: 'Second round: behavioural and technical',
        },
        {
          q: 'They asked about SI/ECS upload, transaction monitoring, and how you would rate yourself in Excel. (Asked at Capgemini, Financial Analyst, per Glassdoor)',
          answer:
            'For banking-operations finance roles, know the process words. A standing instruction (SI) is a customer’s instruction to the bank to pay a fixed amount on a schedule; ECS (electronic clearing service) was the older system for bulk recurring debits and credits in India, now largely moved to NACH. An upload is the batch file of such instructions; transaction monitoring checks payments for errors, failures and suspicious patterns. For the Excel rating, give a number you can defend (7 out of 10) and name what you use and what you are learning, because they may test you.',
          lookFor:
            'Knows the process terms and gives an honest, testable self-rating with examples.',
          criteria: [
            'Explains SI and ECS or NACH',
            'Explains transaction monitoring',
            'Honest Excel rating',
            'Backs the rating with functions',
          ],
          source: {
            label: 'Glassdoor, Capgemini Financial Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Capgemini-Interview-E3803-RVW97227183.htm',
          },
          reportedAt: 'May 2025',
        },
        {
          q: 'If you were the CFO of the company, which products are you most excited about and why? (Asked at Google, Financial Analyst, per Glassdoor)',
          answer:
            'Answer as a finance person, not a fan. Pick one or two products and explain them with numbers the company has published: how big the segment is, how fast it grows, its margin or investment needs, and the risk. Example structure: “I’d watch the cloud segment: the company reports it separately, it is growing faster than the core, and the question for a CFO is when the heavy data-centre spending turns into margin.” End with the metric you would track.',
          lookFor:
            'A product view backed by the company’s reported numbers, with the financial trade-off and a metric.',
          criteria: [
            'Uses reported segment numbers',
            'Growth and margin view',
            'Names the investment trade-off',
            'Picks a metric to track',
          ],
          source: {
            label: 'Glassdoor, Google Financial Analyst (Mountain View)',
            url: 'https://www.glassdoor.co.uk/Interview/Google-Interview-E9079-RVW981442.htm',
          },
          reportedAt: 'Jun 2011',
        },
        {
          q: 'Practice (our question, not a reported one): what is the difference between VLOOKUP, INDEX-MATCH and XLOOKUP, and how do you check a model for errors?',
          answer:
            'VLOOKUP looks up a value in the first column of a range and returns a column by number; it cannot look left and breaks if a column is inserted. INDEX-MATCH finds the row with MATCH and returns it with INDEX, so it can look in any direction and does not break when columns move. XLOOKUP (newer Excel) does both in one function, defaults to an exact match and has a built-in “if not found” value. To check a model: totals that tie to the source, a balance check (assets minus liabilities and equity = 0), no hard-coded numbers inside formulas, inputs in one place, IFERROR only where you understand the error, and a quick test with extreme inputs.',
          lookFor: 'Knows the lookup trade-offs and has a routine for checking a model.',
          criteria: [
            'VLOOKUP limits',
            'INDEX-MATCH flexibility',
            'XLOOKUP defaults',
            'A model-check routine',
          ],
        },
      ],
    },
    {
      id: 'behavioural',
      title: 'Behavioural and working with people',
      blurb:
        'Finance teams want accuracy, calm under deadlines and the courage to raise a problem. Use real stories with numbers.',
      questions: [
        {
          q: 'What are three leadership principles that stand out to you? (Asked at Amazon, Financial Analyst, Nashville, per Glassdoor)',
          answer:
            'Pick three that fit finance and give a one-line story for each. Dive Deep: “I traced a cost spike to a mis-coded vendor by reconciling 400 invoices.” Ownership: “I kept updating the forecast model after my internship ended because the team still used it.” Insist on the Highest Standards or Frugality: “I found ₹6 lakh a year of duplicate software licences.” Say why each matters in a finance role. Amazon rounds are built on these principles, so prepare two stories for each of the common ones.',
          lookFor:
            'Three principles named correctly, each with a short real story and a link to finance work.',
          criteria: [
            'Names three real principles',
            'A story for each',
            'Links to finance work',
            'Numbers in the stories',
          ],
          source: {
            label: 'Glassdoor, Amazon Financial Analyst (Nashville)',
            url: 'https://www.glassdoor.com/Interview/Amazon-Interview-E6036-RVW94461484.htm',
          },
          reportedAt: 'Aug 2026',
          round: 'Behavioural rounds',
        },
        {
          q: 'When have you disagreed with your manager and how did you handle it? (Asked at Apple, Financial Analyst, San Francisco, per Glassdoor)',
          answer:
            'Choose a disagreement about numbers or method, not personality. Situation: your manager wanted to use last year’s growth rate for the forecast. Action: you showed the last three quarters had slowed and built both versions side by side. Result: you agreed on a middle case, and actuals landed within 2% of it. Show that you disagreed with data, privately and respectfully, and accepted the final decision. Avoid stories where you were simply right and they were wrong.',
          lookFor:
            'A respectful, data-based disagreement with a clear resolution and what the candidate learned.',
          criteria: [
            'About method or numbers',
            'Raised privately with data',
            'Clear resolution',
            'Accepts the final call',
          ],
          source: {
            label: 'Glassdoor, Apple Financial Analyst (San Francisco)',
            url: 'https://static-pc.glassdoor.fr/Interview/Apple-Financial-Analyst-Interview-Questions-EI_IE1138.0,5_KO6,23.htm',
          },
          reportedAt: 'Feb 2026',
          round: 'First stage',
        },
        {
          q: 'Name a time you failed at a task and how you handled it. (Asked at Wells Fargo, Finance Analyst, per Glassdoor)',
          answer:
            'Pick a real, small-to-medium failure, own it in one sentence, and spend most of the time on the fix and the change you made. Example: “I sent a report with last month’s exchange rate and the overseas costs were 3% off. I told my manager within the hour, resent it with a note, and added a check cell that compares the rate in the model with the treasury file. It has caught two errors since.” Finance interviewers listen for honesty and a control that stops it happening again.',
          lookFor:
            'Ownership without excuses, a quick fix, and a lasting control or habit that prevents a repeat.',
          criteria: ['A real failure', 'Owns it quickly', 'Fixes it', 'Adds a lasting check'],
          source: {
            label: 'Glassdoor, Wells Fargo Finance Analyst',
            url: 'https://www.glassdoor.com/Interview/Wells-Fargo-Interview-E8876-RVW96832596.htm',
          },
          reportedAt: 'Nov 2024',
        },
        {
          q: 'If you feel someone has made an error, how would you approach them? (Asked at Boeing, Financial Analyst, per Glassdoor)',
          answer:
            'Check first, then raise it privately and with the evidence. 1) Make sure it really is an error: re-run the number, check the source. 2) Go to the person directly, not to their manager, and show what you found: “I think line 14 uses the old rate; here’s what I compared it with. Can you check?” 3) Assume a reason; they may know something you don’t. 4) Agree the fix and who tells anyone who already has the numbers. 5) Escalate only if the error is material and is not being fixed.',
          lookFor:
            'Verifies first, raises it privately with evidence, stays respectful, and knows when to escalate.',
          criteria: [
            'Verifies first',
            'Goes to the person directly',
            'Brings evidence',
            'Escalates only if needed',
          ],
          source: {
            label: 'Glassdoor, Boeing Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Boeing-Interview-E102-RVW101712710.htm',
          },
          reportedAt: 'Jul 2026',
          round: 'Panel interview',
        },
        {
          q: 'Tell us about your contribution to improving a process: simplifying and/or automating it. (Asked at Procter & Gamble, Financial Analyst, per Glassdoor)',
          answer:
            'Pick one process and give the before, the change and the after in numbers. Example: “The monthly accrual list was built by hand from emails and took two days. I set up a shared request form, a Power Query that pulls it into the template, and a check against open purchase orders. It now takes three hours, and late accruals fell from about 15 a month to 3.” Mention who you worked with and how you got people to use the new way.',
          lookFor:
            'A specific process with measured before and after, the tools used and how others adopted it.',
          criteria: [
            'One specific process',
            'Before and after in numbers',
            'Tools named',
            'How others adopted it',
          ],
          source: {
            label: 'Glassdoor, Procter & Gamble Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Procter-and-Gamble-Interview-E544-RVW97048978.htm',
          },
          reportedAt: 'Sep 2025',
        },
        {
          q: 'Tell me about a time you were on a team and had multiple tasks at once. How did you resolve it? (Asked at Wells Fargo, Financial Analyst, per Glassdoor)',
          answer:
            'Show how you prioritise in month-end conditions. Situation: close deadlines, a forecast refresh and an ad-hoc request from a director in the same week. Action: listed everything with deadlines, ranked by what others depend on and what is fixed (the close cannot move), agreed a later date for the ad-hoc request with the director, and asked a teammate to cover one reconciliation in exchange for help later. Result: all deadlines met. Mention how you kept your manager informed.',
          lookFor:
            'A clear prioritisation rule, proactive communication about trade-offs and on-time delivery.',
          criteria: [
            'Lists and ranks tasks',
            'Fixed deadlines first',
            'Renegotiates openly',
            'Keeps manager informed',
          ],
          source: {
            label: 'Glassdoor, Wells Fargo Financial Analyst',
            url: 'https://www.glassdoor.com/Interview/Wells-Fargo-Interview-E8876-RVW84377441.htm',
          },
          reportedAt: 'Jun 2026',
          round: 'Two video rounds, 30 minutes each',
        },
      ],
    },
  ],
  plans: [
    {
      days: 'Days 1–7',
      title: 'If your interview is next week',
      tasks: [
        'Read the company’s last annual report or quarterly results: revenue, margins, cash flow and one thing that changed.',
        'Write and rehearse “tell me about yourself” in 90 seconds with one piece of analysis in it.',
        'Practise walking through the three statements and how depreciation, inventory and a debt payment flow through them.',
        'Work one variance question and one break-even question out loud with the structure on this page.',
        'Prepare three stories: an error you caught, a deadline you met under pressure, a process you improved.',
      ],
    },
    {
      days: 'Days 8–14',
      title: 'Two weeks out',
      tasks: [
        'Work through every question on this page without looking at the answers.',
        'Excel drills: XLOOKUP or INDEX-MATCH, SUMIFS, pivot tables, a simple chart, in under 30 minutes.',
        'For FP&A roles: build a small driver-based forecast (customers × revenue per customer, headcount × cost per head).',
        'For bank and advisory roles: build a WACC and a five-year DCF of a listed company.',
        'Prepare five questions to ask them: the planning calendar, the tools, who the team supports, how success is measured.',
      ],
    },
    {
      days: 'Days 15–30',
      title: 'A month out',
      tasks: [
        'Write the one-page variance note from the proof-of-work section and practise presenting it in three minutes.',
        'Revise accounting basics and, for India roles, the golden rules, Ind AS basics and GST on costs.',
        'Time yourself on an aptitude test, because service firms use one in the first round.',
        'Send five notes to finance managers with one observation each.',
        'One mock interview every other day; record and listen back.',
      ],
    },
  ],
  resources: [
    {
      title: 'Financial Analyst resume examples and Word CV',
      url: '/cv-templates/financial-analyst',
      kind: 'Our guide',
      why: 'Three sample resumes, bullets with numbers, keywords and a one-page Word template.',
      free: true,
    },
    {
      title: 'Financial modelling and FP&A practice questions',
      url: '/interview-questions/financial-analyst',
      kind: 'Our guide',
      why: 'More technical practice: DCF, three-statement models, variance analysis and SaaS metrics.',
      free: true,
    },
    {
      title: 'CFA Institute',
      url: CFA_60,
      kind: 'Guide',
      why: 'The body behind the CFA charter; useful if you plan a valuation or investment career.',
      free: true,
    },
    {
      title: 'Guesstimate practice',
      url: '/guesstimate-practice',
      kind: 'Our guide',
      why: 'Estimation practice for case rounds.',
      free: true,
    },
    {
      title: 'Business Analyst interview prep',
      url: '/business-analyst',
      kind: 'Our guide',
      why: 'A nearby role if you enjoy analysis but want more operations and product work.',
      free: true,
    },
    {
      title: 'Free mock interview',
      url: '/free-mock-interview',
      kind: 'Our guide',
      why: 'Answer accounting, variance and behavioural questions out loud and get feedback.',
      free: true,
    },
  ],
  related: [
    { label: 'Financial Analyst resume examples', href: '/cv-templates/financial-analyst' },
    {
      label: 'Financial modelling and FP&A practice questions',
      href: '/interview-questions/financial-analyst',
    },
    { label: 'Business Analyst interview prep', href: '/business-analyst' },
    { label: 'Data Analyst interview prep', href: '/data-analyst' },
    { label: 'Management Consultant interview prep', href: '/management-consultant' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a financial analyst interview?',
      a: 'In the reports we read: tell me about yourself and why this firm, the three financial statements and how they link, depreciation vs amortisation, budget vs forecast, explaining a variance or a fall in operating margin, valuation basics (WACC, DCF, time value of money), a case such as break-even, an Excel question or test, and behavioural stories about errors, deadlines and disagreements.',
    },
    {
      q: 'How do I prepare for an Amazon financial analyst interview?',
      a: 'Reviews from Aug–Sep 2026 describe an online assessment (one asked candidates to rate vendors from their characteristics) and interviews built on Amazon leadership principles. One Sunnyvale candidate got technical questions in every round except the Bar Raiser; one in Nashville said all rounds were behavioural. Prepare two stories for each common principle and practise a forecast and a variance question out loud.',
    },
    {
      q: 'What is the difference between FP&A and a financial analyst?',
      a: 'FP&A (financial planning and analysis) is the main financial analyst job inside companies: building the budget and forecast and explaining the gaps. “Financial analyst” is broader and can also mean valuation work at banks and investment firms, or reporting and record-to-report work in shared-service centres. Read the job post’s duties.',
    },
    {
      q: 'What is the salary of a financial analyst in India?',
      a: 'AmbitionBox shows ₹2.1–13 lakh a year for the title financial analyst in India (about 48,400 salaries, page dated Mar 2025) and ₹3.1–18.5 lakh for senior financial analysts. Company ranges include ₹1–8.5 lakh at TCS, ₹2.9–12.6 lakh at Deloitte, ₹8.3–15.5 lakh at JPMorgan Chase, ₹10.2–19 lakh at Amazon and ₹6.5–21.7 lakh at American Express (pages dated Dec 2024 to Jul 2025, read 22 Dec 2026).',
    },
    {
      q: 'How much does a financial analyst earn in the US?',
      a: 'The US Bureau of Labor Statistics puts the median annual wage for financial analysts at $103,570 in May 2025. For financial and investment analysts the lowest 10% earned less than $63,720 and the highest 10% more than $180,860; in securities and financial investments the median was $124,370.',
    },
    {
      q: 'How many rounds are there in a financial analyst interview?',
      a: 'It varies. Reports we read: Morgan Stanley, an HR call, an online assessment and a one-hour video interview; Amazon, an online assessment and leadership-principle interviews with a Bar Raiser; TCS, an assignment, a one-on-one and HR; Capgemini campus, a shortlist, an aptitude test, a communication round and a technical round.',
    },
    {
      q: 'Do I need CFA or CA to become a financial analyst?',
      a: 'Not to start. The BLS lists a bachelor’s degree as the typical entry level in the US, and Indian service firms hire B.Com, BBA and MBA graduates. A CA, CMA or CFA level helps for technical and valuation roles; list levels you have passed with the date.',
    },
    {
      q: 'Is Excel tested in financial analyst interviews?',
      a: 'In several reports we read. Visa ran a technical round with an Excel workbook, and American Express asked about an Excel project in a round that was half technical. Practise lookups, SUMIFS, pivot tables and a small linked model, and be ready to explain how you check a model for errors.',
    },
  ],
}

export default financialAnalyst
