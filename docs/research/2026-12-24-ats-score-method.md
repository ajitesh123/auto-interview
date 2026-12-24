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
  readable text x0.4) and, by a power of 0.6, the total. One cause counts once: contact details in the Word
  header fail two checks but scale the score one time and show one fix.
- Impact (changed 25 Dec, see "QA on 38 files" below): three checks EARN the 100 points and six only take
  points away.
  - Earn: lines with a number 55 (full credit at 60% of lines), lines that open with an action word 30 (full
    credit at 75%; any verb, past or present tense, not a whitelist of "power verbs"), length 15.
  - Lose: spelling up to 12 (one typo is a warning, two a fail), filler and "I/my" up to 10, dates up to 8,
    long lines up to 6, repeated openers up to 4, no link 1.5. Impact never goes below 0.
  - Why: before this, dates + no typos + no long lines gave 38 of 101 points to a resume of pure duties, and
    no readable resume could score under 55.
- What counts as a line: a bullet, with the rows it wraps onto in a PDF joined back into one line. Not judged:
  contact lines, headings, job-title, degree and table rows (a date range or cells set apart), skill lists,
  personal details ("Father's Name : …"), names of institutes and certificates. A summary paragraph is judged
  for filler and "I" only.
- What counts as a number: a quantity. Not years, phone numbers, PIN codes, or labels such as ISO 9001,
  Class 12, Windows 10, B2B, 5S, H1. "2000 records" counts; "in 2021" does not.
- Job match: only when a job post is pasted or a target role is picked. A post reuses data/keywordChecker
  (skills dictionary): coverage weighted must 3 / mentioned 2 / nice 1, plus 10 if the job title appears.
  A role uses our own list (data/atsFileCheck/roles.ts, 34 roles, 12 to 14 terms each; 70% of the list is
  full coverage). Under a quarter of a role's terms and no title: the report says the role looks wrong.
- Total: nothing picked = Parsing 40 + Impact 60. Target role = Parsing 35 + Job match 20 + Impact 45.
  Job post = Parsing 35 + Job match 35 + Impact 30.
- "Fix these first" = the checks that would add the most points, largest first. A deduction's fix shows the
  points it gives back. A resume too thin to judge (under 5 lines) is told to add content first.
- The reader's own lines are shown: strongest (action first + number, no typo) and lines to rewrite, with
  reasons.

## Safety net

scripts/test-ats-score.ts (run: npx tsx scripts/test-ats-score.ts). 135 checks; the properties that must always hold:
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

## QA on 38 files, 25 Dec 2026

38 fictional resumes (27 PDF, 11 DOCX; reportlab, python-docx, LibreOffice export) across 12 roles, three
quality levels and the layouts people really send: one column, two columns, left-label table, CGPA table,
contact in the Word header, text box, layout table, icons and photo, raw ligatures, 3 pages, half a page, a
scan and a brochure. Expected band = a strict recruiter's view. Not tested: files exported by Microsoft Word
itself, and real hiring systems.

What was wrong before (each has a test now): Word's bullet glyph read as the first word (every line "no
action word"); present-tense verbs not known (Close, Head, Teach, Coach); "Marketing Manager … 2021 - Present"
judged as a bullet; PDF rows judged instead of bullets (number on the second row lost, long lines never
found); skill lists, personal details and table rows counted as lines; "Jun'22" not a date; "2000 records"
read as a year; "5S", "ISO 9001", a PIN code read as numbers; "Teaching Experience", "Career History",
"Areas of Expertise" not headings; names ("Daniel Teh") read as typos; ligatures never detected in a PDF;
field-sales resumes matching 1 of 12 Sales terms; the Fresher list matching senior resumes.

| File                                  | Expected          | Before | After |
| ------------------------------------- | ----------------- | ------ | ----- |
| Software engineer, strong (PDF)       | strong            | 99     | 100   |
| Software engineer, strong (DOCX)      | strong            | 99     | 100   |
| Product manager, strong, label table  | strong            | 100    | 100   |
| Sales, strong, present tense          | strong            | 97     | 100   |
| Marketing, strong (DOCX)              | strong            | 100    | 100   |
| Marketing, strong (PDF of that DOCX)  | strong            | 91     | 100   |
| Accountant, strong, raw ligatures     | strong            | 100    | 99    |
| HR, strong (DOCX)                     | strong            | 100    | 100   |
| Mechanical, strong                    | strong            | 100    | 100   |
| Teacher, strong                       | strong            | 97     | 100   |
| Fresher, strong, Jun'22 dates         | strong            | 94     | 99    |
| Senior ops, strong, 3 pages (PDF)     | strong            | 100    | 100   |
| Senior ops, strong (DOCX)             | strong            | 99     | 100   |
| Data analyst, strong, one column      | strong            | 100    | 100   |
| Data analyst, strong, two columns     | strong, bad file  | 80     | 80    |
| Software engineer, DOCX layout table  | strong, bad file  | 88     | 89    |
| Software engineer, table PDF          | strong, bad file  | 74     | 85    |
| Career changer, well-written          | average fit       | 100    | 100   |
| Marketing, average, icons and photo   | average           | 91     | 91    |
| Fresher, average, 2 real typos        | average           | 90     | 85    |
| Data analyst, average                 | average           | 81     | 74    |
| Product manager, average (PDF)        | average           | 80     | 77    |
| Product manager, average (DOCX)       | average           | 80     | 77    |
| Software engineer, average            | average           | 79     | 74    |
| HR, average (PDF)                     | average           | 77     | 80    |
| Teacher, average (PDF)                | average           | 78     | 74    |
| Senior ops, long bullets (PDF)        | average           | 68     | 74    |
| Senior ops, long bullets (DOCX)       | average           | 73     | 74    |
| HR, average, contact in Word header   | average, bad file | 65     | 64    |
| Teacher, average, contact in text box | average, bad file | 55     | 49    |
| Accountant, weak, personal details    | weak              | 67     | 47    |
| Fresher, weak                         | weak              | 65     | 53    |
| Software engineer, weak (PDF)         | weak              | 62     | 47    |
| Software engineer, weak (DOCX)        | weak              | 62     | 47    |
| Sales, weak                           | weak              | 59     | 45    |
| Mechanical, weak, half a page         | weak              | 57     | 48    |
| Scanned image PDF                     | unreadable        | 3      | 3     |
| Brochure (shown as "not a resume")    | not a resume      | 57     | 45    |

Read the table this way: the same text now scores the same as PDF and as DOCX (74 and 74, 77 and 77);
weak resumes in a clean file fall from 57–67 to 45–53; no strong resume lost points except the one with
real ligatures, which the check now sees (100 to 99).

Known limits after this round

- Strong resumes still bunch at 99–100. Nothing separates a good resume from a great one when no role or
  job post is given. Recommended, for the owner to decide: cap the no-role total (about 90) and say the last
  points need a target role. Not done.
- The weak fresher resume scores 53, not under 50: it has six real past-tense lines and no numbers.
- The row-joining rule is careful on purpose: a wrapped row is joined only under a bullet, or when it starts
  in lower case. A summary whose second row starts with a capital is still two lines. Two-column pages are
  not joined at all.
- Verb/noun words ("Lead", "Head", "Model", "Program") are a title only before a job word or a comma.
  "Model for churn" is still read as an action.
- A typo inside a Title Case phrase ("Finance Managment Team") is skipped by the name rule.
- Role lists are ours. Selecting a role with no matching terms still leaves about 80 for a strong resume;
  the report now warns in words.
