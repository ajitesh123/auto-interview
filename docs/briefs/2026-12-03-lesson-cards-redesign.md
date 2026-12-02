# Brief: Lesson Cards + Mitra, site-wide (Dec 3, 2026)

**Asked by Rahul (Dec 3, 00:39–00:40 IST):** use the Lesson Cards theme on every page, keep its colours, add the
owl buddy small and only once per page (bottom right), less text up top, motion where it helps, headlines and
headers rethought from the user's side, "big change, every page". Logo unchanged.

## What the reader can do after this change

- Home: try a real interview question in the first screen (reveal what interviewers listen for, tick what they
  covered, see a score), then pick their role or start the mock interview.
- Role hubs: same practice deck from that role's own questions, plus three tiles (typical pay, question count,
  when the role started) instead of a text panel.
- Salary pages with employee-reported data: guess what someone with N years earns, then see the real reported
  average and the curve by experience.
- Every page: Mitra appears after a scroll or 7 seconds with one line that fits the page and takes them to the
  free mock interview; dismissible; never covers content.

## System

- Tokens (css/tailwind.css, tailwind.config.js): bg #F7F5F0, surface white, fg #141414, signal #4A6CF7,
  sun #FFD338, leaf #2FA45B, ink near-black; radii xl 16 / 2xl 20 / 3xl 28; shadow-lift.
- Font: Outfit (400–700) replaces Inter and Newsreader; `font-serif` maps to Outfit, old serif headings render bold.
- Components: components/lessonCards/{PracticeDeck,GuessPay,deck}.tsx; components/mitra/MitraBuddy.tsx.
- Motion: lc-rise, lc-pop, lc-fill, lc-float, mitra-pop; all off under prefers-reduced-motion.
- Mitra art: public/static/mitra/{idle,wave,cheer}{,-still}.webp, 128 px, cut from Rahul's Gemini video
  (cream background removed by an edge-connected flood fill). Still (≈7 KB) first; the loop (≈170 KB) loads only
  once Mitra is shown.

## Data sources

- Practice cards: data/roleHubs (questions + lookFor/criteria, reported sources as already cited on each hub).
- Guess the pay: data/roleSalary/reported (AmbitionBox experience bands with report counts).

## Not changed

- All long-form content, tables, FAQs and schema stay in the HTML for search.
- Logo, nav items, URLs.

## Follow-ups (in the Brain)

- Founder's Office: round-by-round interview tips, cover letter, concepts quiz.
- More Mitra poses from Rahul (talk, point, think, listen, clap, encourage, read, headshot).
