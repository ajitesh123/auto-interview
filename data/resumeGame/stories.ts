/**
 * Fill-in-the-blank lines for the resume game. A person picks what they did and fills the blanks;
 * the sentence around the blanks already opens with an action and has room for a number and a result.
 * {n|what|example}  a number     {p|what|example} a percentage   {m|what|example} money
 * {t|what|example}  a few words  [ ... ]          optional: dropped when its blank is left empty
 * Examples are shown as grey hints only. They are never put into anybody's resume.
 */
export type Story = { id: string; tile: string; line: string }
export type Family = { id: string; stories: Story[] }

const s = (tile: string, line: string): Story => ({
  id: tile.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  tile,
  line,
})

const F: Record<string, Story[]> = {
  campus: [
    s(
      'Ran an event',
      'Organised {t|which event|the annual tech fest} for {n|people who came|800} people[ with a team of {n|team size|12}]'
    ),
    s(
      'Brought in sponsors',
      'Raised {m|amount raised|₹2.5 lakh} from {n|sponsors|9} sponsors for {t|what it was for|the college fest}'
    ),
    s(
      'Led a club or team',
      'Led a team of {n|team size|15} in {t|club or team|the coding club}[ and ran {n|events or sessions|6} events in a year]'
    ),
    s(
      'Taught or mentored',
      'Taught {t|subject|basic Excel} to {n|people|40} {t|who|first-year students}[ over {n|weeks|6} weeks]'
    ),
    s(
      'Won or placed',
      'Won {t|place|2nd place} among {n|teams or people|120} {t|teams or people|teams} in {t|contest|an inter-college business quiz}'
    ),
    s(
      'Volunteered',
      'Volunteered with {t|organisation|a city food bank} and {t|what you did|packed meals for} {n|people helped|300} people[ over {n|weekends|8} weekends]'
    ),
    s(
      'Grew a page or community',
      'Grew {t|page or group|the club’s Instagram page} from {n|followers at the start|200} to {n|followers at the end|1500} followers[ in {n|months|6} months]'
    ),
  ],
  project: [
    s(
      'Built something',
      'Built {t|what|a canteen pre-order app} using {t|tools|React and Firebase}[, used by {n|users|180} people]'
    ),
    s(
      'Studied data',
      'Analysed {n|rows, responses or years|500} {t|what|survey responses} in {t|tool|Excel} and found {t|what you found|that price mattered more than brand}'
    ),
    s(
      'Made it faster or better',
      'Cut {t|what|lunch queue time} by {p|how much|40} by {t|how|letting students order ahead}'
    ),
    s(
      'Researched a topic',
      'Researched {t|topic|EV charging in Pune} across {n|sources or companies|12} {t|sources|companies} and presented it to {t|who|a faculty panel}'
    ),
    s(
      'Worked in a team',
      'Led a team of {n|team size|4} to finish {t|project|a smart dustbin prototype} in {n|weeks|8} weeks'
    ),
  ],
  sales: [
    s(
      'Booked meetings',
      'Booked {n|meetings a month|25} meetings a month through {t|how|cold calls and LinkedIn}'
    ),
    s(
      'Hit a target',
      'Reached {p|share of target|112} of the sales target[ for {n|months in a row|6} months in a row]'
    ),
    s(
      'Closed deals',
      'Closed {n|deals|14} deals worth {m|total value|₹18 lakh}[ in {n|months|9} months]'
    ),
    s(
      'Called or visited people',
      'Called {n|a day|60} {t|who|shop owners} a day[ and turned {p|share|8} into customers]'
    ),
    s(
      'Kept customers',
      'Managed {n|accounts|35} accounts[ and kept {p|share renewed|92} of them at renewal]'
    ),
    s(
      'Gave demos',
      'Gave {n|demos a month|30} product demos a month to {t|who|HR teams}[, turning {p|share|20} into paid plans]'
    ),
    s(
      'Opened a new area',
      'Opened {t|area or channel|a dealer network in Nashik} from zero and signed {n|customers|22} customers[ in {n|months|4} months]'
    ),
  ],
  marketing: [
    s(
      'Ran ads',
      'Ran {t|where|Google and Meta} ads with a budget of {m|budget|₹1.5 lakh} a month[ and cut cost per lead by {p|how much|25}]'
    ),
    s(
      'Grew traffic',
      'Grew {t|what|website visits} from {n|before|4000} to {n|after|11000} a month[ in {n|months|6} months]'
    ),
    s(
      'Made content',
      'Wrote {n|pieces|40} {t|what|blog posts and reels}[ that brought {n|views or leads|90000} views]'
    ),
    s(
      'Ran a launch',
      'Launched {t|what|a new skincare range} across {n|channels or cities|5} {t|channels or cities|channels}[, selling {n|units|1200} units in the first month]'
    ),
    s(
      'Sent email or WhatsApp',
      'Sent {n|campaigns a month|8} email campaigns a month to {n|people|15000} people[ with a {p|open rate|34} open rate]'
    ),
    s(
      'Improved a page',
      'Raised {t|what|sign-ups on the landing page} by {p|how much|30} by {t|how|testing 4 headlines}'
    ),
  ],
  software: [
    s(
      'Shipped a feature',
      'Built {t|feature|a payments retry flow} in {t|tools|Node.js and PostgreSQL}[, used by {n|users|20000} users]'
    ),
    s(
      'Made it faster',
      'Cut {t|what|API response time} by {p|how much|45} by {t|how|caching the product list}'
    ),
    s(
      'Fixed bugs',
      'Fixed {n|bugs|60} bugs in {t|where|the checkout flow}[ and cut crash reports by {p|how much|30}]'
    ),
    s(
      'Wrote tests',
      'Wrote {n|tests|150} automated tests in {t|tool|Jest}[, raising coverage to {p|coverage|80}]'
    ),
    s(
      'Automated something',
      'Automated {t|what|weekly deployments} with {t|tool|GitHub Actions}[, saving {n|hours a week|5} hours a week]'
    ),
    s(
      'Worked with a big system',
      'Maintained {n|services or servers|12} {t|what|services} handling {n|requests or users a day|2000000} requests a day'
    ),
    s(
      'Guided others',
      'Mentored {n|people|3} {t|who|junior developers} and reviewed {n|a week|10} pull requests a week'
    ),
  ],
  data: [
    s(
      'Built a dashboard',
      'Built {n|dashboards|6} dashboards in {t|tool|Power BI} used by {n|people|60} {t|who|store managers}'
    ),
    s(
      'Found something useful',
      'Analysed {t|data|2 years of orders} in {t|tool|SQL} and found {t|what you found|3 stores behind most stock-outs}'
    ),
    s(
      'Automated a report',
      'Automated {t|report|the weekly sales report} in {t|tool|Python}[, saving {n|hours a week|6} hours a week]'
    ),
    s(
      'Ran a test',
      'Ran {n|tests|8} A/B tests on {t|what|the sign-up page}[, lifting conversion by {p|how much|12}]'
    ),
    s(
      'Built a model',
      'Built a model to predict {t|what|customer churn} on {n|records|50000} records[ with {p|accuracy|86} accuracy]'
    ),
    s(
      'Cleaned messy data',
      'Cleaned {n|records|20000} records in {t|tool|Excel}[ and cut errors by {p|how much|70}]'
    ),
  ],
  product: [
    s(
      'Launched something',
      'Launched {t|what|a referral programme} with a team of {n|team size|7}[, reaching {n|users|12000} users]'
    ),
    s(
      'Talked to users',
      'Interviewed {n|users|25} {t|who|small shop owners} to decide {t|what it decided|the next 3 features}'
    ),
    s(
      'Moved a number',
      'Raised {t|what|week-1 retention} from {p|before|22} to {p|after|31} by {t|how|cutting the sign-up form to 3 fields}'
    ),
    s(
      'Ran experiments',
      'Ran {n|experiments|10} experiments on {t|where|onboarding}[; {n|that won|4} of them shipped]'
    ),
    s(
      'Planned the work',
      'Planned the roadmap for {n|people|12} engineers and designers across {n|products or areas|3} {t|what|product areas}'
    ),
    s(
      'Worked across teams',
      'Worked with {t|teams|sales, design and support} to ship {n|releases|9} releases in {n|months|12} months'
    ),
  ],
  finance: [
    s(
      'Closed the books',
      'Closed monthly accounts for {n|entities or clients|8} {t|what|clients}[ in {n|days|4} days]'
    ),
    s('Filed returns', 'Filed {n|returns|120} {t|type|GST and TDS} returns[ with no penalty]'),
    s(
      'Built a model',
      'Built a financial model for {t|what|a new plant} worth {m|value|₹40 crore}'
    ),
    s(
      'Found savings',
      'Found {m|amount saved|₹6 lakh} in savings by {t|how|checking vendor bills against contracts}'
    ),
    s(
      'Checked or audited',
      'Audited {n|files or branches|15} {t|what|branches} and flagged {n|issues|40} issues'
    ),
    s('Managed a budget', 'Tracked a budget of {m|amount|₹2 crore} across {n|teams|6} teams'),
    s(
      'Matched records',
      'Reconciled {n|entries a month|3000} entries a month in {t|tool|Tally}[ and cut mismatches by {p|how much|60}]'
    ),
  ],
  operations: [
    s(
      'Made it faster',
      'Cut {t|what|order packing time} from {n|before|30} to {n|after|18} minutes by {t|how|rearranging the shelves}'
    ),
    s(
      'Ran a team or shift',
      'Managed a team of {n|team size|20} handling {n|orders, trips or units a day|600} {t|what|orders} a day'
    ),
    s('Saved money', 'Saved {m|amount|₹4 lakh} a year by {t|how|changing the courier partner}'),
    s(
      'Managed vendors',
      'Managed {n|vendors|14} vendors[ and cut late deliveries by {p|how much|35}]'
    ),
    s('Wrote a process', 'Wrote {n|processes|9} step-by-step guides used by {n|people|45} people'),
    s(
      'Kept quality up',
      'Checked {n|units a day|400} {t|what|units} a day[ and cut rejects from {p|before|6} to {p|after|2}]'
    ),
    s(
      'Ran a project',
      'Delivered {t|project|a warehouse move} in {n|weeks|10} weeks[, {n|days early|5} days early]'
    ),
  ],
  strategy: [
    s(
      'Sized a market',
      'Sized {t|market|the used-bike market in India} at {m|size|₹1,800 crore} from {n|sources|15} sources'
    ),
    s(
      'Ran a project',
      'Ran {t|project|a city launch} with {n|team size|6} people in {n|weeks|8} weeks'
    ),
    s(
      'Built a tracker',
      'Built one tracker for {t|what|weekly company metrics} used by {n|people|12} leaders'
    ),
    s(
      'Gave advice that was used',
      'Recommended {t|what|closing 2 weak product lines} after {n|interviews or data points|20} {t|what|customer interviews}[, saving {m|amount|₹30 lakh} a year]'
    ),
    s(
      'Won work',
      'Wrote {n|proposals|10} proposals worth {m|total value|$3.5 million}[ and won {n|won|3}]'
    ),
    s('Hired people', 'Hired {n|people|9} people for {t|team|the sales team} in {n|weeks|6} weeks'),
  ],
  hr: [
    s(
      'Hired people',
      'Hired {n|people|30} people for {t|which roles|tech and sales roles}[ in {n|months|6} months]'
    ),
    s(
      'Filled roles faster',
      'Cut time to hire from {n|days before|45} to {n|days after|28} days by {t|how|using a referral drive}'
    ),
    s(
      'Ran onboarding',
      'Ran onboarding for {n|people|80} new joiners[, scoring {n|rating out of 5|4.6} out of 5 in feedback]'
    ),
    s(
      'Ran training or events',
      'Ran {n|sessions|12} training sessions for {n|people|200} employees'
    ),
    s(
      'Ran payroll',
      'Ran payroll for {n|employees|350} employees[ with no errors for {n|months|12} months]'
    ),
    s(
      'Kept people',
      'Brought attrition down from {p|before|24} to {p|after|16} by {t|how|holding monthly one-to-ones}'
    ),
  ],
  design: [
    s(
      'Designed screens',
      'Designed {n|screens|40} screens for {t|product|a food delivery app} in {t|tool|Figma}'
    ),
    s(
      'Tested with users',
      'Tested {t|what|the new checkout} with {n|users|12} users and fixed {n|problems|9} problems'
    ),
    s(
      'Moved a number',
      'Redesigned {t|what|the sign-up page}[, lifting sign-ups by {p|how much|22}]'
    ),
    s(
      'Made brand work',
      'Designed {n|pieces|60} {t|what|posters and social posts} for {n|clients or campaigns|8} {t|clients or campaigns|clients}'
    ),
    s(
      'Built a system',
      'Built a design system of {n|components|50} components used by {n|people|10} {t|who|designers and developers}'
    ),
  ],
  support: [
    s(
      'Solved tickets',
      'Solved {n|tickets a day|45} customer tickets a day[ with a {p|satisfaction|94} satisfaction score]'
    ),
    s(
      'Replied faster',
      'Cut first reply time from {n|minutes before|60} to {n|minutes after|15} minutes by {t|how|writing ready replies}'
    ),
    s(
      'Wrote help guides',
      'Wrote {n|articles|20} help articles[ that cut repeat questions by {p|how much|18}]'
    ),
    s(
      'Looked after accounts',
      'Looked after {n|customers|60} customers[ and kept {p|share|95} of them]'
    ),
    s('Trained others', 'Trained {n|people|8} new agents on {t|what|the billing system}'),
  ],
  teaching: [
    s(
      'Taught classes',
      'Taught {t|subject|mathematics} to {n|students|180} students of {t|class|classes 9 and 10}'
    ),
    s(
      'Raised results',
      'Raised the pass rate from {p|before|78} to {p|after|93} by {t|how|running weekly doubt classes}'
    ),
    s(
      'Ran activities',
      'Ran {n|events|10} {t|what|science fairs and workshops} for {n|students|400} students'
    ),
    s(
      'Made material',
      'Prepared {n|worksheets or lessons|90} {t|what|worksheets} used by {n|teachers|6} teachers'
    ),
    s(
      'Supported one-to-one',
      'Gave extra help to {n|students|25} students[; {n|improved|20} of them moved up a grade]'
    ),
  ],
  engineering: [
    s(
      'Designed a part or structure',
      'Designed {t|what|a gearbox housing} in {t|tool|SolidWorks}[, cutting weight by {p|how much|12}]'
    ),
    s(
      'Ran a site or line',
      'Supervised {n|people|30} workers on {t|site or line|a 4-storey building site}'
    ),
    s(
      'Cut downtime or waste',
      'Cut {t|what|machine downtime} by {p|how much|25} by {t|how|planning weekly checks}'
    ),
    s(
      'Checked quality',
      'Inspected {n|units or tests|200} {t|what|concrete samples} to {t|standard|IS 456}[ with {p|pass rate|98} passing]'
    ),
    s('Kept cost down', 'Saved {m|amount|₹8 lakh} by {t|how|re-planning steel use}'),
    s(
      'Installed or maintained',
      'Maintained {n|machines or systems|24} {t|what|CNC machines}[ with {p|uptime|97} uptime]'
    ),
  ],
  writing: [
    s(
      'Wrote pieces',
      'Wrote {n|pieces|80} {t|what|blog posts} on {t|topic|personal finance}[, read {n|times|200000} times]'
    ),
    s(
      'Ranked on search',
      'Wrote {n|articles|12} articles that reached page 1 of Google for {t|topic|travel insurance}'
    ),
    s('Edited others', 'Edited {n|pieces a month|30} pieces a month from {n|writers|6} writers'),
    s(
      'Wrote copy that sold',
      'Wrote {t|what|product pages} that raised {t|what it raised|orders} by {p|how much|15}'
    ),
  ],
  general: [
    s(
      'Made something better',
      'Improved {t|what|the filing system} by {t|how|moving it to one shared sheet}[, saving {n|hours a week|4} hours a week]'
    ),
    s('Handled a lot of work', 'Handled {n|how many a day|40} {t|what|customer requests} a day'),
    s(
      'Led people',
      'Led a team of {n|team size|5} to {t|what you finished|finish stock-taking in 2 days}'
    ),
    s(
      'Learned and used a tool',
      'Learned {t|tool|Power BI} and used it to {t|what for|track daily sales for 3 branches}'
    ),
    s('Saved money or time', 'Saved {m|how much|₹50,000} by {t|how|buying supplies in bulk}'),
  ],
}

const ROLE_FAMILY: Record<string, string[]> = {
  'product-manager': ['product', 'strategy'],
  'ai-product-manager': ['product', 'data'],
  'data-analyst': ['data', 'operations'],
  'data-scientist': ['data', 'software'],
  'business-analyst': ['data', 'strategy'],
  'software-engineer': ['software'],
  'ai-engineer': ['software', 'data'],
  sales: ['sales'],
  'marketing-manager': ['marketing'],
  'financial-analyst': ['finance', 'data'],
  'customer-success-manager': ['support', 'sales'],
  'strategy-and-operations': ['strategy', 'operations'],
  'management-consultant': ['strategy', 'data'],
  'ui-ux-designer': ['design'],
  'project-manager': ['operations', 'strategy'],
  'hr-recruiter': ['hr'],
  'devops-engineer': ['software'],
  'frontend-developer': ['software'],
  'backend-developer': ['software'],
  'full-stack-developer': ['software'],
  'qa-test-engineer': ['software'],
  'digital-marketing-seo': ['marketing', 'writing'],
  'content-writer': ['writing', 'marketing'],
  'operations-manager': ['operations'],
  'supply-chain-logistics': ['operations'],
  accountant: ['finance'],
  'investment-banking-analyst': ['finance', 'strategy'],
  'mechanical-engineer': ['engineering'],
  'civil-engineer': ['engineering'],
  'electrical-electronics-engineer': ['engineering'],
  'customer-support': ['support'],
  'graphic-designer': ['design'],
  teacher: ['teaching'],
  'fresher-campus': ['general', 'sales', 'data'],
}

export type Place = 'job' | 'internship' | 'project' | 'campus'
/** The stories to offer: by where it happened, then by the job the person wants. */
export function storiesFor(roleId: string, place: Place): Story[] {
  const own = (ROLE_FAMILY[roleId] ?? ['general']).flatMap((f) => F[f])
  const list =
    place === 'campus'
      ? F.campus
      : place === 'project'
        ? [...F.project, ...own.slice(0, 4)]
        : [...own, ...F.general]
  return list.filter((a, i) => list.findIndex((b) => b.tile === a.tile) === i).slice(0, 12)
}
export const FAMILIES = F
export const ROLE_FAMILIES = ROLE_FAMILY

export type Part =
  | { k: 'text'; t: string; opt: number }
  | { k: 'blank'; i: number; type: 'n' | 'p' | 'm' | 't'; ask: string; eg: string; opt: number }

/** opt is 0 for the main sentence, or the number of the optional group a part belongs to. */
export function partsOf(line: string): Part[] {
  const out: Part[] = []
  let opt = 0
  let groups = 0
  let i = 0
  for (const tok of line.split(/(\{[^}]+\}|\[|\])/)) {
    if (!tok) continue
    if (tok === '[') opt = ++groups
    else if (tok === ']') opt = 0
    else if (tok.startsWith('{')) {
      const [type, ask, eg] = tok.slice(1, -1).split('|')
      out.push({ k: 'blank', i: i++, type: type as 'n', ask, eg, opt })
    } else out.push({ k: 'text', t: tok, opt })
  }
  return out
}

const comma = (v: string) => (/^\d{4,}$/.test(v) ? Number(v).toLocaleString('en-IN') : v)
/** Blanks filled in. An optional part with an empty blank is dropped. Empty if a main blank is empty. */
export function fill(line: string, v: string[]): string {
  const P = partsOf(line)
  const val = (p: Part) => (p.k === 'blank' ? (v[p.i] ?? '').trim() : '')
  const dead = new Set(P.filter((p) => p.k === 'blank' && p.opt && !val(p)).map((p) => p.opt))
  if (P.some((p) => p.k === 'blank' && !p.opt && !val(p))) return ''
  return P.filter((p) => !p.opt || !dead.has(p.opt))
    .map((p) => {
      if (p.k === 'text') return p.t
      const x = val(p)
      if (p.type === 'p') return /%$/.test(x) ? x : `${x}%`
      if (p.type === 'm') return /^[\d,.]+$/.test(x) ? `₹${comma(x)}` : x
      return p.type === 'n' ? comma(x) : x
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
}
/** How much of the main sentence is done, for the little progress bar: [filled, needed]. */
export const filled = (line: string, v: string[]): [number, number] => {
  const main = partsOf(line).filter((p) => p.k === 'blank' && !p.opt) as { i: number }[]
  return [main.filter((p) => (v[p.i] ?? '').trim()).length, main.length]
}
