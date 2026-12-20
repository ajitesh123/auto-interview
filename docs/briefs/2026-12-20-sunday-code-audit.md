# Sunday code audit, 20 Dec 2026 (day run)

Goal: make every number and citation a reader or an AI assistant can check. Theme of the week: decorative citations.

## Findings and fixes

1. **Decorative references (152 lines, 71 posts).** Reference/Sources lists cited specific-sounding reports ("Gartner: Sales Technology Survey 2025", "Harvard Business Review: The Science of Selling") that linked only to the publisher's homepage or a topic page. None could be checked; several titles do not exist. Removed by script, only inside Sources/References/Further reading sections and only list items holding a single such link. No reference section was left empty.
2. **Homepage-linked statistics in body text (8 posts).** One subagent with WebSearch/WebFetch: kept only figures it could open on a specific page (InsideSales 2014 Lead Response Report citing Oldroyd 2007: odds of contacting 100x, qualifying 21x; Highspot 2025: "36% more likely to improve win rates through AI-enhanced coaching"; Gong 2017 discovery questions). Removed Gartner 60%, CSO 27.6%, ATD 31–40%, Grand View $13.2B, HBR 11%, and Tough Tongue AI outcome numbers (3x, 40–60%, 25–45%, 177x ROI).
3. **Invented benchmark tables (5 voice posts).** Per-vendor MOS, x/10 scores, ms latencies and "double-blind" tests we never ran removed (Arabic TTS/STT, Siri vs human, 8 kHz telephony, Gemini 3.8 Live, 3 building blocks). Kept Google's own Gemini 3.8 Live scores with the launch-post link and DeepMind's WaveNet MOS with the arXiv link. Siri-vs-human hero image (showed "4.85 / 5.0 MOS") removed.
4. **Self-declared "best" (28 sentences, 19 posts).** "Tough Tongue AI is the best X" → "Tough Tongue AI (our product) is our pick as the X".
5. **Typos:** 17 "\$100 o \$200" escapes → "to".
6. **Role hub ledes at 390** (Dec 13 backlog): 6 hubs at 49–57 words → 32–37 words (business-analyst, data-analyst, data-scientist, management-consultant, product-analyst, software-engineer).

## Checks

Dead code 0. design-lint 131 (unchanged: chart legends, CashJars, certificate art). tsc 0. Build passed (5632 heap). next start walk, 13 pages × 390/1280 with pageerror listener: 0 errors, 1 h1, no sideways scroll, no aggregateRating, 0 katex errors, no raw markdown.

## Open (needs Rahul or a later run)

- Titles still claim "36%" (why-ai-roleplay-teams-close-36-percent-more-deals-2026, ai-roleplay-training-36-percent-close-rate-playbook-2026); the only source (Highspot 2025) says high performers are 36% more likely to improve win rates. Retitle needs Rahul (URL has traffic?).
- Gemini 3.8 Live post: per-minute prices and context window not on Google's post; check against Google's pricing page.
- Remaining homepage-linked stats box in top-employee-training-companies-us (ICF 7x, Training Magazine 24%, LinkedIn 2x, Gallup 46%, Deloitte 92%).
- Generic unsourced ms ranges in the-3-building-blocks post.

Metric: GSC clicks/CTR of the 71 cleaned posts and AI-assistant citations of them; check back 3 Jan 2027.
