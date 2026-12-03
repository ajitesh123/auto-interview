# autointerviewai.com: rules for every change

These are Rahul's standing decisions (Dec 2026). They apply to every run, including the scheduled
"Auto Interview build" task.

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

## Role pages

- Role hub hero: "Guess the pay" card when pay data exists (components/lessonCards/payBands.ts),
  then the practice deck.

## Never

- Apollo tools that spend credits (Rahul, Dec 3: Apollo may be used, free search tools only:
  apollo_mixed_people_api_search and apollo_organizations_lookup; zero credits, ever).
- API keys in code (the repo is public). Third-party PDFs.
  Harvard affiliation claims. Removing nav items or deleting/redirecting pages with traffic
  without Rahul's OK. Committing `app/tag-data.json` or `tsconfig.tsbuildinfo`.
