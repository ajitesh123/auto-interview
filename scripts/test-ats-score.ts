/**
 * Regression checks for the ATS resume score (data/atsFileCheck/score.ts). Run: npx tsx scripts/test-ats-score.ts
 * These are properties the score must always keep, so a rule change cannot quietly hurt candidates:
 * stronger lines never score lower, a file problem never raises the score, scores do not cluster.
 */
import { scoreBuiltResume } from '../data/atsFileCheck/builderScore'
import { coachBullet } from '../data/atsFileCheck/score'
import { findMisspellings } from '../data/atsFileCheck/misspellings'
import { contentChecks, lineFeedback, scoreOf } from '../data/atsFileCheck/score'
import { fileCheckLine, fixesChecklist, matchOf, matchRole } from '../data/atsFileCheck/match'
import { COMMON_ROLE_IDS, ROLES, rolePickerGroups } from '../data/atsFileCheck/roles'
import { stripLabel, looksLikeResume } from '../data/atsFileCheck/score'
import { SAMPLES } from '../data/keywordChecker/samples'
import { cvRoleToResumeData, findSampleText, isPlaceholder } from '../lib/cvPrefill'

const mk = (t: string) =>
  ({
    kind: 'pdf',
    fileName: 'x',
    bytes: 1,
    streamText: t,
    rowText: t,
    lines: t.split('\n').map((x, i) => ({ text: x, page: 1, y: -i })),
    pages: 1,
    password: false,
    emptyPages: [],
    columnPages: [],
    images: 0,
    tables: 0,
    textBoxes: { count: 0, text: '' },
    headerFooter: { text: '', contact: [] },
    docxColumns: 0,
    docxSections: 0,
    docxColumnSections: 0,
  }) as never

const head =
  'Ananya Rao ananya@example.com +91 98765 43210 linkedin.com/in/ananya\nExperience 2022 2024\n'
const pad =
  '\nEducation B.Com Ridgeview College\nSkills Excel SQL Power BI forecasting budgeting variance analysis modelling\n'
const strong = [
  'Built the FY27 budget model from 9 department inputs and cut the cycle from 8 to 5 weeks',
  'Reduced month-end close for 6 entities from 9 to 6 working days using Power Query',
  'Led variance reviews that found 9.6 crore of yearly cloud spend above plan',
  'Presented the monthly KPI pack to the CFO and 5 department heads every month',
  'Automated 14 recurring reports and saved the team 22 hours every single month',
  'Negotiated vendor contracts worth 3 crore and lowered yearly cost by 11 percent',
]
const mid = [
  'Prepared monthly reports for the finance team and shared them with managers',
  'Managed vendor payments and followed up with the accounts team on pending items',
  'Created dashboards for the sales team to track their weekly performance numbers',
  'Supported the audit team during the yearly audit and collected required documents',
  'Handled customer escalations and coordinated with the operations team for closure',
  'Trained 4 new joiners on the reporting process and the tools used by the team',
]
const weak = [
  'Responsible for handling customer queries and helping the team with daily tasks',
  'Worked on various projects for the marketing team and helped my manager with things',
  'I am a hard-working team player and quick learner who is passionate about my work',
  'Responsible for making presentations and attending meetings with clients and others',
  'Helped in organising events and was involved in many activities of the college',
  'I have good communication skills and I am a self-motivated and dynamic person',
]
const text = (l: string[]) =>
  head + l.map((x) => '• ' + x).join('\n') + pad + l.map((x) => '• ' + x).join('\n')
const ids = [
  'text',
  'columns',
  'contact',
  'headings',
  'type',
  'tables',
  'boxes',
  'header',
  'glyphs',
  'images',
  'size',
  'pages',
]
const file = (over: Record<string, string> = {}) =>
  ids.map((id) => ({ id, status: over[id] ?? 'pass', label: id, detail: '', sources: [] })) as never
const S = (l: string[], over = {}, jd?: string) => {
  const ex = mk(text(l))
  return scoreOf(file(over), contentChecks(ex), jd ? matchOf(jd, text(l)) : null)
}

let failed = 0
const ok = (name: string, cond: boolean, extra = '') => {
  if (!cond) failed++
  console.log(cond ? 'ok  ' : 'FAIL', name, extra)
}

const a = S(strong).total,
  b = S(mid).total,
  c = S(weak).total
ok('strong > mid > weak lines', a > b && b > c, `${a} ${b} ${c}`)
ok('strong lines in a clean file score 90+', a >= 90, String(a))
ok('weak lines in a clean file score under 65', c < 65, String(c))
ok(
  'two columns lowers the score',
  S(strong, { columns: 'fail' }).total < a,
  String(S(strong, { columns: 'fail' }).total)
)
ok(
  'unreadable text scores under 45',
  S(strong, { text: 'fail' }).total < 45,
  String(S(strong, { text: 'fail' }).total)
)
ok(
  'a warning costs less than a failure',
  S(strong, { tables: 'warn' }).total > S(strong, { tables: 'fail' }).total
)

// replacing weak lines with strong ones, one at a time, never lowers the score
let prev = -1,
  mono = true
const steps: number[] = []
for (let i = 0; i <= 6; i++) {
  const t = S([...strong.slice(0, i), ...weak.slice(i)]).total
  steps.push(t)
  if (t < prev) mono = false
  prev = t
}
ok('each weak line replaced by a strong one never lowers the score', mono, steps.join(' '))
ok(
  'scores spread out (at least 5 different values over 7 steps)',
  new Set(steps).size >= 5,
  steps.join(' ')
)

const all = [
  S(strong),
  S(mid),
  S(weak),
  S(strong, { columns: 'fail' }),
  S(mid, { columns: 'fail', boxes: 'fail' }),
  S(weak, { columns: 'fail', tables: 'fail' }),
  S(strong, { tables: 'warn', header: 'warn' }),
  S(mid, { header: 'fail' }),
].map((x) => x.total)
ok('no clustering across 8 different resumes', new Set(all).size >= 7, all.join(' '))

const fb = lineFeedback(mk(text([...strong.slice(0, 3), ...weak.slice(0, 3)])))
ok(
  'line feedback finds strong lines and lines to rewrite',
  fb.strong.length >= 2 && fb.rewrite.length >= 2
)
ok(
  'top fix for weak lines is about numbers or action words',
  ['numbers', 'verbs'].includes(S(weak).fixes[0]?.id),
  S(weak).fixes[0]?.id
)

const jd = SAMPLES[0].jd
const withJd = S(strong, {}, jd)
ok(
  'a job post adds a Job match part',
  withJd.pillars.find((p) => p.id === 'match')?.score !== null,
  String(withJd.pillars.find((p) => p.id === 'match')?.score)
)
const own = scoreOf(file(), contentChecks(mk(SAMPLES[0].resume)), matchOf(jd, SAMPLES[0].resume))
const other = scoreOf(
  file(),
  contentChecks(mk(SAMPLES[0].resume)),
  matchOf(SAMPLES[1].jd, SAMPLES[0].resume)
)
ok(
  'a resume matches its own job post better than another role’s',
  (own.pillars[1].score ?? 0) > (other.pillars[1].score ?? 0),
  `${own.pillars[1].score} vs ${other.pillars[1].score}`
)

// target role (no job post)
const pmText =
  'Product Manager. Built the product roadmap, ran 12 A/B tests, wrote SQL, led user research, set KPIs, prioritized the backlog, wrote PRDs, launched with go-to-market, managed stakeholders in Agile sprints with Jira.'
const pmRole = matchRole('product-manager', pmText)!
const pmAsEng = matchRole('software-engineer', pmText)!
ok('a PM resume covers the PM role list', pmRole.coverage >= 90, String(pmRole.coverage))
ok(
  'the same resume matches PM far better than Software Engineer',
  pmRole.coverage - pmAsEng.coverage >= 40,
  `${pmRole.coverage} vs ${pmAsEng.coverage}`
)
ok(
  'a role list weighs less than a real job post',
  scoreOf(file(), contentChecks(mk(pmText)), pmAsEng).weights.match === 20
)
ok(
  'every role has 12 to 14 terms and a unique id',
  ROLES.every((r) => r.terms.length >= 12 && r.terms.length <= 14) &&
    new Set(ROLES.map((r) => r.id)).size === ROLES.length
)
ok(
  'short words do not match inside longer ones (Go vs Google and go-to-market)',
  matchRole(
    'software-engineer',
    'Used Google Docs in California for categories and a go-to-market plan'
  )!.matched.length === 0
)
ok(
  'a side label before a bullet is removed',
  stripLabel('GenAI Adoption - Secured 2 RFP wins exceeding $500K by leveraging AI') ===
    'Secured 2 RFP wins exceeding $500K by leveraging AI'
)
ok(
  'a dash inside a normal sentence is kept',
  stripLabel('Gold Medal in ResoVista – A Vidarbha level scholarship examination').startsWith(
    'Gold'
  )
)
ok(
  'no contact and no headings is not a resume',
  !looksLikeResume([
    { id: 'text', status: 'pass' },
    { id: 'contact', status: 'fail' },
    { id: 'headings', status: 'fail' },
  ] as never)
)

// spelling
const withTypos = contentChecks(
  mk(pmText + ' Improved teh managment proccess and recieved an award for the team this year.')
)
const noTypos = contentChecks(
  mk(
    pmText +
      ' Organised a Kubernetes programme at Razorpay with Rahul Umare and optimised colour modelling.'
  )
)
ok('common misspellings are caught', withTypos.find((c) => c.id === 'spelling')?.status === 'fail')
ok(
  'names, tools and British spellings are not flagged',
  noTypos.find((c) => c.id === 'spelling')?.status === 'pass'
)

// the 34 target roles (25 Dec 2026): each new list must fit a plain resume for that role
const ROLE_SAMPLES: Record<string, { text: string; far: string }> = {
  'ui-ux-designer': {
    far: 'accountant',
    text: 'UX Designer. Designed wireframes and prototypes in Figma for a mobile app, ran usability testing with 14 users, led user research, mapped user flows, built personas, extended the design system, improved accessibility to WCAG AA and handled developer handoff.',
  },
  'project-manager': {
    far: 'graphic-designer',
    text: 'Project Manager, PMP. Owned the project plan, timeline and milestones for a 2 crore budget, ran risk management with a risk register, managed stakeholders and vendors, led a team of 12 in Agile sprints using Jira, handled resource allocation and change requests, and delivered go-live on schedule.',
  },
  'hr-recruiter': {
    far: 'devops-engineer',
    text: 'Talent Acquisition Specialist. Handled recruitment for 60 roles, sourced on Naukri and LinkedIn Recruiter, screened and shortlisted candidates in Greenhouse, ran onboarding, payroll inputs in Darwinbox, appraisals, employee engagement surveys, campus hiring and labour law compliance, and cut time to hire from 41 to 28 days.',
  },
  'devops-engineer': {
    far: 'teacher',
    text: 'DevOps Engineer. Ran AWS infrastructure with Terraform and Ansible, deployed Docker containers on Kubernetes, built CI/CD pipelines in Jenkins, wrote Bash and Python scripts on Linux, set up monitoring with Prometheus and Grafana, managed IAM, and kept uptime at 99.95 percent with on-call incident response.',
  },
  'frontend-developer': {
    far: 'accountant',
    text: 'Frontend Developer. Built responsive pages in React and TypeScript with HTML, CSS and Tailwind, managed state with Redux, called REST APIs, wrote unit tests in Jest and Cypress, improved Core Web Vitals, fixed accessibility issues against WCAG, used Git and Webpack, and worked from Figma files.',
  },
  'backend-developer': {
    far: 'graphic-designer',
    text: 'Backend Developer. Built REST APIs in Java and Spring Boot on PostgreSQL and Redis, split a monolith into microservices with Kafka, deployed on AWS with Docker, set up CI/CD in Jenkins, wrote JUnit unit tests, cut latency by 40 percent, added OAuth authentication and reviewed code on GitHub.',
  },
  'full-stack-developer': {
    far: 'civil-engineer',
    text: 'Full Stack Developer. Built a MERN app with React, Node.js, Express and MongoDB, wrote JavaScript and TypeScript, HTML and CSS, designed REST APIs with JWT authentication, used MySQL for reports, deployed on AWS with Docker and GitHub Actions, and wrote Jest unit tests for a responsive site.',
  },
  'qa-test-engineer': {
    far: 'content-writer',
    text: 'QA Engineer. Wrote 400 test cases and test plans, did manual testing and regression testing, built test automation in Selenium with Java and TestNG, ran API testing in Postman, logged defects in Jira, ran JMeter load testing, wrote SQL checks, and worked in Agile sprints with Jenkins pipelines through UAT.',
  },
  'digital-marketing-seo': {
    far: 'mechanical-engineer',
    text: 'SEO Specialist. Grew organic traffic 3x through keyword research, on-page SEO and link building, tracked results in Google Analytics, Google Search Console and Ahrefs, ran Google Ads and Meta Ads with a ROAS of 4.2, managed email marketing in Mailchimp, social media, content marketing and landing page conversion rate.',
  },
  'content-writer': {
    far: 'devops-engineer',
    text: 'Content Writer. Wrote 120 blog posts and case studies with keyword research for SEO, did copywriting for landing pages, edited and proofread newsletters, researched and interviewed experts, kept an editorial calendar and a style guide, published in WordPress, used Grammarly, and tracked organic traffic in Google Analytics and LinkedIn posts.',
  },
  'operations-manager': {
    far: 'frontend-developer',
    text: 'Operations Manager. Ran operations for 3 warehouses, led a team of 45, owned a budget of 6 crore, delivered cost savings of 12 percent through process improvement and Lean Six Sigma, tracked KPIs and SLAs in Excel, wrote SOPs, managed vendors and inventory, passed ISO 9001 audits, did capacity planning and used SAP.',
  },
  'supply-chain-logistics': {
    far: 'ui-ux-designer',
    text: 'Supply Chain Executive. Handled procurement and purchase orders in SAP MM, managed inventory and safety stock, did demand forecasting in Excel, coordinated freight and 3PL logistics, ran warehouse operations, negotiated with suppliers for cost savings of 8 percent, improved OTIF and lead time, and cleared customs for imports.',
  },
  accountant: {
    far: 'frontend-developer',
    text: 'Accountant. Handled accounts payable and accounts receivable, posted journal entries to the general ledger in Tally, did bank reconciliation, month-end close, GST and TDS returns, prepared the balance sheet and trial balance, supported the statutory audit, ran payroll, and built MIS and budget reports in Excel under Ind AS.',
  },
  'investment-banking-analyst': {
    far: 'qa-test-engineer',
    text: 'Investment Banking Analyst. Built financial models, DCF and LBO valuation, ran trading comps and precedent transactions, wrote pitch books and an information memorandum for sell-side M&A, managed due diligence in the data room, worked on an IPO, used Excel, PowerPoint, Bloomberg and Capital IQ, and did industry research on EBITDA margins.',
  },
  'mechanical-engineer': {
    far: 'hr-recruiter',
    text: 'Mechanical Engineer. Designed parts in SolidWorks and AutoCAD with 3D modelling and GD&T, ran FEA in ANSYS, released engineering drawings and the BOM, worked on DFM for sheet metal and CNC machining, led FMEA and root cause analysis, ran Kaizen and 5S, planned preventive maintenance, built prototypes and used MATLAB.',
  },
  'civil-engineer': {
    far: 'digital-marketing-seo',
    text: 'Site Engineer. Did site supervision for a G+12 RCC building, prepared BOQ and quantity estimation, drafted in AutoCAD and Revit, checked structural design in STAAD Pro and ETABS, planned in Primavera P6, ran QA/QC and material testing, enforced HSE safety, did surveying with a total station, followed IS codes, checked shop drawings and handled contractor billing.',
  },
  'electrical-electronics-engineer': {
    far: 'content-writer',
    text: 'Electrical Engineer. Did circuit design and PCB design in Altium, programmed PLC and SCADA panels, wrote firmware in Embedded C for an STM32 microcontroller, simulated in MATLAB Simulink, worked on transformers and switchgear, made single line diagrams in AutoCAD Electrical, did commissioning and troubleshooting, VFD motor control, sensors, Modbus and IEC standards.',
  },
  'customer-support': {
    far: 'civil-engineer',
    text: 'Customer Support Executive. Handled 70 tickets a day in Zendesk over live chat and email support and inbound calls, kept CSAT at 94 percent and first call resolution at 82 percent within SLA, managed escalations, did troubleshooting, updated the CRM in Salesforce, wrote help articles for the knowledge base and scored 96 on quality audits.',
  },
  'graphic-designer': {
    far: 'accountant',
    text: 'Graphic Designer. Designed brand identity, logos and brand guidelines in Adobe Illustrator, Photoshop and InDesign, made social media creatives and banners in Figma and Canva, strong typography, layout and colour theory, print design for brochures and packaging, motion graphics in After Effects, illustrations and infographics. Portfolio on Behance.',
  },
  teacher: {
    far: 'backend-developer',
    text: 'Mathematics Teacher, B.Ed, CTET. Wrote lesson plans for the CBSE curriculum for classes 9 and 10, handled classroom management for 40 students, set formative and summative assessments, used differentiated instruction and Google Classroom, held parent-teacher meetings, lifted the pass percentage from 82 to 96, mentored 12 students and ran the olympiad club.',
  },
  'fresher-campus': {
    far: 'investment-banking-analyst',
    text: 'B.Tech student, CGPA 8.4. Summer internship at a logistics firm. Final year project on demand forecasting in Python and Excel. Led a team of 5 to win a hackathon, coordinator of the coding club, volunteered with NSS, presented a paper, completed a Coursera certification in data analysis, and enjoy problem solving.',
  },
}
const newIds = Object.keys(ROLE_SAMPLES)
ok('there are 34 target roles', ROLES.length === 34, String(ROLES.length))
ok(
  'every new role is in the list',
  newIds.every((id) => ROLES.some((r) => r.id === id)),
  newIds.filter((id) => !ROLES.some((r) => r.id === id)).join(' ')
)
const lowOwn = newIds
  .map((id) => `${id} ${matchRole(id, ROLE_SAMPLES[id].text)!.coverage}`)
  .filter((x) => Number(x.split(' ')[1]) < 90)
ok(
  'a plain resume for each new role covers its own list (90+)',
  lowOwn.length === 0,
  lowOwn.join(', ')
)
const weakGap = newIds
  .map((id) => {
    const own = matchRole(id, ROLE_SAMPLES[id].text)!.coverage
    const far = matchRole(ROLE_SAMPLES[id].far, ROLE_SAMPLES[id].text)!.coverage
    return { id, own, far }
  })
  .filter((x) => x.own - x.far < 40)
ok(
  'each new role matches its own resume far better than an unrelated role',
  weakGap.length === 0,
  weakGap.map((x) => `${x.id} ${x.own} vs ${x.far}`).join(', ')
)
const noTitle = newIds.filter((id) => !matchRole(id, ROLE_SAMPLES[id].text)!.titleFound)
ok('each new role finds its job title in its own resume', noTitle.length === 0, noTitle.join(' '))

// a resume with none of the skills must not pick up points from loose words
const chef =
  'Head Chef. Cooked for 180 covers a night, wrote seasonal menus, trained 9 line cooks, cut food waste by 14 percent, kept hygiene ratings at 5 stars and ordered fresh produce from local farms every morning.'
const loose = ROLES.map((r) => ({ id: r.id, m: matchRole(r.id, chef)! })).filter(
  (x) => x.m.matched.length > 1
)
ok(
  'an unrelated resume matches at most one term in any role',
  loose.length === 0,
  loose.map((x) => `${x.id}: ${x.m.matched.join(' | ')}`).join('; ')
)

// list hygiene: nothing a reader would see twice, nothing that can never match
const lc = (x: string) => (x.length <= 3 ? x : x.toLowerCase())
const dupes: string[] = []
const blanks: string[] = []
for (const r of ROLES) {
  const seen = new Set<string>()
  for (const term of r.terms)
    for (const x of [term.name, ...(term.alt ?? [])]) {
      if (!x.trim() || x !== x.trim()) blanks.push(`${r.id}: "${x}"`)
      if (seen.has(lc(x))) dupes.push(`${r.id}: ${x}`)
      seen.add(lc(x))
    }
}
ok('no spelling is listed twice inside a role', dupes.length === 0, dupes.join(', '))
ok('no empty or padded spelling', blanks.length === 0, blanks.join(', '))
ok(
  'role labels are unique and every role has job titles',
  new Set(ROLES.map((r) => r.label)).size === ROLES.length &&
    ROLES.every((r) => r.titles.length > 0)
)
ok(
  'the 10 common roles exist and are not repeated',
  COMMON_ROLE_IDS.length === 10 &&
    new Set(COMMON_ROLE_IDS).size === 10 &&
    COMMON_ROLE_IDS.every((id) => ROLES.some((r) => r.id === id))
)

// spellings: British and American both count, short terms need their own case
const brit = matchRole(
  'operations-manager',
  'Led process optimisation and cost optimisation across 4 sites'
)!
ok(
  'British spellings count (optimisation)',
  brit.matched.some((x) => x.startsWith('Process improvement')) &&
    brit.matched.some((x) => x.startsWith('Cost reduction')),
  brit.matched.join(' | ')
)
ok(
  'British spellings count (colour, modelling, labour, behaviour)',
  matchRole('graphic-designer', 'Chose the colour palette')!.matched.length === 1 &&
    matchRole('mechanical-engineer', 'Did 3D modelling of 40 parts')!.matched.length === 1 &&
    matchRole('hr-recruiter', 'Advised managers on labour laws')!.matched.length === 1 &&
    matchRole('teacher', 'Set up behaviour management for year 7')!.matched.length === 1
)
ok(
  'short terms do not match inside other words (QA in Qatar, SEO in Seoul, AR in area)',
  matchRole('qa-test-engineer', 'Moved from Qatar to Seoul to build a team in the Bay area')!
    .matched.length === 0 &&
    matchRole('digital-marketing-seo', 'Moved from Qatar to Seoul to build a team in the Bay area')!
      .matched.length === 0 &&
    matchRole('accountant', 'Moved from Qatar to Seoul to build a team in the Bay area')!.matched
      .length === 0
)
ok(
  'lower-case short words are not read as tools (go, can, arm)',
  matchRole('devops-engineer', 'I can go the extra mile')!.matched.length === 0 &&
    matchRole('electrical-electronics-engineer', 'We can arm the team with safe habits')!.matched
      .length === 0
)
ok(
  'terms with dots and symbols match (B.Ed, .NET, C++, S&OP, QA/QC, GD&T)',
  matchRole('teacher', 'B.Ed. from Pune University')!.matched.length === 1 &&
    matchRole('backend-developer', 'Built services in .NET')!.matched.length === 1 &&
    matchRole('electrical-electronics-engineer', 'Wrote drivers in C/C++')!.matched.length === 1 &&
    matchRole('supply-chain-logistics', 'Ran the monthly S&OP cycle')!.matched.length === 1 &&
    matchRole('civil-engineer', 'Owned QA/QC on site')!.matched.length === 1 &&
    matchRole('mechanical-engineer', 'Applied GD&T to all drawings')!.matched.length === 2
)

// the picker: 10 chips, the other 24 in an A to Z list, nothing lost or shown twice
const groups = rolePickerGroups()
const moreLabels = groups.more.map((r) => r.label)
ok(
  'the picker shows every role exactly once',
  groups.common.length === 10 &&
    groups.more.length === ROLES.length - 10 &&
    new Set([...groups.common, ...groups.more].map((r) => r.id)).size === ROLES.length
)
ok(
  'the "More roles" list is in A to Z order',
  moreLabels.join('|') === [...moreLabels].sort((x, y) => x.localeCompare(y)).join('|')
)

// the Parsing tile line and the "Copy my fixes" text
ok(
  'file check line: all passed',
  fileCheckLine(file()) === '12 of 12 file checks passed',
  fileCheckLine(file())
)
ok(
  'file check line: counts warnings and failures as to fix, skips checks that did not run',
  fileCheckLine(file({ columns: 'fail', tables: 'warn', boxes: 'na' })) ===
    '9 of 11 file checks passed: 2 to fix',
  fileCheckLine(file({ columns: 'fail', tables: 'warn', boxes: 'na' }))
)
ok('file check line: empty when no check ran', fileCheckLine([]) === '')
const weakScore = S(weak, { columns: 'fail' })
const list = fixesChecklist(weakScore.fixes, weakScore.total)
ok(
  'copied checklist has every fix, in order, with what to do',
  weakScore.fixes.length >= 3 &&
    weakScore.fixes.every(
      (f, i) => list.includes(`[ ] ${i + 1}. ${f.label}`) && list.includes(f.fix.trim())
    ) &&
    list.startsWith(`My resume fixes (score now: ${weakScore.total} out of 100)`),
  `${weakScore.fixes.length} fixes`
)
ok(
  'copied checklist has no HTML tags and is empty when there is nothing to fix',
  !/<[a-z/]/i.test(list) && fixesChecklist([]) === ''
)

// resume builder score: must never throw (a crash here broke the download page on 25 Dec)
{
  const noLink = {
    contact: {
      name: 'A B',
      email: 'a@example.com',
      phone: '1',
      linkedin: '',
      portfolio: '',
      location: 'Pune',
    },
    education: [],
    experience: [
      {
        id: '1',
        jobTitle: 'Product Manager',
        company: 'X',
        location: 'Pune',
        startMonth: 'Feb',
        startYear: '2023',
        endMonth: 'Apr',
        endYear: '2026',
        isCurrent: false,
        bullets: [
          'Launched an invoicing product for small businesses that reached 900 paid accounts in 14 months',
          'Raised trial-to-paid conversion from 9% to 16% by rebuilding onboarding after 40 user interviews',
          'Responsible for handling support tickets and various payment errors every single working day',
        ],
      },
    ],
    leadership: [],
    projects: [],
    certifications: { bullets: [] },
    skills: { technical: [], languages: [], interests: [] },
  }
  const r = scoreBuiltResume(noLink as never)
  ok(
    'builder score works for a resume with no link',
    !!r && r.score > 0 && r.score <= 100,
    String(r?.score)
  )
  ok(
    'builder score returns null, not a crash, for broken data',
    scoreBuiltResume({} as never) === null
  )
}

// bugs found in review, 25 Dec
ok(
  '"constructor" is not a spelling mistake',
  findMisspellings('Used constructor injection and toString').length === 0
)
ok(
  'lower-case skills count (sql, aws, api)',
  matchRole('data-analyst', 'worked with sql and excel daily')!.matched.some((m) => /SQL/.test(m))
)
ok(
  '"go-to-market" is still not the Go language',
  !matchRole('software-engineer', 'ran the go-to-market plan')!.matched.some((m) =>
    /Programming/.test(m)
  )
)
{
  const lower = {
    contact: {
      name: 'A',
      email: 'a@example.com',
      phone: '1',
      linkedin: '',
      portfolio: '',
      location: 'Pune',
    },
    education: [
      {
        id: '1',
        degree: 'B.Tech',
        major: 'CSE',
        university: 'X College',
        location: 'Pune',
        graduationMonth: 'May',
        graduationYear: '2024',
        gpa: '',
      },
    ],
    experience: [
      {
        id: '1',
        jobTitle: 'Developer',
        company: 'X',
        location: 'Pune',
        startMonth: 'Jun',
        startYear: '2024',
        endMonth: '',
        endYear: '',
        isCurrent: true,
        bullets: Array.from(
          { length: 8 },
          (_, k) =>
            `built a service that handled ${k + 5} thousand requests a day for 20 internal users`
        ),
      },
    ],
    leadership: [],
    projects: [],
    certifications: { bullets: [] },
    skills: { technical: [], languages: [], interests: [] },
  }
  const r = scoreBuiltResume(lower as never)
  ok('builder bullets typed in lower case are still scored', !!r && r.score >= 70, String(r?.score))
}
ok(
  '"Phase I trial" is not first person',
  !(
    coachBullet('Led Phase I trial of 200 patients across 4 hospitals in 2 states')?.fix ?? []
  ).some((f) => /"I"/.test(f))
)
ok(
  '"dynamic pricing" is not filler',
  !(
    coachBullet('Built dynamic pricing engine that raised revenue by 12% in 3 months')?.fix ?? []
  ).some((f) => /filler/.test(f))
)

// role match: short-term case rule and its exceptions (25 Dec, second review)
{
  const hit = (role: string, text: string, re: RegExp) =>
    matchRole(role, text)!.matched.some((m) => re.test(m))
  ok(
    '"tax" in lower case counts for an accountant',
    hit('accountant', 'Handled direct tax compliance and tax audit for 12 clients', /^Tax/)
  )
  ok(
    'lower-case k8s counts as Kubernetes',
    hit('devops-engineer', 'skills: k8s, docker', /Kubernetes/)
  )
  ok(
    'lower-case vue, npm and js count',
    hit('frontend-developer', 'vue, npm, js', /React/) &&
      hit('frontend-developer', 'vue, npm, js', /Build tools/) &&
      hit('frontend-developer', 'vue, npm, js', /JavaScript/)
  )
  ok(
    '"6th sem" (semester) is not SEM',
    !hit('digital-marketing-seo', 'B.Tech 6th sem, CGPA 8.1. Sem 5 project', /Google Ads/)
  )
  ok(
    'SEM in capitals still counts',
    hit('digital-marketing-seo', 'Ran SEM campaigns', /Google Ads/)
  )
  for (const t of [
    'Led Go-live of the billing module',
    'Owned the Go-to-market plan',
    'Go to market strategy for 3 launches',
    'Ran the Go/No-Go review before each release',
    'Supported go live weekend',
  ])
    ok(`not the Go language: "${t}"`, !hit('software-engineer', t, /\(Go\)/))
  ok(
    'Go the language still counts',
    hit('backend-developer', 'Built services in Go, with gRPC', /\(Go\)/) &&
      hit('backend-developer', 'Languages: Go (3 years)', /\(Go\)/) &&
      hit('backend-developer', 'Led Go-live. Wrote the service in Go.', /\(Go\)/)
  )
  ok(
    '"Barclays plc" is a company, not a PLC',
    !hit('electrical-electronics-engineer', 'Analyst at Barclays plc, London', /PLC/) &&
      !hit('electrical-electronics-engineer', 'Intern, Tesco plc', /PLC/)
  )
  ok(
    'PLC the controller still counts',
    hit('electrical-electronics-engineer', 'Programmed Siemens PLC and HMI panels', /PLC/) &&
      hit('electrical-electronics-engineer', 'plc programming and ladder logic', /PLC/)
  )
  ok('"mis-selling" is not MIS', !hit('accountant', 'Flagged mis-selling cases', /MIS/))
  ok(
    'MIS reports still count',
    hit('accountant', 'Prepared monthly MIS for the CFO', /MIS/) &&
      hit('accountant', 'prepared mis reports', /MIS/)
  )
  ok(
    'ordinary short words stay case-sensitive (arm, can, ml)',
    !hit('electrical-electronics-engineer', 'I can arm the system', /ARM|CAN/) &&
      !hit('data-scientist', 'Dispensed 50 ml doses', /Machine learning/)
  )
}

// first person: a capital I that is not the pronoun
{
  const flagged = (line: string) => (coachBullet(line)?.fix ?? []).some((f) => /"I"/.test(f))
  for (const line of [
    'Optimised disk I/O throughput by 30% across 12 database servers',
    'Cleared CA Inter Group I in first attempt with 62% marks',
    'Opened 4 stores in Tier-I cities and grew revenue by 20%',
    'Completed Semester I project on A.I. for 40 students',
    'Verified I-9 forms for 300 new hires in 2 weeks',
    'Scored 82% in Paper I and Module I of the 2 exams',
    'Managed R&I budget of 4 crore across 3 labs',
  ])
    ok(`not first person: "${line}"`, !flagged(line))
  for (const line of [
    'I led a team of 5 engineers to ship the payments revamp',
    'Reduced load by 20% for my team of 6 analysts',
    'Led Phase I trial; I then ran it again with 20 people',
    'In 2023 I/we shipped 4 releases, and I owned 2 of them',
  ])
    ok(`still first person: "${line}"`, flagged(line))
}

// spelling list: words another language uses are not flagged
ok(
  '"Projet" and "Adress" are not flagged',
  findMisspellings('Projet de fin d’études, Adress: Berlin, Greenwich').length === 0
)
ok('clear typos are still flagged', findMisspellings('recieved managment award').length === 2)

// builder score: a thin resume is never "ready"
{
  const thin = scoreBuiltResume({
    contact: {
      name: 'A B',
      email: 'a@b.co',
      phone: '1',
      linkedin: '',
      portfolio: '',
      location: 'X',
    },
    education: [
      {
        id: '1',
        degree: 'B.Tech',
        major: 'CSE',
        university: 'X College of Engineering and Technology',
        location: 'Pune',
        graduationMonth: 'May',
        graduationYear: '2024',
        gpa: '8.1/10',
      },
    ],
    experience: [
      {
        id: '1',
        jobTitle: 'Dev',
        company: 'X',
        location: '',
        startMonth: 'June',
        startYear: '2024',
        endMonth: '',
        endYear: '',
        isCurrent: true,
        bullets: ['Built a service that handled 5 thousand requests a day for 20 users'],
      },
    ],
    leadership: [],
    projects: [],
    certifications: { bullets: [] },
    skills: { technical: [], languages: [], interests: [] },
  } as never)
  ok('one-bullet resume: length is not ok', !!thin && thin.lengthOk === false, String(thin?.score))
}

// sample CVs: placeholders are found, a real resume is clean, skills fit the builder
{
  const sample = cvRoleToResumeData({
    roleName: 'Data Analyst (Entry)',
    sampleBullets: [{ heading: 'h', bullet: 'Built 4 dashboards', metric: 'used by 30 people' }],
    skillsMatrix: Array.from({ length: 8 }, (_, g) => ({
      category: `c${g}`,
      skills: [`s${g}a`, `s${g}b`, `s${g}c`],
    })),
  } as never)
  const found = findSampleText(sample)
  ok(
    'untouched sample: name, email, phone, city, degree, college and company are all found',
    found.length === 7,
    found.join(' | ')
  )
  ok(
    'sample skills fit the builder (6 lines or fewer, every skill kept)',
    sample.skills.technical.length <= 6 &&
      sample.skills.technical.join(', ').split(', ').length === 24
  )
  const own = {
    ...sample,
    contact: {
      ...sample.contact,
      name: 'Asha Rao',
      email: 'asha@mail.com',
      phone: '98200 11111',
      location: 'Pune',
    },
    education: [{ ...sample.education[0], degree: 'B.Com', university: 'Pune College' }],
    experience: [{ ...sample.experience[0], company: 'Acme Retail' }],
  }
  ok('edited resume: nothing found', findSampleText(own).length === 0)
  ok(
    '"(fictional)" company is found',
    findSampleText({
      ...own,
      experience: [{ ...own.experience[0], company: 'Lumen Ledger (fictional)' }],
    }).length === 1
  )
  ok(
    'odd data does not throw',
    findSampleText(null).length === 0 && findSampleText({} as never).length === 0
  )
  ok(
    'phone placeholder is found whatever the spacing',
    isPlaceholder.phone('+919000000000') && !isPlaceholder.phone('+91 98200 11111')
  )
}

console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed')
process.exit(failed ? 1 : 0)
