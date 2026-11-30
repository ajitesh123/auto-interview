/**
 * Voice AI latency: every number on /blog/what-is-latency-in-voice-ai-why-conversations-feel-robotic-2026
 * lives here, with its source. All pages opened and quotes re-checked verbatim on 30 Nov 2026.
 * The calculator, the figures and the MDX prose read from this file; nothing is typed twice.
 */

export const CHECKED = '30 Nov 2026'

export const SOURCES = {
  stivers: {
    label: 'Stivers et al., PNAS 2009',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2705608',
  },
  levinson: {
    label: 'Levinson & Torreira, Frontiers in Psychology 2015',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4464110',
  },
  roberts: {
    label: 'Roberts, Torreira & Levinson, Frontiers in Psychology 2015',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4429583',
  },
  kendrick: {
    label: 'Kendrick & Torreira, Discourse Processes 2015',
    url: 'https://eprints.whiterose.ac.uk/116177/1/Kendrick_and_Torreira_2015_.pdf',
  },
  g114: {
    label: 'ITU-T G.114 (05/2003)',
    url: 'https://www.itu.int/dms_pubrec/itu-t/rec/g/T-REC-G.114-200305-I!!SUM-HTM-E.htm',
  },
  twilio: {
    label: 'Twilio, Guide to core latency in AI voice agents (17 Nov 2025)',
    url: 'https://www.twilio.com/en-us/blog/developers/best-practices/guide-core-latency-ai-voice-agents',
  },
  elevenlabs: {
    label: 'ElevenLabs, Voice agent latency optimization (updated 17 Nov 2026)',
    url: 'https://elevenlabs.io/blog/voice-agent-latency-optimization',
  },
  openbench: {
    label: 'OpenBenchmarks Labs, voice-agent-latency (1 Aug 2026)',
    url: 'https://github.com/openbenchmarks-labs/voice-agent-latency',
  },
  retellDocs: {
    label: 'Retell docs, check estimated latency',
    url: 'https://docs.retellai.com/reliability/check-estimated-latency',
  },
  retellLearn: {
    label: 'Retell, Understanding voice AI latency',
    url: 'https://www.retellai.com/learn/understanding-voice-ai-latency-and-its-impact-on-call-experience',
  },
  vapi: {
    label: 'Vapi docs, voice pipeline configuration',
    url: 'https://docs.vapi.ai/customization/voice-pipeline-configuration',
  },
  gemini: {
    label: 'Google, Gemini Live API capabilities',
    url: 'https://ai.google.dev/gemini-api/docs/live-api/capabilities',
  },
  livekit: {
    label: 'LiveKit docs, turn detector',
    url: 'https://docs.livekit.io/agents/logic/turns/turn-detector/',
  },
  deepgramFlux: {
    label: 'Deepgram docs, Flux migration',
    url: 'https://developers.deepgram.com/docs/flux/nova-3-migration',
  },
  deepgramFluxConfig: {
    label: 'Deepgram docs, Flux configuration',
    url: 'https://developers.deepgram.com/docs/flux/configuration',
  },
  deepgramLearn: {
    label: 'Deepgram, Why pauses read as hesitation (7 Sep 2026)',
    url: 'https://deepgram.com/learn/voice-ai-latency-why-pauses-read-as-hesitation',
  },
  pipecat: {
    label: 'Pipecat docs, Smart Turn overview',
    url: 'https://docs.pipecat.ai/api-reference/server/utilities/turn-detection/smart-turn-overview',
  },
  aaS2S: {
    label: 'Artificial Analysis, Speech-to-Speech Index (23 Jun 2026)',
    url: 'https://artificialanalysis.ai/articles/announcing-the-artificial-analysis-speech-to-speech-index',
  },
  fdBench: {
    label: 'Full-Duplex-Bench, arXiv 2503.04721 v3',
    url: 'https://arxiv.org/abs/2503.04721',
  },
  signalwire: {
    label: 'SignalWire, Latency is a sum, not a number (16 Oct 2026)',
    url: 'https://signalwire.com/blog/latency-is-a-sum-not-a-number',
  },
  hamming: {
    label: 'Hamming, Voice AI latency (12 Jan 2026)',
    url: 'https://hamming.ai/blog/voice-ai-latency-whats-fast-whats-slow-how-to-fix-it',
  },
  coval: {
    label: 'Coval, How to measure voice AI latency (9 Nov 2026)',
    url: 'https://www.coval.ai/blog/how-to-measure-voice-ai-latency-the-complete-guide',
  },
  latencyChecker: {
    label: 'SignalWire latency_checker (MIT)',
    url: 'https://github.com/signalwire/latency_checker',
  },
} as const

export type SourceId = keyof typeof SOURCES

/** How long people leave between turns, and when a pause starts to mean something. */
export const HUMAN = {
  meanGap: 208, // ms, 10 languages, Stivers 2009
  modeGap: 0,
  fastest: { lang: 'Japanese', ms: 7 },
  slowest: { lang: 'Danish', ms: 469 },
  languages: 10,
  wordPlanning: 600, // ms to start naming a picture, Levinson & Torreira 2015
  sentencePlanning: 1500, // ms before a simple sentence starts
  longGap: 700, // ms: gaps above this are avoided (Roberts 2015) and predict a 'no' (Kendrick & Torreira 2015)
}

/** ITU-T G.114 one-way delay guidance (network only, not the AI). */
export const G114 = { transparent: 150, planningLimit: 400 }

export type StageId = 'endpoint' | 'stt' | 'llm' | 'tool' | 'tts' | 'network' | 'buffer'

export const STAGES: { id: StageId; label: string; short: string; what: string }[] = [
  {
    id: 'endpoint',
    label: 'End-of-turn wait',
    short: 'Turn wait',
    what: 'Silence the system waits for before deciding you have finished',
  },
  {
    id: 'stt',
    label: 'Speech-to-text final',
    short: 'STT',
    what: 'Time to finish the transcript of your last words',
  },
  {
    id: 'llm',
    label: 'LLM first token',
    short: 'LLM',
    what: 'Time until the model starts writing the reply',
  },
  {
    id: 'tool',
    label: 'Tool or API call',
    short: 'Tool',
    what: 'CRM lookup, calendar check or any call the agent waits on',
  },
  {
    id: 'tts',
    label: 'Text-to-speech first audio',
    short: 'TTS',
    what: 'Time until the voice produces its first sound',
  },
  {
    id: 'network',
    label: 'Network and phone line',
    short: 'Network',
    what: 'Carrier, internet and the hops between your services',
  },
  {
    id: 'buffer',
    label: 'Buffers and platform overhead',
    short: 'Other',
    what: 'Jitter buffer, player buffer, orchestration',
  },
]

export type Budget = Record<StageId, number>

export interface Preset {
  id: string
  label: string
  note: string
  src: SourceId
  budget: Budget
}

/**
 * Twilio publishes STT, LLM, TTS, a platform total (885) and a mouth-to-ear total (1,115).
 * We split the rest as: network = 1,115 - 885 = 230; other = 885 - (350 + 375 + 100) = 60.
 * Twilio's STT row is not split into turn wait and transcription, so turn wait is 0 here.
 */
export const PRESETS: Preset[] = [
  {
    id: 'twilio-target',
    label: 'Twilio target (cascaded)',
    note: 'Twilio’s target column; network and other are the gaps between its two published totals',
    src: 'twilio',
    budget: { endpoint: 0, stt: 350, llm: 375, tool: 0, tts: 100, network: 230, buffer: 60 },
  },
  {
    id: 'el-p50',
    label: 'ElevenLabs example, median',
    note: 'ElevenLabs’ illustrative P50 budget (“illustrative ranges, not guarantees”)',
    src: 'elevenlabs',
    budget: { endpoint: 120, stt: 60, llm: 250, tool: 0, tts: 110, network: 60, buffer: 80 },
  },
  {
    id: 'el-p95',
    label: 'ElevenLabs example, slow turn (P95)',
    note: 'ElevenLabs’ illustrative P95 budget',
    src: 'elevenlabs',
    budget: { endpoint: 280, stt: 150, llm: 600, tool: 0, tts: 220, network: 160, buffer: 150 },
  },
]

/** Default silence waits that sit in front of every reply. Each read on the vendor's own docs. */
export interface TurnDefault {
  id: string
  platform: string
  setting: string
  value: string
  ms: number // the number the calculator uses for 'end-of-turn wait'
  note: string
  src: SourceId
}

export const TURN_DEFAULTS: TurnDefault[] = [
  {
    id: 'vapi-nopunct',
    platform: 'Vapi',
    setting: 'transcriptionEndpointingPlan.onNoPunctuationSeconds',
    value: '1.5 s + 0.4 s',
    ms: 1900,
    note: 'Used when the transcript has no closing punctuation; 0.1 s after punctuation, 0.5 s after a number. waitSeconds (0.4 s) is then added before the agent speaks.',
    src: 'vapi',
  },
  {
    id: 'vapi-punct',
    platform: 'Vapi',
    setting: 'onPunctuationSeconds + startSpeakingPlan.waitSeconds',
    value: '0.1 s + 0.4 s',
    ms: 500,
    note: 'Best case on Vapi defaults: a transcript that ends in punctuation.',
    src: 'vapi',
  },
  {
    id: 'gemini',
    platform: 'Gemini Live API',
    setting: 'silence_duration_ms',
    value: '≈800 ms',
    ms: 800,
    note: '“The server’s internal default is approximately 800ms.” Google suggests 500–800 ms.',
    src: 'gemini',
  },
  {
    id: 'livekit',
    platform: 'LiveKit Agents',
    setting: 'min_delay / max_delay',
    value: '0.5 s to 3.0 s',
    ms: 500,
    note: 'Waits at least 0.5 s and up to 3.0 s; 0.3 s and 2.5 s with the multimodal turn detector.',
    src: 'livekit',
  },
  {
    id: 'flux',
    platform: 'Deepgram Flux',
    setting: 'end of turn at defaults (p50)',
    value: '≈260 ms',
    ms: 260,
    note: 'Median at defaults; eot_timeout_ms forces an end of turn after 5,000 ms of silence.',
    src: 'deepgramFlux',
  },
  {
    id: 'pipecat',
    platform: 'Pipecat + Smart Turn',
    setting: 'VAD stop_secs',
    value: '0.2 s',
    ms: 200,
    note: 'VAD default 0.2 s; Smart Turn’s silence fallback (stop_secs) defaults to 3.0 s.',
    src: 'pipecat',
  },
]

/** Bands the calculator and the page use. Each edge is tied to a source. */
export const BANDS = [
  {
    id: 'natural',
    max: HUMAN.longGap,
    label: 'Inside the human range',
    body: `People leave about ${HUMAN.meanGap} ms between turns on average, and avoid gaps over ${HUMAN.longGap} ms.`,
  },
  {
    id: 'target',
    max: 1000,
    label: 'Meets a 1-second target',
    body: 'Slower than people answer each other, but under the 1,000 ms we suggest aiming for on a real phone call.',
  },
  {
    id: 'noticeable',
    max: 1400,
    label: 'Noticeable, inside Twilio’s upper limit',
    body: 'Longer than people leave each other, but within the 1,400 ms mouth-to-ear upper limit Twilio sets for cascaded agents.',
  },
  {
    id: 'slow',
    max: Infinity,
    label: 'Slow: past Twilio’s upper limit',
    body: 'Callers hear this as hesitation. Independent caller-side medians for five hosted platforms sat between 1,296 and 1,740 ms.',
  },
] as const

export function band(total: number) {
  return BANDS.find((b) => total <= b.max) ?? BANDS[BANDS.length - 1]
}

export function total(b: Budget) {
  return STAGES.reduce((s, st) => s + (b[st.id] || 0), 0)
}

/** What to try first for the stage that costs the most. */
export const FIXES: Record<StageId, string> = {
  endpoint:
    'Lower the silence wait or switch to a model-based turn detector, then test that it does not cut people off mid-thought (numbers, addresses).',
  stt: 'Use a streaming speech-to-text model and act on the end-of-turn event, not a final batch transcript.',
  llm: 'Use a smaller or faster model for the first reply, keep the system prompt short and cached, and stream tokens straight into the voice.',
  tool: 'Say a short acknowledgement while the tool runs, start the call before the turn ends, or prefetch what the caller will likely ask.',
  tts: 'Use a streaming voice built for low latency and send it the first sentence, not the whole reply.',
  network:
    'Run your agent, models and phone numbers in the same region as your callers; avoid extra hops between vendors.',
  buffer:
    'Check jitter and player buffer settings; remove orchestration steps that wait for each other.',
}

/** Caller-side measurement: 550 real phone calls, 2,078 turns, timed from dual-channel recordings. */
export const MEASURED = [
  { name: 'Telnyx', p50: 1296, p95: 1856 },
  { name: 'ElevenLabs', p50: 1424, p95: 1768 },
  { name: 'Bland AI', p50: 1520, p95: 2248 },
  { name: 'Vapi', p50: 1558, p95: 2008 },
  { name: 'Retell AI', p50: 1740, p95: 2259 },
]
export const MEASURED_META = { calls: 550, turns: 2078, generated: '1 Aug 2026' }

/** Speech-to-speech models: average time to first audio, Artificial Analysis (23 Jun 2026). */
export const S2S = [
  { name: 'Deepslate Opal', s: 0.44 },
  { name: 'GPT-Realtime-1.5', s: 0.82 },
  { name: 'Grok Voice Think Fast 1.0', s: 1.25 },
  { name: 'GPT-Realtime-2 (High)', s: 2.33 },
  { name: 'Gemini 3.1 Flash Live Preview (High)', s: 2.98 },
]

/** Full-Duplex-Bench, smooth turn-taking latency (seconds). */
export const FD_BENCH = [
  { name: 'Moshi', s: 0.265 },
  { name: 'dGSLM', s: 0.352 },
  { name: 'Freeze-Omni', s: 0.953 },
  { name: 'Gemini Live', s: 1.301 },
]

export const COUNTS = {
  measuredMinP50: Math.min(...MEASURED.map((m) => m.p50)),
  measuredMaxP50: Math.max(...MEASURED.map((m) => m.p50)),
  measuredMinP95: Math.min(...MEASURED.map((m) => m.p95)),
  measuredMaxP95: Math.max(...MEASURED.map((m) => m.p95)),
  platforms: MEASURED.length,
  turnDefaults: TURN_DEFAULTS.length,
}

export const fmtMs = (n: number) => `${Math.round(n).toLocaleString('en-US')} ms`
