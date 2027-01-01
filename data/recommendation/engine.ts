/**
 * Recommendation letter maker (1 Jan 2027, Rahul OK). Plain templates, no AI, runs in the browser.
 * The page also renders every letter on the server with its own sample, so the full text is in the HTML.
 * The writer's one true story does the work: the maker will not invent praise.
 */
export type Pronoun = 'she' | 'he' | 'they'
export type LetterId =
  | 'job'
  | 'student'
  | 'internship'
  | 'character'
  | 'linkedin'
  | 'ask'
  | 'thanks'

export interface Inputs {
  person: string // who is being recommended
  pronoun: Pronoun
  target: string // job, course or programme
  to: string // who reads it, '' for a general greeting
  relation: string // how the writer knows them: "manager", "project guide"
  place: string // company or college
  period: string // "two years"
  did: string // past tense: "rebuilt the weekly sales report"
  result: string // a full sentence
  strength: string // present tense: "explains numbers to people who dislike numbers"
  second: string // another one, '' to leave out
  writer: string
  writerTitle: string
  contact: string
}

export const FIELDS: { key: keyof Inputs; label: string; hint?: string; wide?: boolean }[] = [
  { key: 'person', label: 'Who is it about?' },
  { key: 'target', label: 'What is it for?', hint: 'The job, course or programme' },
  {
    key: 'relation',
    label: 'How the writer knows them',
    hint: 'Manager, professor, project guide',
  },
  { key: 'place', label: 'Company or college' },
  { key: 'period', label: 'For how long', hint: 'For example: two years' },
  { key: 'to', label: 'Who will read it', hint: 'Leave empty if you do not know' },
  {
    key: 'did',
    label: 'One thing they did',
    hint: 'Start with a verb: rebuilt, led, fixed, taught',
    wide: true,
  },
  { key: 'result', label: 'What changed because of it', hint: 'A full sentence', wide: true },
  {
    key: 'strength',
    label: 'A strength you have seen',
    hint: 'Start with a verb: explains, asks, finishes',
    wide: true,
  },
  { key: 'second', label: 'A second strength', hint: 'Optional', wide: true },
  { key: 'writer', label: 'Writer’s name' },
  { key: 'writerTitle', label: 'Writer’s title' },
  { key: 'contact', label: 'Writer’s email or phone', wide: true },
]

/** Fictional samples, one per letter, so no two samples tell the same story. */
export const SAMPLES: Record<LetterId, Inputs> = {
  job: {
    person: 'Priya Nair',
    pronoun: 'she',
    target: 'the Senior Data Analyst role',
    to: 'Hiring Manager',
    relation: 'manager',
    place: 'Sample Retail',
    period: 'two years',
    did: 'rebuilt the weekly sales report that 60 store managers depend on',
    result:
      'It used to take the team most of a Monday. Now it is ready before the first store opens, and the managers have stopped keeping their own spreadsheets.',
    strength: 'explains a number to people who do not like numbers',
    second: 'says early when a deadline is at risk, and brings a plan with the bad news',
    writer: 'Arjun Rao',
    writerTitle: 'Head of Analytics, Sample Retail',
    contact: 'arjun.rao@example.com',
  },
  student: {
    person: 'Karan Mehta',
    pronoun: 'he',
    target: 'the MSc in Computer Science',
    to: 'Admissions Committee',
    relation: 'professor for Operating Systems and final-year project guide',
    place: 'Sample Institute of Technology',
    period: 'three semesters',
    did: 'built a memory profiler for his final-year project after finding that the lab’s old one missed short-lived leaks',
    result: 'Two other project groups now use it, and he wrote the guide they learnt it from.',
    strength: 'asks the question that shows where the class has misunderstood something',
    second: 'reads the original paper when the textbook is not enough',
    writer: 'Dr. Meera Iyer',
    writerTitle: 'Associate Professor, Computer Science',
    contact: 'meera.iyer@example.edu',
  },
  internship: {
    person: 'Sara Khan',
    pronoun: 'she',
    target: 'a full-time marketing role',
    to: '',
    relation: 'internship supervisor',
    place: 'Example Foods',
    period: 'three months',
    did: 'took over our customer email list, cleaned it, and wrote the first welcome series we had ever sent',
    result: 'We still send those four emails today, with only small edits.',
    strength: 'takes feedback once and applies it everywhere',
    second: '',
    writer: 'Neha Shah',
    writerTitle: 'Marketing Manager, Example Foods',
    contact: 'neha.shah@example.com',
  },
  character: {
    person: 'Joseph Mathew',
    pronoun: 'he',
    target: 'the volunteer coordinator post',
    to: '',
    relation: 'neighbour and fellow volunteer',
    place: 'the Lakeside Community Library',
    period: 'six years',
    did: 'kept the library’s weekend reading hour going through a year when most volunteers had dropped out',
    result: 'Children who came then now help to run it.',
    strength: 'turns up when he said he would',
    second: 'makes time for people whom others find difficult',
    writer: 'Anita Dsouza',
    writerTitle: 'Retired teacher',
    contact: 'anita.dsouza@example.com',
  },
  linkedin: {
    person: 'Rohit Verma',
    pronoun: 'he',
    target: '',
    to: '',
    relation: 'teammate',
    place: 'Sample Payments',
    period: 'a year and a half',
    did: 'led the move of our billing service to a new system without a single late invoice',
    result: 'The finance team noticed only because he told them.',
    strength: 'writes things down so the rest of the team is never blocked',
    second: '',
    writer: 'Divya Menon',
    writerTitle: 'Engineering Lead',
    contact: '',
  },
  ask: {
    person: 'Karan Mehta',
    pronoun: 'he',
    target: 'the MSc in Computer Science at two universities',
    to: 'Dr. Iyer',
    relation: 'professor for Operating Systems and final-year project guide',
    place: 'Sample Institute of Technology',
    period: 'three semesters',
    did: 'built the memory profiler',
    result: 'Two other groups use it now.',
    strength: '',
    second: '',
    writer: '',
    writerTitle: '',
    contact: 'karan.mehta@example.com',
  },
  thanks: {
    person: 'Karan Mehta',
    pronoun: 'he',
    target: 'the MSc in Computer Science',
    to: 'Dr. Iyer',
    relation: '',
    place: '',
    period: '',
    did: '',
    result: '',
    strength: '',
    second: '',
    writer: '',
    writerTitle: '',
    contact: '',
  },
}

export const BLANK: Inputs = {
  person: '',
  pronoun: 'they',
  target: '',
  to: '',
  relation: '',
  place: '',
  period: '',
  did: '',
  result: '',
  strength: '',
  second: '',
  writer: '',
  writerTitle: '',
  contact: '',
}

export const LETTERS: {
  id: LetterId
  name: string
  kind: 'Letter' | 'Email' | 'Post'
  when: string
  fields: (keyof Inputs)[]
  tip: string
}[] = [
  {
    id: 'job',
    name: 'For a job',
    kind: 'Letter',
    when: 'From a manager or client',
    fields: [
      'person',
      'target',
      'relation',
      'place',
      'period',
      'to',
      'did',
      'result',
      'strength',
      'second',
      'writer',
      'writerTitle',
      'contact',
    ],
    tip: 'Check your company’s policy first. Some employers let managers confirm only dates and job title.',
  },
  {
    id: 'student',
    name: 'For a student',
    kind: 'Letter',
    when: 'College, MS, MBA or scholarship',
    fields: [
      'person',
      'target',
      'relation',
      'place',
      'period',
      'to',
      'did',
      'result',
      'strength',
      'second',
      'writer',
      'writerTitle',
      'contact',
    ],
    tip: 'Read the university’s own form before you write. Many ask set questions or give a word limit, and most want the writer to upload it directly.',
  },
  {
    id: 'internship',
    name: 'For an intern',
    kind: 'Letter',
    when: 'At the end of an internship',
    fields: [
      'person',
      'target',
      'relation',
      'place',
      'period',
      'to',
      'did',
      'result',
      'strength',
      'second',
      'writer',
      'writerTitle',
      'contact',
    ],
    tip: 'Write it in the last week, while you still remember what the intern did. One finished piece of work is enough.',
  },
  {
    id: 'character',
    name: 'Character reference',
    kind: 'Letter',
    when: 'From someone who is not a boss',
    fields: [
      'person',
      'target',
      'relation',
      'place',
      'period',
      'to',
      'did',
      'result',
      'strength',
      'second',
      'writer',
      'writerTitle',
      'contact',
    ],
    tip: 'For a court, visa or tenancy, ask what the letter must contain before you write it. Those have their own rules.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn recommendation',
    kind: 'Post',
    when: 'Short, public',
    fields: ['person', 'relation', 'place', 'period', 'did', 'result', 'strength'],
    tip: 'Keep it short enough to read without clicking “see more”. One story beats a list of adjectives.',
  },
  {
    id: 'ask',
    name: 'Email to ask for a letter',
    kind: 'Email',
    when: 'You are the one applying',
    fields: ['person', 'to', 'target', 'relation', 'place', 'did', 'contact'],
    tip: 'Ask early, give them an easy way to say no, and attach your CV and the deadline.',
  },
  {
    id: 'thanks',
    name: 'Thank-you note',
    kind: 'Email',
    when: 'After they send it',
    fields: ['person', 'to', 'target'],
    tip: 'Send it the day the letter goes in, and write again when you hear the result.',
  },
]

const P = {
  she: { sub: 'she', obj: 'her', pos: 'her' },
  he: { sub: 'he', obj: 'him', pos: 'his' },
  they: { sub: 'they', obj: 'them', pos: 'their' },
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const gap = (v: string, g: string) => v.trim() || `[${g}]`
const clause = (v: string, g: string) => gap(v, g).replace(/[.\s]+$/, '')
const sentence = (v: string, g: string) => `${clause(v, g)}.`
const block = (...p: (string | false)[]) => p.filter(Boolean).join('\n\n')
const TITLES = /^(dr|prof|mr|mrs|ms|professor)\.?$/i

/** First name, skipping a title. "[name]" stays whole. */
function first(name: string): string {
  const n = name.trim()
  if (!n) return '[name]'
  const parts = n.split(/\s+/)
  return TITLES.test(parts[0]) && parts[1] ? parts[1] : parts[0]
}

export interface Letter {
  subject: string
  body: string
}

export function write(id: LetterId, i: Inputs): Letter {
  const p = P[i.pronoun]
  const who = gap(i.person, 'full name')
  const f = first(i.person)
  const target = clause(i.target, 'job or course')
  const rel = clause(i.relation, 'manager or professor')
  const place = clause(i.place, 'company or college')
  const period = clause(i.period, 'how long')
  const did = clause(i.did, 'one thing they did')
  const result = sentence(i.result, 'what changed because of it')
  const strength = clause(i.strength, 'a strength you have seen')
  const second = i.second.trim() ? clause(i.second, '') : ''
  const greet = `Dear ${i.to.trim() || 'Sir or Madam'},`
  const sign = [
    'Sincerely,',
    gap(i.writer, 'writer’s name'),
    i.writerTitle.trim(),
    i.contact.trim(),
  ]
    .filter(Boolean)
    .join('\n')

  switch (id) {
    case 'job':
      return {
        subject: `Letter of recommendation: ${who}`,
        body: block(
          greet,
          `I recommend ${who} for ${target}. I was ${p.pos} ${rel} at ${place} for ${period}, so I have seen ${p.pos} work at close range.`,
          `The best example: ${f} ${did}. ${result}`,
          `${f} ${strength}.${second ? ` ${f} also ${second}.` : ''} That is what I would miss most.`,
          `I would hire ${p.obj} again. If it would help to talk, please write to me and I will call you back.`,
          sign
        ),
      }
    case 'student':
      return {
        subject: `Recommendation for ${who}: ${target}`,
        body: block(
          greet,
          `It is a pleasure to recommend ${who} for ${target}. I have known ${p.obj} for ${period} as ${p.pos} ${rel} at ${place}.`,
          `One piece of work shows why. ${f} ${did}. ${result}`,
          `In class, ${f} ${strength}.${second ? ` ${f} also ${second}.` : ''} Those habits matter more in advanced study than marks alone.`,
          `I believe ${f} is ready for this programme and will add to it. Please contact me if you need anything more.`,
          sign
        ),
      }
    case 'internship':
      return {
        subject: `Internship recommendation: ${who}`,
        body: block(
          greet,
          `${who} interned with us at ${place} for ${period}, and I was ${p.pos} ${rel}. I am glad to recommend ${p.obj} for ${target}.`,
          `${f} ${did}. ${result} That is unusual for someone who was with us for so short a time.`,
          `What I noticed day to day: ${f} ${strength}.${second ? ` ${f} also ${second}.` : ''}`,
          `If we had an opening, I would offer it to ${p.obj}.`,
          sign
        ),
      }
    case 'character':
      return {
        subject: `Character reference for ${who}`,
        body: block(
          greet,
          `I have known ${who} for ${period}, as a ${rel} at ${place}. I am writing in support of ${p.pos} application for ${target}.`,
          `I have never managed ${p.obj} at work, so I can speak only about the person. ${f} ${did}. ${result}`,
          `${f} ${strength}.${second ? ` ${f} also ${second}.` : ''}`,
          `I trust ${p.obj}, and I am happy to answer questions.`,
          sign
        ),
      }
    case 'linkedin':
      return {
        subject: '',
        body: block(
          `I worked with ${f} for ${period} at ${place} as ${p.pos} ${rel}. In that time ${f} ${did}. ${result}`,
          `${f} ${strength}. I would work with ${p.obj} again tomorrow.`
        ),
      }
    case 'ask':
      return {
        subject: `Request: recommendation letter for ${target}`,
        body: block(
          `Dear ${gap(i.to, 'their name')},`,
          `I am applying for ${target}, and I would like to ask whether you would be willing to write a recommendation letter for me. You were my ${rel} at ${place}, and you saw how I ${did}.`,
          'The deadline is [date]. If you agree, I will send my CV, the programme details and a half-page note on the work we did together, so that it takes as little of your time as possible.',
          'If you are short of time or would rather not, I will completely understand.',
          `Thank you,\n${who}${i.contact.trim() ? `\n${i.contact.trim()}` : ''}`
        ),
      }
    case 'thanks':
      return {
        subject: 'Thank you for the recommendation',
        body: block(
          `Dear ${gap(i.to, 'their name')},`,
          `Thank you for writing my recommendation for ${target}. I know it took time you did not have to give.`,
          'I expect to hear back by [month]. I will tell you the result either way.',
          `With thanks,\n${who}`
        ),
      }
  }
}

export function gaps(text: string): string[] {
  return Array.from(new Set(text.match(/\[[^\]]+\]/g) ?? []))
}
