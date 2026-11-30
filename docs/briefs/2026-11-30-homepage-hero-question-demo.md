# Brief: homepage hero shows the product working (Part 1, Nov 30 2026)

## Why

Backlog since Nov 14 ("Hero sections: show the product working"), repeated by the Linear (Nov 25),
Cluely (Nov 28) and Notion (Nov 30) benchmarks. The homepage hero was copy + a stats row on the
left and a plain list of 10 role links on the right: nothing on the first screen shows what the
site actually gives you. The closing MockInterviewCTA already shows the voice mock working, so the
hero shows the other core product: the reported-question bank with "what a strong answer covers".

## What the visitor can do after the change

- See one real reported interview question (company, round, month, source) in the first screen.
- Switch between three roles (Product / Data / Strategy & Ops) and watch the 3–4 points a strong
  answer covers tick through, with a coverage bar filling.
- Jump to that role's full question bank (/<role>#questions) or pick any of the 10 roles from
  compact chips (the "Pick your role" first action stays).

## Visuals and data sources

- HeroQuestionDemo (server component, CSS-only radios via :has(), no JS). Every question, company,
  round, month, source label and criterion is read from data/roleHubs at build time:
  - product-manager: "How would you improve Google Calendar?" (Google, Glassdoor, Jan 2026)
  - data-analyst: "How do you decide which kind of chart suits a problem?" (Google, Glassdoor)
  - strategy-and-operations: "What are the key buckets in the delivery P&L?" (Uber, Glassdoor, Feb 2026)
- Motion: panel fade-rise 320 ms; ticks + bar segments 360 ms each, staggered 550 ms; off under
  prefers-reduced-motion (final state is the base style). No autoplay loop.

## Also in this run

- /tags/<tag> paginated at 24 posts (/tags/<tag>/page/<n>, self-canonical) — /tags/voice-ai had 171
  cards on one page (Nov 29 audit, deferred).

## Measure

GA4: homepage → hub click-through and homepage engagement time; GSC homepage CTR. Check back 14 Dec.
