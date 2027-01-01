import type { RoleKits } from './types'

// Keywords taken from the job posts in keywordSources (opened Nov 6, 2026).
// Facts about the role (rounds, metrics, example bullets) match data/roleHubs/product-manager.ts.
// Sample people, companies and numbers are fictional and labelled as samples on the page.

export const PRODUCT_MANAGER_KITS: RoleKits = {
  resume: {
    metaTitle: 'Product Manager Resume (CV): How to Write Each Line',
    metaDescription:
      'How to write a product manager resume line by line: which metric fits which product, 12 bullets to fill in, 3 rewrites and words from real PM job posts.',
    h1: 'Product manager resume (CV): how to write each line',
    updated: '2027-01-01',
    directAnswer:
      'Write a PM resume as a short list of product decisions. For each one, say who had the problem, what you shipped or stopped, and what the metric was before and after. Someone who owned checkout leads with completed orders; someone who owned an admin console leads with how many paying accounts switched it on. One page is enough.',
    recruiterLens: [
      'The surface you owned, in plain words: “checkout on Android”, “seller onboarding”, “the reporting API”. “Various features” tells a hiring PM nothing.',
      'A decision with a cost: a feature you killed, a launch you delayed, a request from sales you turned down, and what happened next.',
      'Where the evidence came from. User calls, a funnel query, support tickets and an A/B test each say something different about how you work.',
      'Who built it with you. Engineers, a designer, an analyst: give the count, because it shows the size of the bet you were trusted with.',
    ],
    format: {
      length:
        'One page up to about 8 years in product. A second page is for senior PMs whose older launches still earn their space.',
      sections: [
        'Name, city, email, LinkedIn and one link a PM would click: a teardown, a spec or a prototype',
        'Two lines: the product area you own and the launch you would talk about for 20 minutes',
        'Experience, newest first. Open each job with one line on the product and its users, then 3 or 4 decisions',
        'Product projects, if you have not held a PM title: a teardown tested with real users counts',
        'Skills in one line each: research, data, prototyping, technical',
        'Education; campus APM applicants in India move this to the top with marks',
      ],
      indiaNote:
        'Campus APM hiring runs through placement cells, and Flipkart’s programme often shortlists on a take-home deck, so give the deck or teardown link a place near your name. Use the cell’s one-page table with marks if it sets one. For startup PM posts, a plain layout is fine. Salary and notice period go in the form, not on the page.',
      usNote:
        'Name the metric the way US teams do: activation, retention, ARR, net revenue. If your results come from India, give percentages or user counts instead of rupee amounts, and add one clause on what the product is, since the brand may be unknown there.',
    },
    summaries: [
      {
        level: 'Engineer, analyst or support lead moving to PM',
        text: 'Backend engineer who has been writing the specs for a partner API for the last year. Called 9 partners, found that error messages caused most failed integrations, and shipped clearer ones; support threads per integration fell from 7 to 3. Applying for a first PM title.',
      },
      {
        level: 'PM with one product area (3 to 6 years)',
        text: 'PM for the subscription and billing area of a learning app. Moved cancellation into the app, added a pause option, and saw 1 in 5 people who opened the cancel screen choose pause. Works from support tickets, SQL and weekly user calls.',
      },
      {
        level: 'Senior or group PM',
        text: 'Group PM for [product area] with [N] PMs. Closed [product or market] after [evidence], moved the team to [new bet], and grew [metric] from [X] to [Y] in [N] quarters. Runs the monthly review where experiments are stopped as well as shipped.',
      },
    ],
    bulletBank: [
      {
        area: 'Launches and rollouts',
        bullets: [
          'Shipped [feature] to [X]% of users first, held it for [N] days because [guardrail] slipped, fixed [cause], then released to everyone; [metric] went from [X] to [Y].',
          'Took [product] from a paper prototype to [N] paying customers in [N] months with [N] engineers and [N] designer.',
          'Retired [old feature] used by [X]% of accounts: moved [N] customers to [replacement] and freed [N] engineering days a month.',
        ],
      },
      {
        area: 'Finding the problem',
        bullets: [
          'Sat in on [N] support calls about [flow]; rewrote the problem from [first guess] to [real cause] before any design work began.',
          'Watched [N] people try [task] on their own phones; [N] got stuck at [step], which became the next release.',
          'Read [N] churn replies, grouped them into [N] reasons and took the top one to the roadmap review with its revenue at risk.',
        ],
      },
      {
        area: 'Funnels and tests',
        bullets: [
          'Split the [signup or checkout] funnel by device and city, found that [segment] lost [X] points at [step], and closed [Y] of them with [change].',
          'Wrote the hypothesis, sample size and stop rule for a [N]-week test of [change]; it lost, and the write-up saved a second team from repeating it.',
          'Replaced [vanity metric] with [behaviour metric] as the team’s goal; two planned features were dropped because they did not move it.',
        ],
      },
      {
        area: 'Saying no and getting agreement',
        bullets: [
          'Turned down a [₹/$ amount] custom request from sales, showed the [N] accounts who needed [alternative], and shipped that in [N] weeks.',
          'Wrote a one-page spec that legal, risk and engineering signed in one meeting; the previous version had gone through [N] rounds.',
          'Moved the launch of [product] by [N] weeks after a [security or quality] review, and told [leader] before the date slipped.',
        ],
      },
    ],
    guide: {
      toc: 'Pick your metric',
      title: 'Which number belongs on your PM resume',
      sub: 'The right metric depends on what you managed. Find your product type, then copy the shape of the line.',
      columns: ['Product you managed', 'Lead with', 'Pair it with', 'How the line reads'],
      rows: [
        [
          'Consumer app',
          'Share of new users who reach the first useful action, or who come back the next week',
          'Uninstalls, complaints or notification opt-outs',
          'New listeners who saved a show in their first session went from 24% to 31%; notification opt-outs did not move.',
        ],
        [
          'Marketplace or commerce',
          'Orders completed, search that ends in a purchase, seller listings that go live',
          'Refunds, cancellations or late deliveries',
          'Sellers with a live listing within 2 days of signup went from 46% to 64%; rejected listings stayed at 5%.',
        ],
        [
          'B2B SaaS',
          'Accounts that switched the feature on and still use it a month later',
          'Support tickets per account',
          '58 of 210 accounts turned on approval rules in the first quarter and 49 were still using them 30 days later.',
        ],
        [
          'Payments or lending',
          'Success rate of the payment, KYC or application step',
          'Fraud, chargebacks or wrong approvals',
          'Video KYC completion rose from 61% to 72% after we moved the PAN step earlier; manual review volume stayed flat.',
        ],
        [
          'Platform, API or internal tool',
          'Time for another team to get something live, or manual steps removed',
          'Incidents or rollbacks',
          'Time for a partner team to send its first event fell from 6 days to 1, with no extra production incidents.',
        ],
      ],
      note: 'No access to the number any more? Say what you can defend, such as the size of the test or the share of accounts, and leave the rest out.',
    },
    beforeAfter: [
      {
        weak: 'Owned the onboarding experience for the mobile app.',
        strong:
          'Cut onboarding from 9 screens to 4 after watching 11 first-time users; the share who finished it rose from 52% to 67%, and 7-day return stayed level, so we kept the shorter flow.',
        why: 'The reader learns what changed, what prompted it and that you checked the shorter flow did no harm.',
      },
      {
        weak: 'Managed stakeholder expectations across sales and engineering.',
        strong:
          'Said no to a custom export for one large prospect, showed sales that 31 existing accounts were asking for scheduled reports, and shipped those in 5 weeks; the prospect signed anyway.',
        why: 'A real disagreement, the evidence used and how it ended say more than the word “stakeholder”.',
      },
      {
        weak: 'Launched an AI assistant in the product.',
        strong:
          'Released an AI reply draft to 40 support agents, scored 300 drafts by hand before widening access, and held the release until wrong answers fell from 14% to 4%.',
        why: 'For an AI feature, how you judged quality is the product work. The launch itself is the easy part to claim.',
      },
    ],
    keywords: [
      {
        group: 'Product craft',
        terms: [
          'strong product sense and customer empathy',
          'customer-obsessed',
          'building 0-to-1 products',
          'validating new ideas in ambiguous environments',
          'navigate through ambiguity',
        ],
      },
      {
        group: 'Data and experiments',
        terms: [
          'data-driven',
          'product metrics and user behavior analysis',
          'strong analytical skills',
          'A/B testing and funnel optimization',
          'experimentation mindset',
        ],
      },
      {
        group: 'Leadership and communication',
        terms: [
          'cross-functional collaboration',
          'excellent written and verbal communication',
          'stakeholder management',
          'inspiring and mobilizing teams',
          'bias for action',
        ],
      },
      {
        group: 'Domain and technical',
        terms: [
          'consumer tech or fintech products',
          'B2B SaaS',
          'product-led growth',
          'technical background or ability to work effectively with engineering teams',
          'explore what’s possible with AI',
        ],
      },
    ],
    keywordSources: [
      {
        label: 'Razorpay, Senior Product Manager, Bangalore (Greenhouse)',
        url: 'https://job-boards.greenhouse.io/razorpaysoftwareprivatelimited/jobs/4638854005',
      },
      {
        label: 'Atlassian, Senior Product Manager, Bengaluru (careers site)',
        url: 'https://careers-apac-atlassian.icims.com/jobs/19197/senior-product-manager/job',
      },
      {
        label:
          'Anthropic, Product Manager, Growth, San Francisco / New York / Seattle (Greenhouse)',
        url: 'https://job-boards.greenhouse.io/anthropic/jobs/5406106008',
      },
      {
        label: 'Calendly, Staff Product Manager, New Products, San Francisco (Greenhouse)',
        url: 'https://job-boards.greenhouse.io/calendly/jobs/8450989002',
      },
    ],
    projects: [
      {
        title: 'A one-page product teardown',
        what: 'Use a product you want to work on for a week. Pick one user segment, rank its pains, propose the first thing you would build, and define the success metric and a guardrail.',
        proves:
          'The core PM loop: user, problem, solution, metric. Attach it to your application or link it from your CV.',
      },
      {
        title: 'A clickable prototype built with AI',
        what: 'Turn your teardown’s top idea into a working prototype with Claude, Lovable or v0. Test it with 5 people and write down what changed.',
        proves:
          'You can go from idea to something users can touch, which some loops now test directly.',
      },
      {
        title: 'A metrics deep-dive on public data',
        what: 'Take a public dataset (app reviews, a Kaggle e-commerce dataset), write SQL or a spreadsheet analysis, and write three findings with one product recommendation each.',
        proves: 'You can answer your own questions with data before asking an analyst.',
      },
    ],
    mistakes: [
      {
        mistake: 'A list of PRDs, roadmaps and stand-ups',
        fix: 'Those are how you work, not what you achieved. Keep the document only if it changed a decision, and say which one.',
      },
      {
        mistake: 'Quoting the company’s growth as yours',
        fix: 'Shrink the claim to your surface: “seller onboarding”, “refund flow”. A smaller number you can explain beats a large one you cannot.',
      },
      {
        mistake: 'Only wins',
        fix: 'Include one test that failed or one feature you removed. PM interviews ask about both, and the line sets up the story.',
      },
      {
        mistake: 'No product context',
        fix: 'Add six words on what the product is and who uses it. An interviewer cannot judge a 3-point lift without knowing the funnel.',
      },
      {
        mistake: 'The same page for a growth role and a platform role',
        fix: 'Reorder the bullets. Growth posts want funnels and tests first; platform posts want adoption by other teams and reliability.',
      },
    ],
    sample: {
      name: 'Ishaan Rao (sample)',
      headline: 'Product Manager, search and discovery',
      contact: 'Bengaluru · ishaan@example.com · linkedin.com/in/example',
      summary:
        'Product manager with 4 years in consumer commerce and fintech. Owns search and discovery for 2 million monthly shoppers: search-to-cart conversion up 2.3 points and first-order conversion up from 3.1% to 3.8%. Decides with user interviews, SQL and A/B tests; prototypes with AI tools.',
      experience: [
        {
          role: 'Product Manager',
          org: 'Bazaarly (fictional)',
          dates: '2023 – present',
          bullets: [
            'Led a 6-person squad to rebuild search filters; filter use rose from 11% to 19% of sessions and search-to-cart conversion rose 2.3 points in an A/B test.',
            'Ran 18 interviews with tier-2 shoppers; a pay-on-delivery badge raised first-order conversion from 3.1% to 3.8%.',
            'Root-caused an 8% drop in orders to a broken Android deep link within 2 days using SQL; added a daily alert.',
            'Cut a 40-item backlog to 6 quarterly bets with impact and effort scores; 5 shipped on time.',
          ],
        },
        {
          role: 'Associate Product Manager',
          org: 'LedgerLoop (fictional)',
          dates: '2021 – 2023',
          bullets: [
            'Owned the payments SDK: wrote specs for 3 releases and cut merchant integration time from 5 days to 2.',
            'Defined activation for new merchants and built the weekly cohort dashboard used by product and sales.',
          ],
        },
      ],
      projects: [
        {
          name: 'Teardown and AI prototype of a grocery app’s reorder flow',
          line: 'Ranked 5 pains, built a clickable prototype with an AI tool and tested it with 6 users.',
        },
      ],
      skills: [
        'Product discovery and user interviews',
        'PRDs and launch plans',
        'SQL, Mixpanel and Amplitude',
        'A/B test design and readouts',
        'Prototyping with Claude, Lovable and Figma',
        'Basic APIs and system design',
      ],
      education: 'B.Tech, Computer Science, 2021',
    },
    coverLetter: {
      subject: 'Product Manager application: [Your name]',
      body: 'Hi [Hiring manager name],\n\nI am applying for the Product Manager role on [team]. At Bazaarly I own search and discovery. Rebuilding our filters with a 6-person squad lifted search-to-cart conversion by 2.3 points in an A/B test, and 18 interviews with tier-2 shoppers led to a pay-on-delivery badge that raised first-order conversion from 3.1% to 3.8%.\n\nI used [Company] for two weeks. The biggest friction I found is [step] for [user segment]. I wrote a one-page teardown and built a clickable prototype of the first fix (link attached).\n\nCould we find 20 minutes this week to go through it?\n\n[Your name]',
    },
    linkedin: {
      headline:
        'Product Manager | Search, discovery and conversion | User research, SQL, A/B tests | Consumer commerce',
      about:
        'I decide what to build and prove it worked. At a commerce app I rebuilt search filters with a 6-person squad and lifted search-to-cart conversion by 2.3 points; interviews with tier-2 shoppers led to a pay-on-delivery badge that raised first-order conversion from 3.1% to 3.8%. I write my own SQL, prototype with AI tools, and log the experiments that fail as carefully as the ones that win.',
    },
    faqs: [
      {
        q: 'Should my PM resume lean towards consumer or B2B?',
        a: 'Follow the post. Razorpay’s Senior PM post asks for “consumer tech or fintech products” and “product metrics and user behavior analysis”, so funnel lines go first. Atlassian’s asks for “B2B SaaS” and “inspiring and mobilizing teams”, so put customer accounts and the teams you led at the top.',
      },
      {
        q: 'How do I write a PM resume without the PM title?',
        a: 'Look for work where you chose what to build: a spec you wrote, a feature you argued against, users you spoke to. Write those as decisions and leave your official title as it was. Then add one product project that strangers have used or tested.',
      },
      {
        q: 'What if I cannot share my metrics?',
        a: 'Give the change instead of the level (“up by a fifth”), the size of the test, or the number of accounts. Do not publish revenue or user totals that your employer has kept private; a hiring PM will notice.',
      },
      {
        q: 'Where do AI tools go on a product manager resume?',
        a: 'Inside a line of work. Calendly’s Staff PM post says that wanting to “explore what’s possible with AI is a must”. “Built a clickable version of the reorder flow in Lovable and tested it with 6 people” answers that; a list of tool names does not.',
      },
    ],
  },

  lor: {
    metaTitle: 'Letter of Recommendation for a Product Manager (Sample)',
    metaDescription:
      'How to get a letter of recommendation for a Product Manager: who should write it, what to highlight, a sample letter, the email to ask and the brief to send.',
    h1: 'Letter of recommendation for a Product Manager',
    directAnswer:
      'The best PM recommendation comes from someone who watched you decide and ship: your product lead, or an engineering or design lead from your squad. It should prove three things with specific stories: you found the right problem, you shipped something that moved a metric, and engineers and designers wanted to work with you.',
    whoShouldWrite: [
      {
        who: 'Your product lead or head of product',
        why: 'They set your goals and can confirm what you shipped and the metric it moved.',
      },
      {
        who: 'An engineering or design lead from your squad',
        why: 'PMs lead without authority, so a peer who chose to follow you is strong evidence.',
      },
      {
        who: 'A sales, support or business partner',
        why: 'Shows you listened to customers and balanced their asks against the roadmap.',
      },
    ],
    whatToHighlight: [
      {
        quality: 'Finds the right problem',
        evidence:
          '“Ishaan’s interviews showed us that cash-on-delivery anxiety, not price, was blocking first orders.”',
      },
      {
        quality: 'Ships and measures',
        evidence:
          '“His filter rebuild lifted search-to-cart conversion by 2.3 points in a clean A/B test.”',
      },
      {
        quality: 'Makes hard trade-offs',
        evidence:
          '“He cut a 40-item backlog to 6 bets and explained every cut to sales without losing their trust.”',
      },
      {
        quality: 'Engineers and designers want to work with him',
        evidence:
          '“He brings the problem and the data, not a finished design, and agrees what done means before we build.”',
      },
    ],
    structure: [
      {
        part: 'Opening',
        what: 'Who you are, your role, how long you worked with the candidate and how, and the role they are applying for.',
      },
      {
        part: 'Headline claim',
        what: 'One sentence that sums up the candidate, e.g. “the PM engineers ask to work with”. Only if true.',
      },
      {
        part: 'Two specific stories',
        what: 'Each story: the problem, how they decided, what shipped and the measured result.',
      },
      {
        part: 'How they lead without authority',
        what: 'One short paragraph on trade-offs, communication and how they handled a disagreement or a failed launch.',
      },
      {
        part: 'Close',
        what: 'A clear recommendation and an offer to talk, with your contact details.',
      },
    ],
    sampleLetter: {
      context: 'From a head of product, for a job application (fictional people and company)',
      paragraphs: [
        'I am Meera Iyer, Head of Product at Bazaarly (fictional), an online marketplace. Ishaan Rao has been a product manager on my team for two years, owning search and discovery. I am glad to recommend him for a Product Manager role.',
        'Ishaan is the PM our engineers ask to work with. When first orders from smaller cities stalled, the team assumed price was the problem. Ishaan ran eighteen interviews with shoppers in tier-2 cities and found the real blocker was fear of paying before delivery. A simple pay-on-delivery badge, tested against the old page, raised first-order conversion from 3.1% to 3.8%.',
        'He is just as rigorous when he builds. He led a six-person squad to rebuild our search filters, agreed the success metric with design before any work began, and ran a clean A/B test: search-to-cart conversion rose by 2.3 points.',
        'He also makes hard calls well. Last year he cut a forty-item backlog to six bets and walked our sales team through every item he dropped. They did not get everything they asked for, but they trusted the plan.',
        'I recommend Ishaan without reservation and would be happy to speak with you about his work.',
      ],
      signoff: 'Meera Iyer, Head of Product, Bazaarly (fictional) · meera@example.com',
    },
    askEmail: {
      subject: 'Would you be a reference for a PM role?',
      body: 'Hi [Name],\n\nI am applying for Product Manager roles, starting with [Company]. You saw my work on [launch or project] more closely than anyone, so I would be grateful if you could write a short recommendation or take a reference call.\n\nTo make it easy, I have attached a one-page brief: the role, two launches you might mention, and the before-and-after numbers. Please change anything that does not match your memory, and tell me if any number should stay private.\n\nThe deadline is [date]. If now is a bad time, no problem at all.\n\nThank you,\n[Your name]',
    },
    brief: [
      'The job description and why you want the role (two lines).',
      'Two launches they saw, each with the problem, how you decided, what shipped and the result.',
      'One trade-off or disagreement you handled, so they can speak to how you lead without authority.',
      'Which numbers are safe to share outside the company, and which to give as percentages only.',
      'The deadline, the format (letter, form or call) and where to send it.',
    ],
    variants: [
      {
        context: 'Job application or reference call',
        tweak:
          'Keep it to one page and lead with a launch and its metric. Many companies prefer a 15-minute call, so ask which they want.',
      },
      {
        context: 'MBA or master’s application',
        tweak:
          'Add growth and potential: how the candidate’s scope grew, a failure they learned from, and how they led people. Follow the school’s questions exactly.',
      },
      {
        context: 'Internal move (engineer or analyst to PM, APM to PM)',
        tweak:
          'Focus on PM work already done: specs written, users interviewed, a decision they drove, and how the squad responded.',
      },
      {
        context: 'Referral note to a recruiter',
        tweak:
          'Three sentences: how you know them, the best thing they shipped and its metric, and why they fit this product.',
      },
    ],
    mistakes: [
      'Generic praise (“strategic, customer-focused, a great communicator”) with no story behind it.',
      'Listing features shipped with no metric or user outcome.',
      'Crediting the PM with the engineers’ work. Describe what the PM decided and enabled.',
      'A senior recommender who barely saw the work. A specific letter from an engineering lead beats a vague one from a VP.',
      'Writing the letter yourself and asking them to sign it. Send a brief and let them use their own words.',
    ],
    faqs: [
      {
        q: 'Do PM roles ask for letters of recommendation?',
        a: 'Most companies use reference calls, often with your last manager and a peer. Letters matter more for MBA and master’s applications, internal moves and some Indian employers. The same brief works for both.',
      },
      {
        q: 'Who is the best person to recommend a Product Manager?',
        a: 'Your product lead first, then an engineering or design lead from your squad. A peer who chose to follow your lead shows the skill PMs are hired for.',
      },
      {
        q: 'How long should the letter be?',
        a: 'One page, four to five short paragraphs: introduction, two specific stories with numbers, how you lead without authority, and a clear close.',
      },
      {
        q: 'Can I write my own letter of recommendation?',
        a: 'Avoid it. Send your recommender a one-page brief with your launches and numbers, and let them write in their own voice.',
      },
    ],
  },
}
