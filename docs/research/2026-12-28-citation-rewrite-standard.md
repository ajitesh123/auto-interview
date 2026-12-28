# Citation-ready rewrite standard (28 Dec 2026)

For posts that Copilot, ChatGPT, Brave/Claude and Perplexity cite. Built from
docs/research/2026-12-28-other-engines-research.md (Bing Copilot guidance, OpenAI ChatGPT search doc of 23 Dec 2026,
Brave/Claude studies, GEO paper) and our own CLAUDE.md rules.

1. Keep the URL, slug and topic. Real `lastmod` (today) because the content really changes. Keep `date`.
2. Title: the words people ask, with the year where the topic is dated, at most 65 characters.
3. First 2 to 3 sentences under the H1 answer the question directly (who/what is best for what, in one line each).
   ChatGPT's quick mode sees about 200 characters after the H1.
4. A comparison table near the top: one row per product, columns "best for", one hard fact (price on the vendor's own
   page, with the date read; or a named limit, language, integration), and the source link.
   Every price and claim is read from the vendor's own page today (WebFetch/WebSearch). If a price is not public,
   say "not published" (never guess).
5. No self-ranking. Tough Tongue AI appears at most once, outside the ranked list, labelled "our product"
   (CLAUDE.md). The ranked list orders by fit for a stated buyer, with the reason on each line.
6. Question headings (H2) that match how people ask; short paragraphs; one idea per section.
7. A visible FAQ of 3 to 5 questions. The FAQ structured data in front matter must match the visible questions
   word for word; delete any FAQ schema question that is not on the page.
8. Sources section at the end: every fact linked, with the date it was checked.
9. Byline stays as in the post template; add a one-line "How we checked" note (what was read, when).
10. No generated images. At most one `<Figure>` chart from sourced numbers (CLAUDE.md components).
11. No paused claims (99.8% ATS, 50,000+, 348ms, 42.8%, sub-350ms/sub-40ms, benchmark telemetry tables).
12. Plain English, no filler words, no em dashes in new text.
