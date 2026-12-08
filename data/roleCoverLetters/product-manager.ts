import type { CoverLetterKit } from './types'

// Research: docs/briefs/2026-12-08-product-manager-cover-letter.md (every page below opened 8 Dec 2026).
// Job posts: cover letter status from the application form where we could see it (PhonePe, Karya,
// Anthropic on Greenhouse); otherwise from the post text, and the note says the form was not seen.
// Closed posts found during research (Ramp, CRED, Swiggy, HyperVerge, Glean) are left out.
// Terms: counted only when the word itself is on the post (checked one by one).
// Samples: Ishaan Rao, Sana Qureshi, Arjun Menon and every company/college here are fictional.
// Ishaan's facts match his sample CV in data/roleKits/product-manager.ts.

const RG = 'https://www.resumego.net/research/cover-letters/'
const RGEN = 'https://resumegenius.com/blog/cover-letter-help/cover-letter-statistics'
const YALE = 'https://arxiv.org/html/2509.25054v2'
const MIT = 'https://capd.mit.edu/resources/how-to-write-an-effective-cover-letter/'
const PHONEPE = 'https://job-boards.greenhouse.io/phonepe/jobs/7662554003'
const MEESHO_AI = 'https://jobs.lever.co/meesho/95a27bd6-2803-47f0-b159-47398f607a59'
const MEESHO_GROWTH = 'https://jobs.lever.co/meesho/e4aba1e5-ef86-4c50-8985-2e46ff688354'
const KARYA = 'https://job-boards.greenhouse.io/karya/jobs/5205891008'
const PEOPLEBOX =
  'https://www.ycombinator.com/companies/peoplebox/jobs/SZFeWUo-associate-product-manager-apm'
const ASHA =
  'https://cutshort.io/job/Senior-Product-Manager-AI-Bengaluru-Bangalore-Asha-Health-YC-F24--ZgeQIcht'
const ANTHROPIC = 'https://job-boards.greenhouse.io/anthropic/jobs/5253339008'
const JUICEBOX = 'https://www.ycombinator.com/companies/juicebox/jobs/Ay7EwWg-product-manager'
const GYNGER = 'https://jobs.lever.co/gynger/4bcc078f-fa11-4a03-9455-00c221711e07'
const HERON = 'https://www.ycombinator.com/companies/heron-data/jobs/jgPNq6O-product-manager-london'

export const PRODUCT_MANAGER_COVER_LETTER: CoverLetterKit = {
  slug: 'product-manager',
  metaTitle: 'Product Manager Cover Letter: 3 Samples + Word Template',
  metaDescription:
    'Product Manager cover letter: 3 samples (PM, APM fresher, engineer to PM), a before/after rewrite, {n} PM job posts checked, a Word template and a checker.',
  h1: 'Product Manager cover letter: samples, the “Why us?” answer and a free Word template',
  directAnswer:
    'A strong Product Manager cover letter is 200–300 words: your best product result, one product story with its number, a short teardown of their product, and a small ask. None of the {n} PM posts we checked on {checked} required one, so put it where it is read: the “Why us?” question, an optional upload or a note to the hiring PM.',
  checked: '2026-12-08',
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
      sub: 'Cui, Dias and Ye (Yale), arXiv paper (2025), about 5M Freelancer.com cover letters around the April 2023 AI-tool launch',
      href: YALE,
    },
  ],
  jobPosts: [
    {
      company: 'PhonePe',
      title: 'Senior Product Manager',
      location: 'Bengaluru',
      region: 'India',
      url: PHONEPE,
      coverLetter: 'none',
      coverLetterNote: 'Greenhouse form: resume (required), employment, education; no letter field',
      terms: ['customers', 'roadmap', 'stakeholders', 'data', 'AI', 'ownership', 'consumer'],
    },
    {
      company: 'Meesho (AI)',
      title: 'Product Manager I, AI',
      location: 'Bengaluru',
      region: 'India',
      url: MEESHO_AI,
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (Lever form not seen)',
      terms: [
        'customers',
        'roadmap',
        'stakeholders',
        'metrics',
        'experiments / A/B',
        'AI',
        'PRD / requirements',
        'prioritization',
        'GTM',
        'consumer',
      ],
    },
    {
      company: 'Meesho (Growth)',
      title: 'Product Manager II, Growth',
      location: 'Bengaluru',
      region: 'India',
      url: MEESHO_GROWTH,
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (Lever form not seen)',
      terms: [
        'customers',
        'roadmap',
        'stakeholders',
        'metrics',
        'experiments / A/B',
        'PRD / requirements',
        'prioritization',
        'GTM',
        'consumer',
      ],
    },
    {
      company: 'Karya',
      title: 'Associate Product Manager',
      location: 'Bengaluru',
      region: 'India',
      url: KARYA,
      coverLetter: 'optional',
      coverLetterNote: 'Greenhouse form: Cover Letter upload, not marked required',
      terms: [
        'customers',
        'roadmap',
        'stakeholders',
        'data',
        'metrics',
        'experiments / A/B',
        'SQL',
        'AI',
        'PRD / requirements',
        'ownership',
        'prioritization',
      ],
    },
    {
      company: 'Peoplebox',
      title: 'Associate Product Manager (APM)',
      location: 'Bengaluru',
      region: 'India',
      url: PEOPLEBOX,
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned; a case study round and an AI deep-dive round come later',
      terms: ['customers', 'roadmap', 'data', 'metrics', 'SQL', 'AI', 'ownership'],
    },
    {
      company: 'Asha Health (YC F24)',
      title: 'Senior Product Manager, AI',
      location: 'Bengaluru',
      region: 'India',
      url: ASHA,
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the Cutshort post (posted 28 Nov 2026)',
      terms: ['customers', 'AI', 'PRD / requirements', 'prioritization'],
    },
    {
      company: 'Anthropic',
      title: 'Product Manager, Enterprise',
      location: 'San Francisco or New York',
      region: 'US',
      url: ANTHROPIC,
      coverLetter: 'optional',
      coverLetterNote:
        'Greenhouse form: “Add a cover letter or anything else you want to share”, no required mark seen; plus a written “Why Anthropic?” question',
      terms: [
        'customers',
        'roadmap',
        'stakeholders',
        'data',
        'AI',
        'PRD / requirements',
        'ownership',
      ],
    },
    {
      company: 'Juicebox (YC)',
      title: 'Product Manager',
      location: 'San Francisco',
      region: 'US',
      url: JUICEBOX,
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (YC form needs a login)',
      terms: [
        'customers',
        'roadmap',
        'data',
        'AI',
        'PRD / requirements',
        'ownership',
        'prioritization',
      ],
    },
    {
      company: 'Gynger',
      title: 'Product Manager',
      location: 'New York, hybrid',
      region: 'US',
      url: GYNGER,
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned on the post (Lever form not seen)',
      terms: [
        'customers',
        'roadmap',
        'data',
        'metrics',
        'experiments / A/B',
        'PRD / requirements',
        'ownership',
        'prioritization',
        'GTM',
        'B2B',
      ],
    },
    {
      company: 'Heron Data (YC)',
      title: 'Product Manager',
      location: 'London',
      region: 'UK',
      url: HERON,
      coverLetter: 'none',
      coverLetterNote: 'Not mentioned; the process has a take-home challenge (about 3 hours)',
      terms: [
        'customers',
        'roadmap',
        'stakeholders',
        'data',
        'experiments / A/B',
        'AI',
        'PRD / requirements',
        'GTM',
      ],
    },
  ],
  decision: [
    {
      situation: 'The form asks a written question (“Why do you want to work here?”)',
      doThis:
        'Treat it as the letter: one product result with its number, one thing you noticed in their product, why this team.',
      length: '200–400 words if they say so',
      effort: 'High',
    },
    {
      situation: 'The form has an optional cover letter upload (Greenhouse)',
      doThis:
        'Upload a one-page letter as a PDF. Link a one-page teardown or prototype of their product.',
      length: '200–300 words',
      effort: 'High',
    },
    {
      situation: 'You can reach the hiring PM or head of product (LinkedIn, a referral)',
      doThis:
        'Send a short note after applying: the role, one result, one product idea with a link. Never the full letter.',
      length: '80–150 words',
      effort: 'High',
    },
    {
      situation: 'Someone is referring you',
      doThis:
        'Write a 4–5 line note the referrer can forward as it is: role, best result, teardown link.',
      length: '60–100 words',
      effort: 'Medium',
    },
    {
      situation: 'Lever, Cutshort or YC form with no letter field',
      doThis:
        'Skip the letter. Put the effort into the CV’s top third and the case study or take-home that comes next.',
      length: '0 on the form',
      effort: 'Low',
    },
    {
      situation: 'APM campus drive or placement cell',
      doThis: 'Follow the placement cell’s format. Spend the time on a product teardown instead.',
      length: 'As asked',
      effort: 'Low',
    },
  ],
  lengthGuides: [
    {
      label: 'Anthropic’s “Why us?” question',
      sub: '“great answers are often 200–400 words”, PM application form',
      min: 200,
      max: 400,
      href: ANTHROPIC,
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
      title: 'The role and your best result',
      body: 'The exact title from the post, who you are in one line, and the product result you are proudest of, with its number.',
    },
    {
      title: 'One product story',
      body: 'The problem, the evidence you gathered, the decision you made (and what you said no to), what shipped, and the number. The longest paragraph.',
    },
    {
      title: 'Their product, your first look',
      body: 'One friction you found using their product, who it hurts, and the fix you would test first. Link a one-page teardown or a prototype.',
    },
    {
      title: 'The ask',
      body: 'One line on range (B2B, AI, data) with its own proof, then a 20-minute call to walk through the teardown.',
    },
  ],
  story: [
    {
      title: 'The problem',
      body: 'What users struggled with and why the business cared. “Shoppers searched, found nothing they liked and left.”',
    },
    {
      title: 'The evidence',
      body: 'How you knew: interviews, funnel data, SQL, support tickets. “Only 11% of sessions used a filter.”',
    },
    {
      title: 'The decision',
      body: 'What you chose to build and what you said no to. PMs are hired for the call, not the backlog.',
    },
    {
      title: 'What shipped',
      body: 'What you and the team actually built, with the team size: “a 6-person squad rebuilt filters in 8 weeks”.',
    },
    {
      title: 'The number',
      body: 'The measured change, ideally from an A/B test: “search-to-cart conversion up 2.3 points”.',
    },
  ],
  metricFinder: [
    {
      kind: 'Conversion',
      ask: 'Which step in a funnel got better, and by how many points?',
      example: 'Search-to-cart conversion up 2.3 points in an A/B test',
      noJob: 'Sign-up to first-use rate on your side project',
    },
    {
      kind: 'Adoption',
      ask: 'How many people used what you built, or what share of users?',
      example: 'Filter use rose from 11% to 19% of sessions',
      noJob: '900 weekly users on a college app you built',
    },
    {
      kind: 'Speed',
      ask: 'What got faster for users or for the team?',
      example: 'Merchant integration time cut from 5 days to 2',
      noJob: 'Days from idea to a prototype tested with users',
    },
    {
      kind: 'Money',
      ask: 'Revenue, orders or cost moved, in a figure finance would agree with.',
      example: 'An 8% drop in orders root-caused in 2 days',
      noJob: 'Cost saved for a club or a family business',
    },
    {
      kind: 'Evidence',
      ask: 'How many users did you talk to, or how many tests did you run?',
      example: '18 interviews with tier-2 shoppers',
      noJob: '12 classmates interviewed before you built anything',
    },
  ],
  rewrite: {
    weak: {
      id: 'weak',
      level: 'Before',
      who: 'Ishaan Rao (sample)',
      context: 'The first draft most people send',
      greeting: 'Dear Hiring Manager,',
      paragraphs: [
        {
          role: 'Opening',
          text: 'I am writing to express my interest in the Product Manager position at your esteemed company. I am a passionate, customer-obsessed product leader who loves building products that users love.',
        },
        {
          role: 'Claims',
          text: 'I have experience across the full product lifecycle, from ideation to launch. I am data-driven, a strong communicator and skilled at working with cross-functional stakeholders to deliver roadmaps.',
        },
        {
          role: 'Fit',
          text: 'I have been a big fan of your app for years and I am excited about your mission. I believe my skills make me a great fit for your team.',
        },
        {
          role: 'Close',
          text: 'Please find my resume attached. I look forward to hearing from you.',
        },
      ],
      signoff: 'Best regards,\nIshaan Rao',
    },
    moves: [
      {
        label: 'Opening',
        weak: '“A passionate, customer-obsessed product leader”',
        strong: 'The exact role and your best product result with its number',
      },
      {
        label: 'Proof',
        weak: '“Experience across the full product lifecycle”',
        strong: 'One story: problem, evidence, decision, what shipped, the number',
      },
      {
        label: 'Data',
        weak: '“I am data-driven”',
        strong: 'The query, test or interviews behind one decision: “18 interviews”, “an A/B test”',
      },
      {
        label: 'Team',
        weak: '“Cross-functional stakeholders”',
        strong: 'The squad size and who you aligned: “a 6-person squad with design and ops”',
      },
      {
        label: 'Why them',
        weak: '“A big fan of your app for years”',
        strong: 'One friction you found in their product and the fix you would test',
      },
      {
        label: 'Close',
        weak: '“I look forward to hearing from you”',
        strong: 'A 20-minute call to walk through the teardown you linked',
      },
    ],
  },
  samples: [
    {
      id: 'experienced',
      level: '4 years',
      who: 'Ishaan Rao (sample)',
      context:
        'Product Manager, Discovery, at Tiffinly (fictional), a food delivery app. Uploaded in an optional Greenhouse field; the same facts as his sample CV.',
      subject: 'Product Manager, Discovery: Ishaan Rao, with a teardown of Tiffinly search',
      greeting: 'Dear Kavya,',
      paragraphs: [
        {
          role: 'The role and your best result',
          text: 'I am applying for the Product Manager, Discovery role at Tiffinly. For two years I have owned search and discovery at Bazaarly, a marketplace with 2 million monthly shoppers, and the result I am proudest of is lifting search-to-cart conversion by 2.3 points.',
        },
        {
          role: 'One product story',
          text: 'Shoppers were searching, seeing a wall of results and leaving. Our data showed only 11% of sessions used a filter, and in interviews people said the filters hid what they cared about: price, delivery date and pay on delivery. I chose to rebuild filters around those three and said no to a new ranking model that quarter. A 6-person squad shipped it in eight weeks. Filter use rose to 19% of sessions and search-to-cart conversion rose 2.3 points in an A/B test.',
        },
        {
          role: 'Their product, your first look',
          text: 'I ordered on Tiffinly for two weeks. When I search “thali”, the results mix restaurants and dishes, and I could not filter by delivery time, which matters most at lunch. My one-page teardown (linked) ranks five frictions and sketches the first test I would run.',
        },
        {
          role: 'The ask',
          text: 'I write my own SQL and run interviews myself, so I can start on the evidence in week one. Could we take 20 minutes next week to go through the teardown?',
        },
      ],
      signoff: 'Ishaan Rao\nishaan@example.com · linkedin.com/in/example',
    },
    {
      id: 'fresher',
      level: 'APM fresher',
      who: 'Sana Qureshi (sample)',
      context:
        'Associate Product Manager at Kiranaflow (fictional), a B2B app for grocery stores. Uploaded in an optional cover letter field.',
      greeting: 'Dear Rohit,',
      paragraphs: [
        {
          role: 'The role and your best result',
          text: 'I am a final-year B.Tech student at Deccan Institute of Technology, Hyderabad, applying for the Associate Product Manager role at Kiranaflow. I have not worked as a PM yet, so this letter is about the one product I built and ran.',
        },
        {
          role: 'One product story',
          text: 'Our hostel mess changed its menu daily on a notice board, and students skipped meals they would have eaten. I interviewed 12 classmates before writing any code; most wanted the menu and the closing time, nothing else. I built a one-screen web app with two friends and said no to ratings and comments for the first month, so we could ship in two weeks. It reached 900 weekly users across three hostels by my weekly SQL count, and the mess manager told us wasted plates fell after he started posting the menu by 8 am.',
        },
        {
          role: 'Their product, your first look',
          text: 'Your post says the APM will work on store onboarding. I asked four kirana owners near my college how they started using a billing app; three said a family member set it up for them. My one-page note on what that could mean for onboarding is linked below.',
        },
        {
          role: 'The ask',
          text: 'I can join from June 2027. I would be glad to do a case study or a short assignment first.',
        },
      ],
      signoff: 'Thank you,\nSana Qureshi\n[phone] · [email] · Note: example.com/note',
    },
    {
      id: 'switcher',
      level: 'Engineer to PM',
      who: 'Arjun Menon (sample)',
      context:
        'Product Manager at Paysetu (fictional), a B2B payments startup. Moving from backend engineering at Northpay (fictional). Uploaded in an optional cover letter field.',
      greeting: 'Dear Nisha,',
      paragraphs: [
        {
          role: 'The role and your best result',
          text: 'I am applying for the Product Manager role on Paysetu’s merchant platform. For four years I have been a backend engineer at Northpay, and the work I am proudest of is a reconciliation feature I pushed for, scoped and helped ship.',
        },
        {
          role: 'One product story',
          text: 'Our merchants’ finance teams were matching payouts to orders by hand in spreadsheets, and it was the top reason for support tickets. I sat in on six support calls, pulled three months of tickets with SQL, and wrote a one-page proposal for an automatic match report. I chose CSV export first and said no to a dashboard, because merchants already worked in spreadsheets. We shipped it in six weeks, and reconciliation tickets fell by about a third in the next quarter.',
        },
        {
          role: 'Their product, your first look',
          text: 'I read your API docs and set up a test account. Moving from a test key to a live key took me four separate pages to work out; that step is where I would look first for merchants who sign up and never go live.',
        },
        {
          role: 'The ask',
          text: 'I also wrote the specs for our last two API releases with our PM, and I can read a pull request, which helps when the team weighs a trade-off. Could we talk for 20 minutes about the role?',
        },
      ],
      signoff: 'Regards,\nArjun Menon',
    },
  ],
  emailNote: {
    subject: 'Product Manager, Discovery: a teardown of Tiffinly search',
    body: 'Hi Kavya,\n\nI applied for the Product Manager, Discovery role today. One line on why: at Bazaarly I rebuilt search filters with a 6-person squad and lifted search-to-cart conversion by 2.3 points in an A/B test.\n\nI ordered on Tiffinly for two weeks and wrote a one-page teardown of search, with the first test I would run (linked).\n\nWould 20 minutes next week work?\n\nIshaan',
  },
  portalAnswer: {
    question: 'Why do you want to work at [Company]? (great answers are often 200–400 words)',
    body: 'Two reasons: the problem and the way your team works on it.\n\nThe problem: [one sentence on the problem their product solves, in your words]. I have spent four years in consumer commerce and fintech on the same kind of problem. At Bazaarly I owned search and discovery for 2 million monthly shoppers. Only 11% of sessions used a filter, so I interviewed shoppers, rebuilt filters around what they told us, and a 6-person squad lifted search-to-cart conversion by 2.3 points in an A/B test. The part I enjoyed most was choosing what not to build that quarter: a new ranking model waited, because the interviews pointed somewhere else.\n\nThe way you work: [one specific thing from their blog, docs, changelog or product, with where you read it]. That is how I want to work next, because [your reason, in one line].\n\nI also used the product for two weeks. The friction I would look at first is [step] for [user group], and I wrote up the test I would run and the number that would tell us it worked (link). I would like to be the PM who finds where users get stuck in [product area] and proves the fix with a number.',
    src: {
      label:
        'Anthropic’s PM form asks “Why do you want to work at Anthropic?” and notes great answers are often 200–400 words',
      url: ANTHROPIC,
    },
  },
  portals: [
    {
      name: 'Greenhouse',
      whatWeFound:
        'Karya’s APM form had an optional Cover Letter upload. Anthropic’s had “Add a cover letter or anything else you want to share” plus a written “Why Anthropic?” question. PhonePe’s Senior PM form had no letter field at all.',
      doThis:
        'If there is a field, upload the one-page letter as a PDF named Firstname-Lastname-Cover-Letter. Put more effort into a written question than into the upload.',
      src: { label: 'Karya Associate Product Manager post', url: KARYA },
    },
    {
      name: 'Lever',
      whatWeFound:
        'Meesho’s two PM posts and Gynger’s post asked for no letter in the text; we could not see the Lever forms.',
      doThis:
        'If the form shows an “Additional information” box, paste a 4–5 line note: role, best result, teardown link. Otherwise skip it.',
      src: { label: 'Meesho Product Manager II, Growth post', url: MEESHO_GROWTH },
    },
    {
      name: 'YC Work at a Startup, Cutshort',
      whatWeFound:
        'Peoplebox, Juicebox, Heron Data and Asha Health asked for no letter. Peoplebox lists a case study round and an AI deep-dive round; Heron Data a take-home of about 3 hours; Asha Health says “Instead of writing PRD’s, you’ll build prototypes.”',
      doThis:
        'Apply with the CV, then send the founder or hiring PM a 100–150 word note with a teardown or prototype link. That is your letter.',
      src: { label: 'Asha Health Senior PM, AI post (Cutshort)', url: ASHA },
    },
    {
      name: 'Note to the hiring PM',
      whatWeFound:
        'No post we checked asked for one. At startups the founder or head of product often reads applications themselves.',
      doThis:
        'Subject line: the role and your teardown topic. Body: the email note above. Link the teardown; do not attach five files.',
    },
  ],
  india: [
    {
      title: 'Titles change by level',
      body: 'APM, Product Manager I, Product Manager II, Senior PM. Use the exact title from the post in your first line; Meesho posts PM I and PM II roles separately.',
    },
    {
      title: 'Drop the old formulas',
      body: '“Respected Sir/Madam” and “your esteemed organisation” read as copied. Write to the hiring PM by first name when you know it.',
    },
    {
      title: 'CTC stays out of the letter',
      body: 'Pay goes in the form’s own fields or the recruiter call. Keep CTC and notice period out of the letter.',
    },
    {
      title: 'Expect a case study',
      body: 'Peoplebox lists a case study round for its APM role. Your teardown in the letter is a preview of that work, so make it the kind of thing you would hand in.',
    },
  ],
  ai: {
    finding:
      'When Freelancer.com added an AI writing tool in April 2023, access to it raised letter tailoring and callbacks a little. But the link between a well-matched letter and a callback fell by about half, and employers leaned more on work history. A polished letter now proves less; a real product story and a teardown prove more.',
    quote:
      'Time spent editing AI-generated cover letter drafts is positively correlated with hiring success.',
    src: {
      label:
        'Cui, Dias and Ye, “Signaling in the Age of AI: Evidence from Cover Letters”, arXiv 2509.25054',
      url: YALE,
    },
    whatToDo: [
      'Use AI for structure and grammar, never for facts. Every number must be yours.',
      'Write the product story and the teardown yourself; a generic draft cannot fake them.',
      'If the form links AI guidelines for candidates (Anthropic’s asks you to confirm you have read its AI partnership guidelines), follow them.',
    ],
  },
  checkerTerms: [
    'customer',
    'user',
    'roadmap',
    'stakeholder',
    'metric',
    'experiment',
    'A/B',
    'SQL',
    'data',
    'PRD',
    'prioritize',
    'AI',
    'go-to-market',
    'B2B',
    'prototype',
  ],
  mistakes: [
    {
      mistake: '“Products that users love”',
      fix: 'Every PM letter says it. Name one user problem, the evidence, and the number your fix moved.',
    },
    {
      mistake: 'Taking credit for the team’s work',
      fix: 'Say what you decided and what the squad built: “I chose…, a 6-person squad shipped…”. Hiring PMs check this in the interview.',
    },
    {
      mistake: 'A feature list with no outcome',
      fix: '“Launched filters, ratings and wishlists” says nothing. One launch with a measured result beats three without.',
    },
    {
      mistake: '“I love your app”',
      fix: 'Show you used it: one friction you found, who it hurts and the test you would run.',
    },
    {
      mistake: 'Repeating the resume as a paragraph',
      fix: 'Tell one story the resume only lists. MIT’s careers office: “Try not to simply repeat your resume in paragraph form.”',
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
    { label: 'Anthropic: Product Manager, Enterprise (application form)', url: ANTHROPIC },
    { label: 'Peoplebox: Associate Product Manager (YC Work at a Startup)', url: PEOPLEBOX },
  ],
  faqs: [
    {
      q: 'Do I need a cover letter for a Product Manager job?',
      a: 'Usually not as a required field. Of {n} PM job posts we checked on {checked}, none required one and {optional} had an optional field. What gets read is the written “Why us?” question some forms ask, an optional upload, and a short note to the hiring PM with a teardown of their product.',
    },
    {
      q: 'How long should a Product Manager cover letter be?',
      a: '200–300 words in four short paragraphs. Hiring managers in a Resume Genius survey preferred about 400 words on average, so never go past 400. If a form question gives a range, such as Anthropic’s “often 200–400 words”, follow it.',
    },
    {
      q: 'What should a Product Manager cover letter include?',
      a: 'The exact role and your best product result, one product story told as problem, evidence, decision, what shipped and the number, one friction you found in their product with the fix you would test, and a small ask such as a 20-minute call.',
    },
    {
      q: 'How do I write an APM cover letter with no experience?',
      a: 'Use one thing you built or ran: a side project with real users, a college app, a hackathon product or a teardown you tested with users. Give the users, the evidence and the number. Sana’s sample above is built that way.',
    },
    {
      q: 'I am a software engineer moving to product management. What do I write?',
      a: 'Lead with a product decision you drove, not the code you wrote: the user problem, how you found it, what you chose to build and what you said no to, and the result. Arjun’s sample above does this with a reconciliation feature.',
    },
    {
      q: 'Who should I address a PM cover letter to?',
      a: 'The hiring manager by first name: usually the head of product or the group PM for that team, often named on LinkedIn or in the post. At a startup it may be the founder. If you cannot find a name, use “Dear [Team] hiring team”, never “Respected Sir/Madam”.',
    },
    {
      q: 'Is an APM cover letter different from a PM one?',
      a: 'Yes. An APM letter leans on one thing you built or ran (a side project, a college app, an internship) and shows how you learn. A PM letter leads with a product decision you owned at work and its measured result.',
    },
    {
      q: 'Can I use ChatGPT or Claude to write it?',
      a: 'For structure and grammar, yes. A Yale paper on about 5M Freelancer.com letters found AI-written letters made tailoring a weaker signal, and time spent editing the AI draft went with hiring success. Write the product story and the teardown yourself.',
    },
  ],
  template: {
    href: '/downloads/cover-letter-templates/product-manager-cover-letter-template.docx',
    fileName: 'product-manager-cover-letter-template.docx',
  },
  copy: {
    postsNoun: 'Product Manager posts',
    promptShape:
      '200 to 300 words, 4 short paragraphs: the exact role and my best product result with its number; one product story told as the problem, the evidence (interviews, data, SQL, tests), the decision I made and what I said no to, what shipped and the measured result; one friction I found using their product and the first test I would run, with a link to a one-page teardown; a small ask (a 20-minute call). Also write a 100-150 word version for a note to the hiring PM.',
    companyPlaceholder: 'e.g. Tiffinly',
    lengthTitle: 'Anthropic asks for 200–400 words on “Why us?”; hiring managers’ average is 400',
    needTitle: 'Do you need a cover letter for a Product Manager job?',
    storyToc: 'The product story',
    structureSub:
      'One page at most, four short paragraphs, 200–300 words. The product story gets the most room.',
    storyShareLabel: 'The product story',
    storyTitle: 'The one paragraph that does the work: a product story',
    storySub:
      'Hiring PMs want to see how you decide. Tell one decision end to end, with the number it moved.',
    storyFlowLabel: 'Problem → evidence → decision → what shipped → the number',
    storyInsight: {
      title: 'No PM job yet?',
      body: 'A side project with real users counts if you can name the users, the evidence and the number. Sana’s letter below is built on a college app. A list of PM courses is not a story.',
    },
    samplesTitle: 'sample Product Manager cover letters',
    samplesSub:
      'Experienced PM, APM fresher and an engineer moving to product. Every name, company and number is made up; copy the structure, not the facts.',
    wordsTitle:
      '“Roadmap” was on {term:roadmap} of {n} posts and “AI” on {term:AI}; SQL on only {term:SQL}',
    wordsSub:
      'Every post talked about customers or users. Most asked for a roadmap, AI and written requirements; only the APM posts named SQL.',
    wordsNote:
      'Counted only when the word itself is on the post. “Customers” counts customer or user; “PRD / requirements” counts PRDs, specs and product requirements; “experiments / A/B” counts experiments, experimentation and A/B tests. Asha Health’s “PRD” counts even though the post says it prefers prototypes. Gynger’s “AI” is only in its investor’s name, so it is not counted.',
    portalNote: 'For forms that ask “Why do you want to work here?” instead of a letter.',
    templateBlurb:
      'Ishaan’s letter with each paragraph’s job marked in [brackets]. Replace every line with your own facts and delete the sample note.',
    checker: {
      min: 200,
      aim: '200–300',
      max: 400,
      storyHint:
        'Add one product story: the problem, the evidence, your decision, what shipped, the number.',
    },
  },
}
