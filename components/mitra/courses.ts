import type { DeckOption } from './MitraDeck'

// Rahul, Dec 3 2026: Mitra's cards go to the four AI coach courses on Tough Tongue AI.
export const COURSES: DeckOption[] = [
  {
    tag: 'AI coach course',
    title: 'AI PM prep',
    short: 'AI PM course',
    sub: 'Product sense, AI, metrics',
    href: 'https://app.toughtongueai.com/collections/pm-interview-prep-ai-coach-edition-6777ff4b305e81f4d9832fee/',
    tone: 'blue',
  },
  {
    tag: 'AI coach course',
    title: 'FDE prep',
    short: 'FDE course',
    sub: 'Forward Deployed Engineer',
    href: 'https://app.toughtongueai.com/collections/fde-interview-prep-ai-coach-edition-6ae9df2524bf67e8b0108029/',
    tone: 'leaf',
  },
  {
    tag: 'AI coach course',
    title: 'Consulting cases',
    short: 'Case course',
    sub: 'MBB-style case interviews',
    href: 'https://app.toughtongueai.com/collections/mbb-case-interview-prep-ai-coach-edition-6a92ab0cc13be34d5b4d9375/',
    tone: 'sun',
  },
  {
    tag: 'AI coach course',
    title: 'Communication',
    short: 'Speaking course',
    sub: 'Speaking and networking',
    href: 'https://app.toughtongueai.com/collections/speaking-skills-public-speaking-small-talk-networking-67c2b2822ce9440ea06732ee/',
    tone: 'white',
  },
]

export const [AIPM_COURSE, FDE_COURSE, CONSULTING_COURSE, COMMS_COURSE] = COURSES

export const DEMO_URL = 'https://cal.com/ajitesh/30min'
