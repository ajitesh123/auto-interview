import type { Lesson } from '../types'
import {
  F16_GIB_8B,
  GGUF_MODELS,
  Q2K_PPL,
  Q4KM_IMATRIX_DPPL,
  QUANTS,
  QUANT_CHECKED,
  QUANT_SOURCES as S,
  GIB,
  Q3KM_IMATRIX_DPPL,
  fit,
  kvCacheGB,
  pplRisePct,
} from '../quantization'

// Sources opened Nov 29, 2026: llama.cpp quantize, perplexity and server READMEs; llama-quantize
// man page (Debian); ggml GGUF spec; Hugging Face GGUF docs; bartowski GGUF cards (Llama 3.1 8B,
// Qwen3 32B, Llama 3.3 70B); config.json for Llama 3.1 8B and 3.3 70B (unsloth mirrors); NVIDIA
// inference-optimization blog; Sebastian Raschka KV cache calculations; Ollama FAQ and library
// page; LM Studio docs; OpenAI gpt-oss post; GPTQ (arXiv 2210.17323) and QLoRA (arXiv 2305.14314).
// Every number in this lesson is imported from data/learnAi/quantization.ts or computed from it.
// Videos: titles and channels confirmed on the YouTube watch pages on Nov 29, 2026.

const q = (id: string) => QUANTS.find((x) => x.id === id)!
const m8 = GGUF_MODELS.find((m) => m.id === 'llama-3.1-8b')!
const m70 = GGUF_MODELS.find((m) => m.id === 'llama-3.3-70b')!
const pct = (id: string) => pplRisePct(q(id).dPpl)

const kv8 = (t: number) => kvCacheGB(m8.arch!, t, 2)
const kv70 = (t: number, b = 2) => kvCacheGB(m70.arch!, t, b)
// 48 GiB as the system reports it = 51.54 GB in file-size units.
const MEM = 48 * GIB
const a = fit(m70.sizesGB.Q4_K_M, kv70(8192), MEM)
const b = fit(m70.sizesGB.Q4_K_M, kv70(32768), MEM)
const c = fit(m70.sizesGB.IQ4_XS, kv70(32768), MEM)
const d = fit(m70.sizesGB.Q4_K_M, kv70(32768, 1), MEM)
const q4im = pplRisePct(Q4KM_IMATRIX_DPPL)

const n = (x: number) => x.toLocaleString('en-US', { maximumFractionDigits: 2 })

export const lesson: Lesson = {
  slug: 'quantization-explained',
  track: 'build',
  order: 30,
  title: 'Quantization: GGUF, Q4_K_M and memory',
  metaTitle: 'LLM Quantization Explained: GGUF, Q4_K_M and VRAM',
  metaDescription:
    'What Q8_0, Q4_K_M and IQ4_XS mean, how much quality each loses (llama.cpp data), and a calculator for weights plus KV cache memory before you download a model.',
  h1: 'Quantization explained: what Q4_K_M means and how much memory a local model really needs',
  tldr: `Quantization stores a model's numbers with fewer bits, so the file shrinks: Llama 3.1 8B is about 16 GB at 16-bit and a ${m8.sizesGB.Q4_K_M} GB file as Q4_K_M. On llama.cpp's own test, Q4_K_M raised perplexity by ${pct('Q4_K_M')}% and Q2_K by ${pct('Q2_K')}%, so 4-bit to 6-bit is the safe zone. To know if a model fits, add the file size and the KV cache, which grows with context: ${n(kv8(131072))} GB for Llama 3.1 8B at 128K tokens.`,
  minutes: 16,
  level: 'Intermediate',
  steps: [
    {
      heading: 'What is quantization?',
      body: [
        'A model is billions of numbers (weights). Training usually stores each one in 16 bits. Quantization stores them in fewer bits, such as 8, 5 or 4, so the file gets smaller and usually faster. llama.cpp describes it as reducing “the precision of model weights”, which “shrinks the model’s size and can speed up inference.”',
        'The size rule is simple: parameters × bits per weight ÷ 8 = bytes. Real 4-bit files are a bit more than 4 bits per weight, because they also store small scale numbers and keep some tensors at higher precision. That is why Q4_K_M is 4.89 bits per weight, not 4.',
        'The catch is some lost accuracy. llama.cpp measures it with perplexity (how surprised the model is by real text) and KL divergence (how far its answers drift from the 16-bit model). Step 3 shows the numbers.',
      ],
      example: {
        label: 'Llama 3.1 8B (llama.cpp quantize table)',
        text: `F16     16.00 bits  ${F16_GIB_8B} GiB
Q8_0     ${q('Q8_0').bpw.toFixed(2)} bits   ${q('Q8_0').sizeGiB} GiB
Q6_K     ${q('Q6_K').bpw.toFixed(2)} bits   ${q('Q6_K').sizeGiB} GiB
Q4_K_M   ${q('Q4_K_M').bpw.toFixed(2)} bits   ${q('Q4_K_M').sizeGiB} GiB
Q2_K     ${q('Q2_K').bpw.toFixed(2)} bits   ${q('Q2_K').sizeGiB} GiB
Check: 8.03B × 4.89 ÷ 8 ≈ 4.9 GB
(1 GiB = 1.074 GB)`,
        code: true,
      },
      keyIdea:
        'File size ≈ parameters × bits per weight ÷ 8. Fewer bits, smaller file, a little less accuracy.',
    },
    {
      heading: 'How to read a GGUF file name: Q4_K_M, IQ4_XS, Q8_0',
      body: [
        'Most local models come as GGUF files. The GGUF spec calls it a binary format “designed for fast loading and saving of models”, with everything needed to load the model in one file. Hugging Face adds that it “encodes both the tensors and a standardized set of metadata”, so the file carries the architecture, the tokenizer and the quant type.',
        'The name tells you the quant. Q4 means about 4 bits per weight. K marks the newer k-quants, which pack weights in super-blocks with their own scales (Hugging Face: “Super-blocks with 8 blocks, each block has 32 weights” for Q4_K). The last letter is the mix: llama.cpp’s tool lists Q4_K as an “alias for Q4_K_M”, and the S and M versions differ in how many tensors keep extra bits, which you can see in bits per weight (Q4_K_S 4.67, Q4_K_M 4.89).',
        'IQ types (IQ4_XS, IQ2_M) are i-quants: smaller for similar quality. bartowski, who publishes many popular GGUF files, says to look at I-quants below Q4 on Nvidia or AMD GPUs, and notes they run slower than K-quants on CPU and Apple Metal. Names ending in _0 (Q4_0, Q8_0) are the older simple type, which Hugging Face calls legacy; bartowski still ships Q8_0 as the near-lossless option.',
      ],
      example: {
        label: 'Decode the name',
        text: `Llama-3.1-8B-Instruct-Q4_K_M.gguf
                       │ │ └ M = medium mix
                       │ └── K = k-quant (super-blocks)
                       └──── 4 ≈ 4-bit weights
IQ4_XS = i-quant, 4-bit, extra small
Q8_0   = 8-bit, simple blocks of 32`,
        code: true,
      },
      keyIdea:
        'If you do not want to think about it, bartowski’s advice is to “grab one of the K-quants”. Q4_K_M is the usual default.',
    },
    {
      heading: 'How much quality do you lose at each level?',
      body: [
        `llama.cpp publishes a scoreboard for Llama 3 8B, measured against the 16-bit model on the same text. Down to Q5_K_M the change is under 1%. Q4_K_M adds ${pct('Q4_K_M')}% to perplexity, Q3_K_M ${pct('Q3_K_M')}%, and Q2_K jumps ${pct('Q2_K')}%. The drop is a cliff, not a slope: it stays small until about 4 bits, then falls fast.`,
        `An importance matrix (imatrix) helps: quantizers run sample text through the model first to learn which weights matter most. On the same scoreboard, Q4_K_M with an imatrix adds ${pplRisePct(Q4KM_IMATRIX_DPPL)}% instead of ${pct('Q4_K_M')}%, and Q2_K's perplexity falls from ${Q2K_PPL.none.toFixed(2)} to ${Q2K_PPL.imatrix.toFixed(2)}. Many GGUF uploads say “imatrix” in the description.`,
        'Some models lose more than others. The same README compares Llama 2 7B and Llama 3 8B: at Q2_K, Llama 3’s mean perplexity ratio was 1.56 against Llama 2’s 1.11. Newer models trained on more data seem to lose more at low bits, so treat Q2 as a last resort.',
      ],
      visual: {
        kind: 'bars',
        label: 'Llama 3 8B · llama.cpp perplexity scoreboard',
        title: `Q4_K_M costs ${pct('Q4_K_M')}% in perplexity; below 4 bits the loss climbs fast`,
        rows: QUANTS.filter((x) => x.id !== 'Q2_K').map((x) => ({
          label: x.id,
          value: pplRisePct(x.dPpl),
          display: `+${pplRisePct(x.dPpl)}%`,
          note: x.imatrix ? 'with imatrix' : undefined,
          highlight: x.id === 'Q4_K_M',
        })),
        format: { suffix: '%', decimals: 2 },
        sort: false,
        note: `Perplexity rise vs the 16-bit reference (F16 perplexity 6.23), lower is better. Q2_K is off this scale at +${pct('Q2_K')}%. IQ4_XS row used an importance matrix; the others did not. Measured on CUDA, RTX 4090.`,
        source: [S.perplexity],
        updated: QUANT_CHECKED,
      },
      keyIdea:
        'Q6_K and Q5_K_M are near-lossless. Q4_K_M is the sweet spot. Go below Q4 only when nothing else fits.',
    },
    {
      heading: 'The memory people forget: the KV cache',
      body: [
        'The file size is not the whole bill. While it reads your prompt and writes its answer, the model keeps keys and values for every token in a KV cache. It grows with context length. NVIDIA gives the formula as 2 × layers × heads × head size × bytes per number, per token; newer models share KV heads (grouped-query attention), so you use num_key_value_heads from config.json.',
        `Llama 3.1 8B has 32 layers, 8 KV heads and a head size of 128. At 16-bit that is 131,072 bytes per token: ${n(kv8(4096))} GB at 4K tokens, ${n(kv8(32768))} GB at 32K and ${n(kv8(131072))} GB at its full 128K context, more than three times the Q4_K_M file itself.`,
        'Two settings control it. Ollama picks a default context from your VRAM: 4K under 24 GiB, 32K from 24 to 48 GiB, and 256K at 48 GiB or more. OLLAMA_CONTEXT_LENGTH overrides it, so set it yourself on a big machine. And the cache itself can be quantized: Ollama’s q8_0 uses “approximately 1/2 the memory of f16 with a very small loss in precision” and q4_0 about 1/4, with Flash Attention on. llama.cpp has the same through --cache-type-k and --cache-type-v.',
      ],
      example: {
        label: 'KV cache, Llama 3.1 8B, f16',
        text: `per token: 2 × 32 × 8 × 128 × 2 bytes
         = 131,072 bytes
  4,096 tokens → ${n(kv8(4096))} GB
 32,768 tokens → ${n(kv8(32768))} GB
131,072 tokens → ${n(kv8(131072))} GB
Q4_K_M file    → ${m8.sizesGB.Q4_K_M} GB`,
        code: true,
      },
      keyIdea: 'Memory needed = file size + KV cache. Long context can cost more than the model.',
    },
    {
      heading: 'Pick the right file for your machine',
      body: [
        `Put it together and you can choose a file before a 40 GB download. bartowski’s rule of thumb is a file “1-2GB smaller than your GPU's total VRAM”; add RAM too if you accept slower speed. On a Mac, memory is shared, so leave room for the system.`,
        `Here is a worked case with real file sizes. Llama 3.3 70B on 48 GiB of GPU memory (${n(MEM)} GB in file-size units, because systems count in GiB): at 8K context the Q4_K_M file fits; at 32K the KV cache grows to ${n(kv70(32768))} GB and it no longer does. You can drop to a smaller file, or keep Q4_K_M and halve the cache.`,
      ],
      workflow: {
        title: 'Worked workflow: Llama 3.3 70B on 48 GiB',
        input: `48 GiB of GPU memory (${n(MEM)} GB, the unit file sizes use). Model: Llama 3.3 70B (80 layers, 8 KV heads, head size 128). You want 32K context for long documents.`,
        steps: [
          {
            title: 'Start at Q4_K_M, 8K context',
            detail: `File ${m70.sizesGB.Q4_K_M} GB + KV ${n(kv70(8192))} GB = ${n(a.total)} GB. ${n(a.left)} GB left: fits.`,
          },
          {
            title: 'Raise context to 32K',
            detail: `KV cache grows to ${n(kv70(32768))} GB. Total ${n(b.total)} GB: ${n(-b.left)} GB short.`,
          },
          {
            title: 'Option A: a smaller file',
            detail: `IQ4_XS (${m70.sizesGB.IQ4_XS} GB) + ${n(kv70(32768))} GB = ${n(c.total)} GB, ${n(c.left)} GB left. Fits, at +${pct('IQ4_XS')}% perplexity on llama.cpp's 8B test (Q3_K_M would be +${pplRisePct(Q3KM_IMATRIX_DPPL)}%).`,
          },
          {
            title: 'Option B: quantize the KV cache',
            detail: `Q4_K_M (${m70.sizesGB.Q4_K_M} GB) + q8_0 KV ${n(kv70(32768, 1))} GB = ${n(d.total)} GB, ${n(d.left)} GB left. Keeps Q4_K_M. Ollama turns Flash Attention on by itself where supported, which q8_0 needs.`,
            code: 'OLLAMA_KV_CACHE_TYPE=q8_0 \\\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve',
          },
        ],
        output: `Choose option B: Q4_K_M with a q8_0 KV cache at 32K uses ${n(d.total)} GB of ${n(MEM)} GB and keeps the better file (+${q4im}% perplexity vs +${pct('IQ4_XS')}% for IQ4_XS on the 8B test, both with an importance matrix like bartowski's files). The q8_0 cache itself costs "a very small loss in precision", per Ollama.`,
      },
      keyIdea: 'Pick context length first, then the biggest quant that leaves 2 GB free.',
    },
  ],
  keyTerms: [
    {
      term: 'Quantization',
      meaning:
        'Storing model weights with fewer bits (8, 5, 4…) to make the file smaller and faster, with some loss of accuracy.',
    },
    {
      term: 'GGUF',
      meaning:
        'The single-file model format used by llama.cpp, Ollama and LM Studio. It holds the weights and the metadata needed to run them.',
    },
    {
      term: 'K-quant (Q4_K_M)',
      meaning:
        'llama.cpp quant types that store weights in super-blocks with their own scales. S, M and L are smaller or larger mixes.',
    },
    {
      term: 'Bits per weight (bpw)',
      meaning:
        'The real average storage per weight, including scales. Q4_K_M is about 4.89 bpw on Llama 3.1 8B.',
    },
    {
      term: 'Perplexity',
      meaning:
        'How surprised a model is by real text. Lower is better; the rise versus the 16-bit model shows quantization loss.',
    },
    {
      term: 'KV cache',
      meaning:
        'Memory that holds keys and values for every token in the context. It grows with context length and adds to the file size.',
    },
  ],
  videos: [
    {
      youtubeId: 'K75j8MkwgJ0',
      title: 'Optimize Your AI - Quantization Explained',
      channel: 'Matt Williams',
      why: 'Walks through what the Q numbers in a model name mean and how to pick one when you run models with Ollama. Good if you already run models locally.',
    },
    {
      youtubeId: 'jUIjgp4puvw',
      title: 'LLM Quantization Explained',
      channel: 'KodeKloud',
      why: 'A short, visual explanation of why fewer bits shrink a model and what you trade for it. Watch first if the idea is new.',
    },
  ],
  tryIt: {
    title: 'Pick a model file for your own machine (10 minutes)',
    steps: [
      'Find your memory: Windows Task Manager → Performance (GPU memory and RAM); Mac: Apple menu → About This Mac.',
      'In the calculator above, choose Llama 3.1 8B, type your memory, and keep 4K context. Note the best file it suggests.',
      'Switch context to 32K and 128K. Watch the KV cache bar grow and the suggestion change.',
      'Pick Custom, open the config.json of a model you are curious about on Hugging Face, and copy num_hidden_layers, num_key_value_heads and head_dim.',
      'Write one line you could say in an interview: “At Q4_K_M it is X GB, plus Y GB of KV cache at Z tokens, so it needs about N GB.”',
    ],
    link: {
      label: 'Read llama.cpp’s quantize README',
      url: S.quantize.url,
    },
  },
  check: [
    {
      q: 'A 70B model is offered as Q8_0, Q4_K_M and Q2_K. Your setup has 48 GB. Which is the sensible first try for short chats?',
      options: ['Q8_0, for maximum quality', 'Q4_K_M', 'Q2_K, to be safe', 'The F16 original'],
      answer: 1,
      why: `Q4_K_M is ${m70.sizesGB.Q4_K_M} GB and fits with room for a short context. Q8_0 (${m70.sizesGB.Q8_0} GB) is too big, and Q2_K loses far more quality (+${pct('Q2_K')}% perplexity on the 8B test).`,
    },
    {
      q: 'What does the M in Q4_K_M stand for?',
      options: [
        'Mac-only build',
        'The medium mix: how many tensors keep extra bits',
        'Multilingual tokenizer',
        'Mixture of experts',
      ],
      answer: 1,
      why: 'S, M and L are mixes of the same k-quant. Q4_K_M keeps more tensors at higher precision than Q4_K_S, so it is a little bigger (4.89 vs 4.67 bits per weight).',
    },
    {
      q: 'Your 8B model fits easily at 4K context but fails to load at 128K. Why?',
      options: [
        'The file gets bigger with longer prompts',
        'The KV cache grows with context: about 17 GB at 128K for Llama 3.1 8B at f16',
        'Long context switches the model to F16',
        'GGUF files cannot hold more than 32K tokens',
      ],
      answer: 1,
      why: `The KV cache stores keys and values for every token. For Llama 3.1 8B it is ${n(kv8(4096))} GB at 4K and ${n(kv8(131072))} GB at 128K, on top of the file.`,
    },
  ],
  sources: [
    S.quantize,
    S.perplexity,
    {
      label: 'llama-quantize man page (Debian): quant types with size and perplexity',
      url: 'https://dyn.manpages.debian.org/testing/llama.cpp-tools/llama-quantize.1.en.html',
    },
    S.ggufSpec,
    S.hfGguf,
    S.llama8b,
    S.qwen32b,
    S.llama70b,
    S.config8b,
    S.config70b,
    S.nvidia,
    S.raschka,
    S.ollamaFaq,
    S.ollamaCtx,
    S.ollamaTag,
    {
      label: 'llama.cpp server README: --cache-type-k / --cache-type-v',
      url: 'https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md',
    },
    {
      label: 'LM Studio docs: download a model (quantization)',
      url: 'https://lmstudio.ai/docs/basics/download-model',
    },
    {
      label: 'OpenAI: Introducing gpt-oss (MXFP4)',
      url: 'https://openai.com/index/introducing-gpt-oss/',
    },
    {
      label: 'Frantar et al. (2022): GPTQ, arXiv 2210.17323',
      url: 'https://arxiv.org/abs/2210.17323',
    },
    {
      label: 'Dettmers et al. (2023): QLoRA, arXiv 2305.14314',
      url: 'https://arxiv.org/abs/2305.14314',
    },
  ],
  faqs: [
    {
      q: 'Is Q4_K_M good enough?',
      a: `For most local use, yes. On llama.cpp's Llama 3 8B test it raised perplexity by ${pct('Q4_K_M')}% over the 16-bit model, while Q5_K_M was ${pct('Q5_K_M')}% and Q6_K ${pct('Q6_K')}%. If you have room, Q5_K_M or Q6_K is closer to the original; below Q4 the loss rises fast (Q3_K_M ${pct('Q3_K_M')}%).`,
    },
    {
      q: 'How much VRAM do I need for a 70B model?',
      a: `The Llama 3.3 70B Q4_K_M file is ${m70.sizesGB.Q4_K_M} GB, Q8_0 is ${m70.sizesGB.Q8_0} GB and Q2_K is ${m70.sizesGB.Q2_K} GB. Add the KV cache: ${n(kv70(4096))} GB at 4K tokens and ${n(kv70(32768))} GB at 32K (f16). So plan for about 48 GB for Q4_K_M with a modest context, or split the model between GPU and RAM and accept slower output.`,
    },
    {
      q: 'Is it better to run a big model at Q2 or a smaller model at Q4?',
      a: `Usually the smaller model at Q4 or higher. llama.cpp's scoreboard shows Q2_K adding ${pct('Q2_K')}% perplexity on Llama 3 8B, and its README notes Llama 3 lost more than Llama 2 at Q2_K. If you must go below Q4, test both on your own task.`,
    },
  ],
  widget: 'quant-fit-calculator',
  related: [
    { label: 'Open models: run an LLM on your laptop', href: '/learn-ai/run-llm-locally' },
    {
      label: 'Mixture of experts: total vs active parameters',
      href: '/learn-ai/mixture-of-experts',
    },
    { label: 'Tokens and the context window', href: '/learn-ai/tokens-and-context-window' },
    { label: 'AI Engineer interview prep', href: '/ai-engineer' },
  ],
  fromTheSource: [
    {
      who: 'Elias Frantar, Dan Alistarh and team',
      role: 'Authors of GPTQ, an early method for quantizing very large GPT models after training',
      work: 'GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers (2022)',
      url: 'https://arxiv.org/abs/2210.17323',
      idea: 'They showed a model can be squeezed after training, with no retraining, “down to 3 or 4 bits per weight, with negligible accuracy degradation”, and ran a 175-billion-parameter model on a single GPU.',
      breakdown: [
        'Post-training: you take finished weights and round them smartly, using a little sample data',
        'It is one-shot and fast: about four GPU hours for a 175B model, by the paper’s count',
        '3–4 bits was the point where quality stayed close to the original',
      ],
      use: 'This is why 4-bit downloads are the default today. GPTQ and AWQ files, and the Q4_K_M-style types inside GGUF files, are all post-training quantizations of the same original model.',
    },
    {
      who: 'Tim Dettmers and team',
      role: 'Authors of QLoRA, the method most people use to fine-tune open models on one GPU',
      work: 'QLoRA: Efficient Finetuning of Quantized LLMs (2023)',
      url: 'https://arxiv.org/abs/2305.14314',
      idea: 'They introduced 4-bit NormalFloat (NF4), built for the bell-curve shape of model weights, and fine-tuned “a 65B parameter model on a single 48GB GPU” while keeping 16-bit fine-tuning quality.',
      breakdown: [
        'Weights cluster near zero, so NF4 spends its 16 levels where the weights actually are',
        'The base model stays frozen at 4-bit; small adapter layers are trained on top',
        'Quantization is not only for running models: it made fine-tuning big models affordable',
      ],
      use: 'If you fine-tune an open model on one GPU, you will likely load it in 4-bit NF4 with QLoRA. For running it, you will usually convert the result to GGUF.',
    },
  ],
}
