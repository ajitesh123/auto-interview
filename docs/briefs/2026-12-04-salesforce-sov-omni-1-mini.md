# Brief: Salesforce SOV-Omni-1-Mini launch post (night run, Dec 4 2026)

**News:** Salesforce released SOV-Omni-1-Mini on Dec 3 2026: an open-weight (Apache 2.0) 31.4B speech-in,
text/tool-call-out model (Whisper large-v3-turbo encoder + Gemma 4 31B) for voice agents and speech-to-action.
First open-weight model with an agentic voice score near the closed "second tier" (AA τ-Voice 2.0 47.1%,
next to Eleven Realtime v1 Max 47.6% and GPT-Realtime-2.1 High 45.7%). No page on our site covers it.

**Reader can do after the page:** decide whether to self-host SOV-Omni-1-Mini or stay on a hosted voice model,
know what hardware and stack it needs, know where it ranks, and know it is English-only (Hindi teams must wait).

**Target queries:** sov-omni-1-mini, salesforce sov-omni-1-mini, salesforce open voice model, open weight voice
agent model, open source speech to speech model 2026, self hosted voice ai model, best open source voice model
for voice agents, sov-omni-1-mini vs gpt realtime, sov-omni-1-mini vs gemini 4 live.

**Sources (opened Dec 4 2026):**

- Hugging Face model card (salesforce-sovereign-intelligence/SOV-Omni-1-Mini): params, architecture, 62.8 GB BF16,
  one 80 GB H100/H200, 32k context, English only, text-only output, turn-based, vLLM >= 0.32 flags, router,
  cookbook, training data, benchmarks (AudioMC 59.69, BBA 97.0, Sierra τ-Voice Pass^1 72.9, VoiceBench 90.60).
- Hugging Face launch blog: Dec 3 date, rankings (AudioMC #1 open/#5 overall; BBA #2 open/#11; τ-Voice 2.0 44.9%
  #1 open/#12; GPT-Live-1 90.1, GPT-Realtime-2.1 High 95.8 on BBA).
- SiliconANGLE Dec 3 (context: SOV-Transcribe-1 last month; data sovereignty).
- Artificial Analysis speech-to-speech page read Dec 4: SOV BBA 97.0, τ-Voice 47.1; all comparators.
- Model cards: Qwen3-Omni-30B-A3B-Instruct (Apache 2.0, speech in/out languages), NVIDIA PersonaPlex-7B
  (NVIDIA Open Model License, English, full duplex, Jan 15 2026), Step-Audio-R1.1 (Apache 2.0, speech out).
- Hosted prices: vendor pages read Dec 3 (same as the Gemini 4 Live post).

**Visuals:** KeyFacts; LessonCards summary; StatRow (size, licence, memory, context); Flow (how a call runs through
it); Figure BarList τ-Voice 2.0 (AA); Figure BarList Big Bench Audio (AA); ranked CompareTable top 5 by agent
score + where SOV sits; CompareTable of open-weight voice models; QuickCheck (three τ-Voice numbers); decision
LessonCards; numbered LessonCards to try it.

**Not allowed:** latency numbers for SOV (not published), any GPU price per hour (not sourced), paused claims.
