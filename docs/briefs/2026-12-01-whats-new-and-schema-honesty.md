# Brief: /whats-new changelog, "Recently added" on the homepage, honest site-wide schema (Part 1, 1 Dec 2026)

## Why

- Benchmark (Vercel, vercel.com + /changelog, fetched 1 Dec 2026): the homepage carries a "Recently shipped" row of 3 cards, and the changelog groups one-line entries under day headers with category tabs. Linear (Nov 25 backlog) does the same: a public changelog as checkable proof the product is maintained.
- Our site shipped ~35 usable things since 14 Nov (tools, lessons, rewritten guides), but a returning visitor had no way to see what is new, and nothing on the homepage changed between visits.
- Walk finding (1 Dec): the site-wide JSON-LD in `app/layout.tsx`, on every one of ~2,500 pages, described us as "Global leader in Voice AI calling systems", listed "USA TCPA / STIR-SHAKEN and India TRAI DLT / DPDP compliance" and "Automated SDR onboarding and live outbound dial gating" as features, claimed iOS/Android apps, "transparent SaaS pricing", and a SearchAction to `/blog?q=` that does not exist (and that robots.txt blocks). That is what Google and AI engines read about us.
- Walk finding: 257 of 356 published posts that name a cover image point to a file that does not exist. The hero was already hidden when missing, but og:image, twitter:image and the BlogPosting `image` still pointed at the 404, so shares showed no card and the schema named a broken image.

## What the reader can do after

- On `/whats-new`: see every free tool, lesson and rewritten guide added since 14 Nov, newest first, one line on what it does, and filter to Job seekers / Learn AI / Sales teams (CSS-only radios, no JS). Mock-interview button near the top, MockInterviewCTA at the end.
- On the homepage: a "Recently added" row with the 3 newest usable things (dated, typed) and a link to the full log.
- From any page: footer "Company → What's new".

## Data

- `data/whatsNew.ts`: one entry per shipped item, dated from the repo's commit history; every link checked against `app/`, `data/blog` (not draft, not redirected) and `data/learnAi/lessons`. No counts of users, no claims; counts on the page are computed from this file.

## Visuals

- Count strip (tools / lessons / guides / rebuilt), counted from the log. Day-grouped list (sticky date column at md+). No charts: nothing to compare.

## Search

- `/whats-new`: CollectionPage + ItemList + BreadcrumbList; sitemap, IndexNow map (`data/whatsNew.ts` → /whats-new), llms.txt line.
- Site-wide schema rewritten to what the site and product do; SearchAction removed.
- Blog og/twitter/schema image falls back to the site banner when the named cover file is missing.

## Measure

- Check back 15 Dec: /whats-new indexed (GSC URL inspection via Rahul); homepage → /whats-new and → recent-item clicks (GA4 when access lands). Keep the log current: every Part 2/3 ship adds one line.
