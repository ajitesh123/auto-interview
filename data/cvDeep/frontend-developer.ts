import type { CvDeep } from './types'

// Keyword scan: 14 Frontend Developer / Engineer posts opened on 14 Dec 2026 (8 India, 6 US).
// Counts = number of posts that mention the term (or an obvious variant) in the job text.
// Raw scan: docs/research/cv-scans/2026-12-14-frontend-developer.md
const frontendDeveloper: CvDeep = {
  updated: '14 Dec 2026',
  lastmod: '2026-12-14',
  answer:
    'A Frontend Developer resume should prove you ship fast, reliable interfaces in React and TypeScript: what you built, how many people use it, how you made it faster, and who you built it with. In the 14 live frontend posts we read on 14 Dec 2026, React appeared in 13, performance in 13 and TypeScript in 12, while Next.js appeared in only 2 and GraphQL in none, so lead with React, TypeScript and a measured speed-up, not a long framework list.',
  firstSkim: [
    {
      tag: 'First line',
      title: 'React and TypeScript, with a product',
      body: 'React was in 13 of 14 posts and TypeScript in 12. Say what you build with them and for whom: "React + TypeScript | [Trading app] used by [2 lakh] people a day".',
    },
    {
      tag: 'Next',
      title: 'A speed-up you measured',
      body: 'Performance came up in 13 posts. Give a before and after: load time, bundle size, Largest Contentful Paint or render time, with the page or screen.',
    },
    {
      tag: 'Then',
      title: 'Ownership, end to end',
      body: '12 posts asked for ownership. Show one feature you took from the design file to production and what happened after launch.',
    },
    {
      tag: 'Last',
      title: 'Who you work with, and who you teach',
      body: '11 posts named working with designers and 10 asked for mentoring. Name the design system you built or used, and the engineers you reviewed or onboarded.',
    },
  ],
  scan: {
    date: '14 Dec 2026',
    n: 14,
    split:
      '8 in India (Bengaluru, Hyderabad, Pune, Mumbai, Gurugram, Chennai: product companies and startups) and 6 in the US',
    method:
      'We opened each post and checked whether it mentions the term or a close variant (Redux or another state library, Jest or Cypress for testing, and so on). A count is the number of posts, not the number of times a word appears. JavaScript is counted only where the post names it, not where it names only React or TypeScript. Closed posts, board index pages and non-frontend titles were left out.',
    terms: [
      { term: 'React', count: 13 },
      {
        term: 'Performance',
        count: 13,
        note: 'Core Web Vitals named in 1.',
      },
      { term: 'Collaboration / communication', count: 13 },
      { term: 'TypeScript', count: 12 },
      { term: 'Ownership', count: 12 },
      { term: 'Working with designers', count: 11, note: 'Figma named in 1.' },
      { term: 'Mentoring', count: 10 },
      { term: 'Build tools', count: 9, note: 'Webpack named in 4.' },
      { term: 'HTML / CSS', count: 8 },
      { term: 'Frontend architecture', count: 8 },
      { term: 'JavaScript (named)', count: 7 },
      {
        term: 'Testing',
        count: 7,
        note: 'Only one post names tools (Jest and Cypress).',
      },
      { term: 'Responsive / mobile web', count: 7 },
      { term: 'State management', count: 6, note: 'Redux named in 4.' },
      { term: 'Design system / component library', count: 6 },
      { term: 'Browser fundamentals', count: 6 },
      { term: 'Accessibility', count: 5, note: 'WCAG named in 2.' },
      { term: 'Computer science degree', count: 4 },
      { term: 'Security', count: 3 },
      { term: 'Next.js', count: 2 },
      { term: 'Tailwind', count: 2 },
      { term: 'Git', count: 2 },
      { term: 'CI/CD', count: 2 },
      { term: 'Node.js', count: 2 },
    ],
    rare: 'Vue, Angular, Svelte, REST APIs, Storybook, Figma, analytics and AI tools appeared in one post each. GraphQL, server-side rendering and jQuery appeared in none. List them only where you used them, inside a bullet.',
    posts: [
      {
        company: 'Glean',
        title: 'Software Engineer, Frontend (India)',
        location: 'Bengaluru (hybrid)',
        url: 'https://job-boards.greenhouse.io/gleanwork/jobs/4590534005',
        asks: '6+ years with a polished consumer React.js app or any web app',
      },
      {
        company: 'HackerRank',
        title: 'Senior Frontend Engineer',
        location: 'Bengaluru (hybrid)',
        url: 'https://job-boards.greenhouse.io/hackerrank/jobs/7100792',
        asks: '3+ years with JavaScript UI frameworks such as React',
      },
      {
        company: 'CyberArk',
        title: 'Sr. Software Engineer, Frontend',
        location: 'Hyderabad',
        url: 'https://careers.cyberark.com/job/Hyderabad-Sr_-Software-Engineer_Frontend/1040851101/',
        asks: 'At least 6 years in frontend development',
      },
      {
        company: 'TransPerfect',
        title: 'Software Engineer (Frontend), Mid/Senior',
        location: 'Pune (on-site)',
        url: 'https://transperfect.recruitee.com/o/senior-frontend-engineer-pune',
        asks: '5+ years of frontend development',
      },
      {
        company: 'Upstox',
        title: 'SDE III (Frontend)',
        location: 'Mumbai (hybrid)',
        url: 'https://jobs.lever.co/upstox/bb898873-a763-4b3e-abeb-3ee5e99cd37a',
        asks: '6+ years of front-end development, React-focused',
      },
      {
        company: 'Simpplr',
        title: 'Senior Software Engineer, React.js',
        location: 'Gurugram (hybrid)',
        url: 'https://job-boards.greenhouse.io/simpplr/jobs/5609841004',
        asks: '5+ years overall',
      },
      {
        company: 'CustomerLabs',
        title: 'Front End Developer (React.js)',
        location: 'Chennai',
        url: 'https://careers.customerlabs.com/jobs/-3_T04uOGfGj/front-end-developer-react-js',
        asks: 'Years not stated',
      },
      {
        company: 'Vajro (via NextHire)',
        title: 'Senior Software Engineer (Frontend)',
        location: 'Chennai (hybrid)',
        url: 'https://nexthire.breezy.hr/p/43ec25bd430d-vajro-senior-software-engineer-frontend',
        asks: '5–7 years',
      },
      {
        company: 'Postscript',
        title: 'Senior Frontend Engineer',
        location: 'US, remote',
        url: 'https://job-boards.greenhouse.io/postscript/jobs/8488222002',
        asks: '4+ years building web apps with React and TypeScript',
      },
      {
        company: 'Temporal',
        title: 'Senior Software Engineer, Front End',
        location: 'US, remote',
        url: 'https://job-boards.greenhouse.io/temporaltechnologies/jobs/5031996007',
        asks: 'Years not stated (open to mid-level)',
      },
      {
        company: 'AtlasGrid',
        title: 'Frontend Engineer',
        location: 'US / Canada, remote',
        url: 'https://www.ycombinator.com/companies/atlasgrid/jobs/o1ilZXU-frontend-engineer',
        asks: '3+ years',
      },
      {
        company: 'Glean',
        title: 'Software Engineer, Frontend',
        location: 'San Francisco Bay Area (hybrid)',
        url: 'https://job-boards.greenhouse.io/gleanwork/jobs/4006733005',
        asks: '4+ years with any web app',
      },
      {
        company: 'Explo',
        title: 'Senior Software Engineer, Frontend',
        location: 'New York / San Francisco',
        url: 'https://job-boards.greenhouse.io/explo/jobs/4040659005',
        asks: '4+ years of software engineering',
      },
      {
        company: 'Harmonic',
        title: 'Staff Software Engineer (Frontend), Infra',
        location: 'New York',
        url: 'https://job-boards.greenhouse.io/harmonic/jobs/4607712005',
        asks: '7+ years building frontend apps at scale',
      },
    ],
    years:
      'Almost every post we found was mid-level or senior: the stated floors run from 3+ years (HackerRank, AtlasGrid) to 6+ in India (Glean, CyberArk, Upstox) and 7+ for a staff role (Harmonic). A computer science degree was named in only 4. None of the 8 India posts stated pay; all 6 US posts did.',
    stated: [
      {
        label: 'US, 3+ years',
        value: '$120K–$160K',
        source: 'AtlasGrid, Frontend Engineer',
        url: 'https://www.ycombinator.com/companies/atlasgrid/jobs/o1ilZXU-frontend-engineer',
      },
      {
        label: 'US, 4+ years',
        value: '$115,000–$260,000 a year',
        source: 'Glean, Software Engineer, Frontend',
        url: 'https://job-boards.greenhouse.io/gleanwork/jobs/4006733005',
      },
      {
        label: 'US senior, 4+ years',
        value: '$172,000–$203,000 base plus equity',
        source: 'Postscript, Senior Frontend Engineer',
        url: 'https://job-boards.greenhouse.io/postscript/jobs/8488222002',
      },
      {
        label: 'US senior, 4+ years',
        value: '$170K–$225K',
        source: 'Explo, Senior Software Engineer, Frontend',
        url: 'https://job-boards.greenhouse.io/explo/jobs/4040659005',
      },
      {
        label: 'US senior',
        value: '$150,000–$210,000',
        source: 'Temporal, Senior Software Engineer, Front End',
        url: 'https://job-boards.greenhouse.io/temporaltechnologies/jobs/5031996007',
      },
      {
        label: 'US staff, 7+ years',
        value: '$210K–$280K salary plus equity',
        source: 'Harmonic, Staff Software Engineer (Frontend)',
        url: 'https://job-boards.greenhouse.io/harmonic/jobs/4607712005',
      },
    ],
  },
  levels: [
    {
      id: 'fresher',
      label: 'Fresher / 0–2 years',
      who: 'First frontend job, projects and an internship',
      headline: 'Frontend Developer | React, TypeScript | 2 shipped apps with real users',
      summary:
        'B.Tech graduate ([2025]) who builds in React and TypeScript: a [6]-month frontend internship at a [fintech] and [2] side projects with real users. Looking for a first frontend role on a product team.',
      bullets: [
        'Built the [KYC status] screens in React + TypeScript during a [6]-month internship; shipped to [40,000] users',
        'Cut the [dashboard] JavaScript bundle from [1.4] MB to [620] KB by code-splitting [5] routes; first load on a mid-range phone down from [6.1] s to [3.2] s',
        'Wrote [48] unit tests with Jest and React Testing Library for the [form library]; coverage from [12]% to [70]%',
        'Side project: [bus-pass app] used by [1,100] students; fixed [9] accessibility issues found with a screen reader',
      ],
      skills:
        'React · TypeScript · HTML / CSS · Jest + React Testing Library · Git · Accessibility basics',
    },
    {
      id: 'mid',
      label: 'Frontend engineer',
      who: '3–5 years, owns features end to end',
      headline: 'Frontend Engineer | React, TypeScript | Performance and design systems',
      summary:
        'Frontend engineer with [4] years on a [B2B SaaS] product: owns features from design file to production, maintains the shared component library with [2] designers, and leads the web performance work.',
      bullets: [
        'Own the [reports] area ([25,000] weekly users): took [6] features from Figma to production in [2025] with [2] designers and [3] backend engineers',
        'Cut Largest Contentful Paint on the [home dashboard] from [4.2] s to [1.9] s (75th percentile) by moving [3] charts behind lazy loading and caching [2] API calls',
        'Built [34] components in the shared React design system; used by [5] product teams, [60]% fewer one-off UI components in [6] months',
        'Moved [18] screens from plain JavaScript to TypeScript; production UI errors down from [40] to [11] a week',
      ],
      skills:
        'React · TypeScript · Redux Toolkit · Design systems · Web performance · Jest / Cypress · Webpack / Vite',
    },
    {
      id: 'senior',
      label: 'Senior / staff',
      who: '6+ years, sets frontend direction',
      headline: 'Senior Frontend Engineer | Frontend architecture | Mentoring a team of 5',
      summary:
        'Senior frontend engineer with [8] years: leads the frontend architecture for a [trading] web app used by [2 lakh] people a day, mentors [5] engineers and owns the performance budget.',
      bullets: [
        'Led the move of a [9]-year-old app to a modular React + TypeScript architecture; release cycle from [2] weeks to [3] days',
        'Set a performance budget checked in CI; bundle growth held under [5]% a quarter while [4] product teams shipped',
        'Mentor [5] engineers; [2] promoted in [2025]; run the frontend interview loop ([30] interviews a quarter)',
        'Led an accessibility audit with the design team; [120] WCAG 2.1 AA issues fixed across [14] key screens',
      ],
      skills:
        'Frontend architecture · React · TypeScript · Performance budgets · Accessibility (WCAG) · Mentoring · CI/CD',
    },
  ],
  bulletBank: [
    {
      area: 'Building features',
      bullets: [
        'Took [X] features from design to production for [area] ([X] users) with [X] designers and [X] engineers',
        'Built [screen / flow] in React + TypeScript; [conversion / completion] up from [X]% to [X]%',
        'Shipped [feature] behind a flag to [X]% of users first; rolled out in [X] weeks with [X] rollbacks',
      ],
    },
    {
      area: 'Performance',
      bullets: [
        'Cut [LCP / load time / time to interactive] on [page] from [X] s to [X] s ([percentile, device])',
        'Reduced the JavaScript bundle from [X] KB to [X] KB by [code-splitting / removing a library / lazy loading]',
        'Fixed [X] slow renders found with the React profiler; [screen] interaction time down from [X] to [X] ms',
      ],
    },
    {
      area: 'Quality and design systems',
      bullets: [
        'Built [X] components in the shared design system, used by [X] teams',
        'Added [X] unit and [X] end-to-end tests; [coverage / escaped bugs] from [X] to [X]',
        'Fixed [X] accessibility issues to [WCAG 2.1 AA] across [X] screens',
      ],
    },
    {
      area: 'Ownership and team',
      bullets: [
        'Mentor [X] engineers; review [X] pull requests a week',
        'Moved [X] screens from JavaScript to TypeScript; [UI errors / incidents] down from [X] to [X]',
        'Set up [CI checks / performance budget / visual tests] now used by [X] teams',
      ],
    },
  ],
  mistakes: [
    {
      mistake: 'A framework wall ("React, Angular, Vue, Svelte, Next.js, jQuery, GraphQL").',
      fix: 'In the 14 posts we read, Vue, Angular and Svelte appeared in 1 each, Next.js in 2, GraphQL and jQuery in none. Show depth in React and TypeScript, and list others only where you shipped with them.',
    },
    {
      mistake: '"Improved performance" with no number.',
      fix: 'Performance was in 13 of 14 posts. Give the metric, the page, before and after: for example "LCP on the home dashboard [4.2] s to [1.9] s at the 75th percentile".',
    },
    {
      mistake: 'Projects with no users or links.',
      fix: 'Link the live app or the repo and say who uses it. A small app with real users beats a to-do clone.',
    },
    {
      mistake: 'Nothing about designers or other engineers.',
      fix: '11 posts named working with designers and 10 asked for mentoring. Say who you built with and who you helped.',
    },
    {
      mistake: 'Skipping tests and accessibility.',
      fix: 'Testing was in 7 posts and accessibility in 5. One line each, with a number, shows you ship work that lasts.',
    },
  ],
  check: {
    q: 'In the 14 live frontend posts we read on 14 Dec 2026, which of these appeared in only 2 of them?',
    options: ['TypeScript', 'Performance', 'Next.js', 'React'],
    answer: 2,
    why: 'Next.js was in 2 of 14. React and performance were in 13 each and TypeScript in 12. Lead with React, TypeScript and a speed-up you measured.',
  },
  faqs: [
    {
      q: 'What should a frontend developer put on their resume?',
      a: 'What you built and for how many users, the frameworks you built it with (usually React and TypeScript), a performance gain with a before and after, who you worked with (designers, backend engineers), and links to live work or code. In the 14 posts we read on 14 Dec 2026, React and performance appeared in 13 each and TypeScript in 12.',
    },
    {
      q: 'How do I write a frontend developer resume with no experience?',
      a: 'Lead with projects that real people use, an internship if you have one, and links. Put numbers on them: users, load time, bundle size, tests. 12 of the 14 posts we read asked for 3 or more years, so an internship, a live app and clean code links matter most.',
    },
    {
      q: 'Which keywords matter most on a frontend developer resume?',
      a: 'Use the words in the post you are applying to. Across the 14 live posts we read: React (13), performance (13), collaboration (13), TypeScript (12), ownership (12), working with designers (11), mentoring (10), build tools (9), HTML and CSS (8), frontend architecture (8), testing (7) and responsive web (7).',
    },
    {
      q: 'Should I list Next.js, Vue or Angular on a frontend resume?',
      a: 'Only if you shipped with them. In our scan Next.js was in 2 posts, and Vue and Angular in 1 each. If a post asks for one of them, move it up for that application.',
    },
    {
      q: 'Should I add a portfolio or GitHub link to a frontend resume?',
      a: 'Yes. Put one or two links in the header: a live app and a repo you would be happy for an engineer to read. Pick the two best links instead of ten.',
    },
    {
      q: 'How long should a frontend developer resume be?',
      a: 'One page for under about eight years. Short bullets with a number each (users, seconds, kilobytes, tests, engineers mentored) read better than long project descriptions.',
    },
    {
      q: 'What does a frontend developer earn?',
      a: 'None of the India posts we read stated pay. The US posts did: $120K–$160K for 3+ years (AtlasGrid), $172,000–$203,000 base plus equity for a senior role (Postscript), and $210K–$280K plus equity for staff (Harmonic).',
    },
  ],
  sample: {
    name: 'Rohan Iyer (sample)',
    headline: 'Frontend Engineer | React, TypeScript',
    contact: 'Bengaluru · rohan.iyer@example.com · github.com/example',
    summary:
      'Frontend engineer with 4 years on a B2B SaaS product: owns features from design file to production, maintains the shared component library and leads web performance work.',
    experience: [
      {
        role: 'Frontend Engineer',
        org: 'Lumenstack Software (fictional)',
        dates: "Jan '23 – Present",
        bullets: [
          'Own the reports area (25,000 weekly users): 6 features from Figma to production in 2025 with 2 designers',
          'Cut Largest Contentful Paint on the home dashboard from 4.2 s to 1.9 s (75th percentile) with lazy loading and API caching',
          'Built 34 components in the shared React design system, used by 5 product teams',
          'Moved 18 screens from JavaScript to TypeScript; UI errors down from 40 to 11 a week',
        ],
      },
      {
        role: 'Software Engineer, Frontend',
        org: 'Paylane Fintech (fictional)',
        dates: "Jul '21 – Dec '22",
        bullets: [
          'Built the KYC status screens in React + TypeScript; shipped to 40,000 users',
          'Added 48 Jest and React Testing Library tests to the form library; coverage from 12% to 70%',
        ],
      },
    ],
    skills: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'Design systems',
      'Web performance',
      'Jest / Cypress',
      'Vite',
    ],
    education: 'B.Tech, Computer Science, Eastbrook Institute of Technology (fictional), 2021',
  },
  statedTitle: 'Pay the posts state (US posts only; no India post stated pay)',
  ctaWhy: 'Tell me about a frontend performance problem you fixed.',
  docx: '/downloads/resume-templates/frontend-developer-resume-template.docx',
  related: [
    {
      href: '/software-engineer',
      title: 'Software Engineer hub',
      body: 'Questions, rounds, pay and a prep plan for software engineering roles.',
    },
    {
      href: '/interview-questions/frontend-developer',
      title: 'Frontend interview questions',
      body: 'JavaScript, React and browser questions, with answers.',
    },
    {
      href: '/salary-negotiation',
      title: 'Negotiate the offer',
      body: 'Fixed, variable and joining bonus: what to ask for and how to say it.',
    },
  ],
}

export default frontendDeveloper
