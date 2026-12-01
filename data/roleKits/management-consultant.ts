import type { RoleKits } from './types'

// Keywords condensed from the requirement text of the job posts in keywordSources (opened Dec 1, 2026).
// Facts about the role (rounds, cases, pay) match data/roleHubs/management-consultant.ts.
// Recommender questions: GMAC Common LOR (gmac.com) and ISB questions as reported by Clear Admit (2026–27 cycle).
// Sample people, companies and numbers are fictional and labelled as samples on the page.

export const MANAGEMENT_CONSULTANT_KITS: RoleKits = {
  resume: {
    metaTitle: 'Management Consultant Resume (CV): Examples & Bullets',
    metaDescription:
      'Consulting resume and CV guide for MBB, Big 4 and Accenture Strategy: what screeners look for, 12 bullet examples, keywords from real posts and a free Word template.',
    h1: 'Management consultant resume (CV): examples, bullets and keywords',
    directAnswer:
      'A consulting CV must prove three things on one page: results with numbers, leadership, and a record of academic or professional excellence. Every bullet should read action, scale, result; Indian campus CVs use the one-page table format with marks and ranks.',
    recruiterLens: [
      'Impact with numbers: what you changed and by how much. McKinsey’s Business Analyst post asks for an “outstanding record of academic achievement” and “proven record of leadership”.',
      'Analytical spikes: ranks, scores, competitions, quantitative projects, models you built.',
      'Leadership in a work setting or extracurriculars: teams led, events run, with sizes and outcomes.',
      'Structured, crisp writing. Screeners read the CV as a sample of how you would write a slide.',
    ],
    format: {
      length:
        'One page for campus and early-career roles. Two pages only for senior laterals, and only if every line still shows a result.',
      sections: [
        'Name and contact (city, email, LinkedIn)',
        'Education first for campus roles (degree, institute, year, marks or rank)',
        'Work experience or internships (each bullet: action, scale, result)',
        'Projects and case competitions (essential for freshers)',
        'Positions of responsibility and leadership',
        'Achievements and extracurriculars (scholarships, ranks, sports, arts)',
        'Skills (Excel modelling, data tools, languages)',
      ],
      indiaNote:
        'In India “CV” and “resume” mean the same document. IIM, ISB and IIT placement cells use a one-page table format with marks, ranks, positions of responsibility and extracurriculars, so our Word template follows it. Leave out the photo, date of birth and marital status. Do not put CTC on the CV.',
      usNote:
        'US consulting resumes are one page with education at the top for students, simple formatting and no photo or personal details. Firms read for “spikes”: one or two clearly exceptional achievements.',
    },
    summaries: [
      {
        level: 'Campus (MBA or undergraduate)',
        text: 'MBA candidate with 2 years in FMCG sales operations. Grew distributor fill rate from 81% to 92% across 140 outlets; national finalist in [case competition]. Builds Excel models and presents answer-first.',
      },
      {
        level: 'Lateral (industry to consulting)',
        text: 'Pricing analyst with 4 years in consumer durables. Built the scenario model behind a 12-SKU price change that lifted margin by 1.8 points; led a 5-person cross-functional pricing council.',
      },
      {
        level: 'Experienced consultant',
        text: 'Consultant with [N] years in [practice], leading workstreams on [growth/cost/operations] programmes for [industry] clients. Delivered [result] for a [size] client and coached [N] analysts.',
      },
    ],
    bulletBank: [
      {
        area: 'Analysis and problem solving',
        bullets: [
          'Sized the [market] at ₹[X] crore from [N] expert calls and public data; the client used it to choose [decision].',
          'Built a [N]-scenario model for [decision]; recommended [option], adopted by [leader] in [month].',
          'Found that [segment] drove [X]% of [problem] through a [method] analysis; fix cut it by [Y]% in [N] weeks.',
        ],
      },
      {
        area: 'Results in operations or business roles',
        bullets: [
          'Cut [process] time from [A] to [B] by redesigning [steps]; saved ₹[X] lakh a year.',
          'Grew [metric] from [A] to [B] across [N] [outlets/accounts/cities] in [N] months.',
          'Launched [product/process] in [N] cities with a team of [N]; reached [result] in [N] weeks.',
        ],
      },
      {
        area: 'Leadership and extracurriculars',
        bullets: [
          'Led a [N]-member team to [rank] of [N] teams at [national case competition].',
          'Ran [event] with a budget of ₹[X] lakh and [N] volunteers; [N] participants, [N] sponsors.',
          'Captain of [team]; [result] at [level] in [year].',
        ],
      },
      {
        area: 'Client and stakeholder work',
        bullets: [
          'Interviewed [N] senior executives to map [process]; findings shaped a [N]-week programme.',
          'Presented [recommendation] to the [CXO/board] of a [size] client; approved in the next budget.',
          'Coordinated [N] client teams across [N] locations to deliver [output] on time.',
        ],
      },
    ],
    beforeAfter: [
      {
        weak: 'Responsible for market research and competitor analysis.',
        strong:
          'Benchmarked 8 competitors on price and range across 3 channels; findings set the launch price for 2 new SKUs.',
        why: 'Scale and a decision it fed, instead of a duty.',
      },
      {
        weak: 'Part of the student council.',
        strong:
          'General Secretary of a 2,400-student council; raised ₹6 lakh in sponsorship for the annual fest, up 40% on the year before.',
        why: 'Size, money and a result show leadership a screener can compare.',
      },
      {
        weak: 'Worked on supply chain improvement.',
        strong:
          'Reduced stock-outs at 140 outlets from 19% to 8% by moving to weekly replenishment; sales in those outlets rose 6%.',
        why: 'A before-and-after number and the business effect.',
      },
    ],
    keywords: [
      {
        group: 'Problem solving',
        terms: [
          'quantitative problem-solving',
          'analytics',
          'issue-based thinking',
          'hypothesis-driven',
          'financial and secondary analysis',
          'ambiguity',
        ],
      },
      {
        group: 'Client and teamwork',
        terms: [
          'client interactions',
          'presenting findings',
          'multi-stakeholder relationships',
          'collaborative team environment',
          'independent workstream',
        ],
      },
      {
        group: 'Business topics',
        terms: [
          'corporate strategy',
          'growth and cost levers',
          'M&A and PE value creation',
          'digital and technology transformation',
          'operations',
        ],
      },
      {
        group: 'Tools and credentials',
        terms: [
          'Excel modelling',
          'PowerPoint storylines',
          'MS Office',
          'MBA / PGDM (premier institute)',
          'business intelligence',
        ],
      },
    ],
    keywordSources: [
      {
        label: 'McKinsey, Business Analyst',
        url: 'https://www.mckinsey.com/careers/search-jobs/jobs/businessanalyst-15136',
      },
      {
        label: 'Deloitte India, Senior Consultant, Corporate Strategy (Bengaluru)',
        url: 'https://southasiacareers.deloitte.com/job/Bengaluru-Senior-Consultant-Corporate-Strategy-Bengaluru-NATOperations/58007344/',
      },
      {
        label: 'Accenture Strategy India, CEO Advisory Analyst (Gurugram)',
        url: 'https://www.accenture.com/in-en/careers/jobdetails?id=R00322909_en',
      },
      {
        label: 'EY India, Consultant, Corporate Strategy (New Delhi)',
        url: 'https://careers.ey.com/ey/job/New-Delhi-Consultant-SaT-National-SaT-S&E-Corporate-Strategy-New-Delhi-Nati-110037/1424279033/',
      },
    ],
    projects: [
      {
        title: 'A one-page market sizing of a live Indian market',
        what: 'Pick a market (EV charging, quick commerce, test prep), build top-down and bottom-up estimates, and reconcile them.',
        proves:
          'Structured estimation and comfort with Indian data, the core of every guesstimate round.',
      },
      {
        title: 'A case competition entry, written up',
        what: 'Enter a national case competition; publish a 5-slide summary of your recommendation and the numbers behind it.',
        proves: 'Storylining, teamwork and a result screeners recognise.',
      },
      {
        title: 'A profitability teardown of a listed company',
        what: 'Use annual reports to break 5 years of profit into price, volume, mix and cost; write the 3 things management should do.',
        proves: 'Profit-tree thinking and reading financial statements.',
      },
    ],
    mistakes: [
      {
        mistake: 'Listing duties (“responsible for”) instead of results.',
        fix: 'Rewrite every bullet as action, scale, result.',
      },
      {
        mistake: 'Two pages for a campus role.',
        fix: 'Cut to one page; drop school projects that show no result.',
      },
      {
        mistake: 'Hiding ranks and scores.',
        fix: 'Put academic ranks, scholarships and test scores where they are seen first.',
      },
      {
        mistake: 'Leadership claims with no size.',
        fix: 'Give team size, budget and outcome for every position of responsibility.',
      },
      {
        mistake: 'Typos or uneven formatting.',
        fix: 'Consulting screeners treat the CV as a work sample; get two people to proofread it.',
      },
    ],
    sample: {
      name: 'Ishaan Kapoor (sample)',
      headline: 'MBA candidate · Consumer goods operations · Case competition finalist',
      contact: 'Bengaluru · ishaan@example.com · linkedin.com/in/example',
      summary:
        'MBA candidate with 2 years in FMCG sales operations. Grew distributor fill rate from 81% to 92% across 140 outlets and led a team to a national case competition final.',
      experience: [
        {
          role: 'Sales Operations Executive',
          org: 'Aranya Foods (fictional), Pune',
          dates: 'Jul 2023 – Jun 2025',
          bullets: [
            'Raised distributor fill rate from 81% to 92% across 140 outlets by moving to weekly replenishment; stock-outs fell from 19% to 8%.',
            'Built a beat-plan model for 22 sales reps that cut travel time 14% and added 3 outlet visits per rep a week.',
            'Ran a 6-week pilot of a new trade scheme in 30 outlets with 30 matched controls; scheme rolled out to 400 outlets.',
          ],
        },
        {
          role: 'Summer Intern, Strategy',
          org: 'Kanha Retail (fictional), Mumbai',
          dates: 'Apr – Jun 2026',
          bullets: [
            'Sized the private-label opportunity in 4 categories at ₹180 crore from store data and 12 supplier interviews.',
            'Recommended 2 categories to launch first; leadership approved a pilot in 25 stores.',
          ],
        },
      ],
      projects: [
        {
          name: 'National case competition',
          line: 'Led a 4-member team to the final (2nd of 210 teams) with a cost case for a D2C brand.',
        },
        {
          name: 'Annual report teardown',
          line: 'Broke 5 years of a listed FMCG company’s margin into price, mix and cost drivers.',
        },
      ],
      skills: [
        'Excel modelling',
        'Market sizing',
        'PowerPoint storylines',
        'SQL (basic)',
        'Hindi, English, Marathi',
      ],
      education:
        'MBA, [Institute] (2025–27), CGPA 3.6/4.3 · B.Com, [University] (2023), 86%, top 2% of batch',
    },
    coverLetter: {
      subject: 'Application: Business Analyst, [Firm] [Office]',
      body: 'Dear [Recruiting team],\n\nI am applying for the Business Analyst role in [Firm]’s [Office] office. In two years of FMCG sales operations I learned that most growth problems hide in the data nobody connects: by moving 140 outlets to weekly replenishment, I helped raise fill rate from 81% to 92%.\n\nI want to do this kind of work across industries, with a team that treats structure and honesty about numbers as non-negotiable. A conversation with [Name] about your [practice] work convinced me [Firm] is where I would learn fastest.\n\nI have attached my CV and would welcome the chance to discuss how I could contribute.\n\nYours sincerely,\n[Your name]',
    },
    linkedin: {
      headline:
        'MBA candidate | FMCG operations | Market sizing, Excel models | Case competition finalist',
      about:
        'I solve growth and operations problems with numbers. In FMCG sales operations I moved 140 outlets to weekly replenishment and raised fill rate from 81% to 92%. I build Excel models, size markets and present answer-first. Now preparing for a career in management consulting.',
    },
    faqs: [
      {
        q: 'Is a consulting CV different from a normal resume?',
        a: 'It is stricter: one page, every bullet with a result and a number, and leadership and academic spikes easy to find. In India the campus table format is the norm.',
      },
      {
        q: 'Should I include my marks and ranks?',
        a: 'Yes, for campus and early-career roles. McKinsey’s Business Analyst post asks for an outstanding record of academic achievement, and screeners compare marks and ranks.',
      },
      {
        q: 'Do consulting firms ask for a cover letter?',
        a: 'Some do. Kearney Belgium asks for a CV and cover letter; Bain’s associate consultant page asks for a CV and does not mention one. If the form has a field, write a short, specific letter.',
      },
      {
        q: 'How do I write a CV for consulting if I am from industry?',
        a: 'Translate your work into problems you solved: the question, your analysis, the decision it fed and the number that moved. Drop jargon from your company.',
      },
    ],
  },
  lor: {
    metaTitle: 'Letter of Recommendation for a Consultant (Sample)',
    metaDescription:
      'Letter of recommendation for a management consultant or consulting applicant: who should write it, what to prove, a sample letter, the ask email and an MBA variant.',
    h1: 'Letter of recommendation for a management consultant',
    directAnswer:
      'A strong recommendation for a consultant comes from the engagement manager, partner or line manager who saw the candidate’s work up close. It should prove structured problem solving, client impact and how they take feedback, with specific stories. For MBA applications, answer the school’s questions exactly: most use the GMAC Common LOR.',
    whoShouldWrite: [
      {
        who: 'Your engagement manager or project leader',
        why: 'They saw your analysis, slides and client work every day and can compare you with peers.',
      },
      {
        who: 'A partner or principal who knows your work',
        why: 'Senior voice, but only if they saw enough to give specific examples.',
      },
      {
        who: 'A client lead (for references, with permission)',
        why: 'Direct evidence of impact and trust, the thing consulting sells.',
      },
    ],
    whatToHighlight: [
      {
        quality: 'Structured problem solving',
        evidence:
          '“Within a week Meera had broken the client’s margin decline into price, mix and cost, and found that mix explained most of it.”',
      },
      {
        quality: 'Client impact',
        evidence: '“The client CFO asked for her by name on the follow-on project.”',
      },
      {
        quality: 'Takes feedback well',
        evidence:
          '“After I told her that her first decks buried the answer, every storyline she wrote led with it.”',
      },
      {
        quality: 'Leads others',
        evidence: '“She onboarded two new analysts and ran the model workstream on her own.”',
      },
    ],
    structure: [
      {
        part: 'Opening',
        what: 'Who you are, how long and on which projects you worked with the candidate.',
      },
      {
        part: 'Comparison with peers',
        what: 'Where they rank against other well-qualified people in similar roles (the GMAC question).',
      },
      {
        part: 'Two specific stories',
        what: 'Each: the client problem, what they did, and the result.',
      },
      {
        part: 'Feedback and growth',
        what: 'The most important constructive feedback you gave and how they responded.',
      },
      { part: 'Close', what: 'A clear recommendation and your contact details.' },
    ],
    sampleLetter: {
      context:
        'From an engagement manager, for a job or MBA application (fictional people and firm)',
      paragraphs: [
        'I am Arjun Rao, Engagement Manager at Northbridge Advisory (fictional). Meera Iyer worked on two of my projects over 18 months as a Business Analyst. Among the 15 analysts I have managed, I would place her in the top two.',
        'On a margin project for a packaged-foods company, Meera broke a 3-point margin decline into price, mix and cost within her first week, and showed that a shift to smaller packs explained most of it. The client changed its pack strategy in the next quarter, and its CFO asked for her by name on the follow-on project.',
        'On a market-entry project, she ran 20 expert interviews, built the market model and wrote the storyline the partner presented to the client’s board.',
        'The most important feedback I gave her was that her early slides buried the answer. She rewrote her next deck answer-first and has done so ever since; she now reviews new analysts’ slides for the same thing.',
        'I recommend Meera without reservation and would be glad to discuss her work.',
      ],
      signoff:
        'Arjun Rao, Engagement Manager, Northbridge Advisory (fictional) · arjun@example.com',
    },
    askEmail: {
      subject: 'Would you write a recommendation for me?',
      body: 'Hi [Name],\n\nI am applying to [firm or programme] and you saw my work on [project] more closely than anyone. Would you be willing to write a recommendation?\n\nI have attached a one-page brief with the questions they ask, two projects you might mention, and the results. Please change anything that does not match your memory.\n\nThe deadline is [date]. If the timing is hard, I completely understand.\n\nThank you,\n[Your name]',
    },
    brief: [
      'The role or programme, the deadline and the exact questions (for MBAs, the GMAC Common LOR or the school’s own form).',
      'Two projects they saw: the client problem, your part and the result.',
      'One piece of feedback they gave you and what you changed.',
      'How you compare with peers, in facts they can confirm (ratings, staffing requests, promotions).',
      'What not to mention (client names, confidential numbers).',
    ],
    variants: [
      {
        context: 'MBA application (GMAC Common LOR)',
        tweak:
          'Answer the GMAC questions: your interaction with the applicant, how they compare with well-qualified peers with examples, and the most important constructive feedback and their response. ISB’s form, as reported by Clear Admit for 2026–27, also asks about originality and independent thinking.',
      },
      {
        context: 'Lateral move to another firm',
        tweak:
          'Keep it to one page or offer a reference call; lead with client impact and the level of responsibility they held.',
      },
      {
        context: 'Exit to industry (strategy, S&O, Chief of Staff)',
        tweak:
          'Stress ownership and execution: a workstream they ran end to end and what the client implemented.',
      },
      {
        context: 'Campus candidate (recommendation from a professor or internship manager)',
        tweak:
          'Focus on analytical ability and leadership with specific examples: a project, a ranking, an internship result.',
      },
    ],
    mistakes: [
      'Generic adjectives (“hard-working, smart”) without a story.',
      'Naming confidential clients or numbers.',
      'A famous partner who barely worked with the candidate.',
      'Ignoring the school’s questions and sending a standard letter.',
      'Writing the letter yourself for the recommender to sign.',
    ],
    faqs: [
      {
        q: 'Do consulting firms ask for letters of recommendation?',
        a: 'Rarely for campus hiring; Bain’s associate consultant page asks for a CV, education, work experience and test scores, and does not mention references. Letters matter most for MBA applications and some lateral hires.',
      },
      {
        q: 'What questions does the GMAC Common LOR ask?',
        a: 'Your interaction with the applicant and their role, how they compare with other well-qualified people in similar roles (with examples), the most important constructive feedback you gave and their response, and anything else the school should know.',
      },
      {
        q: 'Who should write my consulting MBA recommendation?',
        a: 'Your current engagement manager or direct supervisor is usually best, because they can give specific examples and compare you with peers.',
      },
      {
        q: 'Can a client write my recommendation?',
        a: 'For a job reference, yes, if your firm allows it and the client knows your work well. For MBA applications, schools usually prefer supervisors.',
      },
    ],
  },
}
