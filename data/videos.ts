import type { Video } from '@/components/videos/VideoCard'

/**
 * Hand-picked YouTube videos per page (Rahul, Dec 3 2026: "the best videos... if someone is
 * explaining something pretty well, add it"). Every id was checked with YouTube's oEmbed on the
 * date in `checked` (title and channel below are exactly what YouTube returned). Pick the
 * clearest explainer or a real mock interview; no shorts, no clickbait salary videos.
 */
export interface VideoShelfData {
  title: string
  intro?: string
  checked: string
  videos: Video[]
}

export const VIDEO_SHELVES: Record<string, VideoShelfData> = {
  'learn-ai': {
    title: 'Learn from the best teachers in AI',
    intro:
      'Andrej Karpathy (OpenAI founding member, ex-Tesla AI) and 3Blue1Brown explain LLMs better than anyone. Start at the top.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'zjkBMFhNj_g',
        title: '[1hr Talk] Intro to Large Language Models',
        channel: 'Andrej Karpathy',
        why: 'The one-hour overview: what an LLM is, how it is trained, and where it is going. Watch this first.',
      },
      {
        id: '7xTGNNLPyMI',
        title: 'Deep Dive into LLMs like ChatGPT',
        channel: 'Andrej Karpathy',
        why: 'The full story from internet text to ChatGPT: pre-training, fine-tuning, RL, and why models hallucinate.',
      },
      {
        id: 'EWvNQjAaOHw',
        title: 'How I use LLMs',
        channel: 'Andrej Karpathy',
        why: 'Practical: how he uses ChatGPT and other tools day to day, with real examples you can copy.',
      },
      {
        id: 'aircAruvnKk',
        title: 'But what is a neural network? | Deep learning chapter 1',
        channel: '3Blue1Brown',
        why: 'The clearest visual explanation of a neural network ever made. No maths background needed.',
      },
      {
        id: 'wjZofJX0v4M',
        title: 'Transformers, the tech behind LLMs | Deep Learning Chapter 5',
        channel: '3Blue1Brown',
        why: 'Animated walk through the transformer, the architecture inside every modern LLM.',
      },
      {
        id: 'kCc8FmEb1nY',
        title: "Let's build GPT: from scratch, in code, spelled out.",
        channel: 'Andrej Karpathy',
        why: 'For builders: write a small GPT in Python yourself, line by line.',
      },
    ],
  },
  'ai-engineer': {
    title: 'Watch: how LLMs really work',
    intro: 'AI engineer interviews test whether you understand the model, not just the API.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: '7xTGNNLPyMI',
        title: 'Deep Dive into LLMs like ChatGPT',
        channel: 'Andrej Karpathy',
        why: 'Training, tokenisation, RL and hallucinations: the concepts interviewers ask about.',
      },
      {
        id: 'zduSFxRajkE',
        title: "Let's build the GPT Tokenizer",
        channel: 'Andrej Karpathy',
        why: 'Tokenisation explains many odd model behaviours; this is the best explanation of it.',
      },
      {
        id: 'kCc8FmEb1nY',
        title: "Let's build GPT: from scratch, in code, spelled out.",
        channel: 'Andrej Karpathy',
        why: 'Build a transformer in code so you can talk about attention with confidence.',
      },
    ],
  },
  guesstimate: {
    title: 'Watch a guesstimate solved out loud',
    intro: 'See how strong candidates break a big number into small, defendable steps.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'MWndKXMJ6Xo',
        title: 'The Only 3 Market Sizing Techniques You Need For Case Interviews',
        channel: 'Prepmatter',
        why: 'Three ways to start any market-sizing question, so you never freeze on the first step.',
      },
      {
        id: 'ejXd31l-0ug',
        title: 'Case Interview Example With Solution — Market Sizing (Gas Station) | PrepLounge',
        channel: 'PrepLounge - Case Interview Preparation Videos',
        why: 'A full worked example with the interviewer, from structure to sanity check.',
      },
      {
        id: 'UAjHAzNPilU',
        title: 'Mock Product Manager Interview (Google PM): Estimate Pixel Phone Storage',
        channel: 'Aced (formerly Exponent)',
        why: 'An estimation question in a real PM interview format, with feedback at the end.',
      },
    ],
  },
  aipm: {
    title: 'Watch AI PM interviews',
    intro: 'Real mock interviews: how strong answers sound, and what interviewers push on.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'XzuyHxA0E5s',
        title: "OpenAI Product Manager Interview: Measuring ChatGPT's Launch Success",
        channel: 'Ajitesh (Tough Tongue AI team)',
        why: 'A metrics question for an AI product, answered end to end. From our own team.',
      },
      {
        id: 'vPQCsAxWJ70',
        title: 'The AI PM Behavioral Interview Masterclass (Mock w/ Real Answers)',
        channel: 'Aakash Gupta',
        why: 'Behavioural questions for AI PM roles with real answers and what makes them work.',
      },
      {
        id: 'lX3cxmmQ56U',
        title: 'Mock Product Manager Interview (Google PM): Google/Amazon Video Strategy',
        channel: 'Aced (formerly Exponent)',
        why: 'A product strategy round with a Google PM: structure, trade-offs and a clear call.',
      },
    ],
  },
  'product-manager': {
    title: 'Watch PM mock interviews',
    intro: 'Product sense, strategy and estimation rounds, done by PMs from Google and LinkedIn.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: '1dj0zA7jlGc',
        title: "Mock Product Manager Interview (LinkedIn PM): Improve Spotify's Social Features",
        channel: 'Aced (formerly Exponent)',
        why: 'A classic product sense question: users, pain points, ideas and how to pick one.',
      },
      {
        id: 'lX3cxmmQ56U',
        title: 'Mock Product Manager Interview (Google PM): Google/Amazon Video Strategy',
        channel: 'Aced (formerly Exponent)',
        why: 'A strategy round: market, competition and a recommendation you can defend.',
      },
      {
        id: 'UAjHAzNPilU',
        title: 'Mock Product Manager Interview (Google PM): Estimate Pixel Phone Storage',
        channel: 'Aced (formerly Exponent)',
        why: 'The estimation round, step by step, with feedback.',
      },
    ],
  },
  fde: {
    title: 'Watch: what FDEs actually do',
    intro: 'The role is new and fuzzy. These explain it from the inside.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'Byv311hdoHE',
        title: 'The Dirty Secret of Forward Deployed Engineering — Natalie Meurer, Sierra',
        channel: 'AI Engineer',
        why: 'A talk from an AI company that runs FDE teams: what the work really looks like.',
      },
      {
        id: '5G46l8GLaEE',
        title: 'What is a Forward Deployed Engineer? FDEs Explained for Beginners!',
        channel: 'The Data and AI Guy',
        why: 'A plain-English starting point if you are new to the role.',
      },
      {
        id: 'EuomPSCJf5k',
        title: 'The truth about forward deployed engineers',
        channel: 'Accenture',
        why: 'How a large services firm describes the FDE job and the skills it hires for.',
      },
    ],
  },
  'founders-office': {
    title: "Watch: inside the Founder's Office",
    intro: 'What the role is, who gets hired, and when startups add a Chief of Staff.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: '8GotFaYUUng',
        title: "WTF is Founder's Office | Episode 3 | Education, Skills and experience",
        channel: 'Rachit Rastogi',
        why: 'An Indian startup view of the background, skills and experience the role asks for.',
      },
      {
        id: 'kRCVqAM_ejU',
        title: 'When to hire a Chief of Staff for your startup?',
        channel: 'A11',
        why: 'The founder side: when and why a company creates this role.',
      },
    ],
  },
  'chief-of-staff': {
    title: 'Watch: the Chief of Staff role',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'kRCVqAM_ejU',
        title: 'When to hire a Chief of Staff for your startup?',
        channel: 'A11',
        why: 'Why companies create the role, so you can pitch yourself to the real need.',
      },
      {
        id: '8GotFaYUUng',
        title: "WTF is Founder's Office | Episode 3 | Education, Skills and experience",
        channel: 'Rachit Rastogi',
        why: "The closely related Founder's Office role in Indian startups.",
      },
    ],
  },
  'management-consultant': {
    title: 'Watch real case interviews',
    intro: 'See the pace, the structure and the maths of a consulting case.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'XByqDlkpjoM',
        title: 'McKinsey Case Interview (with ex-McKinsey manager) - Profitability Case',
        channel: 'IGotAnOffer: Consulting',
        why: 'A full profitability case led by an ex-McKinsey manager.',
      },
      {
        id: 'ejXd31l-0ug',
        title: 'Case Interview Example With Solution — Market Sizing (Gas Station) | PrepLounge',
        channel: 'PrepLounge - Case Interview Preparation Videos',
        why: 'Market sizing, the most common opener in consulting cases.',
      },
      {
        id: 'MWndKXMJ6Xo',
        title: 'The Only 3 Market Sizing Techniques You Need For Case Interviews',
        channel: 'Prepmatter',
        why: 'Three set-ups that cover almost every sizing question.',
      },
    ],
  },
}
