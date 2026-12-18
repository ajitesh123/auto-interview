/* What's new: a dated, one-line log of what shipped on the site.
   Source of truth: the git history of this repo (commit dates in IST). Add an entry only
   when something a visitor can use went live. No counts of users, no claims. Newest first. */

export type UpdateKind = 'tool' | 'lesson' | 'guide' | 'rebuilt' | 'role'
export type UpdateFor = 'jobs' | 'learn' | 'sales'

export type SiteUpdate = {
  date: string // YYYY-MM-DD, the day it went live
  kind: UpdateKind
  for: UpdateFor
  title: string
  href: string
  /** One line: what the visitor can now do. */
  body: string
}

export const KIND_LABEL: Record<UpdateKind, string> = {
  tool: 'New tool',
  lesson: 'New lesson',
  guide: 'Rewritten guide',
  rebuilt: 'Rebuilt',
  role: 'New role guide',
}

export const FOR_LABEL: Record<UpdateFor, string> = {
  jobs: 'Job seekers',
  learn: 'Learn AI',
  sales: 'Sales teams',
}

export const SITE_UPDATES: SiteUpdate[] = [
  {
    date: '2026-12-18',
    kind: 'role',
    for: 'jobs',
    title: 'Sales interview prep: SDR, BDR and Account Executive',
    href: '/sales',
    body: '30 questions candidates reported at Salesforce, HubSpot, Oracle, Gong, Google, BYJU’S and upGrad: sell me a pen, a mock cold call, why sales, objections, quota and a lost deal, with model answers, the rounds at each kind of company and pay ranges from AmbitionBox and the US Bureau of Labor Statistics.',
  },
  {
    date: '2026-12-18',
    kind: 'role',
    for: 'jobs',
    title: 'Product Analyst interview prep',
    href: '/product-analyst',
    body: '21 questions candidates reported at Google, District, NoBroker, magicpin, InCred and DeltaX: success metrics, north star, churn, A/B tests, SQL window functions and guesstimates, with model answers, three real interview loops and AmbitionBox pay at 17 Indian companies.',
  },
  {
    date: '2026-12-18',
    kind: 'role',
    for: 'jobs',
    title: 'Business Analyst interview prep',
    href: '/business-analyst',
    body: '34 questions candidates reported at Flipkart, Amazon, Deloitte, Accenture, KPMG, ZS and OYO: requirements and BRD vs SRS, SQL, GMV cases, guesstimates and puzzles, with model answers, IT BA vs analytics BA loops and first-level pay at 9 employers in India.',
  },
  {
    date: '2026-12-18',
    kind: 'role',
    for: 'jobs',
    title: 'Data Scientist interview prep',
    href: '/data-scientist',
    body: '41 questions candidates reported at Amazon, Flipkart, Swiggy, Meesho, Microsoft, Google and American Express, with model answers, the rounds by company type, first-level pay at 14 employers in India and a 7/14/30 day plan.',
  },
  {
    date: '2026-12-10',
    kind: 'role',
    for: 'jobs',
    title: 'Software Engineer interview prep',
    href: '/software-engineer',
    body: '40 questions candidates reported at Amazon, Google, Microsoft, Flipkart, Goldman Sachs and TCS, with model answers, the rounds by company type, entry-level pay at 20 employers in India and a 7/14/30 day plan.',
  },
  {
    date: '2026-12-09',
    kind: 'role',
    for: 'jobs',
    title: 'Data Analyst interview tips, round by round',
    href: '/data-analyst/interview-tips',
    body: 'Know every round before you walk in: online test, SQL and Excel, case, statistics, HR. 12 mapped loops (Amazon, Meta, Uber, Myntra, Deloitte, ZS), weak vs strong answers and a checklist for each round.',
  },
  {
    date: '2026-12-08',
    kind: 'role',
    for: 'jobs',
    title: 'Product Manager cover letter',
    href: '/product-manager/cover-letter',
    body: 'Write the PM letter that gets read: 3 samples (PM, APM fresher, engineer to PM), a before/after rewrite, a “Why us?” answer, 10 PM job posts checked, a letter checker and a Word template.',
  },
  {
    date: '2026-12-07',
    kind: 'role',
    for: 'jobs',
    title: 'Product Manager concepts + quiz',
    href: '/product-manager/concepts',
    body: 'The 20 ideas behind PM interview questions (design answers, north star and inputs, HEART, guardrails, funnel maths, metric drops, RICE, A/B test sample size, staged rollouts, PR/FAQ, AI evals), each with a worked example, the trap, and a 12-question quiz.',
  },
  {
    date: '2026-12-05',
    kind: 'role',
    for: 'jobs',
    title: 'Founder’s Office concepts + quiz',
    href: '/founders-office/concepts',
    body: 'The 17 ideas behind Founder’s Office questions (unit economics, CAC payback, runway, NRR, issue trees, guesstimates, RICE, OKRs, investor updates), each with a worked example, the trap, and a 12-question quiz.',
  },
  {
    date: '2026-12-04',
    kind: 'role',
    for: 'jobs',
    title: 'Founder’s Office cover letter',
    href: '/founders-office/cover-letter',
    body: 'Write the note a founder reads: 3 sample letters, a before/after rewrite, the founder email and form-question answers, 12 live job posts checked, a letter checker and a Word template.',
  },
  {
    date: '2026-12-02',
    kind: 'guide',
    for: 'sales',
    title: 'How to test a voice AI agent',
    href: '/blog/how-to-test-measure-ai-calling-audio-quality-latency-2026',
    body: 'Plan a voice agent test run: 13 scenarios with pass rules, how many clean test calls rule out a failure rate, what your own results prove, and 11 testing tools priced.',
  },
  {
    date: '2026-12-02',
    kind: 'tool',
    for: 'jobs',
    title: 'Guesstimate practice with real answers',
    href: '/guesstimate-practice',
    body: 'Build an estimate (ATMs, UPI payments, flights, petrol pumps and 5 more) from your own assumptions, check it against the published number, and see which assumption to question first.',
  },
  {
    date: '2026-12-01',
    kind: 'guide',
    for: 'sales',
    title: 'Best AI meeting assistants: 16 paid tools priced',
    href: '/blog/best-ai-meeting-assistant-tough-tongue-ai-2026',
    body: 'Enter your team size and needs (CRM sync, call coaching, no bot) to see each tool’s yearly cost, and what Zoom, Meet and Teams already include.',
  },
  {
    date: '2026-12-01',
    kind: 'role',
    for: 'jobs',
    title: 'Management consulting interview prep',
    href: '/management-consultant',
    body: 'Practise the firms’ own cases and the questions candidates report from MBB, Big 4, Kearney and ZS, with pay by firm and a one-page CV template.',
  },
  {
    date: '2026-11-30',
    kind: 'tool',
    for: 'jobs',
    title: 'Gratuity calculator',
    href: '/gratuity-calculator',
    body: 'Work out your gratuity under the Labour Code wage rule, the tax-free part, and get a claim email.',
  },
  {
    date: '2026-11-30',
    kind: 'guide',
    for: 'sales',
    title: 'What latency in voice AI means',
    href: '/blog/what-is-latency-in-voice-ai-why-conversations-feel-robotic-2026',
    body: 'Sourced delay targets for AI calls, a delay budget calculator and how to measure it from the caller side.',
  },
  {
    date: '2026-11-30',
    kind: 'rebuilt',
    for: 'jobs',
    title: 'Homepage',
    href: '/',
    body: 'The first screen now shows the question bank working: pick a role, see a real reported question and what a strong answer covers.',
  },
  {
    date: '2026-11-29',
    kind: 'lesson',
    for: 'learn',
    title: 'Quantization explained',
    href: '/learn-ai/quantization-explained',
    body: 'A "Will it fit?" calculator: which model sizes run on your laptop or GPU, and what you give up.',
  },
  {
    date: '2026-11-29',
    kind: 'guide',
    for: 'sales',
    title: 'Best voice AI for Hindi',
    href: '/blog/multilingual-ai-calling-indian-languages-2026',
    body: '14 platforms with rupee prices, independent accuracy numbers and a picker for your use case.',
  },
  {
    date: '2026-11-29',
    kind: 'rebuilt',
    for: 'jobs',
    title: 'Blog',
    href: '/blog',
    body: 'One index for both readers: interview and career guides, and sales and voice AI guides, each easy to find.',
  },
  {
    date: '2026-11-28',
    kind: 'tool',
    for: 'jobs',
    title: 'Cover letter builder',
    href: '/cover-letter',
    body: 'Write a cover letter part by part, in the right format for email, PDF or a Naukri box, with 10 checks.',
  },
  {
    date: '2026-11-28',
    kind: 'guide',
    for: 'sales',
    title: 'Cut SDR ramp time',
    href: '/blog/sales-onboarding-training-cut-sdr-ramp-time-ai-roleplay-2026',
    body: 'What a slow ramp costs in your numbers, with a ramp-cost and ramp-quota calculator.',
  },
  {
    date: '2026-11-27',
    kind: 'tool',
    for: 'jobs',
    title: 'Notice period calculator',
    href: '/notice-period-calculator',
    body: 'Your last working day, leave set-off, buyout cost for a joining date and when final pay is due.',
  },
  {
    date: '2026-11-27',
    kind: 'guide',
    for: 'sales',
    title: 'Best sales roleplay software',
    href: '/blog/best-sales-roleplay-software-platforms-2026',
    body: '21 AI roleplay tools with prices re-checked on their own pages.',
  },
  {
    date: '2026-11-27',
    kind: 'rebuilt',
    for: 'learn',
    title: 'Learn AI lessons',
    href: '/learn-ai',
    body: 'Every lesson gets an "In this lesson" rail that follows you down the page.',
  },
  {
    date: '2026-11-26',
    kind: 'tool',
    for: 'jobs',
    title: '"Why should we hire you?" builder',
    href: '/why-should-we-hire-you',
    body: 'Match the job post, prove it with a number, end on what you would do first. Timed, with 9 checks.',
  },
  {
    date: '2026-11-26',
    kind: 'guide',
    for: 'sales',
    title: 'AI SDR vs human SDR',
    href: '/blog/ai-sdr-vs-human-sdr-cost-performance-comparison-2026',
    body: 'Cost per held meeting from your own numbers, for an AI SDR, a human SDR and a mix.',
  },
  {
    date: '2026-11-25',
    kind: 'rebuilt',
    for: 'jobs',
    title: 'Find jobs',
    href: '/find-jobs',
    body: 'Type a role and city once and get searches on four job boards, built as you type.',
  },
  {
    date: '2026-11-25',
    kind: 'lesson',
    for: 'learn',
    title: 'Claude Code hooks and permissions',
    href: '/learn-ai/claude-code-hooks-permissions',
    body: 'How hooks and permission rules work, with a free settings.json tester.',
  },
  {
    date: '2026-11-25',
    kind: 'guide',
    for: 'sales',
    title: 'Sales training ROI',
    href: '/blog/ai-sales-roleplay-vs-traditional-sales-training-cost-roi-2026',
    body: 'AI roleplay vs classroom training on cost, with a calculator that uses your numbers.',
  },
  {
    date: '2026-11-24',
    kind: 'tool',
    for: 'jobs',
    title: 'ATS resume checker',
    href: '/ats-resume-checker',
    body: 'Drop a PDF or Word resume and see the text a parser reads, plus checks for columns, tables and headers.',
  },
  {
    date: '2026-11-24',
    kind: 'guide',
    for: 'sales',
    title: 'Best AI cold calling software',
    href: '/blog/best-ai-voice-agents-cold-calling-2026',
    body: '17 tools read on their own pages, sorted into AI agents, AI dialers and phone systems.',
  },
  {
    date: '2026-11-23',
    kind: 'tool',
    for: 'jobs',
    title: 'LinkedIn headline checker',
    href: '/linkedin-headline-checker',
    body: 'Paste your headline and get 10 checks: the 220-character limit, your role up front, skills, buzzwords.',
  },
  {
    date: '2026-11-23',
    kind: 'rebuilt',
    for: 'jobs',
    title: 'Interview questions',
    href: '/interview-questions',
    body: 'Behavioural and role question guides rebuilt, with model answers and a mock interview at the end.',
  },
  {
    date: '2026-11-23',
    kind: 'guide',
    for: 'sales',
    title: 'Is AI cold calling legal?',
    href: '/blog/ai-calling-compliance-guide-2026-fcc-tcpa-global-regulations',
    body: '37 rules for AI calls across 8 countries, with links to the rules themselves.',
  },
  {
    date: '2026-11-22',
    kind: 'tool',
    for: 'jobs',
    title: '"Tell me about yourself" builder',
    href: '/tell-me-about-yourself',
    body: 'Your opening answer in three parts, timed out loud, with 8 checks and a 30-second version.',
  },
  {
    date: '2026-11-22',
    kind: 'guide',
    for: 'sales',
    title: 'Sales coaching tools',
    href: '/blog/top-5-sales-coaching-tools-sales-managers-2026',
    body: '15 coaching tools compared on what each does, for sales managers choosing one.',
  },
  {
    date: '2026-11-21',
    kind: 'lesson',
    for: 'learn',
    title: 'CLAUDE.md and AGENTS.md',
    href: '/learn-ai/claude-md-agents-md',
    body: 'How to write instruction files for coding agents, and which file each agent reads.',
  },
  {
    date: '2026-11-21',
    kind: 'guide',
    for: 'sales',
    title: 'What AI calling really costs',
    href: '/blog/ai-calling-pricing-breakdown-what-it-really-costs-2026',
    body: '16 AI voice agent platforms priced from their own pricing pages.',
  },
  {
    date: '2026-11-20',
    kind: 'tool',
    for: 'jobs',
    title: 'Interview prep plan',
    href: '/interview-prep-plan',
    body: 'A day-by-day plan from your interview date, rounds and free time, with a calendar file.',
  },
  {
    date: '2026-11-19',
    kind: 'tool',
    for: 'jobs',
    title: 'Salary negotiation scripts',
    href: '/salary-negotiation',
    body: 'A counter email, call script and replies to "this is our max budget", built from your offer.',
  },
  {
    date: '2026-11-19',
    kind: 'guide',
    for: 'sales',
    title: 'Objection handling roleplay',
    href: '/blog/ai-roleplay-objection-handling-scripts-scenarios-results-2026',
    body: '20 objection cards with scripts you can practise out loud.',
  },
  {
    date: '2026-11-18',
    kind: 'tool',
    for: 'jobs',
    title: 'Referral message builder',
    href: '/referral-message',
    body: 'A LinkedIn note, message, email and follow-up to ask for a referral, with 8 checks.',
  },
  {
    date: '2026-11-17',
    kind: 'lesson',
    for: 'learn',
    title: 'AI product management',
    href: '/learn-ai/ai-product-management',
    body: 'Spec, cost and ship an AI feature, worked through one example from idea to launch.',
  },
  {
    date: '2026-11-17',
    kind: 'rebuilt',
    for: 'jobs',
    title: 'CV templates',
    href: '/cv-templates',
    body: 'One-page Word CV templates for 10 roles, plus a Harvard-style one, in the plain format recruiters read.',
  },
  {
    date: '2026-11-16',
    kind: 'tool',
    for: 'jobs',
    title: 'STAR answer builder',
    href: '/star-method',
    body: 'Write a "tell me about a time" story and see how long it runs out loud, with 8 checks.',
  },
  {
    date: '2026-11-16',
    kind: 'guide',
    for: 'jobs',
    title: 'Best ATS resume checkers',
    href: '/blog/best-ats-resume-checker-2025',
    body: '11 checkers read on their own pages, with 3-month costs and what real ATS software does.',
  },
  {
    date: '2026-11-15',
    kind: 'tool',
    for: 'jobs',
    title: 'Job offer comparison',
    href: '/job-offer-comparison',
    body: 'Two or three offers side by side on real money: bonus clawback, ESOPs, rent.',
  },
  {
    date: '2026-11-14',
    kind: 'tool',
    for: 'jobs',
    title: 'Resume keyword checker',
    href: '/resume-keyword-checker',
    body: 'Paste a job post and your resume (CV) and see which skills it asks for that you never mention.',
  },
]

/** Updates grouped by day, newest first. */
export function updatesByDay(list: SiteUpdate[] = SITE_UPDATES) {
  const days = new Map<string, SiteUpdate[]>()
  for (const u of list) days.set(u.date, [...(days.get(u.date) ?? []), u])
  return [...days.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1))
}

export function formatUpdateDate(d: string) {
  return new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export const LATEST_UPDATE = SITE_UPDATES.reduce((m, u) => (u.date > m ? u.date : m), '')
