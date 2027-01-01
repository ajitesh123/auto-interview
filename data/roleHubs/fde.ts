import type { RoleHub } from './types'

// Reported questions (pages opened 2027-01-01): Exponent on aced.io (Palantir, OpenAI, Databricks), LeetCode
//   Discuss (HackerRank), Glassdoor (Govini, DevRev, Cartesia) and First Round Review (a former Palantir FDE
//   recruiting lead). A question with no `source` is our own. `reportedAt` is the month the report was
//   posted, or the year where the page shows no month.

const fde: RoleHub = {
  slug: 'fde',
  visuals: {
    hero: {
      mp4: '/static/images/roles/fde/hero.mp4',
      image: '/static/images/roles/fde/hero.webp',
      alt: 'Forward Deployed Engineer role hub: interview questions, pay in rupees, dollars, pounds and euros',
    },
    pay: {
      mp4: '/static/images/roles/fde/pay.mp4',
      image: '/static/images/roles/fde/pay.webp',
      alt: 'Median total pay for Forward Deployed Engineers in the US is $220K (Levels.fyi, Nov 2026)',
    },
    og: '/static/images/og-interview-ready.png',
  },
  roleName: 'Forward Deployed Engineer',
  shortName: 'FDE',
  metaTitle: 'Forward Deployed Engineer: Role, Interview & Salary Guide',
  metaDescription:
    'What a forward deployed engineer (FDE) does, how it differs from a software engineer, who hires them, 39 interview questions (19 reported by candidates) and pay.',
  keywords: [
    'forward deployed engineer',
    'forward deployed engineer interview questions',
    'forward deployed engineer salary',
    'forward deployed engineer salary india',
    'palantir forward deployed software engineer interview',
    'what is a forward deployed engineer',
    'forward deployed engineer vs software engineer',
    'fde interview preparation',
  ],
  heroTitle: 'Forward Deployed Engineer: what they do, the interview and the pay',
  heroDescription:
    'A forward deployed engineer (FDE) is a software engineer who works inside one customer’s team to get a product running on that customer’s real data. Below: what the job is day to day, how it differs from a software engineer, who hires FDEs, 39 interview questions with model answers (20 of them reported by candidates or a hiring leader, each linked to its source), and pay.',
  directAnswer:
    "A Forward Deployed Engineer (FDE) is a software engineer who works directly with a customer to get a product working on that customer's real data, systems and workflows. FDEs write production code, but they also scope problems with business stakeholders, travel to customer sites (20% to 50% of the time in the job posts we read) and feed what they learn back to the product team. Interviews test coding, problem decomposition, system design and customer communication.",
  lastUpdated: '2027-01-01',
  story: {
    summary:
      'The Forward Deployed Engineer was born at Palantir, where engineers embedded with customers are known internally as “Deltas”. It took off in 2025, when AI companies such as OpenAI, Anthropic and Cohere built FDE teams to get their models working inside real businesses.',
    born: { when: 'Palantir', what: 'Engineers embedded with customers (“Deltas”)' },
    rise: { when: '2025', what: 'Monthly FDE job listings up 800%+' },
    milestones: [
      {
        when: 'Palantir',
        title: 'Palantir names the role',
        detail:
          'Palantir describes the Forward Deployed Software Engineer, “internally referred to as a Delta”, who defines a customer’s problem and deploys the product to solve it.',
        sourceLabel: 'Palantir blog, Who Wants to be a Delta?',
        sourceUrl: 'https://blog.palantir.com/who-wants-to-be-a-delta-8d2ea948035',
      },
      {
        when: 'Jan–Sep 2025',
        title: 'Listings jump more than 800%',
        detail:
          'Monthly job listings for forward-deployed engineers rose more than 800% between January and September 2025, according to the Financial Times.',
        sourceLabel: 'PYMNTS, citing the Financial Times',
        sourceUrl: 'https://www.pymnts.com/?p=3546498',
      },
      {
        when: '2025–26',
        title: 'AI labs build FDE teams',
        detail:
          'OpenAI, Anthropic and Cohere expanded forward-deployed teams to speed up adoption of their platforms.',
        sourceLabel: 'PYMNTS, citing the Financial Times',
        sourceUrl: 'https://www.pymnts.com/?p=3546498',
      },
    ],
    why: [
      'Getting an AI model to work inside a bank or hospital takes engineering on the customer’s own data and systems, not just a demo.',
      'Customers pay for outcomes, so companies want engineers who own the result from the first call to deployment.',
      'FDEs see every edge case first, which makes them the product team’s best source of what to build next.',
    ],
  },
  aiAngle:
    'Most new FDE roles deploy AI. Know how to build an agent with tools and guardrails, and how to explain to a customer why it failed and what you changed.',
  mustKnow:
    'FDE interviews reward decomposition: take a vague customer problem, break it into parts, ship the smallest useful piece, and say what you would measure.',
  whatTheRoleIs: [
    'A forward deployed engineer is a software engineer who is placed with a customer. Palantir, which made the role famous, says it pioneered the job by embedding engineers directly with customers, and its engineers run projects from the first idea to deployment. AI companies later took up the model, because getting an AI model to work inside a bank, hospital or factory takes engineering, not just a sales demo.',
    'Day to day, a Palantir engineer describes three blocks of work on the company blog: designing, writing and testing workflows; configuring the platform, such as new data models, upgrades and stability fixes; and time set aside for messages, meetings and stand-ups. Code reviews and looking after live systems are part of it too. At an AI lab the output changes but the shape does not: Anthropic’s post asks FDEs to build production apps with its models inside the customer’s systems and to deliver MCP servers, sub-agents and agent skills.',
    'Which companies hire forward deployed engineers? On 1 January 2027 we counted open FDE posts on nine companies’ own job boards: Palantir, Databricks, OpenAI, Cohere, Anthropic, C3 AI, Scale AI, ElevenLabs and Glean. For India, Databricks lists remote FDE roles at three levels; the FDE post asks for 3+ years of experience and 20% travel.',
    'Because you see every customer’s edge cases first, you are also the product team’s eyes in the field. Palantir, Anthropic and Databricks all ask FDEs to send what they learn back, so that one customer’s fix can become a feature for everyone.',
  ],
  expectationLabels: {
    nav: 'B2B vs B2C',
    title: 'What does a forward deployed engineer do?',
    sub: 'Almost all FDE roles are B2B. Read that column first.',
    a: 'B2B',
    b: 'B2C',
    aNote: 'Most roles today',
    differenceTitle: 'FDE vs software engineer, solutions engineer and consultant',
  },
  expectations: {
    b2b: {
      headline:
        'B2B and government (almost all FDE roles): make the platform work inside one customer',
      points: [
        'Scope the problem with the customer: who uses it, which decision or workflow it changes, and how success will be measured.',
        'Connect messy enterprise systems: databases, data warehouses, CRMs, ERPs, document stores and identity providers, often under strict security rules.',
        'Build the solution end to end: data pipelines, an internal app or an AI agent, with logging, tests and access controls good enough for production.',
        "For AI deployments, build the evaluation set from the customer's real examples and show measured accuracy before go-live.",
        'Run the relationship: weekly demos, managing expectations with executives and end users, and saying no to scope that will not deliver value.',
        'Write up repeatable patterns and send them to product and engineering so the next deployment is faster.',
      ],
      metrics: [
        'Time to first value (first workflow live)',
        "Adoption by the customer's end users",
        'Business outcome agreed at kickoff',
        'Accuracy on the customer eval set',
        'Expansion and renewal of the account',
        'Patterns turned into product features',
      ],
    },
    b2c: {
      headline: "B2C (rare): deploy AI into a customer's consumer-facing product",
      points: [
        'Some FDEs work with consumer brands, banks or telecoms to launch AI their end customers use directly, such as support chat, voice agents or shopping assistants.',
        'The bar is higher on latency, scale and safety because thousands of consumers see every mistake within hours.',
        'Expect work on traffic spikes, multilingual users, abuse and handover to human agents.',
        "Success is measured on the customer's consumer metrics, so you work closely with their product and analytics teams.",
      ],
      metrics: [
        'Containment or self-serve resolution rate',
        'Consumer CSAT',
        'p95 latency under peak load',
        'Escalation to human rate',
        'Safety and policy incidents',
      ],
    },
    difference: [
      'Software engineer: builds one feature that many customers use. An FDE builds many things for one customer. That is how Palantir’s own engineers draw the line.',
      'Solutions engineer: mostly helps to win the deal, with demos and technical answers. An FDE mostly builds after the deal is agreed, and owns whether it works.',
      'Consultant: Palantir’s answer is “not really”. FDEs start from a working product and write software on top of it, so they do not begin from zero with each client.',
      'Where you work: on the customer’s systems and under their security rules, not in your own clean stack.',
      'Who you talk to: end users and executives every week, not only other engineers.',
      'Travel: Palantir says up to 25%, Anthropic about 25%, Databricks India 20% and most OpenAI FDE posts up to 50% (posts read 1 January 2027).',
    ],
  },
  skills: [
    {
      area: 'Engineering',
      items: [
        'Strong coding in Python plus TypeScript or Java',
        'SQL and data modelling on messy real data',
        'APIs, authentication and integrations',
        'Shipping and debugging in production',
      ],
    },
    {
      area: 'AI deployment',
      items: [
        'Prompting, retrieval (RAG) and tool calling',
        'Building agents and MCP servers',
        'Designing evals from customer examples',
        'Latency, cost and failure handling',
      ],
    },
    {
      area: 'Customer craft',
      items: [
        'Discovery: turning a vague ask into a scoped problem',
        'Explaining technical trade-offs to non-engineers',
        'Running demos and weekly check-ins',
        'Managing scope and expectations',
      ],
    },
    {
      area: 'Ownership',
      items: [
        'Working with little structure and high ambiguity',
        'Learning a new codebase or domain fast',
        'Writing up patterns for the product team',
        'Comfort with travel and on-site work',
      ],
    },
  ],
  process: [
    {
      companyType: 'Palantir (Forward Deployed Software Engineer)',
      rounds: [
        'Recruiter call focused on motivation and "why Palantir"',
        'Technical screen: live coding or an online assessment (coding, SQL, API task)',
        'Decomposition: break a vague real-world problem into a buildable solution',
        'Learning or re-engineering: extend or debug an unfamiliar codebase',
        'Hiring manager round, often with team matching',
      ],
    },
    {
      companyType: 'AI labs (OpenAI, Anthropic)',
      rounds: [
        'Recruiter screen',
        'Technical screen: practical coding in Python',
        'Build exercise: an LLM app, agent or integration, often take-home',
        'Customer scenario: scope and present a deployment to a mock stakeholder',
        'System design and values interviews',
      ],
    },
    {
      companyType: 'Data and enterprise platforms (Databricks, Salesforce, UiPath)',
      rounds: [
        'Recruiter and hiring manager screens',
        'Coding and SQL round',
        'Solution design for a customer use case on their platform',
        'Presentation or demo to a panel',
        'Behavioural round on customer situations',
      ],
    },
    {
      companyType: 'AI startups and Indian product companies',
      rounds: [
        'Founder or hiring manager call',
        'Take-home: build a small working integration or agent',
        'Walkthrough of your take-home and past projects',
        'Customer roleplay: a difficult stakeholder or a vague brief',
        'Culture and offer conversation',
      ],
    },
  ],
  pay: {
    title: 'Forward deployed engineer salary, and who is hiring',
    intro:
      'Levels.fyi tracks Forward Deployed Engineer as its own title. Samples are smaller than for general software engineers, so we show the FDE data and point to broader software-engineer data where FDE data is thin.',
    tables: [
      {
        region: 'United States',
        currency: 'USD per year (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '$170K',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '$220K' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '$292K' },
          {
            band: '90th percentile',
            experience: 'Typically staff or lead (8+ yrs)',
            value: '$354K',
          },
        ],
        note: 'Forward Deployed Engineer title, United States. Levels.fyi does not publish the sample size for this page. For one employer, Levels.fyi tracks 229 Palantir FDE submissions with a $233K median.',
        sourceLabel: 'Levels.fyi, Forward Deployed Engineer, US',
        sourceUrl: 'https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer',
        asOf: 'Updated Nov 3, 2026',
      },
      {
        region: 'India',
        currency: 'INR, lakh per annum (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '₹16.2 LPA',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '₹17.7 LPA' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '₹42.2 LPA' },
          {
            band: '90th percentile',
            experience: 'Typically staff or lead (8+ yrs)',
            value: '₹55.9 LPA',
          },
        ],
        note: 'Forward Deployed Engineer title, India. The sample is small and not published, which is why the 25th percentile and median sit close together. For comparison, all software engineers in India have a ₹30.6 LPA median across 21,657 salaries.',
        sourceLabel: 'Levels.fyi, Forward Deployed Engineer, India',
        sourceUrl:
          'https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/india',
        asOf: 'Updated Nov 2, 2026',
      },
      {
        region: 'Europe: United Kingdom',
        currency: 'GBP per year (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '£89.6K',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '£140K' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '£174K' },
          {
            band: '90th percentile',
            experience: 'Typically staff or lead (8+ yrs)',
            value: '£201K',
          },
        ],
        note: "Forward Deployed Engineer title, United Kingdom, shown in pounds as reported. London is Europe's largest FDE market. Sample size not published.",
        sourceLabel: 'Levels.fyi, Forward Deployed Engineer, UK',
        sourceUrl:
          'https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/united-kingdom',
        asOf: 'Updated Oct 26, 2026',
      },
      {
        region: 'Europe: Germany',
        currency: 'EUR per year (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '€70.5K',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '€84.9K' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '€102K' },
          {
            band: '90th percentile',
            experience: 'Typically staff or lead (8+ yrs)',
            value: '€126K',
          },
        ],
        note: 'All software engineers in Germany (2,964 salaries), because Levels.fyi has no FDE-specific data for Germany yet. FDE roles usually pay above this baseline. In the Netherlands, Levels.fyi lists an FDE median of €172,081, but no percentiles or sample size.',
        sourceLabel: 'Levels.fyi, Software Engineer, Germany',
        sourceUrl: 'https://www.levels.fyi/t/software-engineer/locations/germany',
        asOf: 'Updated Nov 1, 2026',
      },
    ],
    crossCheck:
      'Posted salary ranges, read on the companies’ own job boards on 1 January 2027: Palantir Forward Deployed Software Engineer, New York, $135,000–$200,000 (1+ years’ experience); Palantir FDSE New Grad, New York and Chicago, $135,000–$145,000; OpenAI Forward Deployed Engineer, Seattle, $185,000–$300,000 plus equity; Anthropic Forward Deployed Engineer, $280,000–$320,000 (4+ years in a technical, customer-facing role). These ranges do not include equity.',
  },
  hiring: {
    title: 'Which companies hire forward deployed engineers?',
    intro:
      'Open FDE posts on nine companies’ own job boards, counted on 1 January 2027. Boards change daily, so open the company’s careers page before you apply.',
    companies: [
      { name: 'Palantir', count: 50, segment: 'Data and AI platform' },
      { name: 'Databricks', count: 41, segment: 'Data and AI platform' },
      { name: 'OpenAI', count: 32, segment: 'AI lab' },
      { name: 'Cohere', count: 11, segment: 'AI lab' },
      { name: 'Anthropic', count: 7, segment: 'AI lab' },
      { name: 'C3 AI', count: 7, segment: 'Enterprise AI' },
      { name: 'Scale AI', count: 7, segment: 'AI data and apps' },
      { name: 'ElevenLabs', count: 4, segment: 'Voice AI' },
      { name: 'Glean', count: 3, segment: 'Enterprise AI search' },
    ],
    method:
      'We read the public job feed behind each company’s careers page and counted posts with “forward deployed” or “FDE” and “engineer” in the title. New-grad posts are in; managers, product managers, internships and deployment leads are out. The same job posted for two cities counts twice. Companies whose boards we could not read this way, such as Salesforce and UnifyApps, are not in the chart, which does not mean they are not hiring.',
    sourceLabel: 'Company job boards (Greenhouse, Lever, Ashby)',
    countLabel: 'Open posts',
    figureSub: 'Open posts with an FDE engineer title, all countries, 1 January 2027.',
    asOf: 'Jan 1, 2027',
  },
  questionGroups: [
    {
      id: 'common',
      title: 'Common opening questions',
      blurb:
        'Every FDE loop starts here. Your answers must show you want customer work, not just coding.',
      questions: [
        {
          q: 'Why do you want to be a forward deployed engineer rather than a software engineer?',
          answer:
            'Show that you want the customer side, not that you are settling for it. A strong answer names what energises you: seeing your code change how a real team works, solving messy problems with no clean spec, and owning the outcome.\n\nBack it with evidence: a time you sat with users, debugged something on a customer call, or built a tool for a non-technical team and watched them use it.',
          lookFor: 'Genuine pull toward customers and outcomes, with a real example.',
        },
        {
          q: 'Tell me about a time you built something for a non-technical user.',
          answer:
            'Use situation, task, action, result. Spend time on how you learned what they actually needed (watching them work, asking about their week), the trade-offs you made to ship fast, and the measurable result, such as hours saved or errors avoided.',
          lookFor: 'Empathy, speed to value, and a number at the end.',
        },
        {
          q: 'How do you handle travelling to customer sites 25–50% of the time?',
          answer:
            'Be honest and practical. Explain what you value in being on site (faster trust, seeing the real workflow) and how you stay productive (clear weekly goals, async updates to your team). If you have constraints, say so; recruiters prefer honesty to a mismatch later.',
          lookFor: 'Realistic expectations about the job.',
        },
        {
          q: 'Why do you want to work at Palantir? (Asked at Palantir, per Exponent)',
          answer:
            'Several candidates report this question. A general answer will not last, because the follow-up is “what do you know about what we do?”\n\nGive three parts. First, one thing Palantir does that you can describe in plain words, such as putting engineers inside a customer’s team to turn its data into daily decisions. Second, your proof: a time you worked that way, with a result. Third, why this side of the business: commercial or government.\n\nBe ready to talk about the work you would not want to do, and say it honestly. Palantir works with defence and government customers, and interviewers want to hear that you have thought about it.\n\nFor another company, keep the shape and change the facts: one customer story, your proof, and why that kind of customer.',
          lookFor:
            'Plain knowledge of what the company does, proof from your own work, and a considered view on its customers.',
          criteria: [
            'Describes the work in plain words',
            'Gives proof from past work',
            'Says why commercial or government',
            'Has an honest view on the mission',
          ],
          reportedAt: 'Nov 2026',
          round: 'Recruiter screen',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6',
          },
        },
        {
          q: 'Tell me about the most complex project you have led. (Asked at OpenAI, per Exponent)',
          answer:
            'Pick one where you made technical calls, not only managed tasks. The candidate who reported this was turned down for not showing enough backend experience, so let the engineering show.\n\nSay in two lines what it did and for whom. Then say what made it complex: scale, unclear needs, old systems, or many teams. Name the two hardest decisions, the options, and why you chose as you did.\n\nGo one level down on the part you built: the data model, the queue, the failure you had to handle. Then give the result with a number and one thing you would do differently.\n\nKeep it to three minutes, and let the interviewer choose where to dig.',
          lookFor: 'Real technical depth, decisions you made yourself, and a result with a number.',
          criteria: [
            'Explains what made it complex',
            'Describes two decisions and the options',
            'Shows hands-on backend depth',
            'Gives a measured result',
          ],
          reportedAt: 'Oct 2026',
          round: 'Phone interview',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/openai-forward-deployed-engineer-interview-9a21ff',
          },
        },
      ],
    },
    {
      id: 'decomposition',
      title: 'Problem decomposition and customer scoping',
      blurb: "Palantir's signature round, now used by many AI companies. Structure out loud.",
      questions: [
        {
          q: 'A hospital says patients wait too long in the emergency room. How would you help?',
          answer:
            'Clarify first: which hospital, how long is "too long", who feels the pain (patients, nurses, administrators), and what decision someone could make differently with better information.\n\nBreak the problem down: arrival forecasting, triage, bed availability, staffing and discharge delays. Ask what data exists (admission records, bed management, staff rosters).\n\nPropose a first deliverable: a live view of bed status and expected discharges for the bed manager, built on existing systems. Define success, such as median wait time and the share of patients seen within the target, and the next steps if it works.',
          lookFor:
            'Clarifying questions, a clear breakdown, a small first deliverable and a success metric.',
        },
        {
          q: 'A logistics company wants to "use AI". Where do you start?',
          answer:
            'Turn the vague ask into a problem. Ask about their biggest costs and delays: fuel, failed deliveries, customer service volume, manual paperwork. Pick one with data available and clear money attached, for example manual processing of delivery documents.\n\nPropose a pilot: extract fields from documents with an LLM, check them against the order system, route exceptions to a human. Agree on accuracy and hours saved as success measures before building.',
          lookFor: 'Pushing back on "use AI" and converging on a measurable pilot.',
        },
        {
          q: 'Find restaurants where people can comfortably talk at a given date and time. (Asked at Palantir, per Exponent, paraphrased)',
          answer:
            'Define “comfortably talk” first. Is it noise level, table spacing, or how full the place is? Assume noise, and ask who the user is: a couple, or a business host?\n\nData to start with: reviews that mention noise, opening hours, size, and busy times. Later, ask users one question after a visit: “could you talk easily?”\n\nModel it by place and time slot, not by place alone. The same restaurant can be quiet at 3pm on Tuesday and loud at 9pm on Friday. For each slot keep a score and how sure you are of it, and give recent evidence more weight.\n\nWhen evidence is thin or disagrees, say so: “probably quiet, 3 reports”. Fall back to similar places at the same hour.\n\nFirst version: one city area, a date and time box, a ranked list with the reason for each place. Measure success by asking after the visit whether people could talk.',
          lookFor:
            'A definition before a design, scores by time slot, honest handling of weak data, and a small first version.',
          criteria: [
            'Defines the vague term',
            'Scores each place by time slot',
            'Handles thin or conflicting evidence',
            'Proposes a small first version and a measure',
          ],
          reportedAt: 'Nov 2026',
          round: 'Virtual onsite: decomposition',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-2d15ae',
          },
        },
        {
          q: 'You have trip data from 8,000 New York taxi drivers. What would you build for them? (Asked at Palantir, per Exponent, paraphrased)',
          answer:
            'Choose a goal first. “Make life easier” could mean more income, fewer empty miles or shorter days. Say you will take empty time between trips, and check that drivers care about it.\n\nProblem: after a drop-off, where should I go next? From past trips you can estimate pickups and typical fare by zone, hour and weekday. Show the driver two or three nearby zones, with the expected wait and the drive to get there.\n\nThe trap: if every driver gets the same advice, they all go to one corner. Count how many drivers you have sent to a zone, and lower its score as it fills.\n\nFirst week: a simple table of zone by hour, updated each night, shown on a phone to 50 volunteers. Live traffic and events come later.\n\nMeasure empty minutes per shift against a similar group without the tool. Name the data risk: trips show where people live, so group by zone.',
          lookFor:
            'A clear goal, a simple first version from the data given, the crowding problem, and a fair test.',
          criteria: [
            'Picks one goal and checks it',
            'Builds something simple from past trips',
            'Avoids sending everyone to one place',
            'Measures against a comparison group',
          ],
          reportedAt: 'Nov 2026',
          round: 'Final round',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6',
          },
        },
        {
          q: 'Design a system that helps employees organise meetups around hobbies. (Asked at Palantir, per Exponent, paraphrased)',
          answer:
            'The candidate also had to write code for one core feature, so keep the design small enough to build.\n\nAsk: how big is the company, one office or many, and what goes wrong today? Say the problem is that people do not know who shares their interest.\n\nCore objects: user, interest, event, attendance. An event has a host, place, time, capacity and interests. Main actions: pick interests, create an event, see suggested events, join, and cancel.\n\nDesign: a web app with an API and a relational database, a calendar link, and reminders by chat or email. Suggest events by shared interest, office and free time.\n\nThe feature to code: join an event. Check the capacity and add the person in one transaction, so two people cannot take the last seat. Add a waiting list, and move the first person up when someone cancels.\n\nMeasure events that really took place and people who came back for a second one.',
          lookFor:
            'Questions before design, a small data model, one feature built properly, and a measure of real use.',
          criteria: [
            'Asks about users and the real problem',
            'Names the core objects',
            'Handles the last-seat race',
            'Measures repeat attendance',
          ],
          reportedAt: '2026',
          round: 'Technical interview',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6b1d4a',
          },
        },
        {
          q: 'You have city traffic data. Build a system to improve traffic. (Asked at Databricks, per Exponent, paraphrased)',
          answer:
            'Start with the stakeholder. A traffic control room, a bus operator and a road planner need different things. Take the control room, which can change signal timing today.\n\nPick one measure: average delay at the 20 worst junctions in rush hour. Ask what data there is: road sensors, cameras, GPS from buses, signal plans, roadworks and events, and how late each feed arrives.\n\nParts: bring the feeds into one place, clean them and match them to road segments, compute delay per junction every few minutes, compare with normal for that hour, and alert an operator with a suggested signal plan. A person approves the change.\n\nFirst version: one corridor and last month’s data, to show where the delay is and which plan would have helped. Then run it live.\n\nCheck side effects: a faster main road may push queues into side streets. Compare with a similar corridor left unchanged.',
          lookFor:
            'A named stakeholder, one success measure, clear components and a check for side effects.',
          criteria: [
            'Names the stakeholder and end user',
            'Picks one success measure',
            'Breaks the system into clear parts',
            'Starts with one corridor and checks side effects',
          ],
          reportedAt: 'Aug 2026',
          round: 'Technical interview: decomposition',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a',
          },
        },
        {
          q: 'How would you design a solution to detect insider trading? (Asked at Palantir, per First Round Review, paraphrased)',
          answer:
            'A former Palantir lead for hiring this role describes the case in First Round Review (linked in the resources below). Palantir explained insider trading, then asked what data you need, what you would ask the customer and what you would look for.\n\nRestate it: someone trades on important news before it is public. Ask the customer: are you a bank watching its own staff, or a regulator? What happens after an alert? How many can your team review in a day?\n\nData: trades with times, prices of each stock, company news with release times, staff lists and who worked on which deal, and communications where the law allows.\n\nLook for: trades just before big news, much larger than that person’s normal, in a stock they rarely trade, with a link to someone who knew. One sign is weak. Several together are worth a look.\n\nBuild: a ranked list of cases for an investigator, each with a timeline of trade, news and links. The tool suggests and a person decides.\n\nMeasure how many reviewed cases were worth opening, and test on known past cases.',
          lookFor:
            'Good questions to the customer, the right data, signals that combine, and a person making the decision.',
          criteria: [
            'Asks who the customer is and what they do next',
            'Lists trades, news and relationship data',
            'Combines several signals',
            'Keeps an investigator in charge',
          ],
          reportedAt: 'Feb 2026',
          round: 'Case interview',
          source: {
            label: 'First Round Review',
          },
        },
        {
          q: "A customer's executive and their engineers want different things. What do you do?",
          answer:
            "Understand both goals. Usually the executive wants an outcome and the engineers worry about risk or workload. Find the version of the project that serves the executive's outcome while addressing the engineers' concerns, such as phased rollout or shared ownership. Put the agreed plan and success measures in writing and check in weekly.",
          lookFor: 'Stakeholder judgement and written alignment.',
        },
        {
          q: "How would you scope a 6-week AI pilot for a bank's customer support team?",
          answer:
            'Week 1: map top contact reasons, pick two high-volume, low-risk ones (card status, statement requests). Agree on data access and security review.\n\nWeeks 2–4: build the agent with retrieval over approved policy documents, tool calls to read-only account APIs, and a human handoff. Build an eval set from 200 real anonymised conversations.\n\nWeeks 5–6: shadow mode, then a small live rollout. Success: accuracy on the eval set, containment rate, CSAT and zero policy violations. End with a go or no-go review.',
          lookFor: 'Realistic phasing, security awareness and pre-agreed success criteria.',
        },
      ],
    },
    {
      id: 'coding',
      title: 'Coding, data and debugging',
      blurb: 'Practical problems, not puzzles. Expect messy inputs and real-world framing.',
      questions: [
        {
          q: 'Given a CSV of transactions with duplicates and missing fields, produce daily totals per customer.',
          answer:
            'Clarify what counts as a duplicate (same id, or same amount and timestamp?) and how to treat missing values. Then: parse with a tolerant reader, normalise types and time zones, drop or flag duplicates, group by customer and date, and sum. Write a couple of tests for edge cases (empty file, all duplicates, bad dates) and say how you would run it daily at scale (a scheduled job or SQL in the warehouse).',
          lookFor: 'Clarifying data rules, clean code and tests.',
        },
        {
          q: 'SQL: list every auction lot, even with no bids, with bid count, current price and latest bidder. (Asked at HackerRank, per LeetCode Discuss, paraphrased)',
          answer:
            'The report gives no table names, so state your own: lots(id, start_price) and bids(id, lot_id, bidder_id, amount, created_at).\n\n“Even with no bids” means a LEFT JOIN from lots:\n\n```sql\nSELECT l.id,\n  COUNT(b.id) AS bid_count,\n  COALESCE(MAX(b.amount), l.start_price) AS current_price,\n  (SELECT b2.bidder_id FROM bids b2 WHERE b2.lot_id = l.id ORDER BY b2.created_at DESC, b2.id DESC LIMIT 1) AS latest_bidder\nFROM lots l\nLEFT JOIN bids b ON b.lot_id = l.id\nGROUP BY l.id, l.start_price;\n```\n\nPoint out two traps. COUNT(*) would show 1 for a lot with no bids, so count b.id. And a filter on bids in the WHERE clause would remove the empty lots, so put it in the ON clause.\n\nAsk what the price of a lot with no bids should be: the start price, zero or blank. An index on bids(lot_id, created_at) helps the latest-bidder lookup.',
          lookFor:
            'A LEFT JOIN that keeps empty lots, the right count, and a clear rule for the latest bid.',
          criteria: [
            'Keeps lots with zero bids',
            'Counts b.id, not every row',
            'Finds the latest bidder with a tie-break',
            'Asks about the price when there are no bids',
          ],
          reportedAt: 'Nov 2026',
          round: 'Online assessment',
          source: { label: 'LeetCode Discuss', url: 'https://leetcode.com/discuss/post/8627292/' },
        },
        {
          q: 'Call a paginated REST API, parse the responses and compute the result. (Asked at HackerRank, per LeetCode Discuss, paraphrased)',
          answer:
            'Read one response by hand first. Find out how paging works: a page number with a total, or a cursor or next link that is empty at the end.\n\nWrite it in three parts: fetch one page, loop over the pages, compute the answer. Keep the computing apart, so you can test it with fixed data.\n\nIn the loop: start at page 1, add the items, and stop when you reach the last page or the cursor is empty. Keep a running total instead of holding everything in memory if that is enough.\n\nDo not forget a timeout on each request, a check of the status code, a retry with a wait on 429 and 5xx, and missing or null fields in the data.\n\nSay what happens if page 7 fails: stop with a clear error, and never return a total that is silently wrong.\n\nTest an empty list, one page, and the exact page limit.',
          lookFor:
            'A correct paging loop, parsing kept apart from network code, and no silently wrong totals.',
          criteria: [
            'Finds out how paging ends',
            'Separates fetching from computing',
            'Handles timeouts, 429 and missing fields',
            'Fails loudly on a missing page',
          ],
          reportedAt: 'Nov 2026',
          round: 'Round 1: technical',
          source: { label: 'LeetCode Discuss', url: 'https://leetcode.com/discuss/post/8627292/' },
        },
        {
          q: 'This road-network code says a reachable town cannot be reached. Find and fix the bug. (Asked at Palantir, per Exponent, paraphrased)',
          answer:
            'Make the failure small first. Build a network of three towns where you can see the path by eye, and write a test that fails.\n\nThen follow that one input through the code. Check the usual places in a graph search: are two-way roads added in both directions? Is a town marked as visited at the right time? Does the search give up when the first branch fails, instead of trying the next?\n\nWatch for zero. If a function returns the travel time and the caller writes “if result”, a real path with total time 0 looks like a failure. Return None for “no path” and check for None.\n\nFix the cause, not the one test. Run all tests, and add cases for a start equal to the end, a cycle, and a town that really cannot be reached.\n\nThe reported follow-up was to return the travel time of any valid path. Carry the time so far along with each town in the search.',
          lookFor:
            'A small failing test, a traced path through the code, the root cause and new tests.',
          criteria: [
            'Reproduces the bug with a small case',
            'Traces one input through the code',
            'Separates “no path” from a cost of 0',
            'Adds tests for cycles and true dead ends',
          ],
          reportedAt: 'Nov 2026',
          round: 'Virtual onsite: debugging',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-2d15ae',
          },
        },
        {
          q: 'Customers are receiving duplicate risk alerts. Find out why and fix it. (Asked at Palantir, per Exponent, paraphrased)',
          answer:
            'Get facts first: since when, which customers, and are the two alerts identical? Take one real pair and compare ids and times.\n\nSplit the problem: did the same event come in twice, or did one event get handled twice? Logs with an event id answer this. A common cause is a retry: the alert was sent, the reply timed out, and the job ran again.\n\nFix it by giving each alert a key built from the customer, rule and event. Save the key under a unique constraint and send only if it is new. Two workers running at once are then safe as well. Sending and saving cannot be fully atomic, so pass the same key to the alert service if it accepts one.\n\nRelease behind a flag and watch the duplicate rate.\n\nTell the customer in plain words: “One slow reply made our system send the same alert again. No alerts were missed. We have fixed it and are watching it.” Say “none were missed” only after you have checked it.',
          lookFor:
            'Evidence before a fix, a unique key enforced in storage, and an honest message to the customer.',
          criteria: [
            'Compares one real pair of duplicates',
            'Separates repeated input from repeated handling',
            'Enforces a unique key',
            'Explains it without jargon',
          ],
          reportedAt: 'Nov 2026',
          round: 'Final round',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6',
          },
        },
        {
          q: 'You have one hour to learn a new library and add a feature. How do you work?',
          answer:
            'Spend the first ten minutes on the README, examples and the main types or functions. Get a minimal example running, then build the feature in small steps, testing each one. Ask the interviewer questions when you are blocked; this round tests how you learn, not whether you already know the library.',
          lookFor: 'Fast learning with small verified steps.',
        },
        {
          q: 'Add support for alert rules that combine conditions with AND and OR. (Asked at Palantir, per Exponent, paraphrased)',
          answer:
            'The reported example: revenue above 1M and region US, or a risk score above 0.8. Store the rule as a tree, not as a string and not as more if-else lines.\n\nTwo kinds of node: a condition (field, operator, value) and a group (AND or OR, with a list of children). To evaluate, a condition compares one field, and a group calls its children and combines the results. That is a short recursive function. A new operator is one entry in a lookup table.\n\nCheck rules when they are saved: known field, right type, no empty group. Decide what a missing value means, for example the condition is false, and write that down. Never run the customer’s text with eval.\n\nFor trust, return the reason too: “fired because risk_score 0.91 is above 0.8”. Log the rule version and the input values for audit.\n\nIf it is needed tomorrow, ship AND, OR and the existing operators, with rules entered as JSON. The visual editor can wait.',
          lookFor:
            'A tree with a small recursive evaluator, checks on save, an explanation for each alert, and a sensible first cut.',
          criteria: [
            'Models the rule as a tree',
            'Evaluates it recursively',
            'Validates rules and never uses eval',
            'Explains why an alert fired',
          ],
          reportedAt: 'Nov 2026',
          round: 'Final round',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6',
          },
        },
        {
          q: 'Jobs depend on other jobs. Return a valid execution order. (Asked at Palantir, per Exponent, paraphrased)',
          answer:
            'This is a topological sort. Draw each job as a node, with an arrow from a job to the ones that wait for it.\n\nKahn’s method: count how many dependencies each job has. Put all jobs with zero in a queue. Take one, add it to the order, and reduce the count of each job that waits for it. When a count reaches zero, add that job to the queue.\n\nIf the order has fewer jobs than the input, there is a cycle and no valid order. Raise an error that names the jobs left over, because a user will need that.\n\nTime and space are O(V + E) for V jobs and E dependencies. Several orders may be valid. If the output must be the same each run, use a min-heap in place of the queue, which makes it O(V log V + E).\n\nTest: no jobs, no dependencies, a diamond shape, a cycle, and a dependency that is not in the list.',
          lookFor: 'Topological sort, cycle detection with a useful error, and the complexity.',
          criteria: [
            'Recognises a topological sort',
            'Detects cycles',
            'States O(V + E)',
            'Tests a diamond, a cycle and a missing job',
          ],
          reportedAt: 'Nov 2026',
          round: 'Technical interview',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6',
          },
        },
        {
          q: 'Implement a trie, then debug a small voice AI codebase. (Asked at Cartesia, per Glassdoor, paraphrased)',
          answer:
            'These look like two tasks: one on data structures, one on reading code.\n\nTrie: each node has a map from character to child and a flag for “a word ends here”. Insert walks the word and creates missing nodes. Search walks it and checks the flag at the end. A prefix search is the same walk without the flag. Each costs O(L) for a word of length L. The usual mistake is to forget the flag, so that “car” is found when only “card” was added.\n\nVoice code: follow the audio through the steps: microphone, speech to text, model, text to speech, speaker. Log the time and size at each step to see where it stops. Common faults are a wrong sample rate (speech sounds too fast or slow), a blocking call inside async code, audio chunks out of order, and old audio still playing after the caller interrupts.\n\nFix one thing, test, and say what you are checking as you go.',
          lookFor:
            'A correct trie with the end-of-word flag, and a step-by-step way to find a fault in an audio pipeline.',
          criteria: [
            'Uses an end-of-word flag',
            'States O(L) per operation',
            'Traces audio step by step',
            'Changes one thing at a time',
          ],
          reportedAt: 'Jun 2026',
          round: 'Debugging and DSA rounds',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.com.au/Interview/Cartesia-Interview-E10118282-RVW104217187.htm',
          },
        },
      ],
    },
    {
      id: 'ai-deployment',
      title: 'AI deployment and system design',
      blurb: 'Most new FDE roles are AI deployments. Know these patterns cold.',
      questions: [
        {
          q: 'Build semantic search over Amazon products so that ChatGPT can use it. (Asked at OpenAI, per Exponent, paraphrased)',
          answer:
            'This was a take-home with a week to finish, then a walk-through. Start by writing down the use case: a shopper describes a need in a chat, and the assistant must return a few real products that fit.\n\nData: clean titles, descriptions, category, price, rating and stock. Embed a short text built from title, category and key features.\n\nSearch: take hard limits out of the request (under $50, size 9, in stock) and apply them as filters, because embeddings are poor at numbers. Then combine meaning with keyword search for brands and model names, and rerank the top 50.\n\nFor ChatGPT, offer one tool, search_products, with clear inputs (query, maximum price, category) and a small output: id, title, price, link and why it matched. Return an empty list when nothing fits, so the model does not invent a product.\n\nTest with 50 written queries and the products you would accept. Report how often one is in the top 5, and the latency.\n\nIn the walk-through, say what you left out and why.',
          lookFor:
            'A use case first, filters for hard limits, a clean tool for the model, and a small test with numbers.',
          criteria: [
            'Starts from the shopper’s need',
            'Uses filters for price and stock',
            'Designs a simple tool with clear inputs',
            'Measures results on test queries',
          ],
          reportedAt: 'Aug 2026',
          round: 'Take-home',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/openai-forward-deployed-engineer-interview-0b9c09',
          },
        },
        {
          q: 'Design an integration between HackerRank and a customer’s applicant tracking system. (Asked at HackerRank, per LeetCode Discuss, paraphrased)',
          answer:
            'An applicant tracking system (ATS) is where recruiters manage candidates. Agree on the flow: a recruiter moves a candidate to “test”, an invite goes out, the candidate takes the test, and the score returns to the ATS.\n\nDecide who owns what. The ATS owns the candidate. HackerRank owns the test and the attempt. Keep a mapping table from ATS candidate id to attempt id.\n\nSending the invite: the ATS calls our API with an idempotency key, so a retry does not invite the person twice.\n\nReturning the score: use a webhook, because it is fast and avoids constant polling. Sign it, retry it with growing waits, and accept that it may arrive twice or out of order. Add a slow poll each night to catch what was missed.\n\nFor the first import of old candidates, page through the API and save the cursor, so you can resume.\n\nCover access: one set of credentials per customer, least access, and a rule for deleting candidate data.',
          lookFor:
            'Clear ownership of data, webhooks with a polling back-up, safe repeats and care with personal data.',
          criteria: [
            'Maps the flow and who owns each record',
            'Compares webhooks with polling',
            'Handles duplicates and retries',
            'Covers credentials and personal data',
          ],
          reportedAt: 'Nov 2026',
          round: 'Round 1: technical',
          source: { label: 'LeetCode Discuss', url: 'https://leetcode.com/discuss/post/8627292/' },
        },
        {
          q: 'Build an entity reconciliation system whose output is ready for prediction. (Asked at Govini, per Glassdoor, paraphrased)',
          answer:
            'Entity reconciliation means deciding which records are the same real thing: “IBM Corp” and “International Business Machines”. This was a take-home, so agree on the scope in writing first.\n\n1. Clean: lower case, strip punctuation and legal endings, standard addresses.\n\n2. Block: compare only records that share something, such as a postcode or the first letters of the name. Comparing every pair of 100,000 records is about 5 billion pairs.\n\n3. Score each pair: name similarity, address, exact ids. Start with simple weights, and train a small model if you have labels.\n\n4. Decide with two thresholds: merge above the high one, reject below the low one, and send the middle to a person.\n\n5. Group the matches and write one clean record per entity, with a stable id and links back to the sources. That table is what a prediction model can use.\n\nMeasure precision and recall on a few hundred pairs labelled by hand. Say which mistake is worse: a wrong merge is usually harder to undo.\n\nShip a README, tests and one command to run it.',
          lookFor:
            'Cleaning, blocking, scoring and review in the right order, measured on labelled pairs, with a written scope.',
          criteria: [
            'Uses blocking to avoid comparing every pair',
            'Scores pairs and sends unclear ones to a person',
            'Keeps links back to the source records',
            'Measures precision and recall',
          ],
          reportedAt: 'May 2026',
          round: 'Take-home',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.co.in/Interview/Govini-Interview-E675205-RVW104181252.htm',
          },
        },
        {
          q: 'Design a deduplication store. (Asked at DevRev, per Glassdoor)',
          answer:
            'A deduplication store answers one question: have I seen this item before? Ask what counts as the same item, how long to remember it, how many arrive per second, and which mistake is worse: letting a copy through or dropping a real item.\n\nKey: use the event id if there is one. If not, hash the fields that define the item.\n\nThe check and the save must be one atomic step, or two workers can both see “new”. In Redis that is SET key value NX EX seconds. In a database it is a unique constraint with INSERT ... ON CONFLICT DO NOTHING.\n\nFailure case: a worker saves the key and then crashes before doing the work, and the item is lost. Save a status (in progress, done) with a short expiry, and mark it done at the end.\n\nSize it: 1,000 events a second kept for a day is 86.4 million keys. At about 100 bytes each that is roughly 9 GB, so split by key hash. A Bloom filter saves memory but sometimes says “seen” for a new item, so use it only as a first check.',
          lookFor: 'A clear rule for “same”, an atomic check, the crash case and a size estimate.',
          criteria: [
            'Defines what counts as a duplicate',
            'Makes check and save atomic',
            'Handles a crash after the save',
            'Estimates storage and expiry',
          ],
          reportedAt: 'May 2026',
          round: 'Second technical round',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.ca/Interview/DevRev-Forward-Deployed-Engineer-Interview-Questions-EI_IE5463314.0,6_KO7,32.htm',
          },
        },
        {
          q: 'The customer says the AI gives wrong answers. How do you debug it?',
          answer:
            'Collect 20–50 failing examples. For each, check: was the right document retrieved, was it in the prompt, did the model misread it, or is the source itself wrong? Group the failures. Fixes differ: better chunking or filters for retrieval misses, prompt changes for reasoning errors, data fixes for bad sources. Add the cases to the eval set so they stay fixed.',
          lookFor: 'Separating retrieval, generation and data problems.',
        },
        {
          q: 'What is an MCP server and when would you build one for a customer?',
          answer:
            'The Model Context Protocol (MCP) is an open standard for connecting AI applications to tools and data. An MCP server exposes a system, such as a ticketing tool or a database, as tools a model can call. Build one when a customer wants several AI apps or agents to use the same internal system safely, with consistent permissions and logging, instead of custom glue for each app.',
          lookFor: 'A clear definition and a practical reason to use it.',
        },
        {
          q: 'How do you keep customer data safe when deploying an LLM application?',
          answer:
            "Follow the customer's data rules: where data can be processed, retention, and whether it can train models. Use least-privilege access for tools, redact sensitive fields where possible, log access, protect against prompt injection by treating retrieved content as data, and get security review sign-off before launch.",
          lookFor: 'Security as a design input, not an afterthought.',
        },
        {
          q: 'Latency is too high for a voice agent you deployed. What do you change?',
          answer:
            'Measure each step: speech-to-text, model time to first token, tool calls and text-to-speech. Then stream every stage, use a faster model for the first response, run tool calls in parallel or ahead of time, shorten prompts, and keep the conversation state small. Re-measure p95, not just the average.',
          lookFor: 'Measuring before optimising, and voice-specific levers.',
        },
        {
          q: "How would you design an evaluation for a customer's document-extraction pipeline?",
          answer:
            'Sample real documents across types and quality, including bad scans. Have the customer label the expected fields. Measure field-level precision and recall, plus the share of documents fully correct. Track cost and latency per document and set thresholds for automatic approval versus human review.',
          lookFor: 'Customer-labelled data and thresholds tied to workflow.',
        },
        {
          q: 'When should you write custom code for one customer versus push for a product feature?',
          answer:
            'Write custom code when it unblocks a valuable customer quickly and is unlikely to repeat. Push for a product feature when you see the same need in several customers or the custom code would be expensive to maintain. Document the pattern either way and share it with product with evidence: number of customers, revenue at stake and workaround cost.',
          lookFor: 'Balancing customer speed with product leverage.',
        },
      ],
    },
    {
      id: 'customer',
      title: 'Customer scenarios and behavioural',
      blurb: 'Interviewers often roleplay the customer. Stay calm, curious and concrete.',
      questions: [
        {
          q: 'The customer wants a feature by Friday that you think is a bad idea. What do you do?',
          answer:
            'Ask what problem the feature solves and why Friday matters. Often there is a simpler way to meet the real need by Friday. Explain the risk in their terms, offer the alternative and, if they still want it, agree on what is in and out and document the trade-off.',
          lookFor: 'Curiosity before pushback, and a constructive alternative.',
        },
        {
          q: 'What would you do when a deployment is going badly? (Asked at Palantir, per Exponent)',
          answer:
            'Answer in order: stop the harm, find the facts, reset the plan.\n\nFirst, is anyone hurt by it right now? If wrong results reach users, roll back or switch to the old process today.\n\nThen find out what “badly” means. The system may be failing, people may not be using it, or the goal may have changed. Each needs a different fix. Talk to two or three real users, not only the sponsor.\n\nTell the customer early, before they tell you: what is wrong, what it affects, what you are doing, and when you will update them next. Keep that promise even if the update is “no news yet”.\n\nReset to a smaller goal you can reach in two weeks, with one measure you both agree on. Ask your own company for help early.\n\nFinish with a real example and what you changed after it.',
          lookFor:
            'Limiting harm first, finding the true cause, early and honest updates, and a smaller agreed goal.',
          criteria: [
            'Limits the harm first',
            'Finds out what is really failing',
            'Tells the customer early',
            'Resets to a smaller agreed goal',
          ],
          reportedAt: 'Nov 2026',
          round: 'Hiring manager round',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6',
          },
        },
        {
          q: 'A customer engineer is hostile and blocks your access to their systems. How do you handle it?',
          answer:
            'Understand their concern: security, extra workload or feeling bypassed. Meet them, show exactly what access you need and why, offer to work within their process, and give them credit for the result. Escalate only if the project is at real risk, and do it transparently.',
          lookFor: 'Turning a blocker into an ally.',
        },
        {
          q: 'Explain a technical trade-off to a non-technical executive.',
          answer:
            'Pick a real example, such as faster delivery with a manual step versus a fully automated version in six more weeks. Use their language: cost, risk, time and outcome. Recommend one option and say what would change your mind.',
          lookFor: 'Plain language and a clear recommendation.',
        },
        {
          q: 'Tell me about a time you had to learn a new domain quickly.',
          answer:
            'Describe how you learned: talking to experts, reading their documents, shadowing users, writing a glossary. Show how quickly you became useful and what you delivered.',
          lookFor: 'A repeatable learning method.',
        },
        {
          q: 'Tell me about a time you worked with a user whose requirements were unclear. (Asked at Palantir, per Exponent, paraphrased)',
          answer:
            'Choose a story where the first request was not what the person needed.\n\nSituation: who the user was and what they asked for, in their words. Then show how you found the real need. You watched them do the task, asked for the last three examples, or asked “what would you do with this if you had it today?”\n\nAction: you put something rough in front of them within days, a sketch or a small working version, and changed it after they used it. Say what you wrote down and agreed, so the scope did not keep moving.\n\nResult: what changed for them, with a number if you have one.\n\nEnd with your habit now, such as writing one sentence on who will use it and for which decision before any code.',
          lookFor:
            'How you found the real need, a quick rough version, a written agreement and a result.',
          criteria: [
            'Shows how the real need was found',
            'Put a rough version in front of the user',
            'Wrote down what was agreed',
            'Gives a result for the user',
          ],
          reportedAt: 'Nov 2026',
          round: 'Recruiter screen',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6',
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
        'Day 1: Write your "why FDE" story and pick 6 customer-facing stories.',
        'Day 2: Practise 2 decomposition questions out loud, 45 minutes each.',
        'Day 3: Do 4 practical coding problems and 3 SQL window-function queries.',
        'Day 4: Learn RAG, tool calling, MCP and evals well enough to sketch an architecture.',
        'Day 5: Do one "learn a new library in an hour" exercise from scratch.',
        'Day 6: Take a full AI mock interview with a customer-roleplay question.',
        "Day 7: Research the company's customers and deployments; prepare 3 questions.",
      ],
    },
    {
      days: '14 days',
      title: 'Two weeks to build depth',
      tasks: [
        'Week 1: Everything in the 7-day plan.',
        'Week 2: Build a small agent with retrieval and one tool, plus a 30-example eval, and write it up.',
        'Practise two system design questions framed as customer deployments.',
        'Do two mock interviews: one decomposition, one customer roleplay.',
      ],
    },
    {
      days: '30 days',
      title: 'A month to switch into FDE',
      tasks: [
        'Week 1: Coding and SQL foundations on messy data; daily practical problems.',
        "Week 2: Build and deploy an AI integration for a real user (a friend's business, a college club).",
        'Week 3: Decomposition and system design practice; record and review.',
        'Week 4: Behavioural stories, company research, three mock interviews and referral outreach to FDEs.',
      ],
    },
  ],
  resources: [
    {
      title: 'So you want to hire a forward deployed engineer (First Round Review)',
      url: 'https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/',
      kind: 'Article',
      why: 'People who hired FDEs explain what they test, including a former Palantir FDE recruiting lead (Feb 2026).',
      free: true,
    },
    {
      title: 'Palantir Forward Deployed Software Engineer posting',
      url: 'https://jobs.lever.co/palantir/dab396d4-2f14-4796-aac0-0d82883dccf0',
      kind: 'Job description',
      why: "The original FDE role in Palantir's own words, with responsibilities and pay range.",
      free: true,
    },
    {
      title: 'A day in the life of a Palantir Forward Deployed Software Engineer',
      url: 'https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1',
      kind: 'Article',
      why: 'A working FDE explains the day, and how it differs from a software engineer and a consultant (2020).',
      free: true,
    },
    {
      title: 'Databricks Forward Deployed Engineer posting, India (remote)',
      url: 'https://databricks.com/company/careers/open-positions/job?gh_jid=8876613002',
      kind: 'Job description',
      why: 'A live India FDE post: 3+ years, 20% travel, data and AI projects built with customers.',
      free: true,
    },
    {
      title: 'Anthropic Forward Deployed Engineer posting',
      url: 'https://job-boards.greenhouse.io/anthropic/jobs/5302966008',
      kind: 'Job description',
      why: 'What an AI-lab FDE builds: MCP servers, sub-agents, evals and production deployments.',
      free: true,
    },
    {
      title: 'Building effective agents (Anthropic)',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      kind: 'Guide',
      why: 'The clearest guide to agent patterns and when simpler workflows are better.',
      free: true,
    },
    {
      title: 'OpenAI Cookbook',
      url: 'https://developers.openai.com/cookbook',
      kind: 'Guide',
      why: 'Worked examples of retrieval, tool calling and evaluations.',
      free: true,
    },
    {
      title: 'System Design Primer',
      url: 'https://github.com/donnemartin/system-design-primer',
      kind: 'Guide',
      why: 'Free, widely used system design fundamentals for the design round.',
      free: true,
    },
    {
      title: "AI Engineering by Chip Huyen (O'Reilly)",
      url: 'https://www.oreilly.com/library/view/ai-engineering/9781098166298/',
      kind: 'Book',
      why: 'Building and evaluating applications on foundation models, end to end.',
    },
    {
      title: 'Build a real-time voice AI agent in Python',
      url: '/blog/build-your-first-real-time-voice-ai-agent-python-2026',
      kind: 'Our guide',
      why: 'A hands-on project that shows deployment skills in interviews.',
      free: true,
    },
    {
      title: 'Software engineer interview questions',
      url: '/interview-questions/software-engineer',
      kind: 'Our guide',
      why: 'Core engineering questions to pair with the FDE bank above.',
      free: true,
    },
    {
      title: 'Best coding interview platforms',
      url: '/blog/best-coding-interview-platforms',
      kind: 'Our guide',
      why: 'Where to practise the coding and SQL rounds.',
      free: true,
    },
  ],
  related: [
    { label: 'FDE salary: posted offers, US and India', href: '/fde/salary' },
    { label: 'FDE resume guide', href: '/fde/resume' },
    { label: 'Software engineer resume template', href: '/cv-templates/software-engineer' },
    { label: 'Free AI mock interview', href: '/free-mock-interview' },
    { label: 'AI Product Manager hub', href: '/aipm' },
    { label: 'Best AI hackathon tools', href: '/blog/best-ai-hackathon-tools-2026' },
  ],
  faqs: [
    {
      q: 'What is a forward deployed engineer?',
      a: 'A forward deployed engineer is a software engineer who works directly with customers to make a product work on their real data and workflows. FDEs write production code, scope problems with business stakeholders and often travel to customer sites. The role started at Palantir and is now common at AI companies.',
    },
    {
      q: 'What does a forward deployed engineer do day to day?',
      a: 'Most of the day goes on building: writing and testing workflows, connecting the customer’s data, and configuring or fixing the product on their systems. The rest is customer work: stand-ups, demos, questions from users and agreeing what to build next. A Palantir engineer describes this mix on the company’s blog.',
    },
    {
      q: 'What is the difference between a forward deployed engineer and a software engineer?',
      a: 'Both write production code. A software engineer usually builds one feature for many customers. A forward deployed engineer builds many things for one customer, on that customer’s data and systems, and talks to its users and executives every week.',
    },
    {
      q: 'Which companies hire forward deployed engineers?',
      a: 'On 1 January 2027, Palantir, Databricks, OpenAI, Cohere, Anthropic, C3 AI, Scale AI, ElevenLabs and Glean all had open forward deployed engineer posts on their own job boards. Databricks had remote roles for India.',
    },
    {
      q: 'How much does a forward deployed engineer earn?',
      a: 'Levels.fyi reports a median total compensation of $220,000 for Forward Deployed Engineers in the US and about ₹17.7 lakh in India (small sample), as of November 2026. Posted ranges on 1 January 2027 include $135,000–$200,000 at Palantir in New York and $280,000–$320,000 at Anthropic for experienced FDEs.',
    },
    {
      q: 'Is a forward deployed engineer the same as a solutions engineer?',
      a: "No. Solutions engineers mainly support sales with demos and technical answers before a deal. Forward deployed engineers mainly build and deploy production solutions after or during a deal, and own the customer's outcome. Many FDEs write far more code.",
    },
    {
      q: 'What is the Palantir decomposition interview?',
      a: 'It is a round where you are given a vague real-world problem and must break it into parts, ask clarifying questions and sketch a buildable solution, including data and systems. Interviewers assess structure, judgement and communication more than a single right answer.',
    },
    {
      q: 'Can freshers become forward deployed engineers?',
      a: 'Yes. Palantir hires new graduates into its Forward Deployed Software Engineer role, with a posted New Grad range of $135,000–$145,000 in New York and Chicago, and Databricks has an FDE new-grad post for 2027. Strong coding, a practical project built for real users and clear communication matter most.',
    },
  ],
}

export default fde
