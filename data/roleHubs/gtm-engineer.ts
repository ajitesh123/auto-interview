import type { RoleHub } from './types'

// Interview questions re-sourced on 2027-01-01. "Asked at" = a candidate's report on Glassdoor or Taro for the GTM
// Engineer title. `official` = questions or tasks published by a company that hires GTM engineers (Clay's two hiring
// guides, OneGTM's founder post, The GTM Company's application form). "(paraphrased)" marks wording we changed.

const CLAY_GLASSDOOR =
  'https://www.glassdoor.com.au/Interview/Clay-GTM-Engineer-Interview-Questions-EI_IE9850794.0,4_KO5,17.htm'
const CLAY_HIRING_GUIDE = 'https://www.clay.com/blog/how-to-hire-a-gtm-engineer'
const CLAY_AGENTIC_GUIDE =
  'https://www.clay.com/blog/how-to-hire-a-go-to-market-engineer-agentic-gtm'
const ONEGTM_HIRING_POST = 'https://garrettawolfe.substack.com/p/hiring-a-gtme-after-interviewing'

const gtmEngineer: RoleHub = {
  slug: 'gtm-engineer',
  visuals: {
    hero: {
      mp4: '/static/images/roles/gtm-engineer/hero.mp4',
      image: '/static/images/roles/gtm-engineer/hero.webp',
      alt: 'GTM Engineer role hub: interview questions, pay in rupees, dollars, pounds and euros',
    },
    pay: {
      mp4: '/static/images/roles/gtm-engineer/pay.mp4',
      image: '/static/images/roles/gtm-engineer/pay.webp',
      alt: 'Median total pay for GTM Engineers in the US is $140K (Levels.fyi, Oct 2026)',
    },
    hiring: {
      image: '/static/images/roles/gtm-engineer/hiring.webp',
      alt: '2,106 people started a GTM Engineer title since January 2025; Clay leads with 71 (Apollo.io, Nov 3, 2026)',
    },
    og: '/static/images/og-interview-ready.png',
  },
  roleName: 'GTM Engineer',
  shortName: 'GTM Engineer',
  metaTitle: 'GTM Engineer Interview Guide 2027: Questions, Skills & Pay',
  metaDescription:
    'GTM engineer interview prep: what the role is, the Clay-to-code stack, 38 questions (13 reported by candidates) with answers, and pay in India, US and Europe.',
  keywords: [
    'gtm engineer',
    'what is a gtm engineer',
    'gtm engineer interview questions',
    'gtm engineer salary',
    'gtm engineer salary india',
    'go to market engineer',
    'how to become a gtm engineer',
  ],
  heroTitle: 'GTM Engineer interview prep',
  heroDescription:
    'The role Clay made famous: engineers who build the systems that find, enrich and reach buyers. What GTM engineers do, the stack, and real pay data. 38 questions with model answers: 13 reported by candidates, 11 published by companies that hire for the role, 14 practice questions we wrote.',
  directAnswer:
    'A GTM (go-to-market) engineer builds the systems a sales and marketing team runs on: data enrichment, lead scoring and routing, outbound automation, CRM workflows and, increasingly, AI agents for research and outreach. They mix no-code tools such as Clay, n8n and HubSpot with code (Python, JavaScript, SQL) and are measured on pipeline and revenue, not on lines of code.',
  lastUpdated: '2027-01-01',
  story: {
    summary:
      'GTM (go-to-market) engineering grew out of sales operations and growth engineering. Clay coined the title in 2023, and it spread fast across B2B startups in 2025 as AI made it possible to automate account research and outreach.',
    born: { when: '2023', what: 'Title coined by Clay' },
    rise: { when: '2025', what: '400+ GTM engineer jobs in about 4.5 months' },
    milestones: [
      {
        when: '2023',
        title: 'Clay coins the title',
        detail:
          'The data-enrichment platform Clay coined “GTM engineer”. Cursor, Lovable, Notion and Webflow have since hired at least one.',
        sourceLabel: 'Sifted (Aug 6, 2025)',
        sourceUrl: 'https://sifted.eu/articles/gtm-engineer-the-next-big-thing',
      },
      {
        when: 'Spring–summer 2025',
        title: '400+ roles posted',
        detail:
          'Clay data cited by Sifted counted over 400 GTM engineer jobs posted in roughly four and a half months.',
        sourceLabel: 'Sifted (Aug 6, 2025)',
        sourceUrl: 'https://sifted.eu/articles/gtm-engineer-the-next-big-thing',
      },
      {
        when: 'Jan 2025 → now',
        title: '2,106 people take the title',
        detail: '2,106 people started a GTM Engineer title since January 2025.',
        sourceLabel: 'Our count (Apollo people search)',
        sourceUrl: '#hiring',
      },
    ],
    why: [
      'AI tools can research thousands of accounts and draft outreach, so the bottleneck moved from reps’ hours to whoever builds the system.',
      'Revenue teams want someone measured on pipeline who can also write Python, SQL and workflows.',
      'Small startups cannot hire large sales-development teams, so one engineer automating the top of the funnel is a cheaper bet.',
    ],
  },
  aiAngle:
    'AI agents are now part of the GTM stack. Learn to build a research-and-outreach workflow in n8n or Clay that calls an LLM, and show the before and after numbers.',
  mustKnow:
    'You are judged on pipeline, not code. Every project you show should end with a number: accounts researched, replies, meetings booked, hours saved.',
  whatTheRoleIs: [
    'GTM engineering grew out of sales operations and growth engineering.',
    'Where a sales rep researches 30 accounts by hand, a GTM engineer builds a workflow that researches 3,000, scores them, writes a first draft of outreach and routes the best ones to the right rep. The job is to turn what top sellers do into a system.',
    'Job postings show two flavours. Some (Peec AI, early-stage startups) want a builder who lives in Clay, HubSpot and n8n with some Python. Others (Vercel, larger tech companies) want a full software engineer who ships production apps and AI agents for the revenue team.',
  ],
  expectations: {
    b2b: {
      headline: 'B2B SaaS (nearly every GTM engineer role): build the revenue machine',
      points: [
        'Build enrichment and scoring: pull firmographic, technographic and intent data into the CRM and rank accounts by fit and timing.',
        'Automate outbound: segment lists, generate personalised first lines with AI, launch multi-channel sequences and protect email deliverability.',
        'Route leads in minutes: inbound forms, product sign-ups and website visits sent to the right rep with context.',
        'Own CRM hygiene and data quality: deduplication, field standards and syncs between Salesforce or HubSpot and other tools.',
        'Build AI agents for the sales team: account research briefs, call prep, meeting follow-ups and CRM updates.',
        'Measure everything: attribution, conversion by step and the cost and return of each campaign.',
      ],
      metrics: [
        'Pipeline generated from built workflows',
        'Meetings booked per campaign',
        'Reply and positive reply rate',
        'Speed to lead (minutes)',
        'Rep hours saved per week',
        'CRM data completeness',
      ],
    },
    b2c: {
      headline: 'B2C and product-led companies: growth systems at volume',
      points: [
        'Consumer and product-led companies hire GTM or growth engineers to run lifecycle messaging, referral loops and experiments rather than sales outreach.',
        'Expect work on event tracking, segmentation, email and push automation, and paid-acquisition data pipelines.',
        'Volume is much higher, so reliability, cost per message and privacy rules (consent, unsubscribe) matter more.',
        'The line between GTM engineer and growth engineer blurs here; read the job description carefully.',
      ],
      metrics: [
        'Activation and conversion rate',
        'Retention by lifecycle campaign',
        'Cost per acquired user',
        'Experiment velocity',
        'Unsubscribe and complaint rate',
      ],
    },
    difference: [
      'Compared with RevOps: you build and automate, not only configure and report.',
      'Compared with a software engineer: your users are sellers and marketers, and success is pipeline.',
      'Compared with an SDR: you design the system that prospects, instead of prospecting by hand.',
      'Most roles sit inside sales or revenue, reporting to a revenue or GTM leader.',
      'Tools change fast, so learning speed matters more than any single tool.',
    ],
  },
  skills: [
    {
      area: 'GTM tools',
      items: [
        'Clay for enrichment and workflows',
        'HubSpot or Salesforce administration',
        'Sequencing tools (Apollo, Outreach, Instantly)',
        'n8n, Zapier or Make for automation',
      ],
    },
    {
      area: 'Engineering',
      items: [
        'Python or JavaScript for APIs and scripts',
        'SQL and basic data modelling',
        'Webhooks, APIs and rate limits',
        'For senior roles: shipping full-stack apps',
      ],
    },
    {
      area: 'AI',
      items: [
        'Prompting for research and personalisation',
        'Building agents that call tools',
        'Checking AI output quality at scale',
        'Cost per enriched record',
      ],
    },
    {
      area: 'Revenue sense',
      items: [
        'Ideal customer profile and segmentation',
        'The sales funnel and its conversion rates',
        'Email deliverability basics',
        'Explaining impact to sales leaders',
      ],
    },
  ],
  process: [
    {
      companyType: 'Seed to Series B startups',
      rounds: [
        'Founder or head of revenue call',
        'Take-home: build an enrichment and outbound workflow for a sample ICP',
        'Walkthrough of your build and your past workflows',
        'Working session with sales: diagnose a broken part of their funnel',
        'Culture and offer conversation',
      ],
    },
    {
      companyType: 'CampFire, San Francisco (one Glassdoor report, Mar 2026)',
      rounds: [
        'Recruiter phone screen',
        'Technical screen on Zoom with the head of business operations',
        'Four 30-minute interviews on site: two with marketing, one with the head of the SDR team, and one on a case study prepared in advance',
      ],
    },
    {
      companyType: 'Clay (one Glassdoor report, Feb 2026)',
      rounds: [
        'HR screen',
        'Hiring manager interview',
        'Case',
        'Final round with the founder; the report also mentions a mock discovery call',
      ],
    },
    {
      companyType: 'Growth-stage SaaS (RevOps-led)',
      rounds: [
        'Recruiter screen',
        'Hiring manager deep dive on systems you have built',
        'Technical round: CRM logic, data model and an API or SQL task',
        'Case: design lead routing or scoring for their motion',
        'Cross-functional panel with sales and marketing',
      ],
    },
    {
      companyType: 'Tech companies hiring engineering-heavy GTM roles (e.g. Vercel)',
      rounds: [
        'Recruiter screen',
        'Coding round (full-stack, often Next.js and APIs)',
        'Build exercise: an AI app or agent for a sales use case',
        'System design for an internal GTM tool',
        'Behavioural and values interviews',
      ],
    },
    {
      companyType: 'Agencies and Indian GTM teams',
      rounds: [
        'Screening call',
        'Live Clay or automation task',
        'Campaign teardown: what you would change and why',
        'Client-communication roleplay',
        'Offer discussion',
      ],
    },
  ],
  pay: {
    intro:
      'GTM engineer is a new title, so salary samples are small. We show every verified data point we found, with the sample size, so you can judge how much weight to give each number.',
    tables: [
      {
        region: 'United States',
        currency: 'USD per year (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '$110K',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '$140K' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '$249K' },
          { band: '90th percentile', experience: 'Typically lead (8+ yrs)', value: '$365K' },
        ],
        note: 'Based on 24 salaries. Glassdoor, with 31 salaries, reports a higher average of about $192K and a typical range of $144K–$262K, so treat the band as wide.',
        sourceLabel: 'Levels.fyi, Go-To-Market Engineer, US',
        sourceUrl: 'https://www.levels.fyi/t/gtm-engineer',
        asOf: 'Updated Oct 27, 2026',
      },
      {
        region: 'India',
        currency: 'INR, lakh per annum (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '₹12.7 LPA',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '₹31.9 LPA' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '₹65.7 LPA' },
          { band: '90th percentile', experience: 'Typically lead (8+ yrs)', value: '₹71.8 LPA' },
        ],
        note: 'Based on only 10 salaries, so read it as a rough guide. It likely includes India-based engineers paid by US companies, which lifts the upper bands.',
        sourceLabel: 'Levels.fyi, Go-To-Market Engineer, India',
        sourceUrl: 'https://www.levels.fyi/t/gtm-engineer/locations/india',
        asOf: 'Updated Nov 3, 2026',
      },
      {
        region: 'Europe: United Kingdom',
        currency: 'GBP per year (total compensation)',
        rows: [{ band: 'Median', experience: 'All levels', value: '£142K' }],
        note: 'Levels.fyi lists a median of £142,041 for the UK but publishes no percentiles or sample size, so this is a single, low-confidence data point.',
        sourceLabel: 'Levels.fyi, Go-To-Market Engineer, UK',
        sourceUrl: 'https://www.levels.fyi/t/gtm-engineer/locations/united-kingdom',
        asOf: 'Checked Nov 3, 2026',
      },
      {
        region: 'Europe: Germany',
        currency: 'EUR per year (posted base salary)',
        rows: [
          { band: 'Posted range', experience: '2+ yrs (Berlin startup)', value: '€70K–€115K' },
        ],
        note: 'Levels.fyi has no German GTM engineer data yet. This is the posted range for a GTM Engineer at Peec AI in Berlin, plus equity; the posting is now closed.',
        sourceLabel: 'Peec AI GTM Engineer posting',
        sourceUrl:
          'https://careers.antler.co/companies/peec-ai/jobs/62875307-founding-gtm-engineer',
        asOf: 'Checked Nov 3, 2026',
      },
    ],
    crossCheck:
      'Posted ranges, checked Nov 3, 2026: Vercel GTM Engineer (4+ years full-stack), San Francisco on-target earnings $180,000–$310,000; Clay GTM Engineer, Partnerships (6–10 years), New York, $140,000–$200,000 plus equity (posting closed).',
  },
  hiring: {
    intro:
      'GTM engineering is a startup role: 2,106 people started a GTM Engineer title since January 2025, spread across hundreds of companies. Clay, which popularised the title, has far more than anyone else.',
    companies: [
      { name: 'Clay', count: 71, segment: 'GTM data platform' },
      { name: 'Apollo.io', count: 11, segment: 'Sales platform' },
      { name: 'Lyzr AI', count: 4, segment: 'AI agents (India)' },
      { name: 'Gravitee', count: 3, segment: 'API platform' },
      { name: 'Dust', count: 2, segment: 'AI assistants' },
      { name: 'Vercel', count: 2, segment: 'Developer platform' },
    ],
    method:
      'Source: Apollo.io people database, searched Nov 3, 2026. Titles counted: GTM Engineer, Go-To-Market Engineer, Senior GTM Engineer, GTM Engineering Lead and Founding GTM Engineer, held for 670 days or less. 324 of the 2,106 are based in India, mostly at B2B SaaS and AI startups and GTM agencies. Counts are a lower bound, because many people do this work under RevOps or growth titles.',
    sourceLabel: 'Apollo.io people search',
    asOf: 'Nov 3, 2026',
  },
  questionGroups: [
    {
      id: 'common',
      title: 'Common opening questions',
      blurb:
        'Show that you think in revenue, not in tools. Most of these came from candidates at Clay, Improvado and AI Acquisition.',
      questions: [
        {
          q: 'Introduce yourself. What is your experience with Clay? (Asked at Improvado, GTM Engineer, per Glassdoor)',
          answer:
            'One line on who you are, then one build, in depth.\n\n“I am a GTM engineer with two years in outbound for B2B software. I have used Clay weekly for 14 months. My main table takes a list of companies, finds the head of finance, checks the email with two providers, and writes one line from a recent hiring signal. It feeds 600 contacts a week into our sequencer and gives us about nine meetings a month.” (Made-up numbers: use your own.)\n\nThen say one thing you have not done in Clay yet. It makes the rest easier to believe.',
          lookFor:
            'Hands-on detail about one real table, with volume and a result, not a list of features.',
          criteria: [
            'One table described end to end',
            'Volume and result',
            'How often they use it',
            'Honest about a gap',
          ],
          source: {
            label: 'Glassdoor, Improvado GTM Engineer',
            url: 'https://www.glassdoor.ie/Interview/Improvado-Interview-E3396302-RVW103013245.htm',
          },
          reportedAt: 'Mar 2026',
          round: 'Hiring manager',
        },
        {
          q: 'Walk me through a GTM workflow you have set up before.',
          answer:
            'Cover it in this order: the problem, the data, the steps, the result, and what broke.\n\n“Demo requests waited five hours for a reply. I built a flow that reads the form, adds company size and industry, scores the fit and assigns a rep with a short brief. Median reply time fell to nine minutes, and demos held went from 31 to 44 a month.” (Made-up numbers.)\n\n“It broke in week two: people using personal email had no company match. I added a fallback that asks one question on the thank-you page.”\n\nClose with what you would build differently today.',
          lookFor: 'End-to-end ownership, a measured result, and honesty about what broke.',
          criteria: [
            'Starts with the business problem',
            'Each step and tool named',
            'Before and after numbers',
            'What broke and the fix',
          ],
          source: {
            label: 'Clay: How to hire a GTM engineer (agentic GTM)',
            url: CLAY_AGENTIC_GUIDE,
          },
          reportedAt: 'Nov 2026',
          round: 'Suggested interview question',
          official: true,
        },
        {
          q: 'How many meetings have you booked? (Asked at AI Acquisition, GTM Engineer, per Glassdoor; paraphrased)',
          answer:
            'Give a number, a period, and your part in it. Then give the number behind it.\n\n“My workflows booked 96 meetings in the last six months, about 16 a month, from roughly 9,000 contacts. That is just over 1%. 71 were held and 18 became opportunities. I built the lists and the copy system, and two reps handled the replies.” (Made-up numbers.)\n\nIf your work was inbound or internal, say so and give your closest measure, such as reply time or hours saved. Do not claim the team’s number as yours.',
          lookFor:
            'A real figure with its base, quality after the booking, and fair credit to others.',
          criteria: [
            'Number with a time period',
            'Contacts behind the number',
            'Held and qualified, not just booked',
            'Clear on own share',
          ],
          source: {
            label: 'Glassdoor, AI Acquisition GTM Engineer',
            url: 'https://www.glassdoor.co.in/Interview/AI-Acquisition-Interview-E10841572-RVW102452060.htm',
          },
          reportedAt: 'Jan 2026',
        },
        {
          q: 'Were you in the president’s club? (Asked at Clay, GTM Engineer, per Glassdoor)',
          answer:
            'President’s club is the yearly award many sales teams give their top sellers. The question checks whether you have carried a number.\n\nIf yes: say the year, your target and your result. “Yes, in 2025. My target was $600K and I closed $780K, which is 130%.” (Made-up numbers.)\n\nIf no: say it plainly and give your nearest proof. “No, I have not held a quota. I built the system that sourced 40% of the pipeline for two reps who did make it, and I can show you how.”',
          lookFor: 'A straight answer and evidence that you can be measured on revenue.',
          criteria: [
            'Yes or no first',
            'Target and result if yes',
            'Closest revenue proof if no',
            'No excuses',
          ],
          source: { label: 'Glassdoor, Clay GTM Engineer', url: CLAY_GLASSDOOR },
          reportedAt: 'Feb 2026',
        },
        {
          q: 'How would you describe Clay to a potential customer? (Asked at Clay, GTM Engineer, per Glassdoor)',
          answer:
            'Start with their day, not the product.\n\n“Your reps probably open six tabs to research one company. Clay puts that research in one table. You give it a list of companies, it looks up the facts you care about from many data sources, and it can write a first draft from those facts. Your rep starts with the answer, not the search.”\n\nThen ask a question: “What do your reps look up by hand today?”\n\nFor any other company, use the same shape: their problem, what changes, one question. Practise it until it takes 30 seconds.',
          lookFor: 'Plain words, the buyer’s problem first, and a question back.',
          criteria: [
            'Opens with the buyer’s problem',
            'No jargon',
            'Under 45 seconds',
            'Ends with a question',
          ],
          source: { label: 'Glassdoor, Clay GTM Engineer (New York)', url: CLAY_GLASSDOOR },
          reportedAt: 'Jul 2025',
        },
        {
          q: 'Why GTM engineering rather than software engineering or sales?',
          answer:
            'Explain that you like being close to revenue and to the people using what you build, and that you enjoy fast feedback: a workflow shipped on Monday shows results by Friday.',
          lookFor: 'Genuine motivation for the hybrid role.',
        },
        {
          q: 'What is your greatest weakness? (Asked at Clay, GTM Engineer, per Glassdoor)',
          answer:
            'Choose a real one that has cost you something, and show the fix working.\n\n“I build too much before I show anyone. Last year I spent three weeks on a scoring model and the sales lead wanted something simpler. Now I send a rough version by day two and ask one rep to break it. My last two projects shipped in under a week.”\n\nAvoid a strength in disguise, such as “I care too much”. Avoid one that is the core of the job, such as “I am not good with data”.',
          lookFor: 'A believable weakness, its cost, and a habit that is already working.',
          criteria: ['A real weakness', 'What it cost', 'The habit that fixes it', 'Recent proof'],
          source: {
            label: 'Glassdoor, Clay GTM Engineer',
            url: 'https://www.glassdoor.co.in/Interview/Clay-Interview-E9850794-RVW99435933.htm',
          },
          reportedAt: 'Aug 2025',
          round: 'Hiring manager',
        },
      ],
    },
    {
      id: 'workflows',
      title: 'Workflow design and outbound',
      blurb: 'The core of most GTM engineer interviews. Think out loud.',
      questions: [
        {
          q: 'How do you start designing your GTM? (Asked at Clay, GTM Engineer, per Glassdoor)',
          answer:
            'Start from customers who already bought, not from tools.\n\n“First I look at the last 20 to 30 deals we won and ask what those companies had in common, and what happened just before they bought. That gives me who to target and when.”\n\n“Second, I pick one channel those buyers already answer. Third, I do it by hand for 50 accounts to see if the message works. Only then do I automate, because automation makes a bad message fail faster.”\n\n“I set the measure before I start, such as meetings held per 100 accounts.”',
          lookFor:
            'Customers before tools, a manual test before automation, and a measure set in advance.',
          criteria: [
            'Studies won deals first',
            'Who and when to target',
            'Manual test on a small list',
            'One success measure',
          ],
          source: { label: 'Glassdoor, Clay GTM Engineer (New York)', url: CLAY_GLASSDOOR },
          reportedAt: 'Jul 2025',
        },
        {
          q: 'How would you map and rebuild our whole SDR workflow, from prospecting to outbound? (Asked at CampFire, GTM Engineer, per Glassdoor; paraphrased)',
          answer:
            'Map it before you touch it.\n\n“I would sit with two SDRs for half a day and write down every step, the tool, the minutes and where data is copied by hand. Then I would mark the two places where most time or most leads are lost.”\n\n“The rebuilt flow has one source of truth, the CRM. Account list, then enrichment and email check, then a score, then a draft the SDR approves, then the sequence, with replies written back to the CRM.”\n\n“I would run it with two SDRs for three weeks beside the old way. I would compare meetings held per SDR hour, then move the others. I would not switch everything in one day.”',
          lookFor: 'Watching real work first, one source of truth, and a side-by-side rollout.',
          criteria: [
            'Shadows SDRs first',
            'Finds the biggest loss',
            'CRM as the one source',
            'Pilot beside the old way',
          ],
          source: {
            label: 'Glassdoor, CampFire GTM Engineer (San Francisco)',
            url: 'https://www.glassdoor.com/Interview/CampFire-Interview-E1821727-RVW103061445.htm',
          },
          reportedAt: 'Mar 2026',
        },
        {
          q: 'Pick any company and break down an outbound strategy for it.',
          answer:
            'The brief asks for a 5 to 8 minute video and a document covering the ideal customer, a Clay table you built, sample copy, your tools and the first 30 days.\n\nPick a company whose buyer you understand. Spend most of your time on who and why now. “They sell payroll software. I would target firms with 50 to 200 staff that posted their first HR job in the last 60 days, because someone new is about to choose tools.”\n\nShow the real table with 25 rows, including two that failed and why. Write two short emails, not ten.\n\nFor the 30 days: week one is setup and list checks, weeks two and three send small batches, and week four keeps or kills each segment.',
          lookFor:
            'A narrow target with a reason to buy now, a table that works, and a plan with a stop rule.',
          criteria: [
            'Narrow ideal customer',
            'A timing signal',
            'Working table with real rows',
            'Keep-or-kill rule by day 30',
          ],
          source: {
            label: 'The GTM Company: GTM Engineer application',
            url: 'https://tally.so/r/wM0Nrg',
          },
          reportedAt: 'Read Jan 2027',
          round: 'Application task',
          official: true,
        },
        {
          q: 'Design an outbound system to book 40 meetings a month for a B2B SaaS selling to finance teams.',
          answer:
            'Work backwards: 40 meetings at a 1% meeting rate needs about 4,000 well-targeted contacts a month. Define the ICP (company size, industry, tools such as their ERP, recent hiring or funding signals). Build the list, enrich with verified emails, score by fit and signal, write segment-specific messaging with an AI-personalised first line based on a real signal, and send through warmed domains with sensible daily limits. Track reply, positive reply and meeting rate by segment and kill weak segments weekly.',
          lookFor: 'Funnel math, signal-based targeting and deliverability.',
        },
        {
          q: 'You have 1,000 companies in the CRM and budget to work 50. How do you pick?',
          answer:
            'Filter first, then rank, then check by hand.\n\n“I would remove current customers, open deals, bad fits and anyone contacted in the last 90 days. Say that leaves 400.”\n\n“I would rank those on two things. Fit: how close they are to the customers who stay longest. Timing: a new leader, a funding round, a relevant job post, or an old deal lost for a reason that has changed. I take the top 70.”\n\n“Then I read all 70 for five minutes each and drop 20. That is about six hours, and it is cheaper than working the wrong 50. I keep a note of why each one is in, so next month we learn which reasons were right.”',
          lookFor: 'Clear exclusions, fit and timing together, and a human check before spending.',
          criteria: [
            'Removes the wrong ones first',
            'Fit plus timing',
            'Checks the shortlist by hand',
            'Records reasons to learn from',
          ],
          source: {
            label: 'OneGTM: Hiring a GTME after interviewing 30+ of them',
            url: ONEGTM_HIRING_POST,
          },
          reportedAt: 'Oct 2026',
          round: 'First call',
          official: true,
        },
        {
          q: 'How would you diagnose why our email reply rates dropped 30% last month?',
          answer:
            'Ask first: 30% of what? A fall from 4% to 2.8% on 500 emails is 6 fewer replies and may be noise. On 20,000 emails it is real.\n\nThen go in this order. Delivery: bounces, spam complaints, domain health, any jump in volume. Audience: did the list source or segment change? Message: did the copy, the prompt or the offer change? Season: did the same weeks dip last year?\n\n“I would split the numbers by sending domain, by segment and by step. If one domain explains most of the drop, it is delivery. If all domains fell but only for one segment, it is the list.”\n\nFix one cause, and add an alert so you hear about it in days, not at month end.',
          lookFor:
            'Sample size first, delivery before copy, and splitting the data to find one cause.',
          criteria: [
            'Checks the sample size',
            'Delivery before copy',
            'Splits by domain and segment',
            'Adds an alert',
          ],
          source: { label: 'Clay: How to hire a GTM engineer', url: CLAY_HIRING_GUIDE },
          reportedAt: 'Apr 2026',
          round: 'Suggested interview question',
          official: true,
        },
        {
          q: 'Here is a month of badly routed inbound leads. Explain what broke and rebuild it.',
          answer:
            'This is a take-home from Clay’s guide. You get each lead’s form, enrichment, assigned rep and follow-up time.\n\nFirst, count the failures by cause: no owner, wrong region, owner on leave, duplicate, missing data. Usually one or two causes explain most of them, so lead with those.\n\nThen write rules in order: existing account goes to its owner, then territory, then company size, then round-robin. Add a named fallback for missing data, so no lead is ever without an owner. If nobody acts in 15 minutes, it moves to the next rep.\n\nProve it by replaying the same month through the new rules. Show how many leads would have gone to a different person and how many would still fail.',
          lookFor:
            'Causes counted, rules with an order and a fallback, and proof on the same data.',
          criteria: [
            'Counts failures by cause',
            'Ordered rules',
            'Fallback owner and time limit',
            'Replays old leads as a test',
          ],
          source: {
            label: 'Clay: How to hire a GTM engineer (agentic GTM)',
            url: CLAY_AGENTIC_GUIDE,
          },
          reportedAt: 'Nov 2026',
          round: 'Take-home',
          official: true,
        },
        {
          q: 'How would you build a lead-scoring model for inbound sign-ups?',
          answer:
            'Combine fit (company size, industry, role) with intent (pages viewed, product actions, pricing visits). Start with simple points agreed with sales, back-test against past deals to see which signals predicted closed-won, then adjust. Route high scores to reps within minutes and send low scores to nurture. Review monthly.',
          lookFor: 'Fit plus intent, validated against real outcomes.',
        },
        {
          q: 'How do you personalise outreach at scale without it sounding automated?',
          answer:
            'Personalise on a real, recent signal (a hire, a launch, a job posting, a tool they use) rather than generic flattery. Use AI to draft the first line from that signal, keep the rest of the email human and short, and review a sample of each batch. Block outputs that mention nothing specific.',
          lookFor: 'Signal-based personalisation with quality control.',
        },
        {
          q: 'We need to double our pipeline in six months without adding headcount. How?',
          answer:
            'Show that doubling comes from several small gains multiplied together.\n\n“Pipeline is meetings, times the share that become opportunities, times deal size. If meetings go up 40%, conversion goes up 30% and deal size goes up 10%, that is 1.4 × 1.3 × 1.1, or about 2.0 times.” (Made-up targets.)\n\n“Meetings: take research and data entry off the reps and give the hours to calls. Conversion: reply to inbound in minutes and stop working poor-fit accounts. Deal size: aim the best reps at larger companies.”\n\n“I would start with reply speed on inbound, because those people already asked for us. I would report the three numbers every two weeks.”',
          lookFor: 'Breaking the goal into parts, sums that add up, and a clear first move.',
          criteria: [
            'Breaks pipeline into parts',
            'Sums that work',
            'Picks a first move',
            'Reports the inputs',
          ],
          source: { label: 'Clay: How to hire a GTM engineer', url: CLAY_HIRING_GUIDE },
          reportedAt: 'Apr 2026',
          round: 'Suggested interview question',
          official: true,
        },
      ],
    },
    {
      id: 'technical',
      title: 'Data, APIs and technical skills',
      blurb: 'Expect a live task: SQL, an API call or a small script.',
      questions: [
        {
          q: 'Do you have experience with SQL? (Asked at JOIN Solutions, GTM Engineer, per Glassdoor)',
          answer:
            'Say your level, then prove it with one query you wrote and what it changed.\n\n“Yes, for joins, grouping and window functions. I would look up syntax for anything deeper. Last quarter I joined sign-ups to CRM accounts and found that 18% of sign-ups from target companies had no owner. We fixed the matching rule that week.” (Made-up number.)\n\nExpect a live follow-up, so practise the next question here. If you are weak in SQL, say what you do now and what you are learning. They can test a false claim in two minutes.',
          lookFor: 'An honest level and one query that led to a change.',
          criteria: [
            'States a level',
            'One real query',
            'What changed because of it',
            'Ready for a live test',
          ],
          source: {
            label: 'Glassdoor, JOIN Solutions GTM Engineer (Germany)',
            url: 'https://www.glassdoor.ie/Interview/JOIN-Solutions-Interview-E1850919-RVW101563341.htm',
          },
          reportedAt: 'Nov 2025',
        },
        {
          q: 'Write SQL to find accounts with an open opportunity but no activity in 14 days.',
          answer:
            "Join opportunities to activities and filter: SELECT o.account_id, o.id FROM opportunities o LEFT JOIN activities a ON a.opportunity_id = o.id AND a.created_at >= CURRENT_DATE - INTERVAL '14 days' WHERE o.status = 'open' GROUP BY o.account_id, o.id HAVING COUNT(a.id) = 0;\n\nThen explain how you would turn this into a weekly alert to each owner.",
          lookFor: 'Correct join logic and a workflow use for the result.',
        },
        {
          q: 'Walk me from a company name to a verified work email for a VP of Sales.',
          answer:
            'Say every step, and what you do when it fails.\n\n“One: turn the name into the right web domain, and check country and size, because many companies share a name. Two: find the person. Titles vary, so I search VP Sales, Head of Sales and CRO, and check they still work there. Three: ask one email provider, and if it finds nothing, ask a second and a third. Four: verify the address. Valid goes through, invalid is dropped.”\n\n“Some domains accept every address, so the check cannot confirm the person. I mark those and send only in small numbers.”\n\n“Five: save the source and date, so we do not pay for the same lookup twice.”',
          lookFor: 'The whole chain, what happens when each step fails, and cost control.',
          criteria: [
            'Right company before the person',
            'Handles title variations',
            'Second provider if the first fails',
            'Treats accept-all domains with care',
          ],
          source: {
            label: 'OneGTM: Hiring a GTME after interviewing 30+ of them',
            url: ONEGTM_HIRING_POST,
          },
          reportedAt: 'Oct 2026',
          round: 'First call',
          official: true,
        },
        {
          q: 'Where does Clay fall apart?',
          answer:
            'Answer from your own builds. This question finds out who has gone past the tutorial.\n\n“In my work it gets hard in three places. Cost: when many columns run on every row, credits go fast, so I filter early and run paid steps last. Debugging: a long chain of columns is difficult to trace when one input changes. Shared logic: when five tables need the same rule, I would rather keep that rule in code or in the warehouse.”\n\n“So I use it to test an idea and for lists in the thousands. When a flow runs every day and the rules are stable, I move the heavy part out.”\n\nIf you have not hit a limit, say so. Limits change, so check the current ones before the interview.',
          lookFor:
            'Specific limits from real use, and a sensible line for when to use something else.',
          criteria: [
            'Limits from own builds',
            'Knows how credits get spent',
            'Says when to move to code',
            'Does not bluff',
          ],
          source: {
            label: 'OneGTM: Hiring a GTME after interviewing 30+ of them',
            url: ONEGTM_HIRING_POST,
          },
          reportedAt: 'Oct 2026',
          round: 'First call',
          official: true,
        },
        {
          q: 'How would you design and defend your automation architecture and integration trade-offs? (Asked at Anakin, GTM Engineer, per Glassdoor)',
          answer:
            'Draw it in four boxes: where data enters, where it is stored, where decisions are made, and where it goes out. Then defend two choices.\n\n“I keep the CRM as the record and the automation tool as the worker. If the tool fails, no data is lost.”\n\n“I chose webhooks for new leads, because minutes matter. I chose a nightly batch for enrichment, because it is cheaper and nobody needs it at once.”\n\n“What I gave up: two systems to watch and not one. I accept that, with an alert on failed runs and a safe retry that does not create duplicates.”\n\nFinish with what would make you change the design, such as ten times the volume.',
          lookFor: 'A simple picture, reasons for each choice, and the cost of it said out loud.',
          criteria: [
            'One system of record',
            'Real-time versus batch, with a reason',
            'Plan for failures and retries',
            'What would change the design',
          ],
          source: {
            label: 'Glassdoor, Anakin GTM Engineer (India)',
            url: 'https://www.glassdoor.com/Interview/Anakin-India-Interview-E2073302-RVW102981846.htm',
          },
          reportedAt: 'Feb 2026',
        },
        {
          q: 'How do you deduplicate contacts across a CRM and an enrichment tool?',
          answer:
            'Pick matching keys in order of reliability: email, then LinkedIn URL, then name plus company domain. Normalise them (lowercase, trim, strip tracking parameters). Decide which source wins for each field, merge, and log merges so they can be reversed. Prevent new duplicates with a check before records are created.',
          lookFor: 'Matching keys, field precedence and prevention.',
        },
        {
          q: 'An enrichment API is rate-limited to 10 requests per second. How do you enrich 200,000 records?',
          answer:
            'Queue the records and process them in batches under the limit with backoff on errors; at 10 per second that is about 5.5 hours. Cache results so you never pay twice for the same record, skip records already enriched recently, and run it as a scheduled job with logging and a resume point.',
          lookFor: 'Throughput math, caching and resumability.',
        },
        {
          q: 'What is a webhook, and how would you use one in a GTM stack?',
          answer:
            'A webhook is an HTTP call one system sends to another when an event happens. Example: when a form is submitted, the form tool sends a webhook to your workflow, which enriches the lead, scores it and creates the CRM record with an owner within seconds.',
          lookFor: 'A clear definition with a GTM example.',
        },
        {
          q: 'How do you keep email deliverability healthy at scale?',
          answer:
            'Use separate sending domains from your main domain, set up SPF, DKIM and DMARC, warm new inboxes gradually, keep daily volume per inbox modest, verify emails before sending, remove bounces, make unsubscribing easy, and watch bounce and spam-complaint rates daily.',
          lookFor: 'Authentication, volume discipline and monitoring.',
        },
      ],
    },
    {
      id: 'ai',
      title: 'AI agents for go-to-market',
      blurb: 'Candidates in our 2025–26 reports were asked about AI at three different companies.',
      questions: [
        {
          q: 'Describe a process you would transform using AI. (Asked at ActiveCampaign, GTM Engineer, per Glassdoor; shortened)',
          answer:
            'The full question also asked how you would take it to market, so cover both halves.\n\n“I would pick the follow-up after a sales call. Today a rep spends about 20 minutes on notes, the CRM and an email. AI can read the transcript, fill the CRM fields and draft the email. The rep checks and sends. That could take four minutes.” (Made-up estimate: time a few calls first.)\n\n“To launch it, I would start with three reps for two weeks and measure minutes saved and edits per draft. Then I would show the before and after to the whole team and let one of those reps present it.”\n\nIf it is a product for customers, do the same with three customers.',
          lookFor: 'A narrow process, a person still checking, and a launch plan with a measure.',
          criteria: [
            'One narrow process',
            'Time before and after',
            'A person checks the output',
            'Small launch, then wider',
          ],
          source: {
            label: 'Glassdoor, ActiveCampaign GTM Engineer',
            url: 'https://www.glassdoor.co.in/Interview/ActiveCampaign-Interview-E1285946-RVW101751898.htm',
          },
          reportedAt: 'Dec 2025',
        },
        {
          q: 'How should AI be implemented properly? (Asked at Sano Genetics, GTM Engineer, per Glassdoor; the report gives the topic, not the exact words)',
          answer:
            'Give a short method and one example.\n\n“I ask four things. Is the task frequent enough to matter? What does a wrong answer cost? What facts will the model be given? Who checks it?”\n\n“For a research brief, a mistake is cheap and a rep reads it, so I launch early. For an email to a customer, a mistake is public, so a person approves each one until the error rate is low on a sample of 100.”\n\n“In a health company I would add a fifth: what personal data must never go into the model. I would agree that with the legal team before I build.”',
          lookFor: 'Risk matched to the level of checking, and care with private data.',
          criteria: [
            'Cost of a wrong answer',
            'Facts supplied to the model',
            'A named checker',
            'Private data kept out',
          ],
          source: {
            label: 'Glassdoor, Sano Genetics GTM Engineer',
            url: 'https://www.glassdoor.ca/Interview/Sano-Genetics-Interview-E3188940-RVW104127826.htm',
          },
          reportedAt: 'May 2026',
        },
        {
          q: 'What is your strategy for dealing with changes in AI models? (Asked at guidde, GTM Engineer, per Glassdoor)',
          answer:
            'Treat a new model like a new supplier: test it on your own work before you switch.\n\n“I keep 50 real inputs with answers I have already checked. When a model changes, I run all 50 through it and compare quality, cost and speed with the current one. If it is better, I move 10% of the traffic first, then the rest.”\n\n“I name the exact model version where I can, so an update does not change results without warning. Prompts live in one place with their history, so I can go back in minutes.”\n\n“I do not switch because a launch looks exciting.”',
          lookFor: 'A fixed test set, a slow switch, and a way back.',
          criteria: [
            'A saved test set',
            'Compares quality, cost and speed',
            'Moves traffic in steps',
            'Can roll back',
          ],
          source: {
            label: 'Glassdoor, guidde GTM Engineer',
            url: 'https://www.glassdoor.com.au/Interview/guidde-Interview-E10447969-RVW101969130.htm',
          },
          reportedAt: 'Dec 2025',
        },
        {
          q: 'When would you use AI in a build, and when a fixed rule?',
          answer:
            'Use a rule when the answer can be written down. Use AI when it takes reading.\n\n“Company size above 200 goes to the enterprise team: that is a rule. It is free, instant and right every time. ‘Does this company sell to hospitals?’ needs someone to read a website: that is a job for AI.”\n\n“I often mix them. AI reads the site and returns one of four labels. Then a fixed rule routes on the label. I can test that, because there are only four possible outputs.”\n\n“If I see AI giving the same answer to the same pattern each time, I replace it with a rule.”',
          lookFor: 'A simple test for choosing, a mixed design, and attention to cost.',
          criteria: [
            'Rule if it can be written down',
            'AI for reading and judgement',
            'Limits AI to set outputs',
            'Replaces AI when a rule will do',
          ],
          source: {
            label: 'Clay: How to hire a GTM engineer (agentic GTM)',
            url: CLAY_AGENTIC_GUIDE,
          },
          reportedAt: 'Nov 2026',
          round: 'Suggested interview question',
          official: true,
        },
        {
          q: 'What guardrails would you put on an agent that writes to Salesforce?',
          answer:
            'Limit what it can touch, check what it writes, and make it easy to undo.\n\n“It gets its own user with access to a short list of fields. It cannot delete, and it cannot change deal stage, amount or owner. It fills empty fields freely, but it never overwrites something a person typed. It suggests the change, and the rep accepts.”\n\n“Every write is logged with the old value, the new value and the source. There is a daily cap, so a fault cannot change 50,000 records overnight.”\n\n“I would run it for a week writing to a test field only, and compare 100 rows by hand before it goes live.”',
          lookFor: 'Narrow access, protection of human data, a log, and a cap.',
          criteria: [
            'Own user, few fields',
            'Never overwrites human data',
            'Logs old and new values',
            'Daily cap and a trial run',
          ],
          source: {
            label: 'Clay: How to hire a GTM engineer (agentic GTM)',
            url: CLAY_AGENTIC_GUIDE,
          },
          reportedAt: 'Nov 2026',
          round: 'Suggested interview question',
          official: true,
        },
        {
          q: 'An agent ran unwatched for weeks. Audit its work and say what it keeps.',
          answer:
            'This is a take-home from Clay’s guide. The agent enriched, scored and drafted emails, and some rows are wrong.\n\nDo not read at random. Check a random 50 rows to estimate the error rate, then the top-scored rows, because those errors cost most. Sort each error by cause: old source, wrong company, invented fact, or unclear instruction.\n\nThen split the steps. “Reading websites stays with the agent. Scoring becomes a fixed rule, because the same input gave different scores. First emails need a person’s approval.”\n\nFinish with monitoring: 20 rows checked weekly, an alert if empty or repeated answers jump, and the name of the person who looks.',
          lookFor: 'A sound sample, errors grouped by cause, and a clear split of who does what.',
          criteria: [
            'Random sample plus high-stakes rows',
            'Errors grouped by cause',
            'Agent, rule or person per step',
            'Weekly check with an owner',
          ],
          source: {
            label: 'Clay: How to hire a GTM engineer (agentic GTM)',
            url: CLAY_AGENTIC_GUIDE,
          },
          reportedAt: 'Nov 2026',
          round: 'Take-home',
          official: true,
        },
        {
          q: 'Design an AI agent that writes account research briefs for reps before calls.',
          answer:
            'Inputs: account and contact names from the CRM meeting. Tools: company website, news search, the CRM history and product usage data. Output: a one-page brief with company context, likely pains, recent signals, past interactions and three suggested questions, each claim with a source. Check quality with reps on 30 briefs, measure usage and time saved, and limit cost per brief.',
          lookFor: 'Tool use, sourced output and adoption measurement.',
        },
        {
          q: 'How do you stop AI-written outreach from making things up about a prospect?',
          answer:
            'Only let the model use facts you supply from enrichment, tell it not to invent anything else, ask it to return the source for each claim, validate outputs automatically (for example, block emails that mention a fact not in the input) and spot-check samples before each send.',
          lookFor: 'Grounding and automated checks.',
        },
        {
          q: 'Where would a voice AI agent fit into a GTM motion?',
          answer:
            'Common uses: calling inbound leads within a minute to qualify and book meetings, reactivating old leads, confirming meetings to reduce no-shows, and letting reps practise calls with an AI roleplay. Measure connect rate, qualified meetings and cost per meeting against human calling, and make it easy to reach a person.',
          lookFor: 'Realistic use cases and comparison metrics.',
        },
      ],
    },
    {
      id: 'stakeholders',
      title: 'Stakeholders and behavioural',
      blurb: 'You serve sales and marketing leaders. Show you can earn their trust.',
      questions: [
        {
          q: 'What mistakes have you made, and how did you address them? (Asked at Clay, GTM Engineer, per Taro)',
          answer:
            'Pick one that reached other people, and own your part in the first sentence.\n\n“I sent a sequence to 1,200 contacts and 140 were existing customers. I had not added the exclusion list. I stopped it within the hour, told the account managers before customers wrote in, and sent a short apology.”\n\n“Then I fixed the cause. Every campaign now checks against the customer list before it can start, and a second person approves anything above 500 contacts. It has not happened again in nine months.” (Made-up numbers: use your own.)',
          lookFor: 'Ownership, fast and open communication, and a fix to the system.',
          criteria: [
            'Owns it in the first line',
            'Told people early',
            'Fixed the cause, not just the case',
            'Shows the fix has held',
          ],
          source: {
            label: 'Taro, Clay GTM Engineer interview (US)',
            url: 'https://www.jointaro.com/interviews/companies/clay/experiences/gtm-engineer-united-states-may-27-2025-no-offer-neutral-dc0327fa',
          },
          reportedAt: 'May 2025',
        },
        {
          q: 'Reps are not using the tool you built. What do you do?',
          answer:
            'Talk to reps and watch them work. Usually the tool adds a step, lives in the wrong place or is not trusted. Fix the workflow (put it where they already work), show early wins from a few champions and remove the old manual path once it works.',
          lookFor: 'User empathy and adoption tactics.',
        },
        {
          q: 'How do you explain the impact of your work to a CRO?',
          answer:
            'In pipeline and revenue terms: meetings, pipeline created, win rate and cost compared with the alternative, with a simple dashboard and one recommendation for what to do next.',
          lookFor: 'Business language, not tool language.',
        },
      ],
    },
  ],
  plans: [
    {
      days: '7 days',
      title: 'Interview next week',
      tasks: [
        'Day 1: Write up two workflows you built, with before-and-after numbers.',
        'Day 2: Build a small Clay or n8n workflow: enrich 50 accounts, score them, draft one line each.',
        'Day 3: Practise 3 outbound-design questions with funnel math out loud.',
        'Day 4: Refresh SQL joins and window functions; do 5 CRM-style queries.',
        'Day 5: Learn deliverability basics: SPF, DKIM, DMARC, warming and volume limits.',
        'Day 6: Take a full AI mock interview and fix the weakest answer.',
        "Day 7: Study the company's ICP and sales motion; prepare 3 ideas for their funnel.",
      ],
    },
    {
      days: '14 days',
      title: 'Two weeks to build a portfolio',
      tasks: [
        'Week 1: Everything in the 7-day plan.',
        'Week 2: Build a public portfolio project: an AI research-brief agent or a signal-based outbound workflow.',
        'Write a short case study with screenshots and results.',
        'Do two mock interviews: one workflow design, one stakeholder scenario.',
      ],
    },
    {
      days: '30 days',
      title: 'A month to switch into GTM engineering',
      tasks: [
        'Week 1: Learn Clay, HubSpot (free CRM) and n8n through official tutorials.',
        'Week 2: Learn enough Python or JavaScript to call APIs and process CSVs.',
        "Week 3: Run a real small campaign for a friend's business or a student project and measure it.",
        'Week 4: Package three case studies, practise 15 questions and reach out to GTM engineers for referrals.',
      ],
    },
  ],
  resources: [
    {
      title: 'Clay University cohorts',
      url: 'https://www.clay.com/university/cohorts',
      kind: 'Course',
      why: 'Structured training from the company that popularised GTM engineering.',
    },
    {
      title: 'Clay Community',
      url: 'https://www.clay.com/fr/community',
      kind: 'Community',
      why: 'Where GTM engineers share workflows, ask questions and find jobs.',
      free: true,
    },
    {
      title: 'Vercel GTM Engineer posting',
      url: 'https://job-boards.greenhouse.io/vercel/jobs/5777645004',
      kind: 'Job description',
      why: 'What an engineering-heavy GTM role expects: Next.js, AI agents and shipping daily.',
      free: true,
    },
    {
      title: 'Peec AI GTM Engineer posting',
      url: 'https://careers.antler.co/companies/peec-ai/jobs/62875307-founding-gtm-engineer',
      kind: 'Job description',
      why: 'What a startup GTM role expects: Clay, HubSpot, n8n and 3–5 campaigns a month.',
      free: true,
    },
    {
      title: 'Building effective agents (Anthropic)',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      kind: 'Guide',
      why: 'Agent patterns to apply to research and outreach workflows.',
      free: true,
    },
    {
      title: 'Best AI voice agents for cold calling',
      url: '/blog/best-ai-voice-agents-cold-calling-2026',
      kind: 'Our guide',
      why: 'Where voice AI fits in an outbound motion, with tools compared.',
      free: true,
    },
    {
      title: 'Build a voice AI agent without code',
      url: '/blog/build-voice-ai-agent-no-code-minutes-guide-2026',
      kind: 'Our guide',
      why: 'A quick portfolio project: an AI agent that qualifies inbound leads.',
      free: true,
    },
    {
      title: 'Cold call simulator',
      url: '/cold-call-practice',
      kind: 'Tool',
      why: 'Practise the sales conversations your workflows will feed.',
      free: true,
    },
    {
      title: 'Best tools for a SaaS hackathon',
      url: '/blog/best-tools-saas-hackathon-2026',
      kind: 'Our guide',
      why: 'The modern SaaS stack (CRM-adjacent tools, email, analytics) explained.',
      free: true,
    },
  ],
  related: [
    { label: 'Growth Manager hub', href: '/growth' },
    { label: 'Sales SDR resume template', href: '/cv-templates/sales-sdr' },
    { label: 'Free AI mock interview', href: '/free-mock-interview' },
    { label: 'Forward Deployed Engineer hub', href: '/fde' },
  ],
  faqs: [
    {
      q: 'What does a GTM engineer do?',
      a: 'A GTM engineer builds the systems a sales and marketing team runs on: data enrichment, lead scoring and routing, outbound automation, CRM workflows and AI agents for research and outreach. They use tools such as Clay, HubSpot and n8n plus code, and are measured on pipeline.',
    },
    {
      q: 'How much does a GTM engineer earn?',
      a: 'Levels.fyi reports a median total compensation of $140,000 in the US (24 salaries) and about ₹31.9 lakh in India (10 salaries), as of late 2026. Glassdoor reports a US average of about $192,000. Samples are small because the title is new.',
    },
    {
      q: 'Do GTM engineers need to code?',
      a: "It depends on the company. Startup roles often centre on Clay, HubSpot and automation tools with some Python or JavaScript. Engineering-heavy roles, such as Vercel's, require years of full-stack development and shipping production apps.",
    },
    {
      q: 'Is GTM engineer the same as RevOps?',
      a: 'They overlap, but RevOps traditionally configures systems and reports on the funnel, while GTM engineers build automated workflows, integrations and AI agents that generate pipeline. Many GTM engineers come from RevOps.',
    },
    {
      q: 'How do I become a GTM engineer with no experience?',
      a: 'Learn Clay, a CRM and an automation tool, learn enough Python or JavaScript to call APIs, then build and measure a real outbound or research workflow for a small business or project. Publish the case study and practise workflow-design interview questions.',
    },
  ],
}

export default gtmEngineer
