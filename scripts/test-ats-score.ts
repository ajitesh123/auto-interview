/**
 * Regression checks for the ATS resume score (data/atsFileCheck/score.ts). Run: npx tsx scripts/test-ats-score.ts
 * These are properties the score must always keep, so a rule change cannot quietly hurt candidates:
 * stronger lines never score lower, a file problem never raises the score, scores do not cluster.
 */
import { builtResumeText, scoreBuiltResume } from '../data/atsFileCheck/builderScore'
import { coachBullet } from '../data/atsFileCheck/score'
import { findMisspellings } from '../data/atsFileCheck/misspellings'
import { contentChecks, lineFeedback, scoreOf } from '../data/atsFileCheck/score'
import { fileCheckLine, fixesChecklist, matchOf, matchRole } from '../data/atsFileCheck/match'
import { COMMON_ROLE_IDS, ROLES, rolePickerGroups } from '../data/atsFileCheck/roles'
import {
  bodyLines,
  hasQuantity,
  looksLikeResume,
  opensWithAction,
  stripLabel,
} from '../data/atsFileCheck/score'
import { headingsFound } from '../data/atsFileCheck/checks'
import { countPua, hasPhone } from '../data/atsFileCheck/extract'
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
    'untouched sample: name, email, phone, city, degree, college, company and the (sample) lines are all found',
    found.length === 8,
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
  const stillSample = findSampleText(own)
  ok(
    'replacing only contact, degree, college and company still leaves the (sample) lines warning',
    stillSample.length === 1 && /\(sample\)/.test(stillSample[0]),
    stillSample.join(' | ')
  )
  own.experience = [
    { ...own.experience[0], bullets: ['Built 4 dashboards used by 30 store managers each week'] },
  ]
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

// ---------------------------------------------------------------------------------------------
// QA on 38 test files, 25 Dec 2026 (docs/research/2026-12-24-ats-score-method.md, "QA on 38 files").
// One block per defect found there. Each test is a line or a layout a real resume had.
// ---------------------------------------------------------------------------------------------
{
  const ck = (ex: never, id: string) => contentChecks(ex).find((c) => c.id === id)!
  const filler40 =
    '\nEducation 2019 2021\nSkills\n' +
    Array.from({ length: 45 }, () => 'quality planning review').join(' ')
  const doc = (lines: string[]) => mk(head + lines.join('\n') + filler40) as never

  // 1. Word's Symbol bullet (U+F0B7) in front of every line of a PDF made from Word
  const wordBullets = strong.map((l) => '\uf0b7  ' + l)
  ok(
    'a Word-exported PDF bullet glyph is not the first word',
    ck(doc(wordBullets), 'verbs').credit === 1,
    ck(doc(wordBullets), 'verbs').detail
  )
  ok(
    'other list marks are stripped too',
    stripLabel('➢ Built 4 dashboards') === 'Built 4 dashboards'
  )
  ok(
    'a weak opener behind a Word bullet is still a weak opener',
    /1 start with a weak opener/.test(
      ck(
        doc(['\uf0b7 Responsible for sales of company products in the area', ...wordBullets]),
        'verbs'
      ).detail
    )
  )
  ok(
    'a Word bullet in the middle of a row is not an icon font',
    countPua('Projects    \uf0b7  Winner, national hackathon among 180 teams').pua === 0 &&
      countPua('Phone \ue0cd 98450 12345').pua === 1
  )

  // 2. present-tense and irregular verbs for a current job
  const present = [
    'Close an average of Rs 1.4 crore in new ARR every quarter against quota',
    'Head the BFSI vertical, which grew from 4 to 19 enterprise logos in 2 years',
    'Generate 60% of pipeline through outbound prospecting and 35 cold calls a day',
    'Coach new hires on discovery calls; 5 of 6 hit quota within 2 quarters',
    'Beat annual quota 3 years in a row: 118%, 131% and 124% attainment',
    'Teach mathematics to 180 students in Classes 11 and 12 across 5 sections',
    'Rewrote the OrderService constructor and retry logic, removing 40 tickets a month',
    'Ship weekly releases to 40,000 users with a team of 6 engineers',
  ]
  ok(
    'present-tense and irregular verbs open an action line',
    present.every((l) => opensWithAction(l)),
    present.filter((l) => !opensWithAction(l)).join(' | ')
  )
  const titles = [
    'Head of Sales for the North region',
    'Program manager for the payments platform',
    'Process owner for order-to-cash',
    'Lead Engineer, Payments',
    'Design Engineer at Torquewell Automotive',
    'Research Intern, Power Systems Lab',
    'Model United Nations delegate for two years',
    'Volunteer, National Service Scheme',
    'Training Manager for 40 stores',
  ]
  ok(
    'a verb/noun word followed by a job word is a title, not an action',
    titles.every((l) => !opensWithAction(l)),
    titles.filter((l) => opensWithAction(l)).join(' | ')
  )

  // 3. descriptions that end in -ed / -ing, and title lines with a date range
  const describes = [
    'Seasoned operations professional with rich experience',
    'Accomplished sales leader in enterprise software',
    'Certified Scrum Master with a passion for delivery',
    'Chartered accountant with 8 years in audit',
    'Marketing manager with 7 years in consumer brands',
    'Engineering graduate looking for a first role',
    'Detail-oriented analyst with strong Excel skills',
    'Organised and punctual person with good skills',
  ]
  ok(
    'adjectives and field names do not count as an action',
    describes.every((l) => !opensWithAction(l)) && opensWithAction('Organised 14 pop-up events'),
    describes.filter((l) => opensWithAction(l)).join(' | ')
  )
  const titleLines = [
    'Marketing Manager, Hearthbox Meals (fictional)   Sep 2021 - Present',
    'Research Intern, Power Systems Lab, IIT Indore (fictional) Dec’23 – Jan’24',
    'Marketing Trainee, Sunrise Marketing (fictional) 2017 - 2018',
    'PGT Mathematics, Greenfield Public School (fictional), CBSE 2021-23',
    'Audit Sampling Tool, personal project   2025',
    'WORK EXPERIENCE (5 YEARS 4 MONTHS)',
    'National Institute of Technology Trichy (fictional details)',
  ]
  const judgedTitles = lineFeedback(doc([...titleLines, ...strong]))
  ok(
    'job-title, degree and heading lines are not judged as bullets',
    /6 of 6 full lines/.test(ck(doc([...titleLines, ...strong]), 'verbs').detail) &&
      judgedTitles.rewrite.length === 0,
    ck(doc([...titleLines, ...strong]), 'verbs').detail
  )

  // 4. a bullet that wraps onto a second printed row (PDF)
  const rows = (items: { t: string; x?: number; end?: number }[]) => {
    const text = items.map((i) => i.t).join('\n')
    return {
      ...(mk(head + text + filler40) as object),
      lines: [
        { text: 'Ananya Rao ananya@example.com +91 98765 43210', page: 1, y: 800, x: 40, end: 400 },
        { text: 'EXPERIENCE', page: 1, y: 770, x: 40, end: 120 },
        ...items.map((i, n) => ({
          text: i.t,
          page: 1,
          y: 750 - n * 13,
          x: i.x ?? 52,
          end: i.end ?? 555,
        })),
      ],
    } as never
  }
  const wrapped = rows([
    {
      t: '• Rewrote the OrderService constructor and retry logic, removing a class of bugs that cost',
    },
    { t: '40 support tickets a month.', end: 190 },
    { t: '• Migrated 23 microservices from EC2 to' },
    {
      t: 'Kubernetes with zero downtime, lowering the AWS bill by 28% across three regions.',
      end: 470,
    },
    { t: '• Cut p95 API latency from 820 ms to 190 ms by moving hot reads to a cache', end: 500 },
    { t: '• Built a route-pricing API used by 1,200 fleet owners every single day', end: 480 },
    { t: 'PROJECTS', x: 40, end: 110 },
    {
      t: '• Designed a Kafka pipeline that ingests 9 million GPS pings a day with low lag',
      end: 500,
    },
    { t: '• Raised unit test coverage from 41% to 86% and halved the release time', end: 470 },
  ])
  const wrappedNum = ck(wrapped, 'numbers')
  ok(
    'a wrapped bullet is one line: the number on its second row counts',
    /^6 of 6 full lines/.test(wrappedNum.detail),
    wrappedNum.detail
  )
  ok(
    'the joined line is shown whole, and a row that starts with a capital is not a line of its own',
    lineFeedback(wrapped).strong.some((s) =>
      /that cost 40 support tickets a month\.$/.test(s.text)
    ) && lineFeedback(wrapped).rewrite.length === 0
  )
  const longRow = rows([
    {
      t: '• I am heading the complete plant operations including production, maintenance, quality, stores',
    },
    {
      t: 'and dispatch for the Howrah unit with a team of around 350 people, and I am also the single',
    },
    {
      t: 'point of contact for all the customer audits, statutory inspections and management reviews that',
    },
    { t: 'take place at the plant during the year.', end: 240 },
    ...strong.map((t) => ({ t: '• ' + t, end: 480 })),
  ])
  ok(
    'the long-line check works in a PDF',
    /1 line runs past 38 words/.test(ck(longRow, 'long').detail),
    ck(longRow, 'long').detail
  )
  const noJoin = rows([
    { t: '• Automated 14 recurring reports and saved the team 22 hours every month', end: 300 },
    { t: 'Senior Analyst, Lumen Ledger (fictional)   Jun 2021 - Present' },
    { t: '• Led variance reviews that found 9.6 crore of yearly cloud spend above plan' },
    { t: 'Awards And Recognition', end: 180 },
    ...strong.slice(0, 4).map((t) => ({ t: '• ' + t, end: 480 })),
  ])
  ok(
    'a heading or a title line is never joined to the bullet above it',
    /^6 of 6 full lines/.test(ck(noJoin, 'numbers').detail),
    ck(noJoin, 'numbers').detail
  )

  // 5. lines that are not sentences
  const notSentences = [
    'Platforms: AWS, Kubernetes, Docker, Kafka, Redis, PostgreSQL, MongoDB',
    'Java, Spring Boot, JavaScript, HTML, CSS, MySQL, Git, Eclipse, REST API, Agile',
    "Father's Name : Shri Ram Kumar Yadav",
    'Languages Known : Hindi, English and Maithili',
    'Address : Road No. 4, Rajendra Nagar, Patna 800016',
    'B.Tech (Electrical   Indian Institute of Technology Indore (fictional',
    'Class XII (CBSE)   Delhi Public Academy, Jaipur   ’21   95.4%',
    'Operations leader with 15 years across e-commerce and manufacturing. Ran P&Ls of up to Rs 450 crore and teams of 1,200. Known for building dark-store networks and developing managers who now run regions and for cutting cost per order.',
  ]
  const ns = doc([...notSentences, ...strong])
  ok(
    'skill lists, personal details, table rows and summary paragraphs are not judged as bullets',
    /^6 of 6 full lines/.test(ck(ns, 'numbers').detail) &&
      ck(ns, 'long').credit === 1 &&
      lineFeedback(ns).rewrite.length === 0,
    ck(ns, 'numbers').detail
  )
  const firstPersonSummary = doc([
    'I am a product manager with four years of experience. I enjoy working with engineers and I have led my products from idea to launch.',
    ...strong,
  ])
  ok(
    'a summary paragraph is still judged for "I" and filler',
    lineFeedback(firstPersonSummary).rewrite.some((r) => r.tags.join() === 'uses “I” or “my”') &&
      ck(firstPersonSummary, 'filler').credit! < 1
  )

  // 6. short Indian date forms
  const shortDates = mk(
    'Ishaan Gupta ishaan@example.com\nWork Experience\nProduct Analyst Intern, QuickBasket May’24 – Jul’24\n' +
      strong.map((x) => '• ' + x).join('\n') +
      "\nSecretary, Robotics Club Apr'22 – Mar'23\nEducation\nB.Tech\nSkills\nPython SQL Excel"
  ) as never
  ok(
    '"May’24 – Jul’24" and "Apr\'22" are dates',
    ck(shortDates, 'dates').credit === 1,
    ck(shortDates, 'dates').detail
  )
  const span2 = mk(
    'A B a@example.com\nTeaching Experience\nPGT Mathematics, Greenfield School 2021-23\n' +
      strong.map((x) => '• ' + x).join('\n') +
      '\nEducation\nSkills\nPython SQL Excel'
  ) as never
  ok('"2021-23" is two dates', ck(span2, 'dates').credit === 1, ck(span2, 'dates').detail)

  // 7 and 8. what is a number
  const real = [
    'Created a script to import 2000 legacy patient records into the new database',
    'Trained 1950 field agents across North India on the new CRM',
    'Served 2000+ customers during the festive sale',
    'Grew revenue from Rs 2 crore to Rs 5 crore',
    'Taught Class 2 with 32 students',
  ]
  const notReal = [
    'Shipped the driver payout module to new cities in 2021',
    'Introduced Google Classroom to teachers during the 2020 lockdown',
    'Conducted the annual spelling bee in 2022 and 2023 for the primary classes',
    'Managed B2B accounts and Web3 clients for the H1 planning cycle',
    'Spearheaded 5S and kaizen initiatives across the shop floor',
    'Maintained ISO 9001 and ISO 27001 documents for the plant',
    'Taught mathematics to Classes 11 and 12',
    'Installed Windows 10 and Office 365 on staff laptops',
    'Moved to Flat 12, Green Park, Kanpur 208001',
    'Call me on +91 98450 12345 any time',
    'Day to day accounting entries in Tally ERP 9',
  ]
  ok(
    'a quantity is a number, even between 1900 and 2099',
    real.every((l) => hasQuantity(l)),
    real.filter((l) => !hasQuantity(l)).join(' | ')
  )
  ok(
    'years, phone numbers, PIN codes and labels (B2B, 5S, ISO 9001, Class 12) are not numbers',
    notReal.every((l) => !hasQuantity(l)),
    notReal.filter((l) => hasQuantity(l)).join(' | ')
  )

  // 9. headings people use
  const heads = (h: string) => headingsFound([h])
  const expHeads = [
    'Teaching Experience',
    'Career History',
    'Work Ex',
    'Professional Background',
    'Sales & Marketing Experience',
    'Work Experience & Internships',
  ]
  const skillHeads = [
    'Skill Set',
    'Technical Proficiency',
    'Technologies',
    'Areas of Expertise',
    'Computer Knowledge',
    'Core Competencies',
  ]
  ok(
    'common experience headings are recognised',
    expHeads.every((h) => heads(h).includes('Experience')),
    expHeads.filter((h) => !heads(h).includes('Experience')).join(' | ')
  )
  ok(
    'common skills headings are recognised',
    skillHeads.every((h) => heads(h).includes('Skills')),
    skillHeads.filter((h) => !heads(h).includes('Skills')).join(' | ')
  )
  ok(
    '"Educational Background" is education; "Academic Projects" is projects, not education',
    heads('Educational Background').includes('Education') &&
      heads('Academic Projects').join() === 'Projects' &&
      heads('Academics').includes('Education')
  )

  // 10. spelling: names and addresses are not mistakes; typos cost more
  ok(
    'a name, a company and an email are not spelling mistakes',
    findMisspellings(
      'Daniel Teh\ndaniel.teh@example.com | linkedin.com/in/daniel-teh\nFinance Intern, Wich & Manger Foods Pvt. Ltd.\nPresented a summary to the CFO, Mr. Alot Banerjee.'
    ).length === 0
  )
  ok(
    'a real typo is still found, at the start of a line and inside it',
    findMisspellings('Recieved 450 invoices\nPrepared the sheet for the finance managment team')
      .map((t) => t.wrong)
      .join() === 'recieved,managment'
  )
  const twoTypos = doc([
    'Recieved and checked 450 vendor invoices against purchase orders in Tally Prime',
    'Prepared the weekly cash-flow sheet for the finance managment team of 6',
    ...strong,
  ])
  ok(
    'one typo is a warning, two are a fail',
    ck(twoTypos, 'spelling').status === 'fail' &&
      ck(doc(['Recieved and checked 450 vendor invoices in Tally Prime', ...strong]), 'spelling')
        .status === 'warn'
  )
  ok(
    'a line with a spelling mistake is never one of the strongest',
    !lineFeedback(twoTypos).strong.some((s) => /Recieved/.test(s.text)) &&
      lineFeedback(twoTypos).rewrite.some((r) => r.tags.includes('spelling'))
  )
  ok(
    'two typos cost real points',
    scoreOf(file(), contentChecks(doc(strong))).total -
      scoreOf(file(), contentChecks(twoTypos)).total >=
      5
  )

  // 13. contact details in the Word header: one factor, one fix
  const hdr = (sameFixAs?: string) =>
    (file({ contact: 'fail', header: 'fail' }) as { id: string; sameFixAs?: string }[]).map((c) =>
      c.id === 'header' ? { ...c, sameFixAs } : c
    ) as never
  const once = scoreOf(hdr('contact'), contentChecks(doc(strong)))
  const twice = scoreOf(hdr(), contentChecks(doc(strong)))
  ok(
    'contact in the Word header: one score factor and one fix line',
    once.total > twice.total &&
      once.fixes.filter((f) => f.id === 'contact' || f.id === 'header').length === 1 &&
      twice.fixes.filter((f) => f.id === 'contact' || f.id === 'header').length === 2,
    `${once.total} ${twice.total}`
  )

  // 15. a phone number wrapped over two rows
  ok(
    'a phone number split across two rows is found',
    hasPhone('rebecca@example.com | +91 98200\n99117 | Goa, India') &&
      !hasPhone('B.Tech 2014 - 2018\n2019 joined as trainee') &&
      !hasPhone('Shipped to 18 cities in 2021\n1,200 fleet owners use it')
  )

  // 16. thin resumes and short bullets
  const thin = mk(
    'Sandeep Patil sandeep@example.com 9822011223\nObjective\nTo get a job in a good company where I can learn new things.\nExperience 2023\n• Working in the production department.\n• Machine operating and checking of parts.\n• Helped maintenance team.\nEducation\nDiploma in Mechanical Engineering, Government Polytechnic 2023\nSkills\nAutoCAD, MS Office\nHobbies\nCricket, bike riding and reading books in my free time at home and outside'
  ) as never
  const thinScore = scoreOf(file(), contentChecks(thin))
  ok(
    'a thin resume is told to add content first',
    thinScore.fixes[0]?.id === 'length',
    thinScore.fixes.map((f) => f.id).join()
  )
  ok('a half-page resume in a clean file is Weak', thinScore.total < 50, String(thinScore.total))
  const shortDuties = doc([
    'Handling customer queries and complaints.',
    'Visiting retail shops and taking orders.',
    'Preparing daily sales report.',
    ...mid,
  ])
  ok(
    'short duty bullets (4 to 6 words) are judged, not invisible',
    /of 9 full lines/.test(ck(shortDuties, 'numbers').detail),
    ck(shortDuties, 'numbers').detail
  )
  ok(
    'a short heading or certificate is not judged as a bullet',
    /^6 of 6 full lines/.test(
      ck(
        doc([
          'AWS Certified Solutions Architect',
          'Google Data Analytics Certificate',
          'Positions of Responsibility',
          ...strong,
        ]),
        'numbers'
      ).detail
    )
  )

  // 14. role lists
  const fieldSales =
    'Sales Executive. Responsible for sales of company products in the assigned area. Achieving the monthly sales targets. Worked on field sales, visiting retail shops and taking orders. Collection of payments from the dealers and distributors. Maintaining good relations with the existing clients.'
  const fs = matchRole('sales', fieldSales)!
  ok('a field-sales resume matches the Sales role', fs.matched.length >= 5, fs.matched.join(', '))
  const mech = matchRole(
    'mechanical-engineer',
    'Design Engineer. Led DFMEA reviews and value engineering on 9 sheet-metal assemblies in SolidWorks.'
  )!
  ok(
    '"DFMEA" counts as FMEA and "sheet-metal" as sheet metal',
    mech.matched.some((m) => /DFMEA/.test(m)) && mech.matched.some((m) => /sheet-metal/.test(m)),
    mech.matched.join(', ')
  )
  const seniorPm =
    'Senior Product Manager. Launched a QR settlement product for 1.2 lakh merchants. Led the launch in 6 cities. Analysed Rs 400 crore of spend and presented findings to 12 leaders. Winner of a national product case award. Scrum Master certified. MBA. Managed a project team of 18 and organised 8 workshops. Research with 45 users.'
  const sponge = matchRole('fresher-campus', seniorPm)!
  ok(
    'the fresher list does not soak up a senior resume through ordinary words',
    sponge.matched.length <= 2,
    sponge.matched.join(', ')
  )
  ok(
    'a wrong role gives a plain warning; the right role does not',
    /shares few words with Accountant/.test(matchRole('accountant', seniorPm)!.warning ?? '') &&
      !matchRole(
        'product-manager',
        seniorPm + ' Roadmap, SQL, A/B testing, Jira, user research, pricing'
      )!.warning &&
      !fs.warning
  )

  // calibration: Impact = numbers 55 + action words 30 + length 15, less deductions
  const impactOf = (ex: never) => scoreOf(file(), contentChecks(ex)).content!
  ok('perfect lines give Impact 100', impactOf(doc(strong)) === 100, String(impactOf(doc(strong))))
  ok(
    'duties with clean dates and no typos earn only the length points',
    impactOf(mk(text(weak)) as never) <= 15,
    String(impactOf(mk(text(weak)) as never))
  )
  ok(
    'weak lines in a clean file are in the Weak band',
    S(weak).total < 50 && S(weak).band === 'Weak',
    String(S(weak).total)
  )
  const noLinkDoc = mk(
    'Ananya Rao ananya@example.com +91 98765 43210\nExperience 2022 2024\n' +
      strong.map((x) => '• ' + x).join('\n') +
      filler40
  ) as never
  const noLink = scoreOf(file(), contentChecks(noLinkDoc))
  ok(
    'a deduction takes points and its fix gives them back',
    noLink.content === 98 || noLink.content === 99,
    String(noLink.content)
  )
  const gains = S(weak).fixes
  ok(
    'fix gains match the new points: numbers is worth more than action words, and no gain is over its share',
    gains[0].id === 'numbers' &&
      gains[0].gain === 33 &&
      gains.find((f) => f.id === 'verbs')!.gain === 18,
    gains.map((f) => `${f.id}+${f.gain}`).join(' ')
  )

  // 11. builder: the coach and the score use the same rules
  const full = (l: string) => {
    const c = coachBullet(l)!
    return c.strength === 3 && c.fix.length === 0
  }
  ok(
    'coach: a pasted bullet mark is not the first word',
    full('• Built a route-pricing API in Go used by 1,200 fleet owners every day') &&
      full('- Built a route-pricing API in Go used by 1,200 fleet owners every day')
  )
  ok(
    'coach: a short line with an action and a result number gets full bars',
    full('Reduced power cost by 11% in 2022.') &&
      full('Improved capacity utilisation from 70% to 85%.')
  )
  ok(
    'coach: a short line with no number is still asked for the result',
    coachBullet('Supervised shift production and manpower planning.')!.fix.some((f) =>
      /Add the result/.test(f)
    )
  )
  ok(
    'coach: same number and verb rules as the checker',
    full('Created a script to import 2000 legacy patient records into the new database') &&
      full('Teach mathematics to 180 students in Classes 11 and 12 across 5 sections') &&
      coachBullet('Managed B2B accounts and Web3 clients for the H1 planning cycle')!.fix.some(
        (f) => /Add a number/.test(f)
      ) &&
      coachBullet('Head of Sales for the North region and West region')!.fix.some((f) =>
        /Start with what you did/.test(f)
      )
  )
  const builtData = {
    contact: {
      name: 'A B',
      email: 'a@example.com',
      phone: '98200 11111',
      linkedin: 'linkedin.com/in/ab',
      portfolio: '',
      location: 'Pune',
    },
    education: [
      {
        id: '1',
        degree: 'B.Tech',
        major: 'Marketing',
        university: 'Pune College',
        location: 'Pune',
        graduationMonth: 'May',
        graduationYear: '2020',
        gpa: '8.4',
      },
    ],
    experience: [
      {
        id: '1',
        jobTitle: 'Research Intern',
        company: 'Power Systems Lab, IIT Indore',
        location: 'Indore',
        startMonth: 'Dec',
        startYear: '2023',
        endMonth: 'Jan',
        endYear: '2024',
        isCurrent: false,
        bullets: strong,
      },
      {
        id: '2',
        jobTitle: 'Marketing Manager',
        company: 'Hearthbox Meals',
        location: 'Pune',
        startMonth: 'Feb',
        startYear: '2024',
        endMonth: '',
        endYear: '',
        isCurrent: true,
        bullets: strong.slice(0, 3),
      },
    ],
    leadership: [],
    projects: [],
    certifications: { bullets: [] },
    skills: {
      technical: [
        'Java',
        'Go',
        'Python',
        'TypeScript',
        'SQL',
        'AWS',
        'Kubernetes',
        'Docker',
        'Kafka',
        'System design',
      ],
      languages: ['English', 'Hindi', 'Marathi'],
      interests: ['Chess', 'Running', 'Reading'],
    },
  } as never
  const built = scoreBuiltResume(builtData)
  const builtLines = bodyLines({
    kind: 'docx',
    streamText: builtResumeText(builtData),
    lines: [],
    headerFooter: { text: '' },
  } as never)
  ok(
    'builder score counts only the bullets: not the skills line, not the title lines',
    !!built && built.good === built.total && builtLines.length === 9,
    builtLines.join(' | ')
  )
}

// ---- 25 Dec 2026, third review: rules changed after a line-by-line bug hunt ----
{
  // H1: numbers that count something are quantities, whatever word comes before them
  const counted = [
    'Built a portal for 2000 users',
    'Managed a team of 2000 employees',
    'Grew the user base to 2000 customers',
    'Cut response time by 2000 ms',
    'Processed 100000 transactions daily',
    'Handled 250000 records in the migration',
    'Trained as many as 50 clients',
    'Schedule 20 interviews a week',
    'Block 12 fraudulent accounts daily',
    'Deployed Windows 11 to 450 laptops',
    'Teach Classes 9 and 10, 180 students',
  ]
  ok(
    'quantity: real counts after "for", "of", "to", "by", six digits, and after a label',
    counted.every(hasQuantity),
    counted.filter((l) => !hasQuantity(l)).join(' | ')
  )
  const notCounted = [
    'Volunteered during COVID-19 relief drives',
    'Managed the 360-degree feedback process',
    'Used GPT-4 and Llama 3 models',
    'Led the IPv4 and IPv6 migration',
    'Added OAuth2 and HTTP/2 support',
    'Worked on SAP S/4HANA',
    'Shipped the v2.3.1 upgrade',
    'Version 2.0 released to all customers',
    'Batch of 2019',
    'Class of 2020 topper',
    'Joined in 2021 and moved to analytics in 2023',
    'Flat 402, Sector 21, Noida 201301',
    'ISO 9001 and 14001 audits',
    'Windows 10 and Office 365 administration',
  ]
  ok(
    'quantity: product names, versions, years, addresses and standards are not counts',
    notCounted.every((l) => !hasQuantity(l)),
    notCounted.filter(hasQuantity).join(' | ')
  )

  // H2: list numbering and more bullet marks
  const body = 'Built 14 dashboards for 60 store managers every week'
  const marks = ['1. ', '2) ', '(3) ', 'a) ', '(iv) ', 'o ', '→ ', '➔ ', '★ ', '▶ ', '◼ ', '✦ ']
  const marks2 = ['☑ ', '√ ', '— ', '~ ', '+ ', '> ', '-> ', '=> ', '❑ ', '• ', '- ']
  const allMarks = [...marks, ...marks2]
  ok(
    'bullets: numbering and symbol marks are not the first word',
    allMarks.every((m) => stripLabel(m + body) === body && coachBullet(m + body)?.strength === 3),
    allMarks.filter((m) => stripLabel(m + body) !== body).join(' ')
  )
  ok(
    'bullets: a decimal or an initial is not numbering',
    stripLabel('3.5 years of experience in sales') === '3.5 years of experience in sales' &&
      stripLabel('online store built for a client') === 'online store built for a client'
  )
  const numbered = mk(
    head +
      Array.from(
        { length: 8 },
        (_, i) => `${i + 1}. Led a team of 4 analysts and trained ${i + 12} new hires on Tableau`
      ).join('\n') +
      pad
  )
  ok(
    'bullets: a numbered list is judged line by line, not dropped as a paragraph',
    bodyLines(numbered).filter((l) => /^Led a team/.test(l)).length === 8,
    String(bodyLines(numbered).length)
  )
  const hollow = mk(head + strong.map((l) => `o ${l}`).join('\n') + pad)
  ok(
    'bullets: Word "o" bullets are judged',
    strong.every((l) => bodyLines(hollow).includes(l)),
    bodyLines(hollow).join(' | ')
  )

  // H3 and H4: text that was read but cannot be scored says so
  const headingsRan = [
    { id: 'headings', label: 'Standard section headings', status: 'pass', detail: '', sources: [] },
  ] as never
  const hindi = mk(
    'मैंने पांच साल तक बिक्री टीम का नेतृत्व किया और राजस्व 20 प्रतिशत बढ़ाया\n'.repeat(15)
  )
  const hindiChecks = contentChecks(hindi)
  const hindiScore = scoreOf(headingsRan, hindiChecks)
  ok(
    'no full lines: numbers and verbs are not scored, Impact is empty, the band says so',
    hindiChecks.find((c) => c.id === 'numbers')?.status === 'na' &&
      hindiChecks.find((c) => c.id === 'verbs')?.status === 'na' &&
      hindiScore.content === null &&
      hindiScore.band === 'Lines not judged' &&
      hindiScore.unscored === 'nolines' &&
      hindiScore.fixes[0]?.id === 'nolines' &&
      !hindiChecks.some((c) => /0 of 0/.test(c.detail)),
    `${hindiScore.band} ${hindiScore.content}`
  )
  const shortScore = scoreOf(headingsRan, contentChecks(mk('Asha Verma\nExperience\nSkills SQL')))
  ok(
    'under 40 words: "Too short to score", never "Hard to read"',
    shortScore.band === 'Too short to score' &&
      shortScore.unscored === 'short' &&
      shortScore.fixes[0]?.id === 'short',
    shortScore.band
  )
  ok(
    'a file with no text read is still "Hard to read"',
    scoreOf([{ id: 'text', label: 't', status: 'fail', detail: '', sources: [] }] as never, [])
      .band === 'Hard to read'
  )

  // H7: every gain is what the total really moves when that one check passes
  const weakFile = mk(
    head + weak.join('\n') + '\nI am a hardworking team player with managment skills' + pad
  )
  const weakChecks = contentChecks(weakFile)
  const weakScore = scoreOf([], weakChecks)
  const real = weakScore.fixes.every((f) => {
    const fixed = weakChecks.map((c) => (c.id === f.id ? { ...c, status: 'pass', credit: 1 } : c))
    return scoreOf([], fixed as never).total - weakScore.total === f.gain
  })
  ok(
    'fix gains are real: each equals the change in the total when that check alone passes',
    real && weakScore.fixes.every((f) => f.gain >= 0 && weakScore.total + f.gain <= 100),
    weakScore.fixes.map((f) => `${f.id}+${f.gain}`).join(' ')
  )
  ok(
    'a fix worth nothing is listed without points',
    !/up to \+0/.test(fixesChecklist([{ label: 'x', fix: 'y', gain: 0 }], 40))
  )

  // M1: a role list is never called a job post
  const roleFix = scoreOf(
    [],
    contentChecks(mk(head + strong.join('\n') + pad)),
    matchRole('civil-engineer', head + strong.join('\n') + pad)
  ).fixes.find((f) => f.id === 'match')
  ok(
    'role match: the fix names the role list, not a job post',
    !!roleFix && /Civil Engineer/.test(roleFix.label) && !/job post that/.test(roleFix.label),
    roleFix?.label ?? 'none'
  )

  // M4: only month names make a date
  const noDates = mk(
    'Asha\nDecreased 15% of churn by calling customers each week and noting why they left us\nMarketing 20 campaigns across four channels with the brand team and the agency\n' +
      'word '.repeat(40)
  )
  ok(
    'dates: "Decreased 15%" and "Marketing 20" are not dates',
    contentChecks(noDates).find((c) => c.id === 'dates')?.status === 'fail'
  )
  const shortDates = mk(
    "Asha\nIntern, Acme Jun'22 - Aug'22\nAnalyst, Beta Sept 23 - Present\n" + 'word '.repeat(40)
  )
  ok(
    'dates: "Jun\'22" and "Sept 23" still count',
    contentChecks(shortDates).find((c) => c.id === 'dates')?.status === 'pass'
  )

  // M5: a short sentence is not a heading
  const notHeads = [
    'Experience in sales and marketing',
    'No experience',
    'Internship at Acme',
    'Expertise in Java',
    'Tools used: Excel',
    'Education is important',
    'Profile picture',
    'Skills I learned',
    'Good communication skills',
  ]
  const stillHeads = [
    'Experience',
    'WORK EXPERIENCE (5 YEARS 4 MONTHS)',
    'Skills and Interests',
    'Technical Skills',
    'Education & Certifications',
    'Relevant Experience',
    'Academic Projects',
    'Areas of Expertise',
    'Internships',
  ]
  ok(
    'headings: short sentences are not headings, real headings still are',
    notHeads.every((h) => headingsFound([h]).length === 0) &&
      stillHeads.every((h) => headingsFound([h]).length === 1),
    [
      ...notHeads.filter((h) => headingsFound([h]).length),
      ...stillHeads.filter((h) => !headingsFound([h]).length),
    ].join(' | ')
  )

  // M6: a typo in a Title Case line is still a typo; surnames are still skipped
  ok(
    'spelling: Title Case lines are checked, "Daniel Teh" and "Mr. Alot Banerjee" are not flagged',
    findMisspellings('Worked With Managment Team On Budget Planning').length === 1 &&
      findMisspellings('worked in Enviroment Dept').length === 1 &&
      findMisspellings('Presented to Daniel Teh and Mr. Alot Banerjee').length === 0
  )

  // M11: one very long unbroken run must not freeze the page
  const longRun = 'a.'.repeat(50000) + 'com ' + '-'.repeat(100000) + ' ' + 'x'.repeat(100000) + 'ed'
  const t0 = Date.now()
  findMisspellings(longRun)
  hasPhone(longRun)
  opensWithAction(longRun)
  coachBullet(longRun + ' built 4 things today')
  contentChecks(mk(longRun + ' word'.repeat(50)))
  ok(
    'a 100,000 character run is handled in well under a second',
    Date.now() - t0 < 1000,
    `${Date.now() - t0} ms`
  )

  // H5 (the low-risk part): descriptions are not actions, real actions are
  const notActions = [
    'Self-motivated fresher with good communication',
    'Result-oriented professional with 8 years in sales',
    'Well-versed in MS Office and Tally',
    'Customer-focused executive with 4 years in retail',
    'Embedded systems engineer with 3 years in automotive',
    'Detailed knowledge of GST and TDS rules',
    'Hundred percent attendance in all semesters',
    'Speed of 40 words per minute in typing',
    'Need based training given to staff',
    'Open to relocation anywhere in India',
    'Head Boy of the school in 2018',
    'Qualified chartered accountant with 5 years in audit',
    'Marketing campaigns launched across 4 channels',
  ]
  const actions = [
    'Qualified 120 leads a month for the enterprise team',
    'Motivated a team of 12 to exceed targets by 20%',
    'Certified 40 welders under the ASME code',
    'Advanced 3 proposals to the board and won 2',
    'Dedicated 10 hours a week to mentoring juniors',
    'Focused the team on 3 KPIs and cut churn 5%',
    'Marketing 6 products across 3 channels with a 2 crore budget',
    'Staff the front desk and answer 80 calls',
    'Upsold 40 accounts to the annual plan',
    'Successfully delivered 5 projects on time',
    'Independently managed 14 client accounts',
  ]
  ok(
    'action words: traits and nouns are not actions',
    notActions.every((l) => !opensWithAction(l)),
    notActions.filter(opensWithAction).join(' | ')
  )
  ok(
    'action words: a count or an object after the word makes it an action; one adverb may lead',
    actions.every(opensWithAction),
    actions.filter((l) => !opensWithAction(l)).join(' | ')
  )
  ok(
    'a short label before a colon is not the first word',
    coachBullet('Key achievement: reduced defects by 18% using 5S and Kaizen')?.strength === 3
  )

  // M7: two good bullets are not a strong resume in the builder
  const fresher = {
    contact: {
      name: 'Meera Nair',
      email: 'meera@x.in',
      phone: '+91 98200 99117',
      location: 'Kochi',
      linkedin: '',
      portfolio: '',
    },
    education: [
      {
        id: 'e',
        degree: 'B.Tech',
        major: 'Computer Science',
        university: 'CUSAT',
        location: 'Kochi',
        graduationMonth: 'May',
        graduationYear: '2027',
        gpa: '8.4',
      },
    ],
    experience: [],
    leadership: [],
    projects: [
      {
        id: 'p',
        projectName: 'Attendance app',
        link: '',
        bullets: [
          'Built an attendance app in Flutter used by 120 students in 3 classes',
          'Cut the time to mark attendance from 6 minutes to 1 by scanning QR codes',
        ],
      },
    ],
    certifications: { bullets: [] },
    skills: { technical: ['Python'], languages: [], interests: [] },
  }
  const thinBuilt = scoreBuiltResume(fresher)
  ok(
    'builder: under 5 judged lines the score stops at 60, and no dates fix without dated sections',
    !!thinBuilt &&
      thinBuilt.thin &&
      thinBuilt.score <= 60 &&
      !thinBuilt.fixes.some((f) => /Dates/.test(f.label)),
    JSON.stringify(thinBuilt)
  )
}

// H6: a title or a paragraph at the page margin is not the second row of the bullet above it
{
  const rows = [
    { t: 'EXPERIENCE', x: 50, end: 130 },
    {
      t: '• Built 14 dashboards for 60 store managers every week and trained the regional team on',
      x: 68,
      end: 545,
    },
    { t: 'Power BI in weekly reviews', x: 80, end: 220 },
    {
      t: '• Reduced monthly reporting time from 9 days to 3 by automating the SQL pipelines there',
      x: 68,
      end: 545,
    },
    {
      t: 'Software Engineer at Infosys working with the banking and insurance client group',
      x: 50,
      end: 545,
    },
    {
      t: '• Led a team of 4 analysts and trained 12 new hires on Tableau across the whole region',
      x: 68,
      end: 545,
    },
    {
      t: 'Analyst with five years in retail and a habit of asking why a number moved before it is',
      x: 50,
      end: 545,
    },
  ]
  const file = {
    ...(mk(rows.map((r) => r.t).join('\n')) as object),
    lines: rows.map((r, i) => ({ text: r.t, page: 1, y: 700 - i * 14, x: r.x, end: r.end })),
  } as never
  const got = bodyLines(file)
  ok(
    'wrapped rows: the indented second row joins its bullet, a line at the margin does not',
    got.some((l) => /trained the regional team on Power BI in weekly reviews$/.test(l)) &&
      got.some((l) => /SQL pipelines there$/.test(l)) &&
      got.some((l) => /across the whole region$/.test(l)),
    got.join(' | ')
  )
}

console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed')
process.exit(failed ? 1 : 0)
