# How the ATS resume score works, and why (24 Dec 2026)

Rahul's brief: one job today, get the ATS score right. Thousands of aspirants will trust the number, so a
wrong score does real harm. No LLM, nothing uploaded.

## What research says happens after "Apply"

- No major ATS (Workday, Greenhouse, Lever, Ashby, Taleo) gives candidates a 0–100 score or auto-rejects
  below a threshold. Sources read 24 Dec 2026: hirecarta.com "The truth about ATS scores", huntr.co "How ATS
  actually work" (1.7M applications), atsverification.com, rezoom.io, apply-mate.com, blakecrosley.com.
- What they do: (1) PARSE the file into fields (name, contact, jobs, dates, skills); multi-column layouts,
  text boxes, headers and odd headings break this. (2) Recruiters SEARCH and filter by the job's own terms
  (keyword, not meaning: "Kubernetes" does not match "container orchestration") and use knockout questions.
  (3) A PERSON skims the resume.
- Checkers that score 0–100 measure proxies for those three. Resume Worded (public pages): 20–30+ checks in
  Impact, Brevity, Style; 85+ is good; checks are weighted, not averaged. Open-source ats-checker (TypeScript):
  skills 25, experience 20, keywords 25, parseability 20, education 10, needs a job description.

## Our model (data/atsFileCheck/score.ts)

Three parts, each 0–100, named for the three steps:

- Parsing: the 13 file checks (extract.ts + checks.ts), weighted (readable text 12, columns 9, contact 7,
  headings 7, type 6, tables 5, text boxes 5 …). A failed check also scales Parsing (two columns x0.86, no
  readable text x0.4) and, by its square root, the total.
- Impact: 8 content rules with partial credit from the real share or count: lines with a number (40 points,
  full credit at 60% of lines), action-word openers (20; any verb, not a whitelist), filler (9), length (8),
  dates (6), long lines (5), repeated openers (4), a link (3).
- Job match: only when a job post is pasted. Reuses data/keywordChecker (627-line skills dictionary):
  coverage weighted must 3 / mentioned 2 / nice 1, plus 10 if the job title appears.
- Total: no job post = Parsing 50 + Impact 50. With a job post = Parsing 35 + Job match 35 + Impact 30.
- "Fix these first" = the checks that would add the most points, largest first.
- The reader's own lines are shown: strongest (action first + number) and lines to rewrite, with reasons.

## Safety net

scripts/test-ats-score.ts (run: npx tsx scripts/test-ats-score.ts). 13 properties that must always hold:
stronger lines never score lower; replacing weak lines one at a time never lowers the score; a file
problem never raises it; scores do not cluster; a resume matches its own job post better than another
role's. Run it before changing any weight.

## Known limits (say so on the page, fix over time)

- Calibrated on made-up resumes and our 3 sample files, not on real outcomes. Tune with real resumes.
- English only. Verb detection is a heuristic. The skills dictionary misses niche tools.
- Cannot judge truth, relevance of experience, or seniority fit. It is not what an employer's system shows.

## Hands-on comparison with five other checkers (24 Dec 2026, built-in browser)

Method: two full-length fictional resumes, same person and jobs (scripts/ats/make-test-resumes.py):
test-strong.pdf (every line a result with a number) and test-weak.pdf ("Responsible for…", no numbers,
filler summary). Uploaded to each site without signing in. Rahul's own three CVs were scored only with
our code (scripts/ats/score-file.mts), never uploaded anywhere.

| Checker                    | Strong                           | Weak                            | How it scores (their own page or report)                                                                                                                              |
| -------------------------- | -------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ours (after today's fixes) | 100                              | 58                              | Parsing 40 + Impact 60; with a job post 35/35/30. Rules in the browser                                                                                                |
| scale.jobs                 | 82                               | report showed 0 (looked broken) | Says keywords 40%, sections 35%, parse/format 25%. Written summary reads like an AI model. Rejects a file that is "too short for a resume"                            |
| MyPerfectResume            | 74                               | 79                              | Issue count per section (Contact, Summary, Skills, Work History, Education); shows the parsed resume. Scored the weak one HIGHER                                      |
| Enhancv                    | 80                               | (one free report only)          | 27 checks in 7 groups: Content 96%, Sections 100%, ATS essentials 63%, red flags 58%, discrimination 54%, seniority 60%, tailoring locked. "ATS parse rate: 90% read" |
| Toptal Resume              | 87                               | (paywall on 2nd)                | Asks for a target job title. 7 parts: keywords 44%, job fit 100%, achievements 96%, formatting 98%, language 96%, personal data 100%, background 95%                  |
| SmashingDocs               | 88                               | 87                              | In the browser like ours. Contact 10, Work history 30, Education 20, Skills 20, Structure 20. Cannot tell strong from weak                                            |
| Novoresume                 | not run (needs a terms tick-box) |                                 | 4 areas: job match, format, content quality, sections; asks for the job post first                                                                                    |

What this taught us

1. Two of five cannot tell a strong resume from a weak one (74 vs 79, 88 vs 87). Separating them is where
   we can honestly be better: ours gives 100 vs 58.
2. Our weak resume scored 65 before today: a clean file alone earned half the marks. Now Parsing 40, Impact 60.
3. Our strong resume scores 100; the market says 74–88. We have no check yet for role keywords without a
   job post, section completeness, or spelling, so nothing holds a strong resume below 100. Next build.
4. Everyone serious asks for a target role or job post (Toptal: title; Novoresume, scale.jobs: post).
   Next: a "target role" picker that checks the role's common terms with no job post (rules, from our
   role data), feeding the Job match part.
5. Showing the parsed resume back ("this is what the system read") is common (MyPerfectResume, Enhancv). We
   have it, folded away. Enhancv's "90% read by the ATS" is a clear single number worth copying.
6. A gate for non-resumes (scale.jobs). Added: no contact + no core headings = "This does not look like a resume".

Bugs found with Rahul's real CV (fixed the same day)

- Left-hand label column ("GenAI Adoption - Secured…") was read as the start of the line, so good lines
  counted as "no action word". stripLabel() now removes it. Action-word credit 0.57 -> 1.00.
- Headline ("A | B | C"), job-title and degree lines, and wrapped half-lines were listed under "Lines to
  rewrite". They are no longer judged.
- Result: his CV 89 -> 92 (Parsing 89: small icons and no Skills heading; Impact 94). The Tough Tongue AI
  brochure: was 31 "Weak", now "This does not look like a resume".

## Is it the best in the market? (24 Dec, 11:00) No. What was added next

- Target role (data/atsFileCheck/roles.ts): 13 roles, 12–14 common terms each with accepted spellings; our own
  list from the role guides, labelled as such on the page. 70% of the list = full coverage. With a role the
  weights are Parsing 35, Job match 20, Impact 45 (a real job post: 35/35/30). A job post always wins.
- Effect: Rahul's CV scores 93 for Strategy & Ops, 89 for Financial Analyst, 73 for AI Engineer. The fictional PM
  resume: 100 for Product Manager, 80 for AI Engineer. The score now depends on the job, as real screening does.
- Still missing versus the best: spelling check, section-order check, a single "X% read" number, calibration
  against real hiring outcomes, more roles, non-English resumes.
