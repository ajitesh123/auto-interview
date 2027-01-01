/**
 * Self-review after a practice coding round. The four areas follow the public rubric on
 * Tech Interview Handbook (techinterviewhandbook.org/coding-interview-rubrics, read 1 Jan 2027).
 * The behaviours, drills and "where to practise" lines are our own wording. Rules only, no AI.
 */

export type AreaId = 'communication' | 'problem' | 'code' | 'testing'

export type PracticePlace = 'bank' | 'aloud' | 'peer' | 'expert' | 'ide'

export interface Behaviour {
  id: string
  area: AreaId
  label: string
  drill: string
  place: PracticePlace
}

export const AREAS: { id: AreaId; name: string }[] = [
  { id: 'communication', name: 'Communication' },
  { id: 'problem', name: 'Problem solving' },
  { id: 'code', name: 'Technical competency (code)' },
  { id: 'testing', name: 'Testing' },
]

export const PLACES: Record<PracticePlace, string> = {
  bank: 'a question bank (LeetCode, NeetCode, HackerRank, Grind 75)',
  aloud: 'solo out loud: record yourself on your phone, or an AI interviewer',
  peer: 'a peer mock (Pramp / Aced Practice, or a friend)',
  expert: 'a paid mock with an experienced interviewer (interviewing.io and similar)',
  ide: "the company's own tool (CoderPad sandbox, CodeSignal practice)",
}

export const BEHAVIOURS: Behaviour[] = [
  {
    id: 'clarify',
    area: 'communication',
    label:
      'I asked at least two clarifying questions before planning (input size, duplicates, empty input).',
    drill:
      'Before every practice problem, write three questions you would ask. Only then read the constraints and see which ones they answer.',
    place: 'peer',
  },
  {
    id: 'plan-aloud',
    area: 'communication',
    label: 'I said my plan out loud and got a nod before I typed any code.',
    drill:
      'Use a 2-minute rule: say the approach and its time and space cost in under 2 minutes, then ask "shall I code this?"',
    place: 'aloud',
  },
  {
    id: 'narrate',
    area: 'communication',
    label: 'I kept talking while I coded; no silence longer than about 30 seconds.',
    drill:
      'Record one solved problem a day on your phone while you type. Play it back and mark every silent stretch.',
    place: 'aloud',
  },
  {
    id: 'brute',
    area: 'problem',
    label: 'I stated a simple (brute-force) solution and its cost before optimising.',
    drill:
      'For each problem, write the brute force and its Big-O in one line first. Interviewers credit a correct slow answer; silence gets nothing.',
    place: 'bank',
  },
  {
    id: 'pattern',
    area: 'problem',
    label:
      'I named the pattern (hash map, two pointers, sliding window, BFS, heap...) and why it fits.',
    drill:
      'Work one pattern a week from a list sorted by topic (Grind 75 or the NeetCode roadmap). After each problem write the one clue that pointed to the pattern.',
    place: 'bank',
  },
  {
    id: 'complexity',
    area: 'problem',
    label: 'I gave the final time and space complexity correctly without being asked.',
    drill:
      'End every solution by saying "time O(...), space O(...), because...". Check it against the editorial.',
    place: 'bank',
  },
  {
    id: 'runs',
    area: 'code',
    label: 'My code ran (or would run) on the first try, or with one small fix.',
    drill:
      'Solve with the run button off: write, trace by hand, then run once. Count how many runs you needed.',
    place: 'bank',
  },
  {
    id: 'clean',
    area: 'code',
    label: 'Clear names, small helper functions, no copy-pasted blocks.',
    drill:
      'Re-read your last five accepted solutions and rename every one-letter variable that is not a loop index.',
    place: 'bank',
  },
  {
    id: 'tooling',
    area: 'code',
    label: 'I was at ease in the editor (no autocomplete, no debugger) in my interview language.',
    drill:
      "Open the company's interview tool before the day (CoderPad has a public sandbox; CodeSignal has a practice area) and solve one problem there.",
    place: 'ide',
  },
  {
    id: 'examples',
    area: 'testing',
    label: 'I walked through a normal example by hand before saying I was done.',
    drill:
      'After coding, trace one small input line by line out loud, writing variable values as you go.',
    place: 'aloud',
  },
  {
    id: 'edges',
    area: 'testing',
    label: 'I tested edge cases (empty, one item, duplicates, negatives, very large).',
    drill:
      'Keep a five-line edge-case list and read it at the end of every problem before you submit.',
    place: 'bank',
  },
  {
    id: 'own-bug',
    area: 'testing',
    label: 'I found and fixed my own bug before the interviewer pointed it out.',
    drill:
      'Do a mock where the other person only watches. The first bug they see before you do is the habit to fix.',
    place: 'peer',
  },
]

export interface AreaResult {
  id: AreaId
  name: string
  got: number
  of: number
}

export interface RoundResult {
  total: number
  of: number
  areas: AreaResult[]
  weakest: AreaId[]
  missed: Behaviour[]
  /** Practice places for the missed behaviours, most needed first. */
  places: { place: PracticePlace; count: number }[]
  verdict: string
}

/** Never throws: unknown ids are ignored. */
export function scoreRound(checked: Iterable<string>): RoundResult {
  const set = new Set<string>()
  try {
    for (const id of checked) if (BEHAVIOURS.some((b) => b.id === id)) set.add(id)
  } catch {
    // fail safe: treat as nothing ticked
  }
  const areas: AreaResult[] = AREAS.map((a) => {
    const items = BEHAVIOURS.filter((b) => b.area === a.id)
    return {
      id: a.id,
      name: a.name,
      got: items.filter((b) => set.has(b.id)).length,
      of: items.length,
    }
  })
  const total = areas.reduce((s, a) => s + a.got, 0)
  const of = BEHAVIOURS.length
  const low = Math.min(...areas.map((a) => a.got))
  const weakest = total === of ? [] : areas.filter((a) => a.got === low).map((a) => a.id)
  const missed = BEHAVIOURS.filter((b) => !set.has(b.id))
  const counts = new Map<PracticePlace, number>()
  for (const b of missed) counts.set(b.place, (counts.get(b.place) ?? 0) + 1)
  const order: PracticePlace[] = ['bank', 'aloud', 'peer', 'expert', 'ide']
  const places = [...counts.entries()]
    .map(([place, count]) => ({ place, count }))
    .sort((a, b) => b.count - a.count || order.indexOf(a.place) - order.indexOf(b.place))
  const verdict =
    total === 0
      ? 'Nothing ticked yet. Tick what you did in your round; the drill for every unticked line is listed below.'
      : total === of
        ? 'All 12 ticked. Now do the same round with a stranger: book a peer or expert mock and see if it holds under pressure.'
        : total >= 9
          ? 'Close. Fix the few misses below; they are habits, not knowledge.'
          : total >= 5
            ? 'Solid base, uneven round. Spend the next week on the weakest area below before adding new problems.'
            : 'Early days. Pick the weakest area below and drill only that for a week; more problems alone will not fix habits.'
  return { total, of, areas, weakest, missed, places, verdict }
}
