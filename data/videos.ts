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
  'product-analyst': {
    title: 'Watch a product sense case, start to finish',
    intro:
      'A metric-drop case worked through out loud: the question every product analyst loop asks in some form.',
    checked: '18 Dec 2026 (oEmbed)',
    videos: [
      {
        id: 'JjWxUeakfFI',
        title: 'Meta (Facebook) Product Sense Mock Interview: Friend Requests Down',
        channel: 'Jay Feng',
        why: 'Clarify, check the data, segment, then form hypotheses: the same structure as the Google Chat adoption question on this page.',
      },
    ],
  },
  'business-analyst': {
    title: 'Watch a requirements interview, start to finish',
    intro: 'How a working BA runs the conversation that every IT BA interview asks about.',
    checked: '18 Dec 2026 (oEmbed)',
    videos: [
      {
        id: 'iIAbSOvf96E',
        title: 'How I Conduct A Requirements Gathering Interview As A Business Analyst',
        channel: 'Stefano - The Agile Business Analyst',
        why: 'Problem definition, requirements and prototyping shown on a real scenario: the skill behind half of the IT BA questions on this page.',
      },
    ],
  },
  'data-scientist': {
    title: 'Watch a data science case done right',
    intro:
      'A live mock interview: framing a vague problem, picking metrics, and defending each choice.',
    checked: '18 Dec 2026 (oEmbed)',
    videos: [
      {
        id: 'hIMxZyWw6Ug',
        title: 'Think Like a Senior Data Scientist: Live Mock Interview',
        channel: 'Jay Feng',
        why: 'The case round decides most data science offers; this shows how a senior candidate structures one out loud.',
      },
    ],
  },
  'software-engineer': {
    title: 'Watch a coding interview done right',
    intro: 'Google’s own example: clarify, think out loud, start simple, then improve and test.',
    checked: '10 Dec 2026 (title and channel from the YouTube watch page)',
    videos: [
      {
        id: 'XKu_SEDAykw',
        title: 'How to: Work at Google — Example Coding/Engineering Interview',
        channel: 'Life at Google',
        why: 'A coding round acted out by two Google engineers, from clarifying questions to testing the code.',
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
  'data-analyst': {
    title: 'Watch a data analyst interview round',
    intro: 'A recreated SQL and problem-solving round, so you hear how answers are built out loud.',
    checked: '9 Dec 2026',
    videos: [
      {
        id: 'Z4Gl18Iyr64',
        title:
          'Mock Interview Series: Myntra Data Analyst Round 1 |SQL + Problem Solving Question Round',
        channel: 'Gaurav Agrawal',
        why: 'SQL plus a problem-solving question, in the format Indian product companies use.',
      },
    ],
  },
  growth: {
    title: 'Watch a growth case solved live',
    intro: 'A growth leader runs the interview, so you see which ideas he pushes back on.',
    checked: '9 Dec 2026',
    videos: [
      {
        id: 'awAk1atAhBo',
        title: '2x Grammarly’s Subscribers | PM Mock Interview (ft. Chess.com Growth Officer)',
        channel: 'Aced (formerly Exponent)',
        why: 'A full growth case: funnel, levers and trade-offs, with the interviewer’s feedback.',
      },
    ],
  },
  'gtm-engineer': {
    title: 'Watch: what a GTM engineer really does',
    intro: 'Hear the role explained by the team that named it, before you answer "why this role?".',
    checked: '9 Dec 2026',
    videos: [
      {
        id: 'FMFhO8kuqHY',
        title:
          'What Is a GTM Engineer? How Clay Runs GTM Engineering with Alex Lindahl and Austen Allred',
        channel: 'Gauntlet AI',
        why: 'How Clay runs go-to-market like a software team: plays, sprints and tooling.',
      },
    ],
  },
  'strategy-and-operations': {
    title: 'Watch a strategy and operations mock interview',
    intro: 'See how a strong candidate structures an open business question and lands a decision.',
    checked: '9 Dec 2026',
    videos: [
      {
        id: '9efUE3_-O80',
        title: 'Deprecate a Google Product - BizOps Mock Interview (with Business Lead @ SoFi)',
        channel: 'Aced (formerly Exponent)',
        why: 'A full BizOps case: structure, data needed, cost and benefit, risks and a recommendation.',
      },
    ],
  },
}
