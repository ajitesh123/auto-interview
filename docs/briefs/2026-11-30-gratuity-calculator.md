# Brief: /gratuity-calculator (Part 2, job value, 30 Nov 2026)

**Reader:** an Indian private-sector employee about to resign or switch (often with a notice-period question), or a fixed-term employee. They want the rupee number, whether they qualify, and what is taxable.

**After the page the reader can:** compute gratuity on the Labour Code wage definition and on basic + DA side by side; see if they qualify (5 years / 1 year fixed-term / none on death), including the 4 years + 240/190 days question; see the date that adds one more counted year; see the cautious tax-free part; copy a Form IV claim email.

**Primary query:** gratuity calculator (India). Fan-out: gratuity calculator new labour code / 2026, gratuity for fixed term employees, gratuity 4 years 240 days, gratuity on basic or CTC, gratuity 50% wage rule, is gratuity taxable, how long to pay gratuity.

**Information gain (SERP teardown 30 Nov 2026):** 9 ranking calculators opened (ClearTax, Groww, Bajaj, Scripbox, Upstox, Keka, Zoho, ICICI Direct, Angel One): none applies the s.2(88) 50% rule, none handles fixed-term pro rata after 1 year, none takes dates (rounding/notice/240 days), none outputs the tax split; several print wrong caps (₹10L) or arithmetic. Toolisky applies the 50% rule but no side-by-side, no fixed-term, no tax.

**Primary sources (opened):** Code on Social Security 2020 ss.2(88), 53, 54, 56, First Schedule (India Code); Social Security (Central) Rules 2026 Rule 33 (PRS copy, G.S.R. 344(E) 8 May 2026); MoLE FAQ (undated) + Additional FAQs 16 Mar 2026; PIB 21 Nov 2025 + factsheet 22 Nov 2025; S.O. 1420(E) 2018; DoPT/DoP&PW OM 30 May 2024 (₹25L central govt); Income-tax Act 2025 s.19 Table Sl.5–6 (as amended FA 2026); ITD retirement benefits page; Madras HC 1996, Delhi HC 2024, Karnataka HC 2022 ×2; Business Today 16 Apr 2026.

**Visuals:** hero example card (old vs Code bars); calculator with animated old-vs-Code bars, step-by-step working, timing card, CTC accrual card; CompareTable before/after; ColumnChart (3 basic shares × 3 readings, ₹1L/month, 8 years) with table; eligibility CompareTable with computed examples; High Court table; tax stat cards; Flow (claim steps); FAQ (10, from real forum questions); up-next; MockInterviewCTA.

**Engine:** data/gratuity/engine.ts (pure; date maths from data/noticePeriod/engine). Every number on the page is computed from it.

**Judgement calls (flagged on the page):** special allowance counted as wages by default (plain reading of s.2(88): not on the exclusion list), with a toggle and the alternative shown; tax-exempt part computed on basic + DA (Income-tax Act 2025 Sl.5 still points to PG Act s.4(2)–(3)); 4y + deemed days = "arguable", not "eligible".

**Metric:** GSC impressions/clicks for "gratuity calculator", "gratuity calculator new labour code", "gratuity fixed term" on this URL. Check back 14 Dec 2026.

## Critic (independent subagent, 30 Nov 2026)

Verdict SHIP AFTER FIXES, 16/20. Every worked number recomputed by hand and correct. 8 must-fixes applied: fixed-term 1-year rule only for exits on/after 21 Nov 2025; death: tax step and first-person email hidden, nominee note instead; "laid off" → "retrenched"; no ₹ on the day-count field; "Three things changed"; 11-month line no longer attributed to the FAQ; "whole service" marked as our inference from s.53(2); "insurance" replaced by the FAQ's words. Should-fixes applied: bars labelled "If you qualify" when nothing is due, ₹0 message, one debounced live region always mounted, "Never had 10+ employees", 44px example button, imported CEILING, deemed-days hint, edge-case note (forfeiture, seasonal, piece-rated, s.1(8), s.54 leave), dated CBDT caveat, kicker wording. Left for later: quick mode (years + basic only), print/PDF, Form IV link. Rubric after fixes: 18/20.
