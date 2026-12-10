# Growth plan: from ~2,300 impressions a day to 50,000+ (written 9 Dec 2026)

Status: ACTIVE. Read every run. This sets what the day and night runs build first.
Rahul, 9 Dec: "First priority is growth. Second is user experience... We don't want to get stuck at
3,000 impressions per day. We want 1,000 clicks per day... we need around 50,000 to a lakh
impressions per day. We have to think broader. We have to help a lot of people."

## What Search Console shows (last 28 days, read in the browser pane on 9 Dec 2026)

Totals: 243 clicks, 64.9K impressions (about 2,300 a day), CTR 0.4%, average position 14.1.

1. About 30% of impressions are empty. Two queries bring 17,754 impressions and 0 clicks:
   "what is openai api" (10,480, position 5.9) and "which outbound sales agent apps are effective
   for objection handling and closing?" (7,274, position 3.8). Another 184 question-style queries of
   8+ words bring 9,741 impressions and 0 clicks in total. These read like automated or AI-written
   queries, not people. Do not write pages for them and do not count them as growth.
2. Clicks per impression by section (from the 515 pages in the report):
   - /cv-templates: 19 pages, 7,678 impressions, 57 clicks (0.74%)
   - /founders-office (hub, salary, resume): about 2,600 impressions, 25 clicks (about 1%)
   - /paul-graham: 22 pages, 1,687 impressions, 15 clicks (0.9%)
   - /blog: 308 pages, 28,120 impressions, 53 clicks (0.19%)
   - /learn-ai: 32 pages, 16,239 impressions, 14 clicks (0.09%; 10,682 of these are the one API query)
     Career pages (CV, salary, role) turn impressions into clicks 4 to 10 times better than blog posts.
3. The biggest pool we can win: resume queries. 204 queries, 5,983 impressions, 7 clicks, because we
   rank at positions 13 to 33 (page 2 and 3). Examples: "account executive resume" (506, position
   16.1), "customer success manager resume" (397, 20.9), "internship resume template" (319, 19),
   "financial analyst resume sample" and its variants (about 1,100 together, position 13 to 16),
   "front end developer resume" (147, 33.1). We have only 20 CV template pages.
4. Salary pages work when the data is real: /founders-office/salary has 1,845 impressions at
   position 6.4 and 10 clicks. We have 8 salary pages.
5. Interview-question pages are weak: 34 pages, 946 impressions, 6 clicks, positions 40 to 56.
6. "X alternatives" and "A vs B" queries: 108 queries, 2,618 impressions, 27 clicks, positions 4 to 10.
   Commercial intent for Tough Tongue AI; keep, but they are small.

## The maths

1,000 clicks a day at a 2% click rate needs 50,000 impressions a day; at 1% it needs 100,000.
Page-1 positions are what make 2% possible: page 2 gets almost no clicks. So the plan is two things
at once: many more pages for searches real people make, and getting those pages onto page 1.

## What to build, in this order

A. CV / resume pages (largest search demand, already our best click rate).

1.  Lift the 20 existing pages to page 1 before adding more. Each needs: three sample one-page
    resumes (fresher, 3 to 5 years, senior), a bullet bank with numbers, keywords taken from real
    job posts (count and date shown), the Word template, common mistakes, an FAQ from People Also
    Ask, and links to the role's salary, questions and mock interview. Start with the pages that
    already have impressions: financial-analyst, account-executive, customer-success-manager,
    internship-resume, business-analyst, frontend-developer, cybersecurity-analyst.
2.  Then add roles, two a run, same depth, never a noun-swap clone. Order by search demand:
    project manager, HR / recruiter, sales executive, digital marketing, accountant, operations
    manager, mechanical / civil / electrical engineer, teacher, nurse, graphic designer, content
    writer, customer support, data engineer, QA tester, Java / Python developer, MBA fresher,
    B.Tech fresher, BCom fresher, bank PO, CA, product analyst, program manager, supply chain.
    B. Salary pages in India for every role we cover (employee-reported pay with report counts and
    dates only). Next: aipm, growth, strategy-and-operations, management-consultant, chief-of-staff,
    then the CV roles above.
    C. Role kits to "everything in one place": the path strip is live on every hub (9 Dec). Fill what
    the path shows missing, role by role: case studies (pattern: data/roleCases, live for aipm),
    concepts + quiz, tips per round, cover letter, salary, one video. Next cases: product-manager,
    founders-office, management-consultant, data-analyst, fde.
    D. Interview-question pages: rebuild the 34 around reported questions with sources and dates, model
    answers and "what they listen for"; they should feed the hubs, not compete with them.
    E. Free tools people share and link to (resume keyword checker has 708 impressions at position
    13.7: improve it first), then new ones tied to CV pages.
    F. Blog: keep the news radar and launch posts (they are fast wins), but stop adding look-alike AI
    calling posts; finish the merge list in 2026-12-05-crawled-not-indexed.md.

## The nightly post and the day run (Rahul, Dec 10)

One new blog post every night stays as it is. Career pages (A to D) are the day run's main work,
on top of the nightly post.

## Roles with no hub yet (Rahul, Dec 10: common roles we missed)

Build one at a time, full depth (questions with sources, pay data, process, plan, resources, video),
then its kit: software-engineer, data-scientist, business-analyst, product-analyst, sales (SDR /
account executive), marketing-manager, financial-analyst, customer-success, ui-ux-designer,
project-manager, hr-recruiter, devops-engineer. Most already have a CV page and a question page to
link from. Case studies exist only for aipm: add them to the other 10 hubs, starting with
product-manager, management-consultant, data-analyst and founders-office.

## Authority (why we sit on page 2)

New pages rank at 13 to 20 because few sites link to us. Each week: one tool or data page built to
be cited (pay data, question counts), the dev.to and Substack posts, and creator outreach mentions.
Ask Rahul monthly for the Ahrefs domain rating and referring domains.

## Measure (first run each Monday, from the browser pane)

Clicks and impressions a day excluding the two empty queries; number of queries in positions 1 to
10; clicks from /cv-templates, salary pages and role hubs; pages indexed. Log in the SCORECARD.
Checkpoints: 5,000 real impressions a day by 31 Dec; 15,000 by 31 Jan; 50,000 by 31 Mar.

## Added 10 Dec 2026: country pages

Rahul asked for markets beyond the US, India and Australia. Research in docs/research/markets/
(World Bank numbers for 37 markets, Google first pages for 29 countries, rules notes, sales
training notes). Finding: almost every first page for "best ai calling platform in <country>" is
the same few vendor pages with the country swapped in; we were on none. Shipped: /ai-calling hub
and 17 country pages, 6 sales training country pages. Check in Search Console from 17 Dec:
impressions by country for /ai-calling/_ and /ai-sales-training/_; expand the countries that get
impressions first (add sector sub-sections, local vendors' verified prices), then work the queue
in CLAUDE.md.
