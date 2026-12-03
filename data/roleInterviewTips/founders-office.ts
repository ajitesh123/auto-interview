import type { RoleInterviewTips, Src } from './types'

// Founder's Office interview tips, round by round. Every page below was opened on 2026-12-03.
// Official (the company's own job post states the process): Manifest AI / BIK on True Ventures
// jobs (posted 13 Mar 2026); Weekday AI on Workable (posted 22 Jan 2026).
// Reported (Glassdoor reviews): Ditto Insurance (Founders Office page: reviews of 1 Sep 2026,
// 26 Mar 2025, 27 Jun 2024), Rocketlane RVW103780883, Pointo RVW104295950, Hike RVW100668266,
// Apna RVW54132358, Nat Habit RVW101871043, MyWays RVW96808288, Animall RVW89028066,
// Myedspace RVW104023135, Jumpstart RVW103529008, Myntmore RVW103021616.
// Quotes are verbatim, typos included. `date` is the interview month when the review states it,
// otherwise the month the review was posted (the `when` text says which).

const S = {
  bik: {
    label: 'Manifest AI / BIK, Founder’s Office job post (Mar 2026)',
    url: 'https://jobs.trueventures.com/companies/manifest-ai-2/jobs/70510567-founder-s-office',
  },
  weekday: {
    label: 'Weekday AI, Founder’s Office job post (Jan 2026)',
    url: 'https://apply.workable.com/weekday-1/jobs/view/0D7E4172B7.md',
  },
  ditto: {
    label: 'Glassdoor, Ditto Insurance Founders Office reviews',
    url: 'https://www.glassdoor.co.in/Interview/Ditto-Insurance-Founders-Office-Interview-Questions-EI_IE6504141.0,15_KO16,31.htm',
  },
  rocketlane: {
    label: 'Glassdoor, Rocketlane Founders’ Office review (Chennai)',
    url: 'https://www.glassdoor.com/Interview/Rocketlane-Interview-E5484349-RVW103780883.htm',
  },
  pointo: {
    label: 'Glassdoor, Pointo Founders’ Office Intern review (Bengaluru, Apr 2026)',
    url: 'https://www.glassdoor.com/Interview/Pointo-Interview-E6777153-RVW104295950.htm',
  },
  hike: {
    label: 'Glassdoor, Hike Founder’s Office PM review (Oct 2025)',
    url: 'https://www.glassdoor.sg/Interview/Hike-Interview-E791928-RVW100668266.htm',
  },
  apna: {
    label: 'Glassdoor, Apna Founders Office review (Bengaluru, Aug 2021)',
    url: 'https://www.glassdoor.co.in/Interview/Apna-India-Interview-E4662507-RVW54132358.htm',
  },
  natHabit: {
    label: 'Glassdoor, Nat Habit Founders’ Office review (New Delhi)',
    url: 'https://www.glassdoor.com.hk/Interview/Nat-Habit-Interview-E4480357-RVW101871043.htm',
  },
  myWays: {
    label: 'Glassdoor, MyWays Founders’ Office review (Bengaluru, Mar 2025)',
    url: 'https://www.glassdoor.com.hk/Interview/MyWays-Interview-E3136103-RVW96808288.htm',
  },
  animall: {
    label: 'Glassdoor, Animall Founders’ Office review (Jul 2024)',
    url: 'https://www.glassdoor.ca/Interview/ANIMALL-Interview-E1694332-RVW89028066.htm',
  },
  myedspace: {
    label: 'Glassdoor, Myedspace Founders’ Office review (May 2026)',
    url: 'https://www.glassdoor.ie/Interview/Myedspace-Interview-E9972327-RVW104023135.htm',
  },
  jumpstart: {
    label: 'Glassdoor, Jumpstart Founder Associate review (Apr 2026)',
    url: 'https://www.glassdoor.com.au/Interview/Jumpstart-Interview-E385369-RVW103529008.htm',
  },
  myntmore: {
    label: 'Glassdoor, Myntmore Founders’ Office Intern review (Mumbai, Mar 2026)',
    url: 'https://www.glassdoor.com/Interview/Myntmore-Interview-E10972546-RVW103021616.htm',
  },
} satisfies Record<string, Src>

const FOUNDERS_OFFICE_TIPS: RoleInterviewTips = {
  slug: 'founders-office',
  copy: {
    roundLabels: {
      recruiter: 'HR or first screen',
      screen: 'Team or hiring-manager round',
      written: 'Assignment or task',
      strategy: 'Case, guesstimate or numbers',
      behavioural: 'Culture fit',
      final: 'Founder round',
    },
    roundsIncl: 'incl. the first screen',
    flow: {
      title:
        'Most Founder’s Office loops run: a screen, an assignment, then the founder; half add a case or a team round',
      sub: 'The order moves around: Myedspace put the founder interview before an in-person case, and Pointo ran two or three assignment rounds for interns. Ask which rounds you will face and map them to the cards below.',
      steps: [
        { title: 'First screen', body: 'HR, a team member or an AI interviewer' },
        { title: 'Assignment', body: 'A real company problem, due in days' },
        { title: 'Walkthrough or case', body: 'They push on your numbers' },
        { title: 'Team round', body: 'The people you would work with' },
        { title: 'Founder round', body: 'Judgement, ambition, why us' },
      ],
      source: [
        { label: 'Manifest AI / BIK job post (case round)', url: S.bik.url },
        { label: 'Reported loops on this page', url: '#loops' },
      ],
    },
    chartSourceLabel: 'Glassdoor reviews and job posts in the loops table',
    chartNote:
      'A Ditto Insurance round described as “Technical and Case” counts as a case round; its later “fitment assessment” on a live project counts as an assignment. Loops that list only one or two steps (Rocketlane, Nat Habit, MyWays, Animall, Jumpstart, Weekday AI) are not counted.',
    movesTitle: 'Six moves founders reward in every round',
    movesLabel: 'Weak vs strong moves in a Founder’s Office interview',
    moves: [
      {
        label: 'First 30 seconds',
        weak: 'Restates the question',
        strong: 'Gives the answer, then the reasons',
      },
      {
        label: 'Numbers',
        weak: 'No number, or a guess with no logic',
        strong: 'An estimate with stated assumptions and a sanity check',
      },
      {
        label: 'The assignment',
        weak: '20 slides of research',
        strong: 'One recommendation, the numbers, and the first 30 days',
      },
      {
        label: 'Ownership',
        weak: '“I helped with…”',
        strong: 'What you started, and what changed, with a number',
      },
      {
        label: 'Under pushback',
        weak: 'Defends the deck',
        strong: 'Updates the call and says which fact changed it',
      },
      {
        label: 'Your questions',
        weak: 'Asks about perks and titles',
        strong: 'Asks what the founder wants off their plate in 90 days',
      },
    ],
    movesSources: [
      { label: 'Manifest AI / BIK', url: S.bik.url },
      { label: 'Rocketlane hire', url: S.rocketlane.url },
      { label: 'Ditto Insurance reviews', url: S.ditto.url },
    ],
    insight: {
      title: 'If you fix one thing',
      body: 'Treat the assignment as the interview. It appears in {share:written} of the {nFull} complete loops we mapped, and a Rocketlane hire wrote that the take-home carries “a good amount of weightage”. Lead it with one recommendation and the numbers behind it.',
    },
    loopsIntro:
      'Every loop below links to the Glassdoor review or the job post it comes from. Dates are as the source gives them: the interview month when the review says it, otherwise the month the review was posted.',
    loopsAria: 'Founder’s Office interview loops by company',
    indiaMeta: 'India · startups in Bengaluru, Delhi NCR, Mumbai and Chennai',
    officialLabel: 'Company job post',
    officialSub: 'from company job posts',
  },
  metaTitle: 'Founder’s Office Interview Tips 2026: Round by Round',
  metaDescription:
    'Founder’s Office interview tips for every round, from {nLoops} mapped loops (Ditto, Rocketlane, Hike): the assignment, case, founder round, weak vs strong answers.',
  h1: 'Founder’s Office interview tips, round by round',
  kicker: 'Interview tips · {nLoops} loops mapped · {nCompanies} companies',
  directAnswer:
    'Expect a first screen, a take-home assignment on a real company problem and a round with the founder; about half of the loops we mapped add a case or team round ({minRounds}–{maxRounds} rounds in all). Win the assignment: one recommendation, numbers that add up, a 30-day plan.',
  checked: '2026-12-03',

  loops: [
    {
      company: 'Ditto Insurance',
      level: 'Founders’ Office, Bengaluru',
      region: 'India',
      kind: 'reported',
      when: 'Review posted Sep 2026 (offer accepted)',
      date: '2026-09',
      src: S.ditto,
      rounds: [
        { name: 'HR screen (team management experience was mandatory)', type: 'recruiter' },
        { name: 'Assignment', type: 'written' },
        { name: 'Technical and case round', type: 'strategy' },
        { name: 'Founders round', type: 'final' },
        { name: 'Fitment assessment on a live company project', type: 'written' },
        { name: 'Founder again', type: 'final' },
      ],
    },
    {
      company: 'Pointo',
      level: 'Founders’ Office Intern, Bengaluru',
      region: 'India',
      kind: 'reported',
      when: 'Apr 2026 (review posted Jun 2026, offer accepted)',
      date: '2026-04',
      src: S.pointo,
      rounds: [
        { name: 'Student screening', type: 'recruiter' },
        { name: '2–3 assignment rounds for those selected', type: 'written' },
        { name: 'Interview with a Founder’s Office associate', type: 'screen' },
        { name: 'Final interview with the founder', type: 'final' },
      ],
    },
    {
      company: 'Myedspace',
      level: 'Founders’ Office',
      region: 'Global',
      kind: 'reported',
      when: 'Review posted May 2026 (offer accepted)',
      date: '2026-05',
      src: S.myedspace,
      rounds: [
        { name: 'Video task', type: 'written' },
        { name: '“A very thorough Founder interview”', type: 'final' },
        { name: 'In-person case study with the Founders’ Team', type: 'strategy' },
        { name: 'Meeting with the other founder', type: 'final' },
      ],
    },
    {
      company: 'Manifest AI / BIK',
      level: 'Founder’s Office (job post)',
      region: 'India',
      kind: 'official',
      when: 'Posted 13 Mar 2026',
      src: S.bik,
      rounds: [
        { name: 'Past experience and screening', type: 'recruiter' },
        { name: 'Scenario testing: a case-based round', type: 'strategy' },
        { name: 'Culture fit and stakeholder engagement', type: 'behavioural' },
      ],
    },
    {
      company: 'Hike',
      level: 'Founder’s Office – PM',
      region: 'India',
      kind: 'reported',
      when: 'Review posted Oct 2025 (no offer)',
      date: '2025-10',
      src: S.hike,
      rounds: [
        { name: 'One or two hour-long rounds (“1-2 Hr rounds”)', type: 'screen' },
        { name: 'Assignment round', type: 'written' },
        { name: 'Senior manager from the Founder’s Office', type: 'screen' },
        { name: 'Founder', type: 'final' },
      ],
    },
    {
      company: 'Apna',
      level: 'Founders Office, Bengaluru',
      region: 'India',
      kind: 'reported',
      when: 'Aug 2021 (review posted Oct 2021, offer accepted)',
      date: '2021-08',
      src: S.apna,
      rounds: [
        { name: 'One-on-one with a team member', type: 'screen' },
        { name: 'One-on-one with the hiring manager', type: 'screen' },
        {
          name: 'Working session on the offline assignment with the core team',
          type: 'written',
        },
        { name: 'Hiring manager: formalities', type: 'screen' },
      ],
    },
    {
      company: 'Weekday AI',
      level: 'Founder’s Office, Bengaluru (job post)',
      region: 'India',
      kind: 'official',
      when: 'Posted 22 Jan 2026',
      src: S.weekday,
      partial: true,
      rounds: [
        { name: 'Small assignment', type: 'written' },
        { name: 'Two interview rounds (not described)', type: 'screen' },
      ],
    },
    {
      company: 'Rocketlane',
      level: 'Founders’ Office, Chennai',
      region: 'India',
      kind: 'reported',
      when: 'Apr 2024 (review posted Apr 2026, offer accepted)',
      date: '2024-04',
      src: S.rocketlane,
      partial: true,
      rounds: [
        { name: '4 to 5 conversations (order not given)', type: 'screen' },
        { name: 'Take-home assignment “with a good amount of weightage”', type: 'written' },
      ],
    },
    {
      company: 'Nat Habit',
      level: 'Founders’ Office, New Delhi',
      region: 'India',
      kind: 'reported',
      when: 'Apr 2025 (offer accepted)',
      date: '2025-04',
      src: S.natHabit,
      partial: true,
      rounds: [
        { name: 'Two first rounds (not described)', type: 'screen' },
        { name: 'Assignment round, 2–3 hours', type: 'written' },
      ],
    },
    {
      company: 'Jumpstart',
      level: 'Founder Associate',
      region: 'Global',
      kind: 'reported',
      when: 'Review posted Apr 2026 (no offer)',
      date: '2026-04',
      src: S.jumpstart,
      partial: true,
      rounds: [{ name: 'Startup-style case study', type: 'strategy' }],
    },
    {
      company: 'MyWays',
      level: 'Founders’ Office, Bengaluru',
      region: 'India',
      kind: 'reported',
      when: 'Mar 2025 (review posted Apr 2025, no offer)',
      date: '2025-03',
      src: S.myWays,
      partial: true,
      rounds: [{ name: 'CV-based first round run by an AI interviewer', type: 'recruiter' }],
    },
    {
      company: 'Animall',
      level: 'Founders’ Office',
      region: 'India',
      kind: 'reported',
      when: 'Review posted Jul 2024 (no offer)',
      date: '2024-07',
      src: S.animall,
      partial: true,
      rounds: [{ name: 'One guesstimate', type: 'strategy' }],
    },
  ],

  rounds: [
    {
      id: 'screen',
      type: 'recruiter',
      name: 'HR or first screen',
      short: 'First screen',
      minutes: '15–60 min',
      tests:
        'Whether your story fits a generalist role: what you have owned end to end, why you want to sit next to a founder, and any must-have (Ditto’s HR screen required team management experience). Some startups now run this round with an AI interviewer that adapts to your answers.',
      doThis: [
        'Have a 60-second story that ends with one thing you started and its result in a number.',
        'Say why a Founder’s Office role, not just why this company: you want to learn how decisions get made.',
        'Ask which rounds follow and whether there is an assignment, so you can block time for it.',
      ],
      avoid: [
        'Calling it a stepping stone to “become a founder” in the first minute.',
        'A walkthrough of every job on your CV.',
      ],
      weak: '“I am a quick learner and I can do anything the founder needs.”',
      strong:
        '“I ran sponsorships for our college fest end to end: 14 brands, ₹9 lakh raised, contracts and delivery. I want to own messy problems like that next to a founder.”',
      why: 'The strong version proves the generalist habit with one owned result instead of claiming it.',
      evidence: [
        {
          who: 'Ditto Insurance hire, Bengaluru, Sep 2026',
          quote: '1st round was HR screening call they needed mandatory team management experience',
          src: S.ditto,
        },
        {
          who: 'MyWays candidate, Bengaluru, Mar 2025',
          quote:
            'mainly first round was cv based and the ai changes questions beased on your response',
          src: S.myWays,
        },
        {
          who: 'Manifest AI / BIK',
          quote: 'Exploration of prior roles, ownership examples, and problem-solving approach.',
          src: S.bik,
          official: true,
        },
      ],
      selfCheck: [
        'My story is under 90 seconds',
        'It ends with one thing I started and a number',
        'I asked about the assignment and the rounds',
      ],
      practice: { label: 'Motivation and fit questions', href: '/founders-office#q-fit' },
    },
    {
      id: 'assignment',
      type: 'written',
      name: 'Assignment or take-home task',
      short: 'Assignment',
      minutes: '2–3 hours of work, due in days',
      tests:
        'Whether you can take a real, messy company problem and come back with a clear recommendation, clean numbers and a plan someone could act on Monday. It is often the most weighted round.',
      doThis: [
        'Open with your recommendation in one sentence, then the 3 reasons and the numbers.',
        'Show the arithmetic in a sheet they can open; state every assumption.',
        'End with a first-30-days plan: who you would talk to, what you would test, the metric.',
        'Time-box it. If the brief is huge, say what you left out and why.',
      ],
      avoid: [
        'A long research dump with no call.',
        'Numbers that do not reconcile, or Excel you cannot explain live.',
      ],
      weak: '“Here is an overview of the market, the competitors and some ideas we could try.”',
      strong:
        '“Do not launch in tier-2 next quarter. Payback there is 14 months against 6 in our metros. Instead, test two cities with 3 partners for 6 weeks; here is the sheet.”',
      why: 'A founder reads the first line and decides whether to keep reading. A call with a number earns the rest of the deck.',
      evidence: [
        {
          who: 'Rocketlane hire, Chennai',
          quote: 'a take-home assignment which will carry a good amount of weightage.',
          src: S.rocketlane,
        },
        {
          who: 'Nat Habit hire, New Delhi, Apr 2025',
          quote: 'the assignment round is a bit tricky and tough.',
          src: S.natHabit,
        },
        {
          who: 'Ditto Insurance candidate, Bengaluru, Jun 2024',
          quote:
            "I believe you need to have excellent Excel skills otherwise this role isn't for you.",
          src: S.ditto,
        },
      ],
      selfCheck: [
        'My first line is a recommendation',
        'Every number traces to a stated assumption',
        'I ended with a first-30-days plan and one metric',
        'I can defend the sheet live',
      ],
      practice: { label: 'Case and assignment questions', href: '/founders-office#q-cases' },
    },
    {
      id: 'case',
      type: 'strategy',
      name: 'Case, guesstimate or assignment walkthrough',
      short: 'Case / numbers',
      minutes: '30–60 min',
      tests:
        'How you break a problem down out loud and whether you have a feel for numbers: unit economics, a market size, a metric drop. BIK calls its round “scenario testing”; at Ditto it was a technical and case round; others walk through your assignment and push on it.',
      doThis: [
        'Restate the goal, then split the problem into 2–4 parts before you calculate.',
        'Round numbers aloud and sanity-check the answer against something you know.',
        'Know unit economics cold: CAC, contribution margin, payback.',
        'When they push on your assignment, change your call if the new fact matters, and say so.',
      ],
      avoid: [
        'Silent maths for two minutes.',
        'Ending on “it depends”: some interviewers want a final number, not only the approach.',
        'Defending a number after it has been shown wrong.',
      ],
      weak: '“The cafe chain probably makes a lot, maybe a few crores a month.”',
      strong:
        '“20 outlets, about 300 orders a day each at ₹250: roughly ₹4.5 crore a month. Weekends skew it up, so I would say ₹4.5–5 crore. Shall I check it against rent?”',
      why: 'The strong answer shows the structure, the arithmetic and a sanity check in under a minute, which is what a guesstimate round scores.',
      evidence: [
        {
          who: 'Manifest AI / BIK',
          quote:
            'Case-based round to evaluate structured thinking, ability to drive cross-functional projects, and handling ambiguity.',
          src: S.bik,
          official: true,
        },
        {
          who: 'Rocketlane hire, Chennai',
          quote:
            'The interview rounds are focussed on your ability to break problem statements down,',
          src: S.rocketlane,
        },
        {
          who: 'Myedspace hire, May 2026',
          quote:
            'A number of numerical / financial related questions - generally relating to unit economics.',
          src: S.myedspace,
        },
        {
          who: 'Animall candidate, Jul 2024',
          quote: 'interviewer was adamant to get right answer than see approach.',
          src: S.animall,
        },
        {
          who: 'Hike candidate, Oct 2025',
          quote: 'Unit economics of my business',
          src: S.hike,
        },
      ],
      selfCheck: [
        'I split the problem before calculating',
        'I said my assumptions out loud',
        'I sanity-checked the final number',
      ],
      practice: { label: 'Case and guesstimate questions', href: '/founders-office#q-cases' },
    },
    {
      id: 'team',
      type: 'screen',
      name: 'Team or hiring-manager round',
      short: 'Team round',
      minutes: '30–60 min',
      tests:
        'Whether the people you would support can work with you: a Founder’s Office associate, a senior manager from the founder’s team, or the core team in a working session on your assignment. They look for structure, follow-through and how you handle a founder who changes priorities.',
      doThis: [
        'Bring one example of a cross-team project you ran, with how you kept it on track.',
        'Ask what the team’s hardest open problem is and react to it with a first step.',
        'In a working session, ask questions as a colleague would, not as a candidate.',
      ],
      avoid: [
        'Talking down to the team because you will “report to the founder”.',
        'Vague answers about “stakeholder management” with no example.',
      ],
      weak: '“I am very good at managing stakeholders and keeping everyone aligned.”',
      strong:
        '“Our launch needed sales, ops and tech. I set one weekly 20-minute call and a shared tracker; we shipped in 5 weeks instead of 8. What is stuck across teams here?”',
      why: 'The strong answer gives a mechanism and a result, then turns the round into a working conversation.',
      evidence: [
        {
          who: 'Apna hire, Bengaluru, Aug 2021',
          quote:
            'working session on offline assignment with the core team members that one would be working for',
          src: S.apna,
        },
        {
          who: 'Pointo intern hire, Bengaluru, Apr 2026',
          quote: 'and an interview taken by the founders office associate',
          src: S.pointo,
        },
        {
          who: 'Myntmore intern candidate, Mumbai, Mar 2026',
          quote: "How will you manage work if the boss isn't avaliable for a week.",
          src: S.myntmore,
        },
      ],
      selfCheck: [
        'I gave a mechanism, not an adjective',
        'My example had a before and after',
        'I asked about the team’s hardest problem',
      ],
      practice: {
        label: 'Execution and operations questions',
        href: '/founders-office#q-execution',
      },
    },
    {
      id: 'culture',
      type: 'behavioural',
      name: 'Culture fit and behavioural',
      short: 'Culture fit',
      minutes: '30–45 min',
      tests:
        'Ownership, speed, discretion and how you behave when things are unclear. BIK names ownership, adaptability, speed and attention to detail. Expect “tell me about a time” questions and some that are meant to surprise you.',
      doThis: [
        'Prepare 5 short stories: something you started, a disagreement, a failure, working with little information, and a confidential moment.',
        'Keep each to 2 minutes: situation in one line, what you did, the result with a number.',
        'Answer an odd question straight, then say what you learned.',
      ],
      avoid: [
        'Stories where “we” did everything and your part is unclear.',
        'Sharing confidential details from a past employer to sound impressive.',
      ],
      weak: '“I do not really have a failure; I always make sure things work out.”',
      strong:
        '“I launched a referral offer without checking margins; it lost ₹40,000 in two weeks. I stopped it, set a margin check for every offer, and the next one paid back.”',
      why: 'Founders hire people who own mistakes quickly. A specific loss, a fix and a rule you made shows judgement.',
      evidence: [
        {
          who: 'Manifest AI / BIK',
          quote:
            'Assessing alignment with BIK’s culture (ownership, adaptability, speed, attention to detail).',
          src: S.bik,
          official: true,
        },
        {
          who: 'Ditto Insurance candidate, Bengaluru, Jun 2024',
          quote: 'Whats the most controversial thing you have done? Why Ditto?',
          src: S.ditto,
        },
      ],
      selfCheck: [
        'My part in the story was clear',
        'There was a number in the result',
        'I kept it under two minutes',
      ],
      practice: { label: 'Behavioural questions', href: '/founders-office#q-behavioural' },
    },
    {
      id: 'founder',
      type: 'final',
      name: 'Founder round',
      short: 'Founder round',
      minutes: '30–60 min, sometimes twice',
      tests:
        'Whether the founder wants you next to them day to day: judgement, ambition, honesty about why you are switching, and whether you understand their business. Ditto’s loop had two founder rounds; Myedspace met both founders.',
      doThis: [
        'Know their business: the product, who pays, one number you can estimate, one risk.',
        'Have a crisp answer for why you are moving from your current track.',
        'Ask what they want off their plate in the first 90 days, then react with how you would start.',
      ],
      avoid: [
        'Flattery about their vision with nothing specific.',
        'Asking about title or the path to “VP” before you know the work.',
      ],
      weak: '“I have always admired your journey and I would love to learn from you.”',
      strong:
        '“Your sign-ups are growing faster than support can handle: two of my test tickets took two days. I would start by mapping where tickets stall. What would you want off your plate first?”',
      why: 'The strong version shows you studied the business, picked a real problem and are ready to start, which is the job.',
      evidence: [
        {
          who: 'Ditto Insurance hire, Bengaluru, Sep 2026',
          quote:
            'Why am i shifting from engineering background to business roles such as founders office.',
          src: S.ditto,
        },
        {
          who: 'Myedspace hire, May 2026',
          quote: 'a very thorough Founder interview',
          src: S.myedspace,
        },
        {
          who: 'Pointo intern hire, Bengaluru, Apr 2026',
          quote: 'final interview with founder.',
          src: S.pointo,
        },
      ],
      selfCheck: [
        'I named one real problem in their business',
        'My “why the switch” was one sentence',
        'I asked what they want off their plate',
      ],
      practice: { label: 'Motivation and fit questions', href: '/founders-office#q-fit' },
    },
  ],

  india: [
    {
      title: 'The assignment is the real interview',
      body: 'Bengaluru, Chennai and Delhi reports all name a take-home or assignment round, and Nat Habit’s took 2–3 hours on its own. Treat it like a work sample: one recommendation, a sheet that adds up, and a plan.',
      src: S.rocketlane,
    },
    {
      title: 'Interns face several assignment rounds',
      body: 'A Pointo intern hire in Bengaluru reported a student screening, then 2–3 assignment rounds for those selected, then an associate round and a final round with the founder.',
      src: S.pointo,
    },
    {
      title: 'Some first rounds are run by an AI interviewer',
      body: 'A MyWays candidate in Bengaluru said the first, CV-based round was run on an AI interview platform that changed questions based on the answers. Practise speaking your story out loud, not just writing it.',
      src: S.myWays,
    },
    {
      title: 'Protect your time on take-homes',
      body: 'One Ditto Insurance candidate in March 2025 called the assignment “just a market survey” and said they were ignored after submitting it. Ask how long the task should take and when you will hear back before you start.',
      src: S.ditto,
    },
  ],

  decision: [
    {
      you: 'A fresher or intern applying to startups',
      focus: 'The assignment rounds and the founder round',
      firstStep: 'Do one 2-hour mock assignment this week: one recommendation, one sheet, one plan',
      effort: 'High',
    },
    {
      you: 'An engineer moving to a business role',
      focus: 'Why the switch, unit economics, and a case answered out loud',
      firstStep: 'Write your one-sentence “why I am switching” and practise 3 guesstimates aloud',
      effort: 'Medium',
    },
    {
      you: 'A consultant or analyst (2–5 years)',
      focus: 'Turning analysis into a call; operating examples, not slides',
      firstStep: 'Rewrite two projects as decision, what changed, the number',
      effort: 'Medium',
    },
    {
      you: 'Someone who has run a team or a small business',
      focus: 'The team round and the founder round: mechanisms and judgement',
      firstStep: 'Prepare 5 stories, including one failure with a number',
      effort: 'Low',
    },
  ],

  week: [
    {
      when: '7 days before',
      items: [
        'Ask which rounds you will face and whether there is an assignment',
        'Use their product for a week and write down 3 problems you saw',
        'Write 5 stories with a number in each',
      ],
    },
    {
      when: 'Assignment days',
      items: [
        'Write the one-line recommendation before you start the slides',
        'Build the numbers in a sheet and check every total',
        'Add a first-30-days plan and one metric',
      ],
    },
    {
      when: 'The day before',
      items: [
        'Do 2 guesstimates and 1 unit-economics question out loud, timed',
        'Practise defending your assignment against three tough questions',
        'Do a full mock interview out loud',
      ],
    },
    {
      when: 'After each round',
      items: [
        'Write down every question within an hour',
        'Fix your weakest answer before the founder round',
      ],
    },
  ],

  sources: [
    S.bik,
    S.weekday,
    S.ditto,
    S.rocketlane,
    S.pointo,
    S.myedspace,
    S.hike,
    S.apna,
    S.natHabit,
    S.jumpstart,
    S.myWays,
    S.animall,
    S.myntmore,
  ],

  faqs: [
    {
      q: 'How many rounds are there in a Founder’s Office interview?',
      a: 'In the {nFull} complete loops we mapped, candidates faced {minRounds} to {maxRounds} rounds (median {medRounds}), counting the first screen and the assignment. Most include a take-home assignment and at least one round with the founder.',
    },
    {
      q: 'What is asked in a Founder’s Office assignment?',
      a: 'A real company problem, shared in advance. Reported examples include how to improve the company’s customer service (Ditto Insurance) and a problem statement to solve before a working session with the team (Apna). Lead with one recommendation, show the numbers in a sheet, and end with a first-30-days plan. Ask how long it should take before you start.',
    },
    {
      q: 'What does a good Founder’s Office assignment answer look like?',
      a: 'One page a founder can read in two minutes. Line 1: your recommendation. Then 3 reasons, each with a number. Then a link to the sheet with every assumption labelled. Then a first-30-days plan: who you would talk to, what you would test, and the one metric that tells you it worked. Close with what you left out and why. Reported topics include improving customer service (Ditto Insurance), a problem statement for a working session (Apna) and a video task (Myedspace).',
    },
    {
      q: 'Are there guesstimates in a Founder’s Office interview?',
      a: 'Often. Reported rounds include a guesstimate (Animall), a technical and case round (Ditto Insurance), numerical and unit-economics questions (Myedspace) and a startup-style case study (Jumpstart). Practise splitting the problem, stating assumptions and sanity-checking the answer out loud.',
    },
    {
      q: 'What does the founder ask in the final round?',
      a: 'Reported founder rounds ask why you want this role, why you are switching tracks, and about your past work. Expect the founder to test whether you understand their business, so bring one real problem you noticed and how you would start on it.',
    },
    {
      q: 'Do I need Excel for a Founder’s Office role?',
      a: 'Usually yes. A Ditto Insurance candidate wrote that you need excellent Excel skills for the role, and most assignments involve numbers. Be able to build and explain a simple model live.',
    },
    {
      q: 'How do I practise for a Founder’s Office interview?',
      a: 'Do one timed mock assignment, answer real case and behavioural questions out loud, and score each answer with the checklist for its round on this page. Then do a full mock interview so you practise under pressure.',
    },
  ],
}

export default FOUNDERS_OFFICE_TIPS
