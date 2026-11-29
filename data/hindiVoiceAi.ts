/**
 * Voice AI for Hindi and Indian languages: languages, prices, hosting, accuracy.
 * Every vendor fact was read on the vendor's own page on 29 Nov 2026 (prices re-checked the same
 * day). Accuracy figures come from published benchmarks, not vendors' marketing pages.
 * One source feeds the page's tables, the charts, the worked example and the picker.
 * No AI, no keys: plain functions.
 */

export const CHECKED = '29 Nov 2026'

/** USD→INR used for dollar prices. RBI reference rate for 19 Nov 2026 (MSEI archive). Editable in the picker. */
export const FX_DEFAULT = 93.35

export type SourceId =
  | 'sarvamPrice'
  | 'sarvamAgents'
  | 'sarvamApi'
  | 'bolna'
  | 'bolnaLlms'
  | 'smallest'
  | 'smallestDocs'
  | 'retell'
  | 'retellLang'
  | 'eleven'
  | 'elevenModels'
  | 'elevenIndia'
  | 'plivo'
  | 'plivoKoyal'
  | 'bland'
  | 'cartesia'
  | 'cartesiaPrice'
  | 'cartesiaPhone'
  | 'vapi'
  | 'synthflow'
  | 'synthflowLang'
  | 'gnani'
  | 'squadstack'
  | 'exotel'
  | 'ozonetel'
  | 'deepgram'
  | 'deepgramLang'
  | 'google'
  | 'azure'
  | 'voiceOfIndia'
  | 'bridge'
  | 'vistaar'
  | 'indicVoices'
  | 'census'
  | 'traiSubs'
  | 'trai119'
  | 'rbi'
  | 'ttai'

export const SOURCES: Record<SourceId, { label: string; url: string }> = {
  sarvamPrice: {
    label: 'Sarvam Voice Agents pricing',
    url: 'https://docs.sarvam.ai/voice-agents/pricing',
  },
  sarvamAgents: {
    label: 'Sarvam Voice Agents overview',
    url: 'https://docs.sarvam.ai/voice-agents/overview',
  },
  sarvamApi: { label: 'Sarvam API pricing', url: 'https://www.sarvam.ai/api-pricing' },
  bolna: { label: 'Bolna pricing', url: 'https://www.bolna.ai/pricing' },
  bolnaLlms: { label: 'Bolna llms.txt', url: 'https://www.bolna.ai/llms.txt' },
  smallest: { label: 'Smallest.ai Atoms pricing', url: 'https://smallest.ai/pricing/agents' },
  smallestDocs: {
    label: 'Smallest.ai Lightning languages',
    url: 'https://docs.smallest.ai/models/documentation/text-to-speech-lightning/overview',
  },
  retell: { label: 'Retell AI pricing', url: 'https://www.retellai.com/pricing' },
  retellLang: {
    label: 'Retell AI language support',
    url: 'https://docs.retellai.com/build/language-support',
  },
  eleven: { label: 'ElevenLabs Agents pricing', url: 'https://elevenlabs.io/pricing/agents' },
  elevenModels: { label: 'ElevenLabs models', url: 'https://elevenlabs.io/docs/overview/models' },
  elevenIndia: {
    label: 'ElevenLabs India data residency',
    url: 'https://elevenlabs.io/blog/introducing-india-data-residency',
  },
  plivo: { label: 'Plivo homepage (AI Agents price)', url: 'https://www.plivo.com/' },
  plivoKoyal: {
    label: 'Plivo Koyal TTS launch',
    url: 'https://www.plivo.com/blog/introducing-koyal-text-to-speech/',
  },
  bland: { label: 'Bland billing docs', url: 'https://docs.bland.ai/platform/billing' },
  cartesia: { label: 'Cartesia India', url: 'https://www.cartesia.ai/india' },
  cartesiaPrice: { label: 'Cartesia pricing', url: 'https://www.cartesia.ai/pricing' },
  cartesiaPhone: {
    label: 'Cartesia multilingual phone agent',
    url: 'https://www.cartesia.ai/use-cases/multilingual-ai-phone-agent',
  },
  vapi: { label: 'Vapi Voices docs', url: 'https://docs.vapi.ai/providers/voice/vapi-voices' },
  synthflow: { label: 'Synthflow pricing', url: 'https://synthflow.ai/pricing' },
  synthflowLang: {
    label: 'Synthflow supported languages',
    url: 'https://docs.synthflow.ai/about-supported-languages',
  },
  gnani: { label: 'Gnani.ai text to speech', url: 'https://www.gnani.ai/text-to-speech' },
  squadstack: {
    label: 'SquadStack multilingual agents',
    url: 'https://www.squadstack.ai/en/voicebot/multilingual-ai-agents',
  },
  exotel: {
    label: 'Exotel multilingual voicebot',
    url: 'https://exotel.com/multilingual-voicebot/',
  },
  ozonetel: { label: 'Ozonetel Voice AI Agents', url: 'https://ozonetel.com/voice-ai-agents/' },
  deepgram: { label: 'Deepgram pricing', url: 'https://deepgram.com/pricing' },
  deepgramLang: {
    label: 'Deepgram models and languages',
    url: 'https://developers.deepgram.com/docs/models-languages-overview',
  },
  google: {
    label: 'Google Cloud Speech-to-Text pricing',
    url: 'https://cloud.google.com/speech-to-text/pricing',
  },
  azure: {
    label: 'Azure Speech language support',
    url: 'https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support',
  },
  voiceOfIndia: {
    label: 'Voice of India benchmark (JoshTalks, Aug 2026, draft v2)',
    url: 'https://elevenlabsreport.ai.joshtalks.com/',
  },
  bridge: {
    label: 'BRIDGE report (HumynLabs, Apr 2026)',
    url: 'https://humynlabs-bridge-report.pages.dev/',
  },
  vistaar: {
    label: 'AI4Bharat Vistaar benchmark (2023)',
    url: 'https://github.com/AI4Bharat/vistaar',
  },
  indicVoices: {
    label: 'IndicVoices paper (AI4Bharat, 2024)',
    url: 'https://arxiv.org/abs/2403.01926',
  },
  census: {
    label: 'Census of India 2011, Language (Paper 1 of 2018)',
    url: 'https://cdn.downtoearth.org.in/library/0.58521300_1530794876_census-of-india-2011.pdf',
  },
  traiSubs: {
    label: 'TRAI PR 140/2026 (subscribers, Sep 2026)',
    url: 'https://trai.gov.in/sites/default/files/2026-10/PR_No140of2026.pdf',
  },
  trai119: {
    label: 'TRAI PR 119/2026 (18 Sep 2026)',
    url: 'https://www.trai.gov.in/sites/default/files/2026-09/PR_No119of2026.pdf',
  },
  rbi: {
    label: 'RBI reference rate, 19 Nov 2026 (MSEI archive)',
    url: 'https://www.msei.in/markets/currency/historical-data/rbireferenceratearchives',
  },
  ttai: {
    label: 'Tough Tongue AI supported languages',
    url: 'https://app.toughtongueai.com/docs/guides/supported-languages',
  },
}

/** The 12 Indian languages with the most speakers that vendors name (plus English everywhere). */
export const LANGS = [
  { id: 'hi', name: 'Hindi' },
  { id: 'bn', name: 'Bengali' },
  { id: 'mr', name: 'Marathi' },
  { id: 'te', name: 'Telugu' },
  { id: 'ta', name: 'Tamil' },
  { id: 'gu', name: 'Gujarati' },
  { id: 'ur', name: 'Urdu' },
  { id: 'kn', name: 'Kannada' },
  { id: 'or', name: 'Odia' },
  { id: 'ml', name: 'Malayalam' },
  { id: 'pa', name: 'Punjabi' },
  { id: 'as', name: 'Assamese' },
] as const
export type LangId = (typeof LANGS)[number]['id']

export type Tri = 'yes' | 'partial' | 'no' | 'not stated'

export interface Platform {
  id: string
  name: string
  kind: 'Agent platform' | 'Managed service' | 'Speech engine + agents'
  ours?: boolean
  /** Languages the vendor names for its agents (see langNote when the list is for one part only). */
  langs: LangId[]
  /** Vendor says "N+ languages" but does not name them all. */
  unnamedExtra?: string
  langNote?: string
  langSrc: SourceId
  codemix: { status: Tri; quote: string }
  /** Price as the vendor writes it. */
  price: string
  priceSrc: SourceId
  /** Published self-serve price we can compute from. */
  published: boolean
  /** Phone line included in the per-minute price. */
  phoneIncluded: boolean
  /** What the published price pays for. 'all' = speech + LLM + platform; 'fee' = platform fee only. */
  covers: 'all' | 'speech' | 'fee' | 'quote'
  /** Whose language list this is: the agent product, or only its voices / speech models. */
  langScope: 'agent' | 'voices' | 'speech'
  phoneNote: string
  hosting: { status: Tri; quote: string; src?: SourceId }
  free: string
  /** Monthly cost in ₹ for m connected minutes, excl. GST (and excl. phone line unless included). */
  cost?: (m: number, fx: number) => { low: number; high: number; note?: string } | null
}

const usd = (x: number, fx: number) => x * fx

/** Sarvam: the volume band picks the tier; each paid tier has a monthly minimum (paid as credits). */
function sarvamCost(m: number) {
  const tiers = [
    { upTo: 3000, rate: 3.5, min: 0, name: 'Pay as you go' },
    { upTo: 16000, rate: 3.25, min: 9999, name: 'Pro' },
    { upTo: 65000, rate: 3.15, min: 49999, name: 'Growth' },
    { upTo: 200000, rate: 3.0, min: 199999, name: 'Business' },
  ]
  // Cheapest tier for this volume (a buyer can always stay on pay-as-you-go).
  let best = { total: m * 3.5, name: 'Pay as you go' }
  for (const t of tiers) {
    const total = Math.max(m * t.rate, t.min)
    if (total < best.total) best = { total, name: t.name }
  }
  return best
}

/** ElevenLabs: smallest plan whose included minutes cover the volume. */
export const ELEVEN_PLANS = [
  { name: 'Starter', usd: 6, mins: 75 },
  { name: 'Creator', usd: 22, mins: 275 },
  { name: 'Pro', usd: 99, mins: 1238 },
  { name: 'Scale', usd: 299, mins: 3738 },
  { name: 'Business', usd: 990, mins: 12375 },
]

export const BLAND_PLANS = [
  { name: 'Start', fee: 0, rate: 0.14 },
  { name: 'Build', fee: 299, rate: 0.12 },
  { name: 'Scale', fee: 499, rate: 0.11 },
]

export const PLATFORMS: Platform[] = [
  {
    id: 'sarvam',
    name: 'Sarvam Voice Agents',
    kind: 'Agent platform',
    langs: ['hi', 'ta', 'te', 'bn', 'mr', 'gu', 'kn', 'ml', 'pa', 'or', 'as'],
    langSrc: 'sarvamAgents',
    codemix: {
      status: 'yes',
      quote: 'can also handle code-mixed speech, alphanumerics, and proper nouns',
    },
    price:
      '₹3.50/min pay as you go; ₹3.25 (min ₹9,999/mo), ₹3.15 (min ₹49,999), ₹3.00 (min ₹1,99,999); excl. GST',
    priceSrc: 'sarvamPrice',
    published: true,
    phoneIncluded: false,
    covers: 'all',
    langScope: 'agent',
    phoneNote:
      'Telephony billed on top: Sarvam (Vobiz) ₹0.20 per 30-second pulse, numbers ₹59 per 30 days; or bring Exotel, Plivo, Twilio, SIP',
    hosting: {
      status: 'yes',
      quote: 'all data, including any PII, stays within India',
      src: 'sarvamAgents',
    },
    free: '₹100 credits on API signup',
    cost: (m) => {
      const b = sarvamCost(m)
      // High adds Sarvam's own line: 2 pulses a minute at ₹0.20.
      return {
        low: b.total,
        high: b.total + m * 0.4,
        note:
          m > 200000
            ? 'Above 2 lakh minutes Sarvam quotes Enterprise pricing; shown at the Business rate'
            : `${b.name} tier; high adds Sarvam telephony`,
      }
    },
  },
  {
    id: 'bolna',
    name: 'Bolna',
    kind: 'Agent platform',
    langs: ['hi', 'ta', 'te'],
    unnamedExtra:
      '22+ Indian languages claimed; only Hindi, Tamil, Telugu and Hinglish named on the pricing page',
    langSrc: 'bolna',
    codemix: {
      status: 'yes',
      quote: 'Voice AI in 22+ Indian languages, including Hinglish, Hindi, Tamil and Telugu',
    },
    price:
      'From ₹5.52 (6¢)/min, down to ₹4.6 (5¢) with larger top-ups; enterprise "as low as ₹1.5"',
    priceSrc: 'bolna',
    published: true,
    phoneIncluded: true,
    covers: 'all',
    langScope: 'agent',
    phoneNote:
      'Pricing page lists telephony inside the bundled rate with Bolna’s preferred models, but its FAQ says telephony and platform fee are added per minute: confirm. Pilot packs ₹3.83–₹4.25/min',
    hosting: {
      status: 'partial',
      quote: 'Indian and US data residency options (in its llms.txt file, not on the pricing page)',
      src: 'bolnaLlms',
    },
    free: '$5 credits on signup',
    cost: (m) => ({
      low: m * 4.6,
      high: m * 5.52,
      note: 'Bundled per-minute rate; confirm whether telephony is included',
    }),
  },
  {
    id: 'smallest',
    name: 'Smallest.ai Atoms',
    kind: 'Agent platform',
    langs: ['hi', 'mr', 'gu', 'pa', 'bn', 'or', 'ta', 'te', 'kn', 'ml'],
    langNote:
      'The 10-language list is for its Lightning voices; the agent FAQ names only Hindi among Indian languages',
    langSrc: 'smallestDocs',
    codemix: { status: 'yes', quote: 'Hindi-English code-mixed speech is supported.' },
    price: 'As low as $0.05/min; $0.09–$0.21/min depending on models; hosting $0.01/min',
    priceSrc: 'smallest',
    published: true,
    phoneIncluded: false,
    covers: 'all',
    langScope: 'voices',
    phoneNote: 'Bring your own number over SIP; phone numbers $10/number/month',
    hosting: { status: 'not stated', quote: 'No India hosting statement found' },
    free: '$10 credits',
    cost: (m, fx) => ({
      low: m * usd(0.06, fx),
      high: m * usd(0.22, fx),
      note: 'Model range + $0.01 hosting',
    }),
  },
  {
    id: 'eleven',
    name: 'ElevenLabs Agents',
    kind: 'Agent platform',
    langs: ['hi', 'bn', 'mr', 'te', 'ta', 'gu', 'ur', 'kn', 'or', 'ml', 'pa', 'as'],
    langNote:
      'All 12 on its v4, v4 Turbo and v3 voice models; Flash v2.5 and Multilingual v2 cover Hindi and Tamil only',
    langSrc: 'elevenModels',
    codemix: { status: 'yes', quote: 'tuned for Indian accents and code-switched speech' },
    price:
      'Plans $6 (75 min), $22 (275), $99 (1,238), $299 (3,738), $990 (12,375 min)/month; free plan 15 min',
    priceSrc: 'eleven',
    published: true,
    phoneIncluded: false,
    covers: 'speech',
    langScope: 'voices',
    phoneNote: 'Works with Ozonetel, Exotel and Plivo for Indian numbers',
    hosting: {
      status: 'partial',
      quote: 'India data residency is available exclusively to ElevenLabs Enterprise customers',
      src: 'elevenIndia',
    },
    free: '15 minutes a month',
    cost: (m, fx) => {
      const p = ELEVEN_PLANS.find((x) => x.mins >= m)
      if (!p) return null
      return {
        low: usd(p.usd, fx),
        high: usd(p.usd, fx),
        note: `${p.name} plan (${p.mins.toLocaleString('en-IN')} min included); LLM billed by usage on top`,
      }
    },
  },
  {
    id: 'retell',
    name: 'Retell AI',
    kind: 'Agent platform',
    langs: ['hi', 'ta', 'kn', 'mr', 'ur'],
    langNote:
      'Tamil, Kannada, Marathi and Urdu recognition only through some speech providers (e.g. Azure, Soniox)',
    langSrc: 'retellLang',
    codemix: {
      status: 'partial',
      quote:
        'Deepgram and Soniox support any-to-any code-switching for multilingual agents (Hinglish not named)',
    },
    price: '$0.07–$0.31/min for AI voice agents; telephony $0.015/min (no charge for SIP)',
    priceSrc: 'retell',
    published: true,
    phoneIncluded: false,
    covers: 'all',
    langScope: 'agent',
    phoneNote: 'India numbers through Twilio or Telnyx at country rates, or your own SIP trunk',
    hosting: { status: 'not stated', quote: 'No India hosting statement found' },
    free: '$10 credits',
    cost: (m, fx) => ({
      low: m * usd(0.07, fx),
      high: m * usd(0.31, fx),
      note: 'Agent range, before telephony',
    }),
  },
  {
    id: 'plivo',
    name: 'Plivo AI Agents',
    kind: 'Agent platform',
    langs: ['hi', 'bn', 'mr', 'te', 'ta', 'gu', 'kn', 'or', 'ml', 'pa', 'as'],
    langNote:
      'List is for its Koyal voices (Nov 2026); the agents page says "50+ languages" without naming Indian ones',
    langSrc: 'plivoKoyal',
    codemix: { status: 'not stated', quote: 'Not stated' },
    price: '$0.03/min excluding telephony; Koyal voice ₹0.65/min in India',
    priceSrc: 'plivo',
    published: true,
    phoneIncluded: false,
    covers: 'fee',
    langScope: 'voices',
    phoneNote: 'Plivo is itself a telephony carrier; line priced separately',
    hosting: {
      status: 'partial',
      quote: 'Koyal is hosted locally in India and the US (voices only)',
      src: 'plivoKoyal',
    },
    free: 'Not stated',
    cost: (m, fx) => ({
      low: m * usd(0.03, fx),
      high: m * usd(0.03, fx),
      note: 'Agent fee, before telephony',
    }),
  },
  {
    id: 'bland',
    name: 'Bland',
    kind: 'Agent platform',
    langs: ['hi'],
    langSrc: 'bland',
    codemix: {
      status: 'partial',
      quote: 'can switch languages mid-call when needed (Hinglish not named)',
    },
    price: '$0.14/min (Start, free); $0.12 (Build, $299/mo); $0.11 (Scale, $499/mo)',
    priceSrc: 'bland',
    published: true,
    phoneIncluded: false,
    covers: 'all',
    langScope: 'agent',
    phoneNote: 'Phone service billed separately',
    hosting: { status: 'not stated', quote: 'Self-hosts its models; no geography stated' },
    free: 'Start plan, pay per minute',
    cost: (m, fx) => {
      const best = Math.min(...BLAND_PLANS.map((p) => p.fee + p.rate * m))
      return { low: usd(best, fx), high: usd(best, fx), note: 'Cheapest plan for the volume' }
    },
  },
  {
    id: 'cartesia',
    name: 'Cartesia (Sonic + Line agents)',
    kind: 'Speech engine + agents',
    langs: ['hi', 'bn', 'ta', 'te', 'gu', 'kn', 'ml', 'mr', 'pa', 'or', 'ur'],
    langNote: 'List is for its Sonic 3.6 voices; its phone-agent page says "US phone numbers only"',
    langSrc: 'cartesia',
    codemix: {
      status: 'yes',
      quote: 'one voice that switches between Hindi and English mid-sentence',
    },
    price:
      'Voice agents $0.03/min; telephony $0.014/min; voices 1 credit per character on plans from $0',
    priceSrc: 'cartesiaPrice',
    published: true,
    phoneIncluded: false,
    covers: 'fee',
    langScope: 'voices',
    phoneNote: 'Own numbers are US-only; bring an Indian carrier',
    hosting: {
      status: 'yes',
      quote: 'Every request is processed on dedicated Indian infrastructure',
      src: 'cartesia',
    },
    free: '20K credits a month',
    cost: (m, fx) => ({
      low: m * usd(0.03, fx),
      high: m * usd(0.03, fx),
      note: 'Agent fee, before voice credits and line',
    }),
  },
  {
    id: 'vapi',
    name: 'Vapi',
    kind: 'Agent platform',
    langs: ['hi'],
    langSrc: 'vapi',
    codemix: { status: 'not stated', quote: 'Not stated' },
    price: 'Pricing page did not load for us on 29 Nov',
    priceSrc: 'vapi',
    published: false,
    phoneIncluded: false,
    covers: 'quote',
    langScope: 'voices',
    phoneNote: 'Not checked',
    hosting: { status: 'not stated', quote: 'Not stated' },
    free: 'Not checked',
  },
  {
    id: 'synthflow',
    name: 'Synthflow',
    kind: 'Agent platform',
    langs: ['hi', 'ta'],
    langSrc: 'synthflowLang',
    codemix: {
      status: 'no',
      quote: 'The agent understands and answers only in the languages you select.',
    },
    price: 'No per-minute price; every new deployment starts on an annual enterprise contract',
    priceSrc: 'synthflow',
    published: false,
    phoneIncluded: false,
    covers: 'quote',
    langScope: 'agent',
    phoneNote: 'Not stated',
    hosting: { status: 'no', quote: 'Choose a US or EU workspace at setup', src: 'synthflow' },
    free: 'No free plan or trial',
  },
  {
    id: 'gnani',
    name: 'Gnani.ai',
    kind: 'Agent platform',
    langs: ['hi', 'bn', 'ta', 'te', 'kn', 'ml', 'mr', 'gu', 'pa'],
    langNote: 'Homepage claims 40+ languages; its speech pages name these 9 plus English',
    langSrc: 'gnani',
    codemix: {
      status: 'partial',
      quote: 'Code-switching BETA … still improving with each release',
    },
    price: 'Not published ("Talk to sales")',
    priceSrc: 'gnani',
    published: false,
    phoneIncluded: false,
    covers: 'quote',
    langScope: 'speech',
    phoneNote: '8 kHz telephony audio; carriers not named',
    hosting: { status: 'yes', quote: 'We deploy in our cloud, yours, or air-gapped' },
    free: '500 or 2,500 free voice minutes (its two pages disagree)',
  },
  {
    id: 'squadstack',
    name: 'SquadStack',
    kind: 'Managed service',
    langs: ['hi', 'ta', 'te', 'kn', 'mr'],
    unnamedExtra: 'FAQ says "9 Indian languages"; the page names 5 plus English',
    langSrc: 'squadstack',
    codemix: { status: 'yes', quote: 'Understands Hinglish and regional code-switching' },
    price:
      'Per-minute, not published; set by language mix and complexity; one-time setup fee per use case',
    priceSrc: 'squadstack',
    published: false,
    phoneIncluded: true,
    covers: 'quote',
    langScope: 'agent',
    phoneNote: 'Managed service',
    hosting: { status: 'not stated', quote: 'Not stated' },
    free: 'No trial; 90-day pilot',
  },
  {
    id: 'exotel',
    name: 'Exotel Voicebot',
    kind: 'Managed service',
    langs: ['hi', 'ta', 'te', 'kn', 'ml', 'mr', 'bn', 'gu'],
    langSrc: 'exotel',
    codemix: {
      status: 'yes',
      quote: 'Handles Hindi, English, Hinglish with natural conversations',
    },
    price: 'Not published',
    priceSrc: 'exotel',
    published: false,
    phoneIncluded: true,
    covers: 'quote',
    langScope: 'agent',
    phoneNote: 'DoT UL-VNO licensed carrier; TRAI and DLT compliant',
    hosting: { status: 'not stated', quote: 'Not stated' },
    free: 'Not stated',
  },
  {
    id: 'ozonetel',
    name: 'Ozonetel Voice AI',
    kind: 'Managed service',
    langs: ['hi'],
    unnamedExtra: '"Hindi and 10+ regional languages", not named',
    langSrc: 'ozonetel',
    codemix: { status: 'not stated', quote: 'Not stated' },
    price: 'Not published',
    priceSrc: 'ozonetel',
    published: false,
    phoneIncluded: true,
    covers: 'quote',
    langScope: 'agent',
    phoneNote: 'Own cloud telephony',
    hosting: { status: 'not stated', quote: 'Not stated' },
    free: 'Trial on request',
  },
  {
    id: 'ttai',
    name: 'Tough Tongue AI (our product)',
    kind: 'Agent platform',
    ours: true,
    langs: ['hi', 'bn', 'gu', 'kn', 'ml', 'mr', 'ta', 'te'],
    langNote:
      'Languages its default realtime model lists for both hearing and speaking. Urdu, Punjabi and Assamese callers can be transcribed (Deepgram or Sarvam), but no listed voice speaks them yet',
    langSrc: 'ttai',
    codemix: { status: 'not stated', quote: 'Test Hinglish on your own calls before launch' },
    price: 'Not compared here (we make it)',
    priceSrc: 'ttai',
    published: false,
    phoneIncluded: false,
    covers: 'quote',
    langScope: 'agent',
    phoneNote: 'Phone calls and meeting bots',
    hosting: { status: 'not stated', quote: 'Not stated here' },
    free: 'See the site',
  },
]

/** Speech engines for teams that build their own agent (STT price per minute). */
export const ENGINES = [
  {
    name: 'Sarvam speech to text',
    langs: '22 Indian languages + English',
    codemix: 'Code-mixed output mode',
    price: '₹0.49/min pay as you go (₹0.38 Business)',
    perMinInr: (_fx: number) => 0.49,
    src: 'sarvamApi' as SourceId,
  },
  {
    name: 'Deepgram Nova-3',
    langs: '7 Indian languages + 11 more monolingual',
    codemix: 'Hindi in the multilingual Flux model',
    price: '$0.0048/min monolingual, $0.0058 multilingual',
    perMinInr: (fx: number) => 0.0058 * fx,
    src: 'deepgram' as SourceId,
  },
  {
    name: 'Google Speech-to-Text (Chirp)',
    langs: '12 Indian locales',
    codemix: 'Not stated',
    price: '$0.016/min for the first 500,000 min',
    perMinInr: (fx: number) => 0.016 * fx,
    src: 'google' as SourceId,
  },
  {
    name: 'Azure Speech',
    langs: '14 Indian locales incl. Bhojpuri',
    codemix: 'Not stated',
    price: 'Price page showed placeholders on 29 Nov; 5 audio hours free a month',
    perMinInr: null,
    src: 'azure' as SourceId,
  },
]

/** Voice of India (JoshTalks, Aug 2026, draft v2): Hindi, unscripted telephone speech, OI-WER %. */
export const VOI_HINDI = [
  { label: 'Sarvam Saaras v3', value: 3.8 },
  { label: 'Gemini 3 Pro', value: 4.7 },
  { label: 'Amazon Transcribe', value: 4.9 },
  { label: 'ElevenLabs Scribe v2', value: 5.9 },
  { label: 'IndicConformer (AI4Bharat)', value: 6.5 },
  { label: 'Gemini 3 Flash', value: 7.1 },
  { label: 'Microsoft Speech-to-Text', value: 7.6 },
  { label: 'Microsoft Realtime', value: 8.0 },
  { label: 'Gemma E4B', value: 9.1 },
  { label: 'Deepgram Nova 3', value: 9.5 },
  { label: 'OmniASR LLM 7B', value: 9.6 },
  { label: 'OpenAI Realtime Whisper', value: 10.4 },
  { label: 'GPT-4o Mini Transcribe', value: 17.7 },
]

/** BRIDGE (HumynLabs, Apr 2026): mean WER across 17 Indic and other languages (not Hindi only). */
export const BRIDGE_ALL = [
  { label: 'ElevenLabs Scribe v2', value: 8.5 },
  { label: 'Deepgram Nova-3', value: 13.7 },
  { label: 'Sarvam Saaras v3', value: 18.9 },
  { label: 'Azure Conversation Transcriber', value: 19.8 },
  { label: 'AWS Transcribe', value: 30.9 },
]

/** Vistaar (AI4Bharat, 2023): Hindi WER %, read speech (Kathbath) vs phone-quality speech (Gram Vaani). */
export const PHONE_GAP = [
  { model: 'Google STT', clean: 14.3, phone: 59.9 },
  { model: 'Azure STT', clean: 13.6, phone: 42.3 },
  { model: 'IndicWhisper (AI4Bharat)', clean: 10.3, phone: 26.8 },
]

export const FACTS = {
  hindiMotherTonguePct: 43.63,
  hindiMotherTongue: 528347193,
  scheduledPct: 96.71,
  wirelessSubsM: 1319.19,
  voiHours: 536.1,
  voiSpeakers: 36691,
  voiLangs: 15,
}

/** Count of named Indian languages a platform covers from a selection. */
export function coverage(p: Platform, want: LangId[]) {
  const have = want.filter((l) => p.langs.includes(l))
  return { have, missing: want.filter((l) => !p.langs.includes(l)) }
}

export function langName(id: LangId) {
  return LANGS.find((l) => l.id === id)?.name ?? id
}

/** ₹ with Indian grouping, no decimals. */
export function inr(x: number) {
  return '₹' + Math.round(x).toLocaleString('en-IN')
}

export function inrRange(low: number, high: number) {
  return Math.round(low) === Math.round(high) ? inr(low) : `${inr(low)}–${inr(high)}`
}

export const WORKED_MINUTES = 10000

export const COUNTS = {
  platforms: PLATFORMS.filter((p) => !p.ours).length,
  published: PLATFORMS.filter((p) => !p.ours && p.published).length,
  allIn: PLATFORMS.filter((p) => !p.ours && p.published && p.covers === 'all').length,
  hostingIndia: PLATFORMS.filter((p) => !p.ours && p.hosting.status === 'yes').length,
  allTwelve: PLATFORMS.filter((p) => !p.ours && p.langs.length === 12).length,
}
