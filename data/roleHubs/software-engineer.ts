import type { RoleHub } from './types'

// Software Engineer role hub. Brief: docs/briefs/2026-12-10-software-engineer-hub.md
// Sources opened on 2026-12-10:
// - Apollo.io people search (free search only, no credits): strict title "Software Engineer", person in India,
//   started in the last 670 days: 331,793; by employer headcount 1–200: 71,595; 201–1,000: 50,565;
//   1,001–5,000: 54,474; over 5,000: 153,677 (bands sum to 330,311; 1,482 unknown size).
// - Levels.fyi: Software Engineer, India (updated Dec 9 2026) and United States (updated Dec 9 2026); 20 company
//   pages for India (page dates Oct 3 – Dec 9 2026; URL on each row). Wipro left out: its entry level sits above its
//   own median on the page. Adobe and Zomato pages returned empty.
// - Fresher packages: Business Standard (TCS, 13 Aug 2024, quoting TCS's head of talent acquisition; Infosys,
//   26 Dec 2025, quoting the CHRO), BusinessWorld (Cognizant, Aug 2024).
// - BLS Occupational Outlook Handbook, software developers (page modified Nov 30 2026).
// - Process: aboutamazon.com interview guide, metacareers.com SWE prep blog, tcs.com All India NQT page,
//   Infosys HackWithInfy 2026 terms; candidate reports on GeeksforGeeks, Glassdoor India and LeetCode Discuss.
// - Story: historyofinformation.com (NATO 1968), Britannica (Margaret Hamilton), tata.com (TCS timeline),
//   Computerworld (Infosys at 25), Visual Studio Magazine (Copilot GA), Stack Overflow Developer Survey 2025,
//   Tom's Hardware (Stanford Digital Economy Lab study), Business Today (NASSCOM FY26 hiring).
// Every question below is a candidate report; `source.url` is the page it was reported on. Several are the
// reporter's own paraphrase or ours of a longer description; the question text never adds details they did not give.

const softwareEngineer: RoleHub = {
  slug: 'software-engineer',
  roleName: 'Software Engineer',
  shortName: 'Software Engineer',
  metaTitle: 'Software Engineer Interview Questions 2026: 40 Real, With Answers',
  metaDescription:
    'SDE interview prep: 40 questions candidates reported at Amazon, Google, Microsoft, Flipkart, Goldman Sachs and TCS, with answers, the rounds and India pay by company.',
  keywords: [
    'software engineer interview questions',
    'software engineer interview questions for freshers',
    'sde 1 interview questions',
    'software engineer interview process',
    'software engineer salary in india',
    'amazon sde interview questions',
    'tcs nqt interview questions',
    'how to prepare for software engineer interview',
    'machine coding round questions',
  ],
  heroTitle: 'Software Engineer interview prep',
  heroDescription:
    'The person who turns a problem into working, tested code. 40 questions candidates reported at Amazon, Google, Microsoft, Flipkart, Walmart, Atlassian, Uber, JPMorgan, Goldman Sachs, PhonePe, Infosys and TCS, each with a model answer and what the interviewer listens for, the rounds by company type, and pay at 20 named employers in India.',
  directAnswer:
    'A software engineer designs, writes, tests and runs the code behind a product. Almost every loop tests four things: coding on data structures and algorithms, design (a class model in a machine coding round, or a whole system for experienced hires), computer science basics such as OS, DBMS and OOP, and how you work with people, judged in behavioural and project rounds.',
  lastUpdated: '2026-12-10',
  story: {
    summary:
      'The term “software engineering” went mainstream at a NATO conference in October 1968, the same year TCS was founded in Mumbai. Indian services firms grew the job into one of the country’s largest careers, and product companies made it one of the best paid. Since GitHub Copilot launched in 2022, AI writes first drafts of code, so interviews lean harder on reasoning, design and testing.',
    born: { when: '1968', what: 'NATO coins “software engineering”; TCS is founded' },
    rise: {
      when: '2022',
      what: 'AI coding tools arrive; the job shifts to judging code, not only typing it',
    },
    milestones: [
      {
        when: 'Oct 1968',
        title: 'The name goes mainstream',
        detail:
          'A NATO conference at Garmisch, Germany (7–11 October 1968) used the term “software engineering” because programming had not kept up with advances in hardware.',
        sourceLabel: 'History of Information',
        sourceUrl: 'https://historyofinformation.com/detail.php?entryid=1097',
      },
      {
        when: '1969',
        title: 'Margaret Hamilton’s Apollo code',
        detail:
          'Britannica credits Margaret Hamilton with coining “software engineer” for her team’s work. She led the guidance software for the Apollo command and lunar modules; its error recovery mattered during the Apollo 11 landing.',
        sourceLabel: 'Britannica',
        sourceUrl:
          'https://www.britannica.com/biography/Margaret-Hamilton-American-computer-scientist',
      },
      {
        when: '1968–2004',
        title: 'India’s services firms build the career',
        detail:
          'TCS was founded in 1968 and ran its first offshore project in 1973. TCS began Y2K work in 1997 and listed on the stock market in 2004.',
        sourceLabel: 'Tata: TCS timeline',
        sourceUrl:
          'https://www.tata.com/newsroom/heritage/tata-consultancy-services-tcs-timeline-1968',
      },
      {
        when: 'Jun 2022',
        title: 'GitHub Copilot goes on sale',
        detail:
          'GitHub Copilot became generally available on 21 June 2022 at $10 a month, free for students. AI code completion became a normal part of the editor.',
        sourceLabel: 'Visual Studio Magazine',
        sourceUrl: 'https://visualstudiomagazine.com/Articles/2022/06/21/github-copilot-ga.aspx',
      },
      {
        when: '2025',
        title: '84% of developers use or plan to use AI',
        detail:
          'In the Stack Overflow Developer Survey 2025, 84% said they use or plan to use AI tools (76% a year earlier). 46% said they distrust the accuracy of AI output; 33% trust it.',
        sourceLabel: 'Stack Overflow Developer Survey 2025',
        sourceUrl: 'https://survey.stackoverflow.co/2025/ai',
      },
      {
        when: 'Aug 2025',
        title: 'Fewer junior openings in AI-exposed jobs',
        detail:
          'A Stanford Digital Economy Lab study found employment of 22–25-year-olds fell about 13% (relative to older workers) in the most AI-exposed jobs, software development among them, since late 2022.',
        sourceLabel: 'Tom’s Hardware',
        sourceUrl:
          'https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-is-eating-entry-level-coding-and-customer-service-roles-according-to-a-new-stanford-study-junior-job-listings-drop-13-percent-in-three-years-in-fields-vulnerable-to-ai',
      },
      {
        when: 'Feb 2026',
        title: 'India’s tech industry still adds people',
        detail:
          'NASSCOM expected the industry to add about 135,000 people in FY26, up from about 133,000 the year before.',
        sourceLabel: 'Business Today',
        sourceUrl:
          'https://www.businesstoday.in/amp/latest/corporate/story/it-industry-likely-to-hire-135000-employees-in-fy26-projects-nasscom-517760-2026-02-24',
      },
      {
        when: 'Feb 2025 → now',
        title: '331,793 Software Engineer starts in India',
        detail:
          '331,793 people in India started a strict “Software Engineer” title in the last 670 days. 153,677 joined companies of more than 5,000 people; 71,595 joined companies of 200 or fewer.',
        sourceLabel: 'Our count (Apollo people search)',
        sourceUrl: '#hiring',
      },
    ],
    why: [
      'Every company now runs on software, so the job exists in banks, retailers, startups and services firms, not only in tech companies.',
      'Mass recruiters (TCS, Infosys, Cognizant, Accenture) hire engineers from Indian campuses every year, which makes it the largest entry route into tech.',
      'Pay rises steeply with the employer: entry-level pay on Levels.fyi runs from about ₹4 LPA at TCS to about ₹44 LPA at Atlassian, so interview skill is worth a lot.',
    ],
  },
  aiAngle:
    'AI now writes first drafts of code: in the Stack Overflow 2025 survey, 84% of developers use or plan to use AI tools, and half of professional developers use them daily. The same survey shows 46% distrust AI accuracy, which is exactly the skill employers now test: reading code you did not write, spotting the bug, writing the test. Stripe’s new-grad post in Bengaluru (Oct 2026) asks for “using AI tools and checking their output”. Use AI to explain and review, but practise solving problems without it: interview rounds still ask you to code live.',
  mustKnow:
    'Talk before you type. In every coding round: restate the problem, ask about input size and edge cases, give a brute-force idea with its complexity, then improve it, then code, then test with a small example out loud. Google’s official example interview shows exactly this. A correct answer you never explained scores lower than a clear one with a small bug you caught yourself.',
  whatTheRoleIs: [
    'A software engineer (also SDE, SWE, developer, programmer, member of technical staff) builds and runs software. A typical week: pick up a task, design the change, write code and tests, get it reviewed, ship it, and fix what breaks in production. Juniors own tasks; seniors own systems and design reviews.',
    'Job posts we opened name the same core: data structures and algorithms, one or two languages (Java, Python, Go, C++, JavaScript or TypeScript), code review, debugging and safe deploys. Stripe’s 2026 new-grad post in Bengaluru adds “using AI tools and checking their output”.',
    'Titles and levels differ by company: SDE 1 at Amazon and Flipkart, L3 at Google, 59–60 at Microsoft, Systems Engineer at Infosys, Ninja, Digital or Prime at TCS. The level you join at decides your pay more than the title does.',
  ],
  expectationLabels: {
    nav: 'Product vs services',
    title: 'What hiring managers expect: product company vs services firm',
    sub: 'Same code, different bar. Know which one you are interviewing for.',
    a: 'Product company (Amazon, Google, Flipkart, PhonePe)',
    b: 'Services firm (TCS, Infosys, Accenture, Cognizant)',
    aNote: 'Own a feature end to end',
    differenceTitle: 'How a software engineer differs from nearby roles',
  },
  expectations: {
    b2b: {
      headline: 'Product company: build and run one product’s code',
      points: [
        'Write production code for one product or platform, with code review and tests on every change.',
        'Loops are hard on DSA: Amazon SDE-1 candidates reported a 2-problem online test, then two 60-minute coding rounds and a Bar Raiser.',
        'Indian product startups (Flipkart, PhonePe) add a 2-hour machine coding round: working, extensible code in one sitting.',
        'You are on call for what you ship and measured on reliability, not only features.',
        'Entry-level pay on Levels.fyi is about ₹17–44 LPA at the 17 product, Big Tech and bank employers in our table.',
      ],
      metrics: [
        'Features shipped and their impact',
        'Bugs and incidents caused vs fixed',
        'Latency and uptime of your service',
        'Code review turnaround',
      ],
    },
    b2c: {
      headline: 'Services firm: deliver a client’s project to spec',
      points: [
        'Work on client projects: maintenance, migrations, testing and new modules for banks, retailers and insurers.',
        'Hiring is by campus batch: TCS’s NQT (190 minutes, foundation plus advanced coding) decides between Ninja, Digital and Prime offers.',
        'Interviews lean on CS basics (OOP, DBMS, OS), one coding question, your final-year project, and HR questions on relocation and shifts.',
        'Training comes first; you may be placed on a technology you did not choose.',
        'Fresher packages are ₹3.6 LPA (TCS Ninja) to ₹21 LPA (Infosys Specialist Programmer L3), by track.',
      ],
      metrics: [
        'Delivery on time to the client',
        'Defects found in testing',
        'Certifications and utilisation',
        'Client feedback',
      ],
    },
    difference: [
      'Versus data scientist: a data scientist builds models and experiments; a software engineer builds the product and the systems that serve those models.',
      'Versus DevOps or SRE engineer: they own deployment, infrastructure and reliability; a software engineer owns features and the code, and shares on-call.',
      'Versus QA or test engineer: they own test plans and automation suites; software engineers are expected to write their own unit and integration tests.',
      'Versus AI engineer: an AI engineer builds features on top of language models (prompts, retrieval, evals); it is a software engineer with an extra toolkit.',
      'Versus forward deployed engineer: an FDE writes code on a customer’s site to make the product work for them; a software engineer usually builds for all customers at once.',
    ],
  },
  skills: [
    {
      area: 'Data structures and algorithms',
      items: [
        'Arrays, strings, hash maps, two pointers and sliding window',
        'Stacks, queues, heaps and monotonic stacks',
        'Trees, graphs, BFS, DFS, Dijkstra, union-find',
        'Recursion, memoisation and dynamic programming; Big-O for every answer',
      ],
    },
    {
      area: 'Design',
      items: [
        'Low-level design: classes, interfaces, SOLID, a few design patterns',
        'Machine coding: working, tested, extensible code in about 2 hours',
        'System design: APIs, data model, caching, queues, scaling, failure',
        'Databases: schema, indexes, transactions, SQL vs NoSQL',
      ],
    },
    {
      area: 'CS fundamentals',
      items: [
        'OOP: inheritance, polymorphism, encapsulation, abstraction',
        'OS: processes vs threads, deadlock, paging, thrashing',
        'DBMS: ACID, normalisation, joins, isolation levels',
        'Networks: TCP vs UDP, HTTP, DNS, what happens when you type a URL',
      ],
    },
    {
      area: 'Working skills and AI',
      items: [
        'Git, code review, unit tests, debugging with logs',
        'Explaining a past project: your part, a trade-off, a number',
        'Using AI coding tools, then checking the output with tests',
        'STAR stories for conflict, feedback, failure and learning',
      ],
    },
  ],
  getHired: {
    intro:
      'Recruiters skim a software engineer CV for three things: what you built, how big or hard it was, and the stack. Freshers get most interviews through campus drives, hiring challenges (Flipkart GRiD, HackWithInfy, TCS NQT) and referrals; a project with real users or a real bug you fixed beats a list of courses. The strong bullets below are illustrative, with made-up numbers: copy the shape, not the figures.',
    bullets: [
      {
        weak: 'Worked on backend APIs using Java and Spring Boot.',
        strong:
          'Built 6 REST APIs in Java (Spring Boot) for order tracking used by 40K daily users; added caching that cut p95 latency from 820 ms to 190 ms.',
      },
      {
        weak: 'Fixed bugs in the application.',
        strong:
          'Traced a memory leak in a Node.js service with heap snapshots (an unremoved socket listener); restarts fell from 3 a day to none in 30 days.',
      },
      {
        weak: 'Made a college project on e-commerce.',
        strong:
          'Built a ticket-booking app (React, Node, PostgreSQL) with seat holds that expire after 10 minutes; 300 students used it for the college fest, with 0 double bookings.',
      },
      {
        weak: 'Good at data structures and algorithms.',
        strong:
          'Solved 400+ LeetCode problems (180 medium, 40 hard); top 8% in a Codeforces Div 2 round; placed in the HackWithInfy round 2 shortlist.',
      },
    ],
    resumeTips: [
      'Start each bullet with what you built or fixed, then the scale and the result, then the stack.',
      'Put numbers on it: users, requests per second, latency, rows, test coverage, money saved.',
      'Name languages and tools exactly as the job post does (Java, Spring Boot, React, PostgreSQL, AWS).',
      'Link GitHub and one live project. Interviewers open them, so remove half-finished repos from the pinned list.',
      'Freshers: projects, internships and coding-contest ranks first; CGPA and marks in the one-page table CV that Indian campus drives expect.',
      'Expect the project round to go deep on every line: never list a technology you cannot explain.',
    ],
    channels: [
      {
        name: 'Campus drives and national hiring tests',
        how: 'TCS All India NQT, Infosys HackWithInfy and campus drives at Cognizant, Accenture and Wipro hire freshers in large batches through a test, then one or two interviews.',
        url: 'https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring',
      },
      {
        name: 'Hiring challenges at product companies',
        how: 'Flipkart GRiD, Amazon and Microsoft off-campus drives start with an online assessment. Candidates on GeeksforGeeks report that a strong OA is how they got the interview without a referral.',
      },
      {
        name: 'Referrals',
        how: 'A referral from an engineer at the company skips the CV pile at most product companies. Ask with a specific role link and a two-line summary of what you built.',
      },
      {
        name: 'Company career pages and LinkedIn',
        how: 'Big Tech posts SDE roles on its own careers site first. Filter by “new grad”, “early career” or “SDE 1”, and check the experience line before you apply.',
      },
    ],
    outreach: {
      title: 'A referral ask that engineers answer',
      body: 'Hi [Name], I am applying for [role, link] at [Company].\n\nI built [project] ([stack]), which [result or users]. Code: [GitHub link].\n\nWould you be open to referring me? I have attached my CV. Happy to answer any question first.',
      note: 'Send it to an engineer on that team, not a recruiter. One follow-up after 5–6 days, then stop.',
    },
    proofOfWork: {
      title: 'Ship one small project that looks like their work',
      why: 'The project round asks “what would you change if you rebuilt it?”. A project with real users, tests and one hard problem you solved gives you a strong answer and a link for the CV.',
      steps: [
        'Pick a problem close to the company’s product: payments, bookings, delivery tracking or search.',
        'Build the smallest version that works end to end, with a database, an API and tests; put it on GitHub with a short README.',
        'Add one hard part on purpose: concurrency (two people book the same seat), caching, or a slow query you made fast.',
        'Write down one trade-off you made and what you would change. Practise saying it in 60 seconds.',
      ],
    },
  },
  process: [
    {
      companyType: 'Big Tech in India (Amazon, Google, Microsoft)',
      rounds: [
        'Online assessment: 2 coding problems (Amazon SDE-1 reported a medium and a hard)',
        'Technical rounds of about 60 minutes: DSA, plus Leadership Principle questions at Amazon',
        'Amazon: a Bar Raiser on past work and 4–5 Leadership Principle questions; Google: a Googleyness round',
        'Google: team matching and a hiring committee before the offer',
      ],
    },
    {
      companyType: 'Indian product companies (Flipkart, PhonePe)',
      rounds: [
        'Freshers (Flipkart GRiD 7.0, 2025): a 90-minute coding test with 3 DSA problems',
        'Technical interview: resume, CS basics and 2 DSA problems',
        'Machine coding (about 2 hours) for experienced hires: working, extensible code',
        'Design (HLD) for experienced hires, then a techno-managerial or hiring manager round',
      ],
    },
    {
      companyType: 'Mass recruiters (TCS, Infosys)',
      rounds: [
        'TCS NQT: Foundation (75 min: numerical, verbal, reasoning) and Advanced (115 min, incl. coding; needed for Digital and Prime)',
        'Infosys Specialist Programmer / DSE: a 3-hour online coding test with 3 problems',
        'Technical interview: explain your test code, DSA, DBMS, OOP, OS, SQL',
        'Managerial and HR: relocation, shifts, why this company',
      ],
    },
    {
      companyType: 'What candidates reported',
      rounds: [
        'Amazon SDE-I, off-campus (Aug 2025): online test, two 60-minute technical rounds with DSA and Leadership Principles, then a Bar Raiser (GeeksforGeeks)',
        'Microsoft Software Engineer L60, off-campus (Dec 2025): online test with a monotonic-stack problem, then DSA, concurrency and a thread-pool design (GeeksforGeeks)',
        'Flipkart SDE-1 via GRiD 7.0 (Oct 2025): coding test, a technical round on resume and DSA, then a techno-managerial round with a ticket-booking design (GeeksforGeeks)',
        'Goldman Sachs Summer Analyst 2026 (Aug 2025): technical + intro, core DSA with dynamic programming, then managerial + HR with SQL (GeeksforGeeks)',
        'Google L3, India (Sep 2026): technical screen, a Googleyness round, two onsite coding rounds, team matching, hiring committee',
        'Infosys SP / DSE (May 2026): 3-hour online coding test, then a 45–60 minute technical + HR interview (GeeksforGeeks)',
        'Meta (official): a 45-minute screen with two coding problems, then coding, design and behavioural rounds of 45 minutes each (Meta Careers)',
      ],
    },
  ],
  pay: {
    title: 'Pay: India by company, fresher packages and the US',
    headline: 'India median ₹30.7 LPA · US median $200K (Levels.fyi)',
    intro:
      'On Levels.fyi, the median software engineer in India earns ₹30.7 lakh a year in total pay (20,000+ salaries; updated Dec 9, 2026), and in the US $200,000. Levels.fyi leans towards product companies. The employer matters more than anything else: entry-level pay runs from ₹3.9 LPA at TCS to ₹43.6 LPA at Atlassian across the 20 employers below.',
    tables: [
      {
        region: 'India: all software engineers (Levels.fyi)',
        tab: 'India · median',
        currency: 'INR (₹, lakh per annum, total compensation)',
        rows: [
          { band: '25th percentile', experience: 'Lower quarter of reports', value: '₹17.7 LPA' },
          { band: 'Median', experience: 'Middle report', value: '₹30.7 LPA' },
          { band: '75th percentile', experience: 'Upper quarter of reports', value: '₹49.5 LPA' },
          { band: '90th percentile', experience: 'Top tenth of reports', value: '₹70 LPA' },
        ],
        note: 'All levels together, 20,000+ salaries reported. Levels.fyi data leans towards product companies and Big Tech, so most services-firm offers sit below the 25th percentile.',
        sourceLabel: 'Levels.fyi, Software Engineer, India',
        sourceUrl: 'https://www.levels.fyi/t/software-engineer/locations/india',
        asOf: 'Updated Dec 9, 2026',
      },
      {
        region: 'India: entry level by company (Levels.fyi)',
        tab: 'India · by company',
        currency: 'INR (₹, lakh per annum, total compensation at the first level)',
        rows: [
          {
            band: 'Atlassian, P30',
            experience: 'Entry level',
            value: '₹43.6 LPA',
            url: 'https://www.levels.fyi/companies/atlassian/salaries/software-engineer/locations/india',
          },
          {
            band: 'Google, L3',
            experience: 'Entry level',
            value: '₹39.9 LPA',
            url: 'https://www.levels.fyi/companies/google/salaries/software-engineer/locations/india',
          },
          {
            band: 'Uber, SWE I (L3)',
            experience: 'Entry level',
            value: '₹34.3 LPA',
            url: 'https://www.levels.fyi/companies/uber/salaries/software-engineer/locations/india',
          },
          {
            band: 'Intuit, SWE 1',
            experience: 'Entry level',
            value: '₹31 LPA',
            url: 'https://www.levels.fyi/companies/intuit/salaries/software-engineer/locations/india',
          },
          {
            band: 'Goldman Sachs, Analyst',
            experience: 'Entry level',
            value: '₹30.1 LPA',
            url: 'https://www.levels.fyi/companies/goldman-sachs/salaries/software-engineer/locations/india',
          },
          {
            band: 'PhonePe, SWE 1',
            experience: 'Entry level',
            value: '₹28.8 LPA',
            url: 'https://www.levels.fyi/en-gb/companies/phonepe/salaries/software-engineer/locations/india',
          },
          {
            band: 'Amazon, SDE I (L4)',
            experience: 'Entry level',
            value: '₹28 LPA',
            url: 'https://www.levels.fyi/companies/amazon/salaries/software-engineer/locations/india?country=113',
          },
          {
            band: 'Microsoft, level 59',
            experience: 'Entry level',
            value: '₹26.7 LPA',
            url: 'https://www.levels.fyi/companies/microsoft/salaries/software-engineer/locations/india',
          },
          {
            band: 'Salesforce, Associate MTS',
            experience: 'Entry level',
            value: '₹26.1 LPA',
            url: 'https://www.levels.fyi/companies/salesforce/salaries/software-engineer/locations/india',
          },
          {
            band: 'Meesho, SWE I',
            experience: 'Entry level',
            value: '₹25.6 LPA',
            url: 'https://www.levels.fyi/companies/meesho/salaries/software-engineer/locations/india',
          },
          {
            band: 'Oracle, IC-1',
            experience: 'Entry level',
            value: '₹25 LPA',
            url: 'https://www.levels.fyi/companies/oracle/salaries/software-engineer/locations/india',
          },
          {
            band: 'Flipkart, SDE 1',
            experience: 'Entry level',
            value: '₹22.2 LPA',
            url: 'https://www.levels.fyi/en-gb/companies/flipkart/salaries/software-engineer/locations/india',
          },
          {
            band: 'Razorpay, Software Engineer',
            experience: 'Entry level',
            value: '₹21 LPA',
            url: 'https://www.levels.fyi/companies/razorpay/salaries/software-engineer/locations/india',
          },
          {
            band: 'Walmart Global Tech, P2',
            experience: 'Entry level',
            value: '₹20.5 LPA',
            url: 'https://www.levels.fyi/companies/walmart/salaries/software-engineer/locations/india',
          },
          {
            band: 'Swiggy, SWE I (L6)',
            experience: 'Entry level',
            value: '₹20.4 LPA',
            url: 'https://www.levels.fyi/companies/swiggy/salaries/software-engineer/locations/india',
          },
          {
            band: 'JPMorgan Chase, 502 Analyst',
            experience: 'Entry level',
            value: '₹18.7 LPA',
            url: 'https://www.levels.fyi/companies/jpmorgan-chase/salaries/software-engineer/locations/india',
          },
          {
            band: 'Cisco, Grade 4',
            experience: 'Entry level',
            value: '₹17.3 LPA',
            url: 'https://www.levels.fyi/companies/cisco/salaries/software-engineer/locations/india',
          },
          {
            band: 'Infosys, Systems Engineer (JL3B)',
            experience: 'Entry level',
            value: '₹5.3 LPA',
            url: 'https://www.levels.fyi/companies/infosys/salaries/software-engineer/locations/india',
          },
          {
            band: 'Accenture, Associate Software Engineer',
            experience: 'Entry level',
            value: '₹5.2 LPA',
            url: 'https://www.levels.fyi/companies/accenture/salaries/software-engineer/locations/india',
          },
          {
            band: 'TCS, C1Y',
            experience: 'Entry level',
            value: '₹3.9 LPA',
            url: 'https://www.levels.fyi/companies/tata-consultancy-services/salaries/software-engineer/locations/india',
          },
        ],
        note: 'Each row is the first software engineer level on that company’s Levels.fyi page for India; tap a row to open it. Page dates run from Oct 3 to Dec 9, 2026. Most pages do not show how many salaries sit behind each level (Flipkart shows 772, PhonePe 335), so treat single rows as a guide, not a quote. Wipro is left out because its page shows entry pay above its own median.',
        sourceLabel: 'Levels.fyi company pages, India',
        sourceUrl: 'https://www.levels.fyi/t/software-engineer/locations/india',
        asOf: 'Read Dec 10, 2026',
      },
      {
        region: 'India: fresher packages the companies stated',
        tab: 'India · freshers',
        currency: 'INR (₹, lakh per annum, as the company stated)',
        rows: [
          {
            band: 'Infosys, Specialist Programmer L3',
            experience: 'Fresher',
            value: '₹21 LPA',
            url: 'https://www.business-standard.com/companies/news/infosys-entry-level-salary-21-lakh-freshers-ai-roles-fy26-125122600155_1.html',
          },
          {
            band: 'Infosys, Specialist Programmer L2',
            experience: 'Fresher',
            value: '₹16 LPA',
            url: 'https://www.business-standard.com/companies/news/infosys-entry-level-salary-21-lakh-freshers-ai-roles-fy26-125122600155_1.html',
          },
          {
            band: 'Infosys, Specialist Programmer L1',
            experience: 'Fresher',
            value: '₹11 LPA',
            url: 'https://www.business-standard.com/companies/news/infosys-entry-level-salary-21-lakh-freshers-ai-roles-fy26-125122600155_1.html',
          },
          {
            band: 'TCS, Prime',
            experience: 'Fresher',
            value: '₹9–11 LPA',
            url: 'https://www.business-standard.com/industry/news/it-firm-tcs-to-introduce-prime-category-as-it-hits-campus-trail-124081301813_1.html',
          },
          {
            band: 'TCS, Digital',
            experience: 'Fresher',
            value: '₹7 LPA',
            url: 'https://www.business-standard.com/industry/news/it-firm-tcs-to-introduce-prime-category-as-it-hits-campus-trail-124081301813_1.html',
          },
          {
            band: 'Infosys, Digital Specialist Engineer',
            experience: 'Fresher',
            value: '₹7 LPA',
            url: 'https://www.business-standard.com/companies/news/infosys-entry-level-salary-21-lakh-freshers-ai-roles-fy26-125122600155_1.html',
          },
          {
            band: 'Cognizant, engineering freshers',
            experience: 'Fresher',
            value: '₹4–12 LPA',
            url: 'https://businessworld.in/article/cognizant-clarifies-rs-252-lakh-pay-for-non-engineers-assures-rs-4-12-lakh-for-engineering-freshers-529969',
          },
          {
            band: 'TCS, Ninja',
            experience: 'Fresher',
            value: '₹3.6 LPA',
            url: 'https://www.business-standard.com/industry/news/it-firm-tcs-to-introduce-prime-category-as-it-hits-campus-trail-124081301813_1.html',
          },
        ],
        note: 'Stated by the companies to the press: TCS’s head of talent acquisition (Business Standard, 13 Aug 2024), Infosys’s CHRO (Business Standard, 26 Dec 2025) and Cognizant (BusinessWorld, Aug 2024). These are annual packages (CTC), not in-hand pay. The track you clear in the test (Ninja, Digital, Prime; DSE or SP) sets the package, so the advanced coding section is worth the most preparation.',
        sourceLabel: 'Business Standard and BusinessWorld',
        sourceUrl:
          'https://www.business-standard.com/companies/news/infosys-entry-level-salary-21-lakh-freshers-ai-roles-fy26-125122600155_1.html',
        asOf: 'Reported Aug 2024 – Dec 2025',
      },
      {
        region: 'United States (Levels.fyi)',
        tab: 'US',
        currency: 'USD per year (total compensation)',
        rows: [
          { band: '25th percentile', experience: 'Lower quarter of reports', value: '$140K' },
          { band: 'Median', experience: 'Middle report', value: '$200K' },
          { band: '75th percentile', experience: 'Upper quarter of reports', value: '$290K' },
          { band: '90th percentile', experience: 'Top tenth of reports', value: '$400K' },
        ],
        note: 'All levels, 45,000+ salaries reported. For comparison, the US Bureau of Labor Statistics puts the median wage of all software developers at $135,980 (May 2025), and projects jobs to grow 10% from 2025 to 2035.',
        sourceLabel: 'Levels.fyi, Software Engineer, US',
        sourceUrl: 'https://www.levels.fyi/t/software-engineer/locations/united-states',
        asOf: 'Updated Dec 9, 2026',
      },
    ],
    crossCheck:
      'Cross-check: AmbitionBox, whose reports lean towards services firms, shows ₹2.8–16 lakh a year across 5.8 lakh software engineer salaries, with 1–5 years of experience mostly between ₹2 lakh and ₹26 lakh (page last updated 24 Feb 2025). The two sources describe different employers: use the company table for the offer you are actually negotiating.',
  },
  hiring: {
    title: 'Where people started Software Engineer jobs in India, 2025–26',
    segments: true,
    intro:
      '331,793 people in India started a strict “Software Engineer” title in the last 670 days. 153,677 of them (46%) joined companies of more than 5,000 people, the Big Tech and services giants; 71,595 joined companies of 200 or fewer.',
    companies: [
      { name: '200 people or fewer', count: 71595, segment: 'Startups and small firms' },
      { name: '201–1,000 people', count: 50565, segment: 'Scale-ups' },
      { name: '1,001–5,000 people', count: 54474, segment: 'Large companies' },
      { name: 'Over 5,000 people', count: 153677, segment: 'Big Tech, services giants, banks' },
    ],
    method:
      'Counted in Apollo.io (free people search): people located in India whose current title strictly matches “Software Engineer”, who started it in the last 670 days, split by employer headcount. 330,311 of 331,793 had a known company size. “Senior Software Engineer”, “SDE 1”, “Systems Engineer” and other titles are not included, and the count includes people changing jobs, not only freshers.',
    sourceLabel: 'Apollo.io people data',
    asOf: 'Dec 10, 2026',
  },
  questionGroups: [
    {
      id: 'coding',
      title: 'Coding: data structures and algorithms',
      blurb:
        'Every loop we found starts here. Say the brute force and its complexity first, then improve it, then code and test with a small example out loud. Interviewers score the reasoning as much as the final code.',
      questions: [
        {
          q: 'Count the complete subarrays in an array: brute force, then optimise, then give the time and space complexity. (Asked at Amazon, per GeeksforGeeks)',
          answer:
            'A subarray is complete when it has as many distinct values as the whole array (say k). Confirm that definition first.\n\nBrute force: for every start index, grow the end and track distinct values in a set; count the subarrays where the set size reaches k. That is O(n²) time.\n\nOptimise with a sliding window: keep a count map for the window. For each left index, move right until the window has k distinct values. Every subarray from left to that right, or any later end, is complete, so add n − right. Then remove nums[left] from the map and move left on. Each pointer moves at most n times: O(n) time, O(k) space.\n\nTest on [1,3,1,2,2]: k = 3, answer 4.\n\nPractise it: LeetCode 2799 (Count Complete Subarrays in an Array).',
          lookFor:
            'A correct definition, a working brute force, the jump to a sliding window, and complexity stated without being asked.',
          criteria: [
            'Restates what “complete” means',
            'Gives the O(n²) brute force first',
            'Uses a sliding window with a count map',
            'States O(n) time and tests a small case',
          ],
          reportedAt: 'Aug 2025',
          round: 'Technical interview 1',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-i-off-campus-2025/',
          },
        },
        {
          q: 'Rotten Oranges. (Asked at Amazon, per GeeksforGeeks)',
          answer:
            'Grid of empty cells, fresh oranges and rotten ones; each minute a rotten orange rots its four neighbours. Return the minutes until no fresh orange is left, or −1 if some can never rot.\n\nUse multi-source BFS: put every rotten orange in the queue at time 0 and count the fresh ones. Process the queue level by level; each level is one minute. When a fresh neighbour rots, decrement the fresh count and push it.\n\nAt the end, return the number of levels that rotted something if fresh is 0, else −1. O(rows × cols) time and space.\n\nPractise it: LeetCode 994 (Rotting Oranges).',
          lookFor:
            'Seeing that all rotten oranges start at once (multi-source BFS), counting minutes by level, and handling the impossible case.',
          criteria: [
            'Starts BFS from all rotten cells together',
            'Counts minutes level by level',
            'Returns −1 when fresh oranges remain',
            'States O(rows × cols)',
          ],
          reportedAt: 'Aug 2025',
          round: 'Technical interview 2',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-i-off-campus-2025/',
          },
        },
        {
          q: 'Repeatedly remove two elements and insert their sum; minimise the total. (Asked at Amazon, per GeeksforGeeks, paraphrased)',
          answer:
            'Clarify first: the final single value is always the array’s sum, so what is being minimised is the cost of the merges, where each merge costs the sum it creates. This is the “connect ropes” problem.\n\nGreedy: always merge the two smallest. Put everything in a min-heap; pop two, add their sum to the cost, push the sum back, until one element remains.\n\nWhy greedy works: small values get added into the cost many times, so they should be merged first (the same argument as Huffman coding). O(n log n) time, O(n) space.\n\nExample [4,3,2,6]: 2+3=5, 4+5=9, 6+9=15; cost 29.',
          lookFor:
            'Clarifying the ambiguous goal, recognising the Huffman-style greedy, and a min-heap implementation.',
          criteria: [
            'Asks what exactly is minimised',
            'Merges the two smallest each time',
            'Uses a min-heap: O(n log n)',
            'Explains why greedy is correct',
          ],
          reportedAt: 'Aug 2025',
          round: 'Technical interview 2',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-i-off-campus-2025/',
          },
        },
        {
          q: '“problem related to Anargrams i,e to find anargrams in sentence” (Asked at Amazon, per Glassdoor India)',
          answer:
            'Clarify: group the words of a sentence that are anagrams of each other? Case-sensitive? Ignore punctuation?\n\nSplit the sentence into words and normalise (lower case, strip punctuation). For each word build a key: the letters sorted (“listen” → “eilnst”), or a 26-length count of letters, which avoids sorting. Put words in a hash map from key to list.\n\nReturn the groups with more than one word. With sorted keys it is O(total letters × log word length); with count keys, O(total letters).\n\nPractise it: LeetCode 49 (Group Anagrams).',
          lookFor:
            'A canonical key for anagrams, a hash map to group, and edge cases (case, punctuation, repeated words).',
          criteria: [
            'Clarifies case and punctuation',
            'Builds a sorted or letter-count key',
            'Groups words in a hash map',
            'Gives the complexity',
          ],
          reportedAt: 'Oct 2025',
          round: 'Online assessment',
          source: {
            label: 'Glassdoor India',
            url: 'https://www.glassdoor.co.in/Interview/Amazon-Software-Development-Engineer-I-Bangalore-Interview-Questions-EI_IE6036.0,6_KO7,38_IL.39,48_IM1091.htm',
          },
        },
        {
          q: '“It was related to connected components in Graph and keeping a priority queue to return top K items.” (Asked at Google, per Glassdoor India)',
          answer:
            'Ask what makes a component “top”: its size, or the sum of node values? Assume size.\n\nFind components with BFS or DFS over an adjacency list, marking visited nodes, or with union-find (union every edge, then count nodes per root). Either is O(V + E).\n\nKeep a min-heap of size K of component sizes: push each size and pop when the heap is bigger than K. The heap then holds the K largest. That is O(C log K) for C components, better than sorting all of them when K is small.\n\nMention the edge cases: isolated nodes are components of size 1, and K can exceed the number of components.',
          lookFor:
            'Clean traversal or union-find, a size-K min-heap rather than a full sort, and edge cases.',
          criteria: [
            'Clarifies the ranking measure',
            'Finds components in O(V + E)',
            'Uses a size-K min-heap',
            'Handles isolated nodes and K > C',
          ],
          reportedAt: 'Aug 2026',
          round: 'Screening (about 45 minutes)',
          source: {
            label: 'Glassdoor India',
            url: 'https://www.glassdoor.co.in/Interview/Google-Software-Engineer-Bangalore-Interview-Questions-EI_IE9079.0,6_KO7,24_IL.25,34_IM1091.htm',
          },
        },
        {
          q: 'A variation of LeetCode “Maximum Good Subarray Sum” that returns any pair of indices {i, j} instead of the maximum sum. (Asked at Google India, per LeetCode Discuss, paraphrased)',
          answer:
            'A subarray i..j is good when |nums[i] − nums[j]| = k; return the indices of a good subarray with the largest sum.\n\nUse prefix sums: sum(i..j) = P[j+1] − P[i]. To maximise it for a fixed j, you want the smallest P[i] among earlier indices whose value is nums[j] − k or nums[j] + k.\n\nScan left to right with a hash map from value → (smallest prefix sum before that index, its index). At each j, look up both targets, compute the candidate sum and keep the best (i, j). Then record nums[j] with P[j] if it is smaller than what is stored. O(n) time and space.\n\nReturn an empty pair if no good subarray exists.\n\nPractise it: LeetCode 3026 (Maximum Good Subarray Sum).',
          lookFor:
            'Prefix sums plus a hash map of the best start per value, and keeping indices, not just the sum.',
          criteria: [
            'Writes the subarray sum with prefix sums',
            'Stores the minimum prefix per value',
            'Checks both nums[j] − k and nums[j] + k',
            'Returns indices and handles “none found”',
          ],
          reportedAt: 'Sep 2026',
          round: 'Virtual technical screen',
          source: {
            label: 'LeetCode Discuss',
            url: 'https://leetcode.com/discuss/post/8543506/google-india-l3-interview-experience-off-1uw5/',
          },
        },
        {
          q: 'Given an integer array, you may remove one element: can the rest be split into two subarrays with equal sums? (Asked at Google India, per LeetCode Discuss, paraphrased)',
          answer:
            'Clarify: is removing nothing allowed, and must both parts be non-empty after removal?\n\nTry every split point p: left = a[0..p], right = a[p+1..]. Let L and R be their sums. If L = R, done. If L > R, you need to remove some value equal to L − R from the left part; if R > L, a value equal to R − L from the right part.\n\nKeep a hash set of values seen on the left (grows as p moves) and a count map of values on the right (shrinks). Each split is an O(1) check, so the whole scan is O(n) time and O(n) space, versus O(n²) for trying every removal and every split.\n\nTest [1, 3, 2, 2]: split after 3 gives L = 4, R = 4: yes with no removal. [2, 5, 1, 2]: the splits give (L, R) = (2, 8), (7, 3) and (8, 2); the right part has no 6, the left part has no 4 and no 6, so the answer is no.',
          lookFor:
            'Turning “remove one” into a lookup of the difference, and two hash structures updated as the split moves.',
          criteria: [
            'Clarifies empty parts and “remove nothing”',
            'Turns the removal into a difference lookup',
            'Keeps left set and right counts in one pass',
            'Gets O(n) and tests a yes and a no case',
          ],
          reportedAt: 'Sep 2026',
          round: 'Onsite coding',
          source: {
            label: 'LeetCode Discuss',
            url: 'https://leetcode.com/discuss/post/8543506/google-india-l3-interview-experience-off-1uw5/',
          },
        },
        {
          q: 'Delete a given node from a linked list in place. (Asked at Microsoft, per GeeksforGeeks)',
          answer:
            'Ask what you are given. With the head and a value: walk with a prev pointer, and when you reach the node, set prev.next = node.next (handle deleting the head separately). O(n).\n\nWith only a pointer to the node (the classic trick): you cannot reach the previous node, so copy the next node into this one: node.val = node.next.val; node.next = node.next.next. O(1).\n\nSay the limit out loud: the trick cannot delete the tail node, and in languages without garbage collection you free the skipped node.\n\nPractise it: LeetCode 237 (Delete Node in a Linked List).',
          lookFor:
            'Asking what is given, both versions, and the tail-node limit of the copy trick.',
          criteria: [
            'Asks whether the head is given',
            'Handles the head node case',
            'Knows the copy-next trick in O(1)',
            'States that the trick fails on the tail',
          ],
          reportedAt: 'Dec 2025',
          round: 'Technical interview (DSA)',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/microsoft-software-engineer-l60-interview-experience-december-2025-off-campus/',
          },
        },
        {
          q: 'Shopkeeper problem: each item’s final cost is its price minus the price of the first item to its right with an equal or lower price. Print the total and the indices sold at full price. (Asked at Microsoft, per GeeksforGeeks)',
          answer:
            'For each item you need the next smaller-or-equal element to its right: a monotonic stack.\n\nScan from right to left with a stack of prices. For item i, pop while the top is greater than price[i]; if the stack is empty, there is no discount (full price: record i); else the discount is the top. Push price[i].\n\nAdd price − discount to the total as you go. Each index is pushed and popped once: O(n) time, O(n) space, versus O(n²) for scanning right from every item.\n\nCheck [5, 1, 3, 4, 6, 2]: total 14, full price at indices 1 and 5.\n\nPractise it: LeetCode 1475 (Final Prices With a Special Discount in a Shop).',
          lookFor:
            'Spotting “next smaller element” and a correct monotonic stack, including the equal-price rule.',
          criteria: [
            'Names it as next smaller-or-equal element',
            'Pops while top > current (keeps equals)',
            'Tracks total and full-price indices',
            'States O(n) and checks an example',
          ],
          reportedAt: 'Dec 2025',
          round: 'Online assessment',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/microsoft-software-engineer-l60-interview-experience-december-2025-off-campus/',
          },
        },
        {
          q: 'Find the minimum-length substring of A that contains all characters of B: brute force first, then two pointers. (Asked at Goldman Sachs, per GeeksforGeeks)',
          answer:
            'This is “minimum window substring”. Clarify: do duplicates in B count (B = “aa” needs two a’s)? Assume yes.\n\nBrute force: check every substring of A against B’s counts: O(n² × alphabet).\n\nSliding window: keep need[c] from B and a counter of how many characters are still missing. Move right, decreasing need; when missing hits 0 the window is valid, so move left as far as possible while it stays valid, recording the shortest window. Then move left one more step to break it and continue. O(|A| + |B|) time, O(alphabet) space.\n\nReturn an empty string when no window exists.\n\nPractise it: LeetCode 76 (Minimum Window Substring).',
          lookFor:
            'Handling duplicate characters, a correct shrink step, and the jump from brute force to O(n).',
          criteria: [
            'Clarifies duplicates in B',
            'Expands right until valid, then shrinks left',
            'Tracks missing characters in O(1)',
            'States O(|A| + |B|) and the no-answer case',
          ],
          reportedAt: 'Aug 2025',
          round: 'Round 1: technical + intro',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/goldman-sachs-summer-analyst-2026-interview-experience-selected/',
          },
        },
        {
          q: 'A grid where each cell holds coins: move from the start to the end collecting the most coins. DFS with memoisation; why not BFS? (Asked at Goldman Sachs, per GeeksforGeeks)',
          answer:
            'Clarify the moves. If you can only go right or down, the grid is a directed acyclic graph, and dp[r][c] = coins[r][c] + max(dp[r−1][c], dp[r][c−1]). DFS with memoisation computes the same values top-down; a table fills them bottom-up. O(rows × cols) time; space can drop to one row.\n\nWhy not BFS: BFS finds the fewest steps in an unweighted graph. Here every path from start to end has the same length; you want the largest sum, which BFS does not track. Each cell’s best answer depends on its best predecessors, which is exactly what DP gives.\n\nIf moves in all four directions were allowed, “most coins without revisiting” becomes a longest-path problem, which has no fast general solution: say so and ask for limits.',
          lookFor: 'Clarifying the moves, the DP recurrence, and a real reason BFS does not fit.',
          criteria: [
            'Asks which moves are allowed',
            'Writes the recurrence and base cases',
            'Explains why BFS optimises the wrong thing',
            'Mentions space optimisation',
          ],
          reportedAt: 'Aug 2025',
          round: 'Round 2: core DSA',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/goldman-sachs-summer-analyst-2026-interview-experience-selected/',
          },
        },
        {
          q: 'Remove all consecutive duplicates from a string. (Asked at Flipkart, per GeeksforGeeks)',
          answer:
            'Two common meanings, so ask which one:\n\n1. Keep one of each run: “aaabccdd” → “abcd”. One pass: append a character only when it differs from the last one written. O(n).\n\n2. Remove adjacent equal pairs until none are left: “abbaca” → “ca”. Use a stack: push each character, but if it equals the top, pop instead. The stack, read bottom to top, is the answer. O(n), and it handles chains (“abba” → “”) in one pass, which repeated string replacement does in O(n²).\n\nWrite with a StringBuilder or a char array, not repeated string concatenation.',
          lookFor:
            'Clarifying the meaning, an O(n) solution for each, and avoiding quadratic string building.',
          criteria: [
            'Asks which version is meant',
            'Single pass for keeping one per run',
            'Stack for removing pairs repeatedly',
            'Avoids O(n²) string concatenation',
          ],
          reportedAt: 'Oct 2025',
          round: 'Technical interview',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-experience-for-sde-1-through-grid-7-0/',
          },
        },
        {
          q: 'Maximum-size rectangle of 1s in a binary matrix; then a modified Kadane: the maximum subarray sum less than k. (Asked at Walmart, per GeeksforGeeks)',
          answer:
            'Rectangle: build a histogram per row (height[c] = consecutive 1s ending at this row in column c). For each row, find the largest rectangle in the histogram with a monotonic stack of increasing heights: when a lower bar arrives, pop and compute area = height × width. O(rows × cols) overall.\n\nMax subarray sum below k: plain Kadane cannot respect a cap. Use prefix sums: for each j, you want the smallest earlier prefix P[i] with P[i] > P[j] − k (so P[j] − P[i] < k). Keep earlier prefixes (including 0) in a sorted set and look up the ceiling; with a TreeSet or a balanced BST this is O(n log n).\n\nSay why Kadane alone fails: the best capped sum may come from a subarray Kadane throws away.\n\nPractise it: LeetCode 85 (Maximal Rectangle) and 363 (Max Sum of Rectangle No Larger Than K, the 2D version).',
          lookFor:
            'Reusing “largest rectangle in a histogram”, and knowing why the cap breaks Kadane.',
          criteria: [
            'Builds row histograms',
            'Uses a monotonic stack for each row',
            'Uses prefix sums and a sorted set for the cap',
            'Explains why Kadane alone fails',
          ],
          reportedAt: 'Mar 2025',
          round: 'Technical interview 1',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/walmart-interview-experience-for-sde-on-campus-1/',
          },
        },
        {
          q: 'Modified Dijkstra: find a route between stations using several trains, each with start and end stations and departure and arrival times. (Asked at Walmart, per GeeksforGeeks)',
          answer:
            'Ask what “best” means: earliest arrival is the usual goal.\n\nModel stations as nodes and each train leg as an edge with a departure time and an arrival time. Run Dijkstra on time: the priority queue holds (arrival time, station), starting with (start time, source).\n\nWhen you pop a station at time t, relax only the legs that depart at or after t (plus any minimum change time), giving arrival times at the next stations. Keep the best arrival per station and a parent pointer to rebuild the route.\n\nIf legs are sorted by departure per station, binary-search the first usable one. O(E log V) with a binary heap. Edge cases: no route, trains past midnight.',
          lookFor:
            'Time-dependent edges (only trains you can still catch), earliest-arrival as the distance, and path reconstruction.',
          criteria: [
            'Defines the goal (earliest arrival)',
            'Only relaxes trains departing after arrival',
            'Uses a priority queue on time',
            'Rebuilds the route and handles no-route',
          ],
          reportedAt: 'Mar 2025',
          round: 'Technical interview 2',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/walmart-interview-experience-for-sde-on-campus-1/',
          },
        },
        {
          q: 'Write a function to compress a string, e.g. “aaabbCCC” to “a3b2C3”. (Asked at TCS, per GeeksforGeeks)',
          answer:
            'Ask: case-sensitive (yes, from the example)? Should single characters get a 1 (“a1”)? Return the original if the result is not shorter?\n\nOne pass: keep the current character and a count. When the next character differs or the string ends, append the character and the count to a list (a StringBuilder in Java), then reset.\n\n```python\ndef compress(s):\n    out, i = [], 0\n    while i < len(s):\n        j = i\n        while j < len(s) and s[j] == s[i]:\n            j += 1\n        out.append(s[i] + str(j - i))\n        i = j\n    return "".join(out)\n```\n\nO(n) time. Test the empty string, one character, and runs of 10+ (count “10” has two digits).',
          lookFor:
            'Clarifying questions, a clean single pass, and edge cases including multi-digit counts.',
          criteria: [
            'Asks about single characters and case',
            'Single pass with a run counter',
            'Uses a builder, not repeated concatenation',
            'Tests empty, single and 10+ runs',
          ],
          reportedAt: 'Jan 2025',
          round: 'Technical round',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/tcs-interview-experience-tcs-nqt-2025/',
          },
        },
        {
          q: 'Count groups of warships in a 2D grid of 1s and 0s; and in SQL, find the 5th highest salary. (Asked at Infosys, per GeeksforGeeks)',
          answer:
            'Warships: this is “number of islands”. Scan the grid; on each unvisited 1, add one to the count and flood-fill its connected 1s (DFS or BFS, four directions unless told diagonals count). O(rows × cols). Ask whether you may overwrite the grid to mark visited cells.\n\nSQL: decide how ties count. Distinct salaries:\n\n```sql\nSELECT DISTINCT salary\nFROM employees\nORDER BY salary DESC\nLIMIT 1 OFFSET 4;\n```\n\nOr DENSE_RANK() OVER (ORDER BY salary DESC) and filter rank = 5, which also returns every person at that salary. Say what happens with fewer than 5 distinct salaries (no row).\n\nPractise it: LeetCode 200 (Number of Islands).',
          lookFor:
            'Flood fill with visited marking, and an SQL answer that handles ties and missing rows.',
          criteria: [
            'Counts islands with DFS or BFS',
            'Asks about diagonals and mutating the grid',
            'Handles salary ties with DISTINCT or DENSE_RANK',
            'Covers fewer than 5 salaries',
          ],
          reportedAt: 'Dec 2024',
          round: 'Interview',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-full-time-on-campus-2025-batch/',
          },
        },
      ],
    },
    {
      id: 'design',
      title: 'Design and machine coding',
      blurb:
        'Freshers get low-level design (classes and a schema); experienced hires get a 2-hour machine coding round or a whole system. Start with requirements, then the data model, then the hard part (concurrency, failure, scale).',
      questions: [
        {
          q: 'Design a thread pool in Java: queue tasks when all threads are busy (no priority queue), cap the number of threads, run tasks in parallel, and release idle threads. (Asked at Microsoft, per GeeksforGeeks)',
          answer:
            'Parts: a BlockingQueue<Runnable> for tasks; a set of worker threads; core and max thread counts; an idle timeout; a shutdown flag.\n\nsubmit(task): if fewer than core workers, start one with this task; else offer it to the queue; if the queue is full and workers < max, start an extra worker; else reject (throw, or run in the caller).\n\nWorker loop: take a task (core workers block on take(); extra workers use poll(timeout) and exit when it returns null, which releases idle threads), run it in try/catch so one bad task does not kill the worker, repeat until shutdown.\n\nThread safety: guard the worker count with an AtomicInteger or a lock. This is how java.util.concurrent.ThreadPoolExecutor works; name it, but show you can build it.',
          lookFor:
            'A blocking queue, a clear rule for when to add threads, idle release with a timed poll, and exception safety.',
          criteria: [
            'Uses a blocking queue for waiting tasks',
            'Clear core/max rule and a rejection policy',
            'Releases idle threads with poll(timeout)',
            'Catches task exceptions; thread-safe counts',
          ],
          reportedAt: 'Dec 2025',
          round: 'Technical interview (concurrency / LLD)',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/microsoft-software-engineer-l60-interview-experience-december-2025-off-campus/',
          },
        },
        {
          q: 'Design a simplified BookMyShow-style ticket booking MVP: the schema, queries for available seats, booking and history, the choice of database, ACID and TTL. (Asked at Flipkart, per GeeksforGeeks)',
          answer:
            "Tables: movie, theatre, screen, seat (per screen), show (movie, screen, start time), show_seat (show_id, seat_id, status, hold_until, booking_id), booking (user, show, amount, status), payment.\n\nAvailable seats: SELECT seat_id FROM show_seat WHERE show_id = ? AND (status = 'AVAILABLE' OR (status = 'HELD' AND hold_until < now())).\n\nBooking without double-selling: in one transaction, UPDATE show_seat SET status = 'HELD', hold_until = now() + 10 min WHERE show_id = ? AND seat_id IN (…) AND (available condition); if the rows updated ≠ seats asked, roll back. After payment, mark BOOKED. The hold is the TTL: expired holds count as free.\n\nDatabase: a relational database (PostgreSQL or MySQL) because booking needs ACID transactions and row-level locking. History: SELECT from booking by user_id with an index on (user_id, created_at).",
          lookFor:
            'A show_seat table, an atomic hold that cannot double-book, a TTL on holds, and a reasoned database choice.',
          criteria: [
            'Separates seat from show_seat',
            'Atomic conditional update or row lock',
            'Hold with expiry (TTL) before payment',
            'Justifies a relational database with ACID',
          ],
          reportedAt: 'Oct 2025',
          round: 'Techno-managerial',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-experience-for-sde-1-through-grid-7-0/',
          },
        },
        {
          q: 'Machine coding: a conference room booking system across buildings and floors (add a building, floor and room; book; reject clashes; check availability). (Asked at Flipkart, per GeeksforGeeks)',
          answer:
            'Plan for 10 minutes, code for 90, test for 20.\n\nModel: Building → Floors → Rooms; Booking(roomId, start, end, user). Services: BuildingService (add building/floor/room), BookingService (book, cancel, isAvailable, search free rooms by slot and capacity). Store bookings per room in a sorted list or TreeMap by start time.\n\nClash rule: two bookings overlap when start < otherEnd and otherStart < end. Reject with a clear error. With a TreeMap, check only the floor and ceiling entries: O(log n).\n\nWhat they score: working code first, then clean separation (interfaces for storage so a database can replace the in-memory map), validation, and a small driver or tests that show every command. Make it run end to end before adding extras.',
          lookFor:
            'Working, runnable code in time, a correct overlap check, and classes that can be extended.',
          criteria: [
            'Clear entities and service classes',
            'Correct interval overlap check',
            'Storage behind an interface',
            'Runs end to end with a demo or tests',
          ],
          reportedAt: 'Jul 2023',
          round: 'Machine coding',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-experience-for-sde-1-6/',
          },
        },
        {
          q: 'Machine coding: a multilevel cache (read, write and delete cascade across levels, pluggable eviction, implement LFU). (Asked at PhonePe, per GeeksforGeeks)',
          answer:
            'Each level has a capacity, read and write times, and an eviction policy behind an interface (LRU, LFU).\n\nRead(key): check L1, L2, … in order, adding each level’s read time; on a hit at level i, write the value into levels 1..i−1 (adding write times) so the next read is fast. Write(key, value): go down the levels, writing where the value differs; stop early where it already matches. Delete removes from every level.\n\nLFU in O(1): a map key → (value, freq), a map freq → linked set of keys, and the current minimum frequency. On access, move the key from freq f to f+1 (update min if bucket f is now empty). On eviction, remove the oldest key in the min-frequency bucket.\n\nKeep levels independent of policy, so adding a new policy needs no change to the cache.',
          lookFor:
            'Correct read and write cascades, an O(1) LFU, and an eviction interface that makes policies pluggable.',
          criteria: [
            'Read-through with fill of upper levels',
            'Write cascade that stops when values match',
            'O(1) LFU with frequency buckets',
            'Eviction policy behind an interface',
          ],
          reportedAt: 'Aug 2022',
          round: 'Machine coding',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/phonepe-interview-experience-for-sde-2-5-years-experienced/',
          },
        },
        {
          q: 'Design a flight aggregator that pulls airline data and lets users search and book (high search traffic, connecting flights, airline API failures). (Asked at PhonePe, per GeeksforGeeks)',
          answer:
            'Requirements: search by route and date (very high reads), show fares from many airlines, connecting flights, book through the airline. Fares change often; bookings must be exact.\n\nRead path: an ingestion service pulls schedules and fares from airline APIs into a search store and cache, keyed by route and date. Connecting options are precomputed for popular routes (two legs with a minimum connection time) and built on demand for others. Search reads only from the cache and store, never calling airlines live.\n\nWrite path: at booking, reprice with the airline in real time (the cached fare may be stale), then hold and pay with an idempotency key so a retry cannot double-book.\n\nFailures: timeouts and circuit breakers per airline; if one airline is down, show the others and label results. Scale search horizontally behind a load balancer.',
          lookFor:
            'Separating cached search from live booking, repricing before payment, and isolating airline failures.',
          criteria: [
            'States read-heavy vs exact-booking needs',
            'Cached search, live reprice at booking',
            'Idempotent booking and payment',
            'Timeouts and circuit breakers per airline',
          ],
          reportedAt: 'Aug 2022',
          round: 'Design (HLD)',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/phonepe-interview-experience-for-sde-2-5-years-experienced/',
          },
        },
        {
          q: 'Design a system similar to Google Sheets: requirements, API, client-server, database design, optimisations. (Asked at Atlassian, per GeeksforGeeks)',
          answer:
            'Requirements: create sheets, edit cells, formulas that recalculate, several people editing at once, history.\n\nData: a sheet stores cells sparsely (most are empty): (sheet_id, row, col) → value, formula. Formulas form a dependency graph; when a cell changes, recalculate its dependants in topological order and reject cycles (A1 = B1, B1 = A1).\n\nCollaboration: clients send small operations (“set C3 to 42”) over a WebSocket to a document server that orders them; conflicting edits are resolved with operational transformation or CRDTs, and every client applies the same order.\n\nStorage: an append-only log of operations plus periodic snapshots, so loading is fast and history comes for free. Optimise with viewport loading (fetch only visible rows) and recalculation on the server for large sheets.',
          lookFor:
            'A sparse cell model, a dependency graph with cycle detection, ordered real-time edits, and snapshots plus an operation log.',
          criteria: [
            'Sparse storage of cells',
            'Dependency graph, topological recalc, cycles',
            'Ordered real-time edits (OT or CRDT)',
            'Operation log with snapshots',
          ],
          reportedAt: 'Nov 2022',
          round: 'System design (1 hour)',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/atlassian-interview-experience-for-sde/',
          },
        },
      ],
    },
    {
      id: 'fundamentals',
      title: 'CS fundamentals: OOP, OS, DBMS, networks',
      blurb:
        'Indian campus and SDE-1 loops ask these almost every time, often between coding questions. Give the definition, a one-line example, and when it matters in real code.',
      questions: [
        {
          q: 'How does the synchronized keyword work, and what is the purpose and internal working of volatile in Java? (Asked at Microsoft, per GeeksforGeeks)',
          answer:
            'synchronized takes the intrinsic lock (monitor) of an object, or of the class for static methods. Only one thread holds it at a time, so the block is mutually exclusive; releasing the lock also publishes the thread’s writes to the next thread that takes it (a happens-before edge).\n\nvolatile gives visibility and ordering, not mutual exclusion: a write to it happens-before every later read of it, so readers see the latest value and everything the writer did before that write; the compiler and CPU may not move those earlier writes past it (memory barriers).\n\nThe trap: count++ on a volatile int is still a race, because read-modify-write is three steps. Use synchronized, a lock, or AtomicInteger. A good use of volatile is a stop flag checked by a worker thread.',
          lookFor: 'Mutual exclusion vs visibility, happens-before, and the count++ trap.',
          criteria: [
            'synchronized = monitor lock, one thread at a time',
            'volatile = visibility and no reordering',
            'Knows volatile does not make ++ atomic',
            'Gives a correct use (a stop flag)',
          ],
          reportedAt: 'Dec 2025',
          round: 'Technical interview (concurrency)',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/microsoft-software-engineer-l60-interview-experience-december-2025-off-campus/',
          },
        },
        {
          q: 'Compare the time complexity of HashMap and TreeMap. (Asked at Infosys, per GeeksforGeeks)',
          answer:
            'HashMap: get, put and remove are O(1) on average, using hashing into buckets. Since Java 8, a bucket with 8 or more entries (once the table has 64+ buckets) turns into a red-black tree, so the worst case drops towards O(log n), fully so when keys are Comparable. No ordering of keys.\n\nTreeMap: a red-black tree, so get, put and remove are O(log n), and keys stay sorted. That gives firstKey, floorKey, ceilingKey and range views, which a HashMap cannot do.\n\nChoose HashMap for plain lookups and TreeMap when you need order or nearest-key queries (for example, a booking calendar). Mention that HashMap allows one null key and TreeMap does not with natural ordering.',
          lookFor:
            'Average vs worst case, the red-black tree, and when ordering justifies O(log n).',
          criteria: [
            'HashMap O(1) average, worst case explained',
            'TreeMap O(log n), red-black tree',
            'TreeMap keeps keys sorted (floor/ceiling)',
            'Picks one for a real use case',
          ],
          reportedAt: 'May 2026',
          round: 'Technical + HR interview',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/',
          },
        },
        {
          q: 'Explain ACID properties using a bank transaction example. (Asked at Infosys, per GeeksforGeeks)',
          answer:
            'Transfer ₹500 from A to B: debit A, credit B.\n\nAtomicity: both happen or neither does. If the credit fails, the debit is rolled back.\n\nConsistency: the transaction moves the database from one valid state to another; rules such as “balance cannot go below zero” and “total money is unchanged” still hold.\n\nIsolation: two transfers running at the same time at the strictest (serializable) level behave as if they ran one after the other; at any level, another transaction never sees A debited but B not yet credited.\n\nDurability: once the bank says “done”, the transfer survives a crash, because it was written to the log on disk before the commit returned.',
          lookFor:
            'All four properties mapped to the same transfer, with what breaks without each.',
          criteria: [
            'Atomicity: all or nothing',
            'Consistency: rules still hold',
            'Isolation: concurrent transfers do not interfere',
            'Durability: survives a crash after commit',
          ],
          reportedAt: 'May 2026',
          round: 'Technical + HR interview',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/',
          },
        },
        {
          q: 'Java OOP: the diamond problem and multiple inheritance; the SOLID principles. (Asked at Walmart, per GeeksforGeeks)',
          answer:
            'Diamond problem: if class D extends B and C, and both override a method from A, which one does D inherit? Java avoids it by allowing only one superclass. Interfaces can be implemented many times; if two interfaces give the same default method, the class must override it and can call a specific one with B.super.method().\n\nSOLID: Single responsibility (one reason to change). Open/closed (extend with new classes, do not edit working ones). Liskov substitution (a subclass must work wherever the parent does). Interface segregation (small, focused interfaces). Dependency inversion (depend on interfaces, not concrete classes).\n\nGive one example from your own code for at least one principle, e.g. a PaymentProcessor interface with UPI and card implementations.',
          lookFor:
            'How Java resolves the diamond with interfaces, all five SOLID principles, and a real example.',
          criteria: [
            'Explains the ambiguity in the diamond',
            'Knows Java’s rule and default-method override',
            'Names all five SOLID principles correctly',
            'Gives an example from real code',
          ],
          reportedAt: 'Mar 2025',
          round: 'Technical interviews 1 and 2',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/walmart-interview-experience-for-sde-on-campus-1/',
          },
        },
        {
          q: 'Define a min heap, a binary tree and a hash map, with their time complexities. (Asked at Flipkart, per GeeksforGeeks)',
          answer:
            'Binary tree: each node has at most two children. Search in a general binary tree is O(n); in a balanced binary search tree, search, insert and delete are O(log n), but O(n) if it becomes a chain.\n\nMin heap: a complete binary tree, stored in an array, where every parent is no larger than its children. Peek at the minimum O(1); insert and remove-min O(log n) by sifting; building a heap from n items O(n).\n\nHash map: keys hashed into buckets. Insert, lookup and delete O(1) on average; worst case O(n) with many collisions (closer to O(log n) in Java 8+ tree bins). No order.\n\nOne use each: heap for top-K or scheduling, BST for sorted data with range queries, hash map for fast lookups and counting.',
          lookFor: 'Precise definitions, average vs worst case, and a use case for each.',
          criteria: [
            'Defines each structure correctly',
            'Heap: O(1) peek, O(log n) insert/remove',
            'Hash map average vs worst case',
            'One use case for each',
          ],
          reportedAt: 'Oct 2025',
          round: 'Technical interview',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-experience-for-sde-1-through-grid-7-0/',
          },
        },
        {
          q: 'Deadlock prevention and handling; inheritance, polymorphism and encapsulation. (Asked at Infosys, per GeeksforGeeks)',
          answer:
            'Deadlock needs four conditions at once: mutual exclusion, hold and wait, no preemption, and circular wait. Prevent it by breaking one, most practically circular wait: always take locks in the same global order. Other options: take all locks at once, use tryLock with a timeout and back off, or detect cycles in a wait-for graph and kill or roll back one party (what databases do).\n\nOOP: inheritance lets a class reuse and extend a parent (SavingsAccount extends Account). Polymorphism lets one call behave differently by type: overriding at run time, overloading at compile time. Encapsulation keeps fields private and exposes methods that protect the rules (no public balance setter; deposit() validates the amount).',
          lookFor:
            'The four Coffman conditions, a practical prevention (lock ordering), and OOP terms with examples.',
          criteria: [
            'Names the four deadlock conditions',
            'Lock ordering or timeouts to prevent it',
            'Run-time vs compile-time polymorphism',
            'Encapsulation with a real example',
          ],
          reportedAt: 'Dec 2024',
          round: 'Interview',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-full-time-on-campus-2025-batch/',
          },
        },
        {
          q: 'Thrashing; TCP vs UDP; how the OS handles page faults; the layers of the OSI model. (Asked at Uber, per GeeksforGeeks)',
          answer:
            'Page fault: a process touches a page not in RAM. The CPU traps to the OS, which finds the page on disk, picks a frame (evicting a page with a policy such as LRU, writing it back if dirty), loads the page, updates the page table and restarts the instruction.\n\nThrashing: so many page faults that the system spends its time swapping instead of working, usually because the running processes’ working sets do not fit in RAM. Fix: run fewer processes, add memory, or use working-set or page-fault-frequency control.\n\nTCP: connection-based, ordered, reliable (acknowledgements, retransmission), flow and congestion control; used for web, APIs, databases. UDP: no connection, no guarantee, lower overhead; used for video calls, games, DNS.\n\nOSI: physical, data link, network, transport, session, presentation, application.',
          lookFor:
            'The page-fault steps in order, why thrashing happens, a trade-off view of TCP vs UDP, and the seven layers.',
          criteria: [
            'Page fault steps: trap, load, update, restart',
            'Thrashing cause and fix',
            'TCP vs UDP with a use case each',
            'Seven OSI layers in order',
          ],
          reportedAt: 'Jun 2020',
          round: 'Round 2: networking, OS and coding',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/uber-interview-experience-software-engineer-1/',
          },
        },
      ],
    },
    {
      id: 'behavioural',
      title: 'Behavioural and values',
      blurb:
        'Amazon’s own guide says about half of a technical loop is technical and the rest is Leadership Principles, and Google has a Googleyness round. Use STAR, keep it to about two minutes, and say what you did, not what the team did.',
      questions: [
        {
          q: 'Leadership Principle questions on Learn and Be Curious and Dive Deep. (Asked at Amazon, per GeeksforGeeks)',
          answer:
            'Prepare one story for each principle, with numbers.\n\nLearn and Be Curious: “Our service had no tracing and I had never used OpenTelemetry. I spent two evenings on the docs, added tracing to one endpoint, and showed the team a slow database call we had never seen. Three services adopted it within a month.”\n\nDive Deep: “Checkout errors rose 2% only on Android. Dashboards said the API was fine, so I pulled raw logs by app version and found one SDK version sending a malformed header. We hot-fixed the parser the same day and added a contract test.”\n\nEnd each with what changed because of you and what you would do differently.',
          lookFor:
            'A specific situation, your own actions, a number, and the principle visible in what you did.',
          criteria: [
            'One distinct story per principle',
            'Says “I”, with concrete actions',
            'A measurable result',
            'A lesson or what you would change',
          ],
          reportedAt: 'Aug 2025',
          round: 'Technical interview 1',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-i-off-campus-2025/',
          },
        },
        {
          q: 'A past conflict with a coworker or manager; your most recent negative feedback; the last time you learned something not required by your job. (Asked at Amazon, per GeeksforGeeks)',
          answer:
            'Conflict: pick a disagreement about the work, not a personality clash. “My lead wanted to ship without a migration rollback. I wrote a one-page note on the failure case, we agreed on a 30-minute rollback script, and it saved us when the migration failed in staging.” Show you disagreed with data and committed once decided.\n\nNegative feedback: give real feedback and the change you made. “My manager said my PRs were too big to review. I now split work into PRs under 300 lines; review time fell from two days to same-day.”\n\nLearning: something you chose to learn and used: a language, a profiler, a system design book, with what it changed.\n\nThe Bar Raiser listens for ownership and self-awareness; blaming others or “I have no weaknesses” fails.',
          lookFor:
            'Honest stories, disagreement handled with data, feedback acted on, and no blame.',
          criteria: [
            'Conflict about work, resolved with data',
            'Real feedback and a concrete change',
            'Learning that was actually applied',
            'No blame; owns their part',
          ],
          reportedAt: 'Aug 2025',
          round: 'Bar Raiser',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-i-off-campus-2025/',
          },
        },
        {
          q: 'How would you handle a team conflict during a deadline? (Asked at Infosys, per GeeksforGeeks)',
          answer:
            'Answer with a real example if you have one (a college project counts), structured as steps:\n\n1. Separate the problem from the people: what exactly do we disagree on, the approach or the split of work?\n\n2. Look at the deadline: which option ships on time with acceptable risk?\n\n3. Decide quickly with whoever owns the call (the lead, or the team by a short vote), and write down the decision.\n\n4. Commit, even if your option lost, and revisit after the deadline.\n\n“In our final-year project two of us wanted different databases a week before the demo. We listed what each would cost in time, picked PostgreSQL because three of us knew it, and I moved my part over that night. After the demo we wrote down what we would do differently.”',
          lookFor:
            'A calm process, focus on the deadline, disagree-and-commit, and a real example.',
          criteria: [
            'Focuses on the problem, not people',
            'Uses the deadline to decide',
            'Commits once decided',
            'Gives a real example',
          ],
          reportedAt: 'May 2026',
          round: 'Technical + HR interview',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/',
          },
        },
        {
          q: '“Why should we hire you?” (Asked at Goldman Sachs, per GeeksforGeeks)',
          answer:
            'Use three points that match the role, each with proof, in under a minute.\n\n“Three reasons. First, I can code under pressure: I cleared your online test and two DSA rounds today, and I have solved about 400 problems, mostly medium. Second, I build things that work for real users: my ticket-booking app handled 300 students with no double bookings. Third, I care about getting money right; I read about how payment systems reconcile, which is why your engineering teams interest me. I learn fast and I would rather be the person who asks one more question than ships a bug.”\n\nTailor the third point to the firm.',
          lookFor:
            'Three specific reasons with evidence, linked to this firm’s work, said briefly.',
          criteria: [
            'Three reasons, not a list of adjectives',
            'Evidence for each reason',
            'Linked to this firm or team',
            'Under a minute',
          ],
          reportedAt: 'Aug 2025',
          round: 'Managerial + HR',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/goldman-sachs-summer-analyst-2026-interview-experience-selected/',
          },
        },
        {
          q: 'A time you had to teach someone; a time you received feedback and how you handled it. (Asked at Atlassian, per GeeksforGeeks)',
          answer:
            'Teaching: show patience and a method. “A new intern could not get our service running locally. Instead of fixing it for her, I paired for an hour, then wrote the steps into the README. The next two interns set up in under 30 minutes without help.” The method (pair, then write it down) matters more than the topic.\n\nFeedback: show that you asked for it, accepted it and changed something visible. “A reviewer said my error messages were useless to users. I rewrote them with the action the user should take and added a lint rule for empty messages.”\n\nAtlassian publishes its values; read them before this round and pick stories that match one or two.',
          lookFor:
            'Teaching that leaves the other person able to do it, feedback acted on, and fit with the company’s values.',
          criteria: [
            'Teaching with a method, not just doing it',
            'A lasting result (docs, faster setup)',
            'Feedback accepted and acted on',
            'Ties to a company value',
          ],
          reportedAt: 'Nov 2022',
          round: 'Values + management',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/atlassian-interview-experience-for-sde/',
          },
        },
        {
          q: '“What are your strengths and weaknesses?” (Asked at JPMorgan Chase, per GeeksforGeeks)',
          answer:
            'In a recorded video round, be short: about 60 seconds for both.\n\nStrength: one, relevant, with proof. “I debug well: in my internship I traced a production timeout to a missing database index; the query went from 4 seconds to 80 ms.”\n\nWeakness: a real one that does not disqualify you, plus what you are doing about it. “I used to over-polish code before asking for review. Now I open a draft pull request early and ask for feedback on the approach first.”\n\nAvoid fake weaknesses (“I work too hard”); interviewers hear them every day.',
          lookFor: 'A relevant strength with evidence, an honest weakness with a fix, and brevity.',
          criteria: [
            'One strength with proof',
            'A real weakness, not a disguised strength',
            'What you are doing about it',
            'About a minute in total',
          ],
          reportedAt: 'Aug 2021',
          round: 'HireVue video interview',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/jp-morgan-chase-code-for-good-interview-experience-for-software-engineer-fte/',
          },
        },
      ],
    },
    {
      id: 'project',
      title: 'Project, resume and “why us”',
      blurb:
        'Expect a deep dive on every line of your CV. Know your project’s architecture, your exact part, one trade-off and one number, and why you want this company specifically.',
      questions: [
        {
          q: '“Tell me something that’s not in your resume.” (Asked at Goldman Sachs, per GeeksforGeeks)',
          answer:
            'They want to see you as a person and how you think, not a repeat of the CV.\n\nPick something true that shows a trait useful at work: a side project, teaching, a sport, running a college event, a skill you taught yourself. Tell it in three sentences: what it is, what was hard, what it taught you.\n\n“I ran the logistics for our college fest: 40 volunteers and 3,000 visitors. The hard part was the entry queue, so I built a QR check-in on a weekend. It taught me that the boring operational problem is often the one worth fixing.”',
          lookFor: 'Something genuine, told briefly, that reveals a work-relevant trait.',
          criteria: [
            'Not a repeat of the CV',
            'Specific and true',
            'Shows a useful trait',
            'Three or four sentences',
          ],
          reportedAt: 'Aug 2025',
          round: 'Round 1: technical + intro',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/goldman-sachs-summer-analyst-2026-interview-experience-selected/',
          },
        },
        {
          q: 'What would you change if you rebuilt your project (a hackathon project on the candidate’s CV)? (Asked at Goldman Sachs, per GeeksforGeeks)',
          answer:
            'This tests honesty and engineering judgment. Name two or three real changes and why.\n\n“We built it in 36 hours, so three things. One, we stored everything in one MongoDB collection; I would use PostgreSQL for orders because we needed transactions. Two, we had no tests and broke the demo once; I would add tests for the pricing logic first. Three, we called the ML model on every request; I would cache results for repeated items, which was most of the traffic.”\n\nAvoid “nothing” and avoid trashing the whole project.',
          lookFor:
            'Specific weaknesses in your own design, the reason for each, and a better choice.',
          criteria: [
            'Two or three concrete changes',
            'A reason for each',
            'A better alternative named',
            'Honest without disowning the work',
          ],
          reportedAt: 'Aug 2025',
          round: 'Managerial + HR',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/goldman-sachs-summer-analyst-2026-interview-experience-selected/',
          },
        },
        {
          q: 'Why do you want to join Flipkart, and what would you improve in Flipkart’s current user experience? (Asked at Flipkart, per GeeksforGeeks)',
          answer:
            'Why: be specific about the engineering, not just the brand. Scale (sale days with very high traffic), the kind of problems (search, payments, supply chain), and something you read from their tech blog or talk.\n\nImprove: pick one thing you actually used, say the problem, a fix and how you would measure it. “When I compare two phones I open two tabs and switch between them. A side-by-side compare from the search results would help; I would measure it by how many compare sessions end in add-to-cart.”\n\nKeep it constructive and small enough to build. Interviewers like candidates who think like owners of the product.',
          lookFor:
            'Real knowledge of the company, one concrete improvement from your own use, and a way to measure it.',
          criteria: [
            'A specific reason beyond the brand',
            'One improvement from real use',
            'A measurable success signal',
            'Feasible and constructive',
          ],
          reportedAt: 'Oct 2025',
          round: 'Techno-managerial',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-experience-for-sde-1-through-grid-7-0/',
          },
        },
        {
          q: '“They asked me about my current work” (Asked at Amazon, per Glassdoor India)',
          answer:
            'Prepare a two-minute walk-through you can expand on any part.\n\n1. The product and who uses it, in one line.\n\n2. The system: two or three components and where your service sits.\n\n3. Your part: what you built or own, in “I”.\n\n4. One hard problem: what broke or was slow, how you found it, what you changed, the number after.\n\n5. What you would do next.\n\nThen expect follow-ups: why that database, how you test, what happens if a dependency is down. Never claim a part of the system you cannot explain.',
          lookFor:
            'A clear map of the system, your exact contribution, a hard problem with a number, and depth on follow-ups.',
          criteria: [
            'Explains the system simply',
            'Separates own work from the team’s',
            'One hard problem with a result',
            'Handles follow-up depth',
          ],
          reportedAt: 'Jun 2026',
          round: 'Interview',
          source: {
            label: 'Glassdoor India',
            url: 'https://www.glassdoor.co.in/Interview/Amazon-Software-Development-Engineer-I-Bangalore-Interview-Questions-EI_IE6036.0,6_KO7,38_IL.39,48_IM1091.htm',
          },
        },
        {
          q: 'Why TCS over other offers? Are you ready for relocation and shifts? (Asked at TCS, per GeeksforGeeks)',
          answer:
            'Why TCS: give real reasons: the training programme, the range of client projects and technologies, and the chance to move across domains. If you have another offer, do not hide it or attack it; say why this one fits you better.\n\nRelocation and shifts: answer honestly. Most service roles may need both, and the panel is checking that you will join and stay. If you have a real constraint, say it calmly with what you can do (“I can relocate anywhere; for night shifts I would need a few weeks’ notice for family reasons”).\n\nA hesitant or evasive answer here worries the panel more than an honest limit.',
          lookFor:
            'Genuine reasons for the company, honesty about constraints, and readiness to join.',
          criteria: [
            'Specific reasons for this company',
            'Handles other offers respectfully',
            'Clear yes or an honest constraint',
            'Confident, not evasive',
          ],
          reportedAt: 'Jan 2025',
          round: 'HR + managerial',
          source: {
            label: 'GeeksforGeeks',
            url: 'https://www.geeksforgeeks.org/interview-experiences/tcs-interview-experience-tcs-nqt-2025/',
          },
        },
      ],
    },
  ],
  plans: [
    {
      days: '7 days',
      title: 'Interview next week',
      tasks: [
        'Day 1: read the job post and the company’s loop above; list the language and topics it names. Watch Google’s example coding interview.',
        'Day 2: arrays, strings and hash maps: 4 problems, talking out loud, with complexity for each.',
        'Day 3: stacks, heaps, sliding window and two pointers: 4 problems; redo one you got wrong.',
        'Day 4: trees and graphs (BFS, DFS, Dijkstra): 3 problems; one timed at 30 minutes.',
        'Day 5: CS basics in one sitting: OOP, OS (deadlock, paging), DBMS (ACID, indexes, joins), TCP vs UDP.',
        'Day 6: design: one low-level design (booking or parking lot) or, if experienced, one system design out loud; write 4 STAR stories.',
        'Day 7: a full mock interview, then fix the weakest round; prepare your project walk-through and two questions to ask.',
      ],
    },
    {
      days: '14 days',
      title: 'Cover the patterns',
      tasks: [
        'Week 1: everything in the 7-day plan.',
        'Week 2: dynamic programming (5 problems) and one problem a day from each weak pattern.',
        'One machine coding practice in 2 hours: working code first, then clean classes.',
        'Rewrite three CV bullets as what you built + scale + result + stack.',
      ],
    },
    {
      days: '30 days',
      title: 'Run a proper search',
      tasks: [
        'List 30 targets across Big Tech, Indian product companies, banks and services firms; note each one’s loop.',
        'Take the national tests on their dates (TCS NQT, HackWithInfy) and the hiring challenges you qualify for.',
        'Two problems a day, out loud, with a timer; review mistakes every Sunday.',
        'Two mock interviews a week with a peer or an AI interviewer.',
        'Ship one small project with tests and a README, and ask engineers for referrals with it.',
      ],
    },
  ],
  resources: [
    {
      title: 'Tech Interview Handbook',
      url: 'https://techinterviewhandbook.org/',
      kind: 'Guide',
      why: 'Free prep from resume to coding patterns, system design, behavioural rounds and negotiation. Key idea: study by pattern, not by random problem.',
      free: true,
    },
    {
      title: 'System Design Primer (GitHub)',
      url: 'https://github.com/donnemartin/system-design-primer',
      kind: 'Guide',
      why: 'The standard free system design guide, with topic summaries and worked solutions. Key idea: every design is requirements, data model, then scaling and failure.',
      free: true,
    },
    {
      title: 'NeetCode practice lists',
      url: 'https://neetcode.io/practice/practice/coreSkills',
      kind: 'Tool',
      why: 'Problems grouped by pattern with video solutions; some lists need a paid plan. Key idea: learn the patterns, not single problems.',
      free: false,
    },
    {
      title: 'Amazon interview guide (official)',
      url: 'https://www.aboutamazon.com/news/workplace/amazon-interview-guide',
      kind: 'Guide',
      why: 'Amazon’s own description of its loop: 4–6 interviews of 45–60 minutes including a Bar Raiser, and about half of an SDE loop on technical work. Key idea: prepare STAR stories for the Leadership Principles.',
      free: true,
    },
    {
      title: 'Preparing for your software engineering interview at Meta (official)',
      url: 'https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/',
      kind: 'Guide',
      why: 'Meta’s own breakdown: a 45-minute screen with two coding problems, then coding, design and behavioural rounds. Key idea: two problems in 35 minutes means speed matters.',
      free: true,
    },
    {
      title: 'TCS All India NQT (official)',
      url: 'https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring',
      kind: 'Guide',
      why: 'The test pattern from TCS: Foundation (75 minutes) and Advanced (115 minutes, with coding). Key idea: the Advanced section decides Digital and Prime offers.',
      free: true,
    },
    {
      title: 'GeeksforGeeks: Amazon SDE-I report (Aug 2025)',
      url: 'https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-i-off-campus-2025/',
      kind: 'Guide',
      why: 'A dated, round-by-round candidate report; GeeksforGeeks has many like it per company. Key idea: read the five newest reports for your target company before the interview.',
      free: true,
    },
    {
      title: 'Software engineer interview Q&A',
      url: '/interview-questions/software-engineer',
      kind: 'Our guide',
      why: 'Short model answers on rate limiters, locking and debugging stories.',
      free: true,
    },
    {
      title: 'Software engineer CV template',
      url: '/cv-templates/software-engineer',
      kind: 'Our guide',
      why: 'A single-column CV layout that applicant tracking systems read as plain text, with sample bullets.',
      free: true,
    },
    {
      title: 'STAR method guide',
      url: '/star-method',
      kind: 'Our guide',
      why: 'Turn your project and conflict stories into two-minute STAR answers for behavioural rounds.',
      free: true,
    },
  ],
  related: [
    { label: 'AI Engineer interview prep', href: '/ai-engineer' },
    { label: 'Forward Deployed Engineer interview prep', href: '/fde' },
    { label: 'Data Analyst interview prep', href: '/data-analyst' },
    { label: 'Software engineer CV template', href: '/cv-templates/software-engineer' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a software engineer interview?',
      a: 'Four kinds: coding on data structures and algorithms (arrays, hash maps, stacks, trees, graphs, dynamic programming), design (low-level class design or a machine coding round for juniors, system design for experienced hires), CS fundamentals (OOP, OS, DBMS, networks), and behavioural and project questions. This page has 40 reported examples from Amazon, Google, Microsoft, Flipkart, Walmart, Atlassian, Uber, JPMorgan, Goldman Sachs, PhonePe, Infosys and TCS.',
    },
    {
      q: 'How many rounds are there in a software engineer interview?',
      a: 'Usually four to six. Amazon’s official guide describes a loop of 4–6 interviews of 45–60 minutes after a screen. Candidates reported an online test plus three interviews for Amazon SDE-I (Aug 2025), and a test plus a 45–60 minute technical and HR interview for Infosys SP and DSE (May 2026).',
    },
    {
      q: 'What is the salary of a software engineer in India?',
      a: 'On Levels.fyi the median total pay is ₹30.7 lakh a year (updated Dec 9, 2026), but it depends mostly on the employer. Entry level runs from ₹3.9 LPA at TCS and ₹5.3 LPA at Infosys to ₹28 LPA at Amazon, ₹39.9 LPA at Google and ₹43.6 LPA at Atlassian. Fresher packages stated by companies: TCS Ninja ₹3.6 LPA, Digital ₹7 LPA, Prime ₹9–11 LPA; Infosys Specialist Programmer ₹11–21 LPA.',
    },
    {
      q: 'How should a fresher prepare for a software engineer interview?',
      a: 'Pick one language and learn the main patterns (hash maps, two pointers, sliding window, stacks, BFS and DFS, basic dynamic programming) by solving problems out loud. Revise OOP, OS, DBMS and networks, because campus loops ask them. Prepare a two-minute walk-through of your best project and four STAR stories, then take mock interviews. The 7, 14 and 30 day plans above give the order.',
    },
    {
      q: 'Is DSA enough to crack a software engineer interview?',
      a: 'No. DSA decides the online test and most coding rounds, but loops also include CS fundamentals, a project deep-dive, behavioural questions (Leadership Principles fill much of Amazon’s loop, per its own guide), and for Indian product companies a machine coding or design round. Candidates who clear the coding often fail on the project round because they cannot explain their own work.',
    },
    {
      q: 'Will AI replace software engineers?',
      a: 'AI changes the work more than it removes it so far. In the Stack Overflow 2025 survey, 84% of developers use or plan to use AI tools, but 46% distrust their accuracy. A Stanford study (Aug 2025) found about 13% fewer jobs for 22–25-year-olds in the most AI-exposed fields, while NASSCOM expected India’s tech industry to add about 135,000 people in FY26. Employers now value checking, testing and designing over typing code.',
    },
    {
      q: 'What is the difference between SDE 1 and SDE 2?',
      a: 'SDE 1 is the entry level: you own well-defined tasks and features with guidance. SDE 2 (usually after 2–4 years) owns larger features or a service, makes design decisions and reviews others’ code; its loop adds design rounds. On Levels.fyi in India, Amazon pays about ₹28 LPA at SDE I and ₹62.8 LPA at SDE II; Flipkart ₹22.2 LPA at SDE 1 and ₹36.1 LPA at SDE 2.',
    },
  ],
}

export default softwareEngineer
