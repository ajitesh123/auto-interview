# Recovery log

One entry per run: date, page, what changed, why. Rules: CLAUDE.md "RECOVERY MODE".

- 2026-12-23: Recovery mode started. No page changes. Plan: docs/research/2026-12-23-google-demotion-recovery-plan.md

## 2026-12-23 (night run): plan step 2, core page 1 of 5: /free-mock-interview

- Page: /free-mock-interview (address, title, H1 and FAQ wording kept). Commit 63fc027, Vercel success,
  checked live.
- What changed:
  - Before, the page was only the voice-interview picker (needs sign-in), a three-step strip, a row of links
    and 4 FAQs. A visitor without a microphone or account had nothing to do.
  - Added a warm-up deck that works with no mic and no sign-in: one question from each of the 19 role
    guides (reported questions first, e.g. Meta, Google, Amazon, McKinsey), with "what they listen for" to
    tick off. "Say it out loud" now jumps to the picker on the same page (new `outLoudHref` prop on
    PracticeDeck; other pages unchanged).
  - Added "How to tell if your answer was good": five points that work for any spoken answer.
  - Added a worked example (our own, labelled): one weak and one strong answer to "a time you could not meet
    a deadline", plus the follow-up an interviewer would ask.
  - Added a 30-minute practice plan (read, talk, score, retry).
  - Replaced the link chips with two real questions per role, written into the page HTML, each card linking
    to that role's full list.
  - FAQ: added "which round should I pick if my role isn't listed" and "how many mocks", and made clear the
    warm-up needs no sign-in. Tough Tongue AI is named once in the kicker as "our product".
  - Lesson Cards styling for the header and new sections (no serif kicker).
- Why: the plan says this page must be the best on the web for its job: "start practising on the page,
  questions by role, how scoring works". It now has a working no-sign-in tool, real sourced questions and a
  worked example that a reader can't get from a page that only embeds a widget.
- Not done: no IndexNow kick, no new pages, nothing removed or redirected. I could not open the page in a
  local browser (contentlayer crashes the dev server in the cloud box), so the check was the page's text on
  the live site, not a screenshot.
- Next run: plan step 2, /build-resume + /cv-templates.

### Proposals for Rahul

- None this run.

Summary for Rahul:

1. The free mock interview page now gives people something to do without a mic or a login: practice cards with real questions from all 19 roles.
2. It also explains how to tell a good answer from a weak one, with a before-and-after example, and shows two real questions for each role.
3. Same address and title, nothing deleted, deploy is live. Next up is the resume builder and CV templates pages.

## 2026-12-23 (night, from the chat with Rahul): /build-resume

- Google check first: /build-resume was not on page 1 for "free resume builder" or "free cv maker" (Canva,
  Adobe, FlowCV, Naukri hold those), so it was safe to change.
- Before: old plain shell, and only 113 words in the server HTML because the builder loads in the browser.
- Now: Lesson Cards shell; promise chips (free, no sign-up, Word download, one column); builder still first;
  3 "how it works" cards; 3 tap-to-fix weak-vs-strong bullets (made-up numbers, labelled); 15 role links to
  /cv-templates/<role>; 5 FAQs (also in FAQ schema); next-step cards (templates, ATS check, cover letter,
  mock interview). Title: "Free Resume Builder & CV Maker: Word Download, No Sign-Up". Same address.
- Authors: added data/authors/rahul-umare.mdx (LinkedIn from Rahul; no photo yet). Removed the template's
  fictional "Sparrow Hawk" author file (used by no post). "Reviewed by" lines are NOT added to pages yet:
  only after Rahul confirms he reviewed that page.
- Goal (Rahul, 23 Dec): stays 1,000 clicks a day. Do not lower it in plans or reports.
- 23 Dec, later (Rahul asked for the name change): /build-resume is now /free-resume-builder (permanent redirect from the
  old address; builder steps stay under /build-resume/\*). Menu label "Free resume builder". Added a 3-round
  "Would you shortlist it?" game (QuickCheck, made-up numbers labelled). Rahul's standard for every page:
  the reader is a person; not a wall of text; cards, a small game or a tool that teaches; real new value.
- 23 Dec, late (Rahul): /ats-resume-checker now gives a 0–100 score. Rule-based, in the browser, no AI model
  (data/atsFileCheck/score.ts): 60 points from the existing file checks, 40 from six content rules (lines
  with a number, action-verb openers, length, dates, a link, filler words). Scan animation while the file is
  read, score ring that counts up, a "Your lines" card with fixes. The page says plainly it is our score and
  that real ATSs show candidates no score. Title: "Free ATS Resume Checker & Score: No AI, No Upload".
  Was at position ~22 before the drop, so not a page-1 page.
- Found, not changed: the builder's "upload your existing resume" step reads the file with Gemini (an AI
  model) on the server. Rahul wants no LLM for scoring; the upload-to-prefill step is a separate decision.
- 24 Dec 00:15 (Rahul: "give the score, point out the good, point out the bad, that's it; do not mark a good
  resume down"): calibrated the ATS score against what Resume Worded's public pages and open-source checkers
  measure (quantified lines, action openers, weak verbs, filler, length, sections, ATS parsing). Changes:
  action opener = any verb (past -ed, irregulars, present tense), not a whitelist; "numbers" passes at 30% of
  lines (a healthy share, not every line); length passes from 200 words (one-page fresher resumes); two new
  rules (repeated opening verb, lines over 38 words); numbers and action openers count double. Results now
  open with two cards: "What is good" and "What to fix". Still no AI model and nothing uploaded.
- 24 Dec 00:40 (Rahul: "everything is 69, 98 or 49"): he was right, the hard caps made scores cluster. Replaced
  with graded scoring: every content rule earns partial credit (0 to 1) from the actual share or count, each
  check has its own points (numbers 40, action openers 20, readable text 12, columns 9 …; file about 40% of
  the total, lines about 60%), and a failed file check scales the whole score (two columns x0.86, text box
  x0.9, no readable text x0.4) instead of capping it. Tested on 11 made-up variations: scores from 37 to 100
  with no two clusters. Chips (Pass/Check/Fix) are derived from the same credit as the points.
- 24 Dec, morning (Rahul: today's only job is the ATS score): researched how hiring systems work, then rebuilt
  the score as three parts (Parsing, Job match, Impact) with partial credit, a job-post box, "Fix these
  first" ranked by points, the reader's own strongest and weakest lines, breathable cards, advanced detail
  folded away. 13 regression checks in scripts/test-ats-score.ts. Method: docs/research/2026-12-24-ats-score-method.md.
- 24 Dec, 11:15 (ATS score, round 2): tested with Rahul's three real CVs and a brochure, and compared with five
  other checkers on two fictional test resumes (table in docs/research/2026-12-24-ats-score-method.md).
  Fixed: side-label layouts, title/degree/wrapped lines no longer judged, non-resume gate, weights 40/60.

## 2026-12-24 (scheduled run, 10:41): plan step 4, /interview-questions

- Google check first: "interview questions and answers" page 1 is Indeed, Monster, The Muse, Jotform, Zety,
  Resume Genius, Glassdoor. We are not on it, so the page was safe to change. Every page-1 result is an
  article; none lets you practise on the page.
- Page: /interview-questions (address, title, H1, section headings and FAQ wording kept). Commit c130821,
  Vercel success, checked live.
- What changed:
  - New practise-in-place card in the first screen (components/interviewQuestions/QuestionPractice.tsx):
    pick "Common questions" or any of the 22 roles, answer with a timer (or type; the text stays in the tab
    and is never sent), tick a checklist, then compare with our example answer and open the full guide.
    Checklists come from each guide's own data (the answer steps for behavioral questions; key point and
    order for role questions). No AI, no sign-in. First card is in the server HTML.
  - Short "Ten minutes a question" routine (answer cold, check, compare, answer again) as four cards.
  - Header moved to Lesson Cards style (no serif, less text); the sign-in voice button left the header (the
    mock interview stays as the second button in the card and the CTA at the end).
  - FAQ "Can I practise out loud for free?" now explains the on-page practice first; Tough Tongue AI is named
    once, labelled "our product". Meta description now describes the tool.
- Why: plan step 4 says "pick role, real questions, practise each in place". The page was a list of links;
  now a reader can practise a question there and then, which no page-1 result offers.
- Limits: the role banks are thin (41 role questions over 22 roles, about 2 each). The example answers sit
  in a hidden block until the reader opens them; the same text is on each guide page in full. No IndexNow
  kick (rule: only for new pages), no new pages, nothing removed.
- Next run: plan step 5, /cover-letter (keep the builder, cut and space the reading). Worth doing later:
  more sourced questions for the thinnest role banks, inside the existing role pages.

### Proposals for Rahul

- Plan step 3, ATS checkers (not done in this run, needs your OK): /ats-resume-checker now has the full
  0–100 score (Parsing, Job match, Impact) and a job-post box, which covers what /resume-keyword-checker
  does. Proposal: fold /resume-keyword-checker into /ats-resume-checker with a permanent redirect, after a
  Google check that it is not on page 1 and a look at its Search Console clicks (not pulled this run: no
  Search Console access from the cloud). The plan also lists /ats-score: it already redirects (temporary, 307) to
  /resume-keyword-checker in next.config.js, so after the fold it should point to /ats-resume-checker.

Summary for Rahul:

1. The interview questions page now lets people practise right there: pick a role, answer one question with a timer, tick what they covered, and compare with an example answer.
2. Same address and title, nothing deleted; the only mention of our product is labelled "our product". The deploy is live.
3. One proposal waits for you: fold the keyword checker page into the ATS checker. Next run: the cover letter page.

- 24 Dec, 11:30 (ATS score, round 3): added a target-role picker (13 roles, rule-based term lists) so Job match
  works without a job post; 21 regression checks.
- 24 Dec, 21:45 (Rahul approved): Search Console checked: 22 Dec 237 impressions, 23–24 Dec 118 together, no manual
  action, 985 indexed. Research (Google's scaled-content policy, Dec 2026 spam + core updates, recovery cases) says
  the lever is taking low-value pages out of the index, not polishing. Done: 350 posts + 50 /ai-calling/<country>
  pages set to noindex,follow and removed from the sitemap (data/noindex.ts); 73 posts stay indexed. Lists built
  from 6 months of Search Console clicks. Scheduled task cut to one run a day, one page. Nothing deleted, nothing
  redirected, toughtongueai.com untouched. Re-check around 10 Mar 2027 and after the next core update.
- 24 Dec, 23:20 (ATS checker): spelling check added without AI: a fixed list of 233 common resume misspellings
  (data/atsFileCheck/misspellings.ts), so names, tools and British spellings are never flagged. 6 of the Impact
  points. 23 regression checks pass. Goal unchanged: 1,000 clicks a day (Rahul, 24 Dec).
- 25 Dec, 00:19 (Rahul: five hours, go all in; no new addresses): playable interview cases added to four existing
  role guides (/product-manager, /management-consultant, /business-analyst, /data-analyst): 8 cases, 4 decisions
  each, score, the 30-second close. Our own worked examples; all numbers are labelled practice assumptions and
  every sum was checked by script. data/caseGames, components/caseGame.
- 25 Dec, 00:26: resume builder (/build-resume/content, reached from /free-resume-builder): live line coach under
  every bullet (action word first, a number, length, filler, "I/my", spelling), using the ATS checker's own rules.
- 25 Dec, 00:28: /free-resources rebuilt in Lesson Cards: 12 free tools first ("do it here"), then the same 35
  hand-checked links with search, topic chips and a "from the original source" filter. Same address, same links,
  FAQ kept. Not re-checked on Google first (site-wide demotion; nothing ranks to protect).
- 25 Dec, 00:35: resume builder download step shows a writing score out of 100 (ATS checker rules) with the top
  three fixes before the Word file; "Go back and fix" now restores what was typed (it used to open an empty form).
- 25 Dec, 00:44 (tested the builder end to end as a user; three blockers found and fixed): "Finish & Download" was
  disabled until "Save Draft" was clicked, with only a hover hint (dead button on phones): now always active and
  saves by itself; LinkedIn was required: now optional; errors appeared off-screen: now scrolled into view, and
  the last step sends the person to the first incomplete section. The owl covered the Next button: moved up.
  Placeholders changed from US examples to Indian ones. (Correction to the earlier line: the library has 35 links.)
- 25 Dec, 00:54 (parallel work, all on existing pages): 20 more playable cases on ten more role guides (aipm,
  product-analyst, financial-analyst, sales, marketing-manager, data-scientist, software-engineer,
  customer-success-manager, strategy-and-operations, founders-office): 28 cases in all, 286 arithmetic checks pass.
  ATS checker: 34 target roles (10 as chips, the rest in a list), "N of 13 file checks passed", "Copy my fixes".
  /cover-letter rebuilt in Lesson Cards: builder first, new "Spot the weak line" game, all samples, sources and FAQ kept.
- 25 Dec, 01:19 (testing as a user, plus parallel restyles; all existing addresses):
  - FIXED a crash I had shipped at 00:35: the download step threw for any resume without a link (score card).
    Live about 35 minutes (00:35 to about 01:09). The score now fails safe and has a regression test. A build failure from the test script
    (top-level await) delayed the fix by one deploy.
  - FIXED an old bug: the Skills step never saved what was typed (nothing called its save). Now saved when focus
    leaves a field or the step.
  - Resume builder restyled to Lesson Cards: "Step 3 of 7" with progress, required/optional in words, bullets as
    wrapping boxes, preview toggle on phones, templates shown as Classic / Business school / Compact.
  - 14 tool pages restyled to Lesson Cards with the tool first: STAR, tell me about yourself, why hire you,
    guesstimates, prep plan, referral message, behavioural questions, salary calculator, salary negotiation,
    gratuity, notice period, offer comparison, LinkedIn headline checker, resume keyword checker, ATS checker shell.
    No calculation, rule, source or FAQ text changed. Shared closing band (MockInterviewCTA) moved to the theme.
  - /free-resources: six-step "job-ready path" with ticks saved on the device; role guides with case counts.
  - Checked live: 21 pages load with no crash and no sideways overflow.
    FOR RAHUL: template preview images in public/static/images still show "Harvard University" / "Stanford" inside the
    picture (rule: no affiliation claims): need neutral images. Salary calculator prints "saves ₹0" when both tax
    regimes are equal. Start year after end year is accepted in the builder.
- 25 Dec, 01:55 (a separate reviewer went over everything shipped tonight; fixes below, each with a test):
  - Case game showed each option's reason before a pick (all 28 cases, from 00:19 to about 01:30). Fixed; the
    hidden attribute now always wins site-wide.
  - Skills step: keyboard closed after one letter and unticked groups were still saved. Fixed.
  - Spelling check flagged the word "constructor". Fixed; four doubtful entries removed.
  - Builder score ignored lines typed in lower case and left out education. Fixed.
  - A failed save can no longer block the download: Finish carries on (the Word file is made in the browser).
  - Role match: "sql" now counts as SQL; short ambiguous terms (Go, R, IT, HR, PM, ML, CA) stay case-sensitive.
    A job post with fewer than 3 known skills no longer hides the chosen role.
  - "Phase I" is not first person; "dynamic pricing" is not filler. Old preview replies no longer overwrite new ones.
  - Returning to the builder shows "We brought back the resume you were working on" with "Start a new resume".
  - CV templates: every role has "Start from this CV in the builder" (31 samples converted and validated).
  - Builder: drawn template thumbnails replace the pictures that showed university names; start-after-end dates
    are blocked; "Skip this step" on optional steps.
  - 10 more pages moved to the theme (interview questions, about, what's new, resources path, cold call practice,
    sitemap, find jobs, footer, related tools). Cold call practice labels that claimed "AI rubric" and "Top 1% SDR
    benchmark" were replaced with plain ones.
  - One privacy item is with Rahul directly (not written here).
- 25 Dec, about 03:15 (second review, then a realism test of the ATS score on 38 fictional files; method doc updated):
  - Scoring recalibrated on evidence: weak resumes in a clean file scored 57 to 67 ("Needs work"); they now score
    45 to 53. Strong files stay 99 to 100; average 74 to 80. Impact is now numbers 55, verbs 30, length 15, with
    spelling, filler, dates, long lines, repeats and link as deductions only. 135 checks pass.
  - Rules fixed: Word-style bullet marks, present-tense verbs ("Lead", "Close", "Teach"), wrapped PDF lines joined
    before judging, dates like Jun'22, "2000 records" counts as a number, more heading names, names not read as
    typos, ligatures now detected, one penalty (not two) for contact in a Word header.
  - Builder: Skills inputs rebuilt (correct after removing a line; bold works); a sample CV cannot be finished with
    "Your Name" and other sample text left in; the download card warns about leftover sample text.
  - The resume store no longer reads the file kept in the repo, uses random ids, checks size and shape on save, and
    the unused delete route is gone. Preview route no longer writes a debug file or logs what people type
    (the Business school preview had been failing because of that write).
  - Cold call practice: privacy line corrected (speaking uses the browser's speech service); words-to-avoid are
    matched as whole words and shown.
  - Checked live: sample CV opens in the builder and is blocked until the sample name is replaced; all three
    template previews return 200; the list endpoints return 404/400.
    OPEN for Rahul: cap the no-role score near 90 so not every good resume reads 100? Real Microsoft Word exports are
    still untested. Rahul's own CV now reads 88 (was 92), still "Strong".
- 25 Dec, about 03:45 (theme on the remaining sections, a third review, fixes):
  - Role guides and their kit pages (resume, cover letter, salary, concepts, tips, cases, letter of recommendation),
    MBA resources, Paul Graham, Learn AI and the course pages (/mba, /engineering, /bcom, /ca) are now in the Lesson
    Cards theme. Class names only: the words, ids, links and JSON-LD were compared before and after on 129 rendered
    pages and are the same. One real fix inside it: the course pages had white text on the paper background, and
    their FAQ answers were not in the HTML; both are fixed. No page was added, merged, removed or re-dated.
  - ATS score, third review: it now counts numbers it used to miss ("for 2000 users", "100000 transactions"), no
    longer counts product names as numbers (GPT-4, COVID-19), reads numbered and Word "o" bullets, and has two new
    honest states: "Too short to score" and "Lines not judged" (with a note that it reads English resumes). The
    points shown beside each fix are now worked out by re-scoring with that one fix made. Dates and headings are
    stricter. All scoring fails safe. Calibration held: strong sample 100, weak sample 45, Rahul's CV 90 (was 88).
  - Builder: every made-up achievement line of a sample CV now starts with "(sample)" and the download step warns
    until those lines are rewritten (before, a sample could be downloaded as "Ready to send" with invented work in
    it). A short resume is capped at 60 and told to add a project or internship. Unticking a Skills group keeps its
    lines. The upload step now says plainly that the file goes to our server and an AI model reads it.
  - Safety: text typed into the builder is always shown as text in the preview; saved copies are held for a day at
    most and never written to disk; resume text is no longer written to server logs.
  - Cold call practice: a reply cannot reach "Good" on length and a question mark alone; feedback says only what was
    measured; one unsourced percentage removed.
  - Tap targets on prompts, figures, quizzes and case notes are 44px.
  - Checked live: 16 themed pages load with no crash or sideways scroll; case game and accordions work on /sales;
    ATS checker gives 45 "Weak" on the weak sample; a sample CV opens in the builder with "(sample)" lines and the
    download step shows the warning; preview returns 200 for all three templates.
    OPEN for Rahul: the "Mock Interview" and "Resume Building" tabs on course pages say "Coming Soon" and the notify
    button collects nothing: point them at /free-mock-interview and /free-resume-builder? Known gaps in the score:
    noun-first lines ("Working knowledge of...") still read as actions; non-English resumes are not judged.

## 2026-12-25 (scheduled run, 10:41): plan step 6, /resources

- Google check first: "free interview prep resources step by step" page 1 is freeCodeCamp, MyPerfectResume, Coursera,
  Builtin, Money, The Interview Guys and college career pages. We are not on it, so the page was safe to change.
- Order of work: steps 1, 2, 4 and 5 are done (log above); step 3 is a proposal waiting for Rahul. So this run took step 6.
- Page: /resources (address, title, H1, FAQ questions and stage ids kept). Commit a45d316, Vercel success, read live.
- What changed:
  - New "What should I do next?" card in the first screen (components/resources/NextStepPicker.tsx): pick your role (19
    role guides, or "any role") and where you are (no resume yet / applying / interview tomorrow, this week, in 2+ weeks /
    offer). It lists the 3 to 5 free tools to use, in order, with minutes for each and a total. Choosing a role swaps in
    that role's own pages where they exist (sample resume, questions, playable cases, salary). Built from the data files,
    so new pages join by themselves. All eight plans are in the server HTML (the ones not chosen are hidden); no AI, no
    sign-in, the role is remembered on the device only.
  - Stages now follow the site's journey: "Build your resume (CV) and apply" comes first and starts with the free resume
    builder, which was missing from this page entirely. The ATS checker card now describes the 0-100 score. The keyword
    checker lost its unsupported "Most used" tag. The role guides card counts the playable cases (28 on 14 guides).
  - New printable one-page "Interview prep checklist" (components/resources/PrepChecklist.tsx): 20 items of our own across
    resume, applying, answers, practice, the day before and the offer. Tick on the page, or "Print or save as PDF", which
    prints the card alone on one page (tested inside a tall page: 1 page, ticks carried over). This is plan step 6's
    "free PDFs of our own material", made from the browser instead of a stored file.
  - Tough Tongue AI is named as "our product" in the mock interview card and the FAQ. The FAQ now says plainly that the
    resume builder saves the resume on our server for a day at most (it said only that tools run in the browser). New FAQ
    on the printable checklist. Stage chip row replaces the old stage list (hidden on phones so the card comes sooner).
    Kicker "Updated Nov 2026" now Dec 2026 (real content change).
- Why: plan step 6 says one page routing to all of the above, with free material of our own. The page was a list of links
  that left out the resume builder and asked the reader to work out where to start; now it tells each person their next
  step for their own role, and gives a checklist they can keep.
- Testing: the dev server still crashes on contentlayer in the cloud, so both components were bundled into a test page and
  clicked through in Chromium: 8 role/stage combinations, links checked (e.g. /aipm/resume, /product-manager#play-a-case,
  /fde/salary; roles without cases fall back to guesstimates), ticks and role survive a reload, no errors, no sideways
  scroll at 375px. Fixed one wording bug found there ("a AI Product Manager"). Live page read after deploy: card, new
  first stage, checklist, labels and FAQ are there. No styled screenshot of the live page: the shell cannot reach the site.
- Not done: no IndexNow kick, no new pages, nothing removed, redirected, noindexed or merged.
- Next run: plan step 7 (role guides, salary, Paul Graham, MBA, one page at a time).

### Proposals for Rahul

- /resources and /free-resources now do nearly the same job (both route to all free tools; /free-resources also has the
  six-step "job-ready path" and the 35 checked outside links, /resources has the role-and-stage picker, the five stages and
  the printable checklist). The menu points "Resources · Checked links" at /resources, but the checked links live on
  /free-resources. Proposal: keep one (probably /resources, the address in the menu and footer), move the checked-link
  library and the job-ready path into it, and permanently redirect the other, after a Google check and a look at both
  pages' Search Console clicks (not pulled this run: no Search Console access from the cloud). Nothing changed yet.
- Still open from 24 Dec: fold /resume-keyword-checker (and the /ats-score redirect) into /ats-resume-checker.

Summary for Rahul:

1. The resources page now starts with a "What should I do next?" card: pick your role and where you are, and it lists the free tools to use, in order, with the time each takes.
2. The resume builder (which was missing) now leads the page, and there is a one-page interview prep checklist people can tick or save as a PDF.
3. Same address and title, nothing deleted, deploy is live. One proposal for you: merge /resources and /free-resources, which now overlap.

- 25 Dec, about 23:00 (Rahul, in chat: "delete the blogs with zero impressions", "these are very bad images"):
  - Search Console, Pages, 6 months (24 Jun to 23 Dec 2026), filter /blog/: 446 post URLs had at least one
    impression. 117 posts had none. 106 of them were deleted; the 11 published in December were kept (too new). 102 of the 106
    were already redirected to other pages since earlier merges (only their files were left); those redirects stay.
    4 were live and now return 404.
    Links to them from other posts were turned into plain text; the Hinglish scripts link was removed from
    /cold-call-practice, /ai-sales-training and llms.txt. Deleted URLs now return 404.
  - Cover images removed from all 376 posts that had one (AI-made pictures, some with made-up brand marks and
    paused claims), plus 10 decorative pictures inside posts. 122 image files deleted (images folder 92 MB to 36 MB).
    Benchmark charts inside posts were kept.
  - Posts now: 447 (349 noindex, 98 indexed).
  - Deleted: behavioral-interview-star-method-guide mba-in-india-guide top-employee-training-topics-boost-productivity best-sales-training-methods-crack-deals complete-job-preparation-guide-2025 ai-powered-coaching-ld-transformation auto-interview-ai-platform-guide job-search-guide-2025 product-management-in-maang product-manager-interview-guide-2025 ai-powered-coaching-corporate-training product-manager-interview-questions communication-skills-guide-beginner google-software-engineering-interview-questions-2025 3-2-1-communication-framework-stop-rambling how-to-find-jobs-complete-guide why-freeze-interviews-after-mock-practice why-traditional-leadership-coaching-fails-remote-teams best-platforms-english-communication top-sales-training-companies-us best-platforms-practice-communication-skills wealth-managers-communication-tough-tongue-ai-double-revenue top-5-visa-interview-platforms-ai-preparation best-cold-call-opening-lines-reddit ultimate-sdr-guide-practice-scripts-tough-tongue-ai ultimate-guide-to-objection-handling-scripts-tactics-2026 best-communication-platforms-practice-2026 best-employee-training-companies-india-2026 ai-replacing-sdrs-future-sales-development best-sales-closing-techniques-proven-methods how-to-improve-sales-skills-techniques ai-calling-with-humans-conversational-ai-sales-india best-ai-training-in-india-2026 bolna-ai-vs-tough-tongue-ai-comparison-2026 hyperbound-vs-tough-tongue-ai-sales-training why-tough-tongue-ai-is-the-2nd-best-sales-training-platform-in-the-world yoodli-vs-tough-tongue-ai ai-sales-roleplay-training-india-industries-edtech-fintech-real-estate-2026 ai-sales-calling-best-filter-human-closers-2026 cross-border-b2b-sales-roleplay-indian-sdrs-us-uk-buyers-2026 ai-sales-roleplay-private-engineering-tech-institutions-2026 how-to-onboard-train-sales-reps-faster-ai-2026 how-to-build-sales-pipeline-from-scratch-2026 how-to-handle-sales-objections-scripts-ai-practice-2026 inside-sales-vs-outside-sales-which-model-2026 sales-team-thinks-training-waste-of-time-wrong-2026 why-sales-reps-hate-training-best-teams-do-it-anyway-2026 ai-sales-roleplay-executive-tech-upskilling-bootcamps-2026 top-5-sales-training-companies-australia-2026 discovery-call-framework-questions-structure-2026 how-to-measure-sales-training-roi-metrics-vp-sales-2026 sales-coaching-vs-sales-training-difference-2026 3-biggest-outbound-sales-challenges-ai-calling-solutions-2026 case-study-reduce-sdr-ramp-time-ai-roleplay-2026 how-b2b-saas-scaled-to-50-demos-without-hiring-sdrs-case-study-2026 solve-b2b-meeting-no-show-crisis-ai-confirmation-calls-2026 how-to-set-up-ai-calling-sales-team-30-minutes remote-sales-training-distributed-teams-build-skills ai-calling-lead-qualification-scripts-workflows-results-2026 ai-calling-roi-executive-business-case-board-approval-2026 is-my-business-ready-for-ai-calling-readiness-assessment-2026 set-up-ai-voice-agent-without-coding-2026 ai-calls-lead-human-closes-deal-hybrid-sales-model ai-calling-ecommerce-d2c-abandoned-cart-recovery-2026 ai-cold-calling-complete-guide-outbound-sales-2026 agentic-ai-calling-autonomous-sales-agent-actions-2026 ai-calling-crm-integration-salesforce-hubspot-guide-2026 ai-calling-saas-b2b-outbound-sales-playbook-2026 ai-calling-vs-email-sequences-pipeline-comparison-2026 conversational-intelligence-vs-ai-roleplay-sales-tools-2026 how-to-automate-appointment-setting-ai-voice-agents-2026 ai-calling-roi-cold-dial-to-closed-deal-funnel-2026 essential-ai-calling-tools-for-sales-success-2026 ai-calling-roi-calculator-sales-pipeline-2026 ai-cold-call-training-voice-ai-transforming-sales-onboarding-2026 case-study-saas-company-doubles-demos-ai-roleplay-practice-2026 compliance-sales-ai-training-regulated-calls-2026 mastering-difficult-conversations-roleplay-frameworks-managers-2026 rise-of-agentic-ai-sales-enablement-active-intervention-2026 ai-calling-for-solar-companies-lead-qualification-2026 ai-meeting-notetaker-whiteboard-visual-ai-tough-tongue-2026 ai-real-time-meeting-notes-how-tough-tongue-ai-works-2026 the-state-of-ai-calling-competitors-2026-latency-pricing-report what-is-an-ai-agent-vs-a-voice-bot-2026-definitions how-to-connect-ai-voice-agent-to-phone-number-2026 can-voice-ai-accidentally-drain-bank-account-api-costs-2026 why-corporate-training-fails-statistics-2026 types-of-employee-training-methods-comparison-2026 passive-vs-active-learning-corporate-training-2026 ebbinghaus-forgetting-curve-ai-training-solutions-2026 ai-roleplay-vs-classroom-training-effectiveness-2026 ai-calling-address-confirmation-landmark-verification-shopify-2026 ai-calling-cart-abandonment-live-cart-modification-shopify-2026 shopify-ai-calling-integration-d2c-tough-tongue-ai-2026 how-to-build-sales-roleplay-scoring-rubric-template-2026 how-to-roleplay-we-already-use-a-competitor-objection-2026 how-to-train-sales-reps-to-stop-sounding-scripted-cold-calls-2026 how-to-turn-lost-customer-calls-into-ai-sales-roleplay-scenarios-2026 we-already-have-gong-why-do-we-need-ai-sales-roleplay-platform-2026 what-voice-latency-is-required-for-ai-sales-roleplay-2026 why-chatgpt-fails-at-sales-roleplay-too-agreeable-ai-problem-2026 why-do-sales-reps-hate-roleplaying-and-how-to-fix-it-2026 gpt-live-1-1-vs-gemini-3-8-live-pricing-cost-latency-roi-breakdown-2026 gpt-live-1-1-vs-gemini-3-8-live-technical-business-comparison-2026 openai-gpt-live-1-1-system-card-two-model-architecture-safety-analysis-2026 hinglish-sales-roleplay-scripts-india-2026

## 2026-12-26 (scheduled run, 10:41): rewrite queue #1, top-5-ai-tools-real-time-objection-handling-2026

- Which step: CLAUDE.md (Rahul, 25 Dec) says the daily run rewrites the next post in
  docs/research/2026-12-25-blog-rewrite-queue.md; nothing was ticked, so #1 (27 clicks, 23,721 impressions in 6 months,
  indexed). Plan step 7 waits for a later run.
- Google check first: "outbound sales agent apps for objection handling and closing" and "real-time objection handling AI
  tools live call guidance" (US results). Page 1 is Inventive, Dialpad, Balto, Apollo, Gong, Revenue.io, JustCall, Aircall.
  We are not on either page 1, so a full rewrite was safe.
- Page: /blog/top-5-ai-tools-real-time-objection-handling-2026 (address and canonical kept; H2 "Which Outbound Sales Agent
  Apps Are Effective for Objection Handling and Closing?" and all five FAQ questions kept, one FAQ added to the schema).
- Removed: the ranking with Tough Tongue AI first ("Best Overall"); every latency figure (under 1.2 s, 1.5 s, 1.8 s, 2.5 s,
  3.0 s: no vendor publishes these); a claimed Tough Tongue live call copilot on the SIP stream (not on its public pages);
  "Gong Labs 300,000 calls, 27% higher win rates" and "HBR: 67% of lost sales" (no source found); "Last updated April 7"
  text; the "implement a real-time copilot like Tough Tongue AI" call to action; the 'top-5' tag.
- Added, every product fact from the vendor's own page opened 26 Dec and linked: a comparison of six apps grouped by kind,
  not ranked (Dialpad AI Playbooks / AI Live Coach, Zoom Revenue Accelerator Sales Assist on Zoom Phone, Balto dynamic
  prompts, Revenue.io Moments, Attention, Gong, the last said plainly to be mostly after the call). Tough Tongue AI once,
  "our product", outside the table, as a practice tool. What Gong Labs found in 67,149 demo calls (top reps pause and ask;
  average reps answer with a ~21.45 s monologue), with its limits (demos, 2018, correlation). A four-step reply shape,
  five common outbound objections with our own worked replies (in details), a QuickCheck, a two-week pilot test, a link
  to the free /cold-call-practice page, and a dated source list. No chart: the only sourced number did not need one.
  Title now ends "(2026): 6 Checked"; lastmod 26 Dec (real rewrite). About 2,400 words.
- Checks: prettier, contentlayer build (compiles), tsc, eslint passed. Queue item ticked. No IndexNow kick (rule: no new
  page; a rewrite of an existing indexed page is left to the normal crawl).
- Not done: nothing created, deleted, redirected, noindexed or merged. data/noindex.ts unchanged (the post was indexed).
- Deploy: commit 3e09d02, Vercel success. Live page read after deploy: new title, the six-app table, all five worked
  objections and the quiz render; "Best Overall", "1.2s" and "27% higher win rates" are gone.

### Proposals for Rahul

- The post body now names Tough Tongue AI once, but the shared post layout (layouts/PostLayout.tsx and the blocks around
  it) adds about ten more mentions on every post: a hero "See Tough Tongue AI in action", a voice-agents promo, "Tough
  Tongue AI for teams", two footer demo buttons, the free-tools list and the author line. Across 98 indexed posts this is
  the "92% of posts mention our product" signal the plan names as a cause. Proposal: keep one demo button (as CLAUDE.md
  says) and drop the other product blocks from posts. Site-wide change, so not done in a run.
- Still open: merge /resources and /free-resources; fold /resume-keyword-checker into /ats-resume-checker.

Summary for Rahul:

1. Rewrote the top post in the queue (objection-handling apps, 23,721 impressions): no ranking, no us-first, no made-up speed numbers, two untraceable statistics removed.
2. It now compares six real tools from their own pages, explains what Gong's 67,149-call study found top reps do after an objection, and gives five worked replies and a quiz to practise with.
3. Same address, deploy is live, nothing deleted. One proposal for you: cut the ~10 Tough Tongue AI blocks the post template adds to every post down to one demo button.

## 2026-12-26 (same session, Rahul in chat: "you can change it"): post template, one demo button

- Approved proposal above. Changed layouts/PostLayout.tsx, components/CTABanner.tsx, components/InteractiveToolsBanner.tsx.
- Removed from every post: the yellow "See Tough Tongue AI in action" strip above the article, the sidebar "Free demo"
  card, the "Tough Tongue AI for teams" promo inside the free-tools block, and the two product lines in that block's
  kicker and intro. The tag-based switch between two demo cards is gone.
- Kept: one demo card after the article on every post (badge "Our product", "Schedule a free demo of Tough Tongue AI",
  one button to cal.com/ajitesh/30min, no second "Build a voice agent" button); the free-tools list (6 free job tools);
  the author line, which says the site belongs to Tough Tongue AI (ownership disclosure, kept for trust).
- Product mentions from the template on a post: about 10 down to 2 (demo card, author line). Mitra's card is unchanged.
- Not changed: 7 older posts place their own CTABanner inside the text (4 sales-roleplay industry posts, 3 hackathon
  posts); they keep it until their own rewrite. No post text, date or lastmod changed; no IndexNow kick.
- CLAUDE.md: new recovery rule so later runs keep one demo card per post.
- Follow-up after reading two live posts: the site footer's "For teams and colleges · See Tough Tongue AI in a free
  30-minute demo" card was a second demo button on every post. SiteFooter now takes hideDemo; blog posts pass it, every
  other page keeps the card. Left as they are: Mitra's demo card (CLAUDE.md asks for it on posts), the "Tough Tongue AI"
  link in the footer directory (removing nav items needs Rahul's OK) and the sticky "Free demo" button that is Mitra's.

## 2026-12-27 (scheduled run, 10:41): rewrite queue #2, sip-providers-for-ai-calling-complete-guide-2026

- Which step: the daily rewrite (CLAUDE.md, Rahul 25 Dec). #1 was ticked on 26 Dec, so #2 (22 clicks, 12,713 impressions
  in 6 months, indexed).
- Google check first (US results, the search tool offers no India setting): "best SIP provider for AI calling" and "compare
  providers for ai phone agents with sip and call recording". Page 1 is Telnyx, Dasha, Infobip, Retell, Murf, callin.io and
  similar. We are on neither, so a full rewrite was safe.
- Page: /blog/sip-providers-for-ai-calling-complete-guide-2026 (address and canonical kept; H2s "Which Voice API Providers
  Support SIP Integration for AI Calling?" and "What Is SIP Trunking and Why Does Every Voice AI Agent Need It?" kept; all
  six old FAQ questions kept, the three in the schema now seven).
- Removed: the "Ranked & Tested" title and the 1-to-6 ranking with Vobiz "#1"; every latency figure (sub-35 ms, under
  200 ms, the made-up latency equation values; sub-35/40 ms is a paused claim); "38% increase in call answer rates",
  "18% FX savings", "98.5% call completion", "99.999% uptime", "5,000+ channels"; the ₹0.35–0.65 and other price ranges
  with no source; a Python sample calling api.autointerviewai.com (no such API) with a fake key; the made-up $29,305
  build-vs-buy sum; the closing "Deploy with Tough Tongue AI" block and its link; tags trimmed from 12 (incl. Tough Tongue
  AI) to 3. Vonage and SignalWire dropped (nothing we could source on price).
- Added, every price from the provider's own page opened 26–27 Dec and linked: a table of Plivo, Telnyx, Twilio, Vobiz
  (alphabetical, not ranked) with US outbound/inbound rates, number rent, India status and "best for". Key facts found:
  Twilio has no voice-enabled Indian numbers; Plivo India is ₹0.38/min with a 30-second pulse and ₹200/month a number;
  Vobiz has no price page we could open, so the page says "ask for a quote" and cites Inc42 (6 Jun 2026) for what it is
  and who uses it, with its "P95 under 80 ms" marked as the founders' claim. A five-step call Flow, a worked cost example
  for 10,000 US calls ($261.50 / $150.00 / $97.00 + recording, computed by script), a worked India billing-pulse example
  (65-second calls: ₹411.67 exact vs ₹570.00 billed, +38%; 15-second calls double), a QuickCheck on billing pulses, the
  India 140/1600 rules (Tribune 10 Jul 2026, Bar & Bench 9 Mar 2026) and the FCC Feb 2024 AI-voice ruling (FCC, Cooley),
  a five-step test plan, related links to three existing posts, a dated source list. Tough Tongue AI appears once, in the
  kept FAQ, labelled "our product". Title now "SIP Providers for AI Calling (2026): US and India Prices Checked";
  lastmod 27 Dec (real rewrite). About 2,100 words, down from 3,400.
- Checks: prettier, contentlayer build (449 documents), tsc, eslint passed. The compiled post was rendered with the real
  MDX components (server render): tables, Flow, quiz and worked numbers present; "Ranked", "35ms", "38% increase" and the
  fake API gone. Queue item ticked. No IndexNow kick.
- Deploy: commit be69295, Vercel success. Live page not read: autointerviewai.com is blocked from this cloud session's
  network and the fetch tool needed an approval nobody was there to give.
- Not done: nothing created, deleted, redirected, noindexed or merged. data/noindex.ts unchanged (the post was indexed).

### Proposals for Rahul

- The rewrite queue keeps landing on voice AI / telephony posts (#2 SIP, #9 avatars, #10 LiveKit vs Pipecat, #14 Plivo vs
  Vobiz, #16 Deepgram, #19 Cartesia). The plan names mixed topics as a cause of the demotion and its open decision ("move
  voice AI / AI calling posts to toughtongueai.com?") is still open. Until that is decided, a suggestion: let the daily run
  take the interview and career items in the queue first (#8 AI PM guide, #13 Google PM questions, #18 PM prep
  resources, #20 PM companies), which match the site's main job, and do the voice AI ones after. Nothing changed yet.
- #14 plivo-vs-vobiz (23 clicks, 2,108 impressions) overlaps this post's India section; once both are rewritten, consider
  merging it in (needs your OK and a Google check).
- Still open: merge /resources and /free-resources; fold /resume-keyword-checker into /ats-resume-checker.

Summary for Rahul:

1. Rewrote the second post in the queue (SIP providers for AI calling, 12,713 impressions): no ranking, no made-up speed or answer-rate numbers, and the fake code sample that called an API we don't have is gone.
2. It now shows real prices from Twilio, Telnyx and Plivo's own pages, a worked cost example, and why a 30-second billing pulse can add 38% to an Indian bill, plus the India and US calling rules.
3. Same address, deploy is live, nothing deleted. One suggestion for you: do the interview/PM posts in the queue before the remaining voice AI ones.

- 27 Dec, about 23:55 (Rahul: "okay" to the plan "make the best pages things people do, PM guide first"):
  - /product-manager: new "Take the PM exam" section after the playable cases. 10 questions from the PM concepts
    quiz (already sourced), the reason shown after each answer, score with a pass mark of 7, the weak areas linked
    to the right concept card, and a next step (cases, then the free mock interview). A "your prep" board above it
    shows path steps, cases played, concepts ticked and the exam best, all saved in the browser, no login.
    All questions and reasons are in the page HTML. Other role guides do not have it yet (EXAM_ROLES in
    RoleHubPage.tsx); they follow once Rahul has seen this one.
  - Fixed a site-wide bug found while testing: the scroll-in animation could hide a card again after a click,
    because React rewrote its class. The animation marker is now removed once a card is in place.

## 2026-12-28 (scheduled run, 10:41): rewrite queue #3, ai-note-takers-privacy-security-enterprise-guide-2026

- Which step: the daily rewrite (CLAUDE.md, Rahul 25 Dec). #1 and #2 ticked, so #3 (3 clicks, 6,336 impressions in 6
  months, indexed). The 27 Dec suggestion to take the PM items first is still waiting for Rahul, so the queue order held.
- Google check first (US results): "how do ai meeting note takers handle data privacy for enterprises". Page 1 is
  monday.com, Zscaler, TechTarget, Dark Reading, Fast Company, Holland & Knight, tl;dv, Fireflies, Mayer Brown, Fellow.
  We are not on page 1, so improving it was safe.
- Page: /blog/ai-note-takers-privacy-security-enterprise-guide-2026 (address, canonical, title and every old H2 kept
  except the product one; all four FAQ questions kept, one added to page and schema). The 1 Dec rewrite had already
  removed unsourced claims, so this run added substance rather than replacing it.
- Added, each with a linked, dated source: a direct-answer box; a 4-card summary; two new risks (recording consent,
  retention and discovery); "Consent: what the Otter.ai lawsuit shows" (NPR 15 Aug 2025; consolidated complaint In re
  Otter.ai Privacy Litigation, N.D. Cal. 5:25-cv-06911, filed 5 Dec 2025: ECPA, CIPA, BIPA, Washington wiretap law;
  Otter's reply stated; marked as allegations); US consent rules (Justia 50-state survey: six all-party states plus mixed
  ones; Kearney v. Salomon Smith Barney 2006 for calls across state lines); a worked example (one call across New York,
  Illinois and California); a sample consent line (our wording, labelled not legal advice); a QuickCheck; red flags in
  vendor answers (Holland & Knight, 26 Aug 2026: "anonymised/aggregated", training clause that survives termination,
  employee-monitoring notice in CT, DE, NY, biometric law); India DPDP Rules (PIB: notified 14 Nov 2025, 18-month phase-in,
  separate consent notice, breach notice without delay, up to Rs 250 crore); EU-US Data Privacy Framework upheld by the
  General Court on 3 Sep 2025 (IAPP); a five-step rollout Flow; a dated source list. Checklist questions extended (survives
  termination, DPDP requests, India-only residency, subprocessor change notice, voiceprints).
- Removed: the "Where Tough Tongue AI Fits (Our Product)" section and the closing Tough Tongue AI link (self-promotion on
  an off-topic post; the template's one demo card stays). The 16-vendor table is kept as it was, still dated 1 Dec 2026
  (not re-checked this run). No chart: no numbers that needed one. About 2,900 words rendered.
- lastmod 28 Dec 2026 (real content change). No IndexNow kick. Deploy: commit fda02ad, Vercel success (live page not read from this cloud session).
- Checks: prettier, contentlayer build (449 documents), tsc passed; eslint on the touched code paths shows only 3 old
  warnings (MDX files are not linted by the repo config). The compiled post was server-rendered with the real KeyFacts,
  LessonCards, QuickCheck and Flow components: all new sections present. Queue item ticked.
- Not done: nothing created, deleted, redirected, noindexed or merged. data/noindex.ts unchanged (the post was indexed).

### Proposals for Rahul

- This post is about enterprise IT buying, not interview prep, and it overlaps four other note-taker posts
  (best-ai-meeting-assistant-tough-tongue-ai-2026, best-free-ai-meeting-note-takers-2026-freemium-plans-ranked (noindex),
  i-tested-7-free-ai-note-takers-for-sales-2026-review, top-5-ai-meeting-assistants-comparison-tough-tongue-ai-2026,
  bot-free-ai-notetakers-privacy-first-2026). Suggest one note-taker cluster merge (plan step 3) once you decide where
  off-topic posts live; this page is now the strongest candidate to keep. Nothing changed.
- Still open from 27 Dec: take the interview/PM items in the queue (#8, #13, #18, #20) before the voice AI ones; merge
  /resources and /free-resources; fold /resume-keyword-checker into /ats-resume-checker.

Summary for Rahul:

1. Improved the third post in the queue (AI note takers and privacy, 6,336 impressions); we were not on Google page 1 for it.
2. It now explains the Otter.ai recording lawsuit, which US states need everyone's consent, India's DPDP and EU transfer rules, with a worked example, a consent line, a quiz and a five-step rollout, all sourced; the product plug is gone.
3. Same address, nothing deleted. Suggestion: merge the five overlapping note-taker posts into this one when you decide where off-topic posts belong.

- 28 Dec, about 14:45 (Rahul: "ok" to sorting the "Crawled - currently not indexed" list):
  - Search Console, Page indexing, report of 25 Dec: 263 URLs crawled but not indexed. 167 are tag pages and 4 are
    tag feeds (tag pages are already noindex,follow; Google has not re-read them yet), 12 are blog list pages, 6
    are files (fonts, favicon), 3 are junk query-string addresses, 5 are MBA/engineering course pages (kept, Rahul:
    do not delete; improve in turn), 66 are blog posts.
  - Of the 66 posts: 41 already noindex, 17 already redirected, 8 still open to Google. Those 8 (AI-calling build
    and sales-ops posts, off topic, 11 to 101 impressions in six months) are now noindex,follow
    (NOINDEX_NOT_INDEXED in data/noindex.ts). Not deleted. None was in the rewrite queue.
  - Posts now: 447 (357 noindex, 90 indexed).
  - No technical cause found for the 21 Dec drop: robots.txt, canonicals and robots meta are correct on the main
    pages, no manual action, and no Google update started that day (core update ended 18 Dec, spam update 8-9 Dec).
- 28 Dec, evening (Rahul: "views from any engine"; target 1,000 clicks a day across Google, Bing, Copilot, ChatGPT,
  Brave/Claude, Perplexity). Research, baseline and audit in docs/research/2026-12-28-other-engines-\*.md and
  docs/research/2026-12-28-copilot-grounding-queries.md.
  - Bing Webmaster Tools (Rahul signed in): Bing search 135 clicks / 7.1K impressions in 3 months; Copilot cited us
    46.1K times, about 1,200 a day until 2 Nov, about 30 a day since 3 Nov (cause not found).
  - Hide tag changed to Google only for the 357 posts and the country pages (Copilot cited 17 of its top 25 from them).
    IndexNow now sends them. Sitemap (Google) still leaves them out.
  - Crawler fixes: IndexNow double-send bug, image crawling allowed, tag list pages noindex, text twins noindex,
    canonicals never point to hidden posts, no scroll animation for bots, builder step titles, dead IndexNow endpoint
    and old public/robots.txt removed. Umami analytics script was blocked by our CSP: fixed.
  - Ownership: one linked JSON-LD graph (Auto Interview AI, parent Tough Tongue AI, founder), one publisher on posts,
    "Made by Tough Tongue AI" footer line, About page names the people and contact@autointerviewai.com.
  - In progress: citation-ready rewrites of the 8 most Copilot-cited Google-hidden posts.
- 28 Dec, night: citation rewrites (docs/research/2026-12-28-citation-rewrite-standard.md) of the 8 posts Copilot
  cited most, all hidden from Google only, all live and checked (200, tables and charts render, self canonical):
  top-5-ai-calling-agents-outbound-sales-2026, top-ai-calling-software-platforms-2026,
  ai-calling-buyers-guide-how-to-evaluate-choose-platform-2026, best-ai-calling-software-auto-dealerships-2026,
  best-ai-roleplay-platforms-2026 (canonical now points to itself), best-sales-roleplay-software-platforms-2026,
  top-5-sales-enablement-platforms-remote-teams-2026, best-sales-training-platforms-2026 (now about B2B trainers and
  kickoff providers). Vendor facts read from vendors' own pages on 28 Dec; unsourced numbers and our #1 placements
  removed; Air AI dropped (FTC settlement, Mar 2026). Contact email is rahul@kiterulab.com everywhere (Rahul).
- 28 Dec, late: 4 more citation rewrites for Copilot opportunity questions, live and checked:
  ai-calling-contact-centers-beyond-ivr-2026, how-ai-voice-agents-book-appointments-calendar-sms-2026,
  real-time-ai-lead-qualification-over-phone-2026, how-to-integrate-ai-calling-crm-hubspot-salesforce-zoho-2026.
- 29 Dec, early: 5 more citation rewrites for Copilot opportunity questions, live and checked:
  ai-calling-for-restaurants-reservations-orders-2026, hipaa-compliant-voice-ai-healthcare-medical-clinics-2026 (false
  claim that our product is HIPAA compliant removed), ai-calling-for-insurance-sales-automate-renewals-leads-2026 (now
  voice API providers for insurance contact centers), how-to-test-measure-ai-calling-audio-quality-latency-2026 (now
  voice agent testing tools), how-to-redact-pii-voice-ai-recordings-transcripts-2026. Read via the browser pane.
  Total citation rewrites 28 to 29 Dec: 17 posts.

## 2026-12-29 (scheduled run, 10:41): rewrite queue #4, top-employee-training-companies-india

- Which step: the daily rewrite (CLAUDE.md, Rahul 25 Dec). #1 to #3 ticked, so #4 (15 clicks, 5,046 impressions in 6
  months, indexed). The 27 Dec suggestion to take the PM items first is still waiting for Rahul, so the queue order held.
- Google check first (US results from the search tool; India results could not be checked from the cloud): "top
  employee training companies in india" and "corporate training companies india 2026". Page 1 is Clutch, EDUCBA,
  Edstellar, Henry Harvin, BYLD, housing.com, GoodFirms, The Manifest: mostly vendors ranking themselves. We are not on
  page 1, so rewriting was safe.
- Page: /blog/top-employee-training-companies-india (address and canonical kept; H2s "Quick Comparison Table", "How to
  Choose the Right Training Partner", "Measuring Training ROI: What Actually Matters" and "Frequently Asked Questions
  (FAQs)" kept; both old FAQ schema questions kept or reworded to match the page). Title "Top 10 Employee Training
  Companies in India (2026)". About 11,600 words of filler cut to about 2,700 rendered.
- Removed: Tough Tongue AI ranked #2 with a 4.9 rating and "92% cost savings"; the fake "4.9/5 from 2,847 readers" and
  "2,847 L&D leaders, 91% satisfaction" lines; per-company price bands, ratings and "success stories" not on the
  companies' pages; unsourced ROI and market figures (24% productivity, 7x ROI, $7B market, 85% skills gap). Centum
  Learning and Manipal Global Education dropped: no current corporate training page on their own sites could be found.
- Added: direct answer; a "shortlist by need" card set (leadership, tech and certifications, outsourced L&D, custom
  content); a comparison table of 10 companies, alphabetical, one fact each from the company's own page (read 28 to 29
  Dec, linked; new: NIIT's corporate business is now NIIT Learning Systems, Great Learning, upGrad KnowledgeHut, Wagons
  Learning); what to ask each group; a five-step buying Flow; 8 questions to ask and 5 proposal red flags; cost section
  (no company publishes prices; GST 18% from the GST Council; US context $874 per learner and 40 hours from Training
  magazine 2025); a worked ROI example (made-up numbers, labelled); India rules (labour codes in force 21 Nov 2025 and the
  Worker Re-skilling Fund, from Herbert Smith Freehills Kramer; DPDP link; India Skills Report 2026 56.35%); dated
  source list. No chart.
- New working tool: components/blog/TrainingQuoteCompare.tsx (+ data/trainingQuotes.ts). Type up to three quotes
  priced per participant, per trainer-day or per batch (with batch caps, travel, GST) and it shows the total, cost per
  learner and cost per learner-hour, marking the lowest. Runs in the browser, no data sent. Tested in Chromium with
  default, 31, 51, empty and zero people, GST off, a changed pricing type and a negative price: no errors, results match
  the worked example and the QuickCheck; zero people now shows a hint. Default results are in the server HTML.
- lastmod 29 Dec 2026 (real content change). No IndexNow kick. Queue item ticked. Deploy: commit 6a0aa46, Vercel
  success. Live page not read: autointerviewai.com is blocked from this cloud session's network.
- Checks: prettier, eslint (touched code), contentlayer build (449 documents), tsc passed. The compiled post was
  server-rendered with the real KeyFacts, LessonCards, CompareTable, Flow, QuickCheck and the new tool: all sections and
  tool numbers present, no "Tough Tongue" text in the body (the template's one demo card stays).
- Not done: nothing created, deleted, redirected, noindexed or merged. data/noindex.ts unchanged (the post was indexed).

### Proposals for Rahul

- Queue #5 top-employee-training-companies-us (noindex, 3 clicks, 4,651 impressions) and best-employee-training-companies-
  us-2026 (#33, noindex) cover the same job for the US; once #5 is rewritten, consider merging #33 into it. Queue #6
  best-sales-training-companies-india (9 clicks) and #11 top-5-sales-training-companies-india-2026 (18 clicks) overlap;
  one page would be stronger. Both need your OK and a Google check. Nothing changed.
- Still open: take the interview/PM items in the queue (#8, #13, #18, #20) before the voice AI ones; merge /resources and
  /free-resources; fold /resume-keyword-checker into /ats-resume-checker; the note-taker cluster merge (28 Dec).

Summary for Rahul:

1. Rewrote the fourth post in the queue (top employee training companies in India, 5,046 impressions); we were not on Google page 1 for it.
2. Our product is no longer ranked #2 and the fake ratings and made-up prices are gone; it now lists 10 companies by need with one checked fact each, the questions to ask, GST and a worked ROI example.
3. It also has a new tool that compares training quotes (per person, per day or per batch) on cost per learning hour. Same address, nothing deleted.

## 2026-12-30 (scheduled run, 10:41): rewrite queue #5, top-employee-training-companies-us

- Which step: the daily rewrite (CLAUDE.md, Rahul 25 Dec). #1 to #4 ticked, so #5 (3 clicks, 4,651 impressions in 6
  months, Google-hidden). The PM-items-first suggestion is still waiting for Rahul, so the queue order held.
- Google check first (US results from the search tool): "top employee training companies in the us" and "best corporate
  training companies usa 2026". Page 1 is Clutch, Edstellar, DesignRush, SafetyCulture, Surfe, G2, Training magazine
  rankings, The Manifest. We are not on page 1, so rewriting was safe.
- Page: /blog/top-employee-training-companies-us (address and canonical kept; H2s "Quick Comparison Table", "Choosing the
  Right Training Partner" and "Frequently Asked Questions (FAQs)" kept; FAQ schema questions kept or reworded to match
  the page). Title "Top 10 Employee Training Companies in the US (2026)". About 9,400 words cut to about 2,600.
- Removed: Tough Tongue AI ranked #4 in the top-10 and named in two FAQ schema answers (with an unsupported "SOC2/HIPAA"
  claim); per-company price bands not on the companies' pages; five made-up "case studies"; unsourced figures (7x ROI,
  24% productivity, $60.4B growth, 46% engagement, 92% innovation); the invented "About the author: 15+ years, $50M ROI"
  block; dead related links.
- Added: direct answer; "shortlist by need" cards (leadership, sales, online libraries, outsourced L&D); a comparison
  table of 10 companies, alphabetical, one fact each from the company's own page (read 29 to 30 Dec, linked): Center for
  Creative Leadership, Coursera for Business, Dale Carnegie, FranklinCovey, GP Strategies, Korn Ferry, LinkedIn Learning
  (new), Sandler, Skillsoft, Udemy Business. Published prices only where the company shows them: Coursera Team $399 per
  licence a year (5 to 499), CCL Leadership Development Program $8,560. Udemy's Team price shows only by region (our
  view showed rupees), so no US number is given. What to ask each group; five-step Flow; 8 questions and 5 red flags; one
  chart from Training magazine's 2026 Training Industry Report (7 Nov 2026: $1,023 per learner, small $1,427, midsize $682,
  large $420; 39 hours; $108.5B); worked quote example and a worked ROI example (made-up numbers, labelled); QuickCheck on
  library seats that are not used; dated source list. Link to the India post.
- Tool: components/blog/TrainingQuoteCompare.tsx now takes market="us": dollars, no GST (the page says sales tax varies
  by state, type quotes with tax), and a fourth pricing type "Per seat a year" with "hours each person completes", so a
  library licence and a workshop compare per learner-hour. The India page is unchanged (default market). Tested in
  Chromium: defaults $125 / $81 / $67 as in the text; 2 hours on the seat gives $200 and Quote B becomes lowest (the
  QuickCheck answer); empty, 0 hours (hint shown), 0 people (hint), negative price, 41 people (3 groups), changing
  pricing type: no errors. India tool defaults still ₹590 / ₹918 / ₹328 with GST. Server-rendered the compiled post
  with the real components: all sections, the chart and the tool numbers are in the HTML, no "Tough Tongue" text in the
  body (the template's one demo card stays).
- data/noindex.ts: removed 'top-employee-training-companies-us' from NOINDEX_LISTS (the queue rule: a hidden post leaves
  the list after its rewrite). It is back in Google's index and the sitemap. No other slug changed.
- lastmod 30 Dec 2026 (real content change). No IndexNow kick. Queue item ticked. Deploy: commit 6973f91, Vercel
  success. Live page not read: autointerviewai.com is not reachable from this cloud session.
- Checks: prettier, eslint (touched code), contentlayer build (449 documents), tsc passed.
- Not done: nothing created, deleted, redirected or merged.

### Proposals for Rahul

- Merge best-employee-training-companies-us-2026 (queue #33, Google-hidden, 1 click, 755 impressions) into this post
  with a redirect: same job, now the weaker page. Needs your OK.
- The India post (rewritten 29 Dec) quotes Training magazine 2025 ($874 per learner, 40 hours). The 2026 report is out
  ($1,023, 39 hours); update that line when the India post's turn comes again, or say if you want it done next run.
- Still open: take the interview/PM items in the queue (#8, #13, #18, #20) before the voice AI ones; merge /resources and
  /free-resources; fold /resume-keyword-checker into /ats-resume-checker; the note-taker cluster merge; the two India
  sales training posts (#6, #11).

Summary for Rahul:

1. Rewrote the fifth post in the queue (top employee training companies in the US, 4,651 impressions); we were not on Google page 1 for it.
2. Our product is no longer ranked #4, and the made-up case studies, prices and ROI figures are gone; it now lists 10 companies by need with one checked fact each, the real published prices, and the latest US spend-per-employee numbers in a chart.
3. The quote comparer now works in dollars and compares a per-seat course library with a live workshop. Same address, nothing deleted; the post is back in Google's index.

## 2026-12-31 (scheduled run, 10:41): rewrite queue #6, best-sales-training-companies-india

- Which step: the daily rewrite (CLAUDE.md, Rahul 25 Dec). #1 to #5 ticked, so #6 (9 clicks, 4,358 impressions in 6
  months, indexed). The PM-items-first suggestion is still waiting for Rahul, so the queue order held.
- Google check first (US results from the search tool; India results can't be checked from the cloud): "best sales
  training companies in india" and "sales training companies india 2026 cost". Page 1 is Inventiva, Clutch, IIM Skills,
  Edoxi, IndiaMART, EDUCBA, Ripples Learning, Yatharth: lists and directories. We are not on page 1, so changing it was safe.
- This post was already rewritten on 12 Nov (sourced, 17 companies), so this was an update to the recovery standard, not
  a fresh rewrite. Address, canonical, H2s and FAQ questions kept. Title now "...: 16 Checked".
- Removed: Tough Tongue AI as one of the 17 companies (finder row, counts, "AI roleplay" column, price table, "which
  option fits" table, two FAQ answers); the whole "How Tough Tongue AI does this" section with three tracking links; the
  worked example that priced our own Growth plan against a workshop (and its component IndiaSalesTrainingTables.tsx,
  used only here); the dollar exchange-rate source, now unused; city and industry links to thin posts in "Related guides"
  (kept 3: the India employee-training post, the sales training platforms post, /cold-call-practice). Our product now
  appears once in the body: the labelled note at the top saying it runs the site and is not in the list. The template's
  one demo card after the article is unchanged.
- Rechecked on companies' own pages, 31 Dec: Centum (unchanged), Pinvista (₹1–5 lakh+, unchanged), Edstellar (Hindi,
  10+ languages, unchanged), Awarathon (22+ languages incl. Hindi, unchanged), Sharpsell.ai (Mumbai, Bengaluru,
  Hindi/Hinglish, unchanged), The Knowledge Academy (changed: ₹1,54,995 is now stated per person, plus 18% GST;
  classroom ₹2,91,095). Counts recomputed from the data file: 16 companies, 11 quote only, 2 full current prices, 6 name
  no city, 5 Hindi.
- Added: the quote comparer from 29 Dec with a new preset="sales" (20 reps, made-up quotes, labelled) so this page is not
  a copy of the India employee-training page's tool; a worked example (₹1,18,000 / ₹2,36,000 / ₹1,18,000; ₹492 / ₹983 /
  ₹328 per learning hour) showing how a 12-rep batch cap doubles a trainer's days; a QuickCheck (24 reps still fit 2
  batches; a 25th makes ₹3,54,000); a note that a per-person public course price is ₹30,99,900 for 20 seats; a 6-week
  practice plan to run after any workshop (no software needed), tied to the forgetting-curve section.
- Tested: tool numbers re-computed by script and in Chromium (defaults, 24 and 25 reps, empty, 0, negative, GST off: no
  errors, matches the text); the India employee-training page's tool defaults unchanged (₹590 / ₹918 / ₹328); finder
  filters (kind, city, two checkboxes) work, 16 rows, no Tough Tongue AI. Server-rendered the compiled post with the
  real components: all sections and numbers in the HTML. Live page read after deploy: title "16 Checked", new sections
  present, "Tough Tongue" once in the body.
- Checks: prettier, eslint (touched code), contentlayer build (449 documents), tsc passed. Commit 880a39c, Vercel
  success. lastmod 31 Dec 2026 (real content change). No IndexNow kick. data/noindex.ts unchanged (the post was indexed).
- Not done: nothing created, deleted, redirected, noindexed or merged.

### Proposals for Rahul

- Queue #11 top-5-sales-training-companies-india-2026 (18 clicks, 2,197 impressions) already says "this guide moved"
  and canonicals to this post, but still lives as its own page. Redirect it here (301) so the clicks and links land on
  one page. Needs your OK.
- Still open: merge best-employee-training-companies-us-2026 into the US post; take the interview/PM items in the queue
  (#8, #13, #18, #20) before the voice AI ones; merge /resources and /free-resources; fold /resume-keyword-checker into
  /ats-resume-checker; the note-taker cluster merge; update the India employee-training post to Training magazine 2026.

Summary for Rahul:

1. Updated the sixth post in the queue (sales training companies in India, 4,358 impressions); we were not on Google page 1 for it.
2. Our product is out of the company list and its sales section and tracking links are gone; it is now named once, in the note at the top that says we run the site.
3. In their place: a quote comparer for a 20-rep team, a worked example, a quiz question and a 6-week practice plan; six companies' facts rechecked. Same address, nothing deleted.

## 2027-01-01 (scheduled run, 10:41): rewrite queue #7, best-coding-interview-platforms

- Which step: the daily rewrite (CLAUDE.md, Rahul 25 Dec). #1 to #6 ticked, so #7 (1 click, 3,608 impressions in 6
  months, Google-hidden by data/noindex.ts). It is an interview page, so it also fits the plan's "useful to someone
  cracking the interview" test directly.
- Google check first (US results from the search tool): "best coding interview platforms". Page 1 is Scrimba,
  freeCodeCamp, igotanoffer, Design Gurus, Tech Interview Handbook, AlgoMonster, dev.to lists. We are not on page 1
  (and the post was hidden from Google), so a full rewrite was safe.
- Removed: Tough Tongue AI ranked as "Best AI Simulation" in the TL;DR, the table, a full review, both "combinations",
  the 90-day plan, a whole "Why AI-driven mock interviews change the game" section, three FAQ answers and the closing
  link (now once in the body: the labelled disclosure note); the hidden `<script data-ai-summary>` JSON block written
  for AI engines; "FAANG pass rates" in the summary (never shown); prices we could not find on the platforms' pages
  (CoderPad $840-$4,500, Codility ~$1,200, AlgoExpert $99, Educative $199-$299, our own $12-$20); "Continuous review"
  date line. Codility, HackerEarth and InterviewBit left the list (hiring tools for companies; InterviewBit's free track
  not confirmable). Kept: address, canonical, the seven FAQ questions, the H2s "How to Choose the Right Coding Interview
  Platform", "What Are the Best Platform Combinations?", "What Is the 21-Day Coding Interview Blueprint?", "How Do
  Pricing Tiers Compare?". "Platform Rankings Snapshot" renamed "Platform Snapshot: What Each One Does" (it is no longer
  a ranking). Title now "Best Coding Interview Platforms (2026): 10 Checked, by What You Need".
- Added: 10 platforms in 4 groups by job (patterns / say it to a person / courses / the company's test tool),
  alphabetical, each with one fact and the price from its own page, read 31 Dec and 1 Jan (LeetCode Premium list $39/mo
  or $299/yr shown struck through in a sale; NeetCode Pro $95.20/yr or $207.90 lifetime; Pramp now run by Aced,
  formerly Exponent, free monthly credits; interviewing.io free AI interviewer with 200+ problems; CoderPad public
  sandbox; CodeSignal practice area; HackerRank kit 14 topics; Grind 75). The four-area grading rubric from Tech
  Interview Handbook as a Flow. A new tool, components/blog/CodingRoundScorecard.tsx + data/codingRoundScore.ts: tick
  12 behaviours after a practice round, see the score per area, the weakest area, the drill for each miss and where to
  practise it (rules only, in the browser, fails safe on bad input). A worked Two Sum answer in four timed steps
  (clarify, brute force then hash map, code while talking, trace and edge cases) in <details>, plus a QuickCheck on
  why the lookup comes before the insert (traced by hand: [2,7,11,15]/9, [3,3]/6, [-1,4]/3, []). The 21-day plan
  rewritten as pattern weeks tied to the scorecard and mocks.
- Tested: scorer by script (empty, all 12, 10 ticked, unknown ids, duplicates, null input: no throw). In Chromium:
  start 0 of 12 with all 12 drills listed; 9 ticked gives "Weakest area: Testing", 3 drills; all 12 gives the
  "do it with a stranger" line and no drills; untick gives Communication; no console errors. Server-rendered the
  compiled post with the real components: every section, the table, the code and all 12 drills are in the HTML,
  "Tough Tongue" once. The local dev server would not start ("Catch-all must be the last part of the URL", not from
  this change), so the render was done by script. Live page read after deploy: new title, all 9 H2s, the 12-box tool.
- data/noindex.ts: removed 'best-coding-interview-platforms' (the queue rule: a hidden post leaves the list after its
  rewrite). It is back in Google's index and the sitemap. No other slug changed.
- Checks: prettier, eslint (touched code), contentlayer build (449 documents), tsc passed. Commit b30a077, Vercel
  success. lastmod 1 Jan 2027 (real content change). No IndexNow kick. Queue item ticked.
- Not done: nothing created (the new component is a tool inside the existing page), deleted, redirected or merged.

### Proposals for Rahul

- best-mock-interview-platforms (queue #23, Google-hidden, 1,151 impressions) overlaps this post and /free-mock-interview.
  Fold its useful parts into /free-mock-interview or this post and redirect it. Needs your OK.
- The dev server fails locally with "Catch-all must be the last part of the URL" (a route folder somewhere under app/).
  Vercel builds fine, but it blocks testing in the browser pane; worth a look in a day run.
- Still open from earlier runs: redirect top-5-sales-training-companies-india-2026 to the India post; merge
  best-employee-training-companies-us-2026 into the US post; take the interview/PM queue items (#8, #13, #18, #20)
  before voice AI ones; merge /resources and /free-resources; fold /resume-keyword-checker into /ats-resume-checker.

Summary for Rahul:

1. Rewrote the seventh post in the queue (best coding interview platforms, 3,608 impressions); we were not on Google page 1 and it was hidden from Google.
2. Our product is no longer ranked second, and the made-up prices, "pass rates" and hidden AI text are gone; 10 platforms are now grouped by what they help with, each with facts and prices from its own page.
3. New on the page: a scorecard to rate a practice coding round and get the drills to fix, a worked answer said out loud, and a 21-day plan. Same address, nothing deleted; the post is back in Google's index.

## 2027-01-01 (Rahul's request, in chat: "best on Brave and Bing... research, plan, execute, don't stop")

Research: docs/research/2027-01-01-bing-demand.md and docs/research/2027-01-01-plan-bing-brave.md. Many pages changed in one day on
Rahul's explicit request (other engines first); the one-page-a-run rule for the scheduled task is unchanged.

- **Speed:** the single vendors script file is gone (652 KB to 134 KB compressed per page, measured live); the 2.6 MB search index loads only on Ctrl+K.
- **Crawl fixes (848 addresses crawled, plus the Ahrefs audit):** 10 dead links, about 96 links through redirects, 29 pages without a
  share image, site-wide SoftwareApplication schema error, prep-plan ?role= duplicates.
- **Prices shown as broken formulas** fixed in 21+ posts. Run `node scripts/fix-price-math.mjs` after editing any post with dollar prices.
- **New page (Rahul OK, 1 Jan):** /resignation-letter, 7 letters and emails, last working day worked out, Word download.
- **Pages rewritten for proven Bing searches:** /gratuity-calculator (two inputs, one answer, table), /notice-period-calculator,
  /ats-resume-checker, /cv-templates (now "resume format in Word"; 2 new table-free ATS templates that score 99 and 100 in our
  checker), /cv-templates/fresher, /free-resume-builder, /star-method, /tell-me-about-yourself, /interview-questions,
  /free-mock-interview, /cover-letter, /fde, /why-should-we-hire-you, /salary-negotiation, /referral-message.
- **Bing exclusions:** Webmaster Tools, Site Explorer, filter "URLs with guidelines issues" listed 13 pages: /star-method,
  /why-should-we-hire-you, /salary-negotiation, /referral-message, /cv-templates/customer-success-manager,
  /learn-ai/how-llms-are-trained, /learn-ai/n8n-ai-automation, /founders-office/cover-letter, /management-consultant/resume,
  /product-manager/resume, /strategy-and-operations/resume, /data-analyst/cover-letter, /data-analyst/resume. The first 4 are
  rewritten. Recheck the list weekly; the role resume pages may be seen as copies of /cv-templates/<role>.
- **Statistics posts rebuilt:** ai-calling-statistics-benchmarks-data-2026 (our most linked page) had 47 numbers, nearly all unsourced. It now has
  40, each with source, sample, date and link. ai-cold-calling-success-rates-statistics-2026 the same way.
- **Titles and descriptions:** about 400 posts shortened to fit (52 of them open to Google). Article text and lastmod unchanged.
  FAQ schema rebuilt from the visible FAQ on 28 open posts, removed on 4.
- **Wrong claim fixed:** role Word templates were called "one column, ATS-readable"; they use tables. Pages now say so.
- Brave: #2 for "founders office interview questions", #7 for "founders office salary india"; not in the top 20 for 6 other role queries. Brave blocks after about 8 searches.

### For Rahul

- voice-ai-calling-comparison-blind-test-tough-tongue-vs-gnani-vs-bolna-2026 reports a blind test with 150 people that scores two named
  rivals low. No evidence in the repo. Did it happen? If not, the post should go.

### 2027-01-01, second wave (same request)

- **Posts that already get Bing clicks, rewritten with sources read today:** best-tts-stt-models-indian-languages-hinglish-trai-compliance-2026,
  best-stt-models-indian-accents-hinglish-2026 (now local models under 2 GB), sarvam-ai-bulbul-saaras, best-tts-text-to-speech-models,
  best-stt-speech-to-text-models, livekit-vs-pipecat, gemini-3-8-live-vs-openai-gpt-live, acoustic-echo-cancellation,
  voice-activity-detection-silero, prompt-engineering-voice-ai-interruptions, prompting-tts-models, sales-follow-up-strategy,
  trai-140-series, best-tts-models-indian-languages-hindi, gemini-3-8-live-review, gemini-3-8-live-pricing (still a draft),
  top-5-llm-models-real-time-voice-agents, what-deepgram-daily-acquisition-means, deepgram-acquires-daily, plivo-vs-vobiz.
- **Corrections shown to readers:** "13x cheaper than OpenAI" was wrong (it compared with GPT-4o audio prices); "38% cheaper" Vobiz claim could not be confirmed.
- **Unsafe advice removed:** three posts told readers to place sales calls from Vobiz 92-series and 7972 numbers. Vobiz's rules forbid that
  and promotional calls need a 140-series number. Advice on rotating numbers to avoid spam flags removed too.
- **9 pages Bing holds back, rewritten** (4 role resume pages, 2 cover letters, customer success CV, 2 Learn AI lessons). Text shared with sister
  pages fell (for example /product-manager/resume 33% to 14%). Overlap did not explain the hold: indexed pages had as much. All 11 role
  resume pages lost repeated blocks.
- **12 short /cv-templates/<role> pages:** each now has its own full sample; shared text 47 to 61% down to about 5%.
- Sitemap dates for resume, cover letter and CV pages now follow each page's own date.
- Blind test post (Tough Tongue AI, Gnani, Bolna): Rahul confirmed on 1 Jan that a student team at a large Indian institution (not to be named) ran it, so it stays. Needs the
  report: date, how calls were placed, questions asked, raw scores, and the team's permission to be named.

## 2027-01-01 (third wave): /letter-of-recommendation and the blind test post

- New page, approved by Rahul on 1 Jan: /letter-of-recommendation. Seven letters and notes (job, student, internship, character,
  LinkedIn, the email to ask, thank-you), copy or Word file, all samples in the page HTML. Runs in the browser; details stay on the
  device. Why: Bing shows about 60,000 searches in 90 days for this family and we only had role-specific letters. Those link to it now.
- Rewritten: the Tough Tongue AI / Gnani / Bolna blind test post. Rahul's facts: 4 to 6 students ran it on students, parents and
  professors; do not name the institution. Removed the millisecond claims, persona counts and comments on rivals we cannot prove.
  Added a visible correction note, the limits of the test, and how to run the same test.
- Tested at 390 and 1280 px: fill, copy, Word, edit and undo, links to one letter, reload keeps details, no overflow, no page errors.
- Listings on other sites (Rahul, 1 Jan: free ones only, submit them). Sent with rahul@kiterulab.com, each confirmed on screen:
  AISO Tools (live at once), aiforme.wiki, ai-tool.ai, FindToolz, AI Shortcut Lab, AINavDir, Unlimited AI Tools, AI Tools Directory
  (aitools-directory.com), AIToolsCapital, Delv (2,917 in its queue).
  Not sent. Payment: AITopTools $59, Guide of AI Tool $20, toolin.ai $6.90, Dynamite AI $5. Link on our home page needed: AI Findr.
  Bot check: FutureTools, Launching Next, AI Valley, AI Bookmarks. Account: Product Hunt, AlternativeTo, Next Week AI, MaxAEO, Listool.
  SaaSHub asks that a person, not an AI agent, submits. WhatsTheBigData promotes "AI girlfriend" apps, so we stay off it.
  Candidate list used: github.com/victor-studios/launch-directories (2,218 rows; 281 open forms, most off-topic for us).
- New page for badges, asked for by Rahul on 1 Jan: /listed-on (data/listings.ts). Sites that want a badge get it there and nowhere else.
  noindex, not in the sitemap or menus, links are nofollow. An entry goes in only after the listing is live.
- Listings, second round (Rahul, 1 Jan 16:02: go for more). Also sent and confirmed on screen: AI Tools Library (aitools.sh), AITools.ai,
  AI Drips, Insidr.ai, HyzenPro (needs a click in its confirmation email). Checked more than 60 sites in total. Most of the rest want a payment, a sign-in, a bot check or a followed link back.
  Product Hunt style sites (Uneed, PeerPush, Smol Launch, Tiny Startups, HUNT0, Peerlist, Microlaunch) all need an account or payment.
  We do not pass as a person on sites that ask for one.
- Home page description said 11 roles; the site has 19 guides. Corrected in app/page.tsx.
- Listings, third round (Rahul, 1 Jan 16:32: use rahul@kiterulab.com and its mailbox). HyzenPro email confirmed. Tiny Startups: account
  made and listing saved, but it asks £69 to go live, so it stays unpublished. Smol Launch, GreatestStartups and PeerPush are filled in
  and wait for Rahul (password or human check).

## 2027-01-01 (evening): the resume builder is now a game, speaking practice, four role guides

- Asked for by Rahul (18:36): a resume with little typing, questions asked in a fun way, an example for each, a good score at the end.
- /free-resume-builder (same address): the page now opens on the game. Drop an old CV (PDF, Word, LinkedIn PDF, or pasted text) and it
  fills the page, or start from zero. Seven short steps. Activities: pick a story, fill the gaps, swap the opener, number hunt, cut it
  down, tap your skills. About 100 fill-in sentences by role. Code: components/resumeGame, data/resumeGame, lib/resumeDoc.
  PDF and Word, six one-column designs, real text. The CV is read in the browser and saved only on the device (localStorage
  aia.resumeGame.v1). Only "Open it in the full form editor" leads to the old builder, which saves through /api/resume/save.
  The score is the checker's own, less 3 points for each line still to polish (at most 15).
- /build-resume/download: same new PDF and designs in place of the three old Word layouts.
- /free-mock-interview: "Say it out loud" warm-up, no sign-in, rules only. The browser turns speech into text (Chrome may use Google).
- Role guides: reported questions with links. Founder's office 32 (15 reported), GTM engineer 38 (13), AI engineer 40 (20), FDE 39 (19, and 1 told by a former hiring lead).
  Share pictures with old counts were swapped for the site picture.
- Old "Word file only" wording corrected on /free-resources, /resources, /cv-templates, llms.txt and the job-ready path.
- Tests: scripts/test-resume-game.ts, scripts/test-speak-warmup.ts, and a browser walk of both ways in at 390 and 1280 px.
- Posts for Rahul: docs/launch-kit-2027-01.md.
- To do: try the speaking warm-up on a real Android phone and an iPhone.
- Later the same evening (Rahul, 19:41: good animation, motion and sound): the resume game got movement and sound. Cards deal in, the
  weak word is struck out and the new one pops in, the finished line flies to the page and lights up, points float up, Mitra hops, paper
  bits at score marks and on download. Sounds are made in the browser, quiet, only after a tap, with a button to turn them off
  (localStorage aia.resumeGame.sound). "Hear how it sounds" reads a line with a voice on the device only; hidden if there is none.
  All movement is off for people who ask their device for less. Code: components/resumeGame/fx.ts, css/tailwind.css (rg-\*).
- Fixed: swapping "Responsible for" could lower the score because the shorter line was no longer counted. Test added.
- Home page: step 2 is now the resume game, and it is the first free tool. Menu: note "Play it like a game".

## 2027-01-02 (scheduled run, 10:41): rewrite queue #8, ai-product-management-complete-guide

- Which step: the daily rewrite (CLAUDE.md, Rahul 25 Dec). #1 to #7 ticked, so #8 (4 clicks, 3,260 impressions in 6 months,
  indexed). An interview/career page, so it also meets the "take the interview/PM items first" proposal.
- Google check first (US results from the search tool): "AI product management guide career salary". Page 1 is Atlassian,
  Product School, MentorCruise, Teal, CareerFoundry, Simplilearn, Toptal. We are not on page 1, so a full rewrite was safe.
- Removed (11,900 words down to about 4,500 with the FAQ schema): unsourced claims (an "87% success rate", "300%
  year-over-year demand", "82% success rate" per path, a share of people on each path, "73% of enterprises" credited to
  Forrester without a link), pay tables for 15 named companies and 7 cities, percentage premiums for degrees, domains and
  schools, a "Google L6" package, time-split percentages for the job, a "Microsoft AI Product Manager" certificate link we did
  not check, a 6-week bootcamp, tool price lists, "Based on 150+ expert sources", "TL;DR for AI Assistants", a link to
  auto-interview.ai (not this site's address), "Share This Guide", community member counts. No self-promotion left in the body (the
  template's one demo card after the article is unchanged).
- Kept: address, canonical, title, the H2s "What is an AI Product Manager?", "AI PM vs Traditional PM: 10 Key Differences",
  "AI Product Manager Salary & Compensation", "How to Become an AI Product Manager", "FAQs: AI Product Management", the
  H3 "Essential Skills Checklist", and all 10 FAQ questions (answers rewritten short and sourced; FAQ schema rebuilt from the
  visible answers). The Netflix example stays, now quoted from the 2015 ACM TMIS paper (80% of hours, "more than $1B per
  year").
- Added: a new tool, components/blog/AiThresholdTradeoff.tsx + data/aiThreshold.ts. The reader sets the confidence cutoff for
  a made-up support bot (1,000 tickets a week) and the cost of a wrong answer ($5 / $25 / $100) and sees tickets handled,
  precision, recall and net value a week; the best cutoff moves 0.4 / 0.7 / 0.9 as mistakes get dearer. Rules only, in the
  browser, fails safe (NaN, negative cost return nothing). A worked example at three cutoffs in <details>, a QuickCheck, the
  answer to "explain precision vs recall to a non-technical stakeholder", a 10-row differences table, pay from Levels.fyi
  (PM title, 4 countries, 2 Nov 2026, same figures as /aipm) with one chart, Glassdoor's AI PM title check (35 salaries),
  Aakash Gupta's October 2026 read of lab vs Big Tech medians, four ways in with the proof to show for each, a weekend project,
  free courses and the IBM certificate (10 courses, about 3 months at 10 h/week, Coursera page), NIST AI RMF, People + AI
  Guidebook, four interview questions with what a strong answer includes, links to /aipm, /aipm/case-studies,
  /free-mock-interview and /salary-negotiation. A Sources list at the end.
- Tested: tool numbers by script (all 27 cutoff and cost pairs; NaN, negative cost, out-of-range cutoff). In Chromium at 390 px:
  default 670 answered / 87.9% / 80.2% / $331; 0.7 gives $999 and "this is the best"; $100 at 0.7 gives −$1,176; 0.9 gives $304;
  $5 at 0.4 gives $1,987 (best); the table marks the best row; no page errors, no overflow. Server-rendered the compiled post with
  the real components: all 7 H2s, the tool's default numbers and its full table are in the HTML. Prices read as maths: the fix
  script caught 13, and three worked-example lines with "=" were escaped by hand; 0 left.
- Checks: prettier, eslint (touched code), contentlayer build (449 documents), tsc passed. lastmod 2 Jan 2027 (real content
  change). No IndexNow kick. data/noindex.ts unchanged (the post was indexed). Queue item ticked.
  Commit 25def71, Vercel success. Live page read after deploy (web fetch; the shell cannot reach the site): 7 H2s in order,
  the tool and $331 / 87.9% defaults present, no broken price formulas.
- Not done: nothing created (the new component is a tool inside the existing page), deleted, redirected, noindexed or merged.

### Proposals for Rahul

- The post and /aipm now share the same pay figures. That is deliberate (one source), but if Google treats them as overlapping,
  the post's salary section could shrink to two lines and a link to /aipm. No action in this run.
- Still open from earlier runs: redirect top-5-sales-training-companies-india-2026 to the India post; fold
  best-mock-interview-platforms into /free-mock-interview; merge best-employee-training-companies-us-2026 into the US post;
  merge /resources and /free-resources; fold /resume-keyword-checker into /ats-resume-checker; the local dev server error.

Summary for Rahul:

1. Rewrote the eighth post in the queue (the AI product management guide, 3,260 impressions); we were not on Google page 1.
2. The made-up numbers are gone ("87% success rate", "300% growth", company and city pay tables); it went from 11,900 words to about 4,500, and every number left has a source and a date.
3. New on the page: a tool where you set an AI bot's confidence cutoff and see how the best choice changes with the cost of a mistake, plus a worked example, a quiz and four ways into the job. Same address, nothing deleted.
