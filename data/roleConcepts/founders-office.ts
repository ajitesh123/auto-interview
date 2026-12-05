import type { RoleConcepts } from './types'

// Founder's Office concepts page (/founders-office/concepts), built 5 Dec 2026.
// Every worked example uses fictional companies and round numbers, computed in Python and re-checked
// (docs/briefs/2026-12-05-founders-office-concepts.md). Quotes copied from pages opened 5 Dec 2026:
// Paul Graham "Default Alive or Default Dead?" (Oct 2015), a16z "16 Startup Metrics" (Aug 2015) and
// "Why do investors care so much about LTV:CAC?" (Aug 2023), Bessemer "Scaling to $100 Million",
// Intercom "RICE: Simple prioritization for product managers" (Sean McBride), Google re:Work
// "Set goals with OKRs", GitLab Handbook "Directly Responsible Individuals", Amazon 2016 letter to
// shareholders, Visible.vc quoting YC partner Aaron Harris on investor updates.
// Question links point at the 25 questions on the Founder's Office hub (data/roleHubs/founders-office.ts).

const OPENED = '5 Dec 2026'
const BVP = 'https://www.bvp.com/atlas/scaling-to-100-million'

const foundersOfficeConcepts: RoleConcepts = {
  slug: 'founders-office',
  metaTitle: "Founder's Office Interview Concepts: 17 to Know (2026)",
  metaDescription:
    "The 17 ideas behind Founder's Office interview questions: unit economics, CAC payback, runway, guesstimates, RICE, OKRs, investor updates, with worked examples.",
  h1: "Founder's Office interview concepts: the 17 ideas to know before the interview",
  kicker: 'Concepts · 17 ideas · Worked examples · Self-check quiz',
  directAnswer:
    "Before a Founder's Office interview, be able to explain 17 ideas out loud with a number: unit economics, CAC payback and LTV:CAC, burn and runway, and MRR with churn; issue trees, guesstimates, market sizing, metric drops and cohorts; prioritisation with RICE, pilots with a decision rule, OKRs, owners (DRIs) and funnel maths; and answer-first writing, the investor update and STAR stories. Each one below has a one-line definition, a worked example, the trap interviewers probe and the questions on our Founder's Office page that test it.",
  lastUpdated: '2026-12-05',
  reportedFrom: 'Glassdoor reports, linked on each question',
  groups: [
    {
      id: 'money',
      label: 'Startup numbers',
      blurb:
        'Most founders watch four numbers closely: what one customer earns, what one costs, how long the cash lasts and how revenue moves month to month. Expect at least one of them in most loops.',
    },
    {
      id: 'cases',
      label: 'Cases and guesstimates',
      blurb:
        'The case round tests structure: split the problem cleanly, put rough numbers on each part, then find the part that moved.',
    },
    {
      id: 'execution',
      label: 'Decisions and execution',
      blurb:
        'A Founder’s Office hire is judged on what gets done. These five ideas turn a messy list of asks into a plan with owners and dates.',
    },
    {
      id: 'writing',
      label: 'Writing and stories',
      blurb:
        'You will write for the founder, the team and investors. Lead with the answer, keep a fixed structure, and prove claims with numbers.',
    },
  ],
  concepts: [
    /* ------------------------------ money ------------------------------ */
    {
      id: 'unit-economics',
      short: 'Unit economics',
      group: 'money',
      name: 'Unit economics: contribution margin and break-even orders',
      definition:
        'Unit economics asks whether one customer makes money: contribution per order is the order value times the contribution margin, and you break even when total contribution covers what you paid to acquire that customer (CAC).',
      listensFor:
        'That you compute contribution per order first, find the break-even number of orders, and then ask for the missing number: how many customers actually reach it.',
      example: {
        setup:
          'The question on our hub: CAC is ₹800, the average order is ₹600 and the contribution margin is 40%.',
        code: {
          lang: 'text',
          text: 'Contribution per order\n  = ₹600 × 40% = ₹240\n\nBreak-even orders\n  = ₹800 ÷ ₹240 = 3.33\n  → profit from order 4',
        },
        takeaway:
          'The answer is not “healthy” or “unhealthy”: it depends on the share of customers who place a fourth order. Ask for the repeat rate before you judge.',
      },
      trap: 'Comparing CAC with revenue (₹800 vs ₹600) instead of contribution (₹800 vs ₹240). Revenue includes the cost of the goods, delivery and discounts; only the contribution pays back CAC.',
      fromSource: {
        quote:
          'A common mistake is to estimate the LTV as a present value of revenue or even gross margin of the customer',
        source: {
          label: 'a16z, 16 Startup Metrics (Aug 2015)',
          url: 'https://a16z.com/16-startup-metrics/',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'cases', i: 4 },
        { group: 'cases', i: 0 },
        { group: 'execution', i: 5 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional D2C brand',
        title: 'The customer pays back CAC on the 4th order',
        note: 'Contribution per order = ₹600 × 40% = ₹240. Break-even = ₹800 ÷ ₹240 = 3.33 orders.',
        format: { prefix: '₹' },
        bars: [
          { label: 'After order 1', value: 240 },
          { label: 'After order 2', value: 480 },
          { label: 'After order 3', value: 720 },
          { label: 'After order 4', value: 960, highlight: true },
          { label: 'After order 5', value: 1200, highlight: true },
        ],
        table: {
          head: ['Orders', 'Total contribution (₹)', 'Above CAC of ₹800?'],
          rows: [
            [1, 240, 'No'],
            [2, 480, 'No'],
            [3, 720, 'No'],
            [4, 960, 'Yes'],
            [5, 1200, 'Yes'],
          ],
        },
      },
    },
    {
      id: 'cac-payback',
      short: 'CAC payback, LTV:CAC',
      group: 'money',
      name: 'CAC payback and LTV:CAC',
      definition:
        'CAC payback is the number of months of gross profit a customer needs to repay what it cost to acquire them; LTV:CAC compares the gross profit a customer brings over their whole life with that cost.',
      listensFor:
        'That you use gross profit, not revenue, that you know payback targets differ by customer size, and that you treat 3:1 as a rough benchmark rather than a law.',
      example: {
        setup:
          'A fictional B2B SaaS tool: CAC ₹60,000, each customer pays ₹10,000 a month at a 75% gross margin, and 3% of customers cancel each month.',
        code: {
          lang: 'text',
          text: 'Gross profit / month\n  = ₹10,000 × 75% = ₹7,500\n\nCAC payback\n  = ₹60,000 ÷ ₹7,500 = 8 months\n\nLTV ≈ ₹7,500 ÷ 3% = ₹2,50,000\nLTV:CAC ≈ 4.2',
        },
        takeaway:
          '8 months is inside Bessemer’s under-12-months target for SMB software. The LTV shortcut (monthly gross profit ÷ monthly churn) assumes churn stays flat, and a16z calls gross-margin LTV generous (contribution or net profit is stricter); say both.',
      },
      trap: 'Quoting “LTV:CAC should be 3” as a rule. a16z calls it a rough benchmark for consumer companies, and there are several ways to calculate LTV:CAC; payback in months is easier to check and harder to inflate.',
      fromSource: {
        quote:
          'Investors often use 3x LTV:CAC as a rough benchmark of a consumer company’s financial health.',
        source: {
          label: 'a16z, Why do investors care so much about LTV:CAC? (Aug 2023)',
          url: 'https://a16z.com/why-do-investors-care-so-much-about-ltvcac/',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'cases', i: 4 },
        { group: 'cases', i: 0 },
        { group: 'execution', i: 1 },
      ],
      chart: {
        kind: 'bars',
        label: 'CAC payback targets · Bessemer Venture Partners',
        title:
          'Bessemer’s target payback is under 12 months for SMB, 18 for mid-market, 24 for enterprise',
        source: [{ label: 'Bessemer, Scaling to $100 Million', url: BVP }],
        updated: `opened ${OPENED}`,
        note: 'Bessemer also reports an average CAC payback of 15 months for cloud companies at $1–10M ARR. The 8-month bar is our fictional example.',
        format: { suffix: ' months' },
        bars: [
          { label: 'Our example (SMB tool)', value: 8, highlight: true },
          { label: 'Target: SMB', value: 12 },
          { label: 'Target: mid-market', value: 18 },
          { label: 'Target: enterprise', value: 24 },
        ],
        table: {
          head: ['Customer segment', 'Target CAC payback (months)'],
          rows: [
            ['SMB', '< 12'],
            ['Mid-market', '< 18'],
            ['Enterprise', '< 24'],
            ['Our fictional example', 8],
          ],
        },
      },
      learn: [{ label: 'Bessemer on CAC payback', href: BVP }],
    },
    {
      id: 'burn-runway',
      short: 'Burn and runway',
      group: 'money',
      name: 'Burn, runway and “default alive”',
      definition:
        'Net burn is how much cash the company loses each month (expenses minus revenue), runway is cash in the bank divided by net burn, and a startup is “default alive” if, at its current growth and costs, it reaches profit before the cash runs out.',
      listensFor:
        'That you separate gross burn from net burn, compute runway in months, and know that a cost cut buys time while growth decides survival.',
      example: {
        setup:
          'A fictional startup has ₹3 crore in the bank, ₹20 lakh monthly revenue and ₹45 lakh monthly expenses.',
        code: {
          lang: 'text',
          text: 'Net burn = ₹45L − ₹20L = ₹25L\nRunway   = ₹300L ÷ ₹25L = 12 months\n\nCut costs 20% → ₹36L\nNet burn = ₹16L\nRunway   = 18.75 months',
        },
        takeaway:
          'Growth decides “default alive”. At 8% monthly revenue growth (costs flat) revenue passes costs in month 12, with cash bottoming out near ₹1.4 crore: alive. At 4% the cash runs out in month 19 before revenue catches up: dead.',
      },
      trap: 'Dividing cash by gross burn (all expenses) and calling it runway, or assuming revenue stays flat. Investors look at net burn, and the founder will ask what happens if growth slows.',
      fromSource: {
        quote:
          'Half the founders I talk to don’t know whether they’re default alive or default dead.',
        source: {
          label: 'Paul Graham, Default Alive or Default Dead? (Oct 2015)',
          url: 'https://paulgraham.com/aord.html',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'execution', i: 5 },
        { group: 'execution', i: 1 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional startup, ₹3 crore in the bank',
        title: 'A 20% cost cut stretches runway from 12 to 18.75 months',
        note: 'Runway = cash ÷ net burn, with revenue held flat at ₹20 lakh a month.',
        format: { suffix: ' months', decimals: 2 },
        bars: [
          { label: 'Today: ₹25L net burn', value: 12 },
          { label: 'After 20% cost cut: ₹16L', value: 18.75, highlight: true },
        ],
        table: {
          head: ['Scenario', 'Monthly expenses (₹ lakh)', 'Net burn (₹ lakh)', 'Runway (months)'],
          rows: [
            ['Today', 45, 25, 12],
            ['After 20% cost cut', 36, 16, 18.75],
          ],
        },
      },
      learn: [{ label: 'Paul Graham and YC course', href: '/paul-graham' }],
    },
    {
      id: 'mrr-churn',
      short: 'MRR, churn, NRR',
      group: 'money',
      name: 'MRR, churn and net revenue retention',
      definition:
        'MRR is the recurring revenue the company bills each month (ARR is that times 12); churn is the recurring revenue lost from customers who cancel or shrink, and net revenue retention (NRR) shows what last month’s customers pay now, after expansion.',
      listensFor:
        'That you exclude one-time fees from MRR, keep gross churn and expansion apart, and can explain why NRR above 100% means the base grows even with no new customers.',
      example: {
        setup:
          'Fictional SaaS: ₹10 lakh MRR from existing customers at the start of the month. ₹50,000 cancels, ₹20,000 downgrades, ₹1.2 lakh is upsold.',
        code: {
          lang: 'text',
          text: 'Gross revenue retention\n  = (10 − 0.5 − 0.2) ÷ 10 = 93%\n\nNet revenue retention\n  = (10 − 0.5 − 0.2 + 1.2) ÷ 10\n  = 105%',
        },
        takeaway:
          'Both are true at once: the company lost 7% of its revenue base and still grew it 5%. Report both, or the update hides the churn.',
      },
      trap: 'Adding a one-time setup fee or a big services invoice to MRR. a16z: ARR should exclude one-time fees and professional service fees.',
      fromSource: {
        quote: 'It should exclude one-time (non-recurring) fees and professional service fees.',
        source: {
          label: 'a16z, 16 Startup Metrics (Aug 2015)',
          url: 'https://a16z.com/16-startup-metrics/',
        },
        opened: OPENED,
      },
      askedIn: [{ group: 'execution', i: 1 }],
    },

    /* ------------------------------ cases ------------------------------ */
    {
      id: 'issue-tree',
      short: 'Issue tree (MECE)',
      group: 'cases',
      name: 'Issue trees: split the question into parts that do not overlap',
      definition:
        'An issue tree breaks a big question into a few branches that do not overlap and together cover the whole question (consultants call this MECE), so each branch can be answered with data.',
      listensFor:
        'A goal stated first, three or four clean branches, the data you would pull for each, and a decision rule at the end.',
      example: {
        setup: 'The hub question “Should we launch in tier-2 cities next quarter?” as a tree.',
        code: {
          lang: 'text',
          text: 'Goal: grow orders at payback < 6 months\n├─ Demand: search, waitlist, inbound\n├─ Ability to win: delivery, support\n└─ Economics: CAC, order value, payback\n→ Rule: pilot 2 cities for 8 weeks;\n  expand only if payback < 6 months',
        },
        takeaway:
          'Demand, ability to win and economics do not overlap, and together they decide the launch. Each branch names the data you would pull.',
      },
      trap: 'Branches that overlap (“marketing” and “customer acquisition”) or a list of ten factors with no decision rule. Fewer, cleaner branches score better.',
      askedIn: [
        { group: 'cases', i: 0 },
        { group: 'cases', i: 5 },
        { group: 'cases', i: 2 },
      ],
      chart: {
        kind: 'flow',
        label: 'Worked example · tier-2 launch case',
        title: 'Goal, three branches, then a decision rule',
        steps: [
          { title: 'Goal', body: 'Grow orders at payback under 6 months' },
          { title: 'Demand', body: 'Search, waitlist, inbound from those cities' },
          { title: 'Ability to win', body: 'Delivery and support cost there' },
          { title: 'Economics', body: 'CAC, order value, payback' },
          { title: 'Decide', body: 'Pilot 2 cities, 8 weeks, then a rule' },
        ],
      },
      learn: [{ label: 'Case interview practice', href: '/management-consultant' }],
    },
    {
      id: 'guesstimate',
      short: 'Guesstimates',
      group: 'cases',
      name: 'Guesstimates: bottom-up, round numbers, sanity check',
      definition:
        'A guesstimate is an estimate built from a chain of stated assumptions, usually bottom-up (units × volume × price × time), finished with a sanity check from a second angle.',
      listensFor:
        'Assumptions said out loud before the maths, round numbers, clean arithmetic, and which assumption you would check first.',
      example: {
        setup: 'The hub question: monthly revenue of a cafe chain with 20 outlets.',
        code: {
          lang: 'text',
          text: '300 orders/day × ₹250 = ₹75,000/day\n× 30 days = ₹22.5 lakh per outlet\n× 20 outlets ≈ ₹4.5 crore a month',
        },
        takeaway:
          'Sanity check from another angle: ₹75,000 a day over 12 open hours is about 25 orders an hour per outlet, which a busy counter can serve. Then say you would check orders per day first.',
      },
      trap: 'Jumping to a number without saying the assumptions, or using exact numbers (287 orders, ₹243) that make the arithmetic slow and the logic hard to follow.',
      askedIn: [
        { group: 'cases', i: 3 },
        { group: 'execution', i: 3 },
      ],
      learn: [{ label: 'Guesstimate practice', href: '/guesstimate-practice' }],
    },
    {
      id: 'market-sizing',
      short: 'TAM, SAM, SOM',
      group: 'cases',
      name: 'Market sizing: TAM, SAM and SOM',
      definition:
        'TAM is the yearly revenue if every possible customer bought, SAM is the part you can actually reach with today’s product and channels, and SOM is the share of SAM you can realistically win in a few years.',
      listensFor:
        'That you size from customers × price (bottom-up), not from a big industry report, and that the SOM is what decides whether the plan is worth it.',
      example: {
        setup:
          'A fictional clinic-software startup at ₹24,000 per clinic per year. Clinic counts are assumptions you would verify.',
        result: {
          caption: 'Bottom-up sizing',
          head: ['Level', 'Clinics', 'Yearly revenue'],
          rows: [
            ['TAM: all clinics that fit', '60,000', '₹144 crore'],
            ['SAM: 8 cities we serve', '15,000', '₹36 crore'],
            ['SOM: 5% of SAM in 3 years', '750', '₹1.8 crore'],
          ],
        },
        takeaway:
          'The ₹144 crore headline is not the plan. ₹1.8 crore a year in three years is what the founder can hire and raise against.',
      },
      trap: 'Quoting a top-down “₹10,000 crore healthtech market” as the TAM. It mixes in customers you will never sell to.',
      askedIn: [
        { group: 'cases', i: 0 },
        { group: 'cases', i: 2 },
      ],
    },
    {
      id: 'metric-drop',
      short: 'Metric drop',
      group: 'cases',
      name: 'Metric drops: check the data, segment, then find the cause',
      definition:
        'When a metric falls, first check that tracking and definitions did not change, then split it by segment (channel, platform, city, cohort) to find where the drop sits, and only then look for the cause.',
      listensFor:
        'Data checks before theories, a segment cut that finds the drop, and whether you spot a change in the mix of users.',
      example: {
        setup:
          'The hub question: 7-day retention “dropped 15%”. Fictional numbers: 40% last month, 34% this month.',
        result: {
          caption: 'Split by acquisition channel',
          head: ['Channel', 'Last month', 'This month'],
          rows: [
            ['Organic', '400 of 1,000 (40%)', '328 of 800 (41%)'],
            ['New paid channel', '—', '80 of 400 (20%)'],
            ['All users', '40%', '408 of 1,200 (34%)'],
          ],
        },
        takeaway:
          'Organic retention went up. The drop is the new paid channel bringing in users who leave: a mix change, not a product problem.',
      },
      trap: 'Not asking whether “dropped 15%” means 15 percentage points or 15% of the old value. Here it is 6 points (40% to 34%), which is a 15% relative drop.',
      askedIn: [{ group: 'cases', i: 1 }],
      chart: {
        kind: 'bars',
        label: 'Worked example · fictional app, 7-day retention',
        title: 'Organic retention rose; the new paid channel pulled the average down to 34%',
        format: { suffix: '%' },
        bars: [
          { label: 'Organic, last month', value: 40 },
          { label: 'Organic, this month', value: 41 },
          { label: 'New paid channel', value: 20, highlight: true },
          { label: 'All users, this month', value: 34 },
        ],
        table: {
          head: ['Segment', 'Users', 'Retained day 7', 'Retention %'],
          rows: [
            ['Organic, last month', 1000, 400, 40],
            ['Organic, this month', 800, 328, 41],
            ['New paid channel', 400, 80, 20],
            ['All users, this month', 1200, 408, 34],
          ],
        },
      },
    },
    {
      id: 'cohorts',
      short: 'Cohorts',
      group: 'cases',
      name: 'Cohort analysis: compare users by the month they joined',
      definition:
        'A cohort table groups users by the month they joined and tracks what share are still active in each later month, so you can see whether newer users behave differently from older ones.',
      listensFor:
        'That you read down a column (same age, different cohorts) to spot a change, and across a row to see how one group decays.',
      example: {
        setup: 'Fictional monthly retention, % of each cohort still ordering.',
        result: {
          caption: 'Share still active',
          head: ['Joined', 'Month 0', 'Month 1', 'Month 2', 'Month 3'],
          rows: [
            ['January', '100%', '45%', '38%', '35%'],
            ['February', '100%', '44%', '37%', '—'],
            ['March', '100%', '31%', '—', '—'],
          ],
        },
        takeaway:
          'Read down Month 1: 45%, 44%, then 31%. Something changed for users who joined in March (a release, a price, a channel). Older cohorts are fine.',
      },
      trap: 'Looking only at one blended retention number. A good old cohort can hide a bad new one for months.',
      askedIn: [
        { group: 'cases', i: 1 },
        { group: 'cases', i: 4 },
      ],
    },

    /* ------------------------------ execution ------------------------------ */
    {
      id: 'prioritisation',
      short: 'Prioritisation (RICE)',
      group: 'execution',
      name: 'Prioritisation: impact for effort, with RICE',
      definition:
        'RICE scores a project as Reach × Impact × Confidence ÷ Effort, so projects of different sizes can be compared on one number before you decide what not to do.',
      listensFor:
        'One company goal to score against, a clear cut line, and the projects you are saying no to, agreed in writing.',
      example: {
        setup:
          'The hub question: five projects, room for two this quarter. Fictional scores using Intercom’s scales.',
        result: {
          caption: 'RICE = R × I × C ÷ E (reach per quarter, effort in person-months)',
          head: ['Project', 'R', 'I', 'C', 'E', 'Score'],
          rows: [
            ['WhatsApp order updates', '8,000', 0.5, '80%', 1, '3,200'],
            ['New pricing page', '6,000', 1, '50%', 1, '3,000'],
            ['Tier-2 city pilot', '5,000', 2, '50%', 6, 833],
            ['Referral programme', '2,000', 1, '80%', 2, 800],
            ['CRM migration', 300, 2, '80%', 3, 160],
          ],
        },
        takeaway:
          'Do the first two. Then say out loud what you are not doing (the pilot, referrals, CRM) and why, and get the founder to agree in writing.',
      },
      trap: 'Treating the score as the decision. RICE ranks; you still check the ranking against the one goal for the quarter and whether a project can be undone.',
      fromSource: {
        quote:
          'Effort is estimated as a number of “person-months” – the work that one team member can do in a month.',
        source: {
          label: 'Intercom, RICE: Simple prioritization for product managers',
          url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'cases', i: 7 },
        { group: 'execution', i: 4 },
        { group: 'execution', i: 5 },
      ],
      chart: {
        kind: 'bars',
        label: 'Worked example · five fictional projects',
        title: 'Two projects score far above the rest: WhatsApp updates and the pricing page',
        note: 'Impact scale (Intercom): 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal. Confidence: 100% high, 80% medium, 50% low.',
        source: [
          {
            label: 'Intercom, RICE scales',
            url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/',
          },
        ],
        updated: `opened ${OPENED}`,
        bars: [
          { label: 'WhatsApp order updates', value: 3200, highlight: true },
          { label: 'New pricing page', value: 3000, highlight: true },
          { label: 'Tier-2 city pilot', value: 833 },
          { label: 'Referral programme', value: 800 },
          { label: 'CRM migration', value: 160 },
        ],
        table: {
          head: [
            'Project',
            'Reach',
            'Impact',
            'Confidence',
            'Effort (person-months)',
            'RICE score',
          ],
          rows: [
            ['WhatsApp order updates', 8000, 0.5, '80%', 1, 3200],
            ['New pricing page', 6000, 1, '50%', 1, 3000],
            ['Tier-2 city pilot', 5000, 2, '50%', 6, 833],
            ['Referral programme', 2000, 1, '80%', 2, 800],
            ['CRM migration', 300, 2, '80%', 3, 160],
          ],
        },
      },
    },
    {
      id: 'pilot',
      short: 'Pilot + decision rule',
      group: 'execution',
      name: 'Pilots with a decision rule, and two-way doors',
      definition:
        'A pilot is a small, time-boxed test with a success rule agreed before it starts, used when a decision is costly to undo; decisions that are cheap to reverse should simply be made fast.',
      listensFor:
        'The rule written before the data arrives, a fixed end date, and a sense of which decisions can be undone (two-way doors) and which cannot.',
      example: {
        setup:
          'Fictional tier-2 pilot: two cities for 8 weeks, rule agreed up front: expand only where CAC payback is under 6 months.',
        result: {
          caption: 'Pilot result after 8 weeks',
          head: ['City', 'Projected CAC payback', 'Decision'],
          rows: [
            ['City A', '4.5 months', 'Expand to similar cities'],
            ['City B', '9 months', 'Stop; check delivery cost'],
          ],
        },
        takeaway:
          'Because the rule was set first, nobody argues about the result. The pilot turned one big bet into one yes and one no.',
      },
      trap: 'Running a pilot with no rule, then reading whatever happens as success. Or piloting a choice that is cheap to reverse, which only adds delay.',
      fromSource: {
        quote:
          'most decisions should probably be made with somewhere around 70% of the information you wish you had.',
        source: {
          label: 'Amazon, 2016 letter to shareholders',
          url: 'https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'cases', i: 0 },
        { group: 'behavioural', i: 4 },
        { group: 'behavioural', i: 1 },
      ],
    },
    {
      id: 'okrs',
      short: 'OKRs',
      group: 'execution',
      name: 'OKRs: an ambitious objective, graded key results',
      definition:
        'An OKR is one ambitious objective plus about three measurable key results, graded from 0.0 to 1.0 at the end of the quarter; at Google an average of 0.6 to 0.7 is the target, because the goals are meant to stretch.',
      listensFor:
        'Key results that are outcomes with a number (not tasks), three to five objectives at most, and comfort with not hitting 1.0.',
      example: {
        setup:
          'Fictional objective: “Make our first 100 paying clinics love us.” Graded at quarter end.',
        result: {
          caption: 'Key results and grades',
          head: ['Key result', 'Target', 'Actual', 'Grade'],
          rows: [
            ['Paying clinics', '100', '70', 0.7],
            ['Onboarding time (days)', '14 → 3', '6', 0.7],
            ['Monthly churn', '< 3%', '4%', 0.5],
            ['Average', '', '', 0.63],
          ],
        },
        takeaway:
          '0.63 lands in Google’s 0.6–0.7 sweet spot. A team that scores 1.0 every quarter is setting goals too low.',
      },
      trap: 'Writing tasks as key results (“launch the onboarding flow”). A key result is the change you want (onboarding time from 14 days to 3).',
      fromSource: {
        quote: 'The sweet spot for OKRs is somewhere in the 60-70% range.',
        source: {
          label: 'Google re:Work, Set goals with OKRs',
          url: 'https://rework.withgoogle.com/en/guides/set-goals-with-okrs',
        },
        opened: OPENED,
      },
      askedIn: [{ group: 'execution', i: 4 }],
    },
    {
      id: 'dri',
      short: 'Owners (DRI)',
      group: 'execution',
      name: 'Owners: one directly responsible individual (DRI) per piece',
      definition:
        'A DRI is the one named person who owns a project or decision; they consult others, but they decide and they are accountable for the result.',
      listensFor:
        'A one-page brief with one owner per piece and a date, a short weekly check-in, written follow-ups, and escalation that comes with options.',
      example: {
        setup:
          'The hub question: a project across three teams that nobody owns. The brief you would write.',
        result: {
          caption: 'Project brief: launch city delivery in Indore (fictional)',
          head: ['Piece', 'DRI', 'Done when', 'Date'],
          rows: [
            ['Delivery partner signed', 'Ops lead', 'Contract live', '20 Jan'],
            ['App shows Indore', 'Product lead', 'Released to 100%', '27 Jan'],
            ['First 50 orders', 'Growth lead', '50 paid orders', '10 Feb'],
            ['Overall launch', 'You', 'All three done', '10 Feb'],
          ],
        },
        takeaway:
          'Every row has exactly one name. When Ops slips, you escalate with options: “cut scope or add a contractor; I recommend cutting scope.”',
      },
      trap: 'Naming a team (“Ops”) or two people as owner. Shared ownership means nobody chases it.',
      fromSource: {
        quote:
          'The DRI has final decision-making power but should consult and collaborate with relevant stakeholders',
        source: {
          label: 'GitLab Handbook, Directly Responsible Individuals',
          url: 'https://handbook.gitlab.com/handbook/people-group/directly-responsible-individuals/',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'execution', i: 0 },
        { group: 'execution', i: 2 },
      ],
    },
    {
      id: 'funnel-math',
      short: 'Funnel maths',
      group: 'execution',
      name: 'Funnel maths: work backwards from the target',
      definition:
        'Funnel maths starts from the outcome you need and divides by each stage’s conversion rate to find how much you need at the top, then tracks the funnel to fix the narrowest stage first.',
      listensFor:
        'Conversion rates stated as assumptions (and checked against past data), a weekly target for the top of the funnel, and a named bottleneck.',
      example: {
        setup:
          'The hub question: hire five sales reps in 30 days. Assumed conversion at each stage.',
        code: {
          lang: 'text',
          text: '5 offers accepted\n÷ 33% final → offer = 15 finals\n÷ 30% screen → final = 50 screens\n÷ 25% apply → screen = 200 applicants\n\n200 in 4 weeks = 50 a week',
        },
        takeaway:
          'The plan is now a number you can track daily: 50 applicants a week. If screens convert worse than 30%, fix the job post before buying more ads.',
      },
      trap: 'Starting at the top (“post on three job boards”) with no target, so you cannot tell on day 10 whether you are on track.',
      askedIn: [{ group: 'execution', i: 3 }],
      chart: {
        kind: 'bars',
        label: 'Worked example · hiring 5 reps in 30 days',
        title: 'Five hires need about 200 applicants, or 50 a week',
        note: 'Assumed conversion: 25% applicant to screen, 30% screen to final, 33% final to accepted offer. Check against your own past hiring.',
        bars: [
          { label: 'Applicants', value: 200 },
          { label: 'Screens (25%)', value: 50 },
          { label: 'Final interviews (30%)', value: 15 },
          { label: 'Hires (33%)', value: 5, highlight: true },
        ],
        table: {
          head: ['Stage', 'People', 'Conversion from previous stage'],
          rows: [
            ['Applicants', 200, '—'],
            ['Screens', 50, '25%'],
            ['Final interviews', 15, '30%'],
            ['Hires', 5, '33%'],
          ],
        },
      },
    },

    /* ------------------------------ writing ------------------------------ */
    {
      id: 'answer-first',
      short: 'Answer first',
      group: 'writing',
      name: 'Answer first: the recommendation, then the reasons',
      definition:
        'Answer-first writing (the pyramid principle) puts the recommendation in the first line, then two or three reasons, then the evidence, so a busy founder can stop reading at any point and still know what you think.',
      listensFor:
        'Whether your first sentence is the answer, in a take-home deck, a case answer or an email.',
      example: {
        setup: 'Two openings for the competitive-analysis take-home reported on Glassdoor.',
        code: {
          lang: 'text',
          text: 'BEFORE\n"I looked at five competitors across\npricing, features and channels..."\n\nAFTER\n"Win small clinics on price and setup\nspeed: rivals charge 2x and take 3\nweeks. Three reasons follow."',
        },
        takeaway:
          'The second opening is the whole answer in two lines. The table of five competitors becomes the evidence, not the headline.',
      },
      trap: 'Walking through your process in order (“First I researched…”). The founder wants the “so what” before the how.',
      askedIn: [
        { group: 'cases', i: 2 },
        { group: 'fit', i: 0 },
        { group: 'fit', i: 2 },
      ],
    },
    {
      id: 'investor-update',
      short: 'Investor update',
      group: 'writing',
      name: 'The monthly investor update',
      definition:
        'An investor update is a short monthly email with the same structure every time: headline metrics against plan, asks for help near the top, then a brief recap of wins, misses and next month’s priorities.',
      listensFor:
        'A fixed structure, numbers from one source of truth reconciled with finance, bad months reported plainly, and specific asks.',
      example: {
        setup: 'A skeleton you could describe in the interview (fictional numbers).',
        code: {
          lang: 'text',
          text: 'Subject: Acme · Nov update\n\nMetrics vs plan\n  MRR ₹12.4L (plan ₹13L), +6% MoM\n  Net burn ₹16L · runway 18 months\nAsks\n  Intros to 2 hospital chains\nWins / misses / next month\n  3 lines each',
        },
        takeaway:
          'Metrics and asks sit at the top, where investors read. The recap is last and short.',
      },
      trap: 'Changing the metrics or their definitions from month to month, which makes a bad month look like a good one and costs trust.',
      fromSource: {
        quote:
          'There seems to be a correlation between quality and frequency of updates and the goodness of the company and founders.',
        source: {
          label: 'Aaron Harris (YC partner), quoted by Visible.vc',
          url: 'https://visible.vc/blog/tips-from-yc-using-asks-metrics-and-a-recap-to-power-your-investor-updates/',
        },
        opened: OPENED,
      },
      askedIn: [
        { group: 'execution', i: 1 },
        { group: 'behavioural', i: 3 },
      ],
    },
    {
      id: 'star-numbers',
      short: 'STAR with numbers',
      group: 'writing',
      name: 'STAR stories with a before-and-after number',
      definition:
        'A STAR story gives the situation and task in one line each, spends most of the time on what you did, and ends with a result you can measure, ideally a before-and-after number.',
      listensFor:
        'Agency (you started it), “I” not “we”, and a number at the end. Founders hire people who start things without being asked.',
      example: {
        setup: 'The hub’s “process you built from scratch” answer, as STAR.',
        result: {
          caption: 'One story, four parts',
          head: ['Part', 'What you say'],
          rows: [
            ['Situation', 'Refunds took 4 days and lived in WhatsApp'],
            ['Task', 'No one owned refunds; I offered to'],
            ['Action', 'Form, tracker, approval rule by amount'],
            ['Result', '4 days → 1 day in a month'],
          ],
        },
        takeaway:
          'Prepare six stories like this (initiative, disagreement, failure, ambiguity, process, confidential work) and reuse them across questions.',
      },
      trap: 'A long situation and a vague result (“it went well”). Half your time should be the action; the result needs a number.',
      askedIn: [
        { group: 'behavioural', i: 0 },
        { group: 'behavioural', i: 1 },
        { group: 'behavioural', i: 2 },
        { group: 'behavioural', i: 4 },
        { group: 'execution', i: 2 },
        { group: 'fit', i: 3 },
      ],
      learn: [{ label: 'STAR method builder', href: '/star-method' }],
    },
  ],
  quiz: [
    {
      q: 'CAC is ₹800, the average order is ₹600 and the contribution margin is 40%. On which order does a customer first pay back their CAC?',
      options: ['The 2nd order', 'The 3rd order', 'The 4th order', 'The 1st order'],
      answer: 2,
      why: 'Each order contributes ₹240 (40% of ₹600). After 3 orders the total is ₹720, still below ₹800; after 4 it is ₹960.',
      concept: 'unit-economics',
    },
    {
      q: 'A customer pays ₹10,000 a month at a 75% gross margin. CAC is ₹60,000. What is the CAC payback?',
      options: ['6 months', '8 months', '12 months', '4.2 months'],
      answer: 1,
      why: 'Gross profit is ₹7,500 a month, and ₹60,000 ÷ ₹7,500 = 8. Using revenue (₹10,000) gives 6 months, which is too optimistic.',
      concept: 'cac-payback',
    },
    {
      q: 'Cash ₹3 crore, revenue ₹20 lakh a month, expenses ₹45 lakh a month. What is the runway with revenue flat?',
      options: ['About 6.7 months', '12 months', '15 months', '18.75 months'],
      answer: 1,
      why: 'Net burn is ₹45L − ₹20L = ₹25L, and ₹300L ÷ ₹25L = 12 months. 6.7 months divides by gross burn, which ignores revenue.',
      concept: 'burn-runway',
    },
    {
      q: 'Start-of-month MRR from existing customers is ₹10 lakh. ₹70,000 is lost to cancellations and downgrades and ₹1.2 lakh is upsold. What is net revenue retention?',
      options: ['93%', '100%', '105%', '112%'],
      answer: 2,
      why: '(10 − 0.7 + 1.2) ÷ 10 = 105%. 93% is gross revenue retention, which leaves out the upsell.',
      concept: 'mrr-churn',
    },
    {
      q: 'Retention fell from 40% to 34%. Which first step do interviewers want to hear?',
      options: [
        'Ship a re-engagement campaign',
        'Check tracking and definitions, then split by segment',
        'Survey churned users',
        'Compare with a competitor’s retention',
      ],
      answer: 1,
      why: 'Validate the data first, then segment. In the worked example the drop was a new paid channel, not the product.',
      concept: 'metric-drop',
    },
    {
      q: 'A metric goes from 40% to 34%. Which description is correct?',
      options: [
        'A 6% drop',
        'A 6-point drop, or 15% of the old value',
        'A 15-point drop',
        'A 34% drop',
      ],
      answer: 1,
      why: '40 − 34 = 6 percentage points. 6 ÷ 40 = 15% relative. Say which one you mean.',
      concept: 'metric-drop',
    },
    {
      q: 'In a cohort table, how do you spot that newer users behave worse?',
      options: [
        'Read across the newest row',
        'Read down a column, such as Month 1, across cohorts',
        'Look at the blended retention number',
        'Compare Month 0 values',
      ],
      answer: 1,
      why: 'Down a column compares users at the same age who joined at different times. Month 0 is always 100%.',
      concept: 'cohorts',
    },
    {
      q: 'Project X: reach 6,000, impact 1, confidence 50%, effort 1 person-month. What is its RICE score?',
      options: ['3,000', '6,000', '1,500', '12,000'],
      answer: 0,
      why: '6,000 × 1 × 0.5 ÷ 1 = 3,000.',
      concept: 'prioritisation',
    },
    {
      q: 'Your OKRs average 0.65 at the end of the quarter. What does Google’s guide say about that?',
      options: [
        'The team failed',
        'It is in the 0.6–0.7 sweet spot',
        'The goals were too easy',
        'OKRs should be pass or fail',
      ],
      answer: 1,
      why: 'Google re:Work: the expectation is an average of 0.6 to 0.7 across all OKRs. Scoring 1.0 every time suggests goals that do not stretch.',
      concept: 'okrs',
    },
    {
      q: 'You need 5 hires. Finals convert to offers at 33%, screens to finals at 30%, applicants to screens at 25%. Roughly how many applicants?',
      options: ['50', '100', '200', '500'],
      answer: 2,
      why: '5 ÷ 0.33 ≈ 15 finals; 15 ÷ 0.30 = 50 screens; 50 ÷ 0.25 = 200 applicants.',
      concept: 'funnel-math',
    },
    {
      q: 'Which opening for a take-home is answer-first?',
      options: [
        '“I analysed five competitors across six dimensions.”',
        '“This deck has three sections.”',
        '“Win small clinics on price and setup speed; here is why.”',
        '“Thank you for the opportunity.”',
      ],
      answer: 2,
      why: 'The recommendation comes first; the analysis becomes the evidence that follows.',
      concept: 'answer-first',
    },
    {
      q: 'Which is a key result rather than a task?',
      options: [
        'Launch the new onboarding flow',
        'Hold weekly onboarding reviews',
        'Cut onboarding time from 14 days to 3',
        'Hire an onboarding manager',
      ],
      answer: 2,
      why: 'A key result is a measurable outcome. The other three are tasks that may or may not move it.',
      concept: 'okrs',
    },
  ],
  faqs: [
    {
      q: "What concepts should I know for a Founder's Office interview?",
      a: "Seventeen cover most of the questions on our Founder's Office page: unit economics, CAC payback and LTV:CAC, burn and runway, MRR and churn; issue trees, guesstimates, market sizing, metric drops and cohorts; RICE prioritisation, pilots with a decision rule, OKRs, owners (DRIs) and funnel maths; and answer-first writing, investor updates and STAR stories with numbers.",
    },
    {
      q: "Do Founder's Office interviews have finance questions?",
      a: 'Yes, but at startup level, not banking level. Expect contribution margin, CAC payback, burn and runway, and MRR. A live interview usually stops at these; a take-home assignment may ask for a simple one in Excel or Google Sheets.',
    },
    {
      q: "How is a Founder's Office case different from a consulting case?",
      a: 'It is about this company, this quarter. Interviewers expect a recommendation you could execute next week, such as a two-city pilot with a decision rule, rather than a market-wide framework. Structure still matters: goal first, clean branches, numbers, then the call.',
    },
    {
      q: 'What is a good LTV to CAC ratio?',
      a: 'a16z says investors often use 3x LTV:CAC as a rough benchmark for consumer companies, and notes there are several ways to calculate LTV:CAC. CAC payback in months is easier to check: Bessemer targets under 12 months for SMB software, 18 for mid-market and 24 for enterprise.',
    },
    {
      q: 'How do I calculate runway?',
      a: 'Runway in months = cash in the bank ÷ net burn, where net burn = monthly expenses − monthly revenue. ₹3 crore cash with ₹45 lakh expenses and ₹20 lakh revenue gives ₹25 lakh net burn and 12 months of runway.',
    },
    {
      q: 'Do I need to know RICE or OKRs by name?',
      a: 'Knowing the names helps, but the interviewer is checking the idea: one goal, a score for impact against effort, a clear cut line, and the projects you will not do. Use the names only if you can explain the scoring.',
    },
  ],
  nextLinks: [
    {
      href: '/founders-office#questions',
      label: "25 Founder's Office interview questions with model answers",
    },
    {
      href: '/founders-office/interview-tips',
      label: "Founder's Office interview rounds, round by round",
    },
    { href: '/free-mock-interview', label: 'Practise out loud in a free AI mock interview' },
  ],
}

export default foundersOfficeConcepts
