# Brief: voice AI latency owner (Part 3, 30 Nov 2026)

**Owner URL:** /blog/what-is-latency-in-voice-ai-why-conversations-feel-robotic-2026 (keeps its URL; title changes to the question).
**Keywords:** voice AI latency, what is good latency for voice AI, voice agent latency benchmark, AI voice agent response time, how to reduce voice AI latency, Vapi latency, Retell latency, speech to speech vs cascaded latency.
**Merged in (moved stub + canonical, inbound links repointed):** speculative-decoding-kv-caching-voice-ai-latency-explained-2026 (invented "Tough Tongue AI <180 ms" column, "hang-up rate >45%", "45% TTFT cut"), global-ai-calling-latency-report-us-eu-apac-2026 (invented per-region telemetry incl. a Tough Tongue row).
**Search fix:** best-lowest-latency-voice-ai-calling-agents-india-2026 opening paragraph ("300ms rule", "past 1.2 seconds many hang up", uncited) → sourced numbers + link to owner.

## Reader and job

A founder, PM or engineer building or buying a voice agent (Vapi, Retell, LiveKit, Pipecat, ElevenLabs, a sales-calling vendor) whose agent "takes 2–3 seconds" and who wants to know (1) what number is good, (2) where their milliseconds go, (3) what to change first, (4) how to measure it honestly.

## What the SERP lacks (subagent teardown, 30 Nov)

Every top result is a vendor page. The "humans reply in 200 ms" claim is mostly uncited (only JustCall, Retell and one DEV post cite Stivers 2009). The metric is defined differently on every page (mouth-to-ear vs platform vs dashboard estimate that excludes endpointing). No page has an interactive budget calculator, no page lists the default silence waits that forum threads show are the real 1–2 s culprits, and independent caller-side data (every hosted platform's median above 1.29 s) is rarely shown next to "as low as 600 ms" marketing.

## Information-gain assets

1. Primary-research thresholds: Stivers 2009 (208 ms mean, 7 ms Japanese, 469 ms Danish), Levinson & Torreira 2015 (600 ms per word, 1,500 ms per sentence), Roberts 2015 + Kendrick & Torreira 2015 (700 ms), ITU-T G.114 (150 / 400 ms one-way).
2. Default silence-wait table for 6 platforms, read on their docs.
3. Claimed vs measured: vendor claims next to OpenBenchmarks caller-side p50/p95 (550 calls, 2,078 turns).
4. Latency budget calculator (no AI): presets from Twilio and ElevenLabs, platform default turn-wait picker, tool-call field, band verdict, biggest-stage fix, saved on device.
5. Measurement method in 5 steps with free tools (SignalWire latency_checker, OpenBenchmarks harness).

## After reading, the reader can

Name the metric and the number to aim for; put their own stack into the calculator and see the biggest stage; change the one default that usually costs most; run a 20-call caller-side test and report p50/p95.

## Visuals (all from data/voiceLatency.ts)

StatRow (4 headline numbers) · BarList human gaps (Figure) · budget table Twilio vs ElevenLabs (HTML table) · turn-default table · RangeList measured p50→p95 per platform with a 1,400 ms rule (Figure) · BarList speech-to-speech TTFA (Figure) · Flow measurement steps · calculator.

## Product

"How Tough Tongue AI fits (our product)": voice agents for calls and meetings and AI sales roleplay, described by what they do. No latency or performance claims. CTA with utm_campaign=voice-ai-latency.

## Measure

GSC impressions/position for the keywords on the owner URL; utm clicks. Check back 14 Dec, 28 Dec.
