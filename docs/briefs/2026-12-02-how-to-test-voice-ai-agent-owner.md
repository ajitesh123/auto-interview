# Brief: "How to test a voice AI agent" owner (Part 3, 2 Dec 2026)

**URL (kept):** /blog/how-to-test-measure-ai-calling-audio-quality-latency-2026 (4 inbound links; old title was an audio-quality/latency code guide with untraceable figures: "under 500ms", AI-Coustics, PESQ pipeline).
**Merged:** /blog/voice-agent-failure-modes-post-call-evaluation-mcp-2026 → stub + canonical (301 awaits Rahul). It claimed an "MCP post-call evaluation" feature for our product we cannot verify.
**Primary keyword:** how to test a voice AI agent. Fan-out: voice agent testing, how many test calls, evaluation metrics, testing tools (Hamming/Cekura/Coval/Roark/Bluejay), pricing, LLM judge, text vs audio, latency pass line.

**Reader:** founder / AI automation agency / engineer about to launch a phone agent (Vapi, Retell, ElevenLabs, LiveKit, Pipecat). Job: know what to test, how many calls is enough, which tool, what it costs.

**What they can do after:** write a 12-scenario test plan with pass rules; compute the number of clean runs that proves a failure-rate target (planner); check what their own results prove; price a test run; pick a tool type.

**SERP (2 Dec, WebSearch):** all vendors (JustCall, Deepgram, TestMu, Murf, Bland, Retell, ElevenLabs, Twilio/Coval, Langfuse/Coval, AssemblyAI, LiveKit). None justifies its test-call count statistically (JustCall 20 → 25–40, Bland 50–100, Retell ~24); latency pass lines conflict (500 ms – 2 s).

**Information gain:** (1) exact-binomial "what N clean calls prove" applied to every published count; (2) runs-needed table + planner + results checker; (3) 11 testing tools priced on own pages 2 Dec; (4) vendor latency pass lines side by side with the human 208 ms gap; (5) τ-Voice text-vs-voice gap; Retell repeat-run example; LLM-judge kappa caveat.

**Visuals:** StatRow (computed), Flow (5 stages), scenario checklist cards, runs-needed table, CallCountFigure BarList, LatencyClaimsFigure BarList (emphasis on human gap), tools table (cards on mobile), planner (client), worked budget.

**Data:** data/voiceAgentTesting.ts (SOURCES, ADVICE, LATENCY_CLAIMS, TOOLS, SCENARIOS, binomial maths, plan()). Research JSON in the run transcript; every vendor URL beside its row.

**Product:** "How Tough Tongue AI does this (our product)": rubric scoring per session + roleplay; no performance claims. CTA utm_campaign=how-to-test-voice-ai-agent.

**Metric:** GSC impressions/position for "how to test voice ai agent", "voice agent testing"; utm clicks. Check 16 Dec, 30 Dec.
