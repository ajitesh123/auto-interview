// Quantization lesson data: llama.cpp quant types, measured quality loss, real GGUF file sizes
// and model architecture for the KV cache. Every number below comes from a page opened on
// Nov 29, 2026 (see QUANT_SOURCES). The lesson text, the chart, the size table and the
// "Will it fit?" calculator all read this one file, so no number is typed twice.

export const QUANT_CHECKED = 'Nov 29, 2026'

export const QUANT_SOURCES = {
  quantize: {
    label: 'llama.cpp: tools/quantize/README.md (Llama-3.1-8B table)',
    url: 'https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md',
  },
  perplexity: {
    label: 'llama.cpp: tools/perplexity/README.md (LLaMA 3 8b scoreboard)',
    url: 'https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md',
  },
  hfGguf: {
    label: 'Hugging Face Hub docs: GGUF',
    url: 'https://huggingface.co/docs/hub/en/gguf',
  },
  ggufSpec: {
    label: 'ggml: GGUF file format spec (docs/gguf.md)',
    url: 'https://github.com/ggerganov/ggml/blob/9c2adc4962a3a5d259f10db2171e0df5c83e4b05/docs/gguf.md',
  },
  llama8b: {
    label: 'bartowski/Meta-Llama-3.1-8B-Instruct-GGUF (Hugging Face)',
    url: 'https://huggingface.co/bartowski/Meta-Llama-3.1-8B-Instruct-GGUF',
  },
  qwen32b: {
    label: 'bartowski/Qwen_Qwen3-32B-GGUF (Hugging Face)',
    url: 'https://huggingface.co/bartowski/Qwen_Qwen3-32B-GGUF',
  },
  llama70b: {
    label: 'bartowski/Llama-3.3-70B-Instruct-GGUF (Hugging Face)',
    url: 'https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF',
  },
  config8b: {
    label: 'Llama 3.1 8B config.json (unsloth mirror of Meta weights)',
    url: 'https://huggingface.co/unsloth/Meta-Llama-3.1-8B/blob/main/config.json',
  },
  config70b: {
    label: 'Llama 3.3 70B config.json (unsloth mirror)',
    url: 'https://huggingface.co/unsloth/Llama-3.3-70B-Instruct-bnb-4bit/raw/main/config.json',
  },
  nvidia: {
    label: 'NVIDIA: Mastering LLM Techniques: Inference Optimization',
    url: 'https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/',
  },
  raschka: {
    label: 'Sebastian Raschka: KV cache calculations',
    url: 'https://sebastianraschka.com/llm-architecture-gallery/kv-cache-calculations/',
  },
  ollamaFaq: {
    label: 'Ollama FAQ: context length and K/V cache quantization',
    url: 'https://docs.ollama.com/faq',
  },
  ollamaCtx: {
    label: 'Ollama docs: context length (defaults by VRAM)',
    url: 'https://docs.ollama.com/context-length',
  },
  ollamaTag: {
    label: 'Ollama library: llama3.1:latest (8.03B, Q4_K_M, 4.9GB)',
    url: 'https://ollama.com/library/llama3.1:latest',
  },
} as const

export type QuantId = 'Q8_0' | 'Q6_K' | 'Q5_K_M' | 'Q4_K_M' | 'IQ4_XS' | 'Q3_K_M' | 'Q2_K'

export interface QuantType {
  id: QuantId
  /** bits per weight on Llama-3.1-8B, llama.cpp quantize README */
  bpw: number
  /** file size on Llama-3.1-8B in GiB, same table */
  sizeGiB: number
  /** perplexity rise vs F16 on Llama 3 8B (llama.cpp perplexity scoreboard) */
  dPpl: number
  /** true when the scoreboard row used an importance matrix */
  imatrix: boolean
  /** bartowski's description on the Llama 3.1 8B card, verbatim */
  card: string
}

/** Base perplexity of Llama 3 8B at F16 on the llama.cpp scoreboard. */
export const F16_PPL = 6.23316
export const F16_BPW = 16.0005
export const F16_GIB_8B = 14.96

export const QUANTS: QuantType[] = [
  {
    id: 'Q8_0',
    bpw: 8.5008,
    sizeGiB: 7.95,
    dPpl: 0.00265,
    imatrix: false,
    card: 'Extremely high quality, generally unneeded but max available quant.',
  },
  {
    id: 'Q6_K',
    bpw: 6.5633,
    sizeGiB: 6.14,
    dPpl: 0.021748,
    imatrix: false,
    card: 'Very high quality, near perfect, recommended.',
  },
  {
    id: 'Q5_K_M',
    bpw: 5.7036,
    sizeGiB: 5.33,
    dPpl: 0.056974,
    imatrix: false,
    card: 'High quality, recommended.',
  },
  {
    id: 'Q4_K_M',
    bpw: 4.8944,
    sizeGiB: 4.58,
    dPpl: 0.175482,
    imatrix: false,
    card: 'Good quality, default size for must use cases, recommended.',
  },
  {
    id: 'IQ4_XS',
    bpw: 4.4597,
    sizeGiB: 4.17,
    dPpl: 0.228071,
    imatrix: true,
    card: 'Decent quality, smaller than Q4_K_S with similar performance, recommended.',
  },
  {
    id: 'Q3_K_M',
    bpw: 3.996,
    sizeGiB: 3.74,
    dPpl: 0.656864,
    imatrix: false,
    card: 'Low quality.',
  },
  {
    id: 'Q2_K',
    bpw: 3.1593,
    sizeGiB: 2.95,
    dPpl: 3.519934,
    imatrix: false,
    card: 'Very low quality but surprisingly usable.',
  },
]

/** Q4_K_M with an importance matrix (WT 10m) on the same scoreboard. */
export const Q4KM_IMATRIX_DPPL = 0.151303
/** Q3_K_M with an importance matrix (WT 10m), same scoreboard. */
export const Q3KM_IMATRIX_DPPL = 0.502622
/** Q2_K perplexity without / with an importance matrix (WT 10m). */
export const Q2K_PPL = { none: 9.751568, imatrix: 8.647825 }

/** Perplexity rise in percent of the F16 perplexity, 1 decimal (2 under 1%). */
export function pplRisePct(dPpl: number): number {
  const p = (dPpl / F16_PPL) * 100
  return p < 1 ? Math.round(p * 100) / 100 : Math.round(p * 10) / 10
}

export interface GgufModel {
  id: string
  name: string
  /** parameters in billions */
  paramsB: number
  paramsNote: string
  /** null when we could not open config.json: such models appear in the size table only */
  arch: { layers: number; kvHeads: number; headDim: number } | null
  archSource?: { label: string; url: string }
  /** real GGUF file sizes in GB, as shown on the Hugging Face card */
  sizesGB: Record<QuantId, number>
  full: { label: string; gb: number }
  source: { label: string; url: string }
}

export const GGUF_MODELS: GgufModel[] = [
  {
    id: 'llama-3.1-8b',
    name: 'Llama 3.1 8B Instruct',
    paramsB: 8.03,
    paramsNote: '8.03B (Ollama library page)',
    arch: { layers: 32, kvHeads: 8, headDim: 128 },
    archSource: QUANT_SOURCES.config8b,
    sizesGB: {
      Q8_0: 8.54,
      Q6_K: 6.6,
      Q5_K_M: 5.73,
      Q4_K_M: 4.92,
      IQ4_XS: 4.45,
      Q3_K_M: 4.02,
      Q2_K: 3.18,
    },
    full: { label: 'F32', gb: 32.13 },
    source: QUANT_SOURCES.llama8b,
  },
  {
    id: 'qwen3-32b',
    name: 'Qwen3 32B',
    paramsB: 32.8,
    paramsNote: '32.8B (Qwen model card)',
    arch: null,
    sizesGB: {
      Q8_0: 34.82,
      Q6_K: 26.88,
      Q5_K_M: 23.21,
      Q4_K_M: 19.76,
      IQ4_XS: 17.69,
      Q3_K_M: 15.97,
      Q2_K: 12.34,
    },
    full: { label: 'BF16', gb: 65.53 },
    source: QUANT_SOURCES.qwen32b,
  },
  {
    id: 'llama-3.3-70b',
    name: 'Llama 3.3 70B Instruct',
    paramsB: 70.6,
    paramsNote: '70.6B (Ollama library page)',
    arch: { layers: 80, kvHeads: 8, headDim: 128 },
    archSource: QUANT_SOURCES.config70b,
    sizesGB: {
      Q8_0: 74.98,
      Q6_K: 57.89,
      Q5_K_M: 49.95,
      Q4_K_M: 42.52,
      IQ4_XS: 37.9,
      Q3_K_M: 34.27,
      Q2_K: 26.38,
    },
    full: { label: 'F16', gb: 141.12 },
    source: QUANT_SOURCES.llama70b,
  },
]

/** KV cache element size. f16 = 2 bytes; Ollama: q8_0 "approximately 1/2", q4_0 "approximately 1/4". */
export const KV_TYPES = [
  { id: 'f16', label: 'f16 (default)', bytes: 2 },
  { id: 'q8_0', label: 'q8_0 (~½)', bytes: 1 },
  { id: 'q4_0', label: 'q4_0 (~¼)', bytes: 0.5 },
] as const
export type KvTypeId = (typeof KV_TYPES)[number]['id']

/** Context presets. Ollama's default depends on VRAM: 4K under 24 GiB, 32K for 24-48 GiB, 256K at 48 GiB+ (docs.ollama.com/context-length). */
export const CONTEXTS = [4096, 8192, 32768, 131072] as const

/** Leave 1–2 GB free: bartowski's rule, "a file size 1-2GB smaller than your GPU's total VRAM". */
export const HEADROOM_GB = 2

/** Operating systems and GPU makers report memory in GiB; file sizes are GB (10^9 bytes). */
export const GIB = 1.073741824

const r2 = (n: number) => Math.round(n * 100) / 100

/** Weights in GB (10^9 bytes) from parameters and bits per weight. */
export function weightsFromParams(paramsB: number, bpw: number): number {
  return r2((paramsB * bpw) / 8)
}

/** KV cache in GB: 2 (K and V) × layers × KV heads × head dim × bytes × tokens. */
export function kvCacheGB(
  arch: { layers: number; kvHeads: number; headDim: number },
  tokens: number,
  bytes: number
): number {
  return r2((2 * arch.layers * arch.kvHeads * arch.headDim * bytes * tokens) / 1e9)
}

export type Verdict = 'fits' | 'tight' | 'no'

export interface FitResult {
  weights: number
  kv: number
  total: number
  left: number
  verdict: Verdict
}

export function fit(weights: number, kv: number, memGB: number): FitResult {
  const total = r2(weights + kv)
  const left = r2(memGB - total)
  const verdict: Verdict = left >= HEADROOM_GB ? 'fits' : left >= 0 ? 'tight' : 'no'
  return { weights, kv, total, left, verdict }
}

/** The biggest-quality quant that fits with headroom, for a preset model. */
export function bestQuant(
  model: GgufModel,
  tokens: number,
  kvBytes: number,
  memGB: number
): QuantId | null {
  if (!model.arch) return null
  const kv = kvCacheGB(model.arch, tokens, kvBytes)
  for (const q of QUANTS) {
    if (fit(model.sizesGB[q.id], kv, memGB).verdict === 'fits') return q.id
  }
  return null
}

export const getModel = (id: string) => GGUF_MODELS.find((m) => m.id === id)
