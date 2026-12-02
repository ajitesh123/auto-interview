# Part 1, Dec 2 2026: reported-question proof on the homepage, hub question-bank fix, mobile fixes

## What the reader can do after this

- On the homepage, see for each of the 11 role guides how many questions were reported by real
  candidates (or published by the firms) and where they were asked, before clicking: "27 reported ·
  from Meta, Google and Flipkart and 5 more". Guides with no reports say so plainly ("Practice
  questions written for this role").
- On the Product Manager, Strategy & Operations, Chief of Staff, Growth and Founder's Office hubs,
  see the question-bank chart that was silently missing (it counted only `source` fields and
  ignored questions written as "(Asked at X, per Y)", so it returned null or understated).
- On /free-mock-interview, jump to every role guide (all 11, the three matching the interview types
  first) instead of 6 hand-picked ones; Management Consultant was missing although "Consulting case"
  is one of the four interview types.
- On a phone, read a blog post without the floating back/home pill covering the Tough Tongue AI
  card's second button (pill now md+ only; the sticky site nav and the browser cover back/home; on phones this also drops scroll-to-top and jump-to-comments, and the pill is hidden on the legacy AppLayout pages too).

## Why (findings, Dec 2 walk)

- Benchmark Vercel (Dec 1): proof numbers are attributed in the same line. Benchmark Perplexity
  (Dec 2): sources are shown before the answer and in order. Our homepage role cards said only
  "30 interview questions with model answers" for every role, hiding that 168 of 339 are
  reported by candidates or published by the firms, most with a firm name.
- Hub question-bank Figure: `g.questions.filter((q) => q.source)` → 0 reported on the PM hub
  (27 reported in the hero) → chart not rendered.

## Data sources (all computed at build time; no typed numbers)

- `data/roleHubs/*.ts` questions: reported = has `source` or "(Asked at X, per Y)";
  firm = askedAt, or the first word of a non-platform `source.label` (Glassdoor, AmbitionBox, etc.
  are platforms, not firms), with trailing role words (APM/PM/BA/SDE) and " in a … loop" removed.
- Shared helper: `components/roleHub/questionUtils.ts` → `isReported`, `askedFirm`, `reportedSummary`.

## Visuals and motion

- A 4 px reported-share bar per role card (bg-muted track, bg-signal fill), filled by a CSS
  scroll-driven animation as the card enters view (reverses on scroll-up); off under reduced motion and in browsers
  without view timelines (they show the final width).

## Also

- `app/layout.tsx` body: `bg-[#fafafa] text-[#171717]` → `bg-bg text-fg` tokens (same colours).

## Measure

- Homepage → hub click-through (GA4 when Rahul gives access); hub question-bank chart present on
  all hubs with reports. Check back Dec 9.
