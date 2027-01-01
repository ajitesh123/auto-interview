/**
 * Resignation letter maker (1 Jan 2027). Plain templates, no AI. Everything runs in the browser;
 * the page also renders every letter on the server with the sample details, so the full text is in the HTML.
 * Dates use the notice-period engine, so the last working day here matches /notice-period-calculator.
 */
import { compute, isValidISO, SAMPLE as NP_SAMPLE, type Unit } from '@/data/noticePeriod/engine'

export type Reason = 'none' | 'newjob' | 'study' | 'family' | 'health' | 'move'

export interface Inputs {
  myName: string
  role: string
  company: string
  manager: string
  resign: string // YYYY-MM-DD
  notice: number
  unit: Unit
  early: string // the earlier last day you are asking for, '' if none
  reason: Reason
  thanks: string // one true thing you are thankful for, '' to leave out
  handover: string // who or what, '' to leave out
  phone: string
  email: string
}

export const REASONS: { id: Reason; name: string; line: string }[] = [
  { id: 'none', name: 'No reason given', line: '' },
  { id: 'newjob', name: 'New job', line: 'I have accepted another opportunity.' },
  { id: 'study', name: 'Higher studies', line: 'I am leaving to continue my studies.' },
  { id: 'family', name: 'Family', line: 'I am leaving for family reasons.' },
  { id: 'health', name: 'Health', line: 'I am leaving for health reasons.' },
  { id: 'move', name: 'Moving city', line: 'I am moving to another city.' },
]

/** Fictional sample. */
export const SAMPLE: Inputs = {
  myName: 'Priya Nair',
  role: 'Data Analyst',
  company: 'Sample Retail Pvt Ltd',
  manager: 'Arjun',
  resign: '2027-01-04',
  notice: 60,
  unit: 'days',
  early: '2027-02-05',
  reason: 'newjob',
  thanks: 'the chance to build the weekly sales report',
  handover: 'the weekly sales report and the open data requests',
  phone: '98xxxxxx10',
  email: 'priya.nair@example.com',
}

export const BLANK: Inputs = {
  ...SAMPLE,
  myName: '',
  role: '',
  company: '',
  manager: '',
  early: '',
  reason: 'none',
  thanks: '',
  handover: '',
  phone: '',
  email: '',
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
/** "4 January 2027", or a gap to fill when the date is missing. */
export function longDate(d: string): string {
  if (!isValidISO(d)) return '[date]'
  const [y, m, day] = d.split('-').map(Number)
  return `${day} ${MONTHS[m - 1]} ${y}`
}

/** Last working day: calendar days from the day after you resign. '' when it cannot be worked out. */
export function lastDay(i: Inputs): string {
  if (!isValidISO(i.resign) || !Number.isFinite(i.notice) || i.notice < 0 || i.notice > 400)
    return ''
  if (i.notice === 0) return i.resign
  return compute({
    ...NP_SAMPLE,
    resign: i.resign,
    length: i.notice,
    unit: i.unit,
    count: 'calendar',
    start: 'next',
    monthRule: 'calendar',
    holidays: [],
    leave: 0,
  }).lwd
}

export type LetterId =
  | 'simple'
  | 'email'
  | 'immediate'
  | 'personal'
  | 'early'
  | 'relieving'
  | 'goodbye'

export interface Letter {
  subject: string
  body: string
}

export const LETTERS: {
  id: LetterId
  name: string
  kind: 'Letter' | 'Email'
  when: string
  tip: string
}[] = [
  {
    id: 'simple',
    name: 'Simple resignation letter',
    kind: 'Letter',
    when: 'The standard one',
    tip: 'Hand it over or attach it after you have told your manager in person or on a call. Keep a copy with the date you sent it.',
  },
  {
    id: 'email',
    name: 'Resignation email',
    kind: 'Email',
    when: 'Short, to your manager and HR',
    tip: 'Send it from your work address and copy your personal one, so you still have the date and the text after your access ends.',
  },
  {
    id: 'immediate',
    name: 'Immediate resignation letter',
    kind: 'Letter',
    when: 'When you cannot serve notice',
    tip: 'This asks; it does not decide. Your contract may let the employer recover pay for the days you do not serve, so read that clause first.',
  },
  {
    id: 'personal',
    name: 'Resignation letter for personal reasons',
    kind: 'Letter',
    when: 'Family, health, a move',
    tip: 'You do not have to explain. One line is enough, and you can say you would rather keep the details private.',
  },
  {
    id: 'early',
    name: 'Early release request',
    kind: 'Email',
    when: 'Your new job starts sooner',
    tip: 'Send it after your resignation is acknowledged. Offer a handover finished before the date you ask for.',
  },
  {
    id: 'relieving',
    name: 'Relieving letter and final settlement request',
    kind: 'Email',
    when: 'In your last week, or after you leave',
    tip: 'Ask for dates in writing. Your next employer will usually want the relieving letter for the background check.',
  },
  {
    id: 'goodbye',
    name: 'Goodbye email to colleagues',
    kind: 'Email',
    when: 'On your last day',
    tip: 'Send it an hour or two before you leave. One true memory beats a long list of names.',
  },
]

const gap = (v: string, g: string) => v.trim() || `[${g}]`
const noStop = (v: string) => v.trim().replace(/[.\s]+$/, '')

function noticeText(i: Inputs): string {
  const one = i.notice === 1
  const u = i.unit === 'days' ? 'day' : i.unit === 'weeks' ? 'week' : 'month'
  return `${i.notice} ${u}${one ? '' : 's'}`
}

function sign(i: Inputs, contact = false): string {
  const c = contact ? [i.phone.trim(), i.email.trim()].filter(Boolean).join(' | ') : ''
  return [`Regards,`, gap(i.myName, 'your name'), gap(i.role, 'your role'), c]
    .filter(Boolean)
    .join('\n')
}

const block = (...p: (string | false)[]) => p.filter(Boolean).join('\n\n')

export function write(id: LetterId, i: Inputs): Letter {
  const me = gap(i.myName, 'your name')
  const role = gap(i.role, 'your role')
  const co = gap(i.company, 'company')
  const boss = gap(i.manager, "manager's name")
  const lwd = longDate(lastDay(i))
  const sent = longDate(i.resign)
  const reason = REASONS.find((r) => r.id === i.reason)?.line ?? ''
  const thanks = noStop(i.thanks)
  const hand = noStop(i.handover)
  const handLine = hand
    ? `Before I leave I will hand over ${hand}, and I am happy to help train whoever takes it on.`
    : 'Before I leave I will write up my open work and hand it over to whoever you choose.'
  const thanksLine = thanks
    ? `Thank you for ${thanks}.`
    : 'Thank you for the support during my time here.'

  switch (id) {
    case 'simple':
      return {
        subject: `Resignation: ${me}, ${role}`,
        body: block(
          sent,
          `To: ${boss}\n${co}`,
          `Subject: Resignation from the post of ${role}`,
          `Dear ${boss},`,
          `I am resigning from my position as ${role} at ${co}. My notice period is ${noticeText(i)}, so my last working day will be ${lwd}.`,
          reason,
          handLine,
          `${thanksLine} Please confirm my last working day and the steps for my final settlement and relieving letter.`,
          sign(i, true)
        ),
      }
    case 'email':
      return {
        subject: `Resignation: ${me}, last working day ${lwd}`,
        body: block(
          `Hi ${boss},`,
          `As we discussed, I am resigning from my role as ${role}. With ${noticeText(i)} of notice from today, my last working day is ${lwd}.`,
          handLine,
          'Could you and HR reply to confirm the date?',
          thanksLine,
          sign(i)
        ),
      }
    case 'immediate':
      return {
        subject: `Resignation with immediate effect: ${me}`,
        body: block(
          sent,
          `To: ${boss}\n${co}`,
          `Subject: Resignation and request for release today`,
          `Dear ${boss},`,
          `I am resigning from my position as ${role} at ${co}, and I request that ${sent} be treated as my last working day.`,
          reason || 'I am not able to serve the notice period in my contract.',
          `I know my contract asks for ${noticeText(i)} of notice. Please let me know whether you can waive it, set my unused leave against it, or adjust it in my final settlement.`,
          `I have listed my open work${hand ? `, including ${hand},` : ''} and can answer questions by phone for the next two weeks. I will return my laptop, ID card and any other company property today.`,
          `I am sorry for the short notice. ${thanksLine}`,
          sign(i, true)
        ),
      }
    case 'personal':
      return {
        subject: `Resignation: ${me}, ${role}`,
        body: block(
          sent,
          `To: ${boss}\n${co}`,
          `Dear ${boss},`,
          `I am writing to resign from my position as ${role} at ${co}. ${
            i.reason === 'family' || i.reason === 'health' || i.reason === 'move'
              ? reason
              : 'I am leaving for personal reasons.'
          } I would prefer to keep the details private.`,
          `I will serve my notice of ${noticeText(i)}. My last working day will be ${lwd}.`,
          handLine,
          `${thanksLine} Please confirm the date in writing.`,
          sign(i, true)
        ),
      }
    case 'early': {
      const ask = isValidISO(i.early) ? longDate(i.early) : '[the earlier date you want]'
      return {
        subject: `Request for early release on ${ask}: ${me}`,
        body: block(
          `Hi ${boss},`,
          `Thank you for accepting my resignation dated ${sent}. My last working day with ${noticeText(i)} of notice is ${lwd}. I would like to ask for release on ${ask}.`,
          `To make that work, I will finish the handover${hand ? ` of ${hand}` : ''} at least three working days before that date and stay reachable for questions afterwards.`,
          'For the remaining days, please tell me which of these works for you: a waiver, setting off my unused leave, or a notice buyout. If it is a buyout, please share the amount and how it is worked out.',
          'Could you let me know by the end of this week?',
          sign(i)
        ),
      }
    }
    case 'relieving':
      return {
        subject: `Relieving letter and full and final settlement: ${me}`,
        body: block(
          'Hi HR team,',
          `My last working day at ${co} is ${lwd} (role: ${role}, resignation dated ${sent}).`,
          'Please confirm the date I will receive each of these:',
          [
            '1. Relieving letter and experience letter',
            '2. Full and final settlement, with a breakup: salary due, unused leave, bonus, notice adjustment and gratuity if it applies',
            '3. Final payslip and Form 16',
            '4. My PF exit date updated on the EPFO portal',
          ].join('\n'),
          `My laptop and ID card will be back with you by that date. ${i.email.trim() || i.phone.trim() ? `You can reach me at ${[i.email.trim(), i.phone.trim()].filter(Boolean).join(' or ')} after my access ends.` : 'My personal email and phone number are on file for after my access ends.'}`,
          sign(i)
        ),
      }
    case 'goodbye':
      return {
        subject: `Thank you, and goodbye from ${me}`,
        body: block(
          'Hi everyone,',
          `Today is my last day at ${co}.`,
          thanks
            ? `I will remember ${thanks}, and the people who helped me do it.`
            : 'I learnt a lot here, mostly from sitting next to people who were better at this than me.',
          hand
            ? `I have handed over ${hand}. Please ask ${boss} who to contact for it now.`
            : `Please ask ${boss} who to contact about my work now.`,
          `I would like to stay in touch${i.email.trim() ? `: ${i.email.trim()}` : ': [your personal email or LinkedIn link]'}.`,
          `Thank you,\n${me}`
        ),
      }
  }
}

/** Gaps still to fill, e.g. "[your name]". */
export function gaps(text: string): string[] {
  return Array.from(new Set(text.match(/\[[^\]]+\]/g) ?? []))
}
