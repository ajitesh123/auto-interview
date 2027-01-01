/**
 * Turns what the browser's speech recognition sends into one clean piece of text.
 *
 * Android Chrome marks half-heard text as final (often with confidence 0), sends the same sentence
 * again, and sends growing copies ("so", "so last", "so last year") as separate results. Adding those
 * up gives "so so last so last year". So: rebuild the text of a listening session from ALL its
 * results each time, and let a growing copy replace the piece before it.
 * Pure functions. Tests: npx tsx scripts/test-speak-warmup.ts
 */

export interface HeardPiece {
  text: string
  final: boolean
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s']/gu, '')
    .split(/\s+/)
    .filter(Boolean)

/** Is `b` the same sentence as `a`, grown or repeated? `loose` is for phones. */
function grows(a: string, b: string, loose: boolean) {
  const x = norm(a)
  const y = norm(b)
  if (!x.length || y.length < x.length) return false
  // Same word in the same place: a growing copy may correct a word on the way
  const same = x.filter((w, i) => w === y[i]).length
  if (loose) return same >= Math.max(1, Math.ceil(x.length * 0.6))
  // On a computer, pieces are normally separate: only a clear full copy counts
  return x.length >= 4 && same === x.length
}

/** All results of one session -> the settled text and the part still being heard */
export function readSession(pieces: HeardPiece[], phone: boolean) {
  const done: string[] = []
  let interim = ''
  for (const p of pieces) {
    const text = p.text.trim()
    if (!text) continue
    if (!p.final) {
      interim = interim && !grows(interim, text, phone) ? `${interim} ${text}` : text
      continue
    }
    const last = done[done.length - 1]
    if (last !== undefined && grows(last, text, phone)) done[done.length - 1] = text
    else if (last !== undefined && phone && grows(text, last, true) && norm(text).length > 2) {
      // a shorter late copy of what we already have: ignore it
    } else done.push(text)
  }
  const settled = done.join(' ')
  // Android can send the final text and still list the same words as interim
  const last = done[done.length - 1]
  if (interim && last !== undefined && phone) {
    if (grows(last, interim, true)) {
      done[done.length - 1] = ''
      return { settled: done.filter(Boolean).join(' '), interim }
    }
    if (grows(interim, last, true)) interim = ''
  }
  return { settled, interim }
}

/** Add a finished session to the answer. Phones sometimes send the last sentence again after a restart. */
export function joinSession(answer: string, session: string, phone: boolean) {
  const s = session.trim()
  if (!s) return answer
  if (!answer) return s
  const a = norm(answer)
  const b = norm(s)
  const repeat =
    phone && b.length >= 3 && a.length >= b.length && a.slice(-b.length).join(' ') === b.join(' ')
  return repeat ? answer : `${answer} ${s}`
}
