# QUEUED: Google crawled these posts and chose not to index them (Search Console, Dec 5 2026)

Status: QUEUED (day and night runs; work through it alongside the nightly new post, which still comes first).

Source: Search Console > Pages > "Crawled - currently not indexed" (394 pages; 251 examples shown,
read in the browser pane Dec 5). Breakdown of examples: 151 tag pages (now all noindex and out of the
sitemap, Dec 5), 12 blog/page/N (out of the sitemap), 5 old URLs already redirected, a few files
(fonts, .docx, manifest: ignore), and the 61 live posts below.

Why Google skips them (pattern): the AI-calling cluster has many near-identical "AI calling for <industry>"
and "does AI calling work / mistakes / ROI / roadmap" posts that repeat each other and the owner posts,
with few sourced numbers. Google indexes one good page per intent, not ten similar ones.

What to do, in this order (one batch of about 5 per run, log each in the Brain Ledger):

1. Group by intent. For each group pick ONE owner post (the one with clicks/impressions in GSC, else the
   strongest). Merge the others into it (keep their unique facts, sourced), then 301 the merged URLs to the
   owner in next.config.js. These posts are not indexed and have no clicks, so merging them is not
   "deleting pages with traffic"; still check GSC Performance for each URL first and skip any with clicks.
   Suggested groups: (a) AI calling by industry (insurance, solar, government, law firms, logistics,
   nonprofits, startups, real estate, SaaS, contact centers) -> one "AI calling by industry" owner with a
   section per industry; (b) "does it work / mistakes / when not to use / will customers hate it / AI vs
   human / 10,000 leads" -> one honest "Does AI calling work?" owner; (c) how AI calling works (3 posts)
   -> one explainer; (d) CRM integration (2 posts) -> one; (e) ROI / roadmap / scaling / deployment /
   pricing -> fold into existing pricing and ROI owners; (f) sales training motivation posts -> one.
2. Keep and upgrade the rest (unique intent): add the live visuals (LessonCards, a sourced Figure,
   QuickCheck), sourced numbers with dates, a sharper answer-first opening, internal links from 3
   indexed pages; bump lastmod; then kick IndexNow and use URL Inspection > Request indexing is Rahul's
   step (list the URLs for him).
3. Re-check this report in 2-3 weeks; mark this note DONE when the list is worked through.

Posts (live in data/blog):

- /blog/ai-calling-for-insurance-sales-automate-renewals-leads-2026
- /blog/sales-training-not-boring-yours-is-how-to-fix-2026
- /blog/what-is-an-ai-mock-interview-how-it-works-2026
- /blog/sales-training-non-sales-roles-founders-engineers-csms
- /blog/cold-calling-strategy-ai-age-2026
- /blog/master-communication-skills-speak-english-fluently
- /blog/how-to-test-measure-ai-calling-audio-quality-latency-2026
- /blog/40-advanced-chatgpt-prompts-sales-roleplay-discovery-2026
- /blog/how-to-integrate-ai-calling-crm-hubspot-salesforce-zoho-2026
- /blog/ai-call-analytics-intelligence-sales-performance-2026
- /blog/top-5-ai-calling-use-cases-drive-revenue-2026
- /blog/ai-call-auditing-cuts-sales-coaching-time-70-percent
- /blog/cold-calls-to-close-ai-powered-sales-training-curriculum-2026
- /blog/ai-calling-for-solar-companies-lead-qualification-2026
- /blog/ai-calling-for-government-public-sector-civic-engagement-2026
- /blog/ai-calling-use-cases-saas-b2b-tech-2026
- /blog/ai-receptionist-for-small-business-complete-guide-2026
- /blog/ai-calling-for-law-firms-legal-client-intake-2026
- /blog/overcoming-objections-ai-roleplay-scenarios-best-practices-2026
- /blog/ai-calling-for-logistics-delivery-operations-2026
- /blog/how-does-ai-calling-work-complete-explainer-2026
- /blog/build-your-first-real-time-voice-ai-agent-python-2026
- /blog/ai-voice-cloning-ai-calling-future-sales-outreach-2026
- /blog/multilingual-ai-calling-indian-languages-2026
- /blog/llm-prompt-engineering-sales-managers-crafting-effective-roleplays-2026
- /blog/ai-calling-sales-vs-support-different-tools-2026
- /blog/ai-calling-deployment-slow-setup-costing-deals-2026
- /blog/ai-calling-for-nonprofits-fundraising-donation-outreach-2026
- /blog/best-sales-closing-techniques-proven-methods
- /blog/ai-calling-for-startups-scale-outbound-small-team-2026
- /blog/best-sales-training-methods-crack-deals
- /blog/how-to-find-jobs-complete-guide
- /blog/top-employee-training-topics-boost-productivity
- /blog/ai-calling-10000-cold-leads-500-hot-conversations-before-lunch
- /blog/when-not-to-use-ai-calling-scenarios-2026
- /blog/ai-calling-vs-email-vs-sms-which-channel-wins-lead-gen-2026
- /blog/ai-calling-conversion-rates-benchmarks-2026
- /blog/how-ai-calling-works-technical-guide-2026
- /blog/ai-calling-mistakes-that-kill-pipeline-how-to-avoid-2026
- /blog/how-to-choose-ai-calling-platform-buyers-checklist-2026
- /blog/sales-team-resist-ai-calling-change-management-playbook-2026
- /blog/ai-calling-roadmap-filter-to-full-closer-by-2028
- /blog/ai-calling-for-real-estate-convert-more-leads-2026
- /blog/ai-calling-roi-executive-business-case-board-approval-2026
- /blog/best-gnani-ai-alternatives-outbound-sales-2026
- /blog/does-ai-calling-actually-work-real-results-2026
- /blog/will-customers-hate-ai-calls-prospect-experience-truth-2026
- /blog/ai-calling-contact-centers-beyond-ivr-2026
- /blog/scaling-ai-calling-pilot-to-production-enterprise-2026
- /blog/ultimate-guide-to-objection-handling-scripts-tactics-2026
- /blog/transparent-ai-calling-pricing-enterprise-quotes-2026
- /blog/will-ai-ever-close-sales-deals-replace-human-closers
- /blog/how-to-use-ai-calling-pre-qualify-leads-talk-to-buyers-ready-to-close-2026
- /blog/top-10-ai-sales-roleplay-prompts-sdrs-reps-2026
- /blog/best-voice-accent-tone-ai-calling-agents-india-2026
- /blog/ai-meeting-notes-action-items-accountability-gap-2026
- /blog/compliance-sales-ai-training-regulated-calls-2026
- /blog/ai-calling-vs-human-calling-which-closes-more-deals
- /blog/why-sales-reps-hate-training-best-teams-do-it-anyway-2026
- /blog/multilingual-voice-ai-global-sales-teams-2026
- /blog/ai-calling-crm-integration-salesforce-hubspot-guide-2026
