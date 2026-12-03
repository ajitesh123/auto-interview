import type { Video } from '@/components/videos/VideoCard'

/**
 * Hand-picked YouTube videos per page (Rahul, Dec 3 2026: "the best videos... if someone is
 * explaining something pretty well, add it"). Every id was checked with YouTube's oEmbed on the
 * date in `checked` (title and channel below are exactly what YouTube returned).
 * Rahul, Dec 3: at most ONE or TWO videos per page, shown big. We are not a video library; the page
 * helps someone crack the role, and a video is here only when it is the best way to learn that part.
 */
export interface VideoShelfData {
  title: string
  intro?: string
  checked: string
  videos: Video[]
}

export const VIDEO_SHELVES: Record<string, VideoShelfData> = {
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
    ],
  },
  guesstimate: {
    title: 'Watch a guesstimate solved out loud',
    intro: 'See how strong candidates break a big number into small, defendable steps.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'ejXd31l-0ug',
        title: 'Case Interview Example With Solution — Market Sizing (Gas Station) | PrepLounge',
        channel: 'PrepLounge - Case Interview Preparation Videos',
        why: 'A full worked example with the interviewer, from structure to sanity check.',
      },
      {
        id: 'MWndKXMJ6Xo',
        title: 'The Only 3 Market Sizing Techniques You Need For Case Interviews',
        channel: 'Prepmatter',
        why: 'Three ways to start any market-sizing question, so you never freeze on the first step.',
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
    ],
  },
  'product-manager': {
    title: 'Watch a PM mock interview',
    intro: 'A product sense round, done by a LinkedIn PM, with the structure interviewers expect.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: '1dj0zA7jlGc',
        title: "Mock Product Manager Interview (LinkedIn PM): Improve Spotify's Social Features",
        channel: 'Aced (formerly Exponent)',
        why: 'A classic product sense question: users, pain points, ideas and how to pick one.',
      },
    ],
  },
  fde: {
    title: 'Watch: what FDEs actually do',
    intro: 'The role is new and fuzzy. This talk explains it from the inside.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'Byv311hdoHE',
        title: 'The Dirty Secret of Forward Deployed Engineering — Natalie Meurer, Sierra',
        channel: 'AI Engineer',
        why: 'A talk from an AI company that runs FDE teams: what the work really looks like.',
      },
    ],
  },
  'founders-office': {
    title: "Watch: inside the Founder's Office",
    intro: 'What the role is and who gets hired, from an Indian startup point of view.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: '8GotFaYUUng',
        title: "WTF is Founder's Office | Episode 3 | Education, Skills and experience",
        channel: 'Rachit Rastogi',
        why: 'An Indian startup view of the background, skills and experience the role asks for.',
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
    ],
  },
  'management-consultant': {
    title: 'Watch a real case interview',
    intro:
      'See the pace, the structure and the maths of a consulting case, led by an ex-McKinsey manager.',
    checked: '3 Dec 2026',
    videos: [
      {
        id: 'XByqDlkpjoM',
        title: 'McKinsey Case Interview (with ex-McKinsey manager) - Profitability Case',
        channel: 'IGotAnOffer: Consulting',
        why: 'A full profitability case led by an ex-McKinsey manager.',
      },
    ],
  },
}
