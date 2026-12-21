import type { CvDeep } from './types'

// Keyword scan: 14 Account Executive posts opened on 11 Dec 2026 (8 India, 6 US / remote).
// Counts = number of posts that mention the term (or an obvious variant) in the job text.
const accountExecutive: CvDeep = {
  updated: '11 Dec 2026',
  lastmod: '2026-12-21',
  answer:
    'An Account Executive resume should prove you can close: quota attainment as a percentage, the deals or revenue you closed, your deal size and sales cycle, and the whole cycle you ran from discovery to signature. In the 14 live AE job posts we read on 11 Dec 2026, "closing" appeared in 13, "full sales cycle" in 12 and "pipeline" in 12, so those are the words your bullets should carry.',
  firstSkim: [
    {
      tag: 'First line',
      title: 'Quota attainment, per year',
      body: 'Write it as a percentage for each year (for example 118% in 2025, 104% in 2024). Nine of the 14 posts we read ask for a record against quota.',
    },
    {
      tag: 'Next',
      title: 'What you sold, to whom, at what size',
      body: 'Segment (SMB, mid-market, enterprise), deal size or ACV, and cycle length. A recruiter matches these to the opening before reading anything else.',
    },
    {
      tag: 'Then',
      title: 'The whole cycle, in their words',
      body: 'Prospecting, discovery, demo, negotiation, close. Twelve of 14 posts say "full sales cycle": show you ran each step yourself.',
    },
    {
      tag: 'Last',
      title: 'Tools and method, briefly',
      body: 'Name the CRM you used daily (10 of 14 posts name one) and a method only if you used it on real deals. MEDDIC-style terms showed up in 4 posts, all senior or enterprise.',
    },
  ],
  scan: {
    date: '11 Dec 2026',
    n: 14,
    split: '8 in India (Bengaluru, Mumbai, Gurugram, Hyderabad, remote India) and 6 in the US',
    method:
      'We opened each post and checked whether it mentions the term or a close variant (closing / close, prospecting / outbound, and so on). A count is the number of posts, not the number of times a word appears. Posts that had closed or showed a different job were left out.',
    terms: [
      { term: 'Closing / close', count: 13 },
      { term: 'SaaS', count: 13 },
      { term: 'Full sales cycle', count: 12 },
      { term: 'Pipeline', count: 12 },
      { term: 'Prospecting / outbound', count: 11 },
      { term: 'A CRM named (CRM, Salesforce or HubSpot)', count: 10 },
      { term: 'Communication skills', count: 10 },
      { term: 'Relationship building', count: 10 },
      { term: 'Quota', count: 9 },
      { term: 'Discovery', count: 9 },
      { term: 'B2B', count: 9 },
      {
        term: 'Negotiation',
        count: 8,
        note: 'One more post uses it only in its company description.',
      },
      { term: 'Forecasting', count: 8 },
      { term: 'Demo', count: 8 },
      { term: 'Stakeholders', count: 8 },
      { term: 'Territory', count: 8 },
      { term: 'Executive / C-level buyers', count: 7 },
      { term: 'Consultative or value selling', count: 6 },
      { term: 'Enterprise', count: 6 },
      { term: 'New logos / hunting', count: 5 },
      { term: 'Salesforce', count: 5 },
      { term: 'HubSpot', count: 5 },
      { term: 'MEDDIC / MEDDPICC', count: 4 },
      { term: 'LinkedIn Sales Navigator', count: 3 },
    ],
    rare: 'BANT, Gong, multi-threading and Hindi appeared in none of the 14 posts; Challenger and SPIN in one each. Use them only if they describe your real work.',
    posts: [
      {
        company: 'Sprinto',
        title: 'Strategic Account Executive',
        location: 'Bengaluru / remote',
        url: 'https://jobs.lever.co/Sprinto/420f6470-0f89-4d26-971e-06d66be9354f',
        asks: '6–12 years of sales, business development or AE experience',
      },
      {
        company: 'Sprinto',
        title: 'Senior Account Executive, SMB',
        location: 'Bengaluru / remote',
        url: 'https://jobs.lever.co/Sprinto/a8ae49d0-8a4a-4cbe-8ddb-bbed58acb407',
        asks: '4–6 years of sales (closer) experience in SaaS',
      },
      {
        company: 'Hevo Data',
        title: 'Associate Account Executive (SMB, US)',
        location: 'Bengaluru, US hours',
        url: 'https://jobs.lever.co/hevodata/f74eb975-45dd-47a8-a27a-5880d1d776c7',
        asks: '2–5 years of quota-carrying B2B sales',
      },
      {
        company: 'Pesto Tech',
        title: 'Account Executive',
        location: 'Remote, India',
        url: 'https://jobs.lever.co/PestoTech/9633743d-2b99-40ba-84fa-6aa663fccbe6',
        asks: 'Track record of revenue growth against quota (years not stated)',
      },
      {
        company: 'DevRev',
        title: 'Account Executive, Enterprise Growth',
        location: 'Mumbai or Bengaluru',
        url: 'https://job-boards.greenhouse.io/devrev/jobs/5493788004',
        asks: '8–13 years of closing experience in SaaS / B2B technology',
      },
      {
        company: 'EquityList',
        title: 'Account Executive, B2B SaaS',
        location: 'Gurugram',
        url: 'https://wellfound.com/jobs/2098841-account-executive-b2b-saas',
        asks: '1–2 years in a high-velocity customer-facing role',
      },
      {
        company: 'Procol',
        title: 'Account Executive',
        location: 'Gurugram and Mumbai',
        url: 'https://www.procol.ai/careers/account-executive/',
        asks: '2–4 years (2–8 years enterprise sales in the body)',
      },
      {
        company: 'StepsAI',
        title: 'Account Executive (AI SaaS)',
        location: 'Hyderabad',
        url: 'https://www.foundit.in/job/account-executive-ai-saas-hyderabad-on-site-ist-shift-steps-ai-hyderabad-secunderabad-telangana-49296821',
        asks: '1–3 years of B2B sales; 30–50 demos a month',
      },
      {
        company: 'Dropbox',
        title: 'Senior Account Executive',
        location: 'Remote, US',
        url: 'https://www.usaremotejobs.app/job/dropbox-senior-account-executive-remote-4',
        asks: '6+ years of B2B SaaS sales',
      },
      {
        company: 'Haystack',
        title: 'Account Executive',
        location: 'Remote, US',
        url: 'https://www.usaremotejobs.app/job/haystack-account-executive-remote-san-jose-ca',
        asks: '2–3 years in a quota-carrying AE role, at least 95% of annual quota',
      },
      {
        company: 'InSpace',
        title: 'Account Executive, East Coast',
        location: 'Washington DC / New York',
        url: 'https://inspace.io/jobs/13756',
        asks: '3+ years of B2B SaaS sales',
      },
      {
        company: 'Agiloft',
        title: 'Enterprise Account Executive, Healthcare',
        location: 'Remote, US',
        url: 'https://www.builtinla.com/job/enterprise-account-executive-healthcare/12506828',
        asks: '5+ years selling to healthcare; travel up to 40%',
      },
      {
        company: 'Outreach',
        title: 'Senior Account Executive, Enterprise',
        location: 'Remote, US',
        url: 'https://jobs.lever.co/outreach/9fbc3919-b949-4978-b3fe-3b69d4e91767',
        asks: '7+ years of sales cycle experience; deals of $200K–$500K',
      },
      {
        company: 'Alloy.ai',
        title: 'Mid-Market Account Executive',
        location: 'Remote, US',
        url: 'https://jobs.lever.co/alloy/dfd5d78b-4ef4-47eb-a663-0f7e27ba2d07',
        asks: 'Carries a quota for territories and named accounts (years not stated)',
      },
    ],
    years:
      'India posts asked for less: the lowest minimum was 1 year and the middle of the range about 2 years (top end 8–13 years for enterprise). US posts asked for about 5 years in the middle (range 2–7+).',
    stated: [
      {
        label: 'India, 1–2 years',
        value: '₹8L–₹15L a year, plus equity',
        source: 'EquityList, Gurugram',
        url: 'https://wellfound.com/jobs/2098841-account-executive-b2b-saas',
      },
      {
        label: 'India team selling to US SMBs',
        value: 'Annual quota $200K–$300K ARR',
        source: 'Hevo Data, Bengaluru',
        url: 'https://jobs.lever.co/hevodata/f74eb975-45dd-47a8-a27a-5880d1d776c7',
      },
      {
        label: 'US, 2–3 years',
        value: '$110,000 on-target earnings',
        source: 'Haystack',
        url: 'https://www.usaremotejobs.app/job/haystack-account-executive-remote-san-jose-ca',
      },
      {
        label: 'US enterprise, 7+ years',
        value: '$290,000–$315,000 on-target earnings',
        source: 'Outreach',
        url: 'https://jobs.lever.co/outreach/9fbc3919-b949-4978-b3fe-3b69d4e91767',
      },
    ],
  },
  levels: [
    {
      id: 'sdr',
      label: 'SDR moving to AE',
      who: '0–2 years, first closing role',
      headline: 'Sales Development Representative → Account Executive | B2B SaaS | Outbound',
      summary:
        'SDR with [18] months of outbound for a mid-market SaaS product; [112]% of meeting target over 6 quarters and [9] deals closed myself while covering for an AE. Looking for a first quota-carrying AE role.',
      bullets: [
        'Booked [214] qualified meetings in [2025] from cold calls, email and LinkedIn ([112]% of target); [31]% became opportunities',
        'Ran discovery and demo on [9] small deals while covering an AE territory; closed [₹14L] in first-year contract value',
        'Built a [40]-account list for a new vertical with the AE; it produced [₹62L] of pipeline in one quarter',
        'Kept every call note and next step in [HubSpot] the same day; used as the team example in onboarding',
      ],
      skills: 'Outbound prospecting · Discovery · Demo · HubSpot · LinkedIn Sales Navigator',
    },
    {
      id: 'mid',
      label: 'Mid-market AE',
      who: '3–5 years, carrying a quota',
      headline: 'Account Executive, Mid-Market | B2B SaaS | 3 years closing',
      summary:
        'Mid-market AE: [118]% of quota in [2025] and [104]% in [2024], [24] new logos at an average deal of [$28K] ACV, full cycle from first call to signature with a [55]-day average cycle.',
      bullets: [
        'Closed [$680K] new ARR in [2025] across [24] new logos ([118]% of a [$575K] quota); #[2] of [11] AEs',
        'Cut average sales cycle from [78] to [55] days by sending a mutual action plan after every discovery call',
        'Forecast within [±6]% for [7] of [8] quarters by updating stage and close date in Salesforce weekly',
        'Won [6] competitive deals against the incumbent by running a [2]-week paid pilot with a clear success test',
      ],
      skills: 'Full sales cycle · Discovery · Negotiation · Forecasting · Salesforce · HubSpot',
    },
    {
      id: 'senior',
      label: 'Enterprise AE',
      who: '7+ years, large and long deals',
      headline: 'Senior Enterprise Account Executive | $250K+ deals | BFSI and healthcare',
      summary:
        'Enterprise AE with [8] years closing [6–9]-month deals for CXO buyers; [126]% of quota in [2025], largest deal [$1.1M] TCV, [3] years in the top quartile of a [40]-person team.',
      bullets: [
        'Closed [$2.3M] new ARR in [2025] from [7] enterprise accounts ([126]% of quota); average deal [$330K]',
        'Ran a [5]-stakeholder buying group (CIO, CISO, procurement, legal, line owner) to a [3]-year, [$1.1M] contract',
        'Built account plans for [12] named accounts with the solutions engineer; [4] moved from no contact to signed in [14] months',
        'Coached [3] newer AEs on discovery and negotiation; all [3] reached quota in their first full year',
      ],
      skills:
        'Enterprise sales · Executive buyers · Account planning · Procurement · MEDDPICC · Salesforce',
    },
  ],
  bulletBank: [
    {
      area: 'Quota and revenue',
      bullets: [
        'Closed [$X] new ARR in [year], [X]% of a [$X] quota; ranked #[X] of [X] AEs',
        'Hit quota in [X] of [X] quarters; best quarter [X]% from [X] new logos',
        'Grew average deal size from [$X] to [$X] by selling [module / multi-year terms]',
      ],
    },
    {
      area: 'Pipeline and prospecting',
      bullets: [
        'Generated [X]% of my own pipeline ([$X]) from outbound to a [X]-account list',
        'Turned [X] inbound demos a month into [X]% win rate by qualifying in the first call',
        'Opened [X] accounts in a new territory ([city / vertical]); [$X] pipeline in [X] months',
      ],
    },
    {
      area: 'Running the cycle',
      bullets: [
        'Shortened sales cycle from [X] to [X] days with a mutual action plan after discovery',
        'Led [X] security and procurement reviews to signature without discount above [X]%',
        'Won [X] deals against [incumbent / named competitor] with a [X]-week pilot and agreed success test',
      ],
    },
    {
      area: 'Forecast and teamwork',
      bullets: [
        'Forecast within [±X]% for [X] of [X] quarters; CRM stages updated weekly',
        'Worked with [X] SDRs and a solutions engineer; [X]% of their meetings became opportunities',
        'Wrote the [industry] discovery guide now used by [X] AEs',
      ],
    },
  ],
  mistakes: [
    {
      mistake: 'A bullet list of duties ("responsible for managing the sales cycle").',
      fix: 'One result per bullet: what you closed, against what quota, how. The duty is already in the job title.',
    },
    {
      mistake: 'Team numbers presented as yours ("the team grew ARR 40%").',
      fix: 'Your quota, your attainment, your rank. Team numbers only with your part stated.',
    },
    {
      mistake: 'Attainment with no year or no base ("150% of quota").',
      fix: 'Give the year and the quota size: "118% of a $575K quota in 2025". Recruiters ask, so write it first.',
    },
    {
      mistake:
        'A long method list (MEDDIC, BANT, Challenger, SPIN, Sandler) with no deal behind it.',
      fix: 'Name one method, inside a bullet about a deal it helped win. In the posts we read, methods were rare and asked only for senior roles.',
    },
    {
      mistake: 'Rounding a weak year up, or leaving a gap the interviewer will ask about.',
      fix: 'Give the real number, or show what you built that year (pipeline, a big logo) with one line of reason: territory change, product launch slipped.',
    },
  ],
  check: {
    q: 'In the 14 live Account Executive posts we read on 11 Dec 2026, which of these terms appeared in none of them?',
    options: ['Pipeline', 'Discovery', 'MEDDIC', 'BANT'],
    answer: 3,
    why: 'BANT appeared in 0 of 14. Pipeline was in 12, discovery in 9 and MEDDIC-family terms in 4 (all senior or enterprise roles). Mirror the words the posts use, not the ones a template list gives you.',
  },
  faqs: [
    {
      q: 'What should an account executive put on their resume?',
      a: 'Quota attainment as a percentage for each year, the revenue or number of deals you closed, your segment and deal size, the length of your sales cycle, and proof you ran the full cycle (prospecting, discovery, demo, negotiation, close). Add the CRM you used every day. In the 14 posts we read, "closing", "full sales cycle" and "pipeline" were the most common terms.',
    },
    {
      q: 'How long should an account executive resume be?',
      a: 'One page for under about eight years of experience, two at most after that. Recruiters look for quota numbers first, so a short page with numbers beats a long one with duties.',
    },
    {
      q: 'How do I show quota results below 100% on an account executive resume?',
      a: 'Lead with your best year and give its percentage. For a weak year, show what you built instead (pipeline created, a large logo signed, a new territory opened), and give one line of reason. Be ready to explain the number in the interview; do not round it up.',
    },
    {
      q: 'How do I write an account executive resume with no closing experience?',
      a: 'Show the parts of the cycle you have done: meetings booked and how many became opportunities (as an SDR), small deals you closed, demos you ran, a territory list you built. Say plainly that you want a first quota-carrying role. Entry posts in India asked for 1 to 2 years in a customer-facing or sales role.',
    },
    {
      q: 'What is the difference between an account executive and an account manager resume?',
      a: 'An account executive resume is about new business: new logos, quota, pipeline and closing. An account manager resume is about existing customers: renewals, expansion and retention. If you did both, split the bullets so each number is clearly new or existing revenue.',
    },
    {
      q: 'Which keywords matter most on an account executive resume?',
      a: 'Use the words in the post you are applying to. Across 14 live posts we read on 11 Dec 2026: closing (13), full sales cycle (12), pipeline (12), prospecting or outbound (11), a named CRM (10), quota (9), discovery (9), negotiation (8), forecasting (8) and territory (8).',
    },
    {
      q: 'Should I add a cover letter with my account executive resume?',
      a: 'Add one when the form allows it. Keep it to five or six lines: the role, your best quota number, a deal like theirs, and why their product. Our cover letter builder makes one in that shape.',
    },
  ],
  sample: {
    name: 'Ishaan Kapoor (sample)',
    headline: 'Account Executive, Mid-Market | B2B SaaS',
    contact: 'Gurugram · ishaan.kapoor@example.com · linkedin.com/in/example',
    summary:
      'Mid-market AE: 118% of quota in 2025 and 104% in 2024, 24 new logos at an average $28K ACV, full cycle from first call to signature.',
    experience: [
      {
        role: 'Account Executive, Mid-Market',
        org: 'Ledgerline Software (fictional)',
        dates: "Apr '24 – Present",
        bullets: [
          'Closed $680K new ARR in 2025 from 24 new logos (118% of a $575K quota); #2 of 11 AEs',
          'Cut average sales cycle from 78 to 55 days with a mutual action plan after every discovery call',
          'Forecast within ±6% in 7 of 8 quarters; stages and close dates updated weekly in Salesforce',
          'Won 6 competitive deals against the incumbent with a 2-week pilot and an agreed success test',
        ],
      },
      {
        role: 'Sales Development Representative',
        org: 'Ledgerline Software (fictional)',
        dates: "Jul '22 – Mar '24",
        bullets: [
          'Booked 214 qualified meetings in 2023 from calls, email and LinkedIn (112% of target)',
          'Closed 9 small deals worth ₹14L while covering an AE territory for one quarter',
        ],
      },
    ],
    skills: [
      'Full sales cycle',
      'Discovery and demo',
      'Negotiation',
      'Forecasting',
      'Salesforce',
      'HubSpot',
      'LinkedIn Sales Navigator',
    ],
    education: 'B.Com (Hons), Northfield College of Commerce (fictional), 2022',
  },
  docx: '/downloads/resume-templates/account-executive-resume-template.docx',
  image: {
    src: '/static/images/cv-samples/account-executive-resume-example.webp',
    width: 884,
    height: 955,
  },
  related: [
    {
      href: '/interview-questions/account-executive',
      title: 'Account Executive interview questions',
      body: 'What AE interviewers ask after they read your resume, with answers.',
    },
    {
      href: '/cold-call-practice',
      title: 'Practise a cold call',
      body: 'Many AE loops include a mock call. Run one before the real one.',
    },
    {
      href: '/salary-negotiation',
      title: 'Negotiate the offer',
      body: 'Base, variable and OTE: what to ask for and how to say it.',
    },
  ],
}

export default accountExecutive
