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
