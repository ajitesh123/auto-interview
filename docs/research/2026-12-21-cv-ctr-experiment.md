# CV pages: rank is fixed, clicks are not (21 Dec 2026)

Rahul shared the 3-month Search Console export (20 Sep – 19 Dec) and Vercel analytics on 21 Dec.
Rule agreed with Rahul: change only pages with little to lose, a few at a time, keep URLs, add rather
than rewrite, measure 2–3 weeks, revert if a page drops.

## What Search Console showed (per-page, daily, read 21 Dec in the browser)

The deep CV upgrades of 11–12 Dec worked on rank:

| Page                                   | Position before (90-day avg) | Position 13–19 Dec   | Clicks 13–19 Dec |
| -------------------------------------- | ---------------------------- | -------------------- | ---------------- |
| /cv-templates/financial-analyst        | 13.4                         | 7.1–8.6              | 0 / ~750 impr    |
| /cv-templates/account-executive        | 13.2                         | 7.3–10.7             | 2 / ~340 impr    |
| /cv-templates/customer-success-manager | 24.2                         | 9.4–26.4 (settling)  | 1                |
| /cv-templates/internship-resume        | 21.3                         | 12.9–27.1 (settling) | 0                |

Why page 1 still gets ~0 clicks: Google (US) for "financial analyst resume sample" opens with an
image row of resume pictures (Resume Worded, Kickresume, Enhancv, Zety, Resume Genius…), and every
page-1 title reads "<N> <Role> Resume Examples for 2026". We had no resume image and a different title.

## Change shipped 21 Dec (commit 64b5c6c)

- Financial analyst and account executive only: page 1 of our own Word template rendered as WebP
  (public/static/images/cv-samples/), shown under the template preview, used as og:image, with
  ImageObject schema. Titles: "Financial Analyst Resume Examples 2026: 3 Samples + Free Word CV",
  "Account Executive Resume Examples 2026 (3 Levels) + Free Word CV". lastmod 2026-12-21.
- Not touched: customer success and internship (still settling), and every page that already earns
  clicks (free mock interview, UI/UX and software engineer CVs, /cv-templates, founder's office,
  GTM engineer, the Gemini Transcribe vs Deepgram post, the note-taker "vs" posts).

## Check on or after 8 Jan 2027

- Search Console, page filter, last 28 days vs previous: position, CTR, clicks; Search type "Image".
- If position fell by more than 3 places and stayed down for a week: revert the title first (git).
- If CTR rose: same image + title for the other deep CV pages (business analyst, frontend,
  cybersecurity, then customer success and internship once their position settles).

## Other findings from the same data

- Two zero-click queries = ~32k of 145k impressions (objection-handling question, "what is openai api").
- Clicks per 100 impressions: GTM engineer resume 7.6, free mock interview 4.0, CV templates 0.85,
  blog 0.26, Learn AI 0.10.
- Posts at position 5–7 with ~0 clicks (title/description test later, one at a time):
  objection-handling top-5 (19.5k impr), AI note-takers privacy (4.8k), Air AI alternatives (2.5k).
- Vercel: 50% Singapore, 9% China, 93% desktop, 88% bounce: much of it is bots. Trust GSC clicks.
- AI assistants sent ~70 visitors in 3 months (Gemini 29, ChatGPT 23, Meta AI 10, Perplexity 5).
- Unknown referrer aocr.org (65 visitors): asked Rahul.
