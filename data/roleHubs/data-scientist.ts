import type { RoleHub } from './types'

// Data Scientist role hub. Brief: docs/briefs/2026-12-18-data-scientist-hub.md
// Sources opened on 2026-12-18 (night run, Rahul asleep, browser pane + web search):
// - Apollo.io people search (free search only, zero credits): strict title "Data Scientist", started in the
//   last 670 days. India 19,659; by employer headcount 1–200: 4,054; 201–1,000: 2,898; 1,001–5,000: 3,527;
//   over 5,000: 9,087 (bands sum to 19,566; 93 unknown size). United States 22,436.
// - Levels.fyi: Data Scientist, India (900+ salaries, updated Dec 17 2026) and United States (3,000+ salaries,
//   updated Dec 17 2026). 14 company pages for India, first level on each (URL on each row; page dates on each
//   page, Apr–Dec 2026). Adobe left out: its first level (₹48.6 LPA) sits above its own median (₹45.9 LPA).
//   Intuit, Fractal, Mu Sigma, Tiger Analytics, ZS, Zomato, PayPal and others had too few reports.
//   Google and Uber pages report first-year pay (with sign-on and first-year stock); the others report
//   average yearly pay. The table says so.
// - BLS Occupational Outlook Handbook, data scientists (median $120,230 May 2025; +35% 2025–35; page modified
//   Nov 30 2026).
// - Questions: candidate reports on LeetCode Discuss (Flipkart DS-2, Swiggy DS-1 May 2025, Meesho DS-1 Apr
//   2025, Microsoft DS intern Mar 2026), PracHub (Meesho DS-3, Oct 2026) and Glassdoor (Amazon, American
//   Express, Walmart, Google, Uber, Fractal, Tiger Analytics). `source.url` is the page each one came from.
//   Some reports are short ("bias in regressions"); the question text keeps their words and adds nothing.
// - Story: Wikipedia (Data science: title attributed to DJ Patil and Jeff Hammerbacher, 2008; scikit-learn;
//   Kaggle; Project Jupyter), HBR (Davenport and Patil, Oct 2012), BLS.
// - Video: Jay Feng, "Think Like a Senior Data Scientist: Live Mock Interview" (oEmbed checked 18 Dec 2026).

const dataScientist: RoleHub = {
  slug: 'data-scientist',
  roleName: 'Data Scientist',
  shortName: 'Data Scientist',
  metaTitle: 'Data Scientist Interview Questions 2026: 41 Real, With Answers',
  metaDescription:
    'Data scientist interview prep: 41 questions candidates reported at Amazon, Flipkart, Swiggy, Meesho, Microsoft and American Express, with answers, the rounds and India pay by company.',
  keywords: [
    'data scientist interview questions',
    'data science interview questions',
    'data scientist interview questions and answers',
    'data scientist interview questions for freshers',
    'machine learning interview questions',
    'statistics interview questions data science',
    'data scientist salary in india',
    'amazon data scientist interview',
    'flipkart data scientist interview',
    'data science case study interview',
  ],
  heroTitle: 'Data Scientist interview prep',
  heroDescription:
    'The person who turns data into a model, a test or a forecast that changes a decision. 41 questions candidates reported at Amazon, Flipkart, Swiggy, Meesho, Microsoft, Google, Uber and American Express, each with a model answer and what the interviewer listens for, the rounds by company type, and pay at 14 employers in India.',
  directAnswer:
    'A data scientist uses statistics, machine learning and code to answer questions that a dashboard cannot: will this customer default, what happens if we change the price, how long will delivery take. Almost every loop tests four things: statistics and experiments, machine learning depth, coding in Python and SQL, and a business case where you design a model from a vague problem.',
  lastUpdated: '2026-12-18',
  story: {
    summary:
      'Statisticians have built models for a century, but the title “data scientist” is attributed to DJ Patil (LinkedIn) and Jeff Hammerbacher (Facebook) in 2008. Open tools (scikit-learn in 2010, Jupyter in 2014) and Kaggle competitions turned it into a career anyone could train for. Since 2023, language models have moved into the work, so interviews now test both classic statistics and how you would evaluate an AI system.',
    born: {
      when: '2008',
      what: 'The “data scientist” title is attributed to DJ Patil and Jeff Hammerbacher',
    },
    rise: { when: 'Oct 2012', what: 'HBR calls it “the sexiest job of the 21st century”' },
    milestones: [
      {
        when: '2008',
        title: 'A name for the job',
        detail:
          'Wikipedia attributes the professional title “data scientist” to DJ Patil and Jeff Hammerbacher in 2008, when they led data teams at LinkedIn and Facebook.',
        sourceLabel: 'Wikipedia: Data science',
        sourceUrl: 'https://en.wikipedia.org/wiki/Data_science',
      },
      {
        when: '2010',
        title: 'Free tools and public competitions',
        detail:
          'scikit-learn had its first public release in 2010, and Kaggle was founded in April 2010. A student with a laptop could now train the same models as a bank and test them on real problems.',
        sourceLabel: 'Wikipedia: scikit-learn',
        sourceUrl: 'https://en.wikipedia.org/wiki/Scikit-learn',
      },
      {
        when: 'Oct 2012',
        title: '“The sexiest job of the 21st century”',
        detail:
          'Thomas Davenport and DJ Patil’s Harvard Business Review article (October 2012) made the role famous with managers, and companies started building data science teams.',
        sourceLabel: 'Harvard Business Review',
        sourceUrl: 'https://hbr.org/2012/10/data-scientist-the-sexiest-job-of-the-21st-century',
      },
      {
        when: 'Jul 2014',
        title: 'The notebook becomes the workplace',
        detail:
          'Project Jupyter was formed in July 2014. Notebooks mixing code, charts and notes became how most data scientists work and share analysis.',
        sourceLabel: 'Wikipedia: Project Jupyter',
        sourceUrl: 'https://en.wikipedia.org/wiki/Project_Jupyter',
      },
      {
        when: '2025–26',
        title: 'Still one of the fastest-growing jobs',
        detail:
          'The US Bureau of Labor Statistics projects data scientist jobs to grow 35% from 2025 to 2035, “much faster than average”, with a median wage of $120,230 (May 2025).',
        sourceLabel: 'BLS Occupational Outlook Handbook',
        sourceUrl: 'https://www.bls.gov/ooh/math/data-scientists.htm',
      },
      {
        when: 'Feb 2025 → now',
        title: '19,659 new data scientists in India',
        detail:
          '19,659 people in India started a strict Data Scientist title in the last 670 days; 9,087 of them joined companies of more than 5,000 people. In the US the same count is 22,436.',
        sourceLabel: 'Our count (Apollo people search)',
        sourceUrl: '#hiring',
      },
    ],
    why: [
      'Every product now logs everything, and someone has to turn that data into a price, a forecast, a fraud score or a recommendation.',
      'Indian consumer apps (Flipkart, Swiggy, Meesho, PhonePe) and global captive centres (Amazon, Walmart, American Express, JPMorgan) all run their models from India.',
      'Language models added a new job inside the job: fine-tuning, retrieval and evaluating AI systems. Recent reports from Fractal, Tiger Analytics and Flipkart ask about all three.',
    ],
  },
  aiAngle:
    'AI changed what data science interviews ask, not whether they ask the basics. Reports from 2025–26 still open with p-values, bias-variance and SQL, then add transformers, RAG and LLM evaluation: Fractal asked about “RAG and Agentic RAG” and how to evaluate a deployed agent (Oct 2025), Meesho asked why transformers stack many blocks (Oct 2026), and Flipkart’s DS-2 loop covered fine-tuning and DPO vs PPO. Learn one evaluation method well (a held-out set with a metric you can defend), because that is the skill that carries from classic ML to LLMs.',
  mustKnow:
    'Start every modelling answer from the decision, not the algorithm. Say what decision the model changes, what metric shows it worked, what data you would have on day one, and the simplest baseline. Only then pick a model. Flipkart’s depth round asked “why this?” and “why not that?” at every step: a simple model you can defend beats a fancy one you cannot.',
  whatTheRoleIs: [
    'A data scientist builds models and runs experiments that change decisions. A typical week: frame a business question, pull and clean data with SQL and Python, try a baseline and then a better model, check it on held-out data or an A/B test, and explain the result to a product or business team. Titles vary: Data Scientist, Applied Scientist, Decision Scientist, ML Scientist, Data & Applied Scientist (Microsoft).',
    'The core never changes: statistics (hypothesis tests, distributions, experiments), machine learning (regression, trees, boosting, evaluation), Python and SQL. In 2025–26 reports, deep learning and LLM questions joined them at product companies.',
    'There are two flavours. Product or analytics data scientists (Google, Uber, Amazon retail) lean on experiments and metrics; ML-heavy data scientists (Flipkart, Meesho, Swiggy) build and ship models. Ask the recruiter which one you are interviewing for.',
  ],
  expectationLabels: {
    nav: 'Product vs analytics firm',
    title: 'What hiring managers expect: product company vs analytics or bank captive',
    sub: 'Same statistics, different job. Know which one you are interviewing for.',
    a: 'Product company (Amazon, Flipkart, Swiggy, Meesho)',
    b: 'Analytics firms and bank captives (Fractal, Tiger, AmEx, JPMorgan)',
    aNote: 'Ship models into the app',
    differenceTitle: 'How a data scientist differs from nearby roles',
  },
  expectations: {
    b2b: {
      headline: 'Product company: own a model that runs in the product',
      points: [
        'Build models that run inside the app: delivery-time estimates, search ranking, recommendations, fraud, pricing.',
        'Loops are deep: Flipkart’s DS-2 loop had six rounds, including a 2-hour coding round from data loading to model inference.',
        'Expect ML system design: Swiggy asked for a delivery-time model, Meesho for a visual search system.',
        'You are judged on online metrics (conversion, cancellations, fraud loss), not only offline accuracy.',
        'Entry-level pay on Levels.fyi is about ₹25–42 LPA at the product and Big Tech employers in our table.',
      ],
      metrics: [
        'Business metric moved by the model',
        'A/B test results you designed',
        'Model quality on held-out data',
        'Latency and cost in production',
      ],
    },
    b2c: {
      headline: 'Analytics firm or bank: solve a client’s or a portfolio’s problem',
      points: [
        'Work on credit risk, marketing response, churn, forecasting and, more and more, GenAI projects for clients or for the bank.',
        'Interviews lean on fundamentals and the project round: Tiger Analytics reported a test with 2 Python and 1 SQL question plus 6 MCQs.',
        'Campus loops at American Express added guesstimates, puzzles and a business-model question to the technical round.',
        'Explainability matters: a credit model must be explained to risk teams and regulators.',
        'Entry-level pay at the bank captives in our table is about ₹25–36 LPA; analytics firms had too few Levels.fyi reports to show.',
      ],
      metrics: [
        'Model accuracy and stability over time',
        'Client or business-team adoption',
        'Campaign or portfolio lift',
        'Documentation and review sign-off',
      ],
    },
    difference: [
      'Versus data analyst: an analyst answers “what happened and why” with SQL and dashboards; a data scientist predicts or tests “what will happen if”, with models and experiments.',
      'Versus machine learning engineer: an MLE owns training pipelines, serving and scaling; a data scientist owns the problem framing, the model choice and the evaluation. In small teams one person does both.',
      'Versus AI engineer: an AI engineer builds features on top of language models (prompts, retrieval, evals); a data scientist is expected to know the statistics underneath and to measure whether it works.',
      'Versus product analyst: a product analyst lives in metrics and experiments for one product; a product data scientist does that plus causal methods and models.',
      'Versus research scientist: a research scientist publishes new methods; a data scientist applies known methods to a business problem and is judged on impact.',
    ],
  },
  skills: [
    {
      area: 'Statistics and experiments',
      items: [
        'Distributions, the central limit theorem, standard error',
        'Hypothesis tests: p-values, z, t, chi-square, ANOVA; Type I and II errors',
        'A/B test design: metric, sample size, guardrails, variance reduction',
        'Correlation vs causation; regression assumptions',
      ],
    },
    {
      area: 'Machine learning',
      items: [
        'Linear and logistic regression, trees, random forest, gradient boosting',
        'Bias-variance, regularisation (L1 vs L2), cross-validation',
        'Metrics: precision, recall, F1, ROC-AUC vs PR-AUC, calibration',
        'Deep learning and transformers; RAG and LLM evaluation for GenAI roles',
      ],
    },
    {
      area: 'Coding and data',
      items: [
        'Python: functions, error handling, pandas groupby and joins',
        'SQL: joins, subqueries, window functions',
        'Easy and medium DSA problems (arrays, hash maps, stacks)',
        'Cleaning: missing values, leakage, outliers, high dimensionality',
      ],
    },
    {
      area: 'Business and communication',
      items: [
        'Framing a vague problem as a decision with a metric',
        'ML system design: data, baseline, model, evaluation, deployment',
        'Explaining a model to people who are not data scientists',
        'A project story with your part, a trade-off and a number',
      ],
    },
  ],
  getHired: {
    intro:
      'Recruiters skim a data scientist CV for three things: the problem, the method and the result in business terms. Freshers get interviews through campus drives, referrals and competitions (a Meesho DS-1 candidate got the interview by winning the Meesho Data Challenge 2024). The strong bullets below are illustrative, with made-up numbers: copy the shape, not the figures.',
    bullets: [
      {
        weak: 'Built a machine learning model for churn prediction.',
        strong:
          'Built a churn model (gradient boosting, 42 features) for 1.2M subscribers; the top-decile list caught 38% of churners and a retention offer to them cut monthly churn from 4.1% to 3.4%.',
      },
      {
        weak: 'Worked on A/B testing.',
        strong:
          'Designed an A/B test on checkout copy (power analysis for a 2% lift, 14 days, 220K users); the winning version raised conversion 2.6% and became the default.',
      },
      {
        weak: 'Did NLP projects using transformers.',
        strong:
          'Fine-tuned a small transformer to route 30K support tickets a month into 18 queues (macro F1 0.81 vs 0.64 for keyword rules); first-response time fell 22%.',
      },
      {
        weak: 'Participated in Kaggle competitions.',
        strong:
          'Top 4% of 3,100 teams in a Kaggle forecasting competition; wrote up the validation scheme that stopped leakage from future dates.',
      },
    ],
    resumeTips: [
      'Lead each bullet with the problem and the business result; put the algorithm second.',
      'Give the evaluation: the metric, the baseline you beat, and on what data.',
      'Name tools exactly as the job post does (Python, SQL, PySpark, scikit-learn, PyTorch, AWS SageMaker).',
      'Link GitHub or a write-up for one project end to end: data, baseline, model, evaluation, what you would change.',
      'Freshers: projects, internships and competition ranks first; CGPA in the one-page table CV that campus drives expect.',
      'Every line will be questioned in the project round. Remove any model you cannot explain from the maths up.',
    ],
    channels: [
      {
        name: 'Referrals',
        how: 'Most product-company reports we read (Flipkart DS-2, Swiggy DS-1) came through a referral. Ask a data scientist on the team, not a recruiter, with the role link and one project result.',
      },
      {
        name: 'Hiring challenges and competitions',
        how: 'Company data challenges and Kaggle ranks get freshers past the CV pile. A Meesho DS-1 candidate was invited to interview after winning the Meesho Data Challenge 2024.',
        url: 'https://leetcode.com/discuss/post/6746173/',
      },
      {
        name: 'Campus drives',
        how: 'American Express, analytics firms (Fractal, Tiger Analytics, ZS, Mu Sigma) and bank captives hire data science analysts from campus with a test and two or three interviews.',
      },
      {
        name: 'Career pages and LinkedIn',
        how: 'Filter for “Data Scientist I”, “Associate Data Scientist” or “Analyst, Data Science”, and read the experience line: many “Data Scientist” posts at product companies want 2+ years.',
      },
    ],
    outreach: {
      title: 'A referral ask data scientists answer',
      body: 'Hi [Name], I am applying for [role, link] at [Company].\n\nI built [project], which [result in business terms] using [method]. Write-up: [link].\n\nWould you be open to referring me? Happy to answer any question first.',
      note: 'Send it to a data scientist on that team. One follow-up after 5–6 days, then stop.',
    },
    proofOfWork: {
      title: 'Ship one project that looks like their problem',
      why: 'The case round asks you to design a model for their business. A project on a similar problem, with a baseline and an honest evaluation, gives you a strong answer and a link for the CV.',
      steps: [
        'Pick a problem close to the company: delivery time for a food app, fraud for a fintech, demand for retail, search ranking for e-commerce.',
        'Use a public dataset. Build a simple baseline first, then one better model, and compare them on the same held-out data.',
        'Write half a page: the decision the model supports, the metric, the result vs baseline, and one thing that could go wrong in production.',
        'Practise explaining it in 90 seconds, then answering “why not a simpler model?”.',
      ],
    },
  },
  process: [
    {
      companyType: 'Big Tech (Amazon, Microsoft, Google)',
      rounds: [
        'Amazon (reported Oct 2026): online assessment on SQL, a screen on AI/ML basics, then five onsite interviews: coding, ML breadth, ML depth, behavioural and system design',
        'Amazon behavioural questions follow its Leadership Principles (for example, a conflict with a coworker)',
        'Microsoft DS intern (Mar 2026): online test with 2 problems, then a 45-minute round on statistics, ML, time series and SQL',
        'Google: SQL, Python, ML, statistics and a product case; A/B testing questions come up often',
      ],
    },
    {
      companyType: 'Indian consumer tech (Flipkart, Swiggy, Meesho)',
      rounds: [
        'Swiggy DS-1 (May 2025): coding (Python, pandas, SQL, one DSA problem), ML depth and breadth, problem solving with a director, hiring manager',
        'Meesho DS-1 (Apr 2025): DSA, SQL, statistics and ML basics; two ML depth interviews; an ML breadth case; an overall discussion',
        'Flipkart DS-2: screening, depth in maths modelling, depth in data science (ML system design), a 2-hour coding round, two hiring manager rounds',
        'All three ask a design case close to their business: delivery time, visual search, credit risk, discounts',
      ],
    },
    {
      companyType: 'Analytics firms and bank captives (Fractal, Tiger, American Express)',
      rounds: [
        'Tiger Analytics: coding test (2 Python, 1 SQL, 6 data science MCQs), a technical round, then HR or managerial',
        'Fractal: HR call, a technical interview with a senior data scientist, then a test; recent reports add GenAI and LLM questions',
        'American Express campus: a test and two interviews (a senior analyst, then a VP) with guesstimates, puzzles, a business model and your CV',
        'Expect the project round to go deep on everything you wrote',
      ],
    },
    {
      companyType: 'What candidates reported',
      rounds: [
        'Flipkart DS-2, off-campus via referral: a credit-risk model with no user data, 2 hours of fraud-detection code, and a discount-pricing problem (LeetCode Discuss)',
        'Swiggy DS-1, off-campus via referral (May 2025): Python decorators and multithreading, Stock Buy and Sell, the CLT, CNN output size, and a delivery-time model (LeetCode Discuss)',
        'Meesho DS-1 (Apr 2025): p-values, sampling inside a unit circle, L1 sparsity, MLE vs MAP, and a visual search design (LeetCode Discuss)',
        'Meesho DS-3 (Oct 2026): two LeetCode problems (medium and hard), then why transformers stack many blocks, and a live recommendation problem (PracHub)',
        'Microsoft DS intern, Bengaluru on campus (Mar 2026): a SciPy optimisation question, z and t tests, ANOVA, and two SQL queries (LeetCode Discuss)',
        'Amazon Data Scientist (reported Oct 2026): SQL assessment, an ML screen, then five onsite rounds (Glassdoor)',
      ],
    },
  ],
  pay: {
    title: 'Pay: India by company and the US',
    headline: 'India median ₹29.6 LPA · US median $181,800 (Levels.fyi)',
    intro:
      'On Levels.fyi, the median data scientist in India earns ₹29.6 lakh a year in total pay (900+ salaries; updated Dec 17, 2026), and in the US $181,800 (3,000+ salaries). Levels.fyi leans towards product companies and Big Tech. At the first level, pay runs from ₹24.9 LPA at American Express to ₹41.8 LPA at Amazon across the 14 employers below.',
    tables: [
      {
        region: 'India: all data scientists (Levels.fyi)',
        tab: 'India · median',
        currency: 'INR (₹, lakh per annum, total compensation)',
        rows: [
          { band: '25th percentile', experience: 'Lower quarter of reports', value: '₹18.9 LPA' },
          { band: 'Median', experience: 'Middle report', value: '₹29.6 LPA' },
          { band: '75th percentile', experience: 'Upper quarter of reports', value: '₹43.3 LPA' },
          { band: '90th percentile', experience: 'Top tenth of reports', value: '₹60 LPA' },
        ],
        note: 'All levels together, 900+ salaries reported. Levels.fyi data leans towards product companies, Big Tech and banks; analytics services firms had too few reports for their own pages.',
        sourceLabel: 'Levels.fyi, Data Scientist, India',
        sourceUrl: 'https://www.levels.fyi/t/data-scientist/locations/india',
        asOf: 'Updated Dec 17, 2026',
      },
      {
        region: 'India: first level by company (Levels.fyi)',
        tab: 'India · by company',
        currency: 'INR (₹, lakh per annum, total compensation at the first level)',
        rows: [
          {
            band: 'Amazon, DS I (L4)',
            experience: 'First level',
            value: '₹41.8 LPA',
            url: 'https://www.levels.fyi/companies/amazon/salaries/data-scientist/locations/india',
          },
          {
            band: 'Uber, level 3 (first-year pay)',
            experience: 'First level',
            value: '₹36.5 LPA',
            url: 'https://www.levels.fyi/companies/uber/salaries/data-scientist/locations/india',
          },
          {
            band: 'Goldman Sachs, Analyst',
            experience: 'First level',
            value: '₹36.1 LPA',
            url: 'https://www.levels.fyi/companies/goldman-sachs/salaries/data-scientist/locations/india',
          },
          {
            band: 'PhonePe, first level',
            experience: 'First level',
            value: '₹33.2 LPA',
            url: 'https://www.levels.fyi/companies/phonepe/salaries/data-scientist/locations/india',
          },
          {
            band: 'JPMorgan Chase, Analyst',
            experience: 'First level',
            value: '₹29.6 LPA',
            url: 'https://www.levels.fyi/companies/jpmorgan-chase/salaries/data-scientist/locations/india',
          },
          {
            band: 'Meesho, Data Scientist I',
            experience: 'First level',
            value: '₹28.6 LPA',
            url: 'https://www.levels.fyi/companies/meesho/salaries/data-scientist/locations/india',
          },
          {
            band: 'Flipkart, Associate Data Scientist',
            experience: 'First level',
            value: '₹27.8 LPA',
            url: 'https://www.levels.fyi/companies/flipkart/salaries/data-scientist/locations/india',
          },
          {
            band: 'Visa, L3',
            experience: 'First level',
            value: '₹26.7 LPA',
            url: 'https://www.levels.fyi/companies/visa/salaries/data-scientist/locations/india',
          },
          {
            band: 'Mastercard, L9',
            experience: 'First level',
            value: '₹26.1 LPA',
            url: 'https://www.levels.fyi/companies/mastercard/salaries/data-scientist/locations/india',
          },
          {
            band: 'Myntra, Data Scientist',
            experience: 'First level',
            value: '₹25.9 LPA',
            url: 'https://www.levels.fyi/companies/myntra/salaries/data-scientist/locations/india',
          },
          {
            band: 'Swiggy, L6 (DS I)',
            experience: 'First level',
            value: '₹25.7 LPA',
            url: 'https://www.levels.fyi/companies/swiggy/salaries/data-scientist/locations/india',
          },
          {
            band: 'Microsoft, level 59',
            experience: 'First level',
            value: '₹25.5 LPA',
            url: 'https://www.levels.fyi/companies/microsoft/salaries/data-scientist/locations/india',
          },
          {
            band: 'Google, L3 (first-year pay)',
            experience: 'First level',
            value: '₹25.3 LPA',
            url: 'https://www.levels.fyi/companies/google/salaries/data-scientist/locations/india',
          },
          {
            band: 'American Express, Band 30',
            experience: 'First level',
            value: '₹24.9 LPA',
            url: 'https://www.levels.fyi/companies/american-express/salaries/data-scientist/locations/india',
          },
        ],
        note: 'Average total pay at each company’s first data scientist level on Levels.fyi, read 18 Dec 2026 (company pages updated between Apr and Dec 2026). Google and Uber pages report first-year pay (with sign-on and first-year stock), the others an average year. Adobe is left out because its first level sits above its own median. Analytics firms (Fractal, Tiger Analytics, ZS, Mu Sigma) did not have enough reports.',
        sourceLabel: 'Levels.fyi company pages',
        sourceUrl: 'https://www.levels.fyi/t/data-scientist/locations/india',
        asOf: 'Read Dec 18, 2026',
      },
      {
        region: 'United States',
        tab: 'US',
        currency: 'USD per year',
        rows: [
          { band: 'Median total pay (Levels.fyi)', experience: 'All levels', value: '$181,800' },
          {
            band: 'Median wage (BLS)',
            experience: 'All data scientists, May 2025',
            value: '$120,230',
          },
        ],
        note: 'Levels.fyi counts total pay (base, stock and bonus) from 3,000+ reports that lean towards tech companies. The Bureau of Labor Statistics counts wages of all about 275,600 US data scientists in 2025, and projects 35% job growth from 2025 to 2035.',
        sourceLabel: 'Levels.fyi, Data Scientist, US; BLS',
        sourceUrl: 'https://www.bls.gov/ooh/math/data-scientists.htm',
        asOf: 'Levels.fyi updated Dec 17, 2026; BLS page modified Nov 30, 2026',
      },
    ],
  },
  hiring: {
    title: 'Where people started Data Scientist jobs in India, 2025–26',
    segments: true,
    intro:
      '19,659 people in India started a strict “Data Scientist” title in the last 670 days, against 22,436 in the US. 9,087 of them (46%) joined companies of more than 5,000 people, the Big Tech, bank and IT-services giants; 4,054 joined companies of 200 or fewer.',
    companies: [
      { name: '200 people or fewer', count: 4054, segment: 'Startups and small firms' },
      { name: '201–1,000 people', count: 2898, segment: 'Scale-ups and analytics firms' },
      { name: '1,001–5,000 people', count: 3527, segment: 'Large companies' },
      { name: 'Over 5,000 people', count: 9087, segment: 'Big Tech, banks, IT services' },
    ],
    method:
      'Counted in Apollo.io (free people search, no credits): people located in India whose current title strictly matches “Data Scientist”, who started it in the last 670 days, split by employer headcount. 19,566 of 19,659 had a known company size. “Senior Data Scientist”, “Applied Scientist”, “ML Engineer” and other titles are not included, and the count includes people changing jobs, not only freshers.',
    sourceLabel: 'Apollo.io people data',
    asOf: 'Dec 18, 2026',
  },
  questionGroups: [
    {
      id: 'stats',
      title: 'Statistics, probability and experiments',
      blurb:
        'Every loop we found tests this, usually first. Explain in plain words before you write a formula, and say what decision the test supports.',
      questions: [
        {
          q: 'What is a p-value? Explain it in easy words. (Asked at American Express, per Glassdoor)',
          answer:
            'A p-value is the probability of seeing a result at least as extreme as yours if there were really no effect.\n\nExample: we test a new checkout page and conversion goes up 1.5%. If the p-value is 0.03, it means: if the new page truly did nothing, we would see a lift this big or bigger only about 3% of the time by chance. That is rare enough that, at the usual 5% cut-off, we reject “no effect”.\n\nWhat it is not: it is not the probability that the new page works, and it says nothing about how big or useful the effect is. Always report the effect size and its confidence interval with it.',
          lookFor:
            'A correct plain-language definition, the “if there were no effect” condition, and the two common misreadings.',
          criteria: [
            'Defines it under the null hypothesis',
            'Uses a concrete example',
            'Says it is not P(hypothesis is true)',
            'Pairs it with effect size or a confidence interval',
          ],
          source: {
            label: 'Glassdoor, American Express Data Scientist',
            url: 'https://www.glassdoor.co.in/Interview/American-Express-Interview-E35-RVW102573068.htm',
          },
          round: 'Technical',
        },
        {
          q: 'If you fail to reject the null hypothesis, does that mean you accept the alternative? (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'No, and you do not “accept” the null either.\n\nFailing to reject the null only means the data are not strong enough to rule out “no effect” at your significance level. The effect might be zero, or it might be real but too small for your sample to detect.\n\nWhat to say next: check the test’s power. If the test was powered to detect a 2% lift and the confidence interval is −0.5% to +0.8%, you can say any effect is probably smaller than 1%, which is a useful business answer. If the interval is wide, the honest answer is “we do not know yet; we need more data”.',
          lookFor:
            'The asymmetry of hypothesis testing, and power or confidence intervals as the way to say something useful.',
          criteria: [
            'Says neither hypothesis is “accepted”',
            'Explains absence of evidence vs evidence of absence',
            'Brings in power or sample size',
            'Uses the confidence interval to bound the effect',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 1: DSA, SQL, stats',
        },
        {
          q: 'Explain the central limit theorem, and why the standard error of the mean is σ/√n. (Asked at Swiggy, DS-1, per LeetCode Discuss)',
          answer:
            'The central limit theorem says that if you take many samples of size n from almost any population with a finite variance, the sample means are approximately normally distributed, centred on the true mean, once n is reasonably large.\n\nWhy σ/√n: the variance of a sum of n independent values is nσ². The mean is that sum divided by n, so its variance is nσ²/n² = σ²/n, and its standard deviation is σ/√n.\n\nWhy it matters: it is why we can build confidence intervals and run t-tests on averages such as order value or delivery time, even when the raw data are skewed. It also tells you that halving the error needs four times the sample.',
          lookFor: 'A correct statement, the variance derivation, and a practical consequence.',
          criteria: [
            'States the CLT with its conditions',
            'Derives Var(mean) = σ²/n',
            'Links it to confidence intervals or tests',
            'Notes the √n cost of more precision',
          ],
          source: {
            label: 'LeetCode Discuss, Swiggy Data Scientist 1',
            url: 'https://leetcode.com/discuss/interview-experience/6740564',
          },
          reportedAt: 'May 2025',
          round: 'ML depth/breadth',
        },
        {
          q: 'What are Type I and Type II errors? (Asked at Swiggy, DS-1, per LeetCode Discuss)',
          answer:
            'A Type I error is a false positive: you conclude there is an effect when there is none. Its rate is α, the significance level, often 5%.\n\nA Type II error is a false negative: you miss an effect that is really there. Its rate is β, and power is 1 − β.\n\nBusiness version: in an A/B test, a Type I error means shipping a change that does nothing; a Type II error means killing a change that would have helped. In fraud detection, a false positive blocks a good customer, a false negative lets fraud through. Which one is worse decides your threshold.',
          lookFor: 'Both definitions, the link to α and power, and a business trade-off.',
          criteria: [
            'False positive vs false negative',
            'Links to α and power (1 − β)',
            'Gives a business example of each',
            'Says the costs decide the threshold',
          ],
          source: {
            label: 'LeetCode Discuss, Swiggy Data Scientist 1',
            url: 'https://leetcode.com/discuss/interview-experience/6740564',
          },
          reportedAt: 'May 2025',
          round: 'ML depth/breadth',
        },
        {
          q: 'When would you use a z-test, a t-test or ANOVA? (Asked at Microsoft, Data Science Intern, per LeetCode Discuss)',
          answer:
            'All three compare means; they differ in what you know and how many groups you have.\n\nz-test: comparing a mean (or a proportion, like conversion rate) when the population variance is known or the sample is large. Most A/B tests on conversion use a z-test for two proportions.\n\nt-test: comparing one or two means when the variance is estimated from a small sample. Use Welch’s t-test when the two groups have different variances.\n\nANOVA: comparing three or more group means at once, for example three price points. It tells you whether any group differs; follow it with pairwise tests corrected for multiple comparisons.',
          lookFor:
            'The distinguishing conditions, a real use for each, and the follow-up after ANOVA.',
          criteria: [
            'z: known variance or large n, proportions',
            't: estimated variance, small samples, Welch',
            'ANOVA: three or more groups',
            'Mentions post-hoc tests or multiple comparisons',
          ],
          source: {
            label: 'LeetCode Discuss, Microsoft Data Science Intern, Bangalore',
            url: 'https://leetcode.com/discuss/post/7733706/microsoft-data-science-intern-interview-ns2k4/',
          },
          reportedAt: 'Mar 2026',
          round: 'Technical (45 min)',
        },
        {
          q: 'How would you interpret A/B testing results? (Asked at Amazon, Data Scientist Intern, per Glassdoor)',
          answer:
            'I read the result in five checks before saying “ship it”.\n\n1. Was the test healthy? Sample ratio close to the planned split, no bugs in logging, ran full weeks.\n2. Primary metric: the lift, its confidence interval and the p-value. Is the whole interval above zero, and is the lower end still worth it?\n3. Guardrails: did anything get worse (cancellations, latency, support tickets)?\n4. Segments, carefully: new vs returning users, Android vs iOS, but treat segment findings as ideas for the next test, not conclusions.\n5. Novelty: does the effect shrink over time?\n\nThen give a recommendation: ship, do not ship, or extend the test, with the expected impact in business terms.',
          lookFor:
            'A structured read: validity, effect size with uncertainty, guardrails, and a decision.',
          criteria: [
            'Checks sample ratio and data quality',
            'Reads the confidence interval, not only p',
            'Checks guardrail metrics',
            'Ends with a clear recommendation',
          ],
          source: {
            label: 'Glassdoor, Amazon Data Scientist Intern',
            url: 'https://www.glassdoor.co.uk/Interview/Amazon-Interview-E6036-RVW102241173.htm',
          },
          round: 'Technical',
        },
        {
          q: 'Explain CUPED for variance reduction. (Asked at Uber, Senior Data Scientist, per Glassdoor)',
          answer:
            'CUPED (Controlled-experiment Using Pre-Experiment Data) makes A/B tests more precise by using each user’s behaviour from before the test.\n\nIdea: much of the variation in, say, trips per week is just that some users ride a lot and some rarely. That variation exists before the test starts. CUPED adjusts each user’s metric: Y_adj = Y − θ(X − mean(X)), where X is the same metric before the test and θ = cov(X, Y)/var(X).\n\nThe adjusted metric has the same expected treatment effect but lower variance, by a factor of about 1 − ρ², where ρ is the correlation between X and Y. With ρ = 0.7 you cut variance about in half, so you need roughly half the sample or time.\n\nCaveat: X must be measured before treatment, or you can bias the result.',
          lookFor:
            'The intuition, the adjustment formula, why it stays unbiased, and the size of the gain.',
          criteria: [
            'Uses pre-period data as a covariate',
            'Gives Y − θ(X − mean X) with θ',
            'Explains the 1 − ρ² variance reduction',
            'Warns that X must be pre-treatment',
          ],
          source: {
            label: 'Glassdoor, Uber Senior Data Scientist',
            url: 'https://www.glassdoor.com/Interview/Uber-Interview-E575263-RVW76521260.htm',
          },
          round: 'Onsite',
        },
        {
          q: 'What is the difference between Pearson correlation and Spearman rank correlation? (Asked at Amazon, Data Scientist Intern, per Glassdoor)',
          answer:
            'Pearson measures the strength of a linear relationship between two variables, using their actual values. It is sensitive to outliers and assumes the relationship is roughly a straight line.\n\nSpearman is Pearson computed on the ranks. It measures any monotonic relationship (always going up or always going down, not necessarily in a straight line) and is robust to outliers.\n\nExample: delivery distance vs delivery time may rise in a curve and have a few extreme cases; Spearman will show the strong relationship more reliably. Neither one shows causation.',
          lookFor: 'Linear vs monotonic, values vs ranks, outlier sensitivity, and a use case.',
          criteria: [
            'Pearson: linear, on values',
            'Spearman: monotonic, on ranks',
            'Notes outlier sensitivity',
            'Gives an example where they differ',
          ],
          source: {
            label: 'Glassdoor, Amazon Data Scientist Intern',
            url: 'https://www.glassdoor.co.uk/Interview/Amazon-Interview-E6036-RVW103632729.htm',
          },
          reportedAt: 'Mar 2025',
          round: 'Technical',
        },
        {
          q: 'How do you sample points uniformly inside a unit circle using only Uniform[0, 1]? (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'Two correct ways.\n\nRejection sampling: draw x and y from Uniform(−1, 1) (that is 2u − 1), keep the point if x² + y² ≤ 1, otherwise draw again. You keep π/4 ≈ 78.5% of points, so it is simple and fast.\n\nPolar method: draw θ = 2πu₁ and r = √u₂. The square root matters: area grows with r², so using r = u₂ directly would crowd points near the centre.\n\nMention the trap: the naive polar method without the square root is the common wrong answer, and you can show why with the area argument.',
          lookFor: 'A working method, the √u correction, and the reason for it.',
          criteria: [
            'Gives rejection sampling with the acceptance rate',
            'Or the polar method with r = √u',
            'Explains why √ is needed (area ∝ r²)',
            'Names the common mistake',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 1: DSA, SQL, stats',
        },
        {
          q: 'Simulate N throws of a biased die without using numpy. (Asked at Walmart Global Tech, per Glassdoor)',
          answer:
            'Use inverse transform sampling with the cumulative probabilities.\n\n```python\nimport random\n\ndef biased_die(probs, n):\n    # probs: 6 probabilities that sum to 1\n    cum, total = [], 0.0\n    for p in probs:\n        total += p\n        cum.append(total)\n    out = []\n    for _ in range(n):\n        u = random.random()\n        for face, c in enumerate(cum, start=1):\n            if u <= c:\n                out.append(face)\n                break\n        else:\n            out.append(6)  # guards against rounding\n    return out\n```\n\nThen check it: count each face over a large N and compare frequencies with probs. For speed with many faces, binary-search the cumulative list (bisect) for O(log k) per throw.',
          lookFor:
            'The cumulative-probability method, clean code, a check, and an efficiency note.',
          criteria: [
            'Builds cumulative probabilities',
            'Maps a uniform draw to a face',
            'Handles rounding at the end',
            'Validates frequencies or mentions bisect',
          ],
          source: {
            label: 'Glassdoor, Walmart Global Tech Data Scientist',
            url: 'https://www.glassdoor.com/Interview/Walmart-Global-Tech-Interview-E3293060-RVW89355450.htm',
          },
          round: 'Technical',
        },
      ],
    },
    {
      id: 'ml',
      title: 'Machine learning depth',
      blurb:
        'Expect “why” after every answer. Know the maths behind the models on your CV, and connect each concept to a decision you would make on a real project.',
      questions: [
        {
          q: 'What are the assumptions of linear regression? (Asked at Amazon, Data Scientist Intern, per Glassdoor)',
          answer:
            'Five, and what to do if each breaks.\n\n1. Linearity: the expected target is linear in the features. Check residuals vs fitted; fix with transforms or interaction terms.\n2. Independent errors: no autocorrelation (a problem in time series). Check Durbin-Watson; use time-series models.\n3. Constant variance of errors (homoscedasticity). A funnel in the residual plot means trouble; use log transforms or robust standard errors.\n4. Normal errors, mainly for small-sample inference. Check a Q-Q plot.\n5. No perfect multicollinearity. Check VIF; drop or combine features, or use ridge.\n\nPoint to make: for prediction, violations matter less; for explaining coefficients, they matter a lot.',
          lookFor:
            'All assumptions, a diagnostic for each, a fix for each, and prediction vs inference.',
          criteria: [
            'Lists linearity, independence, constant variance, normality, multicollinearity',
            'Names a check for each',
            'Gives a fix for at least three',
            'Separates prediction from inference',
          ],
          source: {
            label: 'Glassdoor, Amazon Data Scientist Intern',
            url: 'https://www.glassdoor.co.uk/Interview/Amazon-Interview-E6036-RVW103632729.htm',
          },
          reportedAt: 'Mar 2025',
          round: 'Technical',
        },
        {
          q: 'Bias in regressions: how would you resolve them? (Asked at Amazon, Data Scientist, per Glassdoor)',
          answer:
            'Clarify which bias, because the candidate report is short and there are three common meanings.\n\nOmitted variable bias: a missing variable drives both a feature and the target (for example, city size affects both marketing spend and sales). Fix: add the variable, use fixed effects, or use an experiment or instrumental variable.\n\nSelection bias: the data are not representative (you only see customers who were approved for a loan). Fix: collect a random holdout, reweight, or model the selection.\n\nHigh bias as in underfitting: the model is too simple. Fix: add features, interactions or a more flexible model, and check validation error.\n\nEnd with how you would detect it: compare with a holdout or an experiment.',
          lookFor: 'Clarifying the term, causal vs statistical bias, and concrete fixes.',
          criteria: [
            'Asks which kind of bias is meant',
            'Explains omitted variable bias with an example',
            'Covers selection bias',
            'Separates it from underfitting bias',
          ],
          source: {
            label: 'Glassdoor, Amazon Data Scientist',
            url: 'https://www.glassdoor.com/Interview/Amazon-Interview-E6036-RVW99272421.htm',
          },
          reportedAt: 'May 2026',
          round: 'Technical',
        },
        {
          q: 'Explain the bias-variance trade-off, and why L1 regularisation produces sparse models. (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'Expected error splits into bias² + variance + noise. A simple model misses the pattern (high bias); a very flexible one learns the noise in its training set (high variance). You pick complexity where validation error is lowest.\n\nRegularisation adds a penalty to reduce variance. L2 (ridge) adds λΣw² and shrinks all weights smoothly. L1 (lasso) adds λΣ|w|.\n\nWhy L1 gives zeros: the L1 penalty has a constant slope (λ) all the way to zero, so a small weight is pushed exactly to zero unless its feature reduces the loss by more than λ. Geometrically, the L1 constraint is a diamond with corners on the axes, and the loss contours usually touch it at a corner, where some weights are zero. L2’s slope shrinks near zero, so weights get small but rarely exactly zero.',
          lookFor: 'The decomposition, the penalty forms, and a correct reason for sparsity.',
          criteria: [
            'Defines bias, variance and noise',
            'Writes L1 and L2 penalties',
            'Explains sparsity via constant gradient or the diamond',
            'Says when to prefer each',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 2: ML depth',
        },
        {
          q: 'Training loss keeps falling but validation loss stagnates on a large dataset. How do you address it? (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'First rule out a data problem, then treat it as overfitting.\n\nCheck the data: is the validation set from the same distribution (same time period, same users)? Is there leakage in training only? Are labels noisy in one split?\n\nIf the split is fine, it is overfitting: add regularisation (weight decay, dropout), use early stopping on validation loss, augment data, or reduce model capacity.\n\nIf validation loss is flat from the start, the model may not generalise at all: check the learning rate, look at errors by segment, and compare with a simple baseline.\n\nSay how you would decide: plot both curves, check performance by segment, and try one change at a time.',
          lookFor:
            'Ruling out distribution shift and leakage before the standard overfitting fixes.',
          criteria: [
            'Checks the validation split and leakage first',
            'Names regularisation and early stopping',
            'Mentions capacity or augmentation',
            'Proposes a one-change-at-a-time plan',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 1: DSA, SQL, stats',
        },
        {
          q: 'With class imbalance, when do you use ROC-AUC and when PR-AUC? (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'ROC-AUC plots true positive rate against false positive rate. When negatives vastly outnumber positives (fraud at 0.5%), a large number of false positives is still a small false positive rate, so ROC-AUC can look excellent while precision is poor.\n\nPR-AUC plots precision against recall, so it shows directly how many of your flagged cases are real. Use it when the positive class is rare and you care about acting on the flags.\n\nIn practice: report PR-AUC for rare-event problems, then choose a threshold from the business cost (for example, reviewers can check 500 cases a day) and report precision and recall at that point.',
          lookFor: 'Why ROC-AUC flatters rare-event models, and a threshold choice tied to cost.',
          criteria: [
            'Defines both curves',
            'Explains why ROC can mislead with imbalance',
            'Prefers PR-AUC for rare positives',
            'Picks an operating threshold from business cost',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 2: ML depth',
        },
        {
          q: 'Derive the loss function of logistic regression (binary cross-entropy). (Asked at Flipkart, DS-2, per LeetCode Discuss)',
          answer:
            'Model: p = σ(wᵀx) = 1 / (1 + e^(−wᵀx)), the probability that y = 1.\n\nEach label is a Bernoulli outcome: P(y | x) = p^y (1 − p)^(1 − y).\n\nFor n independent examples the likelihood is the product of these. Take the log and negate it to get a loss to minimise:\n\nL(w) = −Σ [ y log p + (1 − y) log(1 − p) ]\n\nThat is binary cross-entropy. Its gradient is simply Σ (p − y) x, which is why logistic regression trains well with gradient descent, and the loss is convex, so there is one minimum.\n\nAdd L2 regularisation: + λ‖w‖². From a Bayesian view, that is a Gaussian prior on w (MAP estimation).',
          lookFor:
            'Bernoulli likelihood, the log step, the final loss, the gradient, and the regularisation link.',
          criteria: [
            'Starts from the Bernoulli likelihood',
            'Takes the negative log-likelihood',
            'Gives the gradient (p − y)x',
            'Links L2 to a Gaussian prior',
          ],
          source: {
            label: 'LeetCode Discuss, Flipkart Data Scientist 2',
            url: 'https://leetcode.com/discuss/post/6740402/flipkart-data-scientist-2-interview-by-a-is2i/',
          },
          round: 'Depth in maths modelling',
        },
        {
          q: 'What happens if you apply a regression algorithm to a classification problem? (Asked at American Express, per Glassdoor)',
          answer:
            'Say you fit linear regression to a 0/1 target (the “linear probability model”).\n\nProblems: predictions can fall below 0 or above 1, so they are not probabilities; errors are not normal and their variance depends on x; and a few extreme x values can tilt the line and move the 0.5 threshold, misclassifying many points.\n\nIt can still work as a rough ranking, and economists sometimes use it for easy interpretation. But logistic regression (or any proper classifier) gives calibrated probabilities and a better decision boundary, which matters when you set a threshold for approvals or fraud checks.',
          lookFor:
            'Concrete failure modes and the fix, with a fair note on when it is used anyway.',
          criteria: [
            'Predictions outside [0, 1]',
            'Sensitivity to outliers moving the boundary',
            'Recommends logistic regression',
            'Mentions calibration for thresholds',
          ],
          source: {
            label: 'Glassdoor, American Express Analyst Data Science',
            url: 'https://www.glassdoor.co.in/Interview/American-Express-Interview-E35-RVW82764632.htm',
          },
          round: 'Technical',
        },
        {
          q: 'How would you handle a variable with more than 80% missing values? (Asked at American Express, per Glassdoor)',
          answer:
            'First ask why it is missing, because the missingness itself may be the signal.\n\n1. Understand the cause: was the field added recently, only asked of some customers, or empty because the event never happened (no previous loan)?\n2. If missing means “none”, encode it that way and keep a missing flag.\n3. If it is informative, keep a binary “is missing” feature; for a credit model it can be one of the strongest features.\n4. If it is random noise and the 20% present adds little, drop it. Test both versions on validation data.\n5. Avoid filling 80% with a mean or a model guess: you invent most of the column.\n\nTree models like XGBoost can handle missing values natively, which helps.',
          lookFor: 'Investigating the cause, the missing-indicator idea, and testing the choice.',
          criteria: [
            'Asks why values are missing',
            'Uses a missing-indicator feature',
            'Avoids heavy imputation',
            'Validates keep vs drop',
          ],
          source: {
            label: 'Glassdoor, American Express Data Scientist',
            url: 'https://www.glassdoor.co.in/Interview/American-Express-Interview-E35-RVW87194312.htm',
          },
          round: 'Technical',
        },
        {
          q: 'Explain bagging and boosting, and how random forest works. (Asked at Walmart, per Glassdoor)',
          answer:
            'Both combine many weak models; they differ in how.\n\nBagging (bootstrap aggregating): train many models in parallel, each on a bootstrap sample of the data, then average (regression) or vote (classification). It mainly reduces variance.\n\nRandom forest = bagging of decision trees plus a twist: at each split, each tree only considers a random subset of features. That makes the trees less alike, so averaging them reduces variance more.\n\nBoosting: train models one after another, each focusing on the errors of the previous ones (gradient boosting fits the residuals, or gradients of the loss). It mainly reduces bias, can overfit if you run too many rounds, and needs a learning rate and early stopping.\n\nRule of thumb: random forest is a strong, low-tuning baseline; gradient boosting (XGBoost, LightGBM) usually wins on tabular data after tuning.',
          lookFor:
            'Parallel vs sequential, variance vs bias, the random-feature step, and when to use which.',
          criteria: [
            'Bagging: bootstrap samples, averaged, reduces variance',
            'Random forest adds random feature subsets',
            'Boosting: sequential, fits errors, reduces bias',
            'Practical choice between them',
          ],
          source: {
            label: 'Glassdoor, Walmart Data Scientist',
            url: 'https://www.glassdoor.ca/Interview/Walmart-Interview-E715-RVW25599831.htm',
          },
          round: 'Technical',
        },
        {
          q: 'How do you deal with high dimensionality? (Asked at Amazon, Data Science Intern, per Glassdoor)',
          answer:
            'Start with why it hurts: with many features and few rows, models overfit, distances become less meaningful, and training slows.\n\nOptions, roughly in order:\n1. Remove junk: constant or near-constant features, duplicates, and leaky features.\n2. Feature selection: filter by correlation with the target or mutual information; use L1 regularisation or tree importances to keep the useful ones.\n3. Dimensionality reduction: PCA for dense numeric data; truncated SVD for sparse text; embeddings for categories with many levels.\n4. Regularise the model and validate carefully with cross-validation.\n\nState the trade-off: PCA components are hard to explain to a business team, so for credit or pricing models I would prefer selection over projection.',
          lookFor:
            'The problem stated, a sensible sequence of fixes, and the interpretability trade-off.',
          criteria: [
            'Explains why high dimensions hurt',
            'Feature selection methods',
            'PCA or SVD for reduction',
            'Interpretability trade-off',
          ],
          source: {
            label: 'Glassdoor, Amazon Data Science Intern',
            url: 'https://www.glassdoor.co.uk/Interview/Amazon-Interview-E6036-RVW101894506.htm',
          },
          reportedAt: 'Mar 2025',
          round: 'Technical',
        },
        {
          q: 'Explain the maths behind XGBoost. (Asked at Fractal, Senior Data Scientist, per Glassdoor)',
          answer:
            'XGBoost is gradient boosting with a regularised objective and a second-order approximation.\n\nObjective at round t: Σ loss(yᵢ, ŷᵢ + f_t(xᵢ)) + Ω(f_t), where f_t is the new tree and Ω = γT + ½λΣw² penalises the number of leaves T and the leaf weights w.\n\nIt approximates the loss with a second-order Taylor expansion using the gradient gᵢ and Hessian hᵢ for each example. For a fixed tree structure, the best weight for leaf j is w_j = −G_j / (H_j + λ), where G and H are the sums of g and h in that leaf.\n\nA split is scored by the gain: ½[G_L²/(H_L+λ) + G_R²/(H_R+λ) − (G_L+G_R)²/(H_L+H_R+λ)] − γ. It only splits when the gain is positive.\n\nOn top: a learning rate (shrinkage), row and column subsampling, and a default direction for missing values.',
          lookFor:
            'The regularised objective, the second-order expansion, the leaf-weight and gain formulas.',
          criteria: [
            'Regularised objective with γ and λ',
            'Second-order Taylor with g and h',
            'Optimal leaf weight −G/(H+λ)',
            'Split gain formula and the role of γ',
          ],
          source: {
            label: 'Glassdoor, Fractal Senior Data Scientist',
            url: 'https://www.glassdoor.co.uk/Interview/Fractal-Interview-E270403-RVW41802199.htm',
          },
          round: 'Technical',
        },
        {
          q: 'MLE vs MAP estimation, and how cross-entropy relates to KL divergence. (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'MLE picks the parameters that make the observed data most likely: argmax P(data | θ).\n\nMAP adds a prior: argmax P(data | θ) P(θ). With a Gaussian prior on weights, MAP is MLE plus L2 regularisation; with a Laplace prior, it is L1. With lots of data the two converge.\n\nCross-entropy and KL: for a true distribution p and model q, H(p, q) = H(p) + KL(p ‖ q). The entropy H(p) of the true labels does not depend on the model, so minimising cross-entropy is the same as minimising the KL divergence from the true distribution to your model. That is also the same as maximising the likelihood, which ties the two halves of the question together.',
          lookFor:
            'Correct definitions, the prior-regularisation link, and the decomposition H(p,q) = H(p) + KL.',
          criteria: [
            'MLE vs MAP definitions',
            'Gaussian prior = L2, Laplace = L1',
            'H(p,q) = H(p) + KL(p‖q)',
            'Connects cross-entropy to MLE',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 2: ML depth',
        },
        {
          q: 'What happens if all the weights of a neural network are initialised to the same value? (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'Every neuron in a layer computes the same output, gets the same gradient and gets the same update. They stay identical forever, so a layer of 512 neurons behaves like one neuron. This is the symmetry problem.\n\nIf they are all zero, with ReLU or tanh the gradients through the hidden layers are zero too, and nothing learns.\n\nFix: random initialisation that breaks symmetry and keeps activations at a stable scale: Xavier/Glorot for tanh or sigmoid, He initialisation for ReLU. Biases can start at zero.',
          lookFor: 'The symmetry argument and the standard initialisations.',
          criteria: [
            'Identical outputs and gradients',
            'Layer collapses to one effective neuron',
            'Random initialisation breaks symmetry',
            'Names Xavier or He',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 2: ML depth',
        },
        {
          q: 'Why do Transformers use many stacked blocks instead of one block with more attention heads? (Asked at Meesho, DS-3, per PracHub)',
          answer:
            'Heads and blocks add different things.\n\nMore heads in one block add width: more ways to look at the same input in parallel (one head tracks syntax, another position). But one block can only do one round of attention plus one feed-forward step.\n\nMore blocks add depth: each block builds on the previous block’s output, so later layers can combine features into more abstract ones (tokens, then phrases, then relations between ideas). Some patterns need several steps of composition that a single wide layer cannot represent efficiently.\n\nThere is also a practical limit: splitting a fixed model width into more heads makes each head smaller. Depth with residual connections and layer norm scales better, which is why models grow mainly in layers and width together, not heads alone.',
          lookFor: 'Width vs depth, composition across layers, and the head-size trade-off.',
          criteria: [
            'Heads = parallel views within one step',
            'Blocks = sequential composition',
            'Mentions the fixed width split across heads',
            'Mentions residuals or normalisation enabling depth',
          ],
          source: {
            label: 'PracHub, Meesho Data Scientist 3',
            url: 'https://prachub.com/interview-experiences/two-data-science-rounds-on-coding-statistics-and-ml-depth-36673',
          },
          reportedAt: 'Oct 2026',
          round: 'ML depth',
        },
        {
          q: 'What is the difference between RAG and agentic RAG, and how would you evaluate and improve a deployed model or agent? (Asked at Fractal, Senior Data Scientist, per Glassdoor)',
          answer:
            'RAG (retrieval-augmented generation): for each question, retrieve relevant documents once (vector or keyword search), put them in the prompt, and generate an answer.\n\nAgentic RAG: the model decides what to do in a loop: rewrite the query, pick which source or tool to search, read results, search again if needed, then answer. More flexible, but slower, costlier and harder to test.\n\nEvaluating a deployed system:\n1. A fixed test set of real questions with expected answers or sources.\n2. Separate scores for retrieval (did we fetch the right passage?) and generation (is the answer faithful to the passage and correct?).\n3. Production signals: user feedback, escalations, cost and latency per answer.\n4. Improve the weakest stage first: chunking or re-ranking for retrieval, prompts or a better model for generation, then re-run the same test set before shipping.',
          lookFor:
            'A clear distinction, and an evaluation split by retrieval vs generation with a fixed test set.',
          criteria: [
            'Defines RAG and agentic RAG correctly',
            'Names the cost of agentic loops',
            'Separates retrieval and generation metrics',
            'Uses a fixed test set before and after changes',
          ],
          source: {
            label: 'Glassdoor, Fractal Senior Data Scientist',
            url: 'https://www.glassdoor.co.in/Interview/Fractal-Interview-E270403-RVW47702723.htm',
          },
          reportedAt: 'Oct 2025',
          round: 'Technical',
        },
      ],
    },
    {
      id: 'coding',
      title: 'Coding: Python, SQL and data structures',
      blurb:
        'Data science coding rounds are easier than software engineering ones, but they are timed and knockout. Expect one or two easy-to-medium DSA problems, pandas, and SQL.',
      questions: [
        {
          q: 'Given each person’s birth and death year, find the year with the maximum population. (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'Use a difference array (a sweep over years).\n\nFor each person, add +1 at the birth year and −1 at the death year (or death + 1 if they count as alive in their death year: ask). Then walk through the years in order keeping a running sum; the year with the highest running sum is the answer.\n\n```python\ndef max_population_year(logs, start=1950, end=2050):\n    delta = [0] * (end - start + 2)\n    for b, d in logs:\n        delta[b - start] += 1\n        delta[d - start] -= 1   # alive in [b, d)\n    best_year, best, cur = start, 0, 0\n    for i, x in enumerate(delta):\n        cur += x\n        if cur > best:\n            best, best_year = cur, start + i\n    return best_year\n```\n\nO(n + Y) time. Clarify ties (earliest year) and the death-year rule first. Practise it: LeetCode 1854.',
          lookFor: 'Clarifying the inclusive/exclusive rule, the sweep idea, and complexity.',
          criteria: [
            'Asks whether the death year counts',
            'Uses +1/−1 events and a running sum',
            'Handles ties',
            'States O(n + years)',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 1: DSA, SQL, stats',
        },
        {
          q: 'Python: functions, try-except, decorators and multithreading; a pandas groupby; a SQL subquery; then “Stocks Buy and Sell”. (Asked at Swiggy, DS-1, per LeetCode Discuss)',
          answer:
            'Prepare each part with one small example you can write from memory.\n\nDecorator: a function that wraps another, for example timing a function:\n```python\nimport time, functools\ndef timed(f):\n    @functools.wraps(f)\n    def wrap(*a, **k):\n        t = time.time(); r = f(*a, **k)\n        print(f.__name__, time.time() - t); return r\n    return wrap\n```\n\nMultithreading: threads help with waiting on I/O (API calls, files); for CPU-heavy work in Python, the GIL means you use multiprocessing instead.\n\npandas: df.groupby("city")["order_value"].agg(["mean", "count"]).\n\nSQL subquery: customers whose spend is above average: SELECT customer_id FROM orders GROUP BY customer_id HAVING SUM(amount) > (SELECT AVG(total) FROM (SELECT SUM(amount) total FROM orders GROUP BY customer_id) t);\n\nBest Time to Buy and Sell Stock (one trade): track the lowest price so far and the best profit; O(n). Explain your approach as you go: the report says the interviewer asked for it throughout.',
          lookFor:
            'Working Python fundamentals, the GIL point, clean pandas and SQL, and an O(n) stock solution.',
          criteria: [
            'Writes a correct decorator',
            'Knows threads vs processes (GIL)',
            'Correct groupby and subquery',
            'O(n) min-so-far solution, explained aloud',
          ],
          source: {
            label: 'LeetCode Discuss, Swiggy Data Scientist 1',
            url: 'https://leetcode.com/discuss/interview-experience/6740564',
          },
          reportedAt: 'May 2025',
          round: 'Coding',
        },
        {
          q: 'SQL on Student, Department and Events tables: the average marks of each department, and how many students attended each event. (Asked at Microsoft, Data Science Intern, per LeetCode Discuss)',
          answer:
            'Assume Student(id, name, dept_id, marks), Department(id, name) and an attendance table Events(event_id, event_name, student_id). Confirm the schema first; the report gives only the table names.\n\n```sql\n-- 1. Average marks per department (keep departments with no students)\nSELECT d.name, AVG(s.marks) AS avg_marks\nFROM Department d\nLEFT JOIN Student s ON s.dept_id = d.id\nGROUP BY d.name;\n\n-- 2. Students per event (count each student once)\nSELECT e.event_name, COUNT(DISTINCT e.student_id) AS attendees\nFROM Events e\nGROUP BY e.event_name;\n```\n\nSay why: LEFT JOIN so empty departments still appear (with NULL average), COUNT(DISTINCT) so a student logged twice is not double-counted.',
          lookFor: 'Asking for the schema, correct joins and grouping, and the two edge cases.',
          criteria: [
            'Clarifies the schema',
            'Correct JOIN and GROUP BY',
            'LEFT JOIN for empty departments',
            'COUNT(DISTINCT) for repeat attendance',
          ],
          source: {
            label: 'LeetCode Discuss, Microsoft Data Science Intern, Bangalore',
            url: 'https://leetcode.com/discuss/post/7733706/microsoft-data-science-intern-interview-ns2k4/',
          },
          reportedAt: 'Mar 2026',
          round: 'Technical (45 min)',
        },
        {
          q: 'How would you find the intersection of two dataframes? (Asked at American Express, Analyst Data Science, per Glassdoor)',
          answer:
            'Ask what “intersection” means: rows that appear in both, or keys that appear in both.\n\nRows identical in both (all columns):\n```python\ncommon = df1.merge(df2, how="inner")  # joins on all shared columns\ncommon = common.drop_duplicates()\n```\n\nRows whose key appears in both:\n```python\ncommon = df1[df1["customer_id"].isin(df2["customer_id"])]\n# or: df1.merge(df2[["customer_id"]].drop_duplicates(), on="customer_id")\n```\n\nJust the shared keys: set(df1.customer_id) & set(df2.customer_id).\n\nWatch out for different dtypes on the key (an int vs a string ID) and duplicates multiplying rows in a merge.',
          lookFor: 'Clarifying the meaning, correct pandas, and the dtype and duplicate traps.',
          criteria: [
            'Asks rows vs keys',
            'Inner merge for full rows',
            'isin or key merge for keys',
            'Mentions dtype mismatch or duplicates',
          ],
          source: {
            label: 'Glassdoor, American Express Analyst Data Science',
            url: 'https://www.glassdoor.co.in/Interview/American-Express-Interview-E35-RVW90765740.htm',
          },
          reportedAt: 'Sep 2024',
          round: 'Technical',
        },
        {
          q: 'Find the kth largest number. (Asked at Microsoft, Data and Applied Scientist, per Glassdoor)',
          answer:
            'Three approaches; give them in this order.\n\n1. Sort descending and take index k − 1: O(n log n). Simple, fine for small n.\n2. Min-heap of size k: push each number, pop when the heap grows past k; the top is the answer. O(n log k) time, O(k) space, and works on a stream.\n```python\nimport heapq\ndef kth_largest(nums, k):\n    h = []\n    for x in nums:\n        heapq.heappush(h, x)\n        if len(h) > k:\n            heapq.heappop(h)\n    return h[0]\n```\n3. Quickselect: average O(n), worst O(n²) unless you pick pivots randomly.\n\nClarify duplicates (is it the kth distinct value?) and k larger than n. Practise it: LeetCode 215.',
          lookFor: 'Multiple approaches with complexities, a clean heap solution, and edge cases.',
          criteria: [
            'Gives the sorting baseline',
            'Implements the size-k heap',
            'Mentions quickselect',
            'Asks about duplicates and invalid k',
          ],
          source: {
            label: 'Glassdoor, Microsoft Data and Applied Scientist',
            url: 'https://www.glassdoor.co.in/Interview/Microsoft-Interview-E1651-RVW87906599.htm',
          },
          round: 'Coding',
        },
      ],
    },
    {
      id: 'case',
      title: 'Business cases and ML system design',
      blurb:
        'The round that decides most offers. Start from the decision and the metric, state the data you would have on day one, build a simple baseline, then improve. Say how you would test it live.',
      questions: [
        {
          q: 'Design an end-to-end credit risk model for EMI approvals when you have no user data and no bank information (cold start). (Asked at Flipkart, DS-2, per LeetCode Discuss)',
          answer:
            'Clarify: who applies (existing Flipkart shoppers?), what decision (approve, limit, decline), what loss we can afford, and what “default” means (for example, 90 days past due).\n\nDay-one data without credit history: the platform’s own signals with consent (account age, order history, return and cancellation rates, payment methods used, delivery address stability), device and KYC checks, and the basket itself (price, category).\n\nCold start plan:\n1. Start with rules and small limits for low-risk segments (long-tenure, low-return shoppers) to collect labelled outcomes safely.\n2. Once outcomes arrive, train an interpretable model (logistic regression or gradient boosting with monotonic constraints) and validate out of time.\n3. Metrics: approval rate, default rate by score band, expected loss = PD × exposure; check calibration.\n4. Guard against reject-inference bias: you only see outcomes for people you approved, so keep a small random approval band.\n5. Fairness and explainability: reasons for each decline, review by risk and compliance.\n\nThe report says the interviewer kept asking “why this, why not that?”: justify every choice by risk and data available.',
          lookFor:
            'Framing, day-one features, a safe data-collection plan, proper risk metrics and selection bias.',
          criteria: [
            'Defines the decision and the default label',
            'Uses platform signals for cold start',
            'Plans safe exploration to collect labels',
            'Expected loss, calibration, out-of-time validation',
            'Handles reject inference and explainability',
          ],
          source: {
            label: 'LeetCode Discuss, Flipkart Data Scientist 2',
            url: 'https://leetcode.com/discuss/post/6740402/flipkart-data-scientist-2-interview-by-a-is2i/',
          },
          round: 'Depth in data science',
        },
        {
          q: 'Set discounts across multiple shoe brands, considering competitors, to maximise revenue. (Asked at Flipkart, DS-2, per LeetCode Discuss)',
          answer:
            'Clarify the goal: revenue, or margin? Usually margin with a volume floor. And the constraints: brand agreements, minimum prices, stock.\n\n1. Demand model: for each brand (or product), estimate how units sold respond to our price, competitor prices, season and traffic. Start with a log-log regression so coefficients are elasticities; move to gradient boosting if it validates better.\n2. Cross-effects: a discount on one brand steals sales from another; include the other brands’ prices.\n3. Competitors: use scraped competitor prices as features, and plan for them reacting.\n4. Optimise: choose discounts that maximise Σ (price − cost) × predicted units, subject to the constraints.\n5. Test: you cannot trust elasticities from history alone (prices were not random), so run controlled price tests on a subset of products or regions and update the model.\n\nEnd with the risk: margin erosion and training customers to wait for sales.',
          lookFor:
            'Objective and constraints, an elasticity model with cross-effects, an optimiser, and experimentation.',
          criteria: [
            'Clarifies revenue vs margin and constraints',
            'Builds price elasticity per brand',
            'Includes cross-brand and competitor effects',
            'Optimises under constraints',
            'Validates with price experiments',
          ],
          source: {
            label: 'LeetCode Discuss, Flipkart Data Scientist 2',
            url: 'https://leetcode.com/discuss/post/6740402/flipkart-data-scientist-2-interview-by-a-is2i/',
          },
          round: 'Hiring manager',
        },
        {
          q: 'Build a model to estimate delivery time. (Asked at Swiggy, DS-1, per LeetCode Discuss)',
          answer:
            'Clarify which time: shown at checkout (promise) or updated live. And the cost of errors: being late hurts more than being early, so the loss is asymmetric.\n\nBreak it into parts: food preparation time + time for a delivery partner to reach the restaurant + wait + travel to the customer. Model each, because they have different drivers.\n\nFeatures: restaurant’s historical prep times by hour and dish count, current open orders at the restaurant, partner availability nearby, distance and road-network route time, weather, time of day, festivals.\n\nModel: gradient boosting per component, trained on recent data; predict a high percentile (say the 80th) or use quantile loss so the promise is rarely broken.\n\nEvaluate: mean absolute error, and the share of orders delivered later than promised. Then A/B test: promise accuracy vs conversion (longer promises reduce orders).',
          lookFor: 'Decomposition, asymmetric loss, live features, and an online metric.',
          criteria: [
            'Clarifies promise vs live estimate',
            'Splits prep, pickup and travel',
            'Uses real-time load features',
            'Quantile or asymmetric loss',
            'Measures lateness and conversion in an A/B test',
          ],
          source: {
            label: 'LeetCode Discuss, Swiggy Data Scientist 1',
            url: 'https://leetcode.com/discuss/interview-experience/6740564',
          },
          reportedAt: 'May 2025',
          round: 'Problem solving',
        },
        {
          q: 'Design a visual search system for Meesho: model choice, training, evaluation and business metrics. (Asked at Meesho, DS-1, per LeetCode Discuss)',
          answer:
            'Goal: a shopper uploads a photo (or taps “similar”) and sees products that look alike and are in stock.\n\n1. Embedding model: an image encoder (a CNN or Vision Transformer, or a CLIP-style image-text model) that maps each product image to a vector. Fine-tune it with a contrastive loss on pairs we know are similar (same product, same catalogue cluster).\n2. Index: compute embeddings for the catalogue offline and store them in an approximate nearest-neighbour index (for example FAISS) for fast lookup.\n3. Serving: embed the query image, retrieve the top few hundred neighbours, then re-rank with business signals (price, ratings, in stock, delivery time).\n4. Offline evaluation: recall@k and precision@k on a labelled set of query-match pairs.\n5. Online metrics: click-through, add-to-cart and orders from visual search, against text search, in an A/B test.\n\nRisks to name: user photos look different from studio photos (augment training data), and duplicate listings from different sellers.',
          lookFor:
            'Embeddings + ANN retrieval + re-ranking, offline and online metrics, and real-world risks.',
          criteria: [
            'Image embedding with contrastive training',
            'Approximate nearest-neighbour index',
            'Re-ranking with business signals',
            'Recall@k offline, conversion online',
            'Handles user-photo domain gap',
          ],
          source: {
            label: 'LeetCode Discuss, Meesho Data Scientist-1, Bangalore',
            url: 'https://leetcode.com/discuss/post/6746173/',
          },
          reportedAt: 'Apr 2025',
          round: 'Round 3: ML breadth',
        },
        {
          q: 'How does Hotstar decide which ad to show to a particular user, and in what order, during cricket matches and movies? (Asked at Walmart, Bengaluru, per Glassdoor)',
          answer:
            'Treat it as ad ranking under constraints.\n\nGoal: maximise revenue (or advertiser outcomes) while keeping viewers watching, within each campaign’s budget, targeting and frequency caps.\n\n1. Candidates: ads whose targeting matches the user (region, language, device, interests) and that still have budget.\n2. Score each ad: expected value = bid × predicted probability of the outcome the advertiser pays for (view-through, click), from a model using user history, content (a live match vs a movie) and context (time, over in the match).\n3. Order within a break: rank by expected value, but avoid showing the same brand twice, respect frequency caps and category rules, and spread budgets across the match (pacing).\n4. Live sport is special: breaks are fixed (between overs), audience spikes at key moments, so inventory is priced and allocated dynamically.\n5. Measure: revenue per break, completion rate, viewer drop-off after ads, and advertiser ROI, with holdout tests.',
          lookFor:
            'A ranking framework, expected-value scoring, constraints, and viewer-experience metrics.',
          criteria: [
            'Candidate filtering by targeting and budget',
            'Expected value = bid × predicted response',
            'Frequency caps, pacing and diversity',
            'Live-event specifics',
            'Metrics for revenue and viewer drop-off',
          ],
          source: {
            label: 'Glassdoor, Walmart Data Scientist, Bengaluru',
            url: 'https://www.glassdoor.ca/Interview/Walmart-Interview-E715-RVW91006943.htm',
          },
          reportedAt: 'Jan 2024',
          round: 'Technical',
        },
        {
          q: 'Given data from two product campaigns, how would you run an A/B test if you see a 3% increase for one of them? (Asked at Google, per Glassdoor)',
          answer:
            'First question: was it randomised? If the two campaigns ran to different audiences or at different times, the 3% may be a mix of audience and timing, not the campaign.\n\nIf you can test properly:\n1. Hypothesis and metric: campaign B increases conversion vs campaign A; one primary metric, decided in advance.\n2. Randomise users (not sessions) into A and B at the same time.\n3. Sample size: from the baseline rate and the smallest lift worth acting on (here about 3% relative), with 5% significance and 80% power. Run full weeks.\n4. Analyse: a two-proportion z-test, the confidence interval on the lift, and guardrail metrics.\n5. Decide: ship if the interval is above zero and the lift beats the cost.\n\nIf you cannot randomise, use the existing data with care: compare matched audiences or use a difference-in-differences design, and say how confident you are.',
          lookFor:
            'Questioning the observational 3%, then a correct test design with power and a decision rule.',
          criteria: [
            'Asks whether the data were randomised',
            'Picks one primary metric in advance',
            'Sizes the sample with power',
            'Uses the right test and a confidence interval',
            'Offers a quasi-experimental fallback',
          ],
          source: {
            label: 'Glassdoor, Google Data Scientist',
            url: 'https://www.glassdoor.co.in/Interview/Google-Interview-E9079-RVW52733999.htm',
          },
          round: 'Technical',
        },
        {
          q: 'Case study: how would you increase revenue through marketing campaigns? (Asked at American Express, Bengaluru, per Glassdoor)',
          answer:
            'Structure it as: who to target, with what offer, and how to prove it worked.\n\n1. Goal and metric: incremental revenue (or spend) per customer, net of campaign cost. Not response rate alone.\n2. Who: segment customers by value and behaviour (spend trend, categories, tenure). The best target is not the most likely to spend, but the most likely to change behaviour because of the campaign.\n3. Model: an uplift model (or two models, treated vs control) to predict each customer’s incremental response, not just propensity.\n4. Offer: match offers to segments (dining cashback for frequent diners, travel offers for travellers), and cap cost per customer.\n5. Prove it: a randomised holdout group that gets no campaign; measure incremental revenue against it.\n6. Watch for side effects: offers given to people who would spend anyway (cannibalisation), and customer fatigue from too many emails.',
          lookFor: 'Incrementality, uplift modelling, a control group, and cost.',
          criteria: [
            'Defines incremental revenue net of cost',
            'Targets persuadable customers (uplift)',
            'Matches offers to segments',
            'Uses a randomised holdout',
            'Names cannibalisation or fatigue',
          ],
          source: {
            label: 'Glassdoor, American Express Data Scientist, Bengaluru',
            url: 'https://www.glassdoor.co.in/Interview/American-Express-Interview-E35-RVW75736891.htm',
          },
          reportedAt: 'Jun 2022',
          round: 'First interview (case study)',
        },
      ],
    },
    {
      id: 'project',
      title: 'Projects, workflow and behaviour',
      blurb:
        'Every loop has a project round, and most have a behavioural one. Know your own project from the data up, with your part, a trade-off and a number.',
      questions: [
        {
          q: 'Describe the typical workflow of a data science project from start to finish. (Asked at American Express, per Glassdoor)',
          answer:
            'Use one real project to walk through these steps, so it does not sound like a textbook.\n\n1. Problem: the decision to support, the metric, and what success is worth.\n2. Data: sources, how labels are defined, time windows, leakage checks.\n3. Exploration and cleaning: distributions, missing values, outliers, sanity checks with the business team.\n4. Baseline: the simplest thing that works (a rule or logistic regression).\n5. Modelling: better models and features, validated on held-out or out-of-time data.\n6. Evaluation in business terms: what the model changes, at which threshold, and the cost of errors.\n7. Deployment and monitoring: how it runs, drift checks, retraining, and an A/B test or holdout to prove impact.\n\nClose with what you would do differently next time.',
          lookFor:
            'A complete, ordered workflow grounded in a real project, ending with monitoring and impact.',
          criteria: [
            'Starts from the business decision',
            'Covers data, labels and leakage',
            'Baseline before complex models',
            'Business-level evaluation',
            'Deployment, monitoring and impact test',
          ],
          source: {
            label: 'Glassdoor, American Express Data Scientist',
            url: 'https://www.glassdoor.co.in/Interview/American-Express-Interview-E35-RVW22869719.htm',
          },
          round: 'Technical',
        },
        {
          q: 'Explain the end-to-end data processing pipeline. (Asked at Amazon, Data Science Intern, per Glassdoor)',
          answer:
            'Describe one pipeline you built or would build, stage by stage.\n\n1. Ingestion: where the data come from (application databases, event logs, third-party files), batch or streaming, and how often.\n2. Storage: raw data landed unchanged in a data lake (for example S3), so you can always rebuild.\n3. Transformation: cleaning, deduplication, joins and aggregations into tables for analysis or features (SQL, Spark), with schema checks.\n4. Quality checks: row counts, null rates, value ranges, freshness; fail loudly when they break.\n5. Serving: feature tables for training and the same logic for prediction, so training and serving match.\n6. Orchestration and monitoring: a scheduler (Airflow or similar), alerts, and lineage.\n\nMention one failure you saw or would guard against, like a late upstream file silently producing empty features.',
          lookFor:
            'Clear stages, data quality checks, training-serving consistency, and one failure mode.',
          criteria: [
            'Ingestion, storage, transformation, serving',
            'Data quality checks',
            'Training and serving use the same logic',
            'Orchestration and alerts',
            'A concrete failure mode',
          ],
          source: {
            label: 'Glassdoor, Amazon Data Science Intern',
            url: 'https://www.glassdoor.co.in/Interview/Amazon-Interview-E6036-RVW99965159.htm',
          },
          reportedAt: 'Oct 2025',
          round: 'Technical',
        },
        {
          q: 'Tell me about a conflict with a coworker. (Leadership Principles question at Amazon, per Glassdoor)',
          answer:
            'Use STAR, with a data scientist’s conflict: often about method, timelines or what the data say.\n\nSituation: a product manager wanted to launch a recommendation change after two days of test data showing a 4% lift.\nTask: I owned the experiment and thought two days was too short (weekday effects, novelty).\nAction: I showed the daily lift chart, which was falling, and the power calculation showing we needed nine more days for a reliable read. I proposed a compromise: keep the test running and prepare the launch in parallel, so no time was lost if it held.\nResult: after the full period the lift settled at 1.2%, still positive but changing the revenue forecast; the launch went ahead with the right expectation, and the PM asked me to set test durations up front from then on.\n\nAmazon listens for “Have Backbone; Disagree and Commit” and “Earn Trust”: disagree with data, respectfully, then commit.',
          lookFor:
            'A real conflict, disagreement backed by evidence, a constructive resolution, and the outcome.',
          criteria: [
            'Specific situation and stakes',
            'Disagrees with data, not opinion',
            'Finds a constructive path',
            'Gives the result and what changed',
          ],
          source: {
            label: 'Glassdoor, Amazon Data Scientist',
            url: 'https://www.glassdoor.sg/Interview/Amazon-Interview-E6036-RVW96019488.htm',
          },
          round: 'Behavioural',
        },
        {
          q: 'Describe a time when you had to coordinate with another team. (Asked at American Express, per Glassdoor)',
          answer:
            'Pick a story where your model or analysis depended on another team, and show how you made it easy for them.\n\nSituation: my churn model needed a new “last contact with support” feature that only the CRM engineering team could log.\nTask: get it built within the quarter, though it was not on their roadmap.\nAction: I quantified the value (the feature improved the model’s top-decile capture from 31% to 38% in a backfill test), wrote a one-page spec with the exact fields and refresh frequency, and offered to write the validation queries myself. I joined their planning meeting with the numbers.\nResult: they built it in two sprints; the model went live a month later, and we set up a shared data-quality dashboard so both teams saw breaks early.\n\nWhat they listen for: you did the work to make the other team’s yes easy, and you shared credit.',
          lookFor:
            'Ownership, making the case with numbers, reducing the other team’s effort, and a result.',
          criteria: [
            'Clear dependency on another team',
            'Makes the case with a number',
            'Reduces the other team’s work',
            'Gives the outcome and a lasting fix',
          ],
          source: {
            label: 'Glassdoor, American Express Data Scientist',
            url: 'https://www.glassdoor.co.in/Interview/American-Express-Interview-E35-RVW68953922.htm',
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
        'Statistics: p-values, CLT, Type I/II errors, z vs t tests, and one A/B test read-out you can explain in 2 minutes.',
        'ML: bias-variance, L1 vs L2, logistic regression loss, trees vs boosting, ROC-AUC vs PR-AUC.',
        'Coding: 10 easy and medium problems (arrays, hash maps, heaps) and 10 SQL queries with joins, subqueries and window functions.',
        'Your project: rehearse a 90-second version and answer “why not a simpler model?”',
        'Do one mock interview out loud, then fix the weakest answer.',
      ],
    },
    {
      days: 'Days 8–14',
      title: 'Two weeks out',
      tasks: [
        'Work through every question on this page without looking at the answer first.',
        'Do two ML system design cases close to the company: delivery time, fraud, search ranking or pricing.',
        'Learn one experiment trick in depth (CUPED, sequential testing or power analysis).',
        'If the role mentions GenAI: RAG, fine-tuning and how to evaluate an LLM system.',
        'Two more mock interviews; write down every question you could not answer and study it.',
      ],
    },
    {
      days: 'Days 15–30',
      title: 'A month out',
      tasks: [
        'Build one project that looks like the company’s problem, with a baseline, an honest evaluation and a write-up.',
        'Derive the maths behind every model on your CV (logistic loss, XGBoost gain, attention).',
        'Read the company’s tech blog (for example Swiggy Bytes): one report says a case was inspired by it.',
        'Practise pandas and SQL daily for 20 minutes.',
        'One mock interview a week, alternating technical and case.',
      ],
    },
  ],
  resources: [
    {
      title: 'An Introduction to Statistical Learning (ISLP)',
      url: 'https://www.statlearning.com/',
      kind: 'Book',
      why: 'The standard free book for regression, classification, trees and resampling, now with Python labs.',
      free: true,
    },
    {
      title: 'scikit-learn user guide',
      url: 'https://scikit-learn.org/stable/user_guide.html',
      kind: 'Guide',
      why: 'Clear explanations of every classic model and metric, with working code.',
      free: true,
    },
    {
      title: 'Trustworthy Online Controlled Experiments (Kohavi, Tang, Xu)',
      url: 'https://experimentguide.com/',
      kind: 'Book',
      why: 'The reference on A/B testing from people who ran experiments at Microsoft, Google and LinkedIn; CUPED is in it.',
    },
    {
      title: 'LeetCode SQL 50',
      url: 'https://leetcode.com/studyplan/top-sql-50/',
      kind: 'Tool',
      why: 'Fifty SQL problems that cover the joins, aggregations and subqueries coding rounds ask.',
      free: true,
    },
    {
      title: 'Data Scientist CV template',
      url: '/cv-templates/data-scientist',
      kind: 'Our guide',
      why: 'One-page Word template with the bullet patterns recruiters look for.',
      free: true,
    },
    {
      title: 'Data scientist interview questions (short list)',
      url: '/interview-questions/data-scientist',
      kind: 'Our guide',
      why: 'The quick version of this page for a last look before the interview.',
      free: true,
    },
    {
      title: 'Free mock interview',
      url: '/free-mock-interview',
      kind: 'Our guide',
      why: 'Answer these questions out loud and get feedback on structure and clarity.',
      free: true,
    },
  ],
  related: [
    { label: 'Data Analyst interview prep', href: '/data-analyst' },
    { label: 'AI Engineer interview prep', href: '/ai-engineer' },
    { label: 'Software Engineer interview prep', href: '/software-engineer' },
    { label: 'Data Scientist CV template', href: '/cv-templates/data-scientist' },
    { label: 'Guesstimate practice', href: '/guesstimate-practice' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a data scientist interview?',
      a: 'Four kinds, in almost every loop we read: statistics and experiments (p-values, the central limit theorem, A/B tests), machine learning depth (bias-variance, regularisation, logistic regression, boosting, metrics), coding in Python and SQL with an easy or medium DSA problem, and a business case where you design a model, such as delivery time at Swiggy or credit risk at Flipkart. GenAI roles now add RAG and LLM evaluation.',
    },
    {
      q: 'What is the salary of a data scientist in India?',
      a: 'On Levels.fyi the median is ₹29.6 lakh a year in total pay (900+ salaries, updated Dec 17, 2026), with the middle half between ₹18.9 and ₹43.3 lakh. At the first level, pay in our table runs from ₹24.9 LPA (American Express) to ₹41.8 LPA (Amazon). Levels.fyi leans towards product companies; analytics services firms usually pay less.',
    },
    {
      q: 'How many rounds are there in a data scientist interview?',
      a: 'Usually four to six. Swiggy DS-1 had four (coding, ML depth and breadth, problem solving, hiring manager), Meesho DS-1 had four stages with two ML depth interviews, Flipkart DS-2 had six, and Amazon reported a SQL assessment, an ML screen and five onsite interviews. Analytics firms often run a test, one or two technical rounds and HR.',
    },
    {
      q: 'Is DSA asked in data scientist interviews?',
      a: 'Yes, at most product companies, but easier than for software engineers. Reports include “Stocks Buy and Sell” at Swiggy, the maximum-population year at Meesho, and the kth largest number at Microsoft. Meesho DS-3 asked a medium and a hard LeetCode problem. Analytics firms lean on Python and SQL instead.',
    },
    {
      q: 'How do I prepare for a data scientist interview as a fresher?',
      a: 'Get the basics solid (statistics, classic ML, Python, SQL), build one project with a baseline and an honest evaluation, and practise explaining it in 90 seconds. Enter company data challenges: a Meesho DS-1 candidate got the interview by winning one. Then practise answers out loud with a mock interview.',
    },
    {
      q: 'What is the difference between a data scientist and a data analyst?',
      a: 'A data analyst explains what happened and why, mostly with SQL and dashboards. A data scientist predicts or tests what will happen, with models and experiments. Interviews reflect it: analyst loops focus on SQL, Excel and metric cases; data scientist loops add ML depth, probability and model design.',
    },
  ],
}

export default dataScientist
