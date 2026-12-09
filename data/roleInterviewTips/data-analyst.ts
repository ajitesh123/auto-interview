import type { RoleInterviewTips, Src } from './types'

// Data Analyst interview tips, round by round. Every page below was opened on 2026-12-09.
// Official: Amazon "Interview preparation for data roles" (atoz.amazon, BIE + data engineer).
// Reported: Glassdoor role pages (Myntra Data Analyst, Uber Data Analyst, Deloitte Data Analyst,
// ZS Associates Data Analyst, slice Data Analyst Intern), one Glassdoor Flipkart Data Analyst
// question page (QTN_5003698, undated), and aced.io Meta data analyst experiences (one
// Product Experience Analyst IC6 loop, interview verified as June 2025).
// Glassdoor role pages show the newest 3 reviews; we map those. Quotes are verbatim, typos
// included. `date` is the interview month when the review states it, otherwise the month the
// review was posted (the `when` text says which).

const S = {
  amazon: {
    label: 'Amazon, interview preparation for data roles (official)',
    url: 'https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/university/data',
  },
  acedMeta: {
    label: 'aced.io, Meta data analyst interview experiences',
    url: 'https://www.aced.io/guides/meta-data-analyst-interview/experiences',
  },
  gdUber: {
    label: 'Glassdoor, Uber Data Analyst interviews',
    url: 'https://www.glassdoor.co.in/Interview/Uber-Data-Analyst-Interview-Questions-EI_IE575263.0,4_KO5,17.htm',
  },
  gdMyntra: {
    label: 'Glassdoor, Myntra Data Analyst interviews',
    url: 'https://www.glassdoor.co.in/Interview/Myntra-Data-Analyst-Interview-Questions-EI_IE508705.0,6_KO7,19.htm',
  },
  gdDeloitte: {
    label: 'Glassdoor, Deloitte Data Analyst interviews',
    url: 'https://www.glassdoor.co.in/Interview/Deloitte-Data-Analyst-Interview-Questions-EI_IE2763.0,8_KO9,21.htm',
  },
  gdZs: {
    label: 'Glassdoor, ZS Associates Data Analyst interviews',
    url: 'https://www.glassdoor.com/Interview/ZS-Associates-Data-Analyst-Interview-Questions-EI_IE115506.0,13_KO14,26.htm',
  },
  gdSlice: {
    label: 'Glassdoor, slice Data Analyst Intern interviews',
    url: 'https://www.glassdoor.co.in/Interview/slice-Data-Analyst-Intern-Interview-Questions-EI_IE1568346.0,5_KO6,25.htm',
  },
  gdFlipkart: {
    label: 'Glassdoor, Flipkart Data Analyst interview (rounds 2–4)',
    url: 'https://www.glassdoor.com/Interview/Though-I-don-t-recollect-them-all-here-are-few-Tech-face-to-face-2nd-round-sql-various-types-of-joins-and-some-u-QTN_5003698.htm',
  },
} satisfies Record<string, Src>

const DATA_ANALYST_TIPS: RoleInterviewTips = {
  slug: 'data-analyst',
  copy: {
    roundLabels: {
      recruiter: 'HR or recruiter round',
      screen: 'Online test or aptitude',
      written: 'Take-home',
      'product-sense': 'Statistics and A/B tests',
      analytics: 'Case study or metrics',
      strategy: 'Guesstimate, puzzle or GD',
      technical: 'SQL, Excel or Python',
      behavioural: 'Projects and behavioural',
      final: 'Hiring manager',
    },
    roundsIncl: 'incl. HR rounds',
    flow: {
      title: 'Most data analyst loops are short: a test or screen, SQL and Excel, a case, then HR',
      sub: 'In the campus loops we mapped, Deloitte and ZS started with an online test (Deloitte added a group discussion); Meta’s loop had separate statistics and experimentation rounds. Ask your recruiter for the round names and match them to the cards below.',
      steps: [
        { title: 'Online test (campus)', body: 'Aptitude, SQL MCQs, communication' },
        { title: 'HR or recruiter', body: 'CV, motivation, logistics' },
        { title: 'SQL / Excel / Python', body: 'Joins, window functions, pivots' },
        { title: 'Case or take-home', body: 'A metric moved: why, and what next' },
        { title: 'Stats (big tech)', body: 'A/B tests, distributions' },
        { title: 'HR or hiring manager', body: 'Projects, fit, why us' },
      ],
      source: [
        { label: 'Amazon data roles prep page', url: S.amazon.url },
        { label: 'Reported loops on this page', url: '#loops' },
      ],
    },
    chartSourceLabel: 'Glassdoor and aced.io reports in the loops table',
    chartNote:
      'A round counts for two types when the source says it covered both (Uber’s second round was a hiring-manager call and a SQL interview; Deloitte’s last round was technical and HR). Amazon’s official page, Deloitte London and the Flipkart report list only part of the loop, so they are not counted.',
    movesTitle: 'The same six moves win every round',
    movesLabel: 'Weak vs strong moves in a data analyst interview',
    moves: [
      {
        label: 'First 30 seconds',
        weak: 'Starts typing the query',
        strong: 'Restates the question, the grain and the edge cases',
      },
      {
        label: 'The result',
        weak: 'Reads out the number',
        strong: 'Says what it means and what to do next',
      },
      {
        label: 'Metrics',
        weak: 'Lists 15 metrics',
        strong: 'Picks one, adds a guardrail, says why',
      },
      {
        label: 'A number moved',
        weak: 'Guesses a cause',
        strong: 'Checks the data is real, then splits it',
      },
      {
        label: 'Your projects',
        weak: 'Lists the tools used',
        strong: 'The decision it changed, with a number',
      },
      {
        label: 'Stuck on a query',
        weak: 'Goes silent',
        strong: 'Says the plan, writes a simpler version first',
      },
    ],
    movesSources: [
      { label: 'Amazon', url: S.amazon.url },
      { label: 'Myntra reports', url: S.gdMyntra.url },
      { label: 'Uber reports', url: S.gdUber.url },
    ],
    insight: {
      title: 'If you fix one thing',
      body: 'Practise SQL out loud, not just on a screen. A SQL, Excel or Python round appears in {share:technical} of the {nFull} complete loops we mapped. Explain the joins, ties and NULLs as you write: an interviewer can only score the reasoning they hear.',
    },
    loopsIntro:
      'Every loop below links to where it was reported or published. Glassdoor role pages show the three newest reviews; we mapped those. Dates are the interview month when the review gives it, otherwise the month it was posted.',
    loopsAria: 'Data analyst interview loops by company',
    indiaMeta: 'India · campus, consumer tech and fintech',
    officialLabel: 'Company’s own prep page',
    officialSub: 'from company prep pages',
  },
  metaTitle: 'Data Analyst Interview Tips 2026: Round by Round',
  metaDescription:
    'Data analyst interview tips for every round, from {nLoops} mapped loops (Amazon, Meta, Uber, Myntra, Deloitte, ZS): SQL, case, stats, HR. Do, avoid, weak vs strong.',
  h1: 'Data analyst interview tips, round by round',
  kicker: 'Interview tips · {nLoops} loops mapped · {nCompanies} companies',
  directAnswer:
    'A data analyst interview is usually an HR or recruiter round, one or two SQL and Excel rounds, a case study on a metric, and a final HR or hiring-manager round; some campus loops start with an online test, and Meta’s loop added statistics and experimentation rounds. Complete loops we mapped ran {minRounds} to {maxRounds} rounds (median {medRounds}). Every round rewards the same habit: restate the question, work in clear steps out loud, and end with what the number means for the business.',
  checked: '2026-12-09',

  loops: [
    {
      company: 'Amazon',
      level: 'BIE and data roles (official prep page)',
      region: 'Global',
      kind: 'official',
      when: 'live page',
      src: S.amazon,
      partial: true,
      rounds: [
        { name: 'Round 1: one interview, 45–60 min', type: 'technical', minutes: 60 },
        {
          name: 'Final: 3–4 interviews of 45–60 min, 2–3 behavioural questions each',
          type: 'final',
          also: ['behavioural', 'technical'],
          minutes: 60,
        },
      ],
    },
    {
      company: 'Meta',
      level: 'Product Experience Analyst, IC6',
      region: 'US',
      kind: 'reported',
      when: 'Jun 2025 (verified by aced.io)',
      date: '2025-06',
      src: S.acedMeta,
      rounds: [
        { name: 'Recruiter screen', type: 'recruiter' },
        { name: 'Screen: SQL + product sense', type: 'technical', also: ['analytics'] },
        { name: 'Stats', type: 'product-sense' },
        { name: 'Experimentation', type: 'product-sense' },
        { name: 'Behavioural', type: 'behavioural' },
        { name: 'Hiring manager', type: 'final' },
        { name: 'SQL', type: 'technical' },
        { name: 'Product and metrics', type: 'analytics' },
      ],
    },
    {
      company: 'Uber',
      level: 'Data Analyst',
      region: 'Global',
      kind: 'reported',
      when: 'Aug 2026 (review posted)',
      date: '2026-08',
      src: S.gdUber,
      rounds: [
        { name: 'HR call', type: 'recruiter' },
        { name: 'Hiring manager call + SQL interview', type: 'technical', also: ['final'] },
        { name: 'Take-home + case interview', type: 'written', also: ['analytics'] },
      ],
    },
    {
      company: 'Uber',
      level: 'Data Analyst, campus, India',
      region: 'India',
      kind: 'reported',
      when: 'Sep 2023 (interview month; review posted Jul 2026)',
      date: '2023-09',
      src: S.gdUber,
      rounds: [
        { name: 'Technical: SQL', type: 'technical', minutes: 30 },
        {
          name: 'HR: general and behavioural',
          type: 'recruiter',
          also: ['behavioural'],
          minutes: 30,
        },
      ],
    },
    {
      company: 'Myntra',
      level: 'Data Analyst',
      region: 'India',
      kind: 'reported',
      when: 'Sep 2025 (review posted)',
      date: '2025-09',
      src: S.gdMyntra,
      rounds: [
        { name: 'Project problem solving', type: 'analytics', also: ['behavioural'] },
        { name: 'Excel solving', type: 'technical' },
        { name: 'SQL technical', type: 'technical' },
        { name: 'HRBP round', type: 'recruiter' },
      ],
    },
    {
      company: 'Myntra',
      level: 'Data Analyst (via recruiter)',
      region: 'India',
      kind: 'reported',
      when: 'Aug 2025 (interview month)',
      date: '2025-08',
      src: S.gdMyntra,
      rounds: [
        { name: 'Technical round 1: SQL, advanced Excel, CV', type: 'technical' },
        { name: 'Technical round 2: SQL, advanced Excel, CV', type: 'technical' },
        { name: 'HR round', type: 'recruiter' },
      ],
    },
    {
      company: 'Deloitte',
      level: 'Data Analyst, campus, Hyderabad',
      region: 'India',
      kind: 'reported',
      when: 'Sep 2026 (interview month)',
      date: '2026-09',
      src: S.gdDeloitte,
      rounds: [
        { name: 'Online assessment', type: 'screen' },
        { name: 'Group discussion (GD)', type: 'strategy' },
        { name: 'Technical + HR interview', type: 'technical', also: ['recruiter'] },
      ],
    },
    {
      company: 'Deloitte',
      level: 'Data Analyst, London',
      region: 'Global',
      kind: 'reported',
      when: 'Sep 2026 (review posted)',
      date: '2026-09',
      src: S.gdDeloitte,
      partial: true,
      rounds: [
        { name: 'Two online stages: numerical and scenarios', type: 'screen' },
        { name: 'Group activity: case study and presentation', type: 'analytics' },
        { name: 'Face-to-face stages (not described)', type: 'final' },
      ],
    },
    {
      company: 'ZS Associates',
      level: 'Data Analyst, campus',
      region: 'Global',
      kind: 'reported',
      when: 'Aug 2026 (review posted)',
      date: '2026-08',
      src: S.gdZs,
      rounds: [
        { name: 'Aptitude', type: 'screen' },
        { name: 'Communication', type: 'screen' },
        { name: 'Case study: pharma data, marketing strategy', type: 'analytics' },
        { name: 'HR: 8–9 puzzles and resume questions', type: 'recruiter', also: ['strategy'] },
      ],
    },
    {
      company: 'slice',
      level: 'Data Analyst Intern, Bengaluru',
      region: 'India',
      kind: 'reported',
      when: 'Jun 2025 (review posted)',
      date: '2025-06',
      src: S.gdSlice,
      rounds: [
        { name: 'HR screening', type: 'recruiter' },
        { name: 'Technical R1: SQL 80%, Python 20%', type: 'technical' },
        { name: 'Technical R2: present an analytics case', type: 'analytics' },
      ],
    },
    {
      company: 'slice',
      level: 'Data Analyst Intern (referral)',
      region: 'India',
      kind: 'reported',
      when: 'Mar 2024 (review posted)',
      date: '2024-03',
      src: S.gdSlice,
      rounds: [
        { name: 'Online SQL round', type: 'technical', also: ['screen'] },
        { name: 'Online: case studies', type: 'analytics' },
      ],
    },
    {
      company: 'Flipkart',
      level: 'Data Analyst',
      region: 'India',
      kind: 'reported',
      when: 'undated',
      src: S.gdFlipkart,
      partial: true,
      rounds: [
        { name: 'Round 2: SQL, pandas, Excel and VBA, face to face', type: 'technical' },
        { name: 'Round 3: product metrics; Swiggy or Zomato listing', type: 'analytics' },
        {
          name: 'Round 4: why Flipkart; Kannada books estimate',
          type: 'strategy',
          also: ['recruiter'],
        },
      ],
    },
  ],

  rounds: [
    {
      id: 'recruiter',
      type: 'recruiter',
      name: 'HR or recruiter round',
      short: 'HR / recruiter',
      minutes: '~30 min',
      tests:
        'Whether your CV holds up and you want this job: education, past work, why data, why this company. In several Indian loops the HR round comes last and checks fit after the technical rounds.',
      doThis: [
        'Have a 60-second walkthrough of your CV that ends with one analysis and the decision it changed.',
        'Know every tool and project on your CV well enough to explain it for two minutes.',
        'Ask which rounds come next and whether there is a SQL test, a take-home or a case.',
      ],
      avoid: [
        'Listing tools (“SQL, Python, Power BI, Tableau”) with no project behind them.',
        'A “why this company” answer that would fit any company.',
      ],
      weak: '“I am passionate about data and I know SQL, Python, Excel and Power BI.”',
      strong:
        '“I am an analyst at a D2C brand. I built the weekly repeat-order report in SQL and Power BI, and it showed first-month buyers churned most; we added a reorder reminder and repeat rate rose 4 points. I want to do that at Myntra’s scale.”',
      why: 'The strong version names a project, the tools in use, the decision and a number, so the interviewer can ask about something real. (The 4 points is an example figure.)',
      evidence: [
        {
          who: 'Myntra Data Analyst candidate, Aug 2025',
          quote: 'be prepared for questions from your CV',
          src: S.gdMyntra,
        },
        {
          who: 'slice Data Analyst Intern candidate, Bengaluru (HR screening)',
          quote: 'Basic stuff like education, previous work-ex, motivation',
          src: S.gdSlice,
        },
      ],
      selfCheck: [
        'My walkthrough is under 90 seconds',
        'It ends with a decision my analysis changed',
        'I can explain every tool on my CV with a project',
      ],
      practice: { label: 'Behavioural questions', href: '/data-analyst#q-behavioural' },
    },
    {
      id: 'screen',
      type: 'screen',
      name: 'Online test, aptitude or communication round',
      short: 'Online test',
      minutes: '30–90 min',
      tests:
        'A filter before any interview, mostly in campus hiring: quantitative aptitude, SQL multiple-choice or output questions, probability, and sometimes a spoken English test. It is pass or fail.',
      doThis: [
        'Practise timed aptitude sets: percentages, ratios, data interpretation from a table or chart.',
        'For SQL MCQs, practise predicting a query’s output by hand, including NULLs and GROUP BY.',
        'If there is a speaking test, practise one-minute answers out loud and record yourself.',
      ],
      avoid: [
        'Spending five minutes on one hard question; skip and come back.',
        'Assuming “aptitude” means no statistics: one ZS written round asked about distributions.',
      ],
      weak: 'Reading SQL theory the night before and taking the test cold.',
      strong:
        'Two timed mock tests in the week before, then a list of the question types you got wrong and one fix for each.',
      why: 'Online tests reward speed on familiar question types. Timed practice is the only thing that moves the score.',
      evidence: [
        {
          who: 'Deloitte Data Analyst candidate, Hyderabad, Sep 2026 (campus)',
          quote:
            'an online assessment, followed by a group discussion (GD), and then a combined technical and HR interview.',
          src: S.gdDeloitte,
        },
      ],
      selfCheck: [
        'I did at least two timed practice tests',
        'I can predict a GROUP BY query’s output by hand',
        'I skipped and returned instead of getting stuck',
      ],
      practice: { label: 'SQL questions', href: '/data-analyst#q-sql' },
    },
    {
      id: 'technical',
      type: 'technical',
      name: 'SQL, Excel or Python round',
      short: 'SQL / Excel / Python',
      minutes: '30–60 min',
      tests:
        'The core of the job. Expect joins, GROUP BY with HAVING, window functions (RANK, DENSE_RANK, LAG), the Nth-highest salary, ROLLUP, IN vs EXISTS, and in India often advanced Excel: pivots, lookups, sometimes VBA. Some loops add pandas basics.',
      doThis: [
        'Before typing, say the table grain (one row per what?) and the edge cases: ties, NULLs, duplicates.',
        'Write a simple correct version first, then improve it.',
        'After the query, say what the result means and one check you would run on it.',
        'For Excel, be ready to explain XLOOKUP vs VLOOKUP, pivot tables and a custom ratio in a pivot.',
      ],
      avoid: [
        'Typing in silence for ten minutes.',
        'Integer division and RANK vs DENSE_RANK mistakes on ties.',
        'Claiming Python or VBA on your CV that you cannot write live.',
      ],
      weak: '“SELECT * FROM orders … wait, let me just try something.” (types for five minutes without speaking)',
      strong:
        '(Question: what share of customers ordered twice or more?) “One row per order. I will count orders per customer in a CTE, then the share with two or more. I will multiply by 1.0 so the division is not integer, and I am treating cancelled orders as excluded; tell me if they should count.”',
      why: 'The strong version shows the plan, the trap and an assumption before any code, which is what the interviewer is scoring.',
      evidence: [
        {
          who: 'Amazon (official, data roles)',
          quote: 'You’ll need to have an understanding of statistics and be proficient in SQL.',
          src: S.amazon,
          official: true,
        },
        {
          who: 'Myntra Data Analyst candidate, Sep 2025',
          quote: 'Advance SQL based questions like window functions, joins etc',
          src: S.gdMyntra,
        },
        {
          who: 'Myntra Data Analyst candidate, Bengaluru, Aug 2025',
          quote: 'Find the nth highest salary, indexing in python, joins',
          src: S.gdMyntra,
        },
      ],
      selfCheck: [
        'I said the grain and the edge cases before typing',
        'My first version ran; then I improved it',
        'I explained what the result means',
        'I handled ties and NULLs on purpose',
      ],
      practice: { label: 'SQL questions with model answers', href: '/data-analyst#q-sql' },
    },
    {
      id: 'analytics',
      type: 'analytics',
      name: 'Case study, metrics or root cause',
      short: 'Case / metrics',
      minutes: '30–60 min',
      tests:
        'Can you think like the business with data: define success for a product, explain why a number moved, or turn a messy dataset into a recommendation. Consulting firms (ZS, Deloitte) present a client case; tech companies ask about a metric.',
      doThis: [
        'For a metric that moved, first check it is real (tracking change, release, holiday), then split it by segment.',
        'Pair every success metric with a guardrail.',
        'End with a recommendation and the next analysis you would run.',
        'For a data case, say which three numbers you would look at first and why.',
      ],
      avoid: [
        'Listing every metric you know with no ranking.',
        'Naming a cause before checking the data is real.',
      ],
      weak: '“Complaints went up, so maybe customer satisfaction is falling. I would look at more data.”',
      strong:
        '“SLA is stable, so I would split complaints by type, city and channel. If one type, say wrong items, drives most of the rise, I check picking errors by warehouse, then recommend a fix and a metric to watch.”',
      why: 'The strong version is an ordered plan that narrows down and ends in an action, which is what a case round scores.',
      evidence: [
        {
          who: 'Uber Data Analyst candidate, Hyderabad (question asked)',
          quote: 'SLA is stable, but customer complaints increased — what could be wrong?',
          src: S.gdUber,
        },
        {
          who: 'Flipkart Data Analyst candidate, round 3 (question asked)',
          quote:
            'What data points need to be tracked and presented in a business meeting on the performance of a product?',
          src: S.gdFlipkart,
        },
      ],
      selfCheck: [
        'I checked whether the change was real first',
        'I split the number before naming causes',
        'Each metric had a guardrail',
        'I ended with a recommendation',
      ],
      practice: { label: 'Case and metrics questions', href: '/data-analyst#q-cases' },
    },
    {
      id: 'written',
      type: 'written',
      name: 'Take-home assignment',
      short: 'Take-home',
      minutes: 'Hours to days',
      tests:
        'Whether you can go from a raw dataset to a clear answer on your own: cleaning, the analysis, a chart or two and a recommendation. It is often followed by a call where you present it.',
      doThis: [
        'Open with the answer in two lines, then the evidence.',
        'Write down every cleaning step and assumption; reviewers check them.',
        'Use two or three charts that each make one point, with titled axes.',
        'Ask how long it should take and keep to it.',
      ],
      avoid: [
        'A notebook with 40 cells and no summary.',
        'A dashboard with ten charts and no recommendation.',
      ],
      weak: 'A notebook that opens with imports and ends with a correlation matrix.',
      strong:
        'Slide 1: “Recommendation: focus on Tuesday–Thursday lunch orders in two cities; they are 18% of orders and growing fastest. Data issues found: 3% duplicate orders, removed.”',
      why: 'Reviewers skim. The strong version puts the decision, the evidence and the data caveat first. (The figures are examples.)',
      evidence: [
        {
          who: 'Uber Data Analyst candidate, Aug 2026 (take-home + case round)',
          quote: '3rd round was a little bit too much work as for an interview',
          src: S.gdUber,
        },
      ],
      selfCheck: [
        'My first two lines state the answer',
        'I listed my cleaning steps and assumptions',
        'Each chart makes one point',
        'I kept to the time asked',
      ],
      practice: { label: 'Excel and BI questions', href: '/data-analyst#q-excel-bi' },
    },
    {
      id: 'stats',
      type: 'product-sense',
      name: 'Statistics and A/B testing',
      short: 'Stats / A/B tests',
      minutes: '30–45 min',
      tests:
        'Mostly in big tech and product-analytics loops: is a change real or noise? Expect experiment design, p-values and confidence intervals, sample size, and distributions. Meta’s reported loop had separate stats and experimentation rounds.',
      doThis: [
        'For any experiment, state the hypothesis, the primary metric, a guardrail and the sample size logic.',
        'Explain a p-value in one plain sentence without saying “the probability the hypothesis is true”.',
        'Name two ways a test can mislead: peeking early and a mismatch between the groups.',
      ],
      avoid: [
        'Formulas with no plain-English meaning.',
        'Calling a result significant without saying what it means for the decision.',
      ],
      weak: '“The p-value is 0.03, so the new button is better.”',
      strong:
        '“At 0.03 we would rarely see a lift this big if the button did nothing, so I would ship, but I first check the test ran its full two weeks and that refunds, our guardrail, did not rise.”',
      why: 'The strong version interprets the number correctly, checks the test was run properly and ties it to a decision.',
      evidence: [
        {
          who: 'ZS Data Analyst candidate, Feb 2026 (written MCQ round)',
          quote: 'Poisson Distribution, Bayesian Statistics, Change of Random Variable, etc.',
          src: S.gdZs,
        },
        {
          who: 'Uber Data Analyst candidate, Hyderabad (question asked)',
          quote: 'How do you measure experiment success (A/B testing basics)?',
          src: S.gdUber,
        },
      ],
      selfCheck: [
        'I stated a hypothesis, metric and guardrail',
        'My p-value explanation was correct and plain',
        'I named a way the test could mislead',
      ],
      practice: { label: 'Statistics questions', href: '/data-analyst#q-stats' },
    },
    {
      id: 'strategy',
      type: 'strategy',
      name: 'Guesstimate, puzzles or group discussion',
      short: 'Guesstimate / GD',
      minutes: '15–45 min',
      tests:
        'Structured thinking under no data: a market estimate, logic puzzles, or a group discussion on a case. Common in Indian campus loops and consulting firms.',
      doThis: [
        'For an estimate, write the formula first, then fill numbers you can justify, then sanity-check.',
        'Round numbers on purpose and say so.',
        'In a GD, speak early, build on others by name, and summarise at the end.',
      ],
      avoid: [
        'Precise-looking numbers with no stated assumption.',
        'Talking over others in a GD; it is scored as poor collaboration.',
      ],
      weak: '“There are probably around 10 lakh Kannada books in India.”',
      strong:
        '“I will estimate titles in print: publishers × new titles a year × years a title stays in print. I will say each number and why, then check the total against the number of Kannada readers.”',
      why: 'The strong version is a formula the interviewer can follow and challenge; the number matters less than the structure.',
      evidence: [
        {
          who: 'Flipkart Data Analyst candidate, round 4 (question asked)',
          quote: 'Estimate number of Kannada books in India.',
          src: S.gdFlipkart,
        },
      ],
      selfCheck: [
        'I wrote the formula before any number',
        'Each number had a reason',
        'I sanity-checked the total',
      ],
      practice: {
        label: 'Guesstimate and Python questions',
        href: '/data-analyst#q-guesstimates-python',
      },
    },
    {
      id: 'behavioural',
      type: 'behavioural',
      name: 'Projects and behavioural',
      short: 'Projects / behavioural',
      minutes: '30–60 min',
      tests:
        'A deep dive on your projects (what you did, the outcome) and how you work with stakeholders: a deadline, a wrong number you shipped, pushing back on a request. On Amazon’s page, each interviewer typically asks two or three behavioural questions.',
      doThis: [
        'Prepare 5 stories: a project that changed a decision, a data mistake, a conflict with a stakeholder, a tight deadline, learning a tool fast.',
        'Use STAR and spend most of the time on what you did and the result.',
        'Give the outcome in numbers.',
      ],
      avoid: [
        'A project story that only describes the dashboard.',
        'Hiding a mistake; a caught-and-fixed error is a strong story.',
      ],
      weak: '“I built a Power BI dashboard for the sales team with 12 visuals.”',
      strong:
        '“Sales leads asked for a 12-chart dashboard. I asked which decision it should drive: weekly territory targets. I built one view of pipeline vs target by rep, and the team cut its Monday review from an hour to 20 minutes.”',
      why: 'The strong version shows judgement (asking what decision it serves) and an outcome with a number. (The figures are examples.)',
      evidence: [
        {
          who: 'Amazon (official, data roles)',
          quote: 'Interview tip: Use the STAR method to answer behavioral-based questions.',
          src: S.amazon,
          official: true,
        },
        {
          who: 'Myntra Data Analyst candidate, Sep 2025 (question asked)',
          quote: 'Explain any project you have worked on? What was your role and outcome?',
          src: S.gdMyntra,
        },
      ],
      selfCheck: [
        'My story has a decision my work changed',
        'Most of the time went on what I did',
        'The result has a number',
        'I have one story about a mistake I fixed',
      ],
      practice: { label: 'Behavioural questions', href: '/data-analyst#q-behavioural' },
    },
  ],

  india: [
    {
      title: 'Campus loops start with a test, and some add a group discussion',
      body: 'A Deloitte candidate in Hyderabad (Sep 2026) described an online assessment, then a group discussion, then one combined technical and HR interview. Prepare aptitude and SQL output questions for the test, and practise a GD on a business case.',
      src: S.gdDeloitte,
    },
    {
      title: 'Consumer tech tests Excel as hard as SQL',
      body: 'Myntra candidates reported separate Excel and SQL rounds and “pure SQL and advance excel questions”; a Flipkart candidate was asked about a custom formula in a pivot, VBA and the drawbacks of VLOOKUP. Do not skip Excel because the job post says SQL.',
      src: S.gdMyntra,
    },
    {
      title: 'Expect a business case about Indian apps',
      body: 'A Flipkart candidate was asked about a Swiggy vs Zomato listing decision for a restaurant, and to estimate the number of Kannada books in India. Know the main metrics of the apps you use daily.',
      src: S.gdFlipkart,
    },
    {
      title: 'One fintech intern loop took two days and was SQL-heavy',
      body: 'A slice Data Analyst Intern candidate in Bengaluru put the first technical round at 80% SQL and 20% Python, followed by a case presentation; the whole process took 2 days.',
      src: S.gdSlice,
    },
  ],

  decision: [
    {
      you: 'A fresher in campus placements',
      focus: 'The online test and SQL basics, then a case or GD',
      firstStep: 'Take two timed aptitude + SQL tests this week and list what you got wrong',
      effort: 'High',
    },
    {
      you: 'An Excel or MIS analyst moving to a tech company',
      focus: 'SQL window functions and a metric case, out loud',
      firstStep: 'Solve 10 window-function questions while explaining each step aloud',
      effort: 'Medium',
    },
    {
      you: 'Switching careers into analytics',
      focus: 'One real project you can defend end to end, plus SQL',
      firstStep: 'Finish one public dataset project with a written recommendation',
      effort: 'High',
    },
    {
      you: 'Aiming at Meta, Amazon or Uber',
      focus:
        'Statistics and A/B tests on top of SQL; Amazon: STAR stories for 2–3 behavioural questions per interview',
      firstStep: 'Practise 3 experiment-design and 3 metric-drop questions, timed',
      effort: 'High',
    },
    {
      you: 'Applying to a startup',
      focus: 'A take-home and how fast you get from raw data to a recommendation',
      firstStep: 'Do one 3-hour take-home on a public dataset and time yourself',
      effort: 'Medium',
    },
  ],

  week: [
    {
      when: '7 days before',
      items: [
        'Ask the recruiter for the round names and whether there is a test or take-home',
        'Do 20 SQL questions out loud: joins, GROUP BY + HAVING, RANK vs DENSE_RANK, LAG',
        'Write 5 project and behavioural stories with a number in each',
      ],
    },
    {
      when: '3 days before',
      items: [
        'Do one timed metric-drop case out loud and score it with the checklist on this page',
        'Revise Excel: pivots, XLOOKUP, a custom ratio in a pivot',
        'Do a full mock interview out loud',
      ],
    },
    {
      when: 'The day before',
      items: [
        'Use the company’s app and write its two most important metrics',
        'Re-read every project on your CV and the tool you used for each',
        'Test camera, microphone and your SQL editor or screen share',
      ],
    },
    {
      when: 'After each round',
      items: [
        'Write down each question within an hour',
        'Fix the query or answer you were unsure of, for the next round',
      ],
    },
  ],

  sources: [
    S.amazon,
    S.acedMeta,
    S.gdUber,
    S.gdMyntra,
    S.gdDeloitte,
    S.gdZs,
    S.gdSlice,
    S.gdFlipkart,
  ],

  faqs: [
    {
      q: 'How many rounds are in a data analyst interview?',
      a: 'In the {nFull} complete loops we mapped, candidates faced {minRounds} to {maxRounds} rounds (median {medRounds}), counting HR rounds. Amazon’s official prep page for student and graduate data roles describes one 45–60 minute interview, then a final round of three to four interviews of 45–60 minutes each.',
    },
    {
      q: 'What SQL questions are asked in a data analyst interview?',
      a: 'Reported rounds ask joins (including self joins), window functions such as RANK and DENSE_RANK, ROLLUP, UNION vs UNION ALL, IN vs EXISTS, and the Nth-highest salary. Say the table grain and the edge cases (ties, NULLs, duplicates) before you write the query.',
    },
    {
      q: 'Is Excel still asked in data analyst interviews?',
      a: 'Yes, often in India. Myntra candidates reported a separate Excel round, and a Flipkart candidate was asked about a custom formula in a pivot table, VBA and the drawbacks of VLOOKUP.',
    },
    {
      q: 'Do data analyst interviews have statistics questions?',
      a: 'In big tech and product-analytics loops, yes: Meta’s reported loop had separate statistics and experimentation rounds, and Amazon’s page asks for an understanding of statistics. Campus written tests can include probability and distributions.',
    },
    {
      q: 'What is asked in the HR round for a data analyst?',
      a: 'Your CV, projects, motivation and why this company. Be ready to explain every tool and project on your CV, and give one project that changed a decision, with a number.',
    },
    {
      q: 'Will I be asked about Power BI or Tableau?',
      a: 'Often, if the job post lists them. Bring one dashboard you built and present it around the one decision it supports: who uses it, the question it answers, and what changed after. Interviewers can ask why you chose each chart.',
    },
    {
      q: 'What should I ask the interviewer at the end?',
      a: 'Ask about the work, not perks: which decisions the team’s analysis feeds, where the data lives and how clean it is, what a strong first 90 days looks like, and which stakeholder you would work with most.',
    },
    {
      q: 'How do I practise for a data analyst interview?',
      a: 'Solve SQL questions out loud, timed, and score each answer with the checklist for its round on this page. Then do a full mock interview so you practise explaining under pressure, and fix your weakest round first.',
    },
  ],
}

export default DATA_ANALYST_TIPS
