/**
 * Regression checks for the ATS resume score (data/atsFileCheck/score.ts). Run: npx tsx scripts/test-ats-score.ts
 * These are properties the score must always keep, so a rule change cannot quietly hurt candidates:
 * stronger lines never score lower, a file problem never raises the score, scores do not cluster.
 */
import { contentChecks, lineFeedback, scoreOf } from '../data/atsFileCheck/score'
import { matchOf, matchRole } from '../data/atsFileCheck/match'
import { ROLES } from '../data/atsFileCheck/roles'
import { stripLabel, looksLikeResume } from '../data/atsFileCheck/score'
import { SAMPLES } from '../data/keywordChecker/samples'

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

console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed')
process.exit(failed ? 1 : 0)
