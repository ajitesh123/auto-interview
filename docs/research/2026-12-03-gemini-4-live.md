# Research queue: Gemini 4 Live launch (Dec 2, 2026) → night-run post

Status: DONE Dec 3 night run → /blog/gemini-4-live-review-vs-gpt-realtime-top-voice-models-2026 (owner post best-voice-to-voice-ai-models-2026 updated with the Dec 2026 ranking). Write a NEW post (not a rewrite): review Gemini 4 Live, compare it
with Gemini 3.8 Live, with OpenAI's latest voice models, and rank the top 5 voice-to-voice models.
Rahul (Dec 3): "Gemini 4 Live launched. We should first review, then compare with 3.8, then with OpenAI's
latest, then compare the top 5 voice-to-voice models. We have to rank."

Suggested owner keywords: "gemini 4 live", "gemini 4 live vs gemini 3.8 live", "gemini 4 live vs gpt realtime",
"best voice to voice model 2026", "best speech to speech ai model". Also create/refresh an evergreen owner post
"Best voice-to-voice (speech-to-speech) AI models, ranked" that every future launch updates.

## Facts gathered Dec 3 (re-verify on the primary page before publishing)

Primary: Google blog, Dec 2 2026 — https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/

- Time to first audio 0.39 s, "over 3x" faster than Gemini 3.8 Live (over 1 s).
- Tau Voice v2: 79.6% (Gemini 3.8 Live: 65.1%). NOTE: Artificial Analysis lists 75.0% for Gemini 4 Live (High)
  and 30.1% / 68.6% for 3.8 Live standard / extended thinking — say whose number is whose.
- Adjustable thinking levels; tool calls run in parallel while it keeps talking; proactive video (preview);
  2,000+ preset voices; custom voice replication for Tier 3 projects with verbal consent; SynthID on every stream;
  local-accent voices incl. India.
- Live Translate: 70+ languages, start time from over 3 s to under 2 s (vs Gemini 3.5 Live Translate);
  tested on 1,500 segments, 12 language pairs (FLORAS, ACL 60/60, MCIF).
- Availability: Gemini app + Antigravity now; Search rolling out; AI Studio + Live API preview; Meet for eligible
  Google AI subscribers; eyewear Dec 10; Gemini for business API "coming soon". Blog gives no model IDs or prices.
- Model card: https://deepmind.google/models/model-cards/gemini-4-audio (128K in / 64K out per secondary report — verify).

Pricing (CONFLICT, verify on https://ai.google.dev/gemini-api/docs/pricing before stating):

- The Decoder and VentureBeat: Gemini 4 Live audio in $3 / 1M tokens (~$0.005/min), audio out $12 / 1M (~$0.018/min),
  same as 3.8 Live; Live Translate $3.50 in / $21 out (~$0.0368/min).
- When fetched on Dec 3 the pricing page still listed only gemini-3.1-flash-live-preview ($3 in / $12 out) and
  gemini-2.5-flash-native-audio; ppc.land said Gemini 4 Live had no public price. Only print a price you saw on Google's page.

Independent leaderboard: Artificial Analysis speech-to-speech — https://artificialanalysis.ai/speech-to-speech
(read Dec 3; Big Bench Audio = speech reasoning, τ-Voice 2.0 = agentic customer-service tasks, TTFA = time to first audio)
| Model | Big Bench Audio | τ-Voice 2.0 | TTFA |
|---|---|---|---|
| Phonic 1.1 (High) | 99.5% | 82.8% | 0.80 s |
| Phonic 1 (High) | 98.9% | 79.9% | 0.61 s |
| Eleven Realtime v1 Max (ElevenLabs) | 98.8% | 47.6% | 0.57 s |
| Grok Voice 3.0 (SpaceXAI) | 98.5% | 71.6% | 0.81 s |
| Gemini 4 Live (High) | 98.3% | 75.0% | 0.39 s |
| Gemini 3.8 Live Extended Thinking (High) | 97.7% | 68.6% | 1.35 s |
| GPT-Realtime-2 (High) (OpenAI) | 96.6% | 39.8% | 1.14 s |
| GPT-Realtime-2.1 High (OpenAI) | 95.8% | 45.7% | 1.21 s |
| Gemini 3.8 Live | 91.7% | 30.1% | 1.18 s |
| GPT-Live-1 (Astra, medium) (OpenAI) | 90.1% | 74.5% | 1.34 s |
| Nova 2.0 Sonic (Amazon) | 88.1% | – | 1.14 s |
Speech-to-Speech Index (composite, models with all parts): Phonic 1.1 (High) 89.1, GPT-Live-1 (Astra) 83.2.
Note the Big Bench Audio top rows also include Ming-3.0-audio-flash (Ant Group) 99.8% and StepAudio 3 Realtime 99.7%
(8.83 s TTFA) — decide the ranking rule (e.g. production-ready APIs with τ-Voice scores) and state it.

Coverage to read and cite: The Decoder https://the-decoder.com/google-launches-real-time-audio-models-gemini-4-live-and-gemini-4-live-translate/ ·
VentureBeat https://venturebeat.com/technology/google-unveils-gemini-4-live-and-live-translate-undercutting-elevenlabs-and-flagship-openai-voice-models-by-3x ·
PPC Land https://ppc.land/googles-gemini-4-live-cuts-spoken-reply-delay-to-0-39-seconds/
Secondary reports name the predecessor dates: Gemini 3.8 Live (Sep 15, 2026), Gemini 3.5 Live Translate (Jun 9, 2026) — verify.
OpenAI prices (VentureBeat): GPT-Realtime-2.1 $32 / $64 per 1M audio in/out; GPT-Realtime-2.1 Mini $10 / $20; GPT-Live-1
$0.05/min session + LLM — verify on openai.com/api/pricing before printing.

Post plan: answer-first opening (what changed, who should switch) · LessonCards "Gemini 4 Live in 60 seconds" ·
StatRow (0.39 s, 79.6%, 70+ languages, 2,000+ voices) · Figure: TTFA BarList for the top models (source AA, Dec 2026) ·
Figure: τ-Voice 2.0 BarList · CompareTable Gemini 4 Live vs 3.8 Live vs GPT-Realtime-2.1 vs GPT-Live-1 vs Phonic 1.1 vs
Grok Voice 3.0 (latency, reasoning, agentic score, price, languages, availability) · "Which to pick" decision cards
(support bot, sales calls in India/Hindi, translation, cheapest) · QuickCheck · FAQs · "How Tough Tongue AI does this"
(our product, what it does, no performance claims) · demo box from the layout.
