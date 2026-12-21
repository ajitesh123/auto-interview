import type { CvDeep } from './types'

// Keyword scan: 14 Financial Analyst / FP&A Analyst posts opened on 12 Dec 2026 (8 India, 6 US).
// Counts = number of posts that mention the term (or an obvious variant) in the job text.
// Raw scan: docs/research/cv-scans/2026-12-12-financial-analyst.md
const financialAnalyst: CvDeep = {
  updated: '12 Dec 2026',
  lastmod: '2026-12-21',
  answer:
    'A Financial Analyst resume should prove you can forecast, budget and explain the numbers: the forecasts and budgets you owned, how close they came to actuals, the variances you found and what changed because of them. In the 14 live Financial Analyst and FP&A posts we read on 12 Dec 2026, forecasting appeared in all 14, financial modelling and budgeting in 13, but valuation in only 1, so lead with planning work, not DCFs.',
  firstSkim: [
    {
      tag: 'First line',
      title: 'What you forecast or budget, and how big',
      body: 'Name the plan you own (revenue forecast, department budget, cost centre) and its size in ₹ or $. Forecasting was in 14 of 14 posts and budgeting in 13.',
    },
    {
      tag: 'Next',
      title: 'Accuracy and a variance you explained',
      body: 'Forecast accuracy with a period ("within ±3% in 10 of 12 months") and one variance you found that led to a decision. Variance analysis was named in 7 posts.',
    },
    {
      tag: 'Then',
      title: 'Who you present to',
      body: 'Ten of 14 posts asked for presentations and all 14 for working with stakeholders. Say who reads your pack: the CFO, a business head, the board.',
    },
    {
      tag: 'Last',
      title: 'Tools tied to output',
      body: 'Excel in 11 posts, a named planning or ERP tool in 8 (Anaplan in 4, SAP in 4). Put each tool inside a bullet about what you built with it.',
    },
  ],
  scan: {
    date: '12 Dec 2026',
    n: 14,
    split:
      '8 in India (Mumbai, Bengaluru, Hyderabad, Delhi NCR: two banks, a Big 4 back office and fintech or SaaS firms) and 6 in the US',
    method:
      'We opened each post and checked whether it mentions the term or a close variant (financial modelling / modeling, reporting / MIS, and so on). A count is the number of posts, not the number of times a word appears. Posts that had closed, were for a manager, or showed a different job were left out.',
    terms: [
      { term: 'Forecasting', count: 14 },
      { term: 'Stakeholders / business partnering', count: 14 },
      { term: 'Financial modelling', count: 13 },
      { term: 'Budgeting', count: 13 },
      { term: 'Reporting / MIS', count: 13 },
      { term: 'Communication skills', count: 13 },
      { term: 'Excel', count: 11, note: '6 posts say "advanced Excel"; 3 name pivots or lookups.' },
      { term: 'FP&A', count: 11 },
      { term: 'PowerPoint / presentations', count: 10 },
      { term: 'Accounting knowledge (GAAP / IFRS)', count: 9 },
      {
        term: 'AI or automation',
        count: 8,
        note: 'Tide and Apex name Claude; two Citi posts list "Digital Skills (Including AI)".',
      },
      { term: 'KPIs / metrics', count: 8 },
      { term: 'A planning or ERP tool named', count: 8 },
      { term: 'Variance analysis', count: 7 },
      { term: 'Dashboards', count: 7 },
      { term: 'Month-end close', count: 6 },
      { term: 'Cost analysis', count: 6 },
      { term: 'P&L', count: 5 },
      { term: 'MBA', count: 5 },
      { term: 'Attention to detail', count: 5 },
      { term: 'Anaplan', count: 4 },
      { term: 'SAP', count: 4 },
      { term: 'CA (Chartered Accountant)', count: 3 },
      { term: 'SQL', count: 2 },
    ],
    rare: 'Python, CFA and capex appeared in none of the 14 posts. Power BI, Tableau, valuation and cash flow appeared in one each. DCF was not named in any post. Put them on your resume only if you used them for real work.',
    posts: [
      {
        company: 'Citi',
        title: 'Financial Planning & Analysis Analyst',
        location: 'Mumbai (hybrid)',
        url: 'https://jobs.citi.com/job/mumbai/financial-planning-and-analysis-analyst/287/99340960752',
        asks: 'Experience in accounting and/or finance (years not stated)',
      },
      {
        company: 'Citi',
        title: 'FP&A Intermediate Analyst',
        location: 'Mumbai',
        url: 'https://jobs.citi.com/job/mumbai/fp-and-a-intmd-analyst/287/98380817888',
        asks: '2–5 years of experience in accounting and/or finance',
      },
      {
        company: 'Sigmoid',
        title: 'Revenue FP&A',
        location: 'Bengaluru',
        url: 'https://job-boards.greenhouse.io/sigmoid/jobs/8371884002',
        asks: 'CA freshers (0–3 years) or MBAs with 4–7 years',
      },
      {
        company: 'Deloitte (USI)',
        title: 'Specialist, Financial Planning and Analysis',
        location: 'Hyderabad',
        url: 'https://usijobs.deloitte.com/en_US/careersUSI/JobDetail/USI-EH27-Enabling-Areas-GFC-FP-A-Specialist-Senior-Analyst/362650',
        asks: '3–6 years of FP&A and accounting experience',
      },
      {
        company: 'Deloitte (USI)',
        title: 'Associate, Financial Planning and Analysis',
        location: 'Hyderabad',
        url: 'https://usijobs.deloitte.com/en_US/careersUSI/JobDetail/USI-EH27-Enabling-Areas-GFC-FP-A-Associate-Analyst/361445',
        asks: 'Years not stated',
      },
      {
        company: 'Goldman Sachs',
        title: 'Analyst, Asset & Wealth Management, Finance and Strategy',
        location: 'Bengaluru',
        url: 'https://higher.gs.com/roles/141544',
        asks: 'Years not stated; post-graduate in finance, Chartered Accountant preferred',
      },
      {
        company: 'Tide',
        title: 'FP&A Analyst',
        location: 'Delhi NCR',
        url: 'https://job-boards.greenhouse.io/tide/jobs/7746656003',
        asks: '5–12 years in accounting, finance or FP&A',
      },
      {
        company: 'Zeta',
        title: 'Financial Analyst',
        location: 'Mumbai / Bengaluru (on-site)',
        url: 'https://jobs.lever.co/zeta/8fd0dbd6-ea97-4872-a691-90c0fd5490bd',
        asks: 'CA or MBA with at least 1–3 years',
      },
      {
        company: 'Narvar',
        title: 'FP&A Analyst',
        location: 'Hybrid, US',
        url: 'https://job-boards.greenhouse.io/narvar/jobs/6850180',
        asks: '1–5 years across FP&A, accounting or business operations',
      },
      {
        company: 'Braze',
        title: 'Financial Analyst II, FP&A',
        location: 'Chicago (hybrid)',
        url: 'https://job-boards.greenhouse.io/braze/jobs/8196080',
        asks: '3+ years of progressive experience in finance and FP&A',
      },
      {
        company: 'Apex Fintech Solutions',
        title: 'Financial Analyst',
        location: 'Chicago (hybrid)',
        url: 'https://www.builtinchicago.org/job/financial-analyst/12074635',
        asks: '1–3 years in financial analysis, business analysis or similar',
      },
      {
        company: 'Fedcap Apex Acquisition',
        title: 'FP&A Analyst',
        location: 'New York',
        url: 'https://www.builtinnyc.com/job/financial-analyst/11012361',
        asks: 'About 3–5 years of financial analysis or FP&A',
      },
      {
        company: 'Outreach',
        title: 'Financial Analyst (Product & Technology)',
        location: 'Remote, US',
        url: 'https://jobs.lever.co/outreach/ed3098b8-0f8a-47fa-bc43-1021868adf76',
        asks: '2–3 years of financial analysis or investment banking',
      },
      {
        company: 'Bitwise Asset Management',
        title: 'Senior Financial Analyst',
        location: 'San Francisco / New York',
        url: 'https://jobs.generalcatalyst.com/companies/bitwise-asset-management-2/jobs/98915874-senior-financial-analyst',
        asks: '3–5+ years in FP&A, strategic finance or investment banking',
      },
    ],
    years:
      'India posts name the qualification as often as the years: CA or MBA is named in about half of them, and the stated ranges run from 0–3 years for CA freshers (Sigmoid) and 1–3 years (Zeta) up to 5–12 years (Tide). Three India posts gave no number. All 6 US posts gave one, mostly 1 to 5 years, and only one called an MBA a plus. None of the 8 India posts stated pay; all 6 US posts did.',
    stated: [
      {
        label: 'US, 3+ years',
        value: '$64,000–$101,000 a year',
        source: 'Braze, Chicago (Financial Analyst II)',
        url: 'https://job-boards.greenhouse.io/braze/jobs/8196080',
      },
      {
        label: 'US, 1–3 years',
        value: '$80,546–$100,683 a year',
        source: 'Apex Fintech Solutions, Chicago',
        url: 'https://www.builtinchicago.org/job/financial-analyst/12074635',
      },
      {
        label: 'US, 2–3 years',
        value: '$85,000–$105,000 a year',
        source: 'Outreach, remote',
        url: 'https://jobs.lever.co/outreach/ed3098b8-0f8a-47fa-bc43-1021868adf76',
      },
      {
        label: 'US senior, 3–5+ years',
        value: '$125,000–$145,000 a year plus equity',
        source: 'Bitwise Asset Management',
        url: 'https://jobs.generalcatalyst.com/companies/bitwise-asset-management-2/jobs/98915874-senior-financial-analyst',
      },
    ],
  },
  levels: [
    {
      id: 'fresher',
      label: 'CA or MBA fresher',
      who: '0–2 years, first analyst role',
      headline:
        'Chartered Accountant (Nov 2025) | Financial Analyst | Forecasting, variance analysis, Excel',
      summary:
        'Chartered Accountant (cleared [Nov 2025]) with [2–3] years of articleship, including [2] FP&A-style assignments: built a [12]-month forecast and ran monthly variance packs for a [₹400 Cr] manufacturing advisory client. Looking for a first FP&A or financial analyst role.',
      bullets: [
        'Built a [12]-month revenue and cost forecast in Excel for a [₹400 Cr] advisory (non-audit) client; within [±4]% of actuals in [5] of [6] months',
        'Prepared budget-vs-actual variance packs for [3] plants; explained every line over [₹10L] in a one-page note for the CFO',
        "Cut an advisory client's month-end close from [9] to [6] working days by rebuilding [14] reconciliation sheets with XLOOKUP and Power Query",
        'Tested [120] revenue entries against Ind AS 115 in audit; flagged [₹2.3 Cr] booked early, corrected before sign-off',
      ],
      skills:
        'Financial modelling · Forecasting · Variance analysis · Advanced Excel (XLOOKUP, pivots, Power Query) · Ind AS / IFRS · SAP',
    },
    {
      id: 'mid',
      label: 'FP&A analyst',
      who: '2–5 years, owns a forecast',
      headline: 'FP&A Analyst | B2B SaaS | Budgeting, forecasting and variance analysis',
      summary:
        'FP&A analyst with [4] years in finance, [3] of them at a [₹320 Cr] revenue software company: owns the monthly forecast for [3] business units, the annual budget model and the KPI pack for the CFO. Revenue forecast within [±3]% in [10] of [12] months of [2025].',
      bullets: [
        'Own the rolling [18]-month forecast for [3] business units ([₹320 Cr] revenue); within [±3]% in [10] of [12] months of [2025]',
        'Built the [FY27] budget model in [Anaplan] from [9] department inputs; budget cycle cut from [8] to [5] weeks',
        'Found [₹9.6 Cr] of yearly cloud spend above plan in monthly variance reviews; [₹5.6 Cr] saved after the vendor contract was renegotiated',
        'Present the monthly KPI and variance pack (revenue, gross margin, CAC payback) to the CFO and [5] department heads',
      ],
      skills:
        'FP&A · Forecasting · Budgeting · Variance analysis · Anaplan · Advanced Excel · SQL (basic) · PowerPoint',
    },
    {
      id: 'senior',
      label: 'Senior analyst / business partner',
      who: '5+ years, partners a business head',
      headline:
        'Senior Financial Analyst | Business partner to a ₹600 Cr lending business | Long-range planning',
      summary:
        'Senior financial analyst with [7] years across a bank GCC and a fintech: business partner to a [₹600 Cr] revenue line, owner of its [3]-year plan and the monthly P&L review with the business head.',
      bullets: [
        'Run the monthly P&L review for the [₹600 Cr] lending business with its head; [4] pricing and hiring decisions a quarter backed by a scenario model',
        'Built the [3]-year plan with base, upside and downside cases; the board approved the base case and a [₹45 Cr] hiring plan from it',
        'Moved [22] monthly MIS reports from manual Excel to [Power BI]; about [60] analyst hours a month freed for analysis',
        'Lead [2] analysts; both promoted within [18] months',
      ],
      skills:
        'Business partnering · Long-range planning · Scenario analysis · P&L review · Hyperion / Anaplan · Power BI · Team lead',
    },
  ],
  bulletBank: [
    {
      area: 'Forecasting and budgeting',
      bullets: [
        'Own the [monthly / rolling X-month] forecast for [unit] ([₹ / $X] revenue); within [±X]% in [X] of [X] months',
        'Built the [FYxx] budget for [X] departments in [tool]; cycle cut from [X] to [X] weeks',
        'Rebuilt the [headcount / cost] plan for [X] roles; plan vs actual gap down from [X]% to [X]%',
      ],
    },
    {
      area: 'Variance and cost',
      bullets: [
        'Found [₹ / $X] of [cost line] above plan in variance reviews; [₹ / $X] saved after [action]',
        'Explained every budget-vs-actual line over [₹ / $X] in a one-page note for [CFO / business head]',
        'Built a unit-cost model for [product / plant]; [price / mix] change added [X] points of gross margin',
      ],
    },
    {
      area: 'Reporting and close',
      bullets: [
        'Cut month-end close from [X] to [X] working days by [rebuilding reconciliations / automating journals]',
        'Moved [X] MIS reports from manual Excel to [Power BI / Tableau]; [X] hours a month saved',
        'Own the monthly KPI pack ([metrics]) read by [audience]',
      ],
    },
    {
      area: 'Models and decisions',
      bullets: [
        'Built a [3]-scenario model for [decision]; leadership chose [option], worth [₹ / $X]',
        'Modelled payback for [X] capex or vendor proposals; [X] approved, [X] sent back with reasons',
        'Partnered [team] on [pricing / hiring / launch]; [result] in [X] months',
      ],
    },
  ],
  mistakes: [
    {
      mistake: 'Leading with DCF, valuation and LBO models for a corporate finance role.',
      fix: 'Only 1 of the 14 posts we read mentioned valuation and none named DCF. Lead with forecasting, budgeting and variance work; keep valuation for investment banking or equity research applications.',
    },
    {
      mistake: 'A tools line with nothing behind it ("Advanced Excel, SAP, Hyperion, Power BI").',
      fix: 'Put each tool inside a bullet about its output: "built the FY27 budget in Anaplan from 9 department inputs".',
    },
    {
      mistake: 'Forecast accuracy with no period or base ("95% accurate forecasts").',
      fix: 'Give the range, the period and the size: "within ±3% of revenue in 10 of 12 months, ₹320 Cr business".',
    },
    {
      mistake: 'CA freshers copying audit duties ("vouching, verification, ledger scrutiny").',
      fix: 'Turn articleship work into analysis with a result: what you found, how much it was worth, and who acted on it.',
    },
    {
      mistake: 'No sign that anyone reads your work.',
      fix: 'Ten of 14 posts asked for presentations. Name your audience: the CFO, a business head, the board pack.',
    },
  ],
  check: {
    q: 'In the 14 live Financial Analyst and FP&A posts we read on 12 Dec 2026, which of these appeared in none of them?',
    options: ['Variance analysis', 'Python', 'Budgeting', 'Anaplan'],
    answer: 1,
    why: 'Python appeared in 0 of 14. Budgeting was in 13, variance analysis in 7 and Anaplan in 4. Corporate finance posts still ask for Excel (11 of 14) far more than any code.',
  },
  faqs: [
    {
      q: 'What should a financial analyst put on their resume?',
      a: 'The forecasts and budgets you owned and their size, how close your forecast came to actuals, variances you found and what changed because of them, the reports or packs you present and to whom, and the tools you used to build them. In the 14 posts we read on 12 Dec 2026, forecasting appeared in all 14, and financial modelling, budgeting and reporting in 13 each.',
    },
    {
      q: 'How do I write a financial analyst resume with no experience?',
      a: 'Use the finance work you have already done: articleship assignments for CA freshers, live projects or case competitions for MBA students, internships for B.Com and BBA students. Write each as a result (a forecast you built, a variance you found, a report you cut from days to hours). Entry posts in India asked for CA freshers (Sigmoid, 0–3 years) or a CA or MBA with 1 to 3 years (Zeta).',
    },
    {
      q: 'How long should a financial analyst resume be?',
      a: 'One page for under about eight years of experience. Recruiters look for what you forecast, how big it was and who you present to, so a short page with numbers beats a long list of duties.',
    },
    {
      q: 'Which keywords matter most on a financial analyst resume?',
      a: 'Use the words in the post you are applying to. Across 14 live posts we read on 12 Dec 2026: forecasting (14), stakeholders (14), financial modelling (13), budgeting (13), reporting or MIS (13), Excel (11), FP&A (11), presentations (10), accounting knowledge (9), KPIs (8), variance analysis (7) and dashboards (7).',
    },
    {
      q: 'Do I need CA, CFA or an MBA on a financial analyst resume?',
      a: 'Put whichever you have in the first lines, with the year. In our scan CA was named in 3 posts, all in India, and an MBA in 5 (four in India, one US post calling it a plus); CFA was named in none. In India the qualification often stands in for years of experience, so show it clearly.',
    },
    {
      q: 'What is the difference between a financial analyst and an investment banking analyst resume?',
      a: 'A corporate financial analyst or FP&A resume is about planning: forecasts, budgets, variances, reporting and business partners. An investment banking resume is about transactions: deals, valuation and models for clients. Only 1 of our 14 corporate posts mentioned valuation, so do not lead with DCF work unless the job is in banking or research.',
    },
    {
      q: 'Should I add Python, SQL or Power BI to a financial analyst resume?',
      a: 'Only if you used them on real work, inside a bullet that says what you built. In our scan SQL appeared in 2 posts, Power BI and Tableau in 1 each and Python in none, while Excel was in 11 and a planning or ERP tool in 8.',
    },
  ],
  sample: {
    name: 'Ananya Rao (sample)',
    headline: 'FP&A Analyst | B2B Software',
    contact: 'Bengaluru · ananya.rao@example.com · linkedin.com/in/example',
    summary:
      'FP&A analyst with 4 years: owns the monthly forecast for 3 business units, the annual budget model and the KPI pack; revenue forecast within ±3% in 10 of 12 months of 2025.',
    experience: [
      {
        role: 'FP&A Analyst',
        org: 'Brightlane Software (fictional)',
        dates: "Jun '23 – Present",
        bullets: [
          'Own the rolling 18-month forecast for 3 business units (₹320 Cr revenue); within ±3% in 10 of 12 months of 2025',
          'Built the FY27 budget model in Anaplan from 9 department inputs; budget cycle cut from 8 to 5 weeks',
          'Found ₹9.6 Cr of yearly cloud spend above plan in variance reviews; ₹5.6 Cr saved after renegotiation',
          'Present the monthly KPI and variance pack to the CFO and 5 department heads',
        ],
      },
      {
        role: 'Financial Analyst',
        org: 'Northgate Capital Services (fictional)',
        dates: "Jul '22 – May '23",
        bullets: [
          'Cut month-end close for 6 entities from 9 to 6 working days with XLOOKUP and Power Query',
          'Built the monthly cost report for 4 cost centres; flagged ₹1.4 Cr of duplicate vendor billing',
        ],
      },
    ],
    skills: [
      'Forecasting',
      'Budgeting',
      'Variance analysis',
      'Financial modelling',
      'Anaplan',
      'Advanced Excel',
      'PowerPoint',
    ],
    education: 'B.Com (Hons), Ridgeview College of Commerce (fictional), 2022',
  },
  statedTitle: 'Pay the posts state (US posts only; no India post stated pay)',
  docx: '/downloads/resume-templates/financial-analyst-resume-template.docx',
  image: {
    src: '/static/images/cv-samples/financial-analyst-resume-example.webp',
    width: 884,
    height: 955,
  },
  related: [
    {
      href: '/interview-questions/financial-analyst',
      title: 'Financial Analyst interview questions',
      body: 'Three-statement, variance and modelling questions, with answers.',
    },
    {
      href: '/data-analyst',
      title: 'Data Analyst hub',
      body: 'Moving towards analytics? Questions, pay and a full kit for data roles.',
    },
    {
      href: '/salary-negotiation',
      title: 'Negotiate the offer',
      body: 'Fixed, variable and joining bonus: what to ask for and how to say it.',
    },
  ],
}

export default financialAnalyst
