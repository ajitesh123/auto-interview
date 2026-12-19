# Brief: /sales/interview-tips (19 Dec 2026, day run)

## Why this page

The Sales hub (/sales) shipped on 18 Dec with questions, pay and loops, but its "Know every round" step
pointed at a short section on the hub. CLAUDE.md: "One new hub at a time, full depth, then its kit."
This is the first kit page for sales. The growth plan (9 Dec) says career pages turn impressions into
clicks 4 to 10 times better than blog posts.

## What the reader can do after the page

- Name the rounds they will face for an SDR, BDR, business development or account executive job, and
  ask the recruiter the right question ("is there a role play, a task or a presentation?").
- Open each round well: a weak and a strong opening for all nine round types.
- Score a practice answer with a 3 to 4 item checklist per round, then take a mock interview.

## Target queries

sales interview tips, sales interview rounds, sdr interview tips, bdr interview process, account
executive interview process, sales role play interview, mock cold call interview, salesforce sales
interview process, byju's bda interview rounds, how many rounds in a sales interview.

## The gap

The pages that rank (Salesforce's own blog, HubSpot's question lists, Indeed, Weekday) list questions
or generic advice. None maps real loops company by company with dates, or separates what Salesforce
itself publishes from what candidates report. None covers Indian loops (email and video tasks at
LeadSquared, group discussion at BYJU'S) beside US SaaS loops.

## Original asset

19 interview loops at 8 companies, each linked to its source, opened 19 Dec 2026:

- Official: Salesforce Trailhead "Ace Your Sales Interview" (four milestones; durations; panel of 2 to 4;
  BDR loops "often streamlined to a single interview").
- Reported (Glassdoor role pages, newest 3 reviews each, and two single reviews): Salesforce SDR (2 pages),
  Salesforce Account Executive, Salesforce Enterprise Account Executive, HubSpot BDR (2 pages) and SDR
  Toronto, Gong Account Executive and SDR Singapore, Oracle Account Executive, Gartner Account Executive,
  Freshworks SDR, LeadSquared SDR, BYJU'S Business Development Associate.
- 12 complete loops (2 to 5 rounds, median 3.5), 7 partial (shown in the table, left out of the chart).
- 29 verbatim quotes under 25 words, each with who, when and a link.

Limits, said on the page: several reports are from 2017 to 2021; two Glassdoor pages were served as copies
stored in October 2026; the fetch tool returns short exact quotes and a paraphrase of the rest, so round
names are ours and only text inside quotation marks is quoted.

## Visuals (all from the loops data, computed, never typed)

1. StatRow: loops mapped, rounds (min to max, median), companies, newest report.
2. Flow: the usual order of a sales loop (source: Salesforce Trailhead + loops table).
3. BarList: share of complete loops with each round type.
4. CompareTable: six weak vs strong moves.
5. Insight: rehearse the selling exercise first (counts filled from the data).
6. Loops table by company; round cards with do, avoid, weak and strong, quotes and a self-score checklist.
7. Practice deck (hub questions) in the hero; week checklist saved on the device.

## Template changes (shared by all interview-tips pages)

- Closing links to /<role>/resume and /<role>/salary are shown only when those pages exist; a role can
  give `copy.altLinks` instead (sales: Account Executive CV page, cold call practice). Without this the
  sales page would have linked to two pages that do not exist.
- llms.txt role lines now list the interview-tips page when a role has one.

## CTA

Free mock interview (role page, not a blog post).

## Measure

GSC impressions and clicks for sales / SDR / BDR / account executive interview tips, rounds and process
queries on /sales/interview-tips. Check back 2 Jan 2027.

## Critic verdict

SHIP WITH FIXES (fresh subagent, read the data file, template and the evidence record; hand counts
confirmed: 19 loops, 12 complete, 2 to 5 rounds, median 3.5, role play 4, presentation 3, 8 companies,
29 quotes, every quote word for word and under 25 words).

Must-fix, all 9 applied: duplicate React key for the two Freshworks San Francisco loops; "three newest
reviews" was false for two pages; "Most sales loops" reworded to "A common order"; Salesforce BDR line
now says only the third step is streamlined (three places); a New York level label not in the source;
two generalisations from one report; the insight named a partial HubSpot loop that is not in the table;
tag-data.json and tsbuildinfo kept out of the commit.

Should-fix applied: chart title no longer says "prepare it first" against the insight (new optional
copy.chartTail); cards say "complete loops"; durations no longer printed twice; chart note says which
round types are our reading of the name; five unsourced statements reworded as advice or tied to a report;
the "sell something to the panel" quote moved to the role play card; three-month wait added to the timing
FAQ; BYJU'S dropped from the description and its card says the reports are from 2017 and 2022; "The
opening · our example" label.

Not done (queued): India reports from 2024 onwards, field / BFSI / insurance sales loops, a sourced fixed
vs variable pay split, one verified video. These need AmbitionBox interview pages read in the browser pane.
