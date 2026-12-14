import type { CvDeep } from './types'

// Keyword scan: 14 Business Analyst posts opened on 14 Dec 2026 (8 India, 6 US).
// Counts = number of posts that mention the term (or an obvious variant) in the job text.
// Raw scan: docs/research/cv-scans/2026-12-14-business-analyst.md
const businessAnalyst: CvDeep = {
  updated: '14 Dec 2026',
  lastmod: '2026-12-14',
  answer:
    'A Business Analyst resume should prove you can turn a messy business need into requirements a team can build and test: the requirements you gathered and from whom, the documents and user stories you wrote, the testing you ran, and what changed for the business. In the 14 live Business Analyst posts we read on 14 Dec 2026, requirements gathering appeared in 13 and a named industry (banking, finance, healthcare or insurance) in 12, while JIRA appeared in only 2 and Power BI in 3, so lead with your domain and your requirements work, not a list of tools.',
  firstSkim: [
    {
      tag: 'First line',
      title: 'Your domain, in the headline',
      body: '12 of 14 posts named an industry: banking, finance, healthcare or insurance. Put yours first: "Business Analyst | Retail banking | Payments and onboarding".',
    },
    {
      tag: 'Next',
      title: 'Requirements you gathered, and from whom',
      body: 'Requirements gathering was in 13 posts and stakeholders in 12. Say how many stakeholders or teams, which workshops you ran, and what you produced (BRD, FRD, user stories).',
    },
    {
      tag: 'Then',
      title: 'Testing and delivery',
      body: '11 posts asked for some testing work (UAT, test scenarios, QA support) and 9 for Agile or Scrum. Show a release you took through UAT, with the defects found before go-live.',
    },
    {
      tag: 'Last',
      title: 'The business result',
      body: '9 posts asked for process improvement. End each role with what changed: hours saved, turnaround time, errors cut, revenue or cost, in ₹ or $.',
    },
  ],
  scan: {
    date: '14 Dec 2026',
    n: 14,
    split:
      '8 in India (Mumbai, Pune, Bengaluru, Noida, Hyderabad, Chennai: IT services, banks and product firms) and 6 in the US',
    method:
      'We opened each post and checked whether it mentions the term or a close variant (requirements gathering / elicitation, BRD / FRD / specifications, and so on). A count is the number of posts, not the number of times a word appears. Posts that were filled or closed, past their closing date, or older than a year with no sign they were open were left out; for some pages our reader served a saved copy, and we kept a post only when it showed no closed notice.',
    terms: [
      { term: 'Communication skills', count: 14 },
      { term: 'Requirements gathering / elicitation', count: 13 },
      { term: 'Stakeholders', count: 12 },
      { term: 'Documentation (BRD, FRD, specs)', count: 12 },
      {
        term: 'An industry named',
        count: 12,
        note: 'Banking, finance, healthcare or insurance.',
      },
      { term: 'Problem solving', count: 11 },
      {
        term: 'Testing (UAT, test scenarios, QA support)',
        count: 11,
        note: 'UAT by name in 3 (Citi, Luxoft Noida, Citizens).',
      },
      { term: 'Working with IT / cross-functional teams', count: 11 },
      { term: 'Agile / Scrum', count: 9 },
      { term: 'Process improvement', count: 9 },
      { term: 'User stories / acceptance criteria', count: 7 },
      { term: 'Data analysis', count: 7 },
      { term: 'Product owner / backlog', count: 7 },
      { term: "Bachelor's degree", count: 7 },
      { term: 'Reporting', count: 7 },
      { term: 'Process mapping / flows', count: 6 },
      { term: 'Presentations', count: 6 },
      { term: 'SQL', count: 5 },
      {
        term: 'AI or automation',
        count: 5,
        note: 'AI by name in 3 (Backbase, Citizens, UnitedHealth Group); automation in 2.',
      },
      { term: 'SDLC / project lifecycle', count: 5 },
      { term: 'Excel', count: 4, note: '7 if "Microsoft Office" or Google Sheets count.' },
      { term: 'Power BI', count: 3 },
      { term: 'APIs / integration', count: 3 },
      { term: 'JIRA', count: 2 },
      { term: 'Tableau', count: 2 },
      { term: 'Gap analysis', count: 2 },
      { term: 'MBA', count: 2 },
      { term: 'Certification (CBAP or similar)', count: 2, note: 'Both say "preferred".' },
    ],
    rare: 'Python, Confluence, wireframes and change management appeared in one post each. BPMN, Visio, Figma and Balsamiq appeared in none, and CBAP was named once, as preferred. Tools matter less than you think: put them inside a bullet only if you used them.',
    posts: [
      {
        company: 'Kroll',
        title: 'Business Analyst',
        location: 'Mumbai',
        url: 'https://careers.kroll.com/job/mumbai/business-analyst/21011374',
        asks: '7+ years of experience',
      },
      {
        company: 'HCLTech',
        title: 'Agile Business Analyst',
        location: 'Mumbai',
        url: 'https://careers.hcltech.com/job/Agile-Business-Analyst/1360166355/',
        asks: '3–5 years',
      },
      {
        company: 'GlobalLogic',
        title: 'Business Analyst (3 yrs exp)',
        location: 'Pune (hybrid)',
        url: 'https://www.globallogic.com/careers/business-analyst-3-yrs-exp-irc296075/',
        asks: '3–5 years',
      },
      {
        company: 'Citi',
        title: 'Digital Business Analyst',
        location: 'Pune and Chennai',
        url: 'https://jobs.citi.com/job/pune/digital-business-analyst/287/86580708560',
        asks: '6 years of experience as a Business Analyst',
      },
      {
        company: 'Luxoft',
        title: 'Business Analyst',
        location: 'Bengaluru',
        url: 'https://career.luxoft.com/jobs/business-analyst-22463',
        asks: 'Years not stated (listed as senior)',
      },
      {
        company: 'Luxoft',
        title: 'Business Analyst',
        location: 'Noida',
        url: 'https://career.luxoft.com/jobs/business-analyst-25728',
        asks: '4+ years of experience',
      },
      {
        company: 'Backbase',
        title: 'Business Analyst',
        location: 'Hyderabad',
        url: 'https://www.backbase.com/careers/jobs/8020526-business-analyst',
        asks: '3–7 years in a similar role',
      },
      {
        company: 'Expleo',
        title: 'Senior Business Analyst',
        location: 'Chennai (remote)',
        url: 'https://expleo-jobs-in-en.icims.com/jobs/52502/senior-business-analyst/job',
        asks: '8 to 10 years with direct client interaction',
      },
      {
        company: 'EY',
        title: 'Business Analyst, Banking Platforms (Staff)',
        location: 'Charlotte, NC',
        url: 'https://careers.ey.com/ey/job/Charlotte-SDC-Business-Analyst%2C-Banking-Platforms-StaffAnalyst-Charlotte-NC-28202/1440282633/',
        asks: 'At least 1 year of experience',
      },
      {
        company: 'EY',
        title: 'Senior Business Analyst, Banking Platforms',
        location: 'Charlotte, NC',
        url: 'https://careers.ey.com/ey/job/Charlotte-SDC-Senior-Business-Analyst,-Banking-Platforms-Charlotte-NC-28202/1440283833/',
        asks: 'At least 3 years',
      },
      {
        company: 'Citizens',
        title: 'Business Analyst, Commercial Bank Product',
        location: 'Charlotte, NC',
        url: 'https://jobs.citizensbank.com/job/charlotte/business-analyst-commercial-bank-product-organization/288/97514752928',
        asks: '3 to 4 years of business analysis',
      },
      {
        company: 'Symplr',
        title: 'Senior Business Analyst (Commercial / Finance / Legal)',
        location: 'US (city not stated)',
        url: 'https://careers-symplr.icims.com/jobs/2394/senior-business-analyst-%28commercial-finance-legal%29/job',
        asks: '5+ years of business systems analysis',
      },
      {
        company: 'UnitedHealth Group',
        title: 'Business Analyst',
        location: 'San Antonio, TX',
        url: 'https://careers.unitedhealthgroup.com/job/san-antonio/business-analyst/34088/96621115264',
        asks: '1+ years in business or marketing',
      },
      {
        company: 'UnitedHealth Group',
        title: 'Business Analyst Consultant, AI Transformation',
        location: 'Eden Prairie, MN',
        url: 'https://careers.unitedhealthgroup.com/job/eden-prairie/business-analyst-consultant-ai-transformation/34088/95394092304',
        asks: '5+ years in healthcare payer operations',
      },
    ],
    years:
      "India posts asked for more years than the US ones: the stated ranges run from 3–5 years (HCLTech, GlobalLogic) to 8–10 years (Expleo), and none was an entry role. US posts started lower: EY asked for at least 1 year, UnitedHealth Group for 1+ years. A bachelor's degree was named in 7 posts and an MBA in only 2. None of the 8 India posts stated pay; 5 of the 6 US posts did.",
    stated: [
      {
        label: 'US, 1+ year',
        value: '$55,400–$113,000 base (most US offices)',
        source: 'EY, Business Analyst (Staff)',
        url: 'https://careers.ey.com/ey/job/Charlotte-SDC-Business-Analyst%2C-Banking-Platforms-StaffAnalyst-Charlotte-NC-28202/1440282633/',
      },
      {
        label: 'US, 1+ year',
        value: '$72,800–$130,000 a year',
        source: 'UnitedHealth Group, San Antonio',
        url: 'https://careers.unitedhealthgroup.com/job/san-antonio/business-analyst/34088/96621115264',
      },
      {
        label: 'US, 3+ years',
        value: '$67,000–$136,800 base (all other US offices)',
        source: 'EY, Senior Business Analyst',
        url: 'https://careers.ey.com/ey/job/Charlotte-SDC-Senior-Business-Analyst,-Banking-Platforms-Charlotte-NC-28202/1440283833/',
      },
      {
        label: 'US senior, 5+ years',
        value: '$110,000–$130,000 a year',
        source: 'Symplr, Senior Business Analyst',
        url: 'https://careers-symplr.icims.com/jobs/2394/senior-business-analyst-%28commercial-finance-legal%29/job',
      },
      {
        label: 'US, 5+ years (AI work)',
        value: '$91,700–$163,700 a year',
        source: 'UnitedHealth Group, Eden Prairie',
        url: 'https://careers.unitedhealthgroup.com/job/eden-prairie/business-analyst-consultant-ai-transformation/34088/95394092304',
      },
    ],
  },
  levels: [
    {
      id: 'fresher',
      label: 'Fresher / switching in',
      who: '0–2 years, first BA role',
      headline: 'Associate Business Analyst | Banking operations | Requirements, process maps, SQL',
      summary:
        'Graduate with [1.5] years in a bank operations team, where I wrote the requirements for [2] workflow changes and tested them before release. Moving into a business analyst role with a domain I already know: [retail lending operations].',
      bullets: [
        'Mapped the [loan document check] process across [3] teams; found [4] hand-offs that added [2] days; [2] removed in the next release',
        'Wrote [18] user stories with acceptance criteria for a [document upload] change; [16] accepted in the first sprint review',
        'Ran [3] rounds of UAT with [6] operations users; logged [27] defects before go-live, [0] severity-1 defects after',
        'Built a weekly SQL and Excel report on [pending applications]; the team lead uses it to assign work each Monday',
      ],
      skills:
        'Requirements gathering · User stories · Process mapping · UAT · SQL (basic) · Excel · Retail lending operations',
    },
    {
      id: 'mid',
      label: 'Business analyst',
      who: '3–6 years, owns requirements for a product or platform',
      headline: 'Business Analyst | Payments platform | Requirements, Agile delivery, UAT',
      summary:
        'Business analyst with [5] years in banking technology, [3] of them on a [corporate payments] platform: run discovery with [operations, compliance and product], write the BRD and user stories, and own UAT sign-off for [2] releases a quarter.',
      bullets: [
        'Led requirements for [bulk payment upload] with [12] stakeholders across [operations, compliance, IT]; BRD signed off in [3] weeks',
        'Wrote and groomed [140] user stories over [6] sprints as proxy product owner; [92]% accepted without rework',
        'Owned UAT for [4] releases: [210] test scenarios, [61] defects found before go-live; production incidents in the first month down from [9] to [2]',
        'Found through data analysis that [38]% of payment rejections came from [2] input fields; validation fix cut rejected value by [₹4.2 Cr] a month',
      ],
      skills:
        'Requirements elicitation · BRD / FRD · User stories · Agile / Scrum · UAT · SQL · Payments domain',
    },
    {
      id: 'senior',
      label: 'Senior BA / lead',
      who: '7+ years, leads analysis for a programme',
      headline: 'Senior Business Analyst | Core banking change | Programme-level requirements',
      summary:
        "Senior business analyst with [9] years across an IT services firm and a bank: lead analysis for a [₹60 Cr] [core banking migration], with [3] analysts, [20+] business stakeholders and the client's product owners.",
      bullets: [
        'Lead [3] analysts on a [₹60 Cr] [core banking migration]; [1,400] requirements traced from BRD to test case',
        'Ran a gap analysis of [11] products between the old and new platforms; [37] gaps closed before cut-over, [4] agreed as workarounds',
        'Set up the requirements process (templates, review gates, traceability) now used by [5] programmes',
        'Present scope and change requests to the client steering group each month; [22] change requests decided in [2025]',
      ],
      skills:
        'Programme analysis · Gap analysis · Traceability · Stakeholder management · Change requests · Core banking · Team lead',
    },
  ],
  bulletBank: [
    {
      area: 'Requirements and documents',
      bullets: [
        'Ran [X] discovery workshops with [X] stakeholders from [teams]; BRD signed off in [X] weeks',
        'Wrote [X] user stories with acceptance criteria for [feature]; [X]% accepted without rework',
        'Traced [X] requirements from BRD to test case for [release / programme]',
      ],
    },
    {
      area: 'Process and analysis',
      bullets: [
        'Mapped the [process] across [X] teams; removed [X] steps, turnaround down from [X] to [X] days',
        'Found through [SQL / data analysis] that [X]% of [errors / delays] came from [cause]; fix saved [₹ / $X] or [X] hours a month',
        'Ran a gap analysis of [X] [products / processes] between [old] and [new]; [X] gaps closed before go-live',
      ],
    },
    {
      area: 'Testing and delivery',
      bullets: [
        'Owned UAT for [X] releases: [X] scenarios, [X] defects found before go-live',
        'Acted as proxy product owner for [X] sprints; backlog of [X] stories kept ready [X] sprints ahead',
        'Cut post-release incidents from [X] to [X] by adding [review step / test scenarios]',
      ],
    },
    {
      area: 'Stakeholders and results',
      bullets: [
        'Present [scope / status / change requests] to [steering group / business head] every [period]',
        'Moved [X] manual reports to [Power BI / a dashboard]; [X] hours a month saved for [team]',
        'Partnered [team] on [AI / automation] use case; [result] in [X] months',
      ],
    },
  ],
  mistakes: [
    {
      mistake: 'A tools wall at the top ("JIRA, Confluence, Visio, BPMN, Tableau, Power BI").',
      fix: 'In the 14 posts we read, JIRA appeared in 2, Confluence in 1, BPMN and Visio in none. Lead with requirements, stakeholders and your domain; put a tool inside a bullet only where it produced something.',
    },
    {
      mistake: 'No industry anywhere on the page.',
      fix: '12 of 14 posts named an industry. Put yours in the headline and the first bullet of each role: banking, payments, insurance, healthcare, retail.',
    },
    {
      mistake: 'Duties copied from a job description ("responsible for gathering requirements").',
      fix: 'Say how many stakeholders, what you wrote, and what shipped, for example: "12 stakeholders, BRD signed off in 3 weeks, 140 stories".',
    },
    {
      mistake: 'Leaving out testing because "QA did that".',
      fix: '11 of 14 posts asked for some testing work. If you wrote scenarios, ran UAT or signed off a release, say so with the defect count.',
    },
    {
      mistake: 'No business result.',
      fix: 'End each role with what changed: turnaround time, errors, hours saved, money in ₹ or $. Process improvement was in 9 posts.',
    },
  ],
  check: {
    q: 'In the 14 live Business Analyst posts we read on 14 Dec 2026, which of these appeared in the most posts?',
    options: [
      'JIRA',
      'A named industry (banking, healthcare, insurance)',
      'Power BI',
      'CBAP certification',
    ],
    answer: 1,
    why: 'An industry was named in 12 of 14 posts. Power BI was in 3, JIRA in 2 and CBAP in 1 (as preferred). Show your domain before your tools.',
  },
  faqs: [
    {
      q: 'What should a business analyst put on their resume?',
      a: 'Your industry, the requirements you gathered and from whom, the documents and user stories you wrote, the testing you ran, and what changed for the business. In the 14 posts we read on 14 Dec 2026, communication appeared in all 14, requirements gathering in 13, and stakeholders, documentation and a named industry in 12 each.',
    },
    {
      q: 'How do I write a business analyst resume with no experience?',
      a: 'Use the analysis you have already done in another role: an operations, support or testing job where you mapped a process, wrote down what users needed, or checked a release. Name the domain you know, add one or two numbers, and keep it to one page. Note that none of the India posts we read was an entry role (the lowest stated range was 3–5 years), while two US posts asked for 1 year, so use operations, QA or support work in the same domain as your way in.',
    },
    {
      q: 'Which keywords matter most on a business analyst resume?',
      a: 'Use the words in the post you are applying to. Across the 14 live posts we read: requirements gathering (13), stakeholders (12), documentation such as BRD and FRD (12), problem solving (11), testing (11), Agile or Scrum (9), process improvement (9), user stories (7) and data analysis (7).',
    },
    {
      q: 'Do I need SQL, Power BI or JIRA on a business analyst resume?',
      a: 'Only if you used them for real work, inside a bullet. In our scan SQL was in 5 of 14 posts, Power BI in 3, JIRA and Tableau in 2 each. They help for data-heavy BA roles, but requirements, stakeholders and the domain came up far more often.',
    },
    {
      q: 'Is CBAP or an MBA needed for a business analyst job?',
      a: "Rarely, going by the posts. A certification was named in 2 of 14 posts, both as preferred, and an MBA in 2. A bachelor's degree was named in 7. Put a certification in your skills line if you have it; do not delay applying to get one.",
    },
    {
      q: 'How long should a business analyst resume be?',
      a: 'One page for under about eight years of experience, two at most for senior or lead roles. Readers look for your domain, your requirements work and a result, so short bullets with numbers beat long project descriptions.',
    },
    {
      q: 'What is the difference between a business analyst and a data analyst resume?',
      a: 'A business analyst resume is about requirements: what the business needs, written so a team can build and test it. A data analyst resume is about analysis: queries, dashboards and the decisions they changed. In our BA scan, requirements were in 13 posts and SQL in 5. For data roles, see the Data Analyst hub linked below.',
    },
  ],
  sample: {
    name: 'Kavya Menon (sample)',
    headline: 'Business Analyst | Payments platform',
    contact: 'Pune · kavya.menon@example.com · linkedin.com/in/example',
    summary:
      'Business analyst with 5 years in banking technology: runs discovery with operations, compliance and product, writes the BRD and user stories, and owns UAT sign-off for 2 releases a quarter.',
    experience: [
      {
        role: 'Business Analyst',
        org: 'Clearwater Bank Technology (fictional)',
        dates: "Apr '23 – Present",
        bullets: [
          'Led requirements for bulk payment upload with 12 stakeholders across operations, compliance and IT; BRD signed off in 3 weeks',
          'Wrote and groomed 140 user stories over 6 sprints as proxy product owner; 92% accepted without rework',
          'Owned UAT for 4 releases: 210 scenarios, 61 defects found before go-live; first-month incidents down from 9 to 2',
          'Found 38% of payment rejections came from 2 input fields; the validation fix cut rejected value by ₹4.2 Cr a month',
        ],
      },
      {
        role: 'Associate Business Analyst',
        org: 'Northbridge IT Services (fictional)',
        dates: "Jul '21 – Mar '23",
        bullets: [
          'Mapped the loan document check across 3 teams; 2 of 4 slow hand-offs removed in the next release',
          'Ran 3 rounds of UAT with 6 operations users; 27 defects logged before go-live',
        ],
      },
    ],
    skills: [
      'Requirements elicitation',
      'BRD / FRD',
      'User stories',
      'Agile / Scrum',
      'UAT',
      'SQL',
      'Payments',
    ],
    education:
      'B.Tech, Information Technology, Westfield Institute of Engineering (fictional), 2021',
  },
  statedTitle: 'Pay the posts state (US posts only; no India post stated pay)',
  ctaWhy: 'Walk me through how you gathered requirements on your last project.',
  docx: '/downloads/resume-templates/business-analyst-resume-template.docx',
  related: [
    {
      href: '/interview-questions/business-analyst',
      title: 'Business Analyst interview questions',
      body: 'Requirements, stakeholder and case questions, with answers.',
    },
    {
      href: '/data-analyst',
      title: 'Data Analyst hub',
      body: 'Leaning towards SQL and dashboards? Questions, pay and a full kit for data roles.',
    },
    {
      href: '/salary-negotiation',
      title: 'Negotiate the offer',
      body: 'Fixed, variable and joining bonus: what to ask for and how to say it.',
    },
  ],
}

export default businessAnalyst
