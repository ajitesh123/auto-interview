import type { RoleInterviewTips, Src } from './types'

// Sales interview tips (SDR, BDR, business development, account executive), round by round.
// Every page below was opened on 2026-12-19. Glassdoor serves some pages as stored copies
// (Oracle: 9 Oct 2026; Salesforce Account Executive: 25 Oct 2026; Salesforce Trailhead: 18 Dec 2026).
// Official: Salesforce Trailhead, "Ace Your Sales Interview" (four milestones; the presentation is
// for account executives, and the page says BDR loops are "often streamlined to a single interview").
// Reported: Glassdoor role pages (Salesforce SDR x2 pages, Salesforce Account Executive, Salesforce
// Enterprise Account Executive, HubSpot BDR x2 pages, Gong Account Executive, Oracle Account
// Executive, Freshworks SDR, LeadSquared SDR, BYJU'S Business Development Associate, Gartner
// Account Executive) and two single Glassdoor reviews (Gong SDR Singapore, HubSpot SDR Toronto).
// Glassdoor role pages show a few reviews without a login (3 on most, 10 on one); we map those. Quotes are verbatim, typos included.
// `date` is the interview month when the review states it, otherwise the month it was posted.

const GD = 'https://www.glassdoor.'

const S = {
  sfOfficial: {
    label: 'Salesforce Trailhead, Ace Your Sales Interview (official)',
    url: 'https://trailhead.salesforce.com/content/learn/modules/strategies-for-a-successful-sales-team-interview/ace-your-sales-interview',
  },
  gdSfSdr: {
    label: 'Glassdoor, Salesforce Sales Development Representative (SDR) interviews',
    url: `${GD}com/Interview/Salesforce-Sales-Development-Representative-SDR-Interview-Questions-EI_IE11159.0,10_KO11,47.htm`,
  },
  gdSfSdrUk: {
    label: 'Glassdoor UK, Salesforce Sales Development Representative interviews',
    url: `${GD}co.uk/Interview/Salesforce-Sales-Development-Representative-Interview-Questions-EI_IE11159.0,10_KO11,43.htm`,
  },
  gdSfAe: {
    label: 'Glassdoor UK, Salesforce Account Executive interviews',
    url: `${GD}co.uk/Interview/Salesforce-Account-Executive-Interview-Questions-EI_IE11159.0,10_KO11,28.htm`,
  },
  gdSfEntAe: {
    label: 'Glassdoor, Salesforce Enterprise Account Executive interviews',
    url: `${GD}com/Interview/Salesforce-Enterprise-Account-Executive-Interview-Questions-EI_IE11159.0,10_KO11,39.htm`,
  },
  gdHubspotIe: {
    label: 'Glassdoor Ireland, HubSpot Business Development Representative interviews',
    url: `${GD}ie/Interview/HubSpot-Business-Development-Representative-Interview-Questions-EI_IE227605.0,7_KO8,43.htm`,
  },
  gdHubspotIn: {
    label: 'Glassdoor India, HubSpot BDR interviews',
    url: `${GD}co.in/Interview/HubSpot-BDR-Interview-Questions-EI_IE227605.0,7_KO8,11.htm`,
  },
  gdHubspotToronto: {
    label: 'Glassdoor, HubSpot SDR interview, Toronto',
    url: `${GD}co.uk/Interview/HubSpot-Interview-E227605-RVW102378239.htm`,
  },
  gdGongAe: {
    label: 'Glassdoor, Gong Account Executive interviews',
    url: `${GD}com/Interview/Gong-Account-Executive-Interview-Questions-EI_IE1722176.0,4_KO5,22.htm`,
  },
  gdGongSdr: {
    label: 'Glassdoor, Gong SDR interview, Singapore',
    url: `${GD}co.in/Interview/Gong-Interview-E1722176-RVW98910799.htm`,
  },
  gdOracleAe: {
    label: 'Glassdoor, Oracle Account Executive interviews',
    url: `${GD}com/Interview/Oracle-Account-Executive-Interview-Questions-EI_IE1737.0,6_KO7,24.htm`,
  },
  gdFreshworks: {
    label: 'Glassdoor, Freshworks Sales Development Representative interviews',
    url: `${GD}com/Interview/Freshworks-Sales-Development-Representative-Interview-Questions-EI_IE1680273.0,10_KO11,43.htm`,
  },
  gdLeadsquared: {
    label: 'Glassdoor India, LeadSquared Sales Development Representative interviews',
    url: `${GD}co.in/Interview/LeadSquared-Sales-Development-Representative-Interview-Questions-EI_IE1014551.0,11_KO12,44.htm`,
  },
  gdByjus: {
    label: 'Glassdoor, BYJU’S Business Development Associate interviews',
    url: `${GD}com/Interview/BYJU-S-Business-Development-Associate-Interview-Questions-EI_IE690021.0,6_KO7,37.htm`,
  },
  gdGartner: {
    label: 'Glassdoor India, Gartner Account Executive interviews',
    url: `${GD}co.in/Interview/Gartner-Account-Executive-Interview-Questions-EI_IE2465.0,7_KO8,25.htm`,
  },
} satisfies Record<string, Src>

const SALES_TIPS: RoleInterviewTips = {
  slug: 'sales',
  copy: {
    roundLabels: {
      recruiter: 'Recruiter, HR or phone screen',
      screen: 'Hiring manager interview',
      written: 'Email or video task',
      'product-sense': 'Role play or mock call',
      analytics: 'Presentation or account plan',
      strategy: 'Group discussion or aptitude test',
      technical: 'Sales skills interview',
      behavioural: 'Behavioural or panel (STAR)',
      final: 'Senior leader or final round',
    },
    roundsIncl: 'incl. recruiter and HR rounds',
    flow: {
      title:
        'A common order: a recruiter screen, the hiring manager, a live selling exercise, a leader',
      sub: 'Salesforce’s own page lists four milestones for account executives and says the third step is often a single interview for BDR roles. In the loops we mapped, the selling exercise was a mock cold call, a mock discovery call, an email or video task, or a presentation. Ask your recruiter which one you will get.',
      steps: [
        { title: 'Recruiter or HR screen', body: 'Why sales, why us, your numbers' },
        { title: 'Hiring manager', body: 'Your process, coachability, CRM' },
        { title: 'Selling exercise', body: 'Mock call, email task or role play' },
        { title: 'Presentation (AE)', body: 'Account plan to a panel of leaders' },
        { title: 'Senior leader or HR', body: 'Fit, targets, offer' },
      ],
      source: [
        { label: 'Salesforce Trailhead', url: S.sfOfficial.url },
        { label: 'Reported loops on this page', url: '#loops' },
      ],
    },
    chartSourceLabel: 'Salesforce’s own page and Glassdoor reports in the loops table',
    chartNote:
      'A round counts for two types when the source says it covered both (HubSpot’s manager call in Dublin had STAR questions and a role play; Salesforce’s presentation is a live simulation with discovery). Seven reports name only part of the loop, so they are in the table but not in this chart. Where a report names a round without saying what was asked (Freshworks’ on-site rounds and account executive call, BYJU’S telephonic round), the type is our reading of the name.',
    movesTitle: 'The same six moves win every round',
    movesLabel: 'Weak vs strong moves in a sales interview',
    moves: [
      {
        label: 'Why sales',
        weak: '“I am a people person”',
        strong: 'A time you persuaded someone, with the result',
      },
      {
        label: 'Your numbers',
        weak: '“I always hit target”',
        strong: 'Target, what you did, rank in the team',
      },
      {
        label: 'Role play',
        weak: 'Pitches features for two minutes',
        strong: 'Asks two questions, then links one benefit',
      },
      {
        label: 'An objection',
        weak: 'Argues or drops the price',
        strong: 'Acknowledges, asks why, answers, checks',
      },
      {
        label: 'A lost deal',
        weak: 'Blames price or the product',
        strong: 'Own mistake, and what changed after',
      },
      {
        label: 'After feedback',
        weak: 'Defends the first attempt',
        strong: 'Repeats the call using the feedback',
      },
    ],
    movesSources: [
      { label: 'Salesforce Trailhead', url: S.sfOfficial.url },
      { label: 'HubSpot reports', url: S.gdHubspotIn.url },
      { label: 'Oracle reports', url: S.gdOracleAe.url },
    ],
    insight: {
      title: 'If you fix one thing',
      body: 'Rehearse the selling exercise out loud before anything else. A role play or mock call appears in {share:product-sense} of the {nFull} complete loops we mapped and a presentation in {share:analytics}; other reports (HubSpot in London and Toronto, Gong, Gartner, Freshworks in Chennai) name one too. It is the one round you can practise in full before the day: pitch their product to a friend, record it, and listen for how long you talk before your first question.',
    },
    loopsIntro:
      'Every loop below links to where it was reported or published. Glassdoor role pages show a few reviews without a login (three on most, ten on one); we mapped the ones shown on 19 Dec 2026 (the Oracle and Salesforce Account Executive pages were served as copies stored in October 2026). Dates are the interview month when the review gives it, otherwise the month it was posted. Several reports are from 2017 to 2022: read them for the round types, not for today’s exact loop.',
    loopsAria: 'Sales interview loops by company',
    indiaMeta: 'India · SaaS and edtech sales',
    officialLabel: 'Salesforce’s own interview guide',
    officialSub: 'from Salesforce’s own guide',
    chartTail: '; the selling exercise decides the rest',
    altLinks: [
      {
        href: '/cv-templates/account-executive',
        label: 'Account Executive resume (CV) + Word template',
      },
      { href: '/cold-call-practice', label: 'Cold call practice: scripts and openers' },
    ],
  },
  metaTitle: 'Sales Interview Tips 2026: SDR, BDR and AE, by Round',
  metaDescription:
    'Sales interview tips for every round, from {nLoops} mapped loops (Salesforce, HubSpot, Gong, Oracle, Freshworks, LeadSquared): role play, mock call, do, avoid.',
  h1: 'Sales interview tips, round by round',
  kicker: 'Interview tips · {nLoops} loops mapped · {nCompanies} companies',
  directAnswer:
    'A sales interview for an SDR, BDR or account executive role often has a recruiter or HR screen, a hiring manager interview, a live selling exercise (a mock cold call, a role play, an email task or a presentation) and a final round with a senior leader or HR. Complete loops we mapped ran {minRounds} to {maxRounds} rounds (median {medRounds}). Every round rewards the same habits: ask before you pitch, give your results as numbers, and use feedback straight away.',
  checked: '2026-12-19',

  loops: [
    {
      company: 'Salesforce',
      level:
        'Account Executive (official guide; for BDRs the third step is “often streamlined to a single interview”)',
      region: 'Global',
      kind: 'official',
      when: 'live page (copy of 18 Dec 2026)',
      src: S.sfOfficial,
      rounds: [
        { name: 'Recruiter Connect, 15–30 min video call', type: 'recruiter' },
        { name: 'Hiring Manager Connect, 30–45 min', type: 'screen' },
        {
          name: 'Competency and Conversation Review (1:1 with a sales leader, or a panel)',
          type: 'behavioural',
        },
        {
          name: 'Strategic Sales Presentation, 60 min live simulation, panel of 2–4',
          type: 'analytics',
          also: ['product-sense'],
        },
      ],
    },
    {
      company: 'Salesforce',
      level: 'Sales Development Representative',
      region: 'Global',
      kind: 'reported',
      when: 'Jul 2025 (review posted)',
      date: '2025-07',
      src: S.gdSfSdrUk,
      rounds: [
        { name: 'Phone screen with HR', type: 'recruiter', minutes: 30 },
        {
          name: 'Hiring manager: sales experience and CRM knowledge',
          type: 'screen',
          minutes: 60,
        },
        { name: 'Role play: a cold call to a prospect', type: 'product-sense' },
      ],
    },
    {
      company: 'Salesforce',
      level: 'SDR, San Francisco',
      region: 'US',
      kind: 'reported',
      when: 'Dec 2026 (review posted)',
      date: '2026-12',
      src: S.gdSfSdr,
      rounds: [
        { name: 'Call with the recruiter', type: 'recruiter' },
        { name: '“Teach me something” presentation', type: 'analytics' },
      ],
    },
    {
      company: 'Salesforce',
      level: 'SDR, New York (no offer; two rounds described)',
      region: 'US',
      kind: 'reported',
      when: 'Dec 2026 (review posted)',
      date: '2026-12',
      src: S.gdSfSdr,
      partial: true,
      rounds: [
        { name: 'Recruiter screen, mostly about the BDR role', type: 'recruiter' },
        { name: 'BDR Talent Delivery Partner: behavioural questions', type: 'behavioural' },
      ],
    },
    {
      company: 'Salesforce',
      level: 'Account Executive, Toronto (4 interviews; only the last is described)',
      region: 'Global',
      kind: 'reported',
      when: 'Sep 2026 (interview month)',
      date: '2026-09',
      src: S.gdSfAe,
      partial: true,
      rounds: [
        {
          name: 'Final: in-office presentation to the hiring manager and VP of Sales',
          type: 'analytics',
          also: ['final'],
        },
      ],
    },
    {
      company: 'Salesforce',
      level: 'Enterprise Account Executive, Minneapolis',
      region: 'US',
      kind: 'reported',
      when: 'Dec 2017 (interview month)',
      date: '2017-12',
      src: S.gdSfEntAe,
      rounds: [
        { name: 'Screening call with HR', type: 'recruiter' },
        { name: 'Google Meet with the hiring manager and one of his reps', type: 'screen' },
        { name: 'Interview with another regional vice president', type: 'final' },
        { name: 'Call with the area vice president', type: 'final' },
        {
          name: 'Presentation to two regional VPs and a sales rep',
          type: 'analytics',
          minutes: 60,
        },
      ],
    },
    {
      company: 'HubSpot',
      level: 'Business Development Representative, Dublin',
      region: 'Global',
      kind: 'reported',
      when: 'Aug 2023 (interview month)',
      date: '2023-08',
      src: S.gdHubspotIe,
      rounds: [
        { name: 'Call with HR', type: 'recruiter' },
        {
          name: 'Video call with a manager: STAR questions and a role play',
          type: 'screen',
          also: ['behavioural', 'product-sense'],
        },
      ],
    },
    {
      company: 'Gong',
      level: 'Account Executive, San Francisco',
      region: 'US',
      kind: 'reported',
      when: 'Jun 2026 (interview month)',
      date: '2026-06',
      src: S.gdGongAe,
      rounds: [
        { name: 'Recruiter screen', type: 'recruiter' },
        { name: 'Hiring manager', type: 'screen' },
        { name: 'Mock discovery call', type: 'product-sense' },
        { name: 'Department leader', type: 'final' },
      ],
    },
    {
      company: 'Gong',
      level: 'Account Executive (only the exercise is described)',
      region: 'Global',
      kind: 'reported',
      when: 'Mar 2026 (review posted)',
      date: '2026-03',
      src: S.gdGongAe,
      partial: true,
      rounds: [
        {
          name: 'Account plan and a mock discovery call from a one-page brief',
          type: 'analytics',
          also: ['product-sense'],
        },
      ],
    },
    {
      company: 'Gong',
      level: 'SDR, Singapore (reached round 2; the rest as the candidate understood it)',
      region: 'Global',
      kind: 'reported',
      when: 'Jul 2025 (interview month)',
      date: '2025-07',
      src: S.gdGongSdr,
      partial: true,
      rounds: [
        { name: 'Recruiter', type: 'recruiter' },
        { name: 'Hiring manager', type: 'screen' },
        { name: 'Mock call', type: 'product-sense' },
        { name: 'Head of Sales', type: 'final' },
      ],
    },
    {
      company: 'Oracle',
      level: 'Account Executive, Houston',
      region: 'US',
      kind: 'reported',
      when: 'Jan 2026 (review posted)',
      date: '2026-01',
      src: S.gdOracleAe,
      rounds: [
        { name: 'HR screen', type: 'recruiter' },
        { name: 'Hiring manager', type: 'screen' },
        { name: 'Second-line manager', type: 'final' },
        {
          name: 'STAR panel of three: behaviour, sales process, technical fit',
          type: 'behavioural',
          also: ['technical'],
        },
        { name: 'Final HR discussion and offer', type: 'recruiter' },
      ],
    },
    {
      company: 'Gartner',
      level: 'Account Executive, Arlington (5 rounds; 3 named)',
      region: 'US',
      kind: 'reported',
      when: 'Oct 2026 (interview month)',
      date: '2026-10',
      src: S.gdGartner,
      partial: true,
      rounds: [
        { name: 'Talent resourcer', type: 'recruiter' },
        { name: 'Recruiter', type: 'recruiter' },
        { name: 'Sales acumen role play (“LSA role-play”)', type: 'product-sense' },
      ],
    },
    {
      company: 'Freshworks',
      level: 'Sales Development Representative, San Francisco (2018 report)',
      region: 'US',
      kind: 'reported',
      when: 'Feb 2018 (interview month)',
      date: '2018-02',
      src: S.gdFreshworks,
      rounds: [
        { name: 'Recruiter phone screen', type: 'recruiter' },
        { name: 'Call with an account executive', type: 'technical' },
        { name: 'On-site with three team members', type: 'behavioural' },
      ],
    },
    {
      company: 'Freshworks',
      level: 'Sales Development Representative, San Francisco (2019 report)',
      region: 'US',
      kind: 'reported',
      when: 'Jan 2019 (review posted)',
      date: '2019-01',
      src: S.gdFreshworks,
      rounds: [
        { name: 'Recruiter call', type: 'recruiter' },
        { name: 'Call with a sales manager', type: 'screen' },
        { name: 'In person with three sales managers', type: 'behavioural' },
        { name: 'Video call with the VP of Sales', type: 'final' },
      ],
    },
    {
      company: 'Freshworks',
      level: 'Sales Development Representative, Chennai (rounds not named)',
      region: 'India',
      kind: 'reported',
      when: 'Jan 2018 (interview month)',
      date: '2018-01',
      src: S.gdFreshworks,
      partial: true,
      rounds: [
        {
          name: 'Three one-on-one rounds in half a day: role play, opening email, 30-second pitch',
          type: 'technical',
          also: ['product-sense', 'written'],
        },
      ],
    },
    {
      company: 'LeadSquared',
      level: 'Sales Development Representative',
      region: 'India',
      kind: 'reported',
      when: 'Aug 2020 (interview month)',
      date: '2020-08',
      src: S.gdLeadsquared,
      rounds: [
        { name: 'Round 1: CV shortlist and an email writing task', type: 'written' },
        { name: 'Round 2: a self-recorded 2-minute video on a given topic', type: 'written' },
        {
          name: 'Round 3: Sales Head (sales funnel, the product, past challenges)',
          type: 'technical',
        },
        {
          name: 'Round 4: Regional Sales Head (CRM market, closing and objection scenarios)',
          type: 'technical',
        },
        { name: 'Round 5: CEO (why hire you, past sales results)', type: 'final' },
      ],
    },
    {
      company: 'LeadSquared',
      level: 'Sales Development Representative (reached interview round 2)',
      region: 'India',
      kind: 'reported',
      when: 'Sep 2020 (interview month)',
      date: '2020-09',
      src: S.gdLeadsquared,
      partial: true,
      rounds: [
        { name: 'Aptitude test', type: 'strategy' },
        { name: 'Aptitude and “management process”', type: 'strategy' },
        { name: 'Two or three interview rounds', type: 'technical' },
      ],
    },
    {
      company: 'BYJU’S',
      level: 'Business Development Associate, Noida',
      region: 'India',
      kind: 'reported',
      when: 'Feb 2022 (interview month; review posted Oct 2026)',
      date: '2022-02',
      src: S.gdByjus,
      rounds: [
        { name: 'Telephonic round', type: 'recruiter' },
        { name: 'Face-to-face round: general sales and marketing questions', type: 'technical' },
        { name: 'HR round', type: 'recruiter' },
      ],
    },
    {
      company: 'BYJU’S',
      level: 'Business Development Associate, Pune (campus-style drive)',
      region: 'India',
      kind: 'reported',
      when: 'Sep 2017 (interview month)',
      date: '2017-09',
      src: S.gdByjus,
      rounds: [
        { name: 'Group discussion: about 20 candidates, around 6 selected', type: 'strategy' },
        { name: 'Personal interview, incl. “How do you sell our product”', type: 'technical' },
      ],
    },
  ],

  rounds: [
    {
      id: 'recruiter',
      type: 'recruiter',
      name: 'Recruiter, HR or phone screen',
      short: 'Recruiter / HR',
      minutes: '15–30 min',
      tests:
        'Whether you want a sales job, can speak clearly and fit the role’s basics: why sales, why this company, your past results, location and pay. In the BYJU’S loop in Noida an HR round also came last.',
      doThis: [
        'Open with a 60-second story: what you sold or persuaded, the number, why this company next.',
        'Know the product in one sentence: who buys it and what problem it removes.',
        'Ask what the next rounds are and whether there is a role play, a task or a presentation.',
      ],
      avoid: [
        '“I am a people person” or “I love talking” with nothing behind it.',
        'Saying you want sales only for the incentives; say what you like about the work as well.',
      ],
      weak: '“I am a people person and I am very passionate about sales.”',
      strong:
        '“In college I sold 140 fest passes in a week by calling club heads first, the most on a team of nine. I liked that the result was mine to move. Your SDRs sell to HR teams, and I have run campus hiring drives, so I know that buyer.”',
      why: 'The strong version gives a number, a method and a reason for this company, so the recruiter has something real to ask about. (The 140 passes and team of nine are example figures.)',
      evidence: [
        {
          who: 'Salesforce, on what the Recruiter Connect looks for',
          quote: 'Early signs that align with Salesforce core sales competencies.',
          src: S.sfOfficial,
          official: true,
        },
        {
          who: 'Salesforce SDR candidate, Sydney, Oct 2022',
          quote:
            'The initial 30 minute interview consisted of a bunch of scripted questions at a rapid pace.',
          src: S.gdSfSdrUk,
        },
        {
          who: 'HubSpot BDR candidate, Dublin, Aug 2023 (question asked)',
          quote: 'Why do you want to work in Sales?',
          src: S.gdHubspotIe,
        },
      ],
      selfCheck: [
        'My “why sales” has a real example with a number',
        'I can say what the company sells and to whom in one sentence',
        'I asked which rounds come next',
      ],
      practice: { label: 'Why sales and motivation questions', href: '/sales#q-why-sales' },
    },
    {
      id: 'manager',
      type: 'screen',
      name: 'Hiring manager interview',
      short: 'Hiring manager',
      minutes: '30–60 min',
      tests:
        'How you work and whether the manager can coach you: how you plan a day of prospecting, how you used a CRM, what you did after a bad month, and why this team.',
      doThis: [
        'Describe your process in steps: who you target, how you reach them, how you follow up.',
        'Bring one story of feedback you were given and exactly what you changed after it.',
        'Have a short, concrete answer on how you use AI tools in your selling or research.',
      ],
      avoid: [
        'Describing results with no process (“I just work hard”).',
        'Treating a coaching question as a trap and giving a strength dressed as a weakness.',
      ],
      weak: '“I work very hard and I never give up until the client says yes.”',
      strong:
        '“I block 9 to 11 for calls and send follow-up emails after lunch. Last quarter my manager said I pitched before asking anything. I started opening with two questions, and my meetings booked went from 6 to 10 a month.”',
      why: 'It shows a repeatable routine and a moment of being coached with a result, which is what a manager is hiring for. (6 and 10 are example figures.)',
      evidence: [
        {
          who: 'Salesforce, on the Hiring Manager Connect',
          quote: "It's important to show curiosity, adaptability, and clarity of thought.",
          src: S.sfOfficial,
          official: true,
        },
        {
          who: 'HubSpot BDR candidate, London, Jul 2025',
          quote: 'they just want to see if you are coachable.',
          src: S.gdHubspotIn,
        },
        {
          who: 'Gong SDR candidate, Singapore, Jul 2025 (question asked)',
          quote: 'Example of when you were coached',
          src: S.gdGongSdr,
        },
        {
          who: 'Salesforce, on AI fluency',
          quote: 'Share a concrete, AI-specific example.',
          src: S.sfOfficial,
          official: true,
        },
      ],
      selfCheck: [
        'I described my process in steps, not adjectives',
        'I told one coaching story with what I changed',
        'I gave one real example of using an AI tool',
        'I asked the manager what their best rep does differently',
      ],
      practice: { label: 'Pipeline and process questions', href: '/sales#q-pipeline' },
    },
    {
      id: 'roleplay',
      type: 'product-sense',
      name: 'Role play or mock call',
      short: 'Role play',
      minutes: 'Length not stated; HubSpot and Gong candidates got a scenario or brief first',
      tests:
        'Whether you can run a short sales conversation: open with a reason for the call, ask before you pitch, handle one objection calmly and ask for a next step. For account executives it is a mock discovery call.',
      doThis: [
        'Ask for the scenario and who you are calling, then prepare three questions and one customer story.',
        'Open in under 20 seconds: who you are, why you are calling them, one question.',
        'End by asking for a clear next step, such as a 20-minute meeting on a named day.',
        'If you are offered feedback and a second attempt, use the feedback word for word.',
      ],
      avoid: [
        'A two-minute product monologue before your first question.',
        'Arguing with an objection or offering a discount at once.',
      ],
      weak: '“Hi, I am calling from Acme. We are the leading CRM with AI features, dashboards and integrations…”',
      strong:
        '“Hi Priya, this is Arjun from Acme. I saw you are hiring six sales reps this quarter. How are you tracking their follow-ups today?” Then, after the answer: “Two of our customers your size had the same gap. Is a 20-minute call on Thursday worth it to see how they fixed it?”',
      why: 'It gives a reason for the call, asks before pitching and closes on a small next step, the three things a role play checks. (Acme and the names are made up.)',
      evidence: [
        {
          who: 'HubSpot BDR candidate, London, Jul 2025',
          quote: 'roleplays involved but they give you a scenario to go off',
          src: S.gdHubspotIn,
        },
        {
          who: 'HubSpot SDR candidate, Toronto, Sep 2025',
          quote: 'I would advise people going in to be more carefull at the roleplay stage.',
          src: S.gdHubspotToronto,
        },
        {
          who: 'Freshworks SDR candidate, Chennai, Jan 2018',
          quote:
            'Role play scenario, like i have to pitch an idea to frehworks, me pitching freshworks to some other company',
          src: S.gdFreshworks,
        },
        {
          who: 'LeadSquared SDR candidate, Sep 2020 (what to expect)',
          quote: 'Might ask you to sell something to the interview panel',
          src: S.gdLeadsquared,
        },
        {
          who: 'Gartner Account Executive candidate, Arlington, Oct 2026',
          quote: "some type of sales acumen evaluator; it's called an LSA role-play.",
          src: S.gdGartner,
        },
      ],
      selfCheck: [
        'My first question came within 20 seconds',
        'I asked at least two questions before pitching',
        'I acknowledged the objection before answering it',
        'I asked for a specific next step',
      ],
      practice: { label: 'Role play and pitch questions', href: '/sales#q-roleplay' },
    },
    {
      id: 'task',
      type: 'written',
      name: 'Email or video task',
      short: 'Email / video task',
      minutes: 'A 2-minute video in one report',
      tests:
        'Whether you can write and speak the way the job needs: a short cold email to a named buyer, or a recorded pitch on a given topic. At LeadSquared it came before any interview.',
      doThis: [
        'Keep a cold email under about 100 words: one line on them, one problem, one proof, one ask.',
        'Write the subject line last and make it about the buyer, not your product.',
        'For a video: plan three points, record standing, and watch it once before you send it.',
      ],
      avoid: [
        'An email that starts with your company’s history.',
        'More than one ask (a call, a demo and a brochure) in the same email.',
      ],
      weak: '“Dear Sir/Madam, We are a leading provider of CRM solutions established in 2011 and we offer…”',
      strong:
        '“Hi Meera, I noticed your team added four counsellors this month. Admissions teams that size often lose leads between the first call and the follow-up. We helped a Pune institute cut that gap from two days to two hours. Worth a 15-minute call on Tuesday?”',
      why: 'It is about the reader, names one problem, gives one proof and has one ask. (The institute and numbers are examples.)',
      evidence: [
        {
          who: 'LeadSquared SDR candidate, Aug 2020',
          quote: 'Round 2 - Video submission ( self recorded 2 minute video on the given topic)',
          src: S.gdLeadsquared,
        },
        {
          who: 'LeadSquared SDR candidate, Aug 2020',
          quote:
            'Email writing & video rounds are straight forward as there are set of standards one can follow.',
          src: S.gdLeadsquared,
        },
        {
          who: 'Freshworks SDR candidate, Chennai, Jan 2018',
          quote: 'sample sales opening email, 30 seconds short sales talk',
          src: S.gdFreshworks,
        },
      ],
      selfCheck: [
        'My email is under 100 words',
        'The first line is about the buyer',
        'There is exactly one ask',
        'My video makes three points and no more',
      ],
      practice: { label: 'Cold call and opener practice', href: '/cold-call-practice' },
    },
    {
      id: 'presentation',
      type: 'analytics',
      name: 'Presentation or account plan',
      short: 'Presentation',
      minutes: '60 min at Salesforce',
      tests:
        'For account executives: can you plan an account, run discovery with a panel playing the customer and present a business case. For SDRs it can be a short “teach me something” talk that tests clarity.',
      doThis: [
        'Read the brief twice and write the customer’s problem in one sentence before you make slides.',
        'Treat it as a conversation: ask the panel questions in the first five minutes.',
        'Prepare for three objections (price, a competitor, timing) and rehearse each answer aloud.',
      ],
      avoid: [
        'Reading slides for the full hour with no questions.',
        'A plan with no numbers: say the size of the problem and what a first deal looks like.',
      ],
      weak: '“Let me walk you through our company, our products and our 40 slides.”',
      strong:
        '“Before I share the plan, can I check two things from the brief? You said renewals fell last year: is that the priority, or is it new sales? … Then I will keep to three slides: the problem as I understand it, what we would do in 90 days, and what it should be worth.”',
      why: 'It starts with discovery and promises a short, structured case, which is what the panel is scoring.',
      evidence: [
        {
          who: 'Salesforce, on the Strategic Sales Presentation',
          quote:
            'Your recruiter provides a brief in advance, but the panel typically consists of 2 to 4 sales leaders.',
          src: S.sfOfficial,
          official: true,
        },
        {
          who: 'Salesforce SDR candidate, San Francisco, posted Dec 2026',
          quote:
            'Very easy- just a call with the recruiter then a teach me something presentation.',
          src: S.gdSfSdr,
        },
        {
          who: 'Salesforce Enterprise AE candidate, New York, Apr 2018',
          quote: 'Be prepared to handle objections, think on your feet, and be creative.',
          src: S.gdSfEntAe,
        },
      ],
      selfCheck: [
        'I asked the panel a question in the first five minutes',
        'My case has the problem, a plan and a number',
        'I rehearsed three objections aloud',
        'I finished with a next step and time for questions',
      ],
      practice: { label: 'Account executive questions', href: '/sales#q-ae' },
    },
    {
      id: 'behavioural',
      type: 'behavioural',
      name: 'Behavioural or panel round (STAR)',
      short: 'Behavioural / panel',
      minutes: 'Not stated in the reports',
      tests:
        'Evidence from your past: a deal you won, a deal you lost, a hard customer, a missed target. Panels listen for your own part and for numbers.',
      doThis: [
        'Prepare five stories: a win, a loss, a rejection, a conflict, a time you were coached.',
        'Use Situation, Task, Action, Result and spend most of the time on what you did.',
        'For the lost deal, name your own mistake and what you do differently now.',
      ],
      avoid: [
        'Blaming the price, the product or the customer for a loss.',
        '“We” for every sentence: the panel cannot tell what you did.',
      ],
      weak: '“We lost that deal because the competitor was cheaper.”',
      strong:
        '“I lost a ₹6 lakh deal last year. I had one contact, the operations head, and never met finance. They chose a cheaper tool in the last week. Now I ask who signs off in the first call, and I have a second contact in every deal over ₹3 lakh.”',
      why: 'It owns the cause, shows the lesson as a changed habit and uses numbers. (The amounts are example figures.)',
      evidence: [
        {
          who: 'Salesforce, on the Competency and Conversation Review',
          quote: 'You can expect to be asked Situation, Task, Action, and Result (STAR) questions.',
          src: S.sfOfficial,
          official: true,
        },
        {
          who: 'Oracle Account Executive candidate, Houston, posted Jan 2026 (prompt)',
          quote: 'Deal you lost and what did you learn',
          src: S.gdOracleAe,
        },
        {
          who: 'Gong Account Executive candidate, posted Mar 2026 (question asked)',
          quote: 'tell me about a deal you lost.',
          src: S.gdGongAe,
        },
        {
          who: 'Freshworks SDR candidate, San Francisco, Feb 2018 (question asked)',
          quote: 'How do you handle no?',
          src: S.gdFreshworks,
        },
      ],
      selfCheck: [
        'I said “I”, not only “we”',
        'The result had a number',
        'My lost-deal story names my own mistake',
        'Each story took under two minutes',
      ],
      practice: { label: 'Objection and rejection questions', href: '/sales#q-objections' },
    },
    {
      id: 'skills',
      type: 'technical',
      name: 'Sales skills interview',
      short: 'Sales skills',
      minutes: 'Not stated in the reports',
      tests:
        'What you know about selling: the sales funnel, what a CRM does, how you qualify a lead, how you fill the top of your pipeline, and what you know about this company’s product and market.',
      doThis: [
        'Learn the company’s product, two competitors and who buys it before the day.',
        'Explain the funnel with your own numbers: calls, conversations, meetings, deals.',
        'Give process answers as steps, then one short example.',
      ],
      avoid: [
        'Textbook definitions with no example from your own work or college projects.',
        'Guessing about the product: say what you know and what you would ask.',
      ],
      weak: '“A sales funnel is the journey of a customer from awareness to purchase.”',
      strong:
        '“Last month I made about 900 calls, had 110 conversations, booked 14 demos and 3 became customers. My weakest step is call to conversation, so I moved my calls to before 11 and after 4, when more people answer.”',
      why: 'It shows the funnel with real numbers and a decision made from them. (The figures are examples; use your own.)',
      evidence: [
        {
          who: 'LeadSquared SDR candidate, Aug 2020 (round with a Regional Sales Head)',
          quote: 'Sales closing & objection handling scenarios',
          src: S.gdLeadsquared,
        },
        {
          who: 'Oracle Account Executive candidate, Toronto, Jul 2025 (question asked)',
          quote: 'How do you drive top of funnel pipeline.',
          src: S.gdOracleAe,
        },
        {
          who: 'BYJU’S Business Development Associate candidate, Pune, Sep 2017 (question asked)',
          quote: 'How do you sell our product..?',
          src: S.gdByjus,
        },
      ],
      selfCheck: [
        'I named the product, its buyer and two competitors',
        'I gave my funnel as numbers',
        'I answered a process question in steps, then an example',
      ],
      practice: { label: 'Product and pitch questions', href: '/sales#q-product' },
    },
    {
      id: 'gd',
      type: 'strategy',
      name: 'Group discussion or aptitude test',
      short: 'GD / aptitude',
      minutes: 'Not stated in the reports',
      tests:
        'In large hiring drives in India: can you make a clear point in a group and let others speak, or pass a basic aptitude test, before a personal interview.',
      doThis: [
        'Speak early with one clear point and an example, then build on what someone else said.',
        'Summarise the group’s view near the end if no one has.',
        'For aptitude tests, practise percentages, ratios and reading questions against a timer.',
      ],
      avoid: [
        'Talking over others: selling needs listening.',
        'Staying silent and waiting for a turn that never comes.',
      ],
      weak: '(Interrupts) “No, that is wrong. Let me tell you what I think…”',
      strong:
        '“I agree with Rahul that price matters to parents, and I would add one thing: they pay when they see a result in a month. So I would lead with a free trial class, not a discount.”',
      why: 'It credits another speaker, adds one new point and gives a reason, which shows listening and persuasion together.',
      evidence: [
        {
          who: 'LeadSquared SDR candidate, Sep 2020',
          quote: 'The first round was aptitude testing',
          src: S.gdLeadsquared,
        },
      ],
      selfCheck: [
        'I spoke in the first two minutes',
        'I built on someone else’s point at least once',
        'I did not interrupt',
      ],
    },
    {
      id: 'final',
      type: 'final',
      name: 'Senior leader or final round',
      short: 'Senior leader',
      minutes: 'Not stated in the reports',
      tests:
        'A sales head, vice president or founder checks drive, honesty about your numbers and whether you will stay: why you, your best result, your goals, your questions about the team’s targets.',
      doThis: [
        'Have a 30-second “why hire me” with your best result and what you will do in the first 90 days.',
        'Ask about the target, the ramp period and what the best new rep did in their first quarter.',
        'Ask how fixed pay and variable pay are split, and get the answer in writing with the offer.',
      ],
      avoid: [
        'New claims about your numbers that do not match what you said in earlier rounds.',
        'Having no questions for a leader who has made time for you.',
      ],
      weak: '“You should hire me because I am hardworking and a quick learner.”',
      strong:
        '“You should hire me because I have done this job’s hardest part: 80 calls a day for a year, finishing second of fourteen. In my first 90 days I want to learn the product well enough to pass your demo certification and book my first ten meetings.”',
      why: 'It rests on a result that can be checked and a plan for the first months. (The figures are examples.)',
      evidence: [
        {
          who: 'LeadSquared SDR candidate, Aug 2020 (round with the CEO)',
          quote: 'Past Sales experiences and what did you achieve there(most important)',
          src: S.gdLeadsquared,
        },
        {
          who: 'Salesforce Enterprise AE candidate, Minneapolis, Dec 2017',
          quote:
            "The final step in the process was a 1 hour presentation to two RVP's & a sales rep.",
          src: S.gdSfEntAe,
        },
        {
          who: 'Salesforce, on timing after the presentation',
          quote: 'Final decisions are typically made within 1 to 2 weeks after the presentation.',
          src: S.sfOfficial,
          official: true,
        },
      ],
      selfCheck: [
        'My “why hire me” has one result that can be checked',
        'My numbers matched the earlier rounds',
        'I asked about target, ramp and the fixed and variable split',
      ],
      practice: { label: 'Account executive questions', href: '/sales#q-ae' },
    },
  ],

  india: [
    {
      title: 'SaaS in India: a task before you meet anyone',
      body: 'A LeadSquared SDR candidate (Aug 2020) reported five rounds: a CV shortlist with an email writing task, a self-recorded 2-minute video, then interviews with a Sales Head, a Regional Sales Head and the CEO. Treat the email and the video as the first interview.',
      src: S.gdLeadsquared,
    },
    {
      title: 'Edtech business development: group discussion, then a personal interview',
      body: 'BYJU’S Business Development Associate candidates reported a group discussion of about 20 with around 6 selected, then a personal interview (Pune, Sep 2017), and a telephonic, a face-to-face and an HR round (Noida, Feb 2022). Prepare a short sales pitch before you go. These reports are from 2017 and 2022: read them as the pattern for large edtech sales drives, not as a current opening.',
      src: S.gdByjus,
    },
    {
      title: 'One engineer was asked “why sales?”',
      body: 'A BYJU’S candidate in Pune was asked: “You are from technical background then why do you want to work in sales and marketing.?” Have an answer that is about the work (persuading, owning a number), not only the pay.',
      src: S.gdByjus,
    },
    {
      title: 'Half a day, three one-on-ones',
      body: 'A Freshworks SDR candidate in Chennai (Jan 2018) reported three back-to-back one-on-one rounds in about half a day, covering a role play, a sample opening email and a 30-second pitch. Carry water and treat each round as a fresh start.',
      src: S.gdFreshworks,
    },
  ],

  decision: [
    {
      you: 'A fresher applying for BDA, BDE or inside sales',
      focus: 'Why sales, a 30-second pitch of their product, a group discussion',
      firstStep: 'Record a 30-second pitch of the company’s product and listen to it once',
      effort: 'Medium',
    },
    {
      you: 'An engineer or other graduate switching to sales',
      focus: 'A “why sales” that is about the work, plus one persuasion story with a number',
      firstStep: 'Write the story of one thing you sold, raised or convinced people to do',
      effort: 'Medium',
    },
    {
      you: 'Applying for SDR or BDR at a software company',
      focus: 'The mock cold call and a coaching story',
      firstStep: 'Do three mock cold calls on their product and ask a friend for one fix each time',
      effort: 'High',
    },
    {
      you: 'An SDR moving up to account executive',
      focus: 'A mock discovery call and a deal story from first call to close',
      firstStep: 'Write one deal as a timeline: who was involved, what stalled, how it closed',
      effort: 'High',
    },
    {
      you: 'An experienced account executive',
      focus: 'The presentation or account plan, and a won and a lost deal with numbers',
      firstStep: 'Build a three-slide account plan for one of their customers and present it aloud',
      effort: 'High',
    },
  ],

  week: [
    {
      when: '7 days before',
      items: [
        'Ask the recruiter for the round names and whether there is a role play, task or presentation',
        'Learn the product: who buys it, the problem it removes, two competitors',
        'Write five stories with a number in each: a win, a loss, a rejection, a conflict, being coached',
      ],
    },
    {
      when: '3 days before',
      items: [
        'Do three mock cold calls or one mock discovery call out loud and score them with the checklist',
        'Write your funnel numbers on one line: calls, conversations, meetings, deals',
        'Do a full mock interview out loud',
      ],
    },
    {
      when: 'The day before',
      items: [
        'Read the company’s newest customer story and note one result from it',
        'Prepare three questions about target, ramp and the team',
        'Test camera, microphone and screen share; print your CV for in-person rounds',
      ],
    },
    {
      when: 'After each round',
      items: [
        'Write down each question and any feedback within an hour',
        'Send a short thank-you with one thing you learned in the conversation',
      ],
    },
  ],

  sources: [
    S.sfOfficial,
    S.gdSfSdr,
    S.gdSfSdrUk,
    S.gdSfAe,
    S.gdSfEntAe,
    S.gdHubspotIe,
    S.gdHubspotIn,
    S.gdHubspotToronto,
    S.gdGongAe,
    S.gdGongSdr,
    S.gdOracleAe,
    S.gdGartner,
    S.gdFreshworks,
    S.gdLeadsquared,
    S.gdByjus,
  ],

  faqs: [
    {
      q: 'How many rounds are in a sales interview?',
      a: 'In the {nFull} complete loops we mapped, candidates faced {minRounds} to {maxRounds} rounds (median {medRounds}), counting recruiter and HR rounds. Salesforce’s own guide lists four milestones for account executives and says the third step is often streamlined to a single interview for BDR roles.',
    },
    {
      q: 'What is the role play round in a sales interview?',
      a: 'You sell to an interviewer who plays the customer. In the reports we read it was a mock cold call for a Salesforce SDR and a mock discovery call for Gong account executives. A HubSpot candidate reported being given a scenario first. Ask two questions before you pitch, handle one objection calmly and ask for a next step.',
    },
    {
      q: 'What is the Salesforce sales interview process?',
      a: 'Salesforce’s Trailhead guide lists four milestones: a Recruiter Connect (15 to 30 minutes), a Hiring Manager Connect (30 to 45 minutes), a Competency and Conversation Review, and for account executives a 60-minute Strategic Sales Presentation to a panel of two to four sales leaders. It says BDR roles are often streamlined to a single interview at the third step.',
    },
    {
      q: 'How do I prepare for an SDR or BDR interview with no sales experience?',
      a: 'Bring one story where you persuaded someone, with a number: tickets sold, sponsors signed, members recruited. Learn the company’s product and buyer, practise a 30-second pitch and a mock cold call out loud, and prepare a story about taking feedback: a HubSpot candidate wrote that interviewers “just want to see if you are coachable”.',
    },
    {
      q: 'What do account executive interviews add?',
      a: 'A deal story from first call to close, a lost deal and what you learned, and usually an exercise: Gong candidates reported a mock discovery call and an account plan, and Salesforce ends with a presentation to a panel. An Oracle candidate reported a STAR panel of three.',
    },
    {
      q: 'How long does a sales hiring process take?',
      a: 'It varies widely in the reports we read: one day for two BYJU’S drives in 2017, under a week for one Salesforce SDR candidate (after a three-month wait from applying), two weeks at HubSpot in Dublin, about four weeks at Gong, Oracle and Salesforce for account executives, and about two months in two account executive reports.',
    },
    {
      q: 'What is asked in the HR round for a sales job?',
      a: 'Reported questions include why sales, why this company, what you know about it and whether you are ready to relocate (BYJU’S, Pune). In India, ask how fixed and variable pay are split and what the target is, and get both in writing with the offer.',
    },
    {
      q: 'What should I ask the interviewer in a sales interview?',
      a: 'Ask about the work: the monthly target and how many reps hit it, how long the ramp period is, where leads come from, what the best new rep did in their first quarter, and how coaching works. Salesforce’s guide also suggests asking about team culture, business objectives and leadership style.',
    },
  ],
}

export default SALES_TIPS
