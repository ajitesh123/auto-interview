# Bing, Brave and DuckDuckGo baseline (28 Dec 2026)

Why: Google demoted the site on 21 Dec 2026. Rahul (Dec 28): aim for 500 clicks a day from the other engines
together (Bing/Edge, Brave and the assistants that read Brave or Bing). This is the starting point to measure from.

How: built-in browser pane, one tab, same-origin fetch of the engine's own result pages, 2 to 4 s between
requests, India settings (Bing `setlang=en-IN&cc=IN`, DuckDuckGo `kl=in-en`). Organic results only (no ads,
no answer boxes, no video or "People also ask" blocks). Position = place among organic results across pages.
Query list: `scripts/rankcheck/queries-2026-12-28.txt` (62 queries). How to rerun: `scripts/rankcheck/README.md`.

## What we could measure

| Engine            | Queries checked | Result                                                                                                                                                                                                                               |
| ----------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Bing (en-IN)      | 62 of 62        | Full run. Bing shows 7 to 10 organic results a page, so "top 50" = the first 5 pages, about 40 to 48 results.                                                                                                                        |
| Brave Search      | 3 of 62         | **Rate-limited** (HTTP 429) on the 7th request, at "free resume builder with word download", even with 3 to 4.5 s gaps. Stopped. A slower retry was not run (the session's permission check refused re-opening Brave after the 429). |
| DuckDuckGo (html) | 1 of 62         | First page load worked ("autointerviewai"); the next fetch got a **"select all squares containing a duck" bot challenge** (HTTP 202). Stopped, not solved.                                                                           |

So this baseline is a Bing baseline. DuckDuckGo's web results come mostly from Bing, so Bing is also the best
proxy for DDG (and for ChatGPT search, which leans on Bing). Brave needs a separate, much slower run (see the end).

## Summary counts

| Engine     | Top 10                              | 11 to 30 | 31 to 50 | Not in top 50 | Not checked |
| ---------- | ----------------------------------- | -------- | -------- | ------------- | ----------- |
| Bing       | 13 (11 without the 2 brand queries) | 1        | 0        | 48            | 0           |
| Brave      | 2 (both brand)                      | 0        | 0        | 1             | 59          |
| DuckDuckGo | 1 (brand)                           | 0        | 0        | 0             | 61          |

Brand: "autointerviewai" is #1 on Bing, Brave and DDG. "auto interview ai" is #1 on Bing and Brave (DDG blocked).

## The table

Pos = our organic position, "-" = not in the top ~50, "n/c" = not checked (blocked). URLs are paths on
autointerviewai.com. Type of winner read from title and snippet.

| Query                                         | Intent     | Bing pos + URL                                                       | Brave pos + URL    | DDG pos + URL | Top 3 on Bing (type)                                                                                                            |
| --------------------------------------------- | ---------- | -------------------------------------------------------------------- | ------------------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| autointerviewai                               | brand      | 1 /                                                                  | 1 /                | 1 /           | autointerviewai.com (home), autointerviewer.com (tool), crackinterviewai.in (tool)                                              |
| auto interview ai                             | brand      | 1 /                                                                  | 1 /                | n/c           | autointerviewai.com (home), interviewassist.ai (tool), parakeet-ai.com (tool)                                                   |
| free resume builder                           | resume     | -                                                                    | - (top 50 checked) | n/c           | canva.com (tool), adobe.com/express (tool), flowcv.com (tool)                                                                   |
| free resume builder with word download        | resume     | -                                                                    | n/c (429 here)     | n/c           | word.cloud.microsoft (template download), word.cloud.microsoft (tool), resumegenius.com (Word template download)                |
| ats resume checker                            | resume     | -                                                                    | n/c                | n/c           | enhancv.com (tool), myperfectresume.com (tool), naukri.com (tool)                                                               |
| free ats resume checker                       | resume     | -                                                                    | n/c                | n/c           | myperfectresume.com (tool), naukri.com (tool), enhancv.com (tool)                                                               |
| resume keyword checker                        | resume     | -                                                                    | n/c                | n/c           | atsalign.com (tool), resumeworded.com (tool), enhancv.com (tool)                                                                |
| cover letter builder free                     | resume     | -                                                                    | n/c                | n/c           | canva.com (tool), freesumes.com (tool), resume.co (tool)                                                                        |
| financial analyst resume sample               | resume     | -                                                                    | n/c                | n/c           | enhancv.com (examples list), beamjobs.com (examples list), novoresume.com (examples list)                                       |
| account executive resume                      | resume     | -                                                                    | n/c                | n/c           | enhancv.com (examples list), naukri.com (article + sample), resumeworded.com (examples list)                                    |
| customer success manager resume               | resume     | -                                                                    | n/c                | n/c           | tealhq.com (examples), myperfectresume.com (examples), resumegenius.com (examples + download)                                   |
| business analyst resume template word         | resume     | **9** /cv-templates/business-analyst                                 | n/c                | n/c           | template.net (Word download), resumeworded.com (examples), techiecv.com (PDF/Word download)                                     |
| data analyst resume template word free        | resume     | -                                                                    | n/c                | n/c           | template.net (Word download), atsverification.com (Word download), prismresume.com (Word download)                              |
| product manager resume template               | resume     | -                                                                    | n/c                | n/c           | resumegenius.com (examples list), igotanoffer.com (examples list), beamjobs.com (examples list)                                 |
| software engineer resume template word        | resume     | -                                                                    | n/c                | n/c           | template.net (Word download), template.net (Word download), freewordcv.com (Word download)                                      |
| internship resume template                    | resume     | -                                                                    | n/c                | n/c           | canva.com (template gallery), resumegenius.com (examples), adobe.com (template gallery)                                         |
| founders office resume                        | resume     | **1** /founders-office/resume                                        | n/c                | n/c           | autointerviewai.com (examples), founderside.in (article), maxresumes.com (examples)                                             |
| chief of staff resume                         | resume     | -                                                                    | n/c                | n/c           | resumeworded.com (examples), enhancv.com (examples), cvcompiler.com (examples)                                                  |
| free mock interview                           | mock       | -                                                                    | n/c                | n/c           | freemockinterview.com (tool), internshala.com (tool), getscreenready.com (tool)                                                 |
| ai mock interview free                        | mock       | -                                                                    | n/c                | n/c           | internshala.com (tool), interview.co (tool), virtualinterview.ai (tool)                                                         |
| mock interview online free                    | mock       | -                                                                    | n/c                | n/c           | internshala.com (tool), freemockinterview.com (tool), interview.co (tool)                                                       |
| product manager mock interview                | mock       | -                                                                    | n/c                | n/c           | productmanagementexercises.com (practice/community), hellopm.co (tool), adaface.com (tool)                                      |
| product manager interview questions           | questions  | -                                                                    | n/c                | n/c           | geeksforgeeks.org (article), productschool.com (list), indeed.com (article)                                                     |
| ai product manager interview questions        | questions  | -                                                                    | n/c                | n/c           | igotanoffer.com (article), interviewgrid.com (Q&A list), digitaldefynd.com (list "Top 75")                                      |
| data analyst interview questions              | questions  | -                                                                    | n/c                | n/c           | geeksforgeeks.org (Q&A), simplilearn.com (list "80+"), coursera.org (article)                                                   |
| business analyst interview questions          | questions  | -                                                                    | n/c                | n/c           | simplilearn.com (Q&A), geeksforgeeks.org (Q&A), datacamp.com (list "31")                                                        |
| product analyst interview questions           | questions  | -                                                                    | n/c                | n/c           | indeed.com (list "34"), interviewquery.com (list "40"), in.indeed.com (list "48")                                               |
| financial analyst interview questions         | questions  | -                                                                    | n/c                | n/c           | indeed.com (article), shiksha.com (list "52"), corporatefinanceinstitute.com (article)                                          |
| customer success manager interview questions  | questions  | -                                                                    | n/c                | n/c           | indeed.com (list "39"), interviewprep.org (list), careertestprep.com (Q&A)                                                      |
| founders office interview questions           | questions  | **5** /founders-office                                               | n/c                | n/c           | ambitionbox.com (Q&A), glassdoor.co.in (reported questions), useastra.in (Q&A)                                                  |
| chief of staff interview questions            | questions  | -                                                                    | n/c                | n/c           | indeed.com (list), hyring.com (Q&A "45"), claveprep.com (article)                                                               |
| forward deployed engineer interview questions | questions  | -                                                                    | n/c                | n/c           | fde.academy (article), index.dev (list "50"), fdeinterviews.com (question bank, exact-match domain)                             |
| product manager salary india                  | salary     | -                                                                    | n/c                | n/c           | in.indeed.com (pay data), eicta.iitk.ac.in (article), productleadership.com (article)                                           |
| data analyst salary india                     | salary     | -                                                                    | n/c                | n/c           | in.indeed.com (pay data), salaryexpert.com (pay data), ambitionbox.com (pay data)                                               |
| business analyst salary india                 | salary     | -                                                                    | n/c                | n/c           | in.indeed.com (pay data), salaryexpert.com (pay data), eicta.iitk.ac.in (article)                                               |
| founders office salary india                  | salary     | **5** /founders-office/salary                                        | n/c                | n/c           | 6figr.com (pay data), glassdoor.co.in (pay data), rohansurana.com (article)                                                     |
| chief of staff salary india                   | salary     | -                                                                    | n/c                | n/c           | 6figr.com (pay data), salary.com (pay data), in.indeed.com (pay data)                                                           |
| ai product manager salary india               | salary     | -                                                                    | n/c                | n/c           | glassdoor.co.in (pay data), salaryexpert.com (pay data), upgrad.com (article)                                                   |
| financial analyst salary india                | salary     | -                                                                    | n/c                | n/c           | in.indeed.com (pay data), upgrad.com (article), salaryinsight.in (article)                                                      |
| in hand salary calculator india               | calculator | -                                                                    | n/c                | n/c           | etmoney.com (calculator), groww.in (calculator), sbicalculator.com (calculator)                                                 |
| gratuity calculator                           | calculator | -                                                                    | n/c                | n/c           | groww.in (calculator), fincalculator.in (calculator), sbicalculator.com (calculator)                                            |
| notice period calculator                      | calculator | -                                                                    | n/c                | n/c           | noticeperiodcalculator.com (calculator, exact-match domain), calculatorjunction.com (calculator), calculator.today (calculator) |
| job offer comparison calculator               | calculator | -                                                                    | n/c                | n/c           | calculatorcorp.com (calculator), hikecalculator.in (calculator), careershuru.com (calculator)                                   |
| tell me about yourself answer                 | answers    | -                                                                    | n/c                | n/c           | careersidekick.com (article "8 examples"), indeed.com (article), indiabix.com (Q&A)                                             |
| tell me about yourself for freshers           | answers    | -                                                                    | n/c                | n/c           | naukri.com (samples), in.indeed.com (article), naukri.com (samples)                                                             |
| star method interview                         | answers    | -                                                                    | n/c                | n/c           | biginterview.com (article), indeed.com (article), geeksforgeeks.org (article)                                                   |
| why should we hire you answer                 | answers    | -                                                                    | n/c                | n/c           | careersidekick.com (list "12 best"), naukri.com (samples), usnews.com (list)                                                    |
| guesstimate questions with answers            | case       | -                                                                    | n/c                | n/c           | upgrad.com (list "45"), shiksha.com (list "14"), harappa/upgrad (list)                                                          |
| guesstimate practice                          | case       | **10** /guesstimate-practice                                         | n/c                | n/c           | upgrad.com (list), casecompass.in (practice library), hackingthecaseinterview.com (guide)                                       |
| product case study interview examples         | case       | -                                                                    | n/c                | n/c           | hustlebadger.com (worked examples + decks), hackingthecaseinterview.com (guide), indeed.com (list)                              |
| salary negotiation email                      | case       | -                                                                    | n/c                | n/c           | theinterviewguys.com (email templates), grammarly.com (article), employsome.com (templates "20")                                |
| top 5 ai tools real time objection handling   | historical | **7** /blog/top-5-ai-tools-real-time-objection-handling-2026         | n/c                | n/c           | amotionsinc.com (vendor list), balto.ai (vendor list), superdots.sh (vendor list)                                               |
| sip providers for ai calling                  | historical | **4** /blog/sip-providers-for-ai-calling-complete-guide-2026         | n/c                | n/c           | edesy.in (list), sip4ai.com (product), telnyx.com (vendor comparison)                                                           |
| plivo vs vobiz                                | historical | **2** /blog/plivo-vs-vobiz-sip-provider-india-ai-calling-2026        | n/c                | n/c           | vobiz.ai (vendor "alternatives" list), autointerviewai.com (comparison), rfp.wiki (comparison)                                  |
| ai note takers privacy                        | historical | **5** /blog/ai-note-takers-privacy-security-enterprise-guide-2026    | n/c                | n/c           | sherlock.sh (guide), linkedin.com (article), fireflies.ai (vendor article)                                                      |
| best sales training companies india           | historical | **24** /blog/best-sales-training-companies-india                     | n/c                | n/c           | clutch.co (directory), inventiva.co.in (list), revenuebase.ai (directory)                                                       |
| top employee training companies india         | historical | **2** /blog/top-employee-training-companies-india                    | n/c                | n/c           | edstellar.com (list), autointerviewai.com (list), revenuebase.ai (directory)                                                    |
| gemini 3.5 transcribe vs deepgram nova 3      | historical | **1** /blog/gemini-3-5-transcribe-vs-deepgram-nova-3-comparison-2026 | n/c                | n/c           | autointerviewai.com (comparison), benchlm.ai (benchmark), metawhisp.com (comparison)                                            |
| livekit vs pipecat                            | historical | -                                                                    | n/c                | n/c           | cekura.ai (comparison), f22labs.com (comparison), meetrix.io (comparison)                                                       |
| deepgram flux                                 | historical | -                                                                    | n/c                | n/c           | flux.deepgram.com (official demo), deepgram.com (official), developers.deepgram.com (docs)                                      |
| paul graham essays summary                    | historical | -                                                                    | n/c                | n/c           | paulgraham.com (official), summarygraham.com (summaries site), paulgraham.com (essay)                                           |
| what is openai api                            | historical | -                                                                    | n/c                | n/c           | openai.com (official), openai.com (official), analyticsinsight.net (article)                                                    |

Notes on the rows:

- None of the 7 blog posts that rank on Bing is in data/noindex.ts (checked 28 Dec 2026). Keep it that way:
  noindexing one of them would remove a Bing page-1 result.
- `top employee training companies india` and `best sales training companies india` are self-ranking lists;
  the CLAUDE.md rule (Tough Tongue AI outside the ranking, labelled "our product") applies to any edit.

## Closest to page 1 (and the page-1 edge) on any engine

Bing page 1 holds only 7 to 10 organic results, so position 9 or 10 is the edge.

1. best sales training companies india: Bing 24 (/blog/best-sales-training-companies-india). The only page-2/3 result.
2. guesstimate practice: Bing 10 (/guesstimate-practice). Last organic slot on page 1.
3. business analyst resume template word: Bing 9 (/cv-templates/business-analyst). Winners are Word downloads.
4. top 5 ai tools real time objection handling: Bing 7.
5. founders office interview questions: Bing 5 (/founders-office hub, not a questions page).
6. founders office salary india: Bing 5 (/founders-office/salary).
7. ai note takers privacy: Bing 5.
8. sip providers for ai calling: Bing 4.
9. plivo vs vobiz: Bing 2; top employee training companies india: Bing 2.
10. Not in top 50 but nearest by type: the other /cv-templates/<role> "template word" queries (data analyst,
    software engineer): the BA page shows Bing will rank our CV-template pages for "<role> resume template word";
    the same template on other roles is not there yet.

Everything else (48 of 62 on Bing) is outside the top ~45: all generic tool queries (resume builder, ATS
checker, cover letter, mock interview, calculators), all mainstream "interview questions", all India salary
pages except founder's office, and all interview-answer queries.

## What kind of page wins (Bing, India)

1. Tool queries go to tool pages, and the title says the tool and "free" in the first words: Canva, Adobe,
   FlowCV for resume builder; Enhancv, MyPerfectResume, Naukri for ATS checker; Groww, ET Money, SBI-calculator
   sites for calculators; Internshala, freemockinterview.com, interview.co for mock interviews. Exact-match
   domains do very well on Bing (freemockinterview.com, noticeperiodcalculator.com, fdeinterviews.com).
2. "<role> resume template word" goes to download pages whose title names the format ("in Word", "(.docx)",
   "Word download"): template.net takes #1 on three of them. "<role> resume" / "sample" goes to big numbered
   example lists ("24 Financial Analyst Resume Examples ... 2027"). Years in titles are already "2027".
3. Interview questions go to numbered Q&A lists from large education sites (GeeksforGeeks, Indeed,
   Simplilearn, Coursera, DataCamp), always with a count in the title ("80+", "34", "52").
4. India salary queries go to pay-data pages: in.indeed.com is #1 on 4 of 7, then SalaryExpert, AmbitionBox,
   6figr, Glassdoor; articles (upGrad, IITK) fill the rest.
5. Interview answers (tell me about yourself, why hire you) go to sample-answer articles (Career Sidekick,
   Indeed, Naukri) with "N examples" titles.
6. Where we win, the niche is thin and our page is specific: founder's office (resume #1, salary #5, hub #5),
   vendor comparisons and AI voice/calling topics (Gemini vs Deepgram #1, Plivo vs Vobiz #2, SIP providers #4).
   Bing still likes our "list/comparison" blog posts that Google demoted.
7. Official pages win product-name queries (deepgram flux, openai api, paul graham essays).

## Blocks hit

- Brave Search: HTTP 429 after 7 requests (about 30 s of paced fetching). Stopped; not retried.
- DuckDuckGo html: bot challenge ("select all squares containing a duck") on the second request. Stopped; not solved.
- Bing: no block. One trap: a script fetch of `/search?q=...` without a `FORM=` parameter returns junk results
  for only the first word (e.g. "free resume builder" returned game sites). Use `FORM=QBRE` (page 1) and
  `FORM=PERE`, `PERE1`... (later pages). Results also vary slightly between two identical requests.

## Next run

- Bing: rerun weekly with the README snippet; compare positions row by row.
- Brave: do it by hand-paced runs (one query a minute, page 1 only, 20 results) or split over several days;
  stop at the first 429. Brave matters more than the 3 rows here suggest (CLAUDE.md lists it among the
  engines and assistants that read our pages).
- DuckDuckGo: skip; use Bing as the proxy.
