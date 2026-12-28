# autointerviewai.com: rules for every change

These are Rahul's standing decisions (Dec 2026). They apply to every run, including the scheduled
"Auto Interview build" task.

## RECOVERY MODE (Rahul, Dec 23 2026): this section overrides everything below AND the task prompt

Google demoted the whole site on Dec 21 2026 (impressions 3,000/day to under 400; pages still indexed, no
manual action). Cause: too many AI-written pages published too fast, many "best/vs/alternatives" lists that
put our product first, mixed topics, 709 pages Google refused to index. Research and numbers:
docs/research/2026-12-23-google-demotion-recovery-plan.md. Read it every run (if it is missing, do
nothing but the rules below).

Until Rahul lifts this:

- NO new blog posts, NO new role hubs, NO new country pages, NO new sub-pages, even if the task
  prompt asks for one. The nightly-post rule, the 24-hour launch-post rule, the hub build order and
  the country batches below are all PAUSED.
- Every run does ONE thing well: improve, merge or update ONE existing page (was 3 until Dec 24).
  Quality over count: a run that fixes one page properly is a good run.
- Useful to a person who wants to practise, learn and crack the interview: that is the only test.
  Each page must have something a reader cannot get from ten other sites (a working tool, sourced
  questions, real pay data, a worked example). If it has nothing, merge it into a stronger page.
- One place for each job: a few strong top-level pages people are routed to (free mock interview,
  free CV / resume builder, role guides, salary, interview questions). Do not create sub-pages of
  sub-pages; fold thin sub-pages into their parent.
- Keep the Paul Graham and MBA sections (Rahul: do not delete). Merge thin pages inside them into
  fewer, fuller pages when their turn comes.
- GOOGLE-ONLY HIDE (Rahul, Dec 28: "views from any engine"): the posts in data/noindex.ts and the /ai-calling/<country>
  pages carry `googlebot: noindex,follow` but `robots: index,follow`, so Bing, Copilot, ChatGPT, Brave and Perplexity may
  index and cite them (Copilot cited 17 of its top 25 pages from this list). IndexNow sends them; the sitemap (read by
  Google) still leaves them out. Never turn them back into an all-engine noindex without Rahul's OK.
- NOINDEX (Rahul approved, Dec 24): 350 blog posts and the 50 /ai-calling/<country> pages are noindex,follow
  and out of the sitemap. They stay live; nothing is deleted or redirected. The list and the reasons are in
  data/noindex.ts (31 "Tough Tongue AI vs X", 78 self-ranking best/top lists under 5 clicks, 241 zero-click posts).
  A post leaves the list only after it is rewritten to the standard here; never add or remove slugs in a
  scheduled run without saying so in the log. 73 posts stay indexed: improve those first, starting with
  the self-ranking lists that still earn clicks.
- Rewrites (Rahul, Dec 25): the daily run rewrites the next post in docs/research/2026-12-25-blog-rewrite-queue.md.
- Pace (Rahul approved, Dec 24): ONE run a day, ONE page a run. Daily machine edits across many pages are
  themselves a scale signal.
- Do not change anything on toughtongueai.com (Rahul, Dec 24).
- Removal (Rahul, Dec 25): 106 posts with zero impressions in Search Console from 24 Jun to 23 Dec 2026 were
  deleted (list in docs/recovery-log.md). 11 zero-impression posts published in December were kept: too new to
  judge. Never remove anything in a scheduled run: any further removal list goes to Rahul first.
- Images (Rahul, Dec 25: "very bad images"): AI-made cover pictures were removed from every post, along with
  their files. Do not add generated covers, stock-style people or fake brand marks. A post may show a chart made
  from its own sourced numbers (the <Figure> components), nothing else.
- Do not touch pages that still get impressions or clicks except to improve them, one at a time.
- Before proposing a merge or changing a page, search Google for its main query (Rahul, Dec 23). If the
  page is still on page 1, leave it alone and note that in the log.
- Post template (Rahul, 26 Dec): ONE demo card per post, after the article (components/CTABanner.tsx, badge "Our
  product"). No top strip, no sidebar demo card, no "for teams" promo; the author line says who owns the site. Do not
  add product blocks back to layouts/PostLayout.tsx or components/InteractiveToolsBanner.tsx.
- No "our pick"/ranked-first self-promotion in lists. Tough Tongue AI may appear once, labelled
  "our product", outside the ranking.
- Never bump lastmod without a real content change. No IndexNow kicks for cosmetic edits.
- Log every run in docs/recovery-log.md: page, what changed, why.

## What was built on 25 Dec 2026 (Rahul: "go all in", one night) and how to keep it

Rahul's goal: this site is the only place a person needs to get the job: build the resume, check it, write the
cover letter, learn the role, practise, handle the offer. Everything below is on EXISTING addresses.

- The journey, in order: /free-resume-builder (steps under /build-resume/\*) → /ats-resume-checker → /cover-letter →
  role guides (with playable cases) → /free-mock-interview → /salary-negotiation and the calculators.
  components/freeResources/JobReadyPath.tsx shows it as six steps on /free-resources. New tools join that path.
- One scoring engine, rules only, no AI: data/atsFileCheck/ (score.ts, roles.ts for 34 target roles, match.ts,
  misspellings.ts, builderScore.ts). The ATS checker, the builder's live line coach (coachBullet) and the builder's
  score before download (scoreBuiltResume) all use it, so a resume built here scores well here. Change a weight
  only with `npx tsx scripts/test-ats-score.ts` passing; add a test for every new rule.
- Playable cases: data/caseGames/<role>.ts (28 cases, 14 roles), shown on the role guide by
  components/caseGame/CaseGames.tsx. Our own worked examples; first assumption line says the numbers are made up;
  every number is re-computed by a script before it ships.
- Privacy wording must match the code: the ATS checker and the calculators run in the browser; the resume BUILDER
  saves the resume through /api/resume/save. Never write "nothing is uploaded" about the builder.
- Template names shown to people are Classic / Business school / Compact (ids stay harvard / lbs / stanford).
  Never show a university's name or picture as if we were connected to it.
- Sample CVs: every made-up achievement line starts with "(sample)" (lib/cvPrefill.ts) and the download step warns
  until it is rewritten. Never ship a sample line without the mark.
- Anything a visitor types is escaped before it goes into HTML (app/api/resume/generate-pdf). Never log resume text.
  Saved resumes live in memory for a day at most. The builder's upload step uses an AI model on our server: say so
  on the page; the ATS checker stays rules only, in the browser.
- TEST LIKE A USER BEFORE SAYING DONE. Type-checks are not enough: on 25 Dec a score card crashed the download
  step for 35 minutes because it was only tested with one kind of resume, and three old blockers (dead Finish
  button, required LinkedIn, Skills never saved) were found only by walking the builder in the browser pane.
  After a deploy: open the page, do the task end to end (odd inputs too: empty, very short, no link), read the
  result. Anything that scores or parses must fail safe (try/catch, return nothing) and never block the main action.
- Parallel helpers: give each a list of files it owns, tell it to run no git commands, and commit its files
  yourself after reading its report. `git pull --rebase` fails while others have unsaved edits: push without it.
- Theme: every tool page is now Lesson Cards with the tool first. New or edited pages use the tokens below; no
  font-serif, no font-mono, no hard-coded greys.

## Look and feel: Lesson Cards + Mitra

- Lesson Cards theme everywhere: bg #F7F5F0, white cards, ink #141414, blue #4A6CF7, sun #FFD338,
  leaf #2FA45B, Outfit font, big rounded cards (rounded-3xl, shadow-lift). No dark pages.
- Less text up top. Every page opens with something to do (a card, a guess, a tool), then the reading.
- Mitra the owl: small, once per page, bottom-right (components/mitra/MitraBuddy.tsx). Never add more.
  Poking him (components/mitra/MitraDeck.tsx) makes him wiggle and deal 4 cards. Homepage: the 4 AI
  coach courses (components/mitra/courses.ts). Other pages: one card that fits the page (that role's
  course, or the demo on blog posts), free mock interview, role guides, free demo.
- Logo stays as is.

## Blog posts

- At least one NEW post every night (the night run). Rewrites and merges never count as the night's post.
  Watch the news every night (voice/realtime models, AI calling, AI sales training/LMS, India rules): a big
  launch gets a review + comparison + ranked top-5 post within 24 hours, without Rahul pointing it out.
  Queued research for the next run lives in docs/research/.

- The call to action in blogs is a free product demo, never the mock interview:
  "Schedule a free demo" → https://cal.com/ajitesh/30min (layouts/PostLayout.tsx already does this).
  Do not add MockInterviewButton or MockInterviewCTA inside posts.
- Blogs are "live": use visual MDX components instead of walls of text. Available:
  - `<LessonCards cards={[{ tag, title, body, tone: 'sun'|'blue'|'leaf'|'white' }]} numbered? label? />`
  - `<QuickCheck q options={[...]} answer={index} why="..." />` (one-question quiz)
  - `<Figure>` with `<BarList>`, `<RangeList>`, `<ColumnChart>`, `<LineChart>`, `<SegmentBar>`
    (always give `source`, `updated` and `table`), `<StatRow>`, `<Flow>`, `<CompareTable>`,
    `<Insight>`, `<PullQuote>`, `<KeyFacts>`.
- Every word must be in the server-rendered HTML (search engines, Brave, ChatGPT, Claude, Gemini,
  Perplexity read it). No content fetched on click; answers in `<details>` are fine.
- Visuals only show facts already sourced in the post or newly verified with a source. Never chart
  an unsourced number, and never chart paused claims (99.8% ATS, 50,000+, 348ms, 42.8%,
  sub-350ms/sub-40ms latency, benchmark telemetry tables).
- Upgrade order: top posts by Search Console clicks that have 0 visual components first. Add 2–4
  visuals per post (a LessonCards summary near the top, one Figure on the key numbers, one
  QuickCheck), bump `lastmod`, keep headings and FAQ text intact.

## Indexing and AI files (Dec 3 2026)

- After a new post or page is live (Vercel success), write `1 day ago` into `.github/indexnow-kick`
  and push it: that runs the IndexNow workflow at once (the hourly drip is often delayed by GitHub
  for many hours). Check the run log says `OK 200`. Brave has no submission or IndexNow; it crawls
  whatever Googlebot may crawl, so never block Googlebot anywhere.
- `/llms.txt` and `/llms-full.txt` are generated by app/llms.txt and app/llms-full.txt routes
  (llms-full is an index: title, link, updated date, summary; never dump full post text again).
  Don't add hand-written copies under public/. robots.txt (app/robots.ts) allows all search and
  assistant bots; don't remove any without Rahul's OK.

## Videos (Rahul, Dec 3 2026)

- Add the best YouTube explainers wherever they help someone learn: role hubs, Learn AI, guesstimates,
  case interviews, blog posts. Data in data/videos.ts (shelf per page, rendered by
  components/videos/VideoShelf.tsx); in MDX use `<YouTube id title channel why />`.
- Verify every video with YouTube oEmbed (https://www.youtube.com/oembed?url=...&format=json) and copy
  the exact title and channel; record the check date. Prefer the original teacher (Karpathy,
  3Blue1Brown, real mock interviews by practitioners, our own Tough Tongue AI videos); no shorts, no
  clickbait salary videos. AT MOST ONE OR TWO videos per page, shown big (VideoCard size="lg"): we are
  not a video library, we help someone crack the role (videos, resume, mock interview, pay, questions:
  whatever the role needs). Players load only on click (youtube-nocookie).

## Header menu (approved by Rahul, Dec 3 2026)

- Five groups in components/domain/GlassNav.tsx: Roles · Interview prep · Resume · Learn · For teams,
  plus About and the blue "Free mock interview" button. New role hubs and tools go into the right
  group. Removing items or groups still needs Rahul's OK.

## Growth first (Rahul, Dec 9 2026)

- Priority order: growth, then user experience, then "everything a person needs in one place".
- The plan and the numbers behind it are in docs/research/2026-12-09-growth-plan-50k-impressions.md.
  Read it every run. Short version: career pages (CV, salary, role) earn clicks 4 to 10 times better
  than blog posts; resume searches are our biggest winnable pool but we sit on page 2; two queries
  with 0 clicks inflate impressions and are not real growth.
- One new blog post every night stays (Rahul, Dec 10: "one blog, one day is fine"). Career pages
  are built on top of that, in the day run: CV pages, salary pages, role hubs and role sub-pages.
  Never a noun-swap clone.
- Roles still missing a hub, in build order (Rahul, Dec 10: "very common roles... software
  engineering"). Done: software-engineer, data-scientist, business-analyst, product-analyst, sales (/sales, Dec 18),
  marketing-manager (Dec 21), financial-analyst (Dec 22), customer-success-manager (Dec 23). Next:
  ui-ux-designer, project-manager, hr-recruiter, devops-engineer. Levels.fyi shows a Human Verification
  wall since Dec 18: don't bypass it; use AmbitionBox (base pay, label n and date) and BLS instead.
  From the cloud AmbitionBox shows salary ranges only (averages are locked): show ranges with the page's own
  date, and re-read averages in the browser pane before building a salary sub-page.
  One new hub at a time, full depth, then its kit.

## Country pages (Rahul, Dec 10 2026: "tap almost all the markets")

- Two sets, both data-driven: AI calling at /ai-calling and /ai-calling/<country>
  (data/markets/aiCalling.ts for the first 17, data/markets/callingB1.ts to callingB8.ts for the
  rest, joined in callingMore.ts; template components/markets/CallingMarket.tsx) and sales training
  at /ai-sales-training/<country> (data/markets/salesTraining.ts, SalesTrainingMarket.tsx).
  Live on Dec 10: 50 calling countries, 6 sales training countries. Sitemap, llms.txt, the
  plain-text twin at /ai-calling/<country>/llm.txt and the cross-links build from the data files.
- Research first. docs/research/markets/keywords-and-ai-search-2026-12-10.md has what people type
  ("AI voice agent", "AI calling agent", "in <language>", "price", "is cold calling legal in"),
  what Brave returns, and what gets cited by AI assistants (ranked lists with one reason per name,
  fresh pages, sourced facts). Every country page therefore has: a ranked shortlist near the top
  (Tough Tongue AI first and marked "our product", then global platforms with the price on their own
  page, then local vendors Google shows, named but not rated), question headings, an at-a-glance
  list, sourced rule cards, a language table, FAQ, and the demo button top, middle and end.
- A country gets a page only after its own rules are read from a regulator or law-firm page and
  linked. Never a name-swap copy. Where the sources are thin (Costa Rica, Dominican Republic,
  Bangladesh), the page says so instead of padding.
- Languages (Rahul, Dec 10): do not hold a country back because of language. Show the status from
  Tough Tongue AI's public list honestly ("speaks and understands", "understands only", "not on the
  list yet: ask in the demo"). Never claim a language that is not on the list.
- The call to action is the free demo (https://cal.com/ajitesh/30min). Price is the one custom price.
- Income per person, growth and population are OUR filter for choosing countries (Rahul, Dec 10).
  They stay in docs/research/markets/ and the data files; never show them on the pages. A visitor
  wants rules, languages, vendors and price for their own country.
- Local language (Dec 10, from docs/research/markets/keywords-by-country-2026-12-10.md): people search
  in their own language with local words (voicebot, callbot, agente de voz, agent vocal,
  KI-Telefonassistent, AI 콜센터, ボイスボット), often about answering calls and price. Every country page has
  a "How people search" block from data/markets/callingLocal.ts: real Google suggestions as `terms`, and
  for non-English markets a short summary, price answer and demo button in the local language. The local
  text may only restate facts already sourced on the English page. A new country gets its callingLocal
  entry in the same commit. Thai, Vietnamese, Hebrew, Hungarian, Bengali, Japanese, Korean, Chinese, Arabic
  and Turkish blocks still need a native reader before they grow into full local-language pages.
- Shortlist order (Rahul, Dec 10: the names after ours must be the ones relevant in that country):
  Tough Tongue AI first and labelled, then up to five names Google shows in that country
  (`local` plus data/markets/callingSeen.ts, which records the local-language search each name
  appeared for; named, never rated or priced by us), then the global platforms with stated prices.
  A new country needs its own first-page search and a callingSeen entry before it ships.
- Never put population, income or growth sentences in `answer` or rule text either.
- Next: a new batch file per four or five countries. Candidates not done yet: Austria, Czechia,
  Greece, Romania, Denmark, Norway, Finland, Taiwan, Cambodia, Nepal, Ethiopia, Rwanda, Senegal,
  Côte d'Ivoire, Guatemala, Paraguay, Bolivia, Uzbekistan, Azerbaijan, Iraq, Algeria, Tunisia.
  Sales training next: Vietnam, Thailand, Turkey, Nigeria, Kenya, Colombia, the other Gulf states
  (each needs its own sourced local training rule first).
- AI assistants (Dec 10, first sample: Perplexity x4, ChatGPT x1, Bing x5; log in
  docs/research/markets/keywords-by-country-2026-12-10.md): they answer "best" questions with a table
  of vendor, "best for", and one hard detail (price per minute or month, named dialects, in-country
  hosting, local number, carriers), taken from vendors' own pages and dated local-language lists.
  "Is it legal" questions cite law-firm pages. We were cited in none. So every vendor card needs a
  "best for" line and a hard detail, and the big-language countries need full local-language pages
  with list titles ("Mejores agentes de voz con IA en México (2026): comparativa y precios").
- Not yet researched: ChatGPT and Perplexity for the other countries, LinkedIn gaps.
- Recheck each country's rules every quarter and when the news radar shows a change (AI assistants
  favour fresh pages); bump CHECKED only after rereading the sources.

## Role pages

- Role hub hero: "Guess the pay" card when pay data exists (components/lessonCards/payBands.ts),
  then the path strip, then the practice deck.
- The path strip (components/roleHub/CrackPath.tsx + crackPath.ts) lists every page we have for the
  role in the order to use it, with progress saved on the device. A new sub-page joins the path by
  being added to its data index; never hard-code steps.
- Case studies: /<role>/case-studies from data/roleCases (types.ts has the rules: our own worked
  examples, steps in <details>, practice numbers labelled as assumptions, sums must reconcile).
  Live for aipm; add other roles the same way.
- Every role should end up with: hub, path, questions, cases, concepts + quiz, tips per round, CV +
  Word template, cover letter, recommendation letter, salary, one big video, mock interview.

## Never

- Apollo tools that spend credits (Rahul, Dec 3: Apollo may be used, free search tools only:
  apollo_mixed_people_api_search and apollo_organizations_lookup; zero credits, ever).
- API keys in code (the repo is public). Third-party PDFs.
  Harvard affiliation claims. Removing nav items or deleting/redirecting pages with traffic
  without Rahul's OK. Committing `app/tag-data.json` or `tsconfig.tsbuildinfo`.
