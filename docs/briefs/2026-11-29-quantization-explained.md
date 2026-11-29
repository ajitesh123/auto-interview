# Brief: /learn-ai/quantization-explained (Part 2, learning run, Nov 29 2026)

**Keyword family:** what is quantization llm · q4_k_m vs q5_k_m · gguf explained · how much vram do I need for 70b · kv cache size.

**Why this page:** Learn AI ranks. Our run-llm-locally and mixture-of-experts lessons touch quantization in one paragraph and give a weights-only formula. The top results (IBM Jul 2024, Modal Sep 2024, DataCamp Jun 2026) have no measured quality table, no per-context KV cache maths and no calculator that uses real GGUF file sizes. The forum questions ("what are the rough VRAM requirements", "is Q2 usable", "Q5 variants differences") are unanswered or answered by guesses.

**After the page the reader can:** decode a GGUF file name (Q4_K_M, IQ4_XS, Q8_0); say how much quality each level loses on a measured benchmark; work out weights + KV cache memory for any model from its config.json; pick the right file for their own RAM/VRAM and context length before downloading.

**Original assets**

1. Quality-loss chart: perplexity rise vs F16 per quant type, Llama 3 8B, from llama.cpp's own perplexity scoreboard (tools/perplexity/README.md).
2. "Will it fit?" calculator (no AI): real Hugging Face GGUF file sizes (bartowski repos) for Llama 3.1 8B and Llama 3.3 70B, architecture from config.json (layers, KV heads, head dim), KV cache = 2 × layers × KV heads × head dim × bytes × tokens (NVIDIA; Raschka GQA form), KV cache type from Ollama FAQ, Ollama default 4,096 context; custom mode for any model.
3. Real file-size table: 3 models × 7 quant types (8B, 32B, 70B) from Hugging Face, with llama.cpp bits per weight.
4. Worked workflow: Llama 3.3 70B on 48 GB at 8K vs 32K context, with the q8_0 KV-cache fix. Numbers computed by the engine.

**Sources:** llama.cpp quantize + perplexity READMEs and server README; llama-quantize man page; ggml GGUF spec; Hugging Face GGUF docs; bartowski GGUF model cards; Meta/unsloth config.json; NVIDIA inference optimization blog; Raschka KV cache calculations; Ollama FAQ + library tags; LM Studio docs; OpenAI gpt-oss post; GPTQ and QLoRA abstracts. All opened Nov 29 2026.

**CTA:** MockInterviewButton near top (template), MockInterviewCTA at end (template). Related: /ai-engineer, run-llm-locally, mixture-of-experts.

**Metric:** GSC impressions/clicks for /learn-ai/quantization-explained and queries containing "q4_k_m", "gguf", "vram"; check back 13 Dec 2026.
