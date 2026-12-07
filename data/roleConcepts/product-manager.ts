import type { RoleConcepts } from './types'

// Product Manager concepts page (/product-manager/concepts), built 7 Dec 2026.
// Every worked example uses fictional products and round numbers, computed in Python and re-checked
// (docs/briefs/2026-12-07-product-manager-concepts.md). Sample sizes use the standard two-proportion
// formula (two-sided α = 5%, power 80%). Quotes copied from pages opened 4–7 Dec 2026:
// Amplitude "Introducing the North Star Playbook" (Dec 2019), Google Research HEART paper page (CHI 2010),
// Optimizely field notes on guardrail metrics, Andrew Chen "DAU/MAU is an important metric..." (Jul 2018),
// HBS Working Knowledge "Clay Christensen's Milkshake Marketing" (Feb 2011), SVPG "Product Risk Taxonomy"
// (Jul 2023), Intercom RICE post (opened 5 Dec), Evan Miller sample size calculator, Werner Vogels
// "Working Backwards" (Nov 2006).
// Question links point at the 30 questions on the Product Manager hub (data/roleHubs/product-manager.ts).

const OPENED = '7 Dec 2026'
const EVAN = 'https://www.evanmiller.org/ab-testing/sample-size.html'
const INTERCOM = 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/'

const productManagerConcepts: RoleConcepts = {
  slug: 'product-manager',
  metaTitle: 'Product Manager Interview Concepts: 20 to Know (2026)',
  metaDescription:
    'The 20 ideas behind PM interview questions: north star metrics, HEART, guardrails, metric drops, RICE, A/B test sample size, PR/FAQ, with worked examples.',
  h1: 'Product Manager interview concepts: the 20 ideas to know before the interview',
  kicker: 'Concepts · 20 ideas · Worked examples · Self-check quiz',
  directAnswer:
    'Before a product manager interview, be able to explain 20 ideas out loud with an example: a north star metric with its inputs, HEART, guardrail metrics, funnel maths, retention and DAU/MAU, and the order for diagnosing a metric drop; a step-by-step design answer, jobs to be done, scoring pain points and the four product risks; market sizing and market entry; RICE, A/B test sample size, staged rollouts and the PR/FAQ; how a backend and an AI evaluation work; and STAR stories with a short pitch. Each one below has a one-line definition, a worked example, the trap interviewers probe and the questions on our Product Manager page that test it.',
  lastUpdated: '2026-12-07',
  reportedFrom: 'Glassdoor and AmbitionBox reports, linked on each question',
  groups: [
    {
      id: 'metrics',
      label: 'Metrics and analytics',
      blurb:
        'Nearly every PM loop has a “how would you measure this?” or “this number dropped, why?” question. Pick one metric that reflects value, break it into inputs, and protect it with guardrails.',
    },
    {
      id: 'product-sense',
      label: 'Product sense',
      blurb:
        'Design questions test whether you start from a user and a problem, choose one, and know what could make your idea fail before you build it.',
    },
    {
      id: 'strategy',
      label: 'Estimation and strategy',
      blurb:
        'Guesstimates check structure and arithmetic. Strategy questions check whether you can say yes or no with reasons and a cheap first step.',
    },
    {
      id: 'execution',
      label: 'Execution',
      blurb:
        'Execution questions are about choosing, testing and launching: what goes first, how you know it worked, and how you ship without breaking things.',
    },
    {
      id: 'tech-ai',
      label: 'Technical and AI',
      blurb:
        'You will not write production code, but you should be able to draw how a feature works end to end and say how you would know an AI feature is good enough.',
    },
    {
      id: 'stories',
      label: 'Stories and fit',
      blurb:
        'The fit round is scored as seriously as the case. Short, specific stories with a number at the end beat polished speeches.',
    },
  ],
  concepts: [
    /* ------------------------------ metrics ------------------------------ */
    {
      id: 'north-star',
      short: 'North star + inputs',
      group: 'metrics',
      name: 'North star metric and its input metrics',
      definition:
        'A north star metric is the one number that best shows customers getting value from the product, and input metrics are the few levers a team can move that multiply into it.',
      listensFor:
        'One metric tied to the business goal and to user value (not revenue alone), a reason for picking it, and 2–4 inputs that a team could own.',
      example: {
        setup:
          'The hub question: Netflix launches podcasts. A fictional subscriber base of 1 crore (10 million), with round assumptions.',
        code: {
          lang: 'text',
          text: 'North star: weekly podcast hours\n(or per subscriber: ÷ subscribers)\n\n= subscribers × share who try\n  × hours per listener per week\n= 1,00,00,000 × 8% × 2.5 h\n= 20,00,000 hours a week',
        },
        takeaway:
          'Each input belongs to a team: discovery owns the 8%, content owns the 2.5 hours. Ask which input is weakest before you pick a project.',
      },
      trap: 'Choosing revenue or downloads as the north star. Revenue lags and downloads say nothing about value; pick a usage number and keep revenue as a business check.',
      fromSource: {
        quote:
          'identifying a single, crucial metric—the North Star Metric—that represents the value your product provides its customers',
        source: {
          label: 'Amplitude, Introducing the North Star Playbook (Dec 2019)',
          url: 'https://amplitude.com/en-us/blog/introducing-north-star-playbook',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'metrics', i: 2 },
        { group: 'metrics', i: 3 },
        { group: 'product-sense', i: 2 },
      ],
      chart: {
        kind: 'flow',
        label: 'Worked example · fictional podcast launch',
        title: 'The north star is the product of three inputs a team can move',
        steps: [
          { title: 'Subscribers', body: '1 crore (fictional)' },
          { title: 'Share who try', body: '8%: discovery team' },
          { title: 'Hours per listener', body: '2.5 a week: content team' },
          { title: 'North star', body: '20 lakh hours a week' },
        ],
      },
      learn: [{ label: 'AI product management lesson', href: '/learn-ai/ai-product-management' }],
    },
    {
      id: 'heart',
      short: 'HEART',
      group: 'metrics',
      name: 'HEART: happiness, engagement, adoption, retention, task success',
      definition:
        'HEART is Google’s checklist of five kinds of user-experience metric (happiness, engagement, adoption, retention, task success), used with a goals → signals → metrics step so every metric traces back to a goal.',
      listensFor:
        'That you start from the goal, name the signal you would see if it worked, and only then pick a metric; and that you use the two or three categories that fit, not all five.',
      example: {
        setup:
          'The hub question: improve Google Calendar. Suppose the change makes scheduling a meeting faster.',
        result: {
          caption: 'Goals → signals → metrics (fictional plan)',
          head: ['Category', 'Goal', 'Signal', 'Metric'],
          rows: [
            [
              'Task success',
              'Book meetings faster',
              'Fewer edits after booking',
              'Median time to book; % edited within 1 h',
            ],
            [
              'Adoption',
              'People try the new flow',
              'First use of the flow',
              '% of weekly users who use it',
            ],
            ['Retention', 'They keep using it', 'Use again next week', 'Week-2 repeat rate'],
            ['Happiness', 'It feels easier', 'Survey answer', 'Ease score after booking'],
          ],
        },
        takeaway:
          'Engagement is left out on purpose: more time in a calendar is not the goal. Saying which category you drop, and why, is what earns the credit.',
      },
      trap: 'Listing all five letters with a metric each. HEART is a menu; a plan that measures time spent for a tool meant to save time measures the wrong thing.',
      fromSource: {
        quote:
          'we describe the HEART framework for user-centered metrics, as well as a process for mapping product goals to metrics',
        source: {
          label: 'Rodden, Hutchinson and Fu, Google Research (CHI 2010)',
          url: 'https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'product-sense', i: 1 },
        { group: 'metrics', i: 3 },
        { group: 'product-sense', i: 0 },
      ],
    },
    {
      id: 'guardrails',
      short: 'Guardrail metrics',
      group: 'metrics',
      name: 'Guardrail (counter) metrics and cannibalisation',
      definition:
        'A guardrail metric is a number you promise not to hurt while you push your main metric, such as total time in the app, crash rate, refunds or support tickets.',
      listensFor:
        'At least one guardrail that catches cannibalisation (the new feature steals from an old one) and one for quality or trust, each with a limit you would act on.',
      example: {
        setup:
          'A fictional short-video test. Users in the test group watch more short video, but some of it comes out of the main feed.',
        code: {
          lang: 'text',
          text: 'Short video: +12 min a day\nMain feed:   −10 min a day\nTotal app:    +2 min a day\n\nCannibalised = 10 ÷ 12 = 83%',
        },
        takeaway:
          'The headline (+12 minutes) looks like a win, but 83% of it was moved, not created. Report the total-time guardrail next to the feature metric.',
      },
      trap: 'Naming guardrails with no threshold. “Watch churn” is not a guardrail; “stop the rollout if 7-day churn in the test group rises by more than 0.5 points” is.',
      fromSource: {
        quote:
          'Guardrail metrics monitor and control system behavior, ensuring operations stay within acceptable boundaries',
        source: {
          label: 'Optimizely, Understanding and implementing guardrail metrics',
          url: 'https://www.optimizely.com/sv/field-notes/articles/understanding-and-implementing-guardrail-metrics',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'metrics', i: 3 },
        { group: 'metrics', i: 2 },
        { group: 'metrics', i: 4 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional short-video test',
        title: 'Only 2 of the 12 extra minutes are new time in the app',
        note: 'Minutes per user per day, test group minus control. 10 ÷ 12 = 83% cannibalised.',
        bars: [
          { label: 'Short video gained', value: 12, display: '+12 min' },
          { label: 'Main feed lost', value: 10, display: '−10 min' },
          { label: 'Total app time (guardrail)', value: 2, display: '+2 min', highlight: true },
        ],
        table: {
          head: ['Metric', 'Change (min per user per day)'],
          rows: [
            ['Short video', '+12'],
            ['Main feed', '−10'],
            ['Total app time', '+2'],
          ],
        },
      },
    },
    {
      id: 'funnel',
      short: 'Funnel maths',
      group: 'metrics',
      name: 'Funnel maths: where a gain is worth the most',
      definition:
        'A funnel is the chain of steps from first visit to the outcome you want; overall conversion is the product of each step’s rate, so the same point of improvement is worth most at the weakest step.',
      listensFor:
        'That you multiply the steps, find the biggest drop, and size the gain of fixing it before you propose a feature.',
      example: {
        setup:
          'A fictional food app: 1,00,000 app opens a week, 40% search, 50% of searchers add to cart, 60% of those check out, 90% of checkouts pay.',
        code: {
          lang: 'text',
          text: '1,00,000 × 40% × 50% × 60% × 90%\n= 10,800 paid orders\n\n+5 points at search (40→45%)\n= 12,150 orders (+12.5%)\n+5 points at payment (90→95%)\n= 11,400 orders (+5.6%)',
        },
        takeaway:
          'Five points is a 12.5% lift at the 40% step but only 5.6% at the 90% step. Start where the rate is lowest, then check what it costs to move.',
      },
      trap: 'Adding step rates or quoting drop-offs in absolute numbers without the base. Conversion multiplies, and a “50% drop-off” means little until you say 50% of what.',
      askedIn: [
        { group: 'product-sense', i: 4 },
        { group: 'product-sense', i: 5 },
        { group: 'metrics', i: 4 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional food app',
        title: 'The same +5 points adds the most orders at the weakest step',
        note: 'Base: 10,800 paid orders a week. Each bar adds 5 points to one step and keeps the others fixed.',
        format: { prefix: '+', suffix: ' orders' },
        bars: [
          { label: 'Search 40% → 45%', value: 1350, highlight: true },
          { label: 'Add to cart 50% → 55%', value: 1080 },
          { label: 'Checkout 60% → 65%', value: 900 },
          { label: 'Payment 90% → 95%', value: 600 },
        ],
        table: {
          head: ['Step improved by 5 points', 'Paid orders', 'Extra orders', 'Lift'],
          rows: [
            ['None (base)', '10,800', 0, '0%'],
            ['Search 40% → 45%', '12,150', '1,350', '12.5%'],
            ['Add to cart 50% → 55%', '11,880', '1,080', '10.0%'],
            ['Checkout 60% → 65%', '11,700', 900, '8.3%'],
            ['Payment 90% → 95%', '11,400', 600, '5.6%'],
          ],
        },
      },
    },
    {
      id: 'retention',
      short: 'Retention, DAU/MAU',
      group: 'metrics',
      name: 'Retention curves and DAU/MAU',
      definition:
        'A retention curve shows what share of a sign-up cohort is still active each week after joining, and DAU/MAU (daily ÷ monthly active users) shows how many monthly users come back on a typical day.',
      listensFor:
        'That you look for the curve flattening (a group that stays), compare cohorts rather than totals, and know DAU/MAU suits daily products, not occasional ones like travel.',
      example: {
        setup:
          'A fictional app: 3 lakh daily and 12 lakh monthly active users; one January sign-up cohort tracked weekly.',
        code: {
          lang: 'text',
          text: 'DAU / MAU = 3,00,000 ÷ 12,00,000\n          = 25%\n\nCohort active: week 1 45%,\nweek 4 28%, week 8 25%\n→ the curve flattens near 25%',
        },
        takeaway:
          'A curve that flattens means a core group found lasting value; one that keeps falling to zero means growth is filling a leaky bucket.',
      },
      trap: 'Judging every product by DAU/MAU. Andrew Chen notes travel, e-commerce and many SaaS tools are used rarely and still valuable; use weekly or monthly retention there.',
      fromSource: {
        quote: 'Usually apps over 20% are said to be good, and 50%+ is world class.',
        source: {
          label: 'Andrew Chen, DAU/MAU is an important metric... (Jul 2018)',
          url: 'https://andrewchen.com/dau-mau-is-an-important-metric-but-heres-where-it-fails/amp/',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'metrics', i: 0 },
        { group: 'metrics', i: 3 },
        { group: 'product-sense', i: 4 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional January cohort',
        title: 'Retention falls fast, then flattens near 25%',
        note: 'Share of the cohort active in each week after sign-up. Fictional numbers for the method.',
        format: { suffix: '%' },
        bars: [
          { label: 'Week 1', value: 45 },
          { label: 'Week 2', value: 35 },
          { label: 'Week 4', value: 28 },
          { label: 'Week 8', value: 25, highlight: true },
        ],
        table: {
          head: ['Week after sign-up', 'Share of cohort active'],
          rows: [
            [1, '45%'],
            [2, '35%'],
            [4, '28%'],
            [8, '25%'],
          ],
        },
      },
    },
    {
      id: 'metric-drop',
      short: 'Metric drop',
      group: 'metrics',
      name: 'Diagnosing a metric drop',
      definition:
        'To diagnose a drop, clarify the metric and time frame, check the data is right, look for internal changes (releases, pricing) and external ones (holidays, competitors, outages), then split by segment until the drop concentrates in one place.',
      listensFor:
        'A fixed order you say out loud, segment cuts that could prove you wrong, and a most-likely cause with the next check, not a list of ten guesses.',
      example: {
        setup:
          'A fictional app: daily active users fell 5%, from 10 lakh to 9.5 lakh, the week of a release.',
        result: {
          caption: 'Daily active users by segment, before → after',
          head: ['Segment', 'Before', 'After', 'Change'],
          rows: [
            ['Android, new app version', '2,00,000', '1,50,000', '−25%'],
            ['Android, older versions', '4,00,000', '4,00,000', '0%'],
            ['iOS', '3,00,000', '3,00,000', '0%'],
            ['Web', '1,00,000', '1,00,000', '0%'],
            ['Total', '10,00,000', '9,50,000', '−5%'],
          ],
        },
        takeaway:
          'All 50,000 lost users are on the new Android version. A 5% total drop is a 25% drop in one segment: check that version’s crash and login rates next.',
      },
      trap: 'Jumping to an external story (“a competitor launched”) before ruling out tracking bugs and your own releases, which are faster to check first.',
      askedIn: [
        { group: 'metrics', i: 0 },
        { group: 'metrics', i: 1 },
        { group: 'metrics', i: 4 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional DAU drop',
        title: 'The whole 5% drop sits in one segment: the new Android version',
        note: 'Daily active users lost, by segment. Total change: −50,000 (−5%).',
        bars: [
          {
            label: 'Android, new version',
            value: 50000,
            display: '−50,000 (−25%)',
            highlight: true,
          },
          { label: 'Android, older', value: 0, display: '0' },
          { label: 'iOS', value: 0, display: '0' },
          { label: 'Web', value: 0, display: '0' },
        ],
        table: {
          head: ['Segment', 'Change in DAU'],
          rows: [
            ['Android, new version', '−50,000 (−25%)'],
            ['Android, older versions', '0'],
            ['iOS', '0'],
            ['Web', '0'],
          ],
        },
      },
    },

    /* ---------------------------- product sense ---------------------------- */
    {
      id: 'design-answer',
      short: 'Design answer steps',
      group: 'product-sense',
      name: 'A product design answer, step by step',
      definition:
        'A strong design answer runs in order: clarify the goal, choose one user segment, list and pick one pain point, generate a few solutions, prioritise one, then say how you would measure it (the CIRCLES-style sequence most prep guides teach).',
      listensFor:
        'Visible choices at each step (one user, one pain, one solution) with a reason, and a metric at the end, not a list of features.',
      example: {
        setup:
          'The hub question: improve Instagram Stories for creators (a fictional run-through).',
        code: {
          lang: 'text',
          text: 'Goal: creators post Stories more\nUser: small creators (1k–10k)\nPain: hard to see what worked\nIdeas: insights card, templates,\n  reply-to-poll highlights\nPick: weekly insights card\nMeasure: creators posting 3+\n  Stories a week',
        },
        takeaway:
          'Each step narrows the answer. Spend about a third of the time on users and pains; the interviewer is judging the choice more than the idea.',
      },
      trap: 'Jumping to solutions in the first minute, or naming the framework’s letters out loud instead of making the choices it asks for.',
      askedIn: [
        { group: 'product-sense', i: 2 },
        { group: 'product-sense', i: 1 },
        { group: 'product-sense', i: 5 },
      ],
      chart: {
        kind: 'flow',
        label: 'Worked example · Stories for creators',
        title: 'Six steps, one choice at each',
        steps: [
          { title: 'Clarify', body: 'Goal: more creator posting' },
          { title: 'User', body: 'Small creators' },
          { title: 'Pain', body: 'Cannot see what worked' },
          { title: 'Solutions', body: 'Three ideas' },
          { title: 'Prioritise', body: 'Weekly insights card' },
          { title: 'Measure', body: 'Creators posting 3+ a week' },
        ],
      },
    },
    {
      id: 'jtbd',
      short: 'Jobs to be done',
      group: 'product-sense',
      name: 'Jobs to be done',
      definition:
        'Jobs to be done says people “hire” a product to make progress in a specific situation, so you design for the job and the situation, not for a demographic.',
      listensFor:
        'A user described by situation and goal (“when…, I want…, so I can…”), one job chosen on purpose, and features that follow from it.',
      example: {
        setup: 'The hub question: design a fitness product for seniors.',
        code: {
          lang: 'text',
          text: 'Not: “people over 65”\nJob: “When I live alone, I want to\n  stay strong enough to manage\n  stairs and shopping, so I can\n  keep my independence safely.”',
        },
        takeaway:
          'The job points to balance and strength, fall safety and a family check-in, not step counts and leaderboards. Features follow from the situation.',
      },
      trap: 'Segmenting only by age, income or city. Two 70-year-olds can hire the product for different jobs (recovery after surgery vs staying social).',
      fromSource: {
        quote: '40 percent of the milkshakes were purchased first thing in the morning',
        source: {
          label: 'HBS Working Knowledge, Clay Christensen’s Milkshake Marketing (Feb 2011)',
          url: 'https://www.library.hbs.edu/working-knowledge/clay-christensens-milkshake-marketing',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'product-sense', i: 0 },
        { group: 'product-sense', i: 3 },
        { group: 'product-sense', i: 6 },
        { group: 'technical-ai', i: 2 },
      ],
    },
    {
      id: 'pain-scoring',
      short: 'Pain points',
      group: 'product-sense',
      name: 'Choosing a pain point: frequency × severity',
      definition:
        'After listing users’ pain points, score each by how often it happens and how much it hurts, pick the top one, and say what you are leaving out.',
      listensFor:
        'A visible choice: one segment, one pain point, a reason, then solutions. Interviewers mark down candidates who try to solve everything.',
      example: {
        setup:
          'The hub question: a parking feature for Google Maps, for drivers in a busy city. Scores 1–5 are our fictional judgement.',
        result: {
          caption: 'Score = frequency × severity (1–5 each)',
          head: ['Pain point', 'Frequency', 'Severity', 'Score'],
          rows: [
            ['Cannot find a free spot near the destination', 5, 4, 20],
            ['Fined for parking in the wrong place', 2, 5, 10],
            ['Do not know the price before arriving', 3, 3, 9],
            ['Forget where the car is parked', 2, 3, 6],
          ],
        },
        takeaway:
          'Lead with spot-finding (20). Mention fines (10) as the next problem, so the interviewer sees the trade-off, not a missed idea.',
      },
      trap: 'Scoring silently or picking the pain point with the most exciting solution. Say the scores out loud; the interviewer can disagree with a number, not with a hunch.',
      askedIn: [
        { group: 'product-sense', i: 6 },
        { group: 'product-sense', i: 1 },
        { group: 'product-sense', i: 2 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional scoring',
        title: 'Finding a spot scores twice as high as any other pain',
        note: 'Frequency × severity, each scored 1–5 by us for the example.',
        bars: [
          { label: 'Finding a free spot', value: 20, highlight: true },
          { label: 'Parking fines', value: 10 },
          { label: 'Unknown price', value: 9 },
          { label: 'Forgot where parked', value: 6 },
        ],
        table: {
          head: ['Pain point', 'Score'],
          rows: [
            ['Finding a free spot', 20],
            ['Parking fines', 10],
            ['Unknown price', 9],
            ['Forgot where parked', 6],
          ],
        },
      },
    },
    {
      id: 'four-risks',
      short: 'Four product risks',
      group: 'product-sense',
      name: 'The four product risks: value, usability, feasibility, viability',
      definition:
        'Before building, check four risks: will people want it (value), can they figure it out (usability), can we build it (feasibility), and does it work for the business (viability, including legal and go-to-market).',
      listensFor:
        'That you name the riskiest of the four for this idea and the cheapest test that would kill it early.',
      example: {
        setup: 'The hub question: a group-buy feature for an e-commerce app (fictional tests).',
        result: {
          caption: 'Risk → question → cheapest test',
          head: ['Risk', 'Question', 'Cheapest test'],
          rows: [
            [
              'Value',
              'Will buyers wait to form a group for a discount?',
              'Fake-door button on 10 products',
            ],
            [
              'Usability',
              'Do they understand invite-and-wait?',
              '5 user tests with a clickable prototype',
            ],
            [
              'Feasibility',
              'Can stock be held for a group?',
              'Talk to 3 sellers and the warehouse team',
            ],
            ['Viability', 'Does the discount still leave margin?', 'Margin maths per category'],
          ],
        },
        takeaway:
          'Value is the riskiest here: if buyers will not wait, nothing else matters. Test it first, for a few days, before any build.',
      },
      trap: 'Treating feasibility (engineering) as the only risk. A buildable feature can still fail because nobody wants it or it loses money.',
      fromSource: {
        quote:
          'At SVPG, we evangelize the four-risk taxonomy of value, usability, feasibility and viability.',
        source: {
          label: 'Marty Cagan, SVPG: Product Risk Taxonomy (Jul 2023)',
          url: 'https://svpg.com/product-risk-taxonomies',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'product-sense', i: 3 },
        { group: 'estimation-strategy', i: 3 },
        { group: 'technical-ai', i: 3 },
      ],
    },

    /* ---------------------------- strategy ---------------------------- */
    {
      id: 'market-sizing',
      short: 'Market sizing',
      group: 'strategy',
      name: 'Guesstimates and market sizing',
      definition:
        'A guesstimate is a number built from a chain of stated assumptions, bottom-up (units × rate × frequency) where you can, with a sanity check from a second angle.',
      listensFor:
        'Assumptions said out loud before the maths, round numbers, clean arithmetic, a sanity check, and which assumption you would verify first.',
      example: {
        setup:
          'The hub question: how many cars are there in Delhi? Round assumptions (about 2 crore people); every input is an assumption to state, not a fact.',
        code: {
          lang: 'text',
          text: 'Households = 2 crore ÷ 4.5 per home\n           ≈ 45 lakh\nOwn a car  = 30% → 13.5 lakh homes\nCars       = 13.5 lakh × 1.3\n           ≈ 17.5 lakh\n+ taxis and fleets (say 10%)\n≈ 19 lakh cars',
        },
        takeaway:
          'The interviewer marks the structure and the sanity check (“does about 1 car per 10 people feel right for Delhi?”), not whether 19 lakh is exact.',
      },
      trap: 'Starting to multiply before stating the approach, or using one giant assumption (“20 lakh cars, I think”). Break it into parts you can defend.',
      askedIn: [
        { group: 'estimation-strategy', i: 0 },
        { group: 'estimation-strategy', i: 1 },
        { group: 'execution', i: 2 },
      ],
      learn: [{ label: 'Guesstimate practice with real answers', href: '/guesstimate-practice' }],
    },
    {
      id: 'market-entry',
      short: 'Should we enter?',
      group: 'strategy',
      name: 'Market entry: should we build this?',
      definition:
        'A market-entry answer weighs three things: is the market worth it (size and growth), can we win (assets competitors lack), and do the economics work, then ends with a yes, no or “test first” and a decision rule.',
      listensFor:
        'A clear recommendation, the company’s own advantage (users, data, logistics, brand), and a small first step with a number that would make you stop.',
      example: {
        setup:
          'A fictional e-commerce company with its own delivery fleet asks: should we offer courier services to other businesses?',
        result: {
          caption: 'Three tests, then a decision (fictional)',
          head: ['Test', 'What to check', 'Signal for “yes”'],
          rows: [
            ['Worth it?', 'Parcels other firms send in our cities', 'Large and growing'],
            [
              'Can we win?',
              'Our routes, hubs and spare capacity',
              'Idle capacity on existing routes',
            ],
            ['Economics?', 'Cost per parcel vs market price', 'Margin after added pickups'],
            [
              'Decision',
              'Pilot with 50 sellers in 2 cities',
              'Stop if cost per parcel stays above price',
            ],
          ],
        },
        takeaway:
          'The advantage is spare capacity on routes already paid for. A pilot with a stop rule turns a big strategy question into a 3-month test.',
      },
      trap: 'Listing pros and cons with no answer. End with a call, a first step and the number that would change your mind.',
      askedIn: [
        { group: 'estimation-strategy', i: 1 },
        { group: 'estimation-strategy', i: 2 },
        { group: 'execution', i: 2 },
      ],
      chart: {
        kind: 'flow',
        label: 'Worked example · fictional courier decision',
        title: 'Three tests, then a pilot with a stop rule',
        steps: [
          { title: 'Worth it?', body: 'Size and growth of the market' },
          { title: 'Can we win?', body: 'Assets others lack' },
          { title: 'Economics?', body: 'Cost per unit vs price' },
          { title: 'Decide', body: 'Pilot, with a number that stops it' },
        ],
      },
      learn: [{ label: 'Case interview practice', href: '/management-consultant' }],
    },

    /* ---------------------------- execution ---------------------------- */
    {
      id: 'rice',
      short: 'RICE',
      group: 'execution',
      name: 'Prioritising with RICE',
      definition:
        'RICE scores each idea as reach × impact × confidence ÷ effort, so big, likely, cheap ideas rise and small, uncertain, costly ones fall.',
      listensFor:
        'One goal to score against, scores said out loud, a clear cut line, and the ideas you are saying no to.',
      example: {
        setup:
          'The hub question: 10 requests, room for 3 this quarter. Five of them, scored with Intercom’s scales (fictional numbers).',
        result: {
          caption: 'RICE = R × I × C ÷ E (reach per quarter, effort in person-months)',
          head: ['Idea', 'R', 'I', 'C', 'E', 'Score'],
          rows: [
            ['Reorder in one tap', '20,000', 2, '80%', 2, '16,000'],
            ['Dark mode', '30,000', 0.25, '100%', 1, '7,500'],
            ['Smarter search filters', '15,000', 1, '80%', 2, '6,000'],
            ['Live chat on orders', '8,000', 1, '80%', 3, '2,133'],
            ['Group ordering', '3,000', 2, '50%', 4, 750],
          ],
        },
        takeaway:
          'Dark mode ranks second on reach and low effort, but it does not bring repeat orders. If that is the quarter’s goal, swap it for live chat on orders (fourth) and say why: the score ranks, the goal decides.',
      },
      trap: 'Treating the score as the decision. Check the ranking against the quarter’s goal and dependencies, then state what you will not do.',
      fromSource: {
        quote:
          'Effort is estimated as a number of “person-months” – the work that one team member can do in a month.',
        source: {
          label: 'Intercom, RICE: Simple prioritization for product managers',
          url: INTERCOM,
        },
        opened: '5 Dec 2026',
      },
      askedIn: [
        { group: 'execution', i: 1 },
        { group: 'metrics', i: 4 },
        { group: 'product-sense', i: 5 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · five fictional ideas',
        title: 'One-tap reorder scores twice as high as the next idea',
        note: 'Impact scale (Intercom): 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal. Confidence: 100% high, 80% medium, 50% low.',
        source: [{ label: 'Intercom, RICE scales', url: INTERCOM }],
        updated: 'opened 5 Dec 2026',
        bars: [
          { label: 'Reorder in one tap', value: 16000, highlight: true },
          { label: 'Dark mode', value: 7500 },
          { label: 'Smarter search filters', value: 6000 },
          { label: 'Live chat on orders', value: 2133 },
          { label: 'Group ordering', value: 750 },
        ],
        table: {
          head: ['Idea', 'RICE score'],
          rows: [
            ['Reorder in one tap', '16,000'],
            ['Dark mode', '7,500'],
            ['Smarter search filters', '6,000'],
            ['Live chat on orders', '2,133'],
            ['Group ordering', 750],
          ],
        },
      },
    },
    {
      id: 'ab-test',
      short: 'A/B test size',
      group: 'execution',
      name: 'A/B tests: sample size and minimum detectable effect',
      definition:
        'An A/B test splits users at random between the old and new version; the sample size you need depends on the baseline rate and the smallest change you want to detect (the minimum detectable effect, MDE).',
      listensFor:
        'One primary metric chosen before the test, a sample size worked out in advance, a fixed run time (at least a full week), and guardrails.',
      example: {
        setup:
          'Checkout converts at 10%. How many users per group to detect a change to 11% (+1 point), at the usual 5% significance and 80% power?',
        code: {
          lang: 'text',
          text: 'Two-proportion formula\nbaseline 10%, MDE +1 point\n≈ 14,751 users per group\n\nMDE +2 points ≈ 3,841\nMDE +0.5 point ≈ 57,763',
        },
        takeaway:
          'Halving the effect you want to detect roughly quadruples the users you need. If you have 5,000 users a week, a +0.5 point test is not realistic: test a bolder change.',
      },
      trap: 'Stopping the test the day it looks significant. Peeking inflates false positives; fix the sample size first and run full weeks.',
      fromSource: {
        quote:
          'The Minimum Detectable Effect is the smallest effect that will be detected (1-β)% of the time.',
        source: { label: 'Evan Miller, Sample Size Calculator', url: EVAN },
        opened: OPENED,
      },
      askedIn: [
        { group: 'metrics', i: 3 },
        { group: 'execution', i: 0 },
        { group: 'product-sense', i: 4 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · baseline conversion 10%',
        title: 'Smaller effects need far more users',
        note: 'Users per group, two-sided α = 5%, power 80%, standard two-proportion formula. Use a calculator such as Evan Miller’s for a real test.',
        source: [{ label: 'Evan Miller, Sample Size Calculator', url: EVAN }],
        updated: `computed ${OPENED}`,
        format: { suffix: ' users' },
        bars: [
          { label: 'Detect +2 points (10% → 12%)', value: 3841 },
          { label: 'Detect +1 point (10% → 11%)', value: 14751, highlight: true },
          { label: 'Detect +0.5 point (10% → 10.5%)', value: 57763 },
        ],
        table: {
          head: ['Minimum detectable effect', 'Users per group'],
          rows: [
            ['+2 points', '3,841'],
            ['+1 point', '14,751'],
            ['+0.5 point', '57,763'],
          ],
        },
      },
      learn: [{ label: 'Data analyst concepts: A/B test design', href: '/data-analyst/concepts' }],
    },
    {
      id: 'rollout',
      short: 'Staged rollout',
      group: 'execution',
      name: 'Launch plans and staged rollouts',
      definition:
        'A staged rollout releases a feature to a small share of users first and widens it step by step, with a written rule for what makes you pause or roll back at each step.',
      listensFor:
        'Who launches first, the numbers watched at each stage, the kill rule, and who owns the go/no-go call.',
      example: {
        setup:
          'The hub question: launch messaging for small businesses. A fictional plan with stop rules agreed before launch.',
        result: {
          caption: 'Stages and stop rules (fictional thresholds)',
          head: ['Stage', 'Who', 'Watch', 'Stop if'],
          rows: [
            ['1%', 'Friendly businesses', 'Crashes, delivery failures', 'Crash rate above 0.5%'],
            ['10%', 'One country', 'Replies within 24 h, spam reports', 'Spam reports double'],
            ['50%', 'All markets', 'Weekly active businesses', 'Retention below plan'],
            ['100%', 'Everyone', 'North star and guardrails', '—'],
          ],
        },
        takeaway:
          'Writing the stop rule before launch removes the argument later. The interviewer is checking that you planned for failure, not only for the launch party.',
      },
      trap: 'A launch plan that is only marketing (press, emails). Interviewers want the risk plan: stages, metrics, owners, rollback.',
      askedIn: [
        { group: 'execution', i: 0 },
        { group: 'metrics', i: 1 },
      ],
      chart: {
        kind: 'flow',
        label: 'Worked example · fictional launch',
        title: 'Widen the release only when the last stage passed its rule',
        steps: [
          { title: '1%', body: 'Friendly users; watch crashes' },
          { title: '10%', body: 'One market; watch spam and replies' },
          { title: '50%', body: 'All markets; watch retention' },
          { title: '100%', body: 'Everyone; north star + guardrails' },
        ],
      },
    },
    {
      id: 'prfaq',
      short: 'PR/FAQ',
      group: 'execution',
      name: 'Working backwards: the PR/FAQ',
      definition:
        'Working backwards means writing the launch press release and a list of hard questions (FAQ) before building, so the team agrees on the customer, the problem and the benefit first.',
      listensFor:
        'A one-sentence customer benefit, the customer named, and FAQs that face the hard parts (cost, risks, what is out of scope).',
      example: {
        setup: 'A fictional PR/FAQ for business messaging.',
        code: {
          lang: 'text',
          text: 'Headline: Small shops can now\n  answer customers in one inbox\nCustomer: shops with 1–10 staff\nBenefit: reply within minutes\nFAQ: What does it cost?\n  Who sees my messages?\n  What is not in version 1?',
        },
        takeaway:
          'If the headline cannot name a customer and a benefit in one line, the feature is not ready to build. Say this in execution and strategy answers.',
      },
      trap: 'Writing a feature list as the press release. The release describes what changes for the customer; features go in the FAQ.',
      fromSource: {
        quote:
          'we start by writing the documents we’ll need at launch (the press release and the faq)',
        source: {
          label: 'Werner Vogels, Working Backwards (Nov 2006)',
          url: 'https://www.allthingsdistributed.com/2006/11/working_backwards.html',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'execution', i: 0 },
        { group: 'execution', i: 2 },
        { group: 'product-sense', i: 3 },
      ],
    },

    /* ---------------------------- tech + AI ---------------------------- */
    {
      id: 'system-basics',
      short: 'How a backend works',
      group: 'tech-ai',
      name: 'How a feature works end to end',
      definition:
        'Most app features follow one path: the app calls an API on a server, the server checks and stores data in a database, slow work goes to a queue, and a notification service tells other users.',
      listensFor:
        'That you can draw the path, name where it can fail or slow down (the database, the queue), and turn that into a product trade-off.',
      example: {
        setup: 'The hub question: design the backend for a messaging system, at PM level.',
        code: {
          lang: 'text',
          text: 'App → API: “send message”\nAPI → database: save it\nAPI → queue: deliver job\nQueue → push service\nPush → recipient’s phone\nRecipient app → API: “read”',
        },
        takeaway:
          'The product trade-off is delivery vs cost: do we guarantee “delivered” and “read” ticks for every message? That adds writes and notifications at scale.',
      },
      trap: 'Naming technologies (Kafka, Redis) without the flow. A PM answer is the path, the failure points and the trade-off, not the stack.',
      askedIn: [
        { group: 'technical-ai', i: 0 },
        { group: 'technical-ai', i: 1 },
      ],
      chart: {
        kind: 'flow',
        label: 'Worked example · messaging at PM level',
        title: 'One message, five hops',
        steps: [
          { title: 'App', body: 'Calls the API' },
          { title: 'API server', body: 'Checks and saves' },
          { title: 'Database', body: 'Stores the message' },
          { title: 'Queue', body: 'Delivery job' },
          { title: 'Push service', body: 'Reaches the phone' },
        ],
      },
      learn: [{ label: 'What is an API (lesson)', href: '/learn-ai/what-is-an-api' }],
    },
    {
      id: 'ai-evals',
      short: 'AI evals',
      group: 'tech-ai',
      name: 'Evaluating an AI feature: precision and recall',
      definition:
        'An AI feature is judged on a fixed test set: precision is the share of its flags that are right, recall is the share of real cases it catches, and the product decides which mistake costs more.',
      listensFor:
        'A test set built before launch, the two kinds of error in plain words, which one matters more for this product, and a human fallback.',
      example: {
        setup:
          'A fictional AI that flags fraudulent returns. In a test set with 250 real fraud cases, it flags 200 returns; 150 of them are fraud.',
        code: {
          lang: 'text',
          text: 'Precision = 150 ÷ 200 = 75%\nRecall    = 150 ÷ 250 = 60%\n\n50 honest buyers flagged\n100 fraud cases missed',
        },
        takeaway:
          'Flagging an honest buyer is costly here, so route flags to a human check rather than auto-reject, and raise recall over time with more examples.',
      },
      trap: 'Quoting one “accuracy” number. If 2% of returns are fraud, a model that flags nothing is 98% accurate and useless.',
      askedIn: [
        { group: 'technical-ai', i: 3 },
        { group: 'metrics', i: 4 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional fraud flagger',
        title: 'Three in four flags are right, but it catches only 60% of fraud',
        format: { suffix: '%' },
        bars: [
          { label: 'Precision (flags that are fraud)', value: 75 },
          { label: 'Recall (fraud that is flagged)', value: 60, highlight: true },
        ],
        table: {
          head: ['Measure', 'Working', 'Value'],
          rows: [
            ['Precision', '150 ÷ 200', '75%'],
            ['Recall', '150 ÷ 250', '60%'],
          ],
        },
      },
      learn: [
        { label: 'AI evals lesson', href: '/learn-ai/ai-evals' },
        { label: 'Vibe coding lesson', href: '/learn-ai/vibe-coding' },
      ],
    },

    /* ---------------------------- stories ---------------------------- */
    {
      id: 'star',
      short: 'STAR stories',
      group: 'stories',
      name: 'STAR stories with a number at the end',
      definition:
        'A STAR answer gives the situation and task in two sentences, spends most of the time on the actions you took, and ends with a result you can measure and what you learned.',
      listensFor:
        '“I”, not “we”; a real conflict or trade-off; a number in the result; and the lesson you applied later.',
      example: {
        setup:
          'The hub question: tell me about a time you had to make a difficult decision (fictional story).',
        code: {
          lang: 'text',
          text: 'S: launch slipping 3 weeks\nT: ship on time or cut scope\nA: I cut 2 of 5 features after\n   checking usage data; told sales\nR: shipped on date; 2 features\n   followed in 4 weeks\nL: agree cut lines at kickoff',
        },
        takeaway:
          'Most of the time goes on A. Keep 4–6 stories that each cover several themes: conflict, failure, data, a hard call, influence without authority.',
      },
      trap: 'A long situation and a vague result (“it went well”). Interviewers stop listening after the first minute of context.',
      askedIn: [
        { group: 'fit', i: 5 },
        { group: 'fit', i: 4 },
        { group: 'fit', i: 3 },
        { group: 'fit', i: 2 },
      ],
      learn: [{ label: 'STAR method builder', href: '/star-method' }],
    },
    {
      id: 'pitch',
      short: 'Your 60-second pitch',
      group: 'stories',
      name: '“Tell me about yourself” and “why PM?”',
      definition:
        'The opening answer is a 60–90 second story: what you do now with one result, the thread from your past that led to product, and why this role at this company next.',
      listensFor:
        'A short, specific story that ends on this job, with one proof point of product thinking (a user problem you solved, a metric you moved).',
      example: {
        setup: 'A fictional analyst moving into product management.',
        code: {
          lang: 'text',
          text: 'Now: analyst on a checkout team;\n  my funnel study led to a fix\n  that lifted conversion\nPast: kept asking why users\n  dropped, not only how many\nNext: want to own the decision,\n  here, because …',
        },
        takeaway:
          'Every sentence points to the next one, and the last points at the company. Practise it out loud until it fits in 90 seconds.',
      },
      trap: 'Reading the CV in order. The interviewer has it; they want the thread and the reason for this move.',
      askedIn: [
        { group: 'fit', i: 0 },
        { group: 'fit', i: 1 },
      ],
      learn: [{ label: 'Tell me about yourself builder', href: '/tell-me-about-yourself' }],
    },
  ],
  quiz: [
    {
      q: 'Netflix launches podcasts. Which is the best north star metric?',
      options: [
        'Podcast ad revenue',
        'Weekly podcast listening hours',
        'Number of podcasts in the catalogue',
        'App downloads',
      ],
      answer: 1,
      why: 'Listening hours capture users getting value (reach × depth). Revenue lags, catalogue size is an input, and downloads say nothing about use.',
      concept: 'north-star',
    },
    {
      q: 'A new short-video tab adds 12 minutes a day per user, but the main feed loses 10. What share of the gain is cannibalised?',
      options: ['17%', '50%', '83%', '120%'],
      answer: 2,
      why: '10 ÷ 12 = 83%. Only 2 of the 12 minutes are new time in the app, which is why total time is the guardrail.',
      concept: 'guardrails',
    },
    {
      q: '1,00,000 opens, 40% search, 50% add to cart, 60% check out, 90% pay. How many paid orders?',
      options: ['24,000', '10,800', '12,000', '54,000'],
      answer: 1,
      why: 'Multiply the steps: 1,00,000 × 0.4 × 0.5 × 0.6 × 0.9 = 10,800.',
      concept: 'funnel',
    },
    {
      q: 'In the same funnel, which +5-point improvement adds the most orders?',
      options: [
        'Search (40% → 45%)',
        'Add to cart (50% → 55%)',
        'Checkout (60% → 65%)',
        'Payment (90% → 95%)',
      ],
      answer: 0,
      why: 'Five points is a 12.5% lift on a 40% step but only 5.6% on a 90% step: 1,350 extra orders vs 600.',
      concept: 'funnel',
    },
    {
      q: 'DAU is 3 lakh and MAU is 12 lakh. What is DAU/MAU?',
      options: ['4%', '25%', '40%', '400%'],
      answer: 1,
      why: '3,00,000 ÷ 12,00,000 = 25%. Andrew Chen notes apps over 20% are usually called good.',
      concept: 'retention',
    },
    {
      q: 'Daily users fell 5% the week of a release. What do you check first?',
      options: [
        'Whether a competitor launched',
        'Whether the data and tracking are right',
        'User survey results',
        'The marketing budget',
      ],
      answer: 1,
      why: 'Rule out a tracking problem first, then internal changes like the release, then external causes, then segments.',
      concept: 'metric-drop',
    },
    {
      q: 'Which question tests the value risk of a new feature?',
      options: [
        'Can engineering build it this quarter?',
        'Will customers want it enough to use or pay for it?',
        'Is it legal in every market?',
        'Can users find the button?',
      ],
      answer: 1,
      why: 'Value is whether people want it. The others test feasibility, viability and usability.',
      concept: 'four-risks',
    },
    {
      q: 'Reach 20,000, impact 2, confidence 80%, effort 2 person-months. What is the RICE score?',
      options: ['16,000', '32,000', '8,000', '64,000'],
      answer: 0,
      why: '20,000 × 2 × 0.8 ÷ 2 = 16,000.',
      concept: 'rice',
    },
    {
      q: 'You want to detect half the effect you planned for. Roughly how many more users does the A/B test need?',
      options: ['Twice as many', 'About four times as many', 'The same', 'Half as many'],
      answer: 1,
      why: 'Sample size scales with 1 ÷ effect². At a 10% baseline, +1 point needs about 14,750 per group and +0.5 point about 57,760.',
      concept: 'ab-test',
    },
    {
      q: 'An AI flags 200 returns as fraud; 150 are really fraud, and there are 250 fraud cases in all. What is recall?',
      options: ['75%', '60%', '80%', '40%'],
      answer: 1,
      why: 'Recall = fraud caught ÷ all fraud = 150 ÷ 250 = 60%. Precision is 150 ÷ 200 = 75%.',
      concept: 'ai-evals',
    },
    {
      q: 'In a STAR answer, where should most of your time go?',
      options: ['Situation', 'Task', 'Actions you took', 'Thanking the team'],
      answer: 2,
      why: 'Keep situation and task to two sentences; the actions show how you think, and the result needs a number.',
      concept: 'star',
    },
    {
      q: 'Which is the first document in Amazon’s working-backwards process?',
      options: [
        'A technical design',
        'The launch press release',
        'A pricing model',
        'A project plan',
      ],
      answer: 1,
      why: 'Werner Vogels describes writing the press release and FAQ first, then working towards implementation documents.',
      concept: 'prfaq',
    },
  ],
  faqs: [
    {
      q: 'What concepts should I know for a product manager interview?',
      a: 'Twenty cover most of the questions on our Product Manager page: north star and input metrics, HEART, guardrails, funnel maths, retention and DAU/MAU, metric-drop diagnosis; a step-by-step design answer, jobs to be done, pain-point scoring and the four product risks; guesstimates and market entry; RICE, A/B test sample size, staged rollouts and the PR/FAQ; how a backend works and how to evaluate an AI feature; and STAR stories with a short pitch.',
    },
    {
      q: 'What is a north star metric?',
      a: 'The one number that best shows customers getting value from your product, such as weekly listening hours for a podcast product. Break it into 2–4 input metrics a team can move, and add guardrails so the push does not hurt something else.',
    },
    {
      q: 'Do PM interviews ask about A/B testing?',
      a: 'Yes, mostly in the metrics and execution rounds. Expect to choose one primary metric, explain sample size and the minimum detectable effect, say how long you would run the test, and name guardrails. At a 10% baseline, detecting a 1-point change needs about 14,750 users per group (two-sided 5% significance, 80% power).',
    },
    {
      q: 'How do I answer a metric drop question?',
      a: 'Clarify the metric and time frame, check the data and tracking, look for internal changes (releases, pricing) and external ones (holidays, competitors, outages), then segment by platform, version, country and user type until the drop concentrates in one place. End with the likeliest cause and the next check.',
    },
    {
      q: 'Do I need to know frameworks like RICE, HEART and CIRCLES by name?',
      a: 'Names help, but interviewers score the thinking: a goal, a choice with reasons, numbers you can defend and the trade-off you are accepting. Use a framework only if you can explain why it fits this question.',
    },
    {
      q: 'How technical do PM interviews get?',
      a: 'Most PM loops ask you to explain how a feature works end to end (app, API, database, queue, notifications) and the trade-offs, not to write production code. Some companies add a coding question for APM roles or a prototype round; the questions on our Product Manager page show which.',
    },
  ],
  nextLinks: [
    {
      href: '/product-manager#questions',
      label: '30 Product Manager interview questions with model answers',
    },
    {
      href: '/product-manager/interview-tips',
      label: 'Product Manager interview rounds, round by round',
    },
    { href: '/free-mock-interview', label: 'Practise out loud in a free AI mock interview' },
  ],
}

export default productManagerConcepts
