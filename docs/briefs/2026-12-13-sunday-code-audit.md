# Sunday code audit, Dec 13 2026 (day run)

## What the reader gets after this run

- Voice AI explainers that no longer state invented latency numbers ("under 40ms barge-in",
  "under 40ms TTFA", "sub-350ms") as facts, and no Tough Tongue AI performance claims
  (blind-test 9.5/10 scores, "sub-400ms", "10,000 concurrent calls", "Zero Dead Air Guarantee",
  "#1 choice of LLMs"). Our product is described only by what it does (CLAUDE.md).
- On phones, Mitra is smaller (64x50) and turns see-through while the reader scrolls, so he no
  longer hides the words under him (backlog item from Dec 6). Desktop unchanged.

## Audit checks run

- design-lint top 25: 131 findings, 26 files. Left: chart legend colours (SalaryPage,
  ReportedPay) are viz palette values, CashJars is an illustration (gradients deliberate),
  CertificateGenerator is artwork.
- Dead-code loop over components/: 0 unused files.
- Tag pages: already paginated (TAG_POSTS_PER_PAGE) since last audit.
- Paused-claims grep over 432 published posts: 34 files with latency/claim hits; 31 cleaned
  (1 subagent, data/blog only, every edit reported, lastmod bumped). 42.8% in the Sarvam
  Dictate post is a different, sourced number (Sarvam-run WER), kept.
- Blind-test post (unsourced "150-user study") itself still waits on Rahul; other posts no
  longer cite it as evidence.

## Left for later (logged in the Brain)

- More unsourced ms figures in explainers (<15ms VAD, TTFT <120ms, 220/420ms tables,
  V2V 240–320ms vs cascade 1,400–2,100ms, MOS rows): next sweep.
- 227 published posts have titles over 70 characters (Google cuts ~60): shorten the
  highest-impression ones first.

## Metric

GSC clicks/impressions of the 31 edited posts (Dec 13 vs Dec 27); no new errors in the walk.
