# Sunday code audit, Dec 6 2026

What a visitor gets after this run: no dark pages left anywhere on the site, no hydration errors on the 17
posts that carried the old "Direct answer" HTML box, and no unmeasured speed, accuracy or price claims about
Tough Tongue AI on the 40 most-flagged posts.

## Found

- `components/AppLayout.tsx` (black header, matte-black page, purple/pink gradients) still wrapped 3 pages:
  /certificate, /resume-job-matcher (in the sitemap), /cover-letter/result. Design-lint ranked
  CertificateGenerator + AppLayout as the worst two files (54 findings).
- 17 published posts had a hand-written "DIRECT ANSWER / KEY TAKEAWAY" `<div>` with multi-line `<p>`
  inside MDX → MDX wraps the text in a second `<p>` → React hydration error #418 in the browser
  (seen on Mumbai, Delhi NCR, Bangalore posts). Also off-theme (blue-50, gray-900, font-mono, dark:).
- ttai-claims audit: 190 posts paired Tough Tongue AI with a number or superlative; paused claims in live
  posts (10,000+ channels, sub-500ms, human parity, ₹3.50/min + sub-200ms pitches in 21 posts).
- Dead code: Header.tsx, Logo.tsx (wrapper; the visible logo is CubeLogo in GlassNav and is unchanged),
  domain/HeroQuestionDemo.tsx, MinimalFooter.tsx, SearchButton.tsx.
- /communities: placeholder page with thin hairline cards, font-normal headings, mono labels; title 73 chars.
- /certificate at 390 px: the certificate preview squeezed and overflowed its own text.

## Shipped

- The 3 AppLayout pages now use DomainLayout (GlassNav + SiteFooter) and Lesson Cards tokens; /certificate
  split into a server page with metadata + `CertificateTool` client; resume matcher gets a visible h1;
  /cover-letter/result (an empty "loading" shell without session data) is noindex,follow.
- Certificate preview: fixed 900 px artwork inside a sideways scroller with a "swipe" hint on phones.
- 17 posts: the HTML box → `<KeyFacts title="Direct answer">` (same words, server-rendered).
- Claims sweep on ~40 live posts (subagent, data/blog only): standard product line, worked maths that used
  $0.042/min rewritten, fake "Harvard" attributions and invented success stories removed. 190 → 164.
- /communities on Lesson Cards (tone rhythm, bold headings, card lift, reduced-motion safe), title 54 chars.
- 5 dead files deleted.

## Open (needs Rahul or a later run)

- ₹6/min for Tough Tongue AI appears in ~18 posts; ₹1,000/rep/month and ₹800–1,400 plans in 3. Real prices?
- /blog/voice-ai-calling-comparison-blind-test-tough-tongue-vs-gnani-vs-bolna-2026 presents a "150-user
  blind study" we cannot source: rewrite as a method guide or unpublish (needs Rahul: page may have traffic).
- 164 posts still pair our name with a number; next Sunday continues down the list.
- Many old posts have titles of 90+ characters (e.g. the transfer-calls post, 98): retitle during upgrades.
- Mitra overlaps body text at 390 on first paint (sitewide, DESIGN BACKLOG).

Metric: hydration errors on the 17 posts = 0 (checked locally); dark pages = 0. Check back Dec 13 audit.
