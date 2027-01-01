import type { CoverLetterKit } from './types'

// Research: docs/briefs/2026-12-04-founders-office-cover-letter.md (every page below opened 4 Dec 2026).
// Job posts: cover letter status from the application form where we could see it (Karya, Emergent,
// Gushwork); otherwise from the post text ("not mentioned"), and the note says the form was not seen.
// Terms: counted only when the word itself is on the post (checked one by one).
// Samples: Riya Sharma, Aarav Gupta, Meera Iyer and every company/college here are fictional.
// Riya's facts match her sample resume in data/roleKits/founders-office.ts.

const RG = 'https://www.resumego.net/research/cover-letters/'
const RGEN = 'https://resumegenius.com/blog/cover-letter-help/cover-letter-statistics'
const YALE = 'https://arxiv.org/html/2509.25054v2'
const MIT = 'https://capd.mit.edu/resources/how-to-write-an-effective-cover-letter/'
const VC1752 = 'https://www.1752.vc/learn/startup-cover-letter'
const SOF = 'https://theschooloffuture.com/resources/founders-office-roles-india'
const NEXTPLAY = 'https://nextplayso.substack.com/p/extremely-practical-advice-for-getting'
const GUSHWORK = 'https://jobs.lever.co/gushwork/bdcb4767-be80-428a-8455-b9eddc0008c4/apply'
const KARYA = 'https://job-boards.greenhouse.io/karya/jobs/5464495008'
const EMERGENT = 'https://job-boards.greenhouse.io/emergentlabsinc/jobs/4028986009'
const WEEKDAY = 'https://apply.workable.com/weekday-1/jobs/view/0D7E4172B7'
const ROUND =
  'https://portfolio.joinef.com/companies/round-treasury-2-47a20e80-0f37-4096-abfb-476f2020c43e/jobs/90774991-founder-s-associate-london'

export const FOUNDERS_OFFICE_COVER_LETTER: CoverLetterKit = {
  slug: 'founders-office',
  updated: '2027-01-01',
  metaTitle: 'Founder’s Office Cover Letter: 3 Samples and Founder Email',
  metaDescription:
    'Founder’s Office cover letter samples plus the short email to the founder: what to write at each startup stage, a 30-day plan line and a Word template.',
  h1: 'Founder’s Office cover letter: samples and the email to the founder',
  directAnswer:
    'Write to the founder, not to HR. In 150 to 300 words, tell them about a mess you took on and closed, name one thing in their business you would start on in your first 30 days, and ask for 20 minutes. None of the {n} live Founder’s Office posts we checked on {checked} required a letter, so put the effort into the founder’s inbox or the written question on the form.',
  checked: '2026-12-04',
  evidence: [
    {
      value: '53%',
      label: 'higher callback rate for letters tailored to the job, against no letter',
      sub: 'ResumeGo field test, 7,287 fictitious applications, 2019–20. ResumeGo sells writing services.',
      href: RG,
    },
    {
      value: '83%',
      label: 'of 625 US hiring managers say they read most cover letters',
      sub: 'Resume Genius survey run in 2022 (page updated Jan 2026). Self-reported.',
      href: RGEN,
    },
    {
      value: '51%',
      label:
        'drop in the link between letter–job match and callbacks after an AI writing tool launched',
      sub: 'Cui, Dias and Ye (Yale), arXiv paper, about 5M Freelancer.com cover letters, 2023',
      href: YALE,
    },
  ],
  jobPosts: [
    {
      company: 'Karya',
      title: 'Founder’s Associate',
      location: 'Bengaluru',
      region: 'India',
      url: KARYA,
      coverLetter: 'optional',
      coverLetterNote: 'Greenhouse form: Cover Letter upload, not marked required',
      terms: [
        'ownership',
        'ambiguity',
        'stakeholder',
        'communication',
        'investors / fundraising',
        'strategy',
        'operations',
        'AI',
      ],
    },
    {
      company: 'Emergent',
      title: 'Founder’s Office, Growth',
      location: 'Bengaluru',
      region: 'India',
      url: EMERGENT,
      coverLetter: 'none',
      coverLetterNote: 'Greenhouse form: resume, LinkedIn, website; no letter field',
      terms: [
        'ownership',
        'stakeholder',
        'execution',
        'communication',
        'strategy',
        'operations',
        'AI',
      ],
    },
    {
      company: 'Gushwork',
      title: 'Founder’s Office (New Products)',
      location: 'Bengaluru',
      region: 'India',
      url: GUSHWORK,
      coverLetter: 'none',
      coverLetterNote:
        'Lever form: no letter field; required question “What’s the coolest thing you have built”',
      terms: ['AI'],
    },
    {
      company: 'Origin (10xConstruction)',
      title: 'Founders Office',
      location: 'Bengaluru',
      region: 'India',
      url: 'https://apply.workable.com/origin-10x/jobs/view/4BAA78538D',
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (Workable form not seen)',
      terms: [
        'ownership',
        'ambiguity',
        'stakeholder',
        'execution',
        'communication',
        'investors / fundraising',
        'special projects',
        'strategy',
        'operations',
        'hiring',
        'AI',
      ],
    },
    {
      company: 'Weekday',
      title: 'Founder’s Office',
      location: 'Bengaluru',
      region: 'India',
      url: WEEKDAY,
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned; a small assignment comes first (form not seen)',
      terms: ['ambiguity'],
    },
    {
      company: 'Timble Technologies',
      title: 'Founder’s Office',
      location: 'Delhi NCR',
      region: 'India',
      url: 'https://cutshort.io/job/Founder-s-Office-Delhi-Gurugram-Noida-Ghaziabad-Faridabad-Timble-Technologies-ZZ3FaK7I',
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the Cutshort post',
      terms: [
        'ownership',
        'stakeholder',
        'communication',
        'investors / fundraising',
        'strategy',
        'operations',
        'AI',
      ],
    },
    {
      company: 'Drivetrain',
      title: 'Program Manager, Founders Office',
      location: 'Remote, India',
      region: 'India',
      url: 'https://jobs.lever.co/drivetrain/47a21fb7-a1fa-4852-ba68-57bd5ba47be0',
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned; the post also gives an email to apply to',
      terms: ['ownership', 'stakeholder', 'communication', 'strategy', 'operations'],
    },
    {
      company: 'Flex',
      title: 'Founder’s Associate, Strategy',
      location: 'Miami or New York',
      region: 'US',
      url: 'https://jobs.lever.co/Flex/429ab6a3-0f5e-496b-b74d-49d2238dbdb9',
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (form not seen)',
      terms: [
        'Excel / spreadsheet',
        'SQL',
        'ownership',
        'ambiguity',
        'execution',
        'investors / fundraising',
        'strategy',
        'hiring',
        'AI',
      ],
    },
    {
      company: 'CozmoX AI (YC W22)',
      title: 'Founder’s Associate',
      location: 'San Francisco Bay Area',
      region: 'US',
      url: 'https://www.workatastartup.com/jobs/83110',
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (YC form needs a login)',
      terms: [
        'ownership',
        'ambiguity',
        'execution',
        'communication',
        'investors / fundraising',
        'special projects',
        'strategy',
        'operations',
        'hiring',
        'GTM',
      ],
    },
    {
      company: 'Just Words (YC W24)',
      title: 'Chief of Staff (Founder’s Office)',
      location: 'San Francisco',
      region: 'US',
      url: 'https://www.workatastartup.com/jobs/81297',
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (YC form needs a login)',
      terms: [
        'ownership',
        'ambiguity',
        'execution',
        'communication',
        'investors / fundraising',
        'special projects',
        'strategy',
        'operations',
        'GTM',
        'AI',
      ],
    },
    {
      company: 'Bezos.ai',
      title: 'Founders Associate',
      location: 'London, hybrid',
      region: 'UK',
      url: 'https://apply.workable.com/bezos/jobs/view/FBA699D576',
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (Workable form not seen)',
      terms: [
        'Excel / spreadsheet',
        'ownership',
        'ambiguity',
        'execution',
        'communication',
        'investors / fundraising',
        'strategy',
        'operations',
        'hiring',
        'AI',
      ],
    },
    {
      company: 'CIC',
      title: 'Founder’s Associate (AI Orchestration & Media)',
      location: 'Warsaw, hybrid',
      region: 'Europe',
      url: 'https://jobs.lever.co/cic/4aba75cc-7ca0-4c59-b742-b6ef9a9e2bfc',
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned; asks how you used AI tools in the application',
      terms: ['ownership', 'communication', 'AI'],
    },
  ],
  decision: [
    {
      situation: 'The form asks a written question (“coolest thing you have built”, “why us”)',
      doThis:
        'Answer it as a mini letter: one thing you owned, the number, and one line on why this company.',
      length: '80–150 words',
      effort: 'High',
    },
    {
      situation: 'The form has an optional cover letter upload (Greenhouse)',
      doThis:
        'Upload the full one-page letter. Name the founder if you can find them, and attach or link your memo.',
      length: '200–300 words',
      effort: 'High',
    },
    {
      situation: 'You can reach the founder (email on the post, LinkedIn, a mutual)',
      doThis:
        'Send a short note in the email body with a one-page memo on a problem you noticed. This is the letter founders actually read.',
      length: '100–200 words',
      effort: 'High',
    },
    {
      situation: 'Someone is referring you',
      doThis:
        'Write a 4–5 line note the referrer can forward as it is: role, one result, the memo link.',
      length: '60–100 words',
      effort: 'Medium',
    },
    {
      situation: 'Lever, Workable or Cutshort form with no letter field',
      doThis:
        'Skip the letter on the form. Apply, then send the founder the short note within a day.',
      length: '0 on the form',
      effort: 'Medium',
    },
    {
      situation: 'Campus placement drive',
      doThis: 'Follow the placement cell’s format. Put the effort into the one-page CV and a memo.',
      length: 'As asked',
      effort: 'Low',
    },
  ],
  lengthGuides: [
    {
      label: '1752vc (VC firm)',
      sub: '“100 to 200 words” for a startup cover note',
      min: 100,
      max: 200,
      href: VC1752,
    },
    {
      label: 'Hiring managers’ average',
      sub: 'average preferred length 400 words, Resume Genius 2022',
      min: 400,
      max: 400,
      href: RGEN,
    },
  ],
  structure: [
    {
      title: 'The role and your one thing',
      body: 'The exact title, who you are in one line, and the thing you are proudest of owning. Two or three sentences.',
    },
    {
      title: 'One ownership story',
      body: 'A mess nobody owned, why it became yours, what you did with your own hands, the number. The longest paragraph.',
    },
    {
      title: 'Their problem, your first 30 days',
      body: 'One specific problem you noticed in their business and how you would start on it. Attach or link a one-page memo.',
    },
    {
      title: 'The ask',
      body: 'One more line of range if you have it, then a 20-minute call or a paid trial project.',
    },
  ],
  story: [
    {
      title: 'The mess',
      body: 'What was broken or missing, and why the founder cared. “Pune had to be live before the Series A, and nobody owned it.”',
    },
    {
      title: 'Why it was yours',
      body: 'Were you asked, or did you pick it up? Founders hire people who take work that has no owner.',
    },
    {
      title: 'What you did yourself',
      body: 'Two or three hands-on moves: signed three dark stores, hired 14 people, rode along with delivery for a day.',
    },
    {
      title: 'The number',
      body: 'What changed and how fast: 1,100 orders a month by week 10 at a ₹410 CAC.',
    },
    {
      title: 'What stayed',
      body: 'What still runs without you: the playbook, the tracker, the process. It shows you close loops.',
    },
  ],
  guide: {
    toc: 'Match the stage',
    title: 'What to write about at each startup stage',
    sub: 'The work changes as the company grows. Check the stage on the post or the founder’s LinkedIn, then pick your story.',
    columns: [
      'Stage',
      'What likely sits on the founder’s desk',
      'Tell a story about',
      'A first-30-days line that fits',
    ],
    rows: [
      [
        'Pre-seed or seed, under about 15 people',
        'Early customers, first hires, anything nobody has time for',
        'Starting from nothing with little money',
        'I would call the last 20 people who stopped using the product and bring you their words, not a summary.',
      ],
      [
        'Series A, about 15 to 80 people',
        'A second city, channel or product, and the first repeatable process',
        'Something you launched and then handed over',
        'I would write down how the first city was opened, then mark the steps that only work because you are in the room.',
      ],
      [
        'Series B and later',
        'Planning, board material, projects that cross several teams',
        'Getting leaders who disagreed to one decision',
        'I would list every running project with its owner and cost, and bring you the three that should stop.',
      ],
      [
        'Bootstrapped or family business',
        'Cash, vendors, systems still on paper',
        'Saving money or moving a manual process without losing people',
        'I would sit with accounts for a week and find out which payments are made late and why.',
      ],
    ],
    note: 'Headcounts are a rough guide, not a rule. If the post names a project, write about that instead.',
  },
  metricFinder: [
    {
      kind: 'Scale',
      ask: 'How many people, stores, customers, cities or rupees did the work touch?',
      example: '3 dark stores, 14 hires, 1,100 orders a month',
      noJob: 'Sponsors closed, attendees, volunteers you led',
    },
    {
      kind: 'Speed',
      ask: 'How long did it take, or how much faster does it run now?',
      example: 'Investor update prep went from 4 days to 1',
      noJob: 'Days from idea to launch for an event or project',
    },
    {
      kind: 'Money',
      ask: 'Revenue won, cost cut or cash raised, in a figure finance would agree with.',
      example: '₹410 CAC in a new city',
      noJob: 'Sponsorship raised against last year',
    },
    {
      kind: 'Process',
      ask: 'What used to live in WhatsApp or someone’s head, and where does it live now?',
      example: 'Refunds moved to a form and tracker; 4 days to 1',
      noJob: 'A shared sheet that replaced three WhatsApp groups',
    },
    {
      kind: 'Trust',
      ask: 'What did the founder or your manager hand you after the first win?',
      example: 'Asked to own the Series A data room',
      noJob: 'What your E-Cell head or professor gave you next',
    },
  ],
  rewrite: {
    weak: {
      id: 'weak',
      level: 'Before',
      who: 'Riya Sharma (sample)',
      context: 'The first draft most people send',
      greeting: 'Dear Hiring Team,',
      paragraphs: [
        {
          role: 'Opening',
          text: 'I am writing to apply for the Founder’s Office position at your fast-growing startup. I am a highly driven, entrepreneurial self-starter with a passion for solving problems and a strong bias for action.',
        },
        {
          role: 'Claims',
          text: 'I thrive in ambiguity and have experience across strategy, operations, growth and fundraising. I am a strong communicator, a quick learner and comfortable wearing many hats in a fast-paced environment.',
        },
        {
          role: 'Fit',
          text: 'I am excited by your vision and believe I can add a lot of value to the founding team and help take the company to the next level.',
        },
        {
          role: 'Close',
          text: 'Please find my resume attached. I look forward to hearing from you.',
        },
      ],
      signoff: 'Best regards,\nRiya Sharma',
    },
    moves: [
      {
        label: 'Greeting',
        weak: '“Dear Hiring Team”',
        strong: 'The founder by first name; at a small startup they may read it themselves',
      },
      {
        label: 'Opening',
        weak: '“Highly driven, entrepreneurial self-starter”',
        strong: 'The exact role and the one thing you are proudest of owning',
      },
      {
        label: 'Proof',
        weak: '“I thrive in ambiguity”',
        strong: 'One mess told as: the mess, why it was yours, what you did, the number',
      },
      {
        label: 'Range',
        weak: '“Strategy, operations, growth and fundraising”',
        strong: 'One hands-on story, plus one line on a second area with its own number',
      },
      {
        label: 'Why them',
        weak: '“Excited by your vision”',
        strong: 'One problem you noticed in their business and what you would do first',
      },
      {
        label: 'Close',
        weak: '“I look forward to hearing from you”',
        strong: 'A 20-minute call or a paid trial project, with a one-page memo attached',
      },
    ],
  },
  samples: [
    {
      id: 'experienced',
      level: '2–5 years',
      who: 'Riya Sharma (sample)',
      context:
        'Founder’s Office, Lumen Health (fictional), a 40-person Series A diagnostics startup. Uploaded with a Greenhouse application; the short email below went to the founder.',
      subject: 'Founder’s Office: Riya Sharma, with a one-page memo on home-collection slots',
      greeting: 'Hi Ananya,',
      paragraphs: [
        {
          role: 'The role and your one thing',
          text: 'I am applying for the Founder’s Office role at Lumen Health. For two years I have been the first Founder’s Office hire at Kitebox, a 60-person D2C startup, doing whatever our CEO most needed done that quarter. The work I am proudest of is launching our second city from zero.',
        },
        {
          role: 'One ownership story',
          text: 'Our CEO wanted Pune live before the Series A, and nobody owned it. I found and signed three dark stores, hired 14 people, wrote the vendor contracts and ran a daily stand-up with ops and marketing from one tracker. Two weeks in, orders stalled because riders were refusing far-off deliveries; I rode along for a day, redrew the delivery zones and moved one store. By week 10 Pune was doing 1,100 orders a month at a ₹410 CAC, and my launch checklist became the plan for the next city.',
        },
        {
          role: 'Their problem, your first 30 days',
          text: 'I spent an evening with your app and your recent posts. You mention that home-collection slots sell out by noon. If that holds, my first 30 days would go on finding where slots are lost: routes, cancellations and no-shows, split by area. The attached one-page memo has the three numbers I would watch and a two-week test. Some of it will be wrong, and I would like to hear where.',
        },
        {
          role: 'The ask',
          text: 'I also built the metrics sheet behind six investor updates and our Series A data room, so I am used to numbers a founder signs. Could we talk for 20 minutes next week? I am happy to do a paid trial project first.',
        },
      ],
      signoff: 'Riya Sharma\nriya@example.com · linkedin.com/in/example',
    },
    {
      id: 'fresher',
      level: 'Fresher',
      who: 'Aarav Gupta (sample)',
      context:
        'Founder’s Office, Tinkerbox Robotics (fictional), a seed-stage edtech startup. Uploaded in an optional cover letter field.',
      greeting: 'Dear Kunal,',
      paragraphs: [
        {
          role: 'The role and your one thing',
          text: 'I am a final-year B.Com student at Aravali College, Jaipur, applying for the Founder’s Office role at Tinkerbox. I have not worked at a startup yet, so this letter is about the one thing I have run end to end.',
        },
        {
          role: 'One ownership story',
          text: 'Three weeks before our E-Cell’s annual summit, the title sponsor pulled out and nobody wanted to own the gap. I took it. I built a list of 120 local companies, wrote a one-page pitch, trained two juniors and made 40 calls a day with them. We closed nine sponsors for ₹6.2 lakh, ₹1.4 lakh more than the year before, and I moved payments and deliverables out of three WhatsApp groups into one shared sheet. The summit ran on time for 1,800 students.',
        },
        {
          role: 'Their problem, your first 30 days',
          text: 'Your post says the role will help set up school partnerships in two new states. I called four school coordinators I know in Jaipur to ask how they buy lab kits; three said the decision sits with the trustee, not the principal. My one-page note on what that means for your sales pitch is linked below.',
        },
        {
          role: 'The ask',
          text: 'I can join from June 2027. I would be glad to take a one-week assignment first if that helps you decide.',
        },
      ],
      signoff: 'Thank you,\nAarav Gupta\n[phone] · [email] · Note: example.com/note',
    },
    {
      id: 'switcher',
      level: 'Career switcher',
      who: 'Meera Iyer (sample)',
      context:
        'Founder’s Associate, Northstar Fintech (fictional), Series B, Mumbai. Moving from investment banking.',
      greeting: 'Dear Rohan,',
      paragraphs: [
        {
          role: 'The role and your one thing',
          text: 'I am applying for the Founder’s Associate role at Northstar. For three years I have been an investment banking analyst at Harbour Capital, building the models and decks behind 11 startup fundraises. I want to move to the side of the table where I also run what the model promises.',
        },
        {
          role: 'One ownership story',
          text: 'On a recent deal (shared with the founder’s permission), a lending client’s Series B stalled because investors did not trust its collections numbers. The founder asked me to fix the data, not the deck. I spent two weeks with their ops lead rebuilding the collections cohorts from raw loan files, found that a slice of loans was counted twice across two systems, and wrote the one-page note the CFO sent to every investor. The round closed five weeks later, and the company still uses my cohort sheet in its monthly board pack.',
        },
        {
          role: 'Their problem, your first 30 days',
          text: 'Your post asks for someone to own investor updates and special projects. I can take the monthly investor update off your desk in my first week. In the first 30 days I would also look at why approved users do not take a first loan, with the three numbers I would track, as set out in the attached note.',
        },
        {
          role: 'The ask',
          text: 'Banking hours and startup hours are different kinds of hard, and I am choosing this on purpose. Could we speak for 20 minutes next week?',
        },
      ],
      signoff: 'Regards,\nMeera Iyer',
    },
  ],
  emailNote: {
    subject: 'Founder’s Office: one-page memo on home-collection slots',
    body: 'Hi Ananya,\n\nI applied for the Founder’s Office role today. One line on why: at Kitebox I launched Pune from zero and had it at 1,100 orders a month by week 10.\n\nYou mentioned that home-collection slots sell out by noon, so I wrote a one-page memo on where I think slots are lost and a two-week test (attached). Happy to be told where it is wrong.\n\nWould 20 minutes next week work?\n\nRiya',
  },
  portalAnswer: {
    question: 'What’s the coolest thing you have built?',
    body: 'A sponsorship engine for our college E-Cell summit after the title sponsor pulled out three weeks before the event. I built a list of 120 local companies, wrote the pitch, trained two juniors and made 40 calls a day. We closed nine sponsors for ₹6.2 lakh, ₹1.4 lakh more than the year before, and the shared sheet I set up for payments is still used by the E-Cell. It taught me to take a problem nobody owns and close it. I would like to do that at [company] because [one specific reason].',
    src: { label: 'Gushwork’s Founder’s Office form asks this, required', url: GUSHWORK },
  },
  portals: [
    {
      name: 'Greenhouse',
      whatWeFound:
        'Karya’s form had an optional Cover Letter upload. Emergent’s form had none: resume, LinkedIn and a website link only.',
      doThis:
        'If there is a field, upload the one-page letter as a PDF named Firstname-Lastname-Cover-Letter. Either way, put your memo link in the website field.',
      src: { label: 'Karya Founder’s Associate post', url: KARYA },
    },
    {
      name: 'Lever',
      whatWeFound:
        'Gushwork’s form had no letter field. It asked two required questions instead, prior startup experience and “What’s the coolest thing you have built”, plus current and expected pay.',
      doThis:
        'Treat each written question as a mini letter: one thing you owned and its number. Keep pay in the pay fields, never in the answer.',
      src: { label: 'Gushwork application form', url: GUSHWORK },
    },
    {
      name: 'Workable, Cutshort, YC Work at a Startup',
      whatWeFound:
        'The {none} posts with no field or mention include these. We could not see the Workable and YC forms (YC needs a login); the post text asked for no letter.',
      doThis:
        'Apply, then send the founder the 100–200 word note the same day. That note is your letter.',
    },
    {
      name: 'Email to the founder',
      whatWeFound:
        'Drivetrain’s post gives an email to apply to. A London startup’s Founder’s Associate post (now closed) asked for an email with “your CV, a bit about yourself, and why you want this job!”',
      doThis:
        'Subject line: the role and your memo topic. Body: the email note above. Attach the CV and the memo, nothing else.',
      src: { label: 'Round Treasury post (closed Aug 2026)', url: ROUND },
    },
  ],
  india: [
    {
      title: 'One role, many names',
      body: 'Founder’s Office, Founder’s Associate, Office of the CEO and, at some startups, Chief of Staff. Use the exact title from the post in your first line.',
    },
    {
      title: 'First names, short lines',
      body: 'Many founders will read you on a phone. Use their first name, keep paragraphs to three lines, and put the memo topic in the subject.',
    },
    {
      title: 'CTC stays out of the letter',
      body: 'Gushwork’s form asks for current and expected pay in their own fields. Leave CTC and notice period out of the letter unless the post asks for them there.',
    },
    {
      title: 'Expect a task',
      body: 'Weekday’s post puts a small assignment before two interview rounds. Your memo is a preview of that task, so make it the kind of work you would hand in.',
    },
  ],
  ai: {
    finding:
      'A founder can spot a generated note by what it praises: the vision, the mission, the growth. None of that tells them what you would do on Monday. Use AI to shorten your draft and to argue against your memo. A study of about 5 million Freelancer.com letters found that, once an AI writing tool arrived, a well-matched letter told employers less than before.',
    src: {
      label:
        'Cui, Dias and Ye, “Signaling in the Age of AI: Evidence from Cover Letters”, arXiv 2509.25054',
      url: YALE,
    },
    whatToDo: [
      'Ask it to play the founder and list three objections to your 30-day idea. Answer the best one in the memo.',
      'Keep the facts about their business to what you saw yourself: the app, a store visit, a call.',
      'If the post asks how you used AI (CIC’s does), say so in one line.',
    ],
  },
  checkerTerms: [
    'ownership',
    'ambiguity',
    'strategy',
    'operations',
    'execution',
    'investor',
    'fundraising',
    'hiring',
    'GTM',
    'go-to-market',
    'Excel',
    'SQL',
    'stakeholder',
    'special projects',
    'AI',
  ],
  mistakes: [
    {
      mistake: '“I thrive in ambiguity”',
      fix: 'Almost every post asks for it, so every applicant says it. Show one mess you owned instead and let the founder draw the conclusion.',
    },
    {
      mistake: 'Pitching yourself as a strategist',
      fix: 'Weekday’s post: “You are not coming here for ‘strategy’ roles but for on-ground hands-on work.” Lead with what you did with your own hands.',
    },
    {
      mistake: 'Confidential numbers from your current job',
      fix: 'Use percentages, ranges or growth rates. Founders notice leaks, and discretion is part of the role.',
    },
    {
      mistake: 'Free work with no limit',
      fix: 'Offer a scoped one-page memo or a paid trial. A memo shows how you think without giving away weeks.',
    },
    {
      mistake: 'A memo that tells the founder they are wrong',
      fix: 'You have seen the product for an evening; they have lived with it for years. Write “if this is true, I would test” and invite the correction.',
    },
  ],
  sources: [
    {
      label: 'ResumeGo: Cover letters, just how important are they? (field test 2019–20)',
      url: RG,
    },
    {
      label:
        'Resume Genius: cover letter statistics (625 US hiring managers, 2022; updated Jan 2026)',
      url: RGEN,
    },
    { label: 'Cui, Dias, Ye (Yale): Signaling in the Age of AI, arXiv 2509.25054', url: YALE },
    { label: 'MIT CAPD: How to write an effective cover letter', url: MIT },
    { label: '1752vc: Startup cover letters, do you need one and how to write it', url: VC1752 },
    { label: 'The School of Future: Founder’s Office roles in India (16 Nov 2026)', url: SOF },
    {
      label: 'Next Play (Ben Lang): Practical advice for getting hired at a startup (8 Feb 2026)',
      url: NEXTPLAY,
    },
  ],
  faqs: [
    {
      q: 'Do I need a cover letter for a Founder’s Office role?',
      a: 'Seldom on the form. We opened {n} live posts on {checked}: none required a letter and {optional} had an optional upload. A short note to the founder does the same job and goes straight to the person who decides.',
    },
    {
      q: 'How long should a Founder’s Office cover letter be?',
      a: '150–300 words in four short paragraphs. The VC firm 1752vc suggests 100–200 words for a startup cover note; hiring managers in a Resume Genius survey preferred about 400 on average, so never go past 400: keep the letter to 150–300 words and a founder email to 100–200.',
    },
    {
      q: 'What should a Founder’s Office cover letter include?',
      a: 'The exact role, one problem you owned end to end with a number, one problem you noticed in their business and how you would start on it in the first 30 days, and a small ask: a 20-minute call or a paid trial project.',
    },
    {
      q: 'Should I email the founder directly?',
      a: 'Yes, after you apply. Keep it to 100–200 words, put the role and your memo topic in the subject line, and attach your CV and the memo. Do not send the same note to every startup.',
    },
    {
      q: 'I am a fresher. What do I write in a Founder’s Office cover letter?',
      a: 'One thing you ran end to end, such as an E-Cell event, a college fest sponsorship drive or a side project, with the money, people or time involved. Then one small piece of research on their business. Aarav’s sample above is built that way.',
    },
    {
      q: 'Is a Founder’s Office cover letter different from a Chief of Staff one?',
      a: 'Yes. A Founder’s Office letter proves range and hands-on execution with one story. A Chief of Staff letter leads with the operating rhythm you ran for a leader: reviews, planning and decisions across teams.',
    },
    {
      q: 'What goes in the one-page memo?',
      a: 'One problem, why you think it exists, two or three numbers you would check, and a test that fits in two weeks. State what you do not know. Leave out logos, market-size slides and a list of ten ideas.',
    },
  ],
  template: {
    href: '/downloads/cover-letter-templates/founders-office-cover-letter-template.docx',
    fileName: 'founders-office-cover-letter-template.docx',
  },
  copy: {
    postsNoun: 'Founder’s Office posts',
    promptShape:
      '150 to 300 words, 4 short paragraphs: the exact role and the thing I am proudest of owning; one ownership story told as the mess, why it was mine, what I did myself, the number, what still runs; one problem I noticed in their business and what I would do in the first 30 days; a small ask (a 20-minute call or a paid trial project). Also write a 100-150 word version for an email to the founder.',
    companyPlaceholder: 'e.g. Tinkerbox Robotics',
    lengthTitle: 'A startup note runs 100–200 words; hiring managers’ average is 400',
    needTitle: 'Do you need a cover letter for a Founder’s Office role?',
    storyToc: 'The ownership story',
    structureSub:
      'One page at most, four short paragraphs, 150–300 words. The ownership story gets the most room.',
    storyShareLabel: 'The ownership story',
    storyTitle: 'The one paragraph that does the work: an ownership story',
    storySub:
      'Founders hire someone to take problems off their desk. Show one you took, start to finish.',
    storyFlowLabel: 'The mess → why it was yours → what you did → the number → what stayed',
    storyInsight: {
      title: 'No startup job yet?',
      body: 'A college event, a sponsorship drive or a side project counts if you owned it and can name the money, people or time. Aarav’s letter below is built on one. A list of clubs is not a story.',
    },
    samplesTitle: 'sample Founder’s Office cover letters',
    samplesSub:
      'Experienced, fresher and a banker switching over. Every name, company and number is made up; copy the structure, not the facts.',
    wordsTitle:
      '“Ownership” was on {term:ownership} of {n} posts and “AI” on {term:AI}; Excel on {term:Excel / spreadsheet}',
    wordsSub:
      'Founders ask for traits more than tools: ownership, ambiguity, strategy and communication. Prove one with your story rather than repeating the word.',
    wordsNote:
      'Counted only when the word itself is on the post, so “closes loops” does not count as ownership. “Investors / fundraising” counts investor relations, investor updates and fundraising.',
    portalNote: 'For forms that ask a written question instead of a letter.',
    templateBlurb:
      'Riya’s letter with each paragraph’s job marked in [brackets]. Replace every line with your own facts and delete the sample note.',
    checker: {
      min: 150,
      aim: '150–300',
      max: 350,
      storyHint: 'Add one ownership story: the mess, why it was yours, what you did, the number.',
    },
  },
}
