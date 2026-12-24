// Playable cases on the role guides (25 Dec 2026). Each case is a short interview case the reader
// plays one decision at a time. Rules: written by us as worked examples; every number is a stated
// practice assumption (never a market fact); every sum shown must reconcile; every word renders in
// the server HTML (rounds not yet reached are only hidden, not fetched).

export interface CaseOption {
  text: string
  /** 2 = what a strong candidate does, 1 = reasonable but weaker, 0 = a common mistake */
  pts: 0 | 1 | 2
  why: string
}

export interface CaseRound {
  /** What just happened or what the interviewer says. */
  scene: string
  /** Data revealed this round, as short rows. Sums must reconcile. */
  data?: { label: string; value: string }[]
  q: string
  options: CaseOption[]
}

export interface CaseGame {
  id: string
  type: string
  title: string
  /** The prompt as an interviewer would say it. */
  prompt: string
  minutes: number
  assumptions: string[]
  rounds: CaseRound[]
  /** The 30-second close a strong candidate gives. */
  close: string
  /** One line: what this case teaches. */
  lesson: string
}
