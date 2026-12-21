// Deep CV pages (growth plan A.1, Dec 2026): the extra layer that lifts a /cv-templates/<role>
// page from a keyword list to the best resume page for that role.
// Rules: keyword counts come from real job posts we opened (listed in `scan.posts`, with the
// date read); every person, company and number inside a sample is made up and says so;
// pay or quota figures appear only when a post or a dated public page states them.
import type { ResumeKit } from '@/data/roleKits/types'

export interface ScanPost {
  company: string
  title: string
  location: string
  url: string
  /** The years-of-experience (or pay) phrase as the post words it */
  asks: string
}

export interface CvDeep {
  updated: string // "11 Dec 2026"
  lastmod: string // ISO date for the sitemap and schema
  /** Two sentences that answer "what should my <role> resume show?" on their own */
  answer: string
  /** What the screener checks first, as Lesson Cards (3–4) */
  firstSkim: { tag: string; title: string; body: string }[]
  scan: {
    date: string // when the posts were read
    n: number
    split: string // e.g. "8 in India, 6 in the US"
    method: string
    terms: { term: string; count: number; note?: string }[]
    /** Terms we expected and that appeared in 0 or 1 posts: worth saying out loud */
    rare: string
    posts: ScanPost[]
    /** What the posts say about years of experience, in one or two sentences */
    years: string
    /** Stated pay, quota or book size, only as the posts word them */
    stated: { label: string; value: string; source: string; url: string }[]
  }
  /** Three sample resumes by level (made-up people and numbers) */
  levels: {
    id: string
    label: string
    who: string
    headline: string
    summary: string
    bullets: string[]
    skills: string
  }[]
  bulletBank: { area: string; bullets: string[] }[]
  mistakes: { mistake: string; fix: string }[]
  check: { q: string; options: string[]; answer: number; why: string }
  faqs: { q: string; a: string }[]
  /** Feeds the Word template and the on-page preview (one-page Indian table CV) */
  sample: ResumeKit['sample']
  docx: string // public path of our own Word template
  /** Page 1 of that Word file rendered as an image (made-up sample), for image search and sharing */
  image?: { src: string; width: number; height: number }
  related: { href: string; title: string; body: string }[]
  /** Heading over the stated pay cards (default: sales wording) */
  statedTitle?: string
  /** Third mock-interview question at the end (default: "Why <role>, and why now?") */
  ctaWhy?: string
}
