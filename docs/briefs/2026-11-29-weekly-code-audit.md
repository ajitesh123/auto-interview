# Weekly code audit, Sunday 29 Nov 2026 (Part 1)

## What a visitor can do after this

- Land on /blog and see, in one screen, which shelf is theirs: interview and career prep (with the free mock interview) or voice AI, AI calling and sales training (with Tough Tongue AI, marked as our product). Before, the header called all 422 published posts "Voice AI & calling intelligence" and opened with a sales demo card, so a job seeker had no route in.
- Browse by 12 curated topics (tags with 4+ posts, so every chip lands on an indexable page) instead of a raw top-14 tag list led by "tough-tongue-ai (402)".
- Read voice AI posts without invented product claims: 24 posts no longer describe a fictional "TTGE" Tough Tongue AI model with made-up latency (sub-40 ms to 200 ms), accuracy (99.8%) and price (₹3.50/min, ₹6/min) claims.

## Findings (audit)

| Area                                               | Finding                                                                                                                                                                      | Action                                                                                                                                                                                                                                                             |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| /blog, /blog/page/N, /tags/\* (ListLayoutWithTags) | Client component on raw hex (41 findings), misleading header, black active pills, 10 posts per page in one column, "Read article" bare links, TTAI demo card above all posts | Rebuilt as a server component on tokens: honest H1 + kicker with live count, two "Start here" shelves (page 1), curated topic chips, 2-column whole-card post grid with a Career / Voice AI & sales label, pill pagination with aria-current, TTAI card at the end |
| /blog/page/N                                       | Page count used allBlogs including 109 drafts, so the last pages rendered empty                                                                                              | Counts published posts only                                                                                                                                                                                                                                        |
| 24 voice AI posts                                  | Invented "TTGE" engine, latency/price/accuracy claims about our product (red line: paused latency claims)                                                                    | Cleaned by a subagent with strict rules; sections replaced by one factual product line + UTM link                                                                                                                                                                  |
| top-pm-interview-prep-resources                    | "used by 50,000+ successful candidates", "$1,000 → $50,000+ common"                                                                                                          | Removed                                                                                                                                                                                                                                                            |
| 13-things-pms-dont-do + QuoteAnimation             | Autoplay rotating quotes every 3 s (WCAG 2.2.2), misattributed quotes, framer-motion bundle                                                                                  | Component and usage removed                                                                                                                                                                                                                                        |
| /free-resources                                    | Hand-rolled dark ink CTA band (Rahul, 14 Nov: no dark bands), 34 raw hex, no mock CTA near the top                                                                           | Tokens; MockInterviewButton under the header; MockInterviewCTA at the end                                                                                                                                                                                          |
| Policy pages, /communities, /contact-policy, /tags | Raw hex, black buttons                                                                                                                                                       | Tokens; Signal blue pill buttons (no wording changes)                                                                                                                                                                                                              |
| Dead code                                          | 8 unused files (InterviewReadinessCalculator, STARAnswerScorer, ScrollTopAndComment, QuoteAnimation, Card, AuthorLayout, ListLayout, app/Main.tsx) + 14 root scratch files   | Deleted                                                                                                                                                                                                                                                            |
| Tooling                                            | No design lint                                                                                                                                                               | scripts/design-lint.mjs (report-only): 734 → ~170 findings after this run                                                                                                                                                                                          |
| Security                                           | No keys in the repo (sk-, AIza, ghp\_, xox, AKIA, private keys); only .env.example                                                                                           | None needed                                                                                                                                                                                                                                                        |

## Added after the critic (SHIP AFTER FIXES, 14/20 → fixes applied)

- Audience label fixed (sales tags win, brand tags ignored; neither = "Guide"); acronyms in chips and tag H1s (AI, SDR, DPDP…); arrow links named; 44px pagination; page 1 links /blog (no 308); card focus ring; page ends on MockInterviewCTA instead of the sales demo; two "Latest for job seekers / Latest on voice AI and sales" rails on page 1 (the grid below skips them); /blog/page/N gets a real title; 11 topic chips incl. interview-prep and career.
- Leftover TTGE numbers in 3 posts (180/265 ms "SOTA", L40S asia-south1 box, $0.042/min = old ₹3.50 price) removed and worked examples recomputed from each post's own cited range.
- top-pm-interview-prep-resources: invented testimonials, 4.9/5 rating, 73% success rate, 65,400% ROI section and every Tough Tongue AI price removed.
- Site-wide: an old bad replace had put literal "\to", "\in" and "```\text" into ~135 posts ("\$0.09 \to \$0.21", Python "for chunk \in stream"). Fixed: 234 prose + 721 code-block hits, 258 fence openers; real LaTeX left alone.

## Visuals / motion

No new charts. Motion: card hover border + shadow (120 ms), arrow nudge on shelf links; all CSS, off under reduced motion.

## Not done (logged)

- /certificate, /resume-job-matcher, /cover-letter/result still on legacy AppLayout (gradients, palette classes); resume-job-matcher waits for Rahul's call.
- ttai-claims.mjs still flags ~220 posts pairing Tough Tongue AI with numbers; most are vendor prices of other tools, sweep continues in Part 3.
- Draft what-is-speech-to-text still has TTGE claims (draft, not public).

## Measure

- GSC: /blog and /tags/\* impressions + clicks (baseline before 29 Nov), CTR of the 24 cleaned posts.
- GA4 (when granted): /blog → /free-mock-interview and → toughtongueai.com (utm_campaign=blog-index).
- Check back: 13 Dec 2026.
