import { askedFirm, splitAsked, toCriteria } from '@/components/roleHub/questionUtils'
import { PICKER_ROLES } from '@/data/pickerRoles'
import { ROLE_HUBS } from '@/data/roleHubs'
import { kindOf, type QuestionKind } from './analyse'

/* Server only: picks questions for the "Say it out loud" warm-up from the role guides. The client
   gets the finished list as a prop, so the guides themselves never reach the browser bundle. */

export interface SpeakQuestion {
  q: string
  kind: QuestionKind
  company?: string
  listenFor: string[]
}

export interface SpeakRole {
  slug: string
  name: string
  guide: string
  /** In order; each round takes the next ROUND questions */
  questions: SpeakQuestion[]
}

export const ROUND = 5
const PER_ROLE = ROUND * 2

/* Needs a screen, code or paper, or is not a question to answer in two minutes */
const NOT_SPOKEN =
  /^practice \(|share your screen|15 minutes|lines of|sql query|group by|pivot|dataframe|write a|σ|unit circle|they asked|asked about|short case: if|circle using|calculate|given (a|an|the|data|student|customer)|these three cars|given vendors|^bias in|an influencer|quantity by|^what is finance|how much paint|mckinsey, national|each cell holds|toma \(|set of stripe products/i

function pool(slug: string): SpeakQuestion[] {
  const hub = ROLE_HUBS[slug]
  if (!hub) return []
  const seen = new Set<string>()
  const out: SpeakQuestion[] = []
  for (const g of hub.questionGroups)
    for (const item of g.questions) {
      const text = splitAsked(item.q)
        .text.replace(/\s*\((?:A scenario|A format|For freshers|Leadership)[^)]*\)\s*$/, '')
        .replace(/^“|”$/g, '')
        .trim()
      const listenFor = toCriteria(item.lookFor, item.criteria)
      if (!listenFor.length || text.length < 12 || text.length > 150) continue
      if ((text.match(/\?/g) ?? []).length > 2) continue
      if (NOT_SPOKEN.test(text) || seen.has(text)) continue
      if (!/\?$|^(tell|walk|describe|explain|name|how|why|a time|a past|give)/i.test(text)) continue
      seen.add(text)
      out.push({ q: text, kind: kindOf(text), company: askedFirm(item), listenFor })
    }
  return out
}

/** Each round: one about you, two stories, two role questions, easiest to start with first. */
function rounds(all: SpeakQuestion[]): SpeakQuestion[] {
  const of = (k: QuestionKind) => all.filter((q) => q.kind === k)
  const queue = { about: of('about'), story: of('story'), think: spread(of('think')) }
  const out: SpeakQuestion[] = []
  const take = (k: QuestionKind) => {
    const q = queue[k].shift()
    if (q) out.push(q)
    return Boolean(q)
  }
  while (out.length < PER_ROLE) {
    const before = out.length
    for (const k of ['about', 'story', 'think', 'story', 'think'] as const) {
      if (out.length >= PER_ROLE) break
      if (!take(k) && !take('think') && !take('story')) take('about')
    }
    if (out.length === before) break
  }
  return out.slice(0, Math.floor(out.length / ROUND) * ROUND)
}

/** Not five questions in a row from the same part of the guide */
function spread<T>(list: T[]): T[] {
  const step = Math.max(1, Math.floor(list.length / 4))
  const out: T[] = []
  for (let s = 0; s < step; s++) for (let i = s; i < list.length; i += step) out.push(list[i])
  return out
}

/* "Any role": common questions, each from a guide whose points fit every job. The last few are
   spares: the guides change, and a round needs five. */
const COMMON: [RegExp, string][] = [
  [/^tell me about yourself/i, 'chief-of-staff'],
  [/^tell me about a time you failed/i, 'business-analyst'],
  [/^why should we hire you/i, 'software-engineer'],
  [/^tell me about a proud achievement/i, 'management-consultant'],
  [/^tell me about a time you had to make a difficult decision/i, 'product-manager'],
  [/^what are your strengths and weaknesses/i, 'software-engineer'],
  [/^tell me about a time where you led a team/i, 'management-consultant'],
  [/^how would you handle a team conflict/i, 'software-engineer'],
  [/^tell me about a time you disagreed with your manager/i, 'chief-of-staff'],
  [/^tell me something that.s not in your resume/i, 'software-engineer'],
  [/^tell me about a mistake you made/i, 'chief-of-staff'],
  [/^how do you take criticism/i, 'data-analyst'],
]

function anyRole(): SpeakRole {
  const questions = COMMON.flatMap(([re, slug]) => pool(slug).find((q) => re.test(q.q)) ?? [])
  return {
    slug: 'any',
    name: 'Any role',
    guide: '/interview-questions',
    questions: questions
      .slice(0, Math.min(PER_ROLE, Math.floor(questions.length / ROUND) * ROUND))
      .map(({ q, kind, listenFor }) => ({ q, kind, listenFor })),
  }
}

export const SPEAK_ROLES: SpeakRole[] = [
  anyRole(),
  ...PICKER_ROLES.map((r) => ({
    slug: r.slug,
    name: r.name,
    guide: r.guide,
    questions: rounds(pool(r.slug)),
  })),
].filter((r) => r.questions.length >= ROUND)
