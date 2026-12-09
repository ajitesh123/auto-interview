// Worked case studies per role: /<slug>/case-studies.
// Rules: cases and solutions are written by us and labelled as worked examples. Numbers inside a
// case are stated assumptions for practice (never presented as market facts), and every sum
// shown must reconcile. Everything renders in the server HTML (steps sit in <details>).

export interface CaseStep {
  title: string
  /** What to do in this step, in plain words. */
  body: string
  /** A line the candidate could actually say. */
  say?: string
}

export interface RoleCase {
  id: string
  /** Short type label, e.g. "Product design". */
  type: string
  tone: 'sun' | 'blue' | 'leaf' | 'white'
  title: string
  /** The prompt as an interviewer would say it. */
  prompt: string
  minutes: number
  /** What the interviewer is scoring. */
  tests: string
  /** Assumptions the worked answer uses (shown before the steps). */
  assumptions?: string[]
  steps: CaseStep[]
  /** The 30-second summary to close with. */
  close: string
  mistakes: string[]
  /** 4–5 things the reader ticks after answering out loud. */
  selfCheck: string[]
  followUps: string[]
  /** Matching practice on the hub. */
  practice?: { label: string; href: string }
}

export interface RoleCases {
  slug: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  /** One-line answer shown first (quotable). */
  directAnswer: string
  lastUpdated: string // YYYY-MM-DD
  /** How to use a case: the method shown as numbered cards. */
  method: { title: string; body: string }[]
  cases: RoleCase[]
  faqs: { q: string; a: string }[]
}
