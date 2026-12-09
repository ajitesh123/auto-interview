import type { RoleHub } from '@/data/roleHubs/types'
import { ROLE_KITS, KIT_PATHS } from '@/data/roleKits'
import { ROLE_SALARIES } from '@/data/roleSalary'
import { ROLE_CONCEPTS } from '@/data/roleConcepts'
import { ROLE_INTERVIEW_TIPS, interviewTipsPath } from '@/data/roleInterviewTips'
import { ROLE_CASES, casesPath } from '@/data/roleCases'
import { VIDEO_SHELVES } from '@/data/videos'

export interface PathStep {
  id: string
  title: string
  line: string
  time: string
  href: string
}

/**
 * "Crack <role>" path: every page we have for the role, in the order a candidate should use it.
 * Built from what exists, so a new sub-page (cases, concepts, tips, salary) joins the path by
 * being added to its data index. Rahul, Dec 9 2026: "it should feel like this is the only thing
 * I require to crack a role".
 */
export function crackPath(hub: RoleHub): PathStep[] {
  const s = hub.slug
  const nQ = hub.questionGroups.reduce((n, g) => n + g.questions.length, 0)
  const steps: (PathStep | false | undefined)[] = [
    {
      id: 'role',
      title: 'Understand the role',
      line: 'What the job is and what companies expect.',
      time: '5 min',
      href: '#role',
    },
    {
      id: 'pay',
      title: 'Know the pay',
      line: 'What the role pays by experience, with sources.',
      time: '5 min',
      href: ROLE_SALARIES[s] ? `/${s}/salary` : '#pay',
    },
    ROLE_KITS[s] && {
      id: 'cv',
      title: 'Fix your CV',
      line: 'A sample one-page resume, a bullet bank and a Word template.',
      time: '45 min',
      href: KIT_PATHS.resume(s),
    },
    ROLE_CONCEPTS[s]
      ? {
          id: 'concepts',
          title: `Learn the ${ROLE_CONCEPTS[s].concepts.length} concepts`,
          line: 'Short definitions, worked examples and a quiz.',
          time: '1 hr',
          href: `/${s}/concepts`,
        }
      : {
          id: 'concepts',
          title: 'Learn the skills they test',
          line: 'The AI skills this role now expects, with free courses.',
          time: '1 hr',
          href: '#ai-skills',
        },
    VIDEO_SHELVES[s] && {
      id: 'video',
      title: 'Watch one great video',
      line: VIDEO_SHELVES[s].videos[0].title,
      time: 'Video',
      href: '#watch',
    },
    ROLE_INTERVIEW_TIPS[s]
      ? {
          id: 'rounds',
          title: 'Know every round',
          line: 'What each round scores, with a weak and a strong opening.',
          time: '20 min',
          href: interviewTipsPath(s),
        }
      : {
          id: 'rounds',
          title: 'Know every round',
          line: 'The interview process at different kinds of company.',
          time: '10 min',
          href: '#process',
        },
    {
      id: 'questions',
      title: `Practise ${nQ} real questions`,
      line: 'Answer out loud first, then check what interviewers listen for.',
      time: '3–5 hrs',
      href: '#questions',
    },
    ROLE_CASES[s] && {
      id: 'cases',
      title: `Solve ${ROLE_CASES[s].cases.length} cases`,
      line: 'Full interview cases, solved step by step.',
      time: '2 hrs',
      href: casesPath(s),
    },
    {
      id: 'plan',
      title: 'Follow a day-by-day plan',
      line: '7, 14 or 30 days, with a calendar file.',
      time: 'Daily',
      href: '#plan',
    },
    {
      id: 'mock',
      title: 'Take a mock interview',
      line: 'Free, by voice, with a scored report.',
      time: '30 min',
      href: '/free-mock-interview',
    },
  ]
  return steps.filter(Boolean) as PathStep[]
}
