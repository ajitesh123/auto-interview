# Plan: Bing, Brave and AI answers (1 Jan 2027)

Goal (Rahul, 28 Dec and 1 Jan): 1,000 clicks a day from all engines together. Being best on Brave and Bing/Edge counts.

## What the research found

1. **Copilot drop on 3 Nov was most likely on Microsoft's side.** Daily citations went from about 1,400 (71 cited pages) to
   under 90 in a day while our Bing search impressions did not move. citelity.com reports the same fall from 3 to 4 Nov on two
   unrelated sites that changed nothing. No Microsoft statement found, so this is a strong inference, not a fact.
2. **Citations are not clicks.** commswith.ai counted 774 citations in a day and no visit from Copilot. Copilot also asks for
   sign-in since 31 Aug 2026. Keep the citation work, but plan clicks around search results and tools.
3. **Our Bing traffic is the wrong kind.** 129 clicks and 6,800 impressions in 90 days, nearly all voice AI posts. Our tools are
   indexed and get almost no impressions.
4. **Bing demand is in tools and letters** (docs/research/2027-01-01-bing-demand.md): ATS checker family 100K+ in 90 days,
   resume/CV format and templates 150K+, resignation letters 120K+, gratuity 49K, cover letters 150K+, STAR 24K, FDE 14K.
5. **Brave already ranks us**: #2 for "founders office interview questions", and its AI answer cites us.
6. **Small sites win on Bing for calculators**: page 1 for "gratuity calculator" has sbicalculator.com, fincalculator.in,
   taxcalculators.in and epfcalculator.in.
7. **Links**: Ahrefs shows 954 referring domains but most are link-seller spam to the homepage; Bing counts 49. The pages that
   earn real links are numbers pages (AI calling statistics: 18 domains) and calculators.

## Done today

- One 2 MB script file on every page removed (652 KB to 134 KB compressed, measured live on a tool page); the 2.6 MB search index loads only on Ctrl+K.
- Prices that showed as broken formulas fixed in 21 posts; scripts/fix-price-math.mjs finds new ones.
- All 404 links, redirected links, missing share images and the site-wide schema warning from the Ahrefs audit fixed.
- New page /resignation-letter (Rahul OK, 1 Jan).
- Tool and guide pages rewritten for the searches above (see docs/recovery-log.md).

## Honest sums

All the searches above that fit us add up to about 7,000 to 8,000 a day on Bing worldwide. A page in positions 1 to 3 on Bing gets
roughly 5 to 15% of searches for that query (our own estimate, not measured here). So Bing and Brave alone could reach 100 to 300
clicks a day if several of these pages reach page 1. 1,000 a day needs Google back as well, or direct visits.
Milestones: 10 a day by end of January, 50 by end of March, 150 by end of June from Bing, Brave and assistants together.

## Next, in order

1. Recheck Bing and Brave positions every Friday for the queries in the demand file.
2. Recommendation letter (63K in 90 days): make one of the existing letter pages the general answer. Needs a new page or a merge: Rahul.
3. Links: list the free tools where people look for tools (Rahul's accounts), and publish one page of our own numbers a quarter.
4. Measure: Microsoft Clarity project (free) to see AI-assistant visits. Needs Rahul.
