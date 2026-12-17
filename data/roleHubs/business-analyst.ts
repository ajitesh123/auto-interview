import type { RoleHub } from './types'

// Business Analyst role hub. Brief: docs/briefs/2026-12-18-business-analyst-hub.md
// Sources opened on 2026-12-18 (night run, Rahul asleep, browser pane + web search):
// - Apollo.io people search (free search only, zero credits): strict title "Business Analyst", India, started in
//   the last 670 days: 36,161; by employer headcount 1–200: 9,276; 201–1,000: 6,420; 1,001–5,000: 5,514; over
//   5,000: 14,558 (bands sum to 35,768; 393 unknown size). The hub template hides Apollo numbers (Rahul, Nov 14).
// - Levels.fyi: Business Analyst, India (300+ salaries, updated Dec 17 2026) and 9 company pages (first level on
//   each; URL on each row). Deloitte left out: its first level (₹16.3 LPA) sits above its own median (₹7.5 LPA).
//   KPMG had no level breakdown. Levels.fyi then showed a human-verification page, so no further pages were read.
// - BLS Occupational Outlook Handbook, management analysts (median $101,860 May 2025; +10% 2025–35).
// - IIBA "About IIBA" page (history from 2003; 30,000 members, 120 chapters). Wikipedia: Agile software
//   development (Agile Manifesto, 2001).
// - Questions: candidate reports on Glassdoor (Flipkart, Amazon, Deloitte, Accenture, KPMG, ZS, OYO, Battery
//   Smart) and LeetCode Discuss (Amazon BA II Oct 2023; Amazon BIE intern Jul 2026). `source.url` is the page each
//   came from. Short reports keep their own words; the question text adds nothing they did not say. Some reports
//   are from the UK, US or Australia offices; the source label says so.
// - Video: Stefano (The Agile Business Analyst), oEmbed checked 18 Dec 2026.

const lf = (c: string) =>
  `https://www.levels.fyi/companies/${c}/salaries/business-analyst/locations/india`

const businessAnalyst: RoleHub = {
  slug: 'business-analyst',
  roleName: 'Business Analyst',
  shortName: 'Business Analyst',
  metaTitle: 'Business Analyst Interview Questions 2026: 34 Real, With Answers',
  metaDescription:
    'Business analyst interview prep: 34 questions candidates reported at Flipkart, Amazon, Deloitte, Accenture, KPMG and ZS, with answers, the rounds and India pay by company.',
  keywords: [
    'business analyst interview questions',
    'business analyst interview questions and answers',
    'business analyst interview questions for freshers',
    'it business analyst interview questions',
    'business analyst sql interview questions',
    'brd vs srs',
    'business analyst salary in india',
    'flipkart business analyst interview',
    'amazon business analyst interview',
    'business analyst guesstimate questions',
  ],
  heroTitle: 'Business Analyst interview prep',
  heroDescription:
    'The person who turns what the business needs into something a team can build or a decision a manager can make. 34 questions candidates reported at Flipkart, Amazon, Deloitte, Accenture, KPMG, ZS and OYO, each with a model answer and what the interviewer listens for, the rounds by company type, and pay at 9 employers in India.',
  directAnswer:
    'A business analyst finds out what the business needs and makes it buildable or decidable. In India the title means two different jobs: IT business analysts (Accenture, Deloitte, Infosys, banks) write requirements, user stories and process maps for software teams; analytics business analysts (Flipkart, Amazon, OYO, ZS) answer business questions with SQL, Excel and cases. Most loops test SQL or Excel, a business case or guesstimate, and how you work with stakeholders.',
  lastUpdated: '2026-12-18',
  story: {
    summary:
      'Business analysis grew up with software projects: someone had to translate what the business wanted into what developers built. The IIBA, founded in 2003, turned it into a profession with a body of knowledge and certifications. Agile (2001) moved the work from long requirement documents to user stories and backlogs, and India’s IT services and analytics firms made “Business Analyst” one of the most common graduate titles.',
    born: { when: '2003', what: 'The IIBA starts setting standards for business analysis' },
    rise: { when: '2001 →', what: 'Agile turns requirements into user stories and backlogs' },
    milestones: [
      {
        when: 'Feb 2001',
        title: 'The Agile Manifesto',
        detail:
          'Seventeen software practitioners met in Snowbird, Utah and wrote the Manifesto for Agile Software Development. Requirements moved from one big document to a backlog of user stories refined every sprint, and the BA moved into the team.',
        sourceLabel: 'Wikipedia: Agile software development',
        sourceUrl: 'https://en.wikipedia.org/wiki/Agile_software_development',
      },
      {
        when: '2003',
        title: 'A profession with its own standard',
        detail:
          'The International Institute of Business Analysis was founded in 2003. It publishes the BABOK Guide and the ECBA, CCBA and CBAP certifications, and lists 30,000 members and 120 chapters today.',
        sourceLabel: 'IIBA: About',
        sourceUrl: 'https://www.iiba.org/about-iiba/',
      },
      {
        when: '2025–26',
        title: 'Steady demand in the US',
        detail:
          'The US Bureau of Labor Statistics counts 1,077,100 management analysts (its closest category) in 2025, with a median wage of $101,860 and 10% projected growth to 2035.',
        sourceLabel: 'BLS Occupational Outlook Handbook',
        sourceUrl: 'https://www.bls.gov/ooh/business-and-financial/management-analysts.htm',
      },
    ],
    why: [
      'Every software project needs someone who can ask the business the right questions and write down answers a developer can build from.',
      'India’s IT services firms and global banks run thousands of client projects from Bengaluru, Pune, Hyderabad and Gurugram, and each one needs BAs.',
      'Consumer tech companies (Flipkart, Swiggy, OYO) use the same title for analysts who own a business metric, so the role is one of the most common ways into tech for MBA and non-CS graduates.',
    ],
  },
  aiAngle:
    'AI tools now draft first versions of user stories, acceptance criteria, process maps and SQL. That raises the value of the parts AI cannot do: asking stakeholders the right questions, spotting the requirement nobody wrote down, and checking that a generated query or story is actually right. In interviews, expect “how would you use AI here?” and answer with a check you would run, not only a prompt.',
  mustKnow:
    'Know which business analyst job you are interviewing for before you prepare. An IT BA loop asks about requirements, BRD vs SRS, user stories, Agile and UAT. An analytics BA loop asks SQL, Excel, a metric case (“GMV fell, why?”) and guesstimates. The job post’s skills list tells you which one it is; prepare that half deeply and the other half lightly.',
  whatTheRoleIs: [
    'A business analyst sits between the people who run the business and the people who build or decide. A typical week for an IT BA: run requirement workshops, write user stories with acceptance criteria, map the current and future process, answer developers’ questions and plan user acceptance testing. For an analytics BA: pull data with SQL, build Excel or Power BI reports, find why a metric moved, and present what to do.',
    'Titles vary: Business Analyst, Business Systems Analyst, Functional Consultant, Product Owner (IT side); Business Analyst, Associate Business Analyst, Business Analytics Associate (analytics side).',
    'Domain knowledge counts as much as tools: banking and capital markets, insurance, retail, healthcare, or e-commerce. Interviewers at Deloitte and Accenture asked capital markets questions in the reports we read.',
  ],
  expectationLabels: {
    nav: 'IT BA vs analytics BA',
    title: 'Two jobs, one title: IT business analyst vs analytics business analyst',
    sub: 'Read the job post’s skills list first. It tells you which interview you will get.',
    a: 'IT / functional BA (Accenture, Deloitte, Infosys, banks)',
    b: 'Analytics BA (Flipkart, Amazon, OYO, ZS)',
    aNote: 'Requirements and delivery',
    differenceTitle: 'How a business analyst differs from nearby roles',
  },
  expectations: {
    b2b: {
      headline: 'IT BA: turn business needs into requirements a team can build',
      points: [
        'Run elicitation: interviews, workshops, observing users, reading existing documents.',
        'Write the documents: BRD, FRS or SRS, user stories with acceptance criteria, process flows (BPMN or swimlanes).',
        'Work inside Agile or waterfall delivery: backlog grooming, sprint reviews, change requests, UAT.',
        'Interviews ask about SDLC, Agile, requirement types and a domain (Deloitte asked capital markets basics).',
        'First-level pay on Levels.fyi is about ₹7–13 LPA at the services firms in our table.',
      ],
      metrics: [
        'Requirements signed off on time',
        'Defects traced to unclear requirements',
        'Change requests after sign-off',
        'UAT pass rate',
      ],
    },
    b2c: {
      headline: 'Analytics BA: own a business metric and explain why it moves',
      points: [
        'Pull and clean data with SQL, build Excel and Power BI or Tableau reports for a business team.',
        'Answer “why” questions: root cause of a GMV drop, which city to expand to, which offer worked.',
        'Interviews test SQL (window functions, joins), Excel, guesstimates, puzzles and a business case.',
        'Flipkart reports describe an online test, then rounds with a senior analyst and a manager.',
        'First-level pay on Levels.fyi is ₹19.3 LPA at Amazon and ₹22.5 LPA at Citi in our table.',
      ],
      metrics: [
        'Accuracy and adoption of reports',
        'Decisions changed by your analysis',
        'Time to answer a business question',
        'Business metric you support (GMV, conversion)',
      ],
    },
    difference: [
      'Versus data analyst: the work overlaps on the analytics side; a BA usually sits closer to one business team and its decisions, a data analyst closer to the data and dashboards.',
      'Versus product manager: a PM decides what to build and why; a BA works out exactly what it must do and checks it was built right.',
      'Versus project manager: a project manager owns scope, schedule and budget; a BA owns the requirements inside that scope.',
      'Versus management consultant: consultants solve a client’s strategic problem; analytics BAs at firms like ZS do the analysis behind it.',
      'Versus data scientist: a data scientist builds predictive models and experiments; a BA explains what happened and what to do with simpler tools.',
    ],
  },
  skills: [
    {
      area: 'Requirements (IT BA)',
      items: [
        'Elicitation: interviews, workshops, observation, document analysis',
        'Requirement types: business, stakeholder, functional, non-functional, transition',
        'BRD, FRS/SRS, user stories with acceptance criteria, use cases',
        'Process maps (BPMN, swimlanes), gap analysis, UAT',
      ],
    },
    {
      area: 'Data (analytics BA)',
      items: [
        'SQL: joins, GROUP BY vs HAVING, window functions, DENSE_RANK',
        'Excel: pivot tables, VLOOKUP/XLOOKUP, quick charts',
        'Power BI or Tableau dashboards',
        'Data modelling basics: fact and dimension tables, star schema',
      ],
    },
    {
      area: 'Business thinking',
      items: [
        'Metric trees and root-cause analysis (GMV, conversion, orders)',
        'Guesstimates: structure, assumptions, sanity check',
        'Cases: pricing, market entry, store location',
        'One domain in depth: banking, insurance, retail or e-commerce',
      ],
    },
    {
      area: 'Working with people',
      items: [
        'Running a workshop and writing up decisions',
        'Handling a stakeholder who will not engage',
        'Change management: getting a new process adopted',
        'STAR stories for failure, pressure and conflict',
      ],
    },
  ],
  getHired: {
    intro:
      'Recruiters skim a BA CV for the business problem, what you delivered, and the domain. Freshers get most interviews through campus drives (ZS, Deloitte, Accenture, Flipkart run test-and-interview processes) and referrals. The strong bullets below are illustrative, with made-up numbers: copy the shape, not the figures.',
    bullets: [
      {
        weak: 'Gathered requirements from stakeholders.',
        strong:
          'Ran 6 workshops with loan operations to map the KYC process; wrote 42 user stories with acceptance criteria that cut manual checks per application from 11 to 4.',
      },
      {
        weak: 'Prepared reports in Excel and Power BI.',
        strong:
          'Built a Power BI dashboard on 18 months of order data used by 3 regional heads every Monday; replaced 6 hours a week of manual Excel reporting.',
      },
      {
        weak: 'Did root cause analysis for business problems.',
        strong:
          'Found that a 9% GMV drop came from one payment option failing on older Android versions (SQL on 2.1M sessions); the fix recovered ₹1.4 Cr a month.',
      },
      {
        weak: 'Worked in Agile methodology.',
        strong:
          'Owned the backlog for a 7-person squad over 9 sprints; change requests after sign-off fell from 14 to 3 per release after I added acceptance criteria to every story.',
      },
    ],
    resumeTips: [
      'Lead with the business problem and the result, then the method and tool.',
      'Name the domain (lending, insurance, e-commerce) and the documents you wrote (BRD, user stories, process maps).',
      'For analytics roles, name SQL, Excel and the BI tool exactly as the job post does.',
      'Use numbers: users, hours saved, revenue, defects, sign-off time.',
      'Freshers: projects, internships and case competitions first; marks in the one-page table CV that campus drives expect.',
      'Certifications (ECBA, CBAP, Power BI) help for IT BA roles, but a real project helps more.',
    ],
    channels: [
      {
        name: 'Campus drives',
        how: 'ZS, Deloitte, Accenture, Flipkart and analytics firms hire graduates and MBAs with an aptitude test, a case or GD, and two or three interviews.',
      },
      {
        name: 'Referrals',
        how: 'A referral from a BA or analyst on the team skips the CV pile. Send the role link and one line on a problem you solved with data or a process you mapped.',
      },
      {
        name: 'Career pages and job boards',
        how: 'Search both “Business Analyst” and “Associate Business Analyst”, then read the skills list: SQL and Power BI means analytics; BRD, Jira and UAT means IT BA.',
      },
      {
        name: 'Internal moves',
        how: 'Many IT BAs start as developers, testers or support analysts on the same project and move across once they know the domain.',
      },
    ],
    outreach: {
      title: 'A referral ask that BAs answer',
      body: 'Hi [Name], I am applying for [role, link] at [Company].\n\nIn [project or internship], I [mapped a process / found why a metric moved] and [result]. Sample: [link].\n\nWould you be open to referring me? Happy to answer any question first.',
      note: 'Send it to someone on that team. One follow-up after 5–6 days, then stop.',
    },
    proofOfWork: {
      title: 'Make one sample like their work',
      why: 'Interviewers ask “show me something you did”. A short sample in their domain gives you something real to walk through.',
      steps: [
        'IT BA: pick a feature of an app you use (UPI refund, food order cancellation) and write a one-page BRD, five user stories with acceptance criteria and a swimlane process map.',
        'Analytics BA: take a public dataset, answer one business question (“which city should we expand to?”) with SQL and one chart, and write the recommendation in three lines.',
        'Put it in a shared folder or GitHub and link it from your CV.',
        'Practise walking through it in two minutes, ending with what you would do next.',
      ],
    },
  },
  process: [
    {
      companyType: 'IT services and consulting (Accenture, Deloitte, KPMG)',
      rounds: [
        'Campus: aptitude or written test, sometimes a group discussion on a business case (Deloitte: launching an Indian product in an African market)',
        'Technical/functional interview: requirement types, BRD vs SRS, SDLC, Agile, user stories, a domain such as capital markets',
        'Experienced hires: SQL, stored procedures or query questions for data-heavy projects',
        'HR or managerial round: why this firm, pressure, a challenge you faced',
      ],
    },
    {
      companyType: 'Consumer tech (Flipkart, OYO, Meesho)',
      rounds: [
        'Flipkart (reported Sep 2024): HR connect, an online test, a round with a senior analyst, then with a manager',
        'Topics reported: SQL, Excel, Python or pandas, guesstimates, puzzles, case studies and KPI identification',
        'Senior BA: GMV improvement, root cause of a GMV drop, and an e-commerce database schema',
        'OYO: guesstimates and quick mental maths (30% of 32,459)',
      ],
    },
    {
      companyType: 'Amazon (Business Analyst, BIE)',
      rounds: [
        'Online SQL screen: write and explain queries live (BA II, Oct 2023: three SQL queries)',
        'Three or four more rounds on Leadership Principles with scenario questions',
        'BIE intern (Jul 2026): SQL, data modelling (fact vs dimension, star vs snowflake), DBMS, Python, then 6 SQL queries in 15 minutes',
        'Common SQL topics: joins, window functions, HAVING vs WHERE, DENSE_RANK',
      ],
    },
    {
      companyType: 'Analytics consulting (ZS)',
      rounds: [
        'Online aptitude test and a written case: a 10–12 page case with charts and questions to answer in about 40 minutes',
        'Case discussion with a consultant: explain your approach to the case you just solved',
        'Guesstimate and puzzle with behavioural questions',
        'Principal or partner round: personality, why ZS, sometimes another guesstimate',
      ],
    },
  ],
  pay: {
    title: 'Pay: India by company and the US',
    headline: 'India median ₹17.7 LPA (Levels.fyi) · US median $101,860 (BLS)',
    intro:
      'On Levels.fyi, the median business analyst in India earns ₹17.7 lakh a year in total pay (300+ salaries; updated Dec 17, 2026). Levels.fyi leans towards product companies and banks; services firms pay less. The employer decides most of it: first-level pay runs from ₹6.7 LPA at Infosys to ₹22.5 LPA at Citi across the 9 employers below.',
    tables: [
      {
        region: 'India: all business analysts (Levels.fyi)',
        tab: 'India · median',
        currency: 'INR (₹, lakh per annum, total compensation)',
        rows: [
          { band: '25th percentile', experience: 'Lower quarter of reports', value: '₹11.2 LPA' },
          { band: 'Median', experience: 'Middle report', value: '₹17.7 LPA' },
          { band: '75th percentile', experience: 'Upper quarter of reports', value: '₹27.5 LPA' },
          { band: '90th percentile', experience: 'Top tenth of reports', value: '₹35.4 LPA' },
        ],
        note: 'All levels together, 300+ salaries reported. Levels.fyi leans towards product companies and banks; most campus BA offers at services firms sit below the 25th percentile.',
        sourceLabel: 'Levels.fyi, Business Analyst, India',
        sourceUrl: 'https://www.levels.fyi/t/business-analyst/locations/india',
        asOf: 'Updated Dec 17, 2026',
      },
      {
        region: 'India: first level by company (Levels.fyi)',
        tab: 'India · by company',
        currency: 'INR (₹, lakh per annum, total compensation at the first level)',
        rows: [
          { band: 'Citi, C10', experience: 'First level', value: '₹22.5 LPA', url: lf('citi') },
          {
            band: 'Amazon, L4 (first-year pay)',
            experience: 'First level',
            value: '₹19.3 LPA',
            url: lf('amazon'),
          },
          {
            band: 'Accenture, Analyst',
            experience: 'First level',
            value: '₹12.9 LPA',
            url: lf('accenture'),
          },
          { band: 'PwC, L1', experience: 'First level', value: '₹12.7 LPA', url: lf('pwc') },
          {
            band: 'Capgemini, A4',
            experience: 'First level',
            value: '₹9.2 LPA',
            url: lf('capgemini'),
          },
          {
            band: 'Wipro, Business Analyst',
            experience: 'First level',
            value: '₹8.8 LPA',
            url: lf('wipro'),
          },
          {
            band: 'Cognizant, L1',
            experience: 'First level',
            value: '₹8.5 LPA',
            url: lf('cognizant'),
          },
          {
            band: 'TCS, C1',
            experience: 'First level',
            value: '₹6.8 LPA',
            url: lf('tata-consultancy-services'),
          },
          {
            band: 'Infosys, JL3B',
            experience: 'First level',
            value: '₹6.7 LPA',
            url: lf('infosys'),
          },
        ],
        note: 'Average total pay at each company’s first business analyst level on Levels.fyi, read 18 Dec 2026 (company pages updated between Mar and Dec 2026). Amazon’s page reports first-year pay (with sign-on), the others an average year. Deloitte is left out because its first level sits above its own median; KPMG had no level breakdown.',
        sourceLabel: 'Levels.fyi company pages',
        sourceUrl: 'https://www.levels.fyi/t/business-analyst/locations/india',
        asOf: 'Read Dec 18, 2026',
      },
      {
        region: 'United States (BLS)',
        tab: 'US',
        currency: 'USD per year',
        rows: [
          { band: 'Median wage', experience: 'Management analysts, May 2025', value: '$101,860' },
          { band: 'Jobs', experience: '2025', value: '1,077,100' },
          { band: 'Projected growth', experience: '2025–35', value: '+10%' },
        ],
        note: 'The Bureau of Labor Statistics has no separate “business analyst” category; management analysts is the closest. It counts wages, not bonus or stock.',
        sourceLabel: 'BLS Occupational Outlook Handbook, management analysts',
        sourceUrl: 'https://www.bls.gov/ooh/business-and-financial/management-analysts.htm',
        asOf: 'Read Dec 18, 2026',
      },
    ],
  },
  hiring: {
    title: 'Where people started Business Analyst jobs in India, 2025–26',
    segments: true,
    intro:
      '36,161 people in India started a strict “Business Analyst” title in the last 670 days. 14,558 joined companies of more than 5,000 people; 9,276 joined companies of 200 or fewer.',
    companies: [
      { name: '200 people or fewer', count: 9276, segment: 'Startups and small firms' },
      { name: '201–1,000 people', count: 6420, segment: 'Scale-ups and analytics firms' },
      { name: '1,001–5,000 people', count: 5514, segment: 'Large companies' },
      { name: 'Over 5,000 people', count: 14558, segment: 'IT services, banks, Big Tech' },
    ],
    method:
      'Counted in Apollo.io (free people search, no credits): people in India whose current title strictly matches “Business Analyst”, started in the last 670 days, split by employer headcount (35,768 of 36,161 with a known size).',
    sourceLabel: 'Apollo.io people data',
    asOf: 'Dec 18, 2026',
  },
  questionGroups: [
    {
      id: 'requirements',
      title: 'Requirements, documents and delivery (IT BA)',
      blurb:
        'The core of IT and functional BA interviews. Use one real project to answer every question here: interviewers follow up with “how did you do that on your project?”.',
      questions: [
        {
          q: 'What are the different kinds of requirements? (Asked at Accenture, per Glassdoor)',
          answer:
            'BABOK groups them into four, and it helps to give an example of each from one project, say a loan app.\n\n1. Business requirements: the goal. “Approve personal loans within 24 hours.”\n2. Stakeholder (user) requirements: what each group needs. “Credit officers need to see all KYC documents on one screen.”\n3. Solution requirements: functional (what the system does: “auto-reject if bureau score is below 650”) and non-functional (how well: “the decision screen loads in under 2 seconds”, security, availability).\n4. Transition requirements: what is needed only to move to the new system: data migration, training, parallel run.\n\nThen say where each lives: business in the BRD, functional and non-functional in the FRS/SRS or user stories, transition in the release plan.',
          lookFor: 'All four types, clear examples from one domain, and where each is documented.',
          criteria: [
            'Business, stakeholder, solution, transition',
            'Splits functional and non-functional',
            'Gives a concrete example of each',
            'Says where each is documented',
          ],
          source: {
            label: 'Glassdoor, Accenture Business Analyst (Australia)',
            url: 'https://www.glassdoor.com.au/Interview/Accenture-Interview-E4138-RVW66266971.htm',
          },
          round: 'Online interview',
        },
        {
          q: 'BRD vs SRS, and create a business case. (Asked at KPMG, Bengaluru, per Glassdoor)',
          answer:
            'BRD (Business Requirements Document): written for the business. It says why we are doing this and what the business needs: objectives, scope, stakeholders, business rules, success measures. Signed off by business owners.\n\nSRS (Software Requirements Specification): written for the build team. It says exactly what the system must do: functional requirements, non-functional requirements, interfaces, data, constraints. Signed off by IT and testing. (An FRS sits in between in some firms.)\n\nA business case answers “should we spend the money?”:\n1. Problem and its cost today (for example, manual reconciliation takes 4 people and causes 2% errors).\n2. Options, including doing nothing.\n3. Recommended option with costs (build, licences, training) and benefits (hours saved, errors avoided), and the payback period.\n4. Risks and how to reduce them.\n5. The decision you need and by when.',
          lookFor:
            'Audience and purpose of each document, and a business case with options, numbers and a decision.',
          criteria: [
            'BRD: business audience, why and what',
            'SRS: build audience, how the system behaves',
            'Business case: problem, options, cost-benefit',
            'States payback and risks',
          ],
          source: {
            label: 'Glassdoor, KPMG Business Analyst, Bengaluru',
            url: 'https://www.glassdoor.co.in/Interview/KPMG-Interview-E8422487-RVW87110562.htm',
          },
          round: 'Technical',
        },
        {
          q: 'What is a user story, and how is it written? (Asked at Accenture, per Glassdoor)',
          answer:
            'A user story is a short description of something a user needs, written from their point of view, small enough to build in one sprint.\n\nFormat: “As a [type of user], I want [goal] so that [reason].”\n\nExample: “As a delivery partner, I want to see the customer’s landmark on the order screen so that I can find the address without calling.”\n\nThen add acceptance criteria, often in Given/When/Then form: “Given the customer entered a landmark, when I open the order, then it shows under the address in bold.”\n\nCheck it with INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable. If you cannot write a test for it, it is not ready.',
          lookFor: 'The format, a real example, acceptance criteria, and a quality check.',
          criteria: [
            'As a / I want / so that',
            'A concrete example',
            'Acceptance criteria (Given/When/Then)',
            'Mentions INVEST or testability',
          ],
          source: {
            label: 'Glassdoor, Accenture Business Analyst (Australia)',
            url: 'https://www.glassdoor.com.au/Interview/Accenture-Interview-E4138-RVW79955570.htm',
          },
          round: 'Video interview',
        },
        {
          q: 'What BA tools would you use at the start of a project? (Asked at Accenture, per Glassdoor)',
          answer:
            'Split it into techniques and software, and tie both to what you need to learn first.\n\nTechniques for the first two weeks:\n1. Stakeholder map (power vs interest) to know whom to involve and how.\n2. Interviews and a kick-off workshop to agree the problem and scope.\n3. Current-state process map (swimlanes) to see where the pain is.\n4. A RACI for who approves what.\n5. A requirements log or backlog started on day one.\n\nSoftware: Jira or Azure DevOps for the backlog, Confluence or SharePoint for documents, Visio, Lucidchart or Miro for process maps, Excel or Power BI to look at existing data.\n\nEnd with the first deliverable: an agreed scope and a current-state map signed off by the sponsor.',
          lookFor: 'Techniques before tools, a sensible order, and a first deliverable.',
          criteria: [
            'Stakeholder analysis first',
            'Elicitation (interviews, workshops)',
            'Current-state process map',
            'Names realistic software',
            'A clear first deliverable',
          ],
          source: {
            label: 'Glassdoor, Accenture Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Accenture-Interview-E4138-RVW74044476.htm',
          },
          round: 'Interview',
        },
        {
          q: 'Explain the SDLC process in detail, and what role did you play? (Asked at Deloitte, Senior Business Analyst, per Glassdoor)',
          answer:
            'Walk through the phases and put yourself in each one.\n\n1. Planning and feasibility: I helped size the problem and write the business case.\n2. Requirements: my main phase. Elicitation, BRD, user stories, sign-off.\n3. Design: I reviewed screens and data flows against the requirements and answered design questions.\n4. Build: daily questions from developers; I kept the backlog groomed and handled change requests.\n5. Testing: I wrote or reviewed test scenarios and led UAT with business users.\n6. Deployment: release notes, training and go-live support.\n7. Maintenance: triaging issues and feeding new requirements back in.\n\nThen say how it changes in Agile: the same steps happen in every sprint, in smaller pieces. Close with one moment where your work prevented a problem, for example a requirement gap you caught in design.',
          lookFor:
            'All phases, a clear personal role in each, Agile vs waterfall, and a concrete example.',
          criteria: [
            'Names all phases in order',
            'States their own role per phase',
            'Explains the Agile version',
            'Gives one concrete contribution',
          ],
          source: {
            label: 'Glassdoor, Deloitte Senior Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Deloitte-Interview-E2763-RVW22859464.htm',
          },
          round: 'Interview',
        },
        {
          q: 'Change management implementation, with detailed steps. (Asked at Deloitte, per Glassdoor)',
          answer:
            'Change management is getting people to actually use the new process or system. A simple structure (close to Kotter or ADKAR):\n\n1. Why: explain the reason for change and what happens if nothing changes, in the users’ terms.\n2. Who is affected: map impacted groups and what changes for each (new screens, new approvals, new reports).\n3. Sponsors and champions: a senior sponsor who says it matters and one champion per team.\n4. Communication plan: what, to whom, when, through which channel; repeat key messages.\n5. Training: role-based, hands-on, before go-live, with quick reference guides.\n6. Go-live support: hypercare desk, daily issue review.\n7. Measure adoption: usage, error rates, old-process workarounds; fix the causes.\n8. Reinforce: switch off the old way, recognise teams that adopt.\n\nGive one example: “When we moved loan approvals to a new workflow tool, adoption was 40% in week one; daily floor-walks and fixing two confusing screens got it to 92% in week four.”',
          lookFor:
            'A structured plan from reason to reinforcement, with measurement and an example.',
          criteria: [
            'Starts with the reason for change',
            'Impact analysis by group',
            'Sponsors, communication and training',
            'Measures adoption after go-live',
            'Gives a real example',
          ],
          source: {
            label: 'Glassdoor, Deloitte Business Analyst',
            url: 'https://www.glassdoor.com/Interview/Deloitte-Interview-E2763-RVW92693849.htm',
          },
          round: 'Interview',
        },
        {
          q: 'SQL stored procedures, UDFs, query optimisation and Agile methodology. (Asked at Nirvana Solutions, Noida, per Glassdoor)',
          answer:
            'Short, correct definitions and one example each.\n\nStored procedure: a saved set of SQL statements run by name, can take parameters, change data and return results. Used for repeated tasks such as month-end reconciliation.\n\nUDF (user-defined function): returns a value or a table and can be used inside a SELECT; it should not change data. Example: a function that returns a client’s risk band.\n\nQuery optimisation: read the execution plan; add indexes on columns used in joins and WHERE; avoid SELECT *; avoid functions on indexed columns in WHERE; filter early; replace correlated subqueries with joins where it helps.\n\nAgile: deliver in short sprints (usually 2 weeks) with a prioritised backlog, daily stand-ups, sprint review and retrospective. As a BA you own refined stories with acceptance criteria before each sprint starts.',
          lookFor:
            'Correct definitions, the procedure vs function difference, practical tuning steps, and the BA’s role in Agile.',
          criteria: [
            'Procedure vs UDF difference',
            'Reads an execution plan; uses indexes',
            'Names two concrete optimisations',
            'Describes Agile ceremonies and the BA’s role',
          ],
          source: {
            label: 'Glassdoor, Nirvana Solutions Business Analyst, Noida',
            url: 'https://www.glassdoor.co.in/Interview/Nirvana-Solutions-Interview-E540284-RVW98508023.htm',
          },
          reportedAt: 'May 2025',
          round: 'Technical',
        },
      ],
    },
    {
      id: 'sql',
      title: 'SQL, Excel and data modelling',
      blurb:
        'Analytics BA loops start here, and Amazon screens on SQL live. Talk through your query as you write it; interviewers care why you chose a window function or a join.',
      questions: [
        {
          q: 'Write a SQL query for the third-highest salary in each department using DENSE_RANK. (Asked at Amazon, per Glassdoor)',
          answer:
            '```sql\nSELECT department_id, employee_id, salary\nFROM (\n  SELECT department_id, employee_id, salary,\n         DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk\n  FROM employees\n) t\nWHERE rnk = 3;\n```\n\nWhy DENSE_RANK: if two people share the top salary, DENSE_RANK still gives the next salary rank 2, so rank 3 is the third-highest distinct salary. RANK would skip to 3 after a tie (and might then return the second distinct value); ROW_NUMBER would pick one person arbitrarily.\n\nEdge cases to say out loud: a department with fewer than three distinct salaries returns no row; if they want NULL instead, use a LEFT JOIN from departments.',
          lookFor:
            'A correct window query, why DENSE_RANK and not RANK or ROW_NUMBER, and edge cases.',
          criteria: [
            'PARTITION BY department, ORDER BY salary DESC',
            'Filters rank 3 in an outer query',
            'Explains DENSE_RANK vs RANK vs ROW_NUMBER',
            'Handles departments with fewer salaries',
          ],
          source: {
            label: 'Glassdoor, Amazon Business Analyst',
            url: 'https://www.glassdoor.co.uk/Interview/Amazon-Interview-E6036-RVW103272614.htm',
          },
          round: 'SQL',
        },
        {
          q: 'What is the difference between HAVING and WHERE? (Asked at Amazon, BI Analyst, per Glassdoor)',
          answer:
            "WHERE filters rows before grouping; HAVING filters groups after aggregation.\n\n```sql\nSELECT city, SUM(amount) AS revenue\nFROM orders\nWHERE order_date >= '2026-01-01'   -- rows\nGROUP BY city\nHAVING SUM(amount) > 1000000;       -- groups\n```\n\nRules: you cannot use an aggregate like SUM() in WHERE; put any filter that does not need an aggregate in WHERE, because it removes rows early and is faster. The logical order is FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.",
          lookFor: 'Row vs group filtering, an example, the aggregate rule and execution order.',
          criteria: [
            'WHERE before grouping, HAVING after',
            'Aggregates only in HAVING',
            'Gives a working example',
            'States the logical order of execution',
          ],
          source: {
            label: 'Glassdoor, Amazon BI Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Amazon-Interview-E6036-RVW1607191.htm',
          },
          reportedAt: 'Mar 2025',
          round: 'SQL',
        },
        {
          q: 'From a sales fact table and a product dimension, report the product with the highest revenue in each product group. (Asked at Amazon, per Glassdoor)',
          answer:
            '```sql\nWITH rev AS (\n  SELECT p.product_group, p.product_id, p.product_name,\n         SUM(s.quantity * s.unit_price) AS revenue\n  FROM sales s\n  JOIN products p ON p.product_id = s.product_id\n  GROUP BY p.product_group, p.product_id, p.product_name\n), ranked AS (\n  SELECT *, RANK() OVER (PARTITION BY product_group ORDER BY revenue DESC) AS rnk\n  FROM rev\n)\nSELECT product_group, product_name, revenue\nFROM ranked\nWHERE rnk = 1;\n```\n\nSay the choices: aggregate first, then rank; RANK keeps ties (two products with equal top revenue both appear), ROW_NUMBER would keep one. Ask whether revenue means gross or after returns, and for which period.',
          lookFor: 'Join fact to dimension, aggregate then rank within group, and handling ties.',
          criteria: [
            'Joins fact and dimension correctly',
            'Aggregates revenue per product',
            'Ranks within each group',
            'Explains tie handling',
            'Clarifies revenue definition and period',
          ],
          source: {
            label: 'Glassdoor, Amazon Business Analyst',
            url: 'https://www.glassdoor.ca/Interview/Amazon-Interview-E6036-RVW1417750.htm',
          },
          round: 'Business reporting (SQL)',
        },
        {
          q: 'SQL window functions and the different types of joins. (Asked at Amazon, BI Analyst, per Glassdoor)',
          answer:
            'Joins:\n- INNER: only rows that match in both tables.\n- LEFT: all rows from the left table, NULLs where the right has no match (customers with no orders).\n- RIGHT: the mirror of LEFT.\n- FULL OUTER: all rows from both.\n- CROSS: every combination (date × store grids).\n- SELF: a table joined to itself (employee and manager).\n\nWindow functions compute across related rows without collapsing them:\n- Ranking: ROW_NUMBER, RANK, DENSE_RANK.\n- Running totals and moving averages: SUM(...) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).\n- Comparing to the previous row: LAG/LEAD, for day-over-day change.\n\nGive one business use: “week-over-week change in orders per city with LAG”.',
          lookFor: 'All join types with examples, window function families, and a business use.',
          criteria: [
            'Explains INNER, LEFT, FULL, CROSS, SELF',
            'Explains how windows differ from GROUP BY',
            'Ranking, running totals, LAG/LEAD',
            'A business example',
          ],
          source: {
            label: 'Glassdoor, Amazon BI Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Amazon-Interview-E6036-RVW1607191.htm',
          },
          reportedAt: 'Dec 2024',
          round: 'SQL',
        },
        {
          q: 'Fact vs dimension tables, star vs snowflake schema, and why choose a window function over a self-join? (Asked at Amazon, BIE Intern, per LeetCode Discuss)',
          answer:
            'Fact table: events or measurements, many rows, numeric measures and foreign keys (each order line: date, product, customer, quantity, amount). Dimension tables: descriptive context (product name, category, customer city).\n\nStar schema: the fact table joins directly to denormalised dimensions. Simple, fast to query, the usual choice for BI. Snowflake schema: dimensions are normalised into sub-tables (product → category → department). Less duplication, more joins, slower to query.\n\nWindow function vs self-join for something like “previous order date per customer”: LAG(order_date) OVER (PARTITION BY customer ORDER BY order_date) reads the table once, is easier to read, and avoids the duplicate-row mistakes self-joins invite. A self-join is still fine on databases without window functions or for non-sequential matches.',
          lookFor:
            'Clear definitions, the star vs snowflake trade-off, and a reasoned window-function choice.',
          criteria: [
            'Defines fact and dimension with examples',
            'Star vs snowflake trade-off',
            'Window function example (LAG)',
            'Gives the reason: one pass, clearer, fewer errors',
          ],
          source: {
            label: 'LeetCode Discuss, Amazon BIE Intern, Bangalore',
            url: 'https://leetcode.com/discuss/post/8428219/amazon-bie-intern-interview-experience-b-4oi9/',
          },
          reportedAt: 'Jul 2026',
          round: 'Technical interview 1',
        },
        {
          q: 'Explain your last project. What is an Excel pivot table? Have you used Tableau? (Asked at Accenture, per Glassdoor)',
          answer:
            'Project: 60 to 90 seconds. The business problem, your part, the method or tools, the result with a number, and what you would do differently.\n\nPivot table: a way to summarise a large table by dragging fields into rows, columns, values and filters, without formulas. Example: rows = region, columns = month, values = sum of sales, filter = product category. You can show values as % of total, group dates by month or quarter, and refresh when data change. Mention that you use XLOOKUP or Power Query to prepare data before pivoting.\n\nTableau: answer honestly. If yes, name one dashboard you built and who used it. If not, say which BI tool you have used (Power BI) and that the concepts carry over: dimensions vs measures, filters, calculated fields.',
          lookFor:
            'A crisp project story, a correct pivot explanation with an example, and an honest tool answer.',
          criteria: [
            'Project story with a number',
            'Pivot: rows, columns, values, filters',
            'A concrete pivot example',
            'Honest answer on Tableau with transferable skills',
          ],
          source: {
            label: 'Glassdoor, Accenture Business Analyst',
            url: 'https://www.glassdoor.ie/Interview/Accenture-Interview-E4138-RVW93699107.htm',
          },
          round: 'Interview',
        },
      ],
    },
    {
      id: 'case',
      title: 'Business cases and metrics',
      blurb:
        'Consumer tech and consulting loops decide on these. Structure first, ask a clarifying question, use numbers, and end with what you would do.',
      questions: [
        {
          q: 'How would you improve GMV? (Asked at Flipkart, Senior Business Analyst, per Glassdoor)',
          answer:
            'Break GMV into drivers, then find the biggest lever.\n\nGMV = traffic × conversion × average order value (or: buyers × orders per buyer × AOV).\n\n1. Ask: which category or city, over what time frame, and is the goal GMV or profitable GMV?\n2. Traffic: more app opens via notifications, sale events, new user acquisition in tier-2 cities.\n3. Conversion: fix the funnel steps with the biggest drop (search relevance, out-of-stock, payment failures, delivery promise), offer EMI or cash on delivery where it blocks.\n4. AOV: bundles, “frequently bought together”, free-delivery thresholds just above the current AOV.\n5. Frequency: subscriptions, reminders for replenishable items.\n\nPrioritise by impact × ease, pick one or two, and say how you would test them (an A/B test on the delivery threshold). Mention the guardrail: higher returns or discount costs can make GMV grow while profit falls.',
          lookFor:
            'A driver tree, clarifying the goal, prioritised levers, a test, and a guardrail.',
          criteria: [
            'Breaks GMV into drivers',
            'Clarifies category, time and profitability',
            'Levers for each driver',
            'Prioritises and proposes a test',
            'Names a profit or returns guardrail',
          ],
          source: {
            label: 'Glassdoor, Flipkart Senior Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW30703858.htm',
          },
          round: 'Interview',
        },
        {
          q: 'Do a root cause analysis of a GMV decrease over the last 2 months. (Asked at Flipkart, Senior Business Analyst, per Glassdoor)',
          answer:
            'Go from “is it real?” to “where?” to “why?”.\n\n1. Check the data: did tracking, a definition or a reporting pipeline change? Compare with finance numbers.\n2. Is it seasonal? Compare with the same months last year and with the market (a festive sale last year moves the baseline).\n3. Slice it: which categories, cities, platforms (app vs web, Android version), new vs returning users, price bands. A drop concentrated in one slice points to the cause.\n4. Decompose: traffic, conversion or AOV? If traffic is flat and conversion fell, look at the funnel step that dropped.\n5. Internal changes: releases, price changes, payment or delivery partner issues, a category going out of stock.\n6. External: competitor sale, regulation, a festival shifting dates.\n\nState a hypothesis, the query that would confirm it, and the fix. Example: conversion fell only on older Android versions after a payment SDK update.',
          lookFor:
            'Data check, seasonality, segmentation, funnel decomposition, internal and external causes, and a testable hypothesis.',
          criteria: [
            'Checks data and definitions first',
            'Compares year over year',
            'Segments the drop',
            'Decomposes into traffic, conversion, AOV',
            'Ends with a hypothesis and fix',
          ],
          source: {
            label: 'Glassdoor, Flipkart Senior Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW30703858.htm',
          },
          round: 'Interview',
        },
        {
          q: 'Design the database schema for an e-commerce site. (Asked at Flipkart, Senior Business Analyst, per Glassdoor)',
          answer:
            'Start from the main entities and their relationships.\n\n- users(user_id, name, phone, created_at)\n- addresses(address_id, user_id, pincode, city, …) — one user, many addresses\n- sellers(seller_id, name, rating)\n- products(product_id, title, category_id, brand)\n- listings(listing_id, product_id, seller_id, price, stock) — the same product sold by many sellers\n- categories(category_id, parent_id, name) — a tree\n- orders(order_id, user_id, address_id, order_time, status, total)\n- order_items(order_item_id, order_id, listing_id, quantity, price_paid)\n- payments(payment_id, order_id, method, status, amount)\n- shipments(shipment_id, order_id, carrier, status, delivered_at)\n- returns(return_id, order_item_id, reason, status)\n\nPoints to say: store price_paid on order_items (prices change); separate product from listing (many sellers); index foreign keys and order_time; for analytics, build a star schema with order_items as the fact table.',
          lookFor:
            'Core entities with keys, correct relationships, the product vs listing split, and price history.',
          criteria: [
            'Users, products, orders, order items, payments',
            'Separates product from seller listing',
            'Stores price at time of order',
            'Mentions indexes or an analytics star schema',
          ],
          source: {
            label: 'Glassdoor, Flipkart Senior Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW30703858.htm',
          },
          round: 'Interview',
        },
        {
          q: 'What is your approach to pricing a brand-new flagship product with nothing similar in its segment (like the iPhone when it first launched)? (Asked at Flipkart, Senior Business Analyst, per Glassdoor)',
          answer:
            'With no comparable product, triangulate three ways and then test.\n\n1. Value-based: what is it worth to the customer? Survey willingness to pay (Van Westendorp: too cheap, cheap, expensive, too expensive), and the value of what it replaces (phone + music player + camera).\n2. Cost-based floor: unit cost, channel margin and target margin set the lowest sensible price.\n3. Reference points: the closest substitutes, even if imperfect, anchor what customers expect.\n4. Strategy: skim (start high, early adopters pay more, lower later) or penetrate (start lower to win share fast). A true flagship usually skims.\n5. Test: limited pre-orders at two price points or in two cities, watch conversion and margin.\n\nGive a range, a launch price and how you would adjust after the first weeks of data.',
          lookFor:
            'Value, cost and reference anchors, a skim vs penetrate decision, and a test plan.',
          criteria: [
            'Willingness-to-pay research',
            'Cost floor and margins',
            'Skimming vs penetration choice',
            'A test before full launch',
          ],
          source: {
            label: 'Glassdoor, Flipkart Senior Business Analyst, Bengaluru',
            url: 'https://www.glassdoor.com/Interview/Flipkart-Interview-E300494-RVW7075512.htm',
          },
          round: 'Interview',
        },
        {
          q: 'How would you introduce a new product and market it through Flipkart? (Asked at Flipkart, per Glassdoor)',
          answer:
            'Treat it as a launch plan with a target, a channel plan and a measurement plan.\n\n1. Who and why: the target customer, the problem it solves, and the price band. Check search data on Flipkart for demand.\n2. Listing: strong images and video, clear title with the words people search, specifications, and reviews from early buyers.\n3. Launch mechanics: an exclusive launch or pre-booking, a launch-day offer, bank offers and no-cost EMI where the price is high.\n4. Visibility: sponsored listings and banners in the category, placement in sale events, push notifications to users who browsed similar products.\n5. Measure: impressions, click-through, conversion, add-to-cart, returns and ratings in the first 30 days; cut spend on what does not convert.\n\nEnd with one risk: stock running out after a successful launch.',
          lookFor:
            'Target and demand check, listing quality, launch levers specific to the platform, and metrics.',
          criteria: [
            'Defines target customer and price',
            'Uses platform search demand',
            'Listing and launch levers',
            'Funnel metrics for 30 days',
          ],
          source: {
            label: 'Glassdoor, Flipkart Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW22563495.htm',
          },
          round: 'Interview',
        },
        {
          q: 'Which statistical measure (mean, median, mode or standard deviation) would you use for a given problem? (Asked at Flipkart, per Glassdoor)',
          answer:
            'The report does not give the problem, so show you know when each one fits.\n\n- Mean: the average when data are roughly symmetric (average delivery time across a stable city).\n- Median: when data are skewed or have outliers (salaries, order values, house prices). One ₹5 lakh order should not move “typical order value”.\n- Mode: for categories or the most common value (most common payment method, most common shoe size).\n- Standard deviation: for spread and consistency, not the centre (how reliable is delivery time? two cities with the same mean but different SD feel very different).\n\nGood habit: report the median and a spread (interquartile range or a percentile, such as the 90th percentile delivery time) for anything customers feel.',
          lookFor: 'Correct use of each measure with examples, and skew/outlier awareness.',
          criteria: [
            'Mean for symmetric data',
            'Median for skewed data and outliers',
            'Mode for categories',
            'SD for spread and consistency',
          ],
          source: {
            label: 'Glassdoor, Flipkart Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW23942117.htm',
          },
          round: 'Technical',
        },
        {
          q: 'How do you choose between two locations to place a new store? (Asked at ZS Associates, per Glassdoor)',
          answer:
            'Compare expected profit and risk for each location.\n\n1. Demand: population in the catchment, income, footfall, target customers nearby; our own sales data from similar stores.\n2. Competition: competing stores nearby, their prices and share.\n3. Costs: rent, fit-out, staff, logistics from the nearest warehouse.\n4. Revenue estimate: footfall × conversion × average bill, compared against costs for a break-even time.\n5. Strategic fit: brand presence, room to grow, risk of cannibalising our own stores.\n6. Decide with a simple scorecard or a 3-year profit estimate, then test assumptions with a site visit or a pop-up.\n\nSay what data you would ask for first. ZS interviews reward a clear structure over exact numbers.',
          lookFor: 'Demand, competition, cost, a profit estimate, cannibalisation, and a decision.',
          criteria: [
            'Demand and catchment analysis',
            'Competition',
            'Cost and break-even',
            'Cannibalisation or strategic fit',
            'A clear decision method',
          ],
          source: {
            label: 'Glassdoor, ZS Associates Business Analytics Associate',
            url: 'https://www.glassdoor.co.uk/Interview/ZS-Associates-Interview-E115506-RVW2747454.htm',
          },
          reportedAt: '2013',
          round: 'Case',
        },
        {
          q: 'Case on incentive compensation and sales performance. (Asked at ZS Associates, Business Operations Associate, per Glassdoor)',
          answer:
            'Incentive compensation (IC) is how sales reps are paid for results, and ZS designs it for pharma and other clients.\n\nA good structure:\n1. Objective: what behaviour should the plan drive? New product launch, market share, profitable growth.\n2. Metrics: sales vs goal, growth, market share, a few activity measures. Keep it to 2–3 so reps understand it.\n3. Goals: set fair territory goals using potential (market size, history), not just last year +10%.\n4. Payout curve: threshold (minimum to earn), target payout at 100%, and upside above target, with or without a cap.\n5. Check: model payouts on last year’s data; what share of reps hit target, is cost within budget, are top performers paid more.\n6. Diagnose performance: compare reps on attainment, split by territory potential, to separate rep skill from territory luck.\n\nState one risk: badly set goals make reps feel the plan is unfair and they stop trying.',
          lookFor:
            'Objective, metrics, fair goals, a payout curve, and testing on historical data.',
          criteria: [
            'States the plan’s objective',
            'Few clear metrics',
            'Goals based on territory potential',
            'Payout curve with threshold and upside',
            'Back-tests on past data',
          ],
          source: {
            label: 'Glassdoor, ZS Associates Business Operations Associate',
            url: 'https://www.glassdoor.com/Interview/ZS-Associates-Interview-E115506-RVW39203510.htm',
          },
          reportedAt: 'Nov 2025',
          round: 'Case interview',
        },
        {
          q: 'Group discussion: a product with an existing market in India is to be introduced in an African market. (Asked at Deloitte, per Glassdoor)',
          answer:
            'In a GD, a clear structure and one good point said well beat talking the most.\n\nA structure you can offer early:\n1. Which market: pick using size, income, regulation, ease of doing business and similarity to India (for example, Kenya or Nigeria for a mobile-first product).\n2. Customer: is the need the same? What do people use today?\n3. Product changes: language, price points, payment methods (mobile money such as M-Pesa), packaging.\n4. Go-to-market: partner or own distribution, local hiring, marketing channels.\n5. Risks: currency, regulation, logistics, local competitors.\n6. Pilot: one city, clear success metrics, then scale.\n\nIn the room: open with the structure, build on others’ points by name, bring a number, and summarise at the end if no one else does.',
          lookFor: 'A structured contribution, local adaptations, risks, and good group behaviour.',
          criteria: [
            'Market selection criteria',
            'Local adaptation (price, payments)',
            'Go-to-market and risks',
            'Pilot before scale',
            'Builds on others and summarises',
          ],
          source: {
            label: 'Glassdoor, Deloitte Business Analyst',
            url: 'https://www.glassdoor.co.nz/Interview/Deloitte-Interview-E2763-RVW49952138.htm',
          },
          round: 'Group discussion',
        },
      ],
    },
    {
      id: 'guesstimates',
      title: 'Guesstimates, puzzles and quick maths',
      blurb:
        'Common in campus and consumer-tech BA loops. Say your structure, state each assumption, do the maths out loud, and sanity-check the answer.',
      questions: [
        {
          q: 'Estimate the market size of Hindi e-books. (Asked at Flipkart, Senior Business Analyst, per Glassdoor)',
          answer:
            'Clarify: India only, annual revenue in rupees, e-books only (not audio).\n\nTop-down (state every number as an assumption):\n- Hindi readers who read books for pleasure or study: say 50 crore Hindi speakers × 30% literate adults who read books ≈ 15 crore.\n- Share who read on a phone or e-reader and pay for books: about 3% ≈ 45 lakh buyers.\n- Books bought a year: about 4 at ₹100 average ≈ ₹400 a buyer.\n- Market ≈ 45 lakh × ₹400 ≈ ₹180 crore a year.\n\nSanity check: compare with something known (e.g. the size of the English e-book market, or a platform’s reported sales) and say which assumption you are least sure of (paying share). Then mention a bottom-up check: number of Hindi titles on platforms × average sales.',
          lookFor:
            'Clarification, a clear tree, stated assumptions, clean maths, and a sanity check.',
          criteria: [
            'Clarifies scope and unit',
            'Population → readers → payers → spend',
            'States assumptions as assumptions',
            'Sanity-checks the result',
          ],
          source: {
            label: 'Glassdoor, Flipkart Senior Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW4879906.htm',
          },
          round: 'Business case',
        },
        {
          q: 'How many people use Delhi airport on a daily basis? (Asked at Flipkart, per Glassdoor)',
          answer:
            'Clarify: passengers only, or also staff and people seeing passengers off? Assume passengers.\n\nFrom flights:\n- Flights a day: a big hub might handle around 1,300 to 1,400 take-offs and landings (assumption).\n- Average seats: mix of narrow-body (180) and some wide-body (300); say 190 on average.\n- Load factor: about 85%.\n- Passengers ≈ 1,350 × 190 × 0.85 ≈ 2.2 lakh a day.\n\nAdd people who are not passengers if asked: staff (tens of thousands) and visitors at drop-off.\n\nSanity check: 2.2 lakh × 365 ≈ 8 crore a year, which is in the range of the world’s busiest airports. Say which input you would check first (flights a day).',
          lookFor:
            'Clarification, a supply-side structure, explicit assumptions and a yearly sanity check.',
          criteria: [
            'Clarifies who counts',
            'Flights × seats × load factor',
            'States assumptions',
            'Sanity check against a yearly number',
          ],
          source: {
            label: 'Glassdoor, Flipkart Business Analyst',
            url: 'https://www.glassdoor.ca/Interview/Flipkart-Interview-E300494-RVW62905911.htm',
          },
          round: 'Guesstimate',
        },
        {
          q: 'Estimate the washing powder used per day in India. (Asked at Flipkart, Associate Business Analyst, per Glassdoor)',
          answer:
            'Clarify: by weight, households only (ignore laundries and hotels, or add them at the end).\n\n- Households: about 30 crore (assume ~140 crore people, ~4.5 per household).\n- Washing frequency: urban households with machines vs hand washing; say on average one wash load a day per household.\n- Detergent per load: about 30 to 50 g by hand, ~40 g average.\n- Share using powder (not bar or liquid): say 60%.\n- Daily use ≈ 30 crore × 1 × 40 g × 0.6 ≈ 72 lakh kg ≈ 7,200 tonnes a day.\n\nSanity check: × 365 ≈ 26 lakh tonnes a year. Name the assumption you are least sure of (share using powder vs bars) and how it changes the answer.',
          lookFor: 'Household structure, usage assumptions, segment split and a yearly check.',
          criteria: [
            'Households as the base',
            'Frequency and grams per wash',
            'Powder vs bar vs liquid split',
            'Sanity check and weakest assumption',
          ],
          source: {
            label: 'Glassdoor, Flipkart Associate Business Analyst',
            url: 'https://www.glassdoor.com/Interview/Flipkart-Interview-E300494-RVW24063560.htm',
          },
          round: 'Guesstimate',
        },
        {
          q: 'Guesstimate the live audience of the India vs South Africa final. (Asked at Battery Smart, per Glassdoor)',
          answer:
            'Clarify: peak concurrent viewers or total unique viewers? TV, streaming, or both? Assume total unique viewers in India across TV and streaming.\n\n- TV households: around 20 crore (assumption), share watching a final: high, say 50%, with ~3 viewers per TV ≈ 30 crore.\n- Streaming: smartphone users ~70 crore, share streaming the final ~20% ≈ 14 crore, minus overlap with TV viewers (~30%) ≈ 10 crore.\n- Out-of-home (shops, offices, pubs): add ~5%.\n- Total ≈ 40 to 45 crore unique viewers.\n\nPeak concurrent streaming would be much smaller than total reach; say so, and state that broadcasters publish both numbers, which you would check.',
          lookFor:
            'Clarifying the metric, splitting channels, removing overlap and a sanity check.',
          criteria: [
            'Peak vs total viewers',
            'TV and streaming separately',
            'Removes overlap',
            'Sanity check against published reach',
          ],
          source: {
            label: 'Glassdoor, Battery Smart Business Analyst',
            url: 'https://www.glassdoor.co.nz/Interview/Battery-Smart-Interview-E5435826-RVW100245695.htm',
          },
          round: 'Guesstimate',
        },
        {
          q: 'Estimate the number of orders in a restaurant per day. (Asked at OYO, per Glassdoor)',
          answer:
            'Clarify: which restaurant? Assume a mid-sized casual dining restaurant in a metro, dine-in plus delivery.\n\nDine-in, by capacity:\n- 20 tables, average 3 people per table.\n- Table turns: lunch 1.5, dinner 2.5 → 4 turns a day.\n- Occupancy: 60% on weekdays.\n- Orders (one bill per table) ≈ 20 × 4 × 0.6 ≈ 48 dine-in bills a day.\n\nDelivery: about 40% extra on top of dine-in in a metro, ~20 orders.\n\nTotal ≈ 70 orders a day on a weekday; weekends could be 1.5×.\n\nSay which inputs you would check (table turns, delivery share) and that the answer changes a lot for a quick-service restaurant.',
          lookFor:
            'A capacity-based structure, occupancy and turns, delivery, and weekday vs weekend.',
          criteria: [
            'Clarifies restaurant type',
            'Tables × turns × occupancy',
            'Adds delivery',
            'Weekday vs weekend and checks',
          ],
          source: {
            label: 'Glassdoor, OYO Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/OYO-Interview-E953789-RVW91074741.htm',
          },
          round: 'Guesstimate',
        },
        {
          q: 'Guesstimate the number of traffic lights in your hometown. (Asked at ZS Associates, per Glassdoor)',
          answer:
            'Pick a city you know and structure by road network, not population.\n\nExample for a mid-sized city of about 15 lakh people:\n- Major arterial roads: about 15, each around 8 km, with a signalised junction every ~1 km on busy stretches → ~120 junctions, but many are shared between two roads, so ~70 unique.\n- Secondary roads: another ~40 signalised junctions.\n- Total ≈ 110 signalised junctions.\n- Traffic lights: if they ask for signal heads, about 4 approaches per junction with 1–2 lights each → ~500 lights.\n\nState the ambiguity (junctions vs lights), and sanity-check against a known city (large metros have a few thousand signalised junctions).',
          lookFor:
            'A road-network structure, de-duplication, clarifying the unit and a sanity check.',
          criteria: [
            'Uses road network as the base',
            'Avoids double-counting junctions',
            'Clarifies junctions vs lights',
            'Sanity-checks against a known city',
          ],
          source: {
            label: 'Glassdoor, ZS Associates',
            url: 'https://www.glassdoor.com/Interview/ZS-Associates-Interview-E115506-RVW39203510.htm',
          },
          round: 'Guesstimate',
        },
        {
          q: 'Solve the socks puzzle. (Asked at Flipkart, Senior Business Analyst, per Glassdoor)',
          answer:
            'The common version: a drawer has 10 black and 10 white socks; in the dark, how many must you pick to be sure of a matching pair?\n\nAnswer: 3. With two colours, the first two could be different, but the third must match one of them (pigeonhole principle).\n\nFollow-up variants:\n- Sure of a black pair: worst case you pick all 10 white first, then 2 black → 12.\n- With k colours, a matching pair needs k + 1 picks.\n\nSay the worst case out loud; that is what the interviewer is checking.',
          lookFor: 'Worst-case reasoning (pigeonhole) and handling the follow-ups.',
          criteria: [
            'Answers 3 for any pair',
            'Explains via worst case / pigeonhole',
            'Solves the specific-colour variant',
            'Generalises to k colours',
          ],
          source: {
            label: 'Glassdoor, Flipkart Senior Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW4879906.htm',
          },
          round: 'Puzzle',
        },
        {
          q: 'The ants on a triangle puzzle, and versions of it. (Asked at Flipkart, Chennai, per Glassdoor)',
          answer:
            'Three ants sit on the corners of a triangle. Each picks a direction along an edge at random. What is the probability that no two collide?\n\nNo collision only if all three go the same way: all clockwise or all anticlockwise. Each ant has 2 choices, so 2³ = 8 outcomes, 2 of them safe.\nP(no collision) = 2/8 = 1/4; P(collision) = 3/4.\n\nVersions: a square with 4 ants: 2/2⁴ = 1/8. An n-sided polygon: 2/2ⁿ = 1/2ⁿ⁻¹.\n\nExplain it as counting outcomes, then generalise; interviewers like the general formula.',
          lookFor: 'Counting outcomes correctly and generalising to n ants.',
          criteria: ['Identifies the only safe cases', '2/8 = 1/4', 'Generalises to 1/2ⁿ⁻¹'],
          source: {
            label: 'Glassdoor, Flipkart Business Analyst, Chennai',
            url: 'https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW97938562.htm',
          },
          reportedAt: 'Dec 2024',
          round: 'Puzzle',
        },
        {
          q: 'Calculate 30% of 32,459 (mentally). (Asked at OYO, per Glassdoor)',
          answer:
            'Break it into easy pieces: 10% of 32,459 = 3,245.9. Then 30% = 3 × 3,245.9 = 9,737.7.\n\nAnother route: 30% = 32,459 × 3 ÷ 10 = 97,377 ÷ 10 = 9,737.7.\n\nCheck: 30% of 32,000 is 9,600 and 30% of 459 is about 138; 9,600 + 138 = 9,738. Close enough to confirm.\n\nWhy they ask: analysts do quick percentages in every meeting. Practise 5%, 15%, 12.5% and growth rates (from 80 to 92 is 15%) until they are automatic.',
          lookFor: 'A fast method, the correct answer, and a quick check.',
          criteria: ['Uses 10% then ×3', 'Gets 9,737.7', 'Checks by rounding'],
          source: {
            label: 'Glassdoor, OYO Business Analyst',
            url: 'https://www.glassdoor.co.uk/Interview/OYO-Interview-E953789-RVW93613186.htm',
          },
          round: 'Aptitude',
        },
      ],
    },
    {
      id: 'behavioural',
      title: 'Stakeholders and behaviour',
      blurb:
        'A BA is judged on how people work with them. Use STAR, pick stories with a real tension, and end with a result and what you learned.',
      questions: [
        {
          q: 'Describe a time when a team would not engage. (Asked at Deloitte, Senior Business Analyst, per Glassdoor)',
          answer:
            'Situation: on a claims-system project, the claims operations team skipped two requirement workshops; their manager saw the project as IT’s idea.\nTask: I needed their process knowledge, or we would build the wrong thing.\nAction: I met the manager one to one and asked what was hurting her team most. It was month-end backlog. I showed how the new system would remove two manual steps behind that backlog, and moved the workshops to their slow mid-month days, cut to 45 minutes, with a pre-filled draft so they only had to correct it.\nResult: attendance went from 1 person to 6; they caught a missing approval rule that would have stopped go-live. The manager later became our UAT lead.\n\nWhat it shows: find what the other team gets out of it, and make it cheap for them to help.',
          lookFor:
            'Understanding the other team’s reason, making engagement easy, and a concrete result.',
          criteria: [
            'Specific situation and stakes',
            'Finds the team’s own pain',
            'Lowers the effort for them',
            'Measurable result',
          ],
          source: {
            label: 'Glassdoor, Deloitte Senior Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Deloitte-Interview-E2763-RVW22859464.htm',
          },
          round: 'Behavioural',
        },
        {
          q: 'Why Accenture? How do you react under pressure? Describe a challenge in your life. (Asked at Accenture, per Glassdoor)',
          answer:
            'Why this firm: two specific reasons tied to the role, not the brand. For example, the size of its banking transformation practice (if you want to be a banking BA) and the chance to work across clients early. Mention something you learned from an Accenture employee or a recent project they published.\n\nPressure: give a real example, not “I work well under pressure”. “Two days before UAT, the client added a regulatory field. I listed what it touched, agreed with the PM to move one lower-priority story to the next release, and worked with the tester to update 14 test cases the same day. UAT started on time.”\n\nChallenge: something with effort and change, told in STAR, ending with what you do differently now.\n\nKeep each to about a minute.',
          lookFor:
            'Specific reasons for the firm, a real pressure story with actions, and a genuine challenge.',
          criteria: [
            'Two specific reasons for the firm',
            'Pressure example with concrete actions',
            'Challenge told in STAR',
            'Concise answers',
          ],
          source: {
            label: 'Glassdoor, Accenture Business Analyst',
            url: 'https://www.glassdoor.co.in/Interview/Accenture-Interview-E4138-RVW74044476.htm',
          },
          round: 'HR',
        },
        {
          q: 'Tell me about a time you failed. (Asked at Accenture, per Glassdoor)',
          answer:
            'Pick a real failure that was yours, with a lesson you now apply.\n\nSituation: I signed off requirements for a reporting module after meetings with two regional heads.\nTask: deliver reports the whole sales team would use.\nAction (the mistake): I did not talk to the people who would read the reports every day, the area managers.\nResult: after launch, usage was low; area managers needed weekly numbers by store, not monthly by region. We spent a sprint rebuilding.\nLesson: I now list every user group before sign-off and show a prototype to at least one person from each. On my next project that caught two missing filters before build.\n\nDo not choose a fake failure (“I work too hard”) or blame others.',
          lookFor: 'Ownership, a specific mistake, its cost, and a lesson applied later.',
          criteria: [
            'A real failure they owned',
            'Explains the cost',
            'A clear lesson',
            'Shows the lesson applied later',
          ],
          source: {
            label: 'Glassdoor, Accenture Business Analyst',
            url: 'https://www.glassdoor.co.uk/Interview/Accenture-Interview-E4138-RVW11441779.htm',
          },
          round: 'Behavioural',
        },
      ],
    },
  ],
  plans: [
    {
      days: 'Days 1–7',
      title: 'If your interview is next week',
      tasks: [
        'Decide which BA job it is (IT or analytics) from the job post, and prepare that half first.',
        'IT BA: requirement types, BRD vs SRS, user stories, SDLC and Agile, with one project as your example for each.',
        'Analytics BA: 15 SQL queries (joins, HAVING, window functions, DENSE_RANK) and Excel pivots.',
        'Do 5 guesstimates out loud with a timer, and one metric case (“GMV fell, why?”).',
        'One mock interview, then fix the weakest answer.',
      ],
    },
    {
      days: 'Days 8–14',
      title: 'Two weeks out',
      tasks: [
        'Work through every question on this page without looking at the answers first.',
        'Make one sample: a one-page BRD with user stories, or one SQL analysis with a recommendation.',
        'Learn the domain in the job post (lending, insurance, e-commerce) well enough to explain its main process.',
        'Prepare 5 STAR stories: failure, pressure, a team that would not engage, conflict, a change you led.',
        'Two more mock interviews.',
      ],
    },
    {
      days: 'Days 15–30',
      title: 'A month out',
      tasks: [
        'Read the BABOK Guide summary and consider ECBA if you are aiming at IT BA roles.',
        'Build one Power BI or Tableau dashboard on public data and publish it.',
        'Practise 2 business cases a week (pricing, market entry, store location, incentive plans).',
        'Do 20 minutes of SQL and mental maths daily.',
        'One mock interview a week.',
      ],
    },
  ],
  resources: [
    {
      title: 'IIBA: BABOK Guide and certifications',
      url: 'https://www.iiba.org/',
      kind: 'Guide',
      why: 'The standard body of knowledge for business analysis and the ECBA, CCBA and CBAP certifications.',
    },
    {
      title: 'Agile Manifesto',
      url: 'https://agilemanifesto.org/',
      kind: 'Guide',
      why: 'The one-page original. Know the four values before any Agile interview.',
      free: true,
    },
    {
      title: 'LeetCode SQL 50',
      url: 'https://leetcode.com/studyplan/top-sql-50/',
      kind: 'Tool',
      why: 'Covers the joins, aggregations and window functions BA SQL rounds ask.',
      free: true,
    },
    {
      title: 'Guesstimate practice',
      url: '/guesstimate-practice',
      kind: 'Our guide',
      why: 'Nine guesstimates with structures, assumptions and a sanity check.',
      free: true,
    },
    {
      title: 'Business Analyst CV template',
      url: '/cv-templates/business-analyst',
      kind: 'Our guide',
      why: 'One-page Word template with BA bullet patterns.',
      free: true,
    },
    {
      title: 'Business analyst interview questions (short list)',
      url: '/interview-questions/business-analyst',
      kind: 'Our guide',
      why: 'The quick version of this page for a last look.',
      free: true,
    },
    {
      title: 'Free mock interview',
      url: '/free-mock-interview',
      kind: 'Our guide',
      why: 'Answer these questions out loud and get feedback.',
      free: true,
    },
  ],
  related: [
    { label: 'Data Analyst interview prep', href: '/data-analyst' },
    { label: 'Product Manager interview prep', href: '/product-manager' },
    { label: 'Management Consultant interview prep', href: '/management-consultant' },
    { label: 'Business Analyst CV template', href: '/cv-templates/business-analyst' },
    { label: 'Guesstimate practice', href: '/guesstimate-practice' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a business analyst interview?',
      a: 'It depends on which BA job it is. IT business analyst interviews ask about requirement types, BRD vs SRS, user stories, SDLC, Agile and a domain such as banking. Analytics business analyst interviews ask SQL (window functions, HAVING vs WHERE, DENSE_RANK), Excel, a metric case such as a GMV drop, guesstimates and puzzles. Both ask stakeholder and STAR questions.',
    },
    {
      q: 'What is the salary of a business analyst in India?',
      a: 'On Levels.fyi the median is ₹17.7 lakh a year in total pay (300+ salaries, updated Dec 17, 2026), with the middle half between ₹11.2 and ₹27.5 lakh. First-level pay in our table runs from ₹6.7 LPA (Infosys) to ₹22.5 LPA (Citi). Levels.fyi leans towards product companies and banks, so services-firm campus offers are usually lower.',
    },
    {
      q: 'What is the difference between a BRD and an SRS?',
      a: 'A BRD is written for the business: why the project exists and what the business needs. An SRS is written for the build team: exactly how the system must behave, with functional and non-functional requirements. The BRD is signed off by business owners, the SRS by IT and testing.',
    },
    {
      q: 'Is SQL required for a business analyst?',
      a: 'For analytics business analyst roles, yes: Amazon screens on SQL live, and Flipkart reports list SQL first. For IT business analyst roles it is useful but tested lightly, usually basic queries or, for data-heavy projects, stored procedures and query tuning.',
    },
    {
      q: 'How do I become a business analyst as a fresher?',
      a: 'Learn one side well: requirements, user stories and process maps for IT BA roles, or SQL, Excel and a BI tool for analytics roles. Make one sample in that style, practise guesstimates and a few cases, and apply through campus drives (ZS, Deloitte, Accenture, Flipkart) and referrals.',
    },
    {
      q: 'How many rounds are there in a business analyst interview?',
      a: 'Usually three to five. Flipkart reports describe an online test, a round with a senior analyst and one with a manager. ZS runs an aptitude test, a written case, a case discussion, then guesstimates and a principal round. Amazon starts with a live SQL screen, then three or four Leadership Principle rounds.',
    },
  ],
}

export default businessAnalyst
