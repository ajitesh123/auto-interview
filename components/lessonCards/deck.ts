// Server-side helper: build a practice deck from a role hub's real questions (never import into
// a 'use client' file's module scope beyond types).
import type { RoleHub } from '@/data/roleHubs/types'
import { askedFirm, splitAsked, toCriteria } from '@/components/roleHub/questionUtils'
import type { DeckCard } from './PracticeDeck'

/**
 * Pick up to `count` questions that make good cards: 2–5 tickable criteria, a readable length,
 * reported questions first, and spread across the hub's question groups.
 */
const GENERIC =
  /^(tell me about yourself|why (do you want|this|us|should)|walk me through your (cv|resume)|what are your (strengths|weaknesses))/i

export function deckFor(hub: RoleHub, count = 10, withRole = false): DeckCard[] {
  const all = hub.questionGroups.flatMap((g, gi) =>
    g.questions.map((q) => {
      const criteria = toCriteria(q.lookFor, q.criteria)
      const { text } = splitAsked(q.q)
      const company = askedFirm(q)
      return {
        gi,
        card: {
          q: text,
          role: withRole ? hub.shortName : undefined,
          company,
          round: q.round,
          criteria,
        },
        rank:
          (company ? 0 : 2) +
          (GENERIC.test(text) ? 3 : 0) +
          (text.length > 150 ? 1 : 0) +
          (text.length < 30 ? 1 : 0),
      }
    })
  )
  const ok = all
    .filter(
      (c) => c.card.criteria.length >= 2 && c.card.criteria.length <= 5 && c.card.q.length <= 200
    )
    .sort((a, b) => a.rank - b.rank)
  // Best cards first, at most 2 from any one question group so the deck covers the rounds
  const out: DeckCard[] = []
  const perGroup = new Map<number, number>()
  for (const c of ok) {
    if (out.length >= count) break
    const used = perGroup.get(c.gi) ?? 0
    if (used >= 2) continue
    perGroup.set(c.gi, used + 1)
    out.push(c.card)
  }
  for (const c of ok) {
    if (out.length >= count) break
    if (!out.includes(c.card)) out.push(c.card)
  }
  return out
}
