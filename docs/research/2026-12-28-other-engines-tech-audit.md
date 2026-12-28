# Technical audit for Bing, Copilot, DuckDuckGo, ChatGPT search, Brave and Perplexity (28 Dec 2026)

Scope: code-only audit (no live-site checks from the cloud shell). Evidence is file:line in this repo, the
last 40 runs of the IndexNow workflow (`gh run view --log`), and a full production build of a scratch copy
(`next build`, 2,093 prerendered HTML files parsed for head tags, JSON-LD and server-side text). The scratch
build stubbed the two Google fonts (the cloud proxy blocks fonts.googleapis.com) and skipped lint/type-check
for memory; nothing else differed from the repo.

Why these engines matter together: Bing's index feeds Copilot, DuckDuckGo, Yahoo, Ecosia and much of
ChatGPT search; Brave has its own index (Claude's web search uses Brave); Perplexity runs its own crawler.
None of them guarantees JavaScript rendering, so what counts is the server HTML, the sitemap, IndexNow and
robots.txt.

## Fixes made in this pass (safe list only)

| File                                                       | Change                                                                                                                                                                                                   | Why                                                                                                                                                                                                                                               |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| scripts/indexnow-drip.mjs                                  | New `hiddenPaths()` / `isHidden()` filter: drops slugs in data/noindex.ts, the /ai-calling/&lt;country&gt; pages while `NOINDEX_CALLING_COUNTRIES = true`, and /blog paths that next.config.js redirects | The drip was telling Bing to crawl noindexed posts (321 of the 422 URLs it sent in the last 8 days). Dry run after the fix: 326 hidden URLs skipped, 86 left, 0 noindexed, 0 country pages. Deleted posts were already skipped (`fs.existsSync`). |
| app/blog/[...slug]/page.tsx (title block)                  | Adds " &#124; Auto Interview AI" only while the full title stays at or under 65 characters (was: whenever the post title was 50 characters or less)                                                      | 6 posts rendered 66 to 69 character titles because of the suffix alone. Post titles themselves are unchanged.                                                                                                                                     |
| app/[domain]/[subdomain]/page.tsx (generateMetadata)       | When two sections share a name, the title adds the section: "Taxation (CA) …", "Taxation (B.Com) …"                                                                                                      | /ca/taxation and /bcom/taxation had the same title. All other titles are unchanged.                                                                                                                                                               |
| app/build-resume/templates/layout.tsx (new, metadata only) | Title, description, canonical to /free-resume-builder                                                                                                                                                    | The step page is a client component with no metadata: it showed the site's default title and description and inherited the root layout's canonical, i.e. it told engines it was a copy of the homepage.                                           |
| app/build-resume/content/layout.tsx (new, metadata only)   | Same, for step 2                                                                                                                                                                                         | Same problem. /build-resume itself already 301s to /free-resume-builder.                                                                                                                                                                          |

Checks: `npx prettier --write` and `npx eslint` on all five files (clean); `npx tsc --noEmit -p .` printed no
errors (tsc rewrote tsconfig.tsbuildinfo; it was restored byte-for-byte from a copy taken before the run).
No routes, robots rules, nav, page text, dates or the noindex list were changed. No git commands beyond reads.

Not done (outside the safe list): the sitemap already excludes every noindexed URL (app/sitemap.ts:56 and
:272), so it needed no change.

## 1. IndexNow

How it works

- The only path that runs: `.github/workflows/indexnow-drip.yml` → `scripts/indexnow-drip.mjs`. Cron hourly
  at :23 (line 12) plus a push trigger on `.github/indexnow-kick` (line 16). In practice GitHub ran it every
  4 to 8 hours (Dec 26 to 28 runs at 01:19, 07:23, 14:57, 19:27, 23:45, 05:58, 13:36 …).
- Key `bfb19e6f5a5e3515e0c255f4d3e05d77`, host `www.autointerviewai.com`, keyLocation
  `https://www.autointerviewai.com/bfb19e6f….txt` (scripts/indexnow-drip.mjs:12-14, 179). The key file
  exists at public/bfb19e6f5a5e3515e0c255f4d3e05d77.txt. All submitted URLs are https://www. URLs: www vs
  apex is consistent in this path.
- Endpoint api.indexnow.org (shares with Bing, Yandex, Seznam, Naver, Yep). Brave has no IndexNow.
- Which URLs: any file changed in git in the last 7 days is mapped to a URL (roleHubs, kits, cvDeep, static
  app routes, blog .mdx, markets files …, lines 54-161). It is file-change based, not content based.

Results: every one of the last 40 runs (20 to 28 Dec) returned `OK 200`. No 202, 4xx or 429.

Problems found

1. Noindexed URLs were submitted (fixed now). The 25 Dec commit 91d5622 ("remove AI-made cover images from
   all posts") touched every post, so the drip sent 375 URLs on 25 Dec 20:38 UTC and the same 375 again on
   26 Dec 01:19 UTC; 321 of them are in data/noindex.ts. That is exactly what CLAUDE.md forbids ("No IndexNow
   kicks for cosmetic edits"), done automatically. The filter stops noindexed posts; it does not stop
   cosmetic edits to indexed pages (see recommendation R2).
2. Every URL is sent at least twice (not fixed: outside the safe list). Over 40 runs: 1,090 submissions for
   422 distinct URLs. Cause: line 199 compares strings `state[u] < t`, where `state[u]` is UTC
   (`new Date().toISOString()`, "…Z") and `t` is git's `%cI` in the committer's zone ("…+05:30"). For 5.5 hours
   after an IST commit the UTC send time sorts lower than the commit time, so the next run resends. One-line
   fix: `.filter(([u, t]) => !state[u] || Date.parse(state[u]) < Date.parse(t))`.
3. Dead and wrong IndexNow code still in the repo: lib/indexnow.ts:10-11 uses host `auto-interview-ai.com`
   (a different domain) and its own key; lib/indexnow.js uses a third key; app/api/indexnow/route.ts:3-4 is an
   unauthenticated public POST endpoint that submits any URLs with the apex host `autointerviewai.com` (not
   www). Nothing calls the route, but anyone can, under our key. Recommend deleting the route and lib files
   (needs a route removal, so owner's call). Five key files sit in public/; harmless, but only bfb19e… is used.
4. Brave is unaffected by IndexNow; it discovers through links and its own crawl.

## 2. Sitemap (app/sitemap.ts)

- 339 URLs, all https://www., no query strings; only the homepage has a trailing slash (`/`), which is normal.
- Noindexed pages: none. Blog posts are filtered by NOINDEX_POSTS (line 56), the 50 country pages by
  NOINDEX_CALLING_COUNTRIES (line 272), redirected blog paths by `redirectedBlogPaths()` (lines 26-37). Tag
  pages and /blog/page/N are left out (line 379).
- lastmod: 151 of 339 URLs carry one, all from real data (post `lastmod`/`date`, hub `lastUpdated`, salary
  `checked`, cvDeep `lastmod`). The `today` fallbacks at lines 86 and 241 were not used in this build. Pages
  without a stored date omit lastmod instead of faking it: honest. Minor: role kit pages (/role/resume,
  /role/letter-of-recommendation) use the hub's date, not their own (line 241).
- Problem: 5 sitemap URLs declare a canonical that points to another post, and 4 of those targets are
  noindexed (see issue 3 in the top 10).
- Problem: 26 sitemap URLs are empty placeholders (see top 10, issue 5).

## 3. robots.txt

app/robots.ts allows every bot named in the brief: bingbot, msnbot, BingPreview, adidxbot, Copilot (lines
14-22); OAI-SearchBot (28); GPTBot and ChatGPT-User (34); ClaudeBot, Claude-SearchBot, Claude-User (39);
PerplexityBot and Perplexity-User (49); Bravebot (65); DuckAssistBot (68). Nothing blocks a search or
assistant bot. Odd points:

- **Two robots.txt sources.** public/robots.txt also exists and is an older copy: it has no Claude-SearchBot,
  Claude-User, Perplexity-User, ShapBot, DuckAssistBot, Meta, Mistral, Amazonbot or YouBot groups. The build
  accepts both. In Next's router, public files are checked before app routes, so the live file is probably
  the old public/robots.txt. Those bots then fall into `User-Agent: *`, which still allows them, so nothing is
  blocked today. Check the live /robots.txt for "Claude-SearchBot": if it is missing, delete
  public/robots.txt so the app version is served (that touches robots, so it's the owner's call).
- `Disallow: /*?*` (for \*, bingbot, Googlebot, Claude, Perplexity, Brave groups) also blocks Next's image
  optimizer URLs `/_next/image?url=…`. 430 of the 2,093 built pages use them, so those images are
  uncrawlable for Bing Images and for rendering. OAI-SearchBot and GPTBot groups don't have the rule. If
  Vercel skew protection is on, CSS/JS get `?dpl=` and would be blocked too (check the live page source for
  `?dpl=`).
- `Host: https://www.autointerviewai.com` (line 80) is a Yandex-only, non-standard line; Bing and Google
  ignore it. Harmless.

## 4. Head tags (from the built HTML, 424 indexable pages)

- Meta description: present on all 424; no page has two. Duplicates: 3 pairs (two "this guide moved" pairs
  of blog posts, and the two builder steps, now fixed). 87 descriptions are longer than 170 characters
  (truncated in results, not harmful).
- Titles: 48 indexable titles over 65 characters before the fix. 6 came from the blog suffix (fixed). The
  other 42 are long post titles (up to 106 characters, e.g.
  /blog/gemini-3-8-live-vs-openai-gpt-live-realtime-comparison-2026), the 6 /ai-sales-training/&lt;country&gt;
  titles (83 to 99, from data/markets/salesTraining.ts `title`), /ai-calling (82), /free-resources (73),
  /aipm/case-studies (70), /interview-questions/financial-analyst (66). Shortening those is a page-text change
  and belongs to the one-page-a-day queue.
- Canonical: on every page, all www. Wrong ones: the 2 builder steps pointed at the homepage (fixed); 5 blog
  posts point at other posts (issue 3 below). /refund-policy, /shipping-policy and /build-resume/download
  have og:url = homepage and the default og:title (cosmetic).
- msvalidate.01: already present, app/layout.tsx:176 (`DCE0AC8E258C8B66E1E4F10414746DCF`), rendered on
  2,076 of 2,093 pages. Leave it (importing from Search Console works alongside it).
- robots meta: index on normal pages; noindex,follow on the 357 posts (app/blog/[...slug]/page.tsx:79),
  country pages (app/ai-calling/[country]/page.tsx:35), tag page 1 (app/tags/[tag]/page.tsx:31),
  /cover-letter/result, /design/visuals. Not noindexed: /tags (index) and 30 /tags/&lt;tag&gt;/page/N pages
  (page 1 of each tag is noindex, pages 2+ are not), and 43 /blog/page/N pages.
- hreflang: none (English site; the local-language blocks sit on the noindexed country pages). Fine.
- JSON-LD: every page carries the 4 site-wide nodes from app/layout.tsx:181-340 (WebSite, Organization,
  SoftwareApplication with a $0 Offer, Person). Per template: blog posts BlogPosting/Article + BreadcrumbList
  (+ FAQPage from frontmatter); role hubs FAQPage + BreadcrumbList + WebPage/Occupation
  (components/roleHub/RoleHubPage.tsx:396-419); tools WebApplication + BreadcrumbList + FAQPage; salary pages
  Article + BreadcrumbList; domain pages BreadcrumbList (components/domain/Breadcrumbs.tsx:15-24); Learn AI
  Course/ItemList. No JSON-LD failed to parse. No HowTo, Review or AggregateRating anywhere.
  BreadcrumbList is present wherever a visible breadcrumb exists; no fix needed.
- **Mismatch:** on 25 indexed posts the FAQPage schema (frontmatter `jsonLd`) has questions that are not on
  the page (rewrites dropped or reworded the FAQ). List: real-cost-ai-voice-agents-pricing-breakdown-2026,
  gemini-3-5-transcribe-vs-deepgram-nova-3-comparison-2026, sarvam-ai-bulbul-saaras-indic-voice-models-review-2026,
  top-employee-training-companies-india, add-phone-number-ai-voice-agent-60-seconds-guide-2026,
  gemini-3-5-transcribe-speech-to-text-review-2026, cartesia-vs-elevenlabs-tts-voice-agents-2026,
  gemini-3-8-live-vs-openai-gpt-live-realtime-comparison-2026, ai-cold-calling-success-rates-statistics-2026,
  gemini-3-8-live-vs-gemini-3-1-flash-older-models-comparison-2026,
  sales-roleplay-scenarios-objection-handling-b2b-scripts-2026, sales-follow-up-strategy-how-many-times-2026,
  hyperbound-vs-yoodli, openai-gpt4o-realtime-voice-api-deep-dive-2026, top-5-sales-training-companies-europe-2026,
  best-tts-text-to-speech-models-voice-agents-2026, ai-calling-statistics-benchmarks-data-2026,
  voice-ai-outbound-call-automation-scaling-sdr-outreach-2026, google-gemini-live-voice-to-voice-review-2026,
  deepgram-flux-semantic-end-of-turn-stt-review-2026, ai-product-management-complete-guide,
  cascade-vs-voice-to-voice-ai-agents-architecture-2026, how-ai-calling-handles-objections-automatically-data-driven-2026,
  livekit-vs-pipecat-voice-ai-framework-2026, gemini-3-5-transcribe-vs-openai-gpt-live-transcribe-2026.
  Each fix is a frontmatter edit to that post (one per run).
- The Organization node lists "Tough Tongue AI" as an alternateName of Auto Interview AI, and the site-wide
  SoftwareApplication is "Auto Interview AI & Tough Tongue AI" (app/layout.tsx:208, 257). Two brands merged
  into one entity on every page; worth separating when the owner decides on branding.
- Blog BlogPosting uses `hasPart` for the previous/next post (app/blog/[...slug]/page.tsx, `relatedLinks`).
  `hasPart` means "is a component of this article"; it should be dropped or become `relatedLink` on a WebPage.

## 5. Server-rendered content

The text is in the server HTML on all key pages. Word counts below include ~400 words of nav/footer:
/ats-resume-checker 3,296, /free-mock-interview 2,253, /free-resume-builder 1,259, /cover-letter 6,652,
/star-method 3,637, role hubs 10,000 to 18,000, /product-manager/salary 8,596. FAQ answers are in the HTML.
Pages whose main content needs JS:

- /resume-job-matcher: about 118 words of main text; the tool is all client side and there is no
  explanation, FAQ or example in the HTML. It is in the sitemap at priority 0.95.
- /build-resume/content: 13 words in the HTML (the whole page bails out to client rendering). It is a builder
  step, now canonical to /free-resume-builder.
- components/SiteMotion.tsx adds `opacity: 0` (css/tailwind.css:1372) to headings, cards, tables, FAQs and
  figures below the fold until they scroll into view. The text is in the HTML, so non-rendering crawlers are
  fine. A crawler that renders JS without scrolling (Bing's renderer can do this) sees most of the page as
  invisible text. Low-to-medium risk; a `<noscript>`-free fix is to skip the effect for bot user agents or
  start from visible.

## 6. Performance

- **One 2.09 MB JavaScript file (619 kB gzipped) on every page.** next.config.js:929-952 replaces Next's
  default chunking with a single `vendors` chunk holding every node_modules package used anywhere (docx,
  recharts, framer-motion, katex, kbar …). Build output: "First Load JS shared by all 621 kB". A blog post
  or salary page downloads and parses the resume Word generator and chart library. This is the largest
  performance problem for Bing (page experience) and for mobile users. The fix is to delete the custom
  `splitChunks` (keep the CSS cache group only if the comment's CSS bug still happens) and test the build.
- Images: 119 of 726 `<img>` on indexable pages have no width/height (2 per Paul Graham and Learn AI lesson,
  from the video cards). Minor layout shift.
- public/static/images holds 36 MB, including an 8.2 MB GIF and a 4.4 MB JPG (not referenced by pages I
  checked). public/search.json is 3.7 MB and is fetched by the kbar search when it opens.
- Fonts: next/font self-hosts Outfit (4 weights) and JetBrains Mono (3 weights) with `display: swap`
  (app/layout.tsx:21-33). JetBrains Mono is loaded on every page although CLAUDE.md bans font-mono.
- One 235 kB (raw) CSS file site-wide.

## 7. Duplicate and near-duplicate risks

- Tag pages: 1,239 /tags/&lt;tag&gt; pages, all noindex,follow. But 30 /tags/&lt;tag&gt;/page/N pages are indexable
  (app/tags/[tag]/page/[page]/page.tsx uses `genPageMetadata` with index: true, app/seo.tsx:33).
- /blog/page/1..43: indexable, self-canonical, not in the sitemap; thin list pages that also list noindexed
  posts.
- Feeds: /feed.xml (app/feed.xml/route.ts) lists all 449 posts, noindexed ones too. scripts/rss.mjs (postbuild)
  writes public/feed.xml and 1,239 public/tags/&lt;tag&gt;/feed.xml files; next.config.js:89-93 sends
  `X-Robots-Tag: noindex` for the tag feeds. Two generators for /feed.xml: same conflict as robots.txt.
- **/blog/&lt;slug&gt;/llm.txt** (app/blog/[...slug]/llm.txt/route.ts): a full plain-text copy of every post,
  including the 357 noindexed ones, served as text/plain with no X-Robots-Tag and no canonical header. Bing
  and Brave index text files, so every post has a duplicate, and the noindexed posts have an indexable twin.
  Same for /ai-calling/&lt;country&gt;/llm.txt, which the noindexed country pages advertise through
  `alternates.types['text/markdown']` (app/ai-calling/[country]/page.tsx:34). Fix: send
  `Link: <https://www.autointerviewai.com/blog/<slug>>; rel="canonical"` on these responses, and
  `X-Robots-Tag: noindex` for slugs in NOINDEX_POSTS.
- /llms.txt and /llms-full.txt list every post, noindexed ones included (app/llms.txt/route.ts:16-18 filters
  drafts only), and the calling country pages. AI assistants are being pointed at pages we hid from search.
- apex vs www: every canonical, og:url, sitemap URL and IndexNow URL is www. The apex → www redirect is a
  Vercel domain setting, not in code; check it live (expect a 308 from https://autointerviewai.com/x to
  https://www.autointerviewai.com/x).
- Trailing slashes: Next's default 308s `/x/` to `/x`; no trailingSlash setting. Fine.
- 5 "moved" posts stay live with a canonical to another post (issue 3 below).
- /ca/taxation vs /bcom/taxation shared a title (fixed); their bodies are both "coming soon".

## 8. Noindexed posts that earned Google clicks

From Search Console, last 3 months to 21 Dec (uploads …Performance-on-Search-2026-12-21.xlsx, Pages tab),
joined with data/noindex.ts. All noindexed pages together: 64 clicks and 29,064 impressions in 3 months.

| Post (noindexed list)                                               | Clicks | Impr. | Pos. | Note                                          |
| ------------------------------------------------------------------- | ------ | ----- | ---- | --------------------------------------------- |
| tough-tongue-ai-vs-supernormal-meeting-assistant-2026 (VS)          | 16     | 60    | 10.5 | 27% CTR; query "supernormal vs speak ai"      |
| tough-tongue-ai-vs-grain-meeting-assistant-2026 (VS)                | 10     | 54    | 11.8 | 19% CTR                                       |
| tough-tongue-ai-vs-sembly-ai-meeting-assistant-2026 (VS)            | 9      | 25    | 12.2 | 36% CTR                                       |
| top-employee-training-companies-us (LISTS)                          | 3      | 3,182 | 31.7 | queue #5 (6 months: 3 / 4,651)                |
| best-mock-interview-platforms (LISTS)                               | 3      | 699   | 17.4 | queue #23 (4 / 1,151)                         |
| tough-tongue-ai-vs-meetgeek-meeting-assistant-2026 (VS)             | 3      | 17    | 8.9  |                                               |
| best-yellow-ai-alternatives-ai-calling-2026 (LISTS)                 | 2      | 350   | 12.4 |                                               |
| best-coding-interview-platforms (LISTS)                             | 1      | 2,444 | 39.7 | queue #7 (1 / 3,608)                          |
| best-sales-training-companies-world-2026 (LISTS)                    | 1      | 680   | 10.8 | queue #21                                     |
| best-ai-voice-agents-cold-calling-2026 (LISTS)                      | 1      | 593   | 12.9 | queue #34                                     |
| best-stt-speech-to-text-models-voice-agents-2026 (LISTS)            | 1      | 556   | 6.8  | queue #31                                     |
| best-free-ai-meeting-note-takers-2026-freemium-plans-ranked (LISTS) | 1      | 445   | 7.5  | queue #25                                     |
| elevenlabs-vs-retell-ai-vs-tough-tongue-ai-comparison-2026 (VS)     | –      | –     | –    | queue #15: 5 clicks / 1,802 impr. in 6 months |
| top-ai-calling-agents-india-2026 (LISTS)                            | 0      | 962   | 45.2 | queue #22 (1 / 1,170)                         |

Thirteen more posts had 1 click each, mostly with under 450 impressions. The four "Tough Tongue AI vs <meeting
assistant>" pages are the only noindexed pages with real click-through (comparison queries where the
competitor name is searched). If the owner wants some back for Bing after a rewrite, those (rewritten as
neutral two-product comparisons, our product labelled) and the queue items #5, #7 and #23 have the most
demand. The list was not changed.

## Top 10 issues by likely traffic impact

1. **IndexNow pushed hidden and unchanged pages to Bing (fixed for noindexed URLs).** 321 noindexed posts went
   out twice on 25 and 26 Dec because of a cosmetic commit; every URL is sent at least twice (timezone string
   compare, scripts/indexnow-drip.mjs:199). Bing treats repeat, low-value submissions as a quality signal.
   Remaining: apply the Date.parse fix (R1) and skip cosmetic commits (R2).
2. **2 MB vendors chunk on every page** (next.config.js:929-952; 619 kB gzipped). It hurts page experience
   and mobile rendering in Bing and every renderer.
3. **Canonical to a noindexed page.** In the sitemap and indexable, but canonical to another post:
   /blog/top-5-ai-roleplay-platforms-sdr-training-2026 and /blog/best-ai-sales-roleplay-tools-enterprise-teams-2026
   → best-sales-roleplay-software-platforms-2026 (noindex); /blog/ai-calling-laws-regulations-compliance-guide-2026
   and /blog/is-ai-cold-calling-legal-tcpa-fcc-trai-compliance-2026 →
   ai-calling-compliance-guide-2026-fcc-tcpa-global-regulations (noindex);
   /blog/top-5-sales-training-companies-india-2026 → best-sales-training-companies-india (indexed, fine).
   The first post is rewrite-queue #24 with 11 clicks. Engines receive "the real page is X" and "X is
   noindex", so they may drop both. Fix: give the 4 posts their own canonical (remove `canonicalUrl` from
   frontmatter) or bring the targets back after a rewrite.
4. **Plain-text twins (/blog/_/llm.txt, /ai-calling/_/llm.txt) and llms.txt expose noindexed content.**
   Duplicate copies of 449 posts are indexable by Bing and Brave, and the noindex decision does not reach AI
   assistants. Add a canonical Link header and X-Robots-Tag noindex for hidden slugs; filter NOINDEX_POSTS out of
   llms.txt and llms-full.txt.
5. **26 empty placeholder pages in the sitemap**: 14 /mba/&lt;area&gt;/&lt;guide&gt; pages ("the downloadable version
   of this guide is not available yet", about 120 words of main text, lastmod 2026-06-01) and 12 "coming soon"
   pages (/ca, /bcom, /engineering and 9 subsections). This is thin content at priority 0.8 to 0.9. Noindex them
   or merge into /mba (CLAUDE.md keeps the MBA section, so merge rather than delete).
6. **FAQPage schema that does not match the page** on 25 indexed posts (section 4). Bing and Google treat
   invisible structured data as a spam signal; it also feeds wrong Q&A to AI answers.
7. **robots.txt `Disallow: /*?*` blocks /\_next/image** on 430 pages (no image indexing, incomplete
   rendering), and an older public/robots.txt probably shadows app/robots.ts. Check live; the owner decides on
   robots changes.
8. **Indexable thin list pages**: 30 /tags/&lt;tag&gt;/page/N (while page 1 is noindex) and 43 /blog/page/N.
   For a demoted site they add crawl load and low-value URLs. Noindex,follow them like tag page 1.
9. **/resume-job-matcher has almost no server-rendered content** (sitemap priority 0.95) and SiteMotion hides
   below-the-fold content until scroll for JS renderers. Add the explanation/FAQ to the HTML or merge the page
   into /resume-keyword-checker, which the page already points to.
10. **Title lengths and brand entity.** 42 indexable titles are still over 65 characters (post titles and the 6
    /ai-sales-training country titles; Bing cuts at about 70), and site-wide JSON-LD merges Auto Interview AI
    and Tough Tongue AI into one Organization/SoftwareApplication, which muddles entity understanding in Bing
    and ChatGPT. Shorten titles as pages come up in the rewrite queue.

## Recommendations not made here (need the owner or a later run)

- R1: scripts/indexnow-drip.mjs:199, compare with `Date.parse` (one line, above).
- R2: let commits opt out of IndexNow (e.g. skip files whose commit subject has `[no-indexnow]`), and use it
  for site-wide cosmetic or theme commits.
- R3: delete app/api/indexnow/route.ts, lib/indexnow.ts, lib/indexnow.js and the unused key files.
- R4: delete public/robots.txt and let the app route serve robots.txt (verify live first). Same for the
  postbuild public/feed.xml vs app/feed.xml.
- R5: remove the custom splitChunks in next.config.js; compare First Load JS before and after.
- R6: canonical Link header and noindex header on llm.txt twins; filter llms.txt.
- R7: noindex /tags/\*/page/N and /blog/page/N; noindex or merge the 26 placeholder pages.
- R8: frontmatter FAQ schema fixes for the 25 posts, one per daily run.
- R9 (live checks for the browser helper): apex → www 308; live /robots.txt contents; `?dpl=` on asset
  URLs; Bing Webmaster Tools import from Search Console, then submit https://www.autointerviewai.com/sitemap.xml
  there.
