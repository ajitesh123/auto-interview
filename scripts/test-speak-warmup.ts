/**
 * Checks for the "Say it out loud" warm-up rules (data/speakWarmup). Run: npx tsx scripts/test-speak-warmup.ts
 * Odd inputs must never crash or praise, and the counts must match what a person would count.
 */
import {
  analyse,
  bestOf,
  clock,
  compare,
  countsOf,
  kindOf,
  type QuestionKind,
} from '../data/speakWarmup/analyse'
import { SPEAK_ROLES, ROUND } from '../data/speakWarmup/questions'
import { joinSession, readSession } from '../data/speakWarmup/transcript'

let pass = 0
let fail = 0
const ok = (name: string, cond: boolean, got?: unknown) => {
  if (cond) pass++
  else {
    fail++
    console.log(`FAIL ${name}`, got === undefined ? '' : JSON.stringify(got))
  }
}
const is = (name: string, got: unknown, want: unknown) =>
  ok(name, JSON.stringify(got) === JSON.stringify(want), got)
const run = (t: string, seconds: number | null = 80, kind: QuestionKind = 'story') =>
  analyse(t, { kind, seconds })
const rep = (s: string, n: number) => Array(n).fill(s).join(' ')

/* ---- odd inputs ---- */
for (const t of ['', '   ', '...', '?!', '—', '\n\n', undefined as never, null as never]) {
  const a = run(t, 5)
  ok(`empty ${JSON.stringify(t)}`, a.words === 0 && a.good === null && a.fix === 'short', a)
}
const two = run('hello sir', 3)
ok('two words', two.words === 2 && two.fix === 'short' && two.good === null && two.wpm === null)
ok('two words text', two.fixBody.includes('2 words'), two.fixBody)
is('one word', run('hello', 3).fixBody.slice(0, 16), 'That was 1 word.')
for (const seconds of [0, -4, NaN, Infinity, null, undefined])
  ok(
    `seconds ${seconds}`,
    analyse('I built a small tool', { kind: 'story', seconds }).seconds === null
  )
const long = run(rep('I called the client and we fixed the report together that day', 34), 200)
ok('400 words long', long.words > 400 && long.fix === 'long', long.fix)
ok(
  '400 typed words',
  run(rep('I called the client and fixed the report with care', 45), null).fix === 'long'
)
ok('same word 300 times', run(rep('sales', 300), 90).words === 300)
ok('hindi text does not crash', run('मैंने टीम के साथ काम किया और रिपोर्ट बनाई', 20).words >= 0)
ok('emoji and html', run('<b>I built</b> it 😀 & shipped', 20).words > 0)

/* the pieces always join back to the answer */
const messy = 'Um, so like, I I built  the   tool, you know, and it was like really slow. So yeah.'
is(
  'segments join back',
  run(messy)
    .segments.map((s) => s.text)
    .join(''),
  messy.replace(/\s+/g, ' ')
)

/* ---- filler words ---- */
const f = (t: string) => run(t).fillers
is('real like: verb', f('I like working with data and I would like to learn more'), 0)
is('real like: compare', f('a tool like Excel and things like that'), 0)
is('real like: looks like', f('it looks like the numbers were wrong'), 0)
is('filler like, commas', f('it was, like, very late'), 1)
is('filler like, no commas', f('and like we had no data and it was like really slow'), 2)
is('um uh', f('um I uh made umm the uhh list erm'), 5)
is('real you know', f('do you know how to run it and if you know the answer'), 0)
is('filler you know', f('the client was you know angry'), 1)
is('real kind of', f('what kind of data and this kind of work'), 0)
is('filler kind of', f('it was kind of slow'), 1)
is('so yeah', f('so yeah that was it'), 1)
is('repeated small words', f('I I went to the the office'), 2)
is('Indian doubling is fine', f('we had different different clients and small small tasks'), 0)
is('long answer: hmm', f('hmm let me think'), 1)
is('"summer" is not um', f('last summer the human number album'), 0)

/* ---- numbers ---- */
const num = (t: string) => run(t).numberText
is('percent digits', num('we cut costs by 20% in a month'), '20% in')
is('words', num('we called three hundred customers'), 'three hundred customers')
is('lakh', num('a saving of two lakh rupees'), 'two lakh rupees')
is('rupees', num('it cost ₹5,000 only'), '₹5,000 only')
is('year is not a number', num('in 2022 I joined the team'), null)
is('spoken year', num('in twenty twenty two I joined'), null)
is('spoken year 2', num('in two thousand nineteen I joined'), null)
is('academic year', num('in 2021-22 I joined'), null)
is('one of them', num('one of the best teams and no one knew'), null)
is('one week', num('we had one week left'), 'one week')
is('doubled', num('signups doubled after that'), 'doubled after')
is('B2B is not a number', num('a B2B product in Q3'), null)
is('by half', num('we cut it by half'), 'half')

/* ---- I, we, actions, result, story parts ---- */
const weak =
  'We had a big launch last year and the timeline was really tight. There were a lot of dependencies and our team was stretched so we ended up slipping a bit. We kept talking to them and we think communication is really important in those situations and we always try to do that in our team when we can and it is something we care about.'
is('we-heavy answer', run(weak, 70).fix, 'we')
const strong =
  'Last year at my internship the sales report took two days every week. My task was to make it faster before the month end. I spoke to the three people who used it, I listed what they needed and I built one sheet that pulled the data by itself. I tested it with my manager for a week. As a result the report took 20 minutes and the team stopped working late on Fridays. I learned to ask people first before I build anything. That is why I now start every project by sitting with the people who will use it, even if it is only for an hour, because it saves days later on.'
const s = run(strong, 62)
is('strong: story parts', s.star, { situation: true, task: true, action: true, result: true })
is('strong: nothing to fix', s.fix, 'none')
ok(
  'strong: all checks met',
  s.checks.every((c) => c.ok),
  s.checks
)
const indian =
  'Actually I was handling the front desk at my previous company only. One customer was having one issue with the bill and he was shouting. I have spoken to him politely and I told him I will revert by evening. I was asked to close it same day. I had checked with accounts team and did the needful. Finally the customer was happy and he gave good feedback.'
const ind = run(indian, 62)
is('Indian English: story parts', ind.star, {
  situation: true,
  task: true,
  action: true,
  result: true,
})
ok('Indian English: I counted', ind.i >= 5 && ind.we === 0, [ind.i, ind.we])
is(
  'I think is not action',
  run(rep('I think it is good and I feel nice about that', 9)).star?.action,
  false
)
is(
  'I did not is not action',
  run(rep('I did not do it so they asked my friend', 9)).star?.action,
  false
)
ok('no result', !run(rep('I called the client and asked for the file', 9)).hasResult)
is('think: no story checks', run(strong, 70, 'think').star, null)
ok('think: no result check', !run(strong, 70, 'think').checks.some((c) => c.id === 'result'))
is('typed: no pace', run(strong, null).wpm, null)
is(
  'fast',
  run(
    rep('I built the 3 tools for a client and as a result it worked well last year had to', 14),
    70
  ).fix,
  'fast'
)

/* praise must be true, and never the same point as the fix */
for (const a of [
  s,
  ind,
  run(weak, 70),
  run(rep('we did it', 40), 70),
  run('I called 5 people', 20),
]) {
  ok('number praise is true', !/number/.test(a.good ?? '') || a.hasNumber)
  ok('result praise is true', !/ended/.test(a.good ?? '') || a.hasResult)
}

/* ---- saved counts hold no words ---- */
const saved = JSON.stringify(countsOf(s))
ok('no words saved', !/internship|sheet|minutes|Friday/.test(saved), saved)

/* ---- compare and best ---- */
const a1 = countsOf(run(weak, 40))
const a2 = countsOf(s)
ok(
  'second try better',
  compare(a1, a2).filter((r) => r.change === 'better').length >= 3,
  compare(a1, a2)
)
ok(
  'same try is same',
  compare(a2, a2).every((r) => r.change === 'same')
)
ok(
  'worse shows as worse',
  compare(a2, a1).some((r) => r.change === 'worse')
)
is('best of', [bestOf([]), bestOf([a1, a2]), bestOf([a2, a1]), bestOf([a2, a2])], [-1, 1, 0, 1])
is('clock', [clock(0), clock(65), clock(119.6)], ['0:00', '1:05', '2:00'])

/* ---- kinds ---- */
is(
  'kinds',
  [
    'Tell me about a time you failed.',
    'Tell me about yourself.',
    'What is the time value of money?',
    'How do you handle travelling to customer sites 25–50% of the time?',
    'Why this company?',
    'Walk me through an AI feature or project you built.',
    'How would you improve Google Calendar?',
    'Have you had a conflict at work? How did you resolve it?',
  ].map(kindOf),
  ['story', 'about', 'think', 'think', 'about', 'story', 'think', 'story']
)

/* ---- speech pieces ---- */
const F = (text: string) => ({ text, final: true })
const I = (text: string) => ({ text, final: false })
const settled = (p: { text: string; final: boolean }[], phone: boolean) =>
  readSession(p, phone).settled
is(
  'android growing copies',
  settled([F('so'), F('so last'), F('so last year'), F('so last year I led')], true),
  'so last year I led'
)
is('android exact copy', settled([F('I led a team'), F('I led a team')], true), 'I led a team')
is(
  'android corrected copy',
  settled([F('I let a team of'), F('I led a team of five')], true),
  'I led a team of five'
)
is(
  'android late short copy',
  settled([F('I led a team of five'), F('I led a team')], true),
  'I led a team of five'
)
is(
  'android new sentence',
  settled([F('I led a team of five'), F('we shipped it')], true),
  'I led a team of five we shipped it'
)
is(
  'computer pieces',
  settled([F('I led a team'), F(' and we shipped')], false),
  'I led a team and we shipped'
)
is('computer: real repeat kept', settled([F('no'), F('no')], false), 'no no')
is('interim', readSession([F('I led'), I('a te'), I('am')], false), {
  settled: 'I led',
  interim: 'a te am',
})
is(
  'android final and interim copy',
  readSession([F('I led a team'), I('I led a team')], true).interim,
  'I led a team'
)
is(
  'android final and interim copy, once only',
  readSession([F('I led a team'), I('I led a team')], true).settled,
  ''
)
is(
  'restart repeats last sentence',
  joinSession('so I called the client', 'I called the client', true),
  'so I called the client'
)
is(
  'restart new sentence',
  joinSession('so I called the client', 'then I wrote', true),
  'so I called the client then I wrote'
)
is(
  'join empty',
  [joinSession('', '', true), joinSession('a', ' ', true), joinSession('', 'b', false)],
  ['', 'a', 'b']
)

/* ---- questions ---- */
ok('at least 15 roles', SPEAK_ROLES.length >= 15, SPEAK_ROLES.length)
for (const r of SPEAK_ROLES) {
  ok(`${r.slug}: full rounds`, r.questions.length >= ROUND && r.questions.length % ROUND === 0)
  ok(`${r.slug}: no doubles`, new Set(r.questions.map((q) => q.q)).size === r.questions.length)
  ok(
    `${r.slug}: points`,
    r.questions.every((q) => q.listenFor.length > 0)
  )
}

console.log(`${pass} passed, ${fail} failed`)
if (fail) process.exit(1)
