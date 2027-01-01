/**
 * Checks for the resume game: reading old CVs, the fill-in stories and the fix-it rules.
 * Run: npx tsx scripts/test-resume-game.ts   (all people and companies here are made up)
 */
import { blank } from '../data/atsFileCheck/extract'
import { ROLES } from '../data/atsFileCheck/roles'
import { scoreBuiltResume } from '../data/atsFileCheck/builderScore'
import { coachBullet } from '../data/atsFileCheck/score'
import {
  autoTidy,
  gameScore,
  skipKeyOf,
  weakLeft,
  verbsFor,
  weakLines,
  withNumber,
  withVerb,
  NUMBERS,
} from '../data/resumeGame/fix'
import { parseResume } from '../data/resumeGame/parse'
import { FAMILIES, fill, partsOf, ROLE_FAMILIES, storiesFor } from '../data/resumeGame/stories'

let bad = 0
const ok = (name: string, got: unknown, want: unknown) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    bad++
    console.log('FAIL', name, '\n  got ', JSON.stringify(got), '\n  want', JSON.stringify(want))
  }
}
const read = (t: string) => {
  const ex = blank('other', 'x', t.length)
  ex.lines = t.split('\n').map((text, i) => ({ text, page: 1, y: -i }))
  return parseResume(ex).resume
}

const LINKEDIN = `Asha Verma
Data Analyst at Bluekart
Pune, Maharashtra, India
Summary
I like numbers and clear charts.
Experience
Bluekart
Data Analyst
January 2023 - Present (4 years)
Pune, Maharashtra, India
Built 14 Power BI dashboards used by 60 store managers
Automated the weekly stock report, saving 5 hours a week
Zenith Foods Pvt Ltd
MIS Executive
June 2021 - December 2022 (1 year 7 months)
Responsible for daily sales reports
Education
Savitribai Phule Pune University
Bachelor of Commerce - BCom, Accounting · (2018 - 2021)
`
const PLAIN = `ROHAN DAS
Kolkata, India | rohan.das@example.com | 9876543210
CAREER OBJECTIVE
To obtain a challenging position in a reputed organisation.
WORK EXPERIENCE
Sales Executive, Metro Motors, Kolkata (06/2022 - 08/2024)
• Responsible for selling two wheelers to walk in customers
• Handled 30 customers daily
Senior Sales Executive
City Bikes Pvt. Ltd. | Sep 2024 – Present
• Leading a team of 4
INTERNSHIP
Marketing Intern - Bright Ads | May 2021 - July 2021
• Helped in making posters
PROJECTS
College Canteen App
• Built using React and Firebase
Smart Dustbin | Arduino, C
• Used ultrasonic sensor to measure fill level and send alert
EDUCATION
B.Com (Hons), University of Calcutta, 2018 - 2021, 68%
12th, WBCHSE, 2018, 75.4%
SKILLS
Tally, MS Excel, Communication, Negotiation
LANGUAGES: 
English, Hindi, Bengali
HOBBIES
Cricket, Photography
DECLARATION
I hereby declare that the above is true.
`
const TABLE = `KAVYA RAO
Strategy | Excel | Power BI
EDUCATION
M.B.A. Sample School of Business 7.60/10.00 2021-23
Class XII Sample Junior College Pune 96.40 % 2015
WORK EXPERIENCE
BLUEKART Program Lead Oct’23 - Current
Growth - Won 10 tenders worth ₹3 crore
& Planning - Cut delivery cost by 12%
POSITIONS OF RESPONSIBILITY
Organiser - Ran exams across 3 cities 2017-
TECHFEST - Hosted 100 guests 2018
`
const LOW = `Rohan Das
rohan.das@example.com | 9876543210 | Kolkata, India
WORK EXPERIENCE
Metro Motors
Sales Executive
Jan 2022 - Present
- Responsible for selling two wheelers
- Handled 40 customers a day at the showroom
- Trained 6 new staff on the billing software
- Collected payments of 12 lakh every month
- Closed 25 bookings in the festive week
EDUCATION
B.Com (Hons), University of Calcutta, 2021, 68%
SKILLS
Excel, Tally`
const l = read(LINKEDIN)
ok(
  'linkedin jobs',
  l.experience.map((e) => [e.jobTitle, e.company, e.startYear, e.isCurrent]),
  [
    ['Data Analyst', 'Bluekart', '2023', true],
    ['MIS Executive', 'Zenith Foods Pvt Ltd', '2021', false],
  ]
)
ok(
  'linkedin lines',
  l.experience.map((e) => e.bullets.length),
  [2, 1]
)
const p = read(PLAIN)
ok(
  'plain contact',
  [p.contact.name, p.contact.email, p.contact.phone, p.contact.location],
  ['Rohan Das', 'rohan.das@example.com', '9876543210', 'Kolkata, India']
)
ok(
  'plain jobs',
  p.experience.map((e) => [e.jobTitle, e.company]),
  [
    ['Sales Executive', 'Metro Motors'],
    ['Senior Sales Executive', 'City Bikes Pvt. Ltd.'],
    ['Marketing Intern', 'Bright Ads'],
  ]
)
ok(
  'plain projects',
  p.projects.map((e) => e.projectName),
  ['College Canteen App', 'Smart Dustbin']
)
ok(
  'plain study',
  p.education.map((e) => [e.degree, e.university, e.graduationYear, e.gpa]),
  [
    ['B.Com (Hons)', 'University of Calcutta', '2021', '68%'],
    ['12th', 'WBCHSE', '2018', '75.4%'],
  ]
)
ok('plain languages', p.skills.languages, ['English', 'Hindi', 'Bengali'])
const t = read(TABLE)
ok(
  'table job',
  t.experience.map((e) => [e.jobTitle, e.company, e.bullets]),
  [['Program Lead', 'BLUEKART', ['Won 10 tenders worth ₹3 crore', 'Cut delivery cost by 12%']]]
)
ok(
  'table roles',
  t.leadership.map((e) => [e.title, e.organization, e.bullets]),
  [['Organiser', 'TECHFEST', ['Ran exams across 3 cities', 'Hosted 100 guests']]]
)
ok(
  'table study',
  t.education.map((e) => [e.university, e.graduationYear]),
  [
    ['Sample School of Business', '2023'],
    ['Sample Junior College Pune', '2015'],
  ]
)
for (const junk of [
  '',
  'hello',
  '•',
  '\n\n',
  '- - -',
  'Experience\nExperience\nEducation',
  'x'.repeat(5000),
  '2020 - 2021',
  'SKILLS\n,,,,',
])
  read(junk)

for (const r of ROLES) {
  if (!ROLE_FAMILIES[r.id]) ok(`stories for ${r.id}`, 'none', 'some')
  for (const place of ['job', 'internship', 'project', 'campus'] as const)
    if (storiesFor(r.id, place).length < 5) ok(`${r.id} ${place}`, 'few', '5 or more')
}
for (const [f, list] of Object.entries(FAMILIES))
  for (const s of list) {
    const v: string[] = []
    const main: string[] = []
    for (const x of partsOf(s.line))
      if (x.k === 'blank') {
        v[x.i] = x.eg
        if (!x.opt) main[x.i] = x.eg
      }
    ok(`${f}: ${s.tile} is a strong line`, coachBullet(fill(s.line, v))?.strength, 3)
    ok(
      `${f}: ${s.tile} works without the bonus`,
      fill(s.line, main).length > 8 && !/[{}[\]|]/.test(fill(s.line, main)),
      true
    )
    ok(`${f}: ${s.tile} is empty until filled`, fill(s.line, []), '')
  }
ok(
  'verb',
  withVerb(
    'Responsible for selling two wheelers',
    verbsFor('Responsible for selling two wheelers')[0]
  ),
  'Sold two wheelers'
)
ok(
  'verb 2',
  withVerb('Helped in making posters', verbsFor('Helped in making posters')[0]),
  'Made posters'
)
ok('verb 3', withVerb('Worked on the college fest', 'Ran'), 'Ran the college fest')
ok(
  'number',
  withNumber('Ran the college fest.', NUMBERS[0], '5000'),
  'Ran the college fest for 5,000 people'
)
ok('tidy', autoTidy('succesfully managed various vendors'), 'Managed vendors')
ok(
  'score waits for weak lines',
  [gameScore(100, 6, 0), gameScore(100, 6, 2), gameScore(100, 3, 9)],
  [100, 94, 45]
)
const w0 = weakLines(p)[0]
ok(
  'keeping a line counts as answered',
  weakLeft(
    p,
    w0.needs.map((n) => skipKeyOf(n, w0))
  ).length,
  weakLines(p).length - 1
)
// a good answer must never lower the score
{
  const r = read(LOW)
  const scoreOf = (x: typeof r) =>
    gameScore(scoreBuiltResume(x)?.raw ?? 0, x.experience[0].bullets.length, weakLeft(x, []).length)
  const one = {
    ...r,
    experience: [
      {
        ...r.experience[0],
        bullets: r.experience[0].bullets.map((b, i) => (i ? b : 'Sold two wheelers')),
      },
    ],
  }
  const two = {
    ...r,
    experience: [
      {
        ...r.experience[0],
        bullets: r.experience[0].bullets.map((b, i) => (i ? b : 'Sold two wheelers at 12 a week')),
      },
    ],
  }
  ok('swapping the opener does not cost points', scoreOf(one) >= scoreOf(r), true)
  ok('adding the number earns points', scoreOf(two) > scoreOf(one), true)
  console.log('score path', scoreOf(r), scoreOf(one), scoreOf(two))
}
ok('weak count', weakLines(p).length > 2, true)
console.log(bad ? `${bad} failed` : 'resume game: all checks pass')
process.exit(bad ? 1 : 0)
