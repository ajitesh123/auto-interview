import type { RoleKits } from './types'

// Keywords condensed from the requirement text of the job posts in keywordSources (opened Dec 1, 2026).
// Facts about the role (rounds, cases, pay) match data/roleHubs/management-consultant.ts.
// Recommender questions: GMAC Common LOR (gmac.com) and ISB questions as reported by Clear Admit (2026–27 cycle).
// Sample people, companies and numbers are fictional and labelled as samples on the page.

export const MANAGEMENT_CONSULTANT_KITS: RoleKits = {
  resume: {
    metaTitle: 'Consulting Resume (CV): How to Write Lines MBB Can Scan',
    metaDescription:
      'Write a consulting CV line by line: turn sales, audit, plant or startup work into consulting bullets, show leadership with size, and fit it on one page.',
    h1: 'Management consultant resume (CV): turn your work into consulting lines',
    updated: '2027-01-01',
    directAnswer:
      'A consulting CV is one page on which every line can be read as a small case: the problem, what you did about it, and the result with a number. Screeners look for three kinds of proof, in any order: marks or ranks, people you led, and a business result. If one of the three is missing from the page, fix that before you polish the wording.',
    recruiterLens: [
      'Marks, ranks and scholarships. McKinsey’s Business Analyst post asks for an “outstanding record of academic achievement”, so state the rank and the size of the batch.',
      'Leadership you can count. The same post asks for a “proven record of leadership”: how many people, what budget, what changed while you ran it.',
      'One unusual thing. A national medal, a book, a shop you ran at 19: the line an interviewer will open the fit round with.',
      'Writing. Uneven dates, three styles of bullet or a stray full stop suggest how your first slide would look.',
    ],
    format: {
      length:
        'One page for campus and for laterals up to manager level. Senior laterals with a client list may use two.',
      sections: [
        'Name, phone, email and city; no photo and no objective statement',
        'Education at the top for students: institute, degree, year, CGPA or rank, major scholarship',
        'Work and internships: two to four lines each, and the best number in the first line',
        'Live projects and case competitions, with your place out of how many teams',
        'Positions of responsibility: team size, budget, outcome',
        'Interests specific enough to talk about: “half marathon, 1:58”, not “sports”',
      ],
      indiaNote:
        'At the IIMs, ISB and the IITs the placement cell sets a one-page table with marks, ranks and positions of responsibility. Follow it exactly, and keep proof of each claim ready in case you are asked. Spend your effort on which achievements get a row: one line each for academics, leadership and work beats six for the same internship.',
      usNote:
        'Undergraduates and MBAs put education first, including test scores if they are strong. Experienced hires start with work. Write “student consulting group president” in full, since a US screener will not know “POR” or “PGP”.',
    },
    summaries: [
      {
        level: 'Campus (MBA or undergraduate)',
        text: 'Most campus CVs skip the summary, because the table has no room for it. If yours has a headline, use three facts: “Mechanical engineer, batch rank 4 of 118; ran a 35-person workshop team; 2 years in plant maintenance planning”.',
      },
      {
        level: 'Industry to consulting',
        text: 'Chartered accountant with 4 years in audit, now on a cost review team. Found that freight was booked under three heads at a cement client, rebuilt the cost base and took the finding to the plant head. Looking for operations or cost work.',
      },
      {
        level: 'Experienced consultant',
        text: '[Practice] consultant with [N] years at [type of firm]. Leads one workstream at a time, usually [diagnostic / cost / growth], with [N] analysts and a client team of [N]. Most recent: [client type], [decision taken], [result after N months].',
      },
    ],
    bulletBank: [
      {
        area: 'Structuring and sizing',
        bullets: [
          'Broke a [X]% fall in profit at [business] into price, volume, mix and cost; [driver] explained [Y]% of it, which redirected the project.',
          'Estimated demand for [product] in [N] cities two ways, from households up and from category sales down; the gap between them was [X]%.',
          'Ruled out [popular option] with a payback sum on one page; the client put the money into [alternative].',
        ],
      },
      {
        area: 'Working with a client or a plant',
        bullets: [
          'Spent [N] days on the shop floor timing [process]; the queue before [step], not the machine, was the limit, and re-sequencing it added [X] units a shift.',
          'Ran [N] interviews with dealers in [N] towns and wrote the quotes into the first slide the board saw.',
          'Trained [N] client staff to run [tracker or model] and left it with them; it was still in use [N] months later.',
        ],
      },
      {
        area: 'Leading people',
        bullets: [
          'Elected [post] by [N] students; cut the fest from [N] events to [N], and still raised ₹[X] lakh against ₹[Y] lakh the year before.',
          'Managed [N] volunteers across [N] shifts for [event]; replaced [N] no-shows on the day without cancelling a session.',
          'Started [club or initiative] with [N] people; [N] now run it after I handed over.',
        ],
      },
      {
        area: 'Academic and competitive record',
        bullets: [
          'Ranked [N] of [N] in [degree]; awarded [scholarship], given to [N] students a year.',
          'Placed [N] of [N] teams at [case competition] with a turnaround plan for [type of company]; built the cost model.',
          'Thesis on [topic] using [method] and [N] observations; finding: [one sentence a non-expert can follow].',
        ],
      },
    ],
    guide: {
      toc: 'Translate your job',
      title: 'Turn the job you have into lines a consulting screener can read',
      sub: 'Most applicants describe an industry. Describe a problem instead. Find the row closest to your background.',
      columns: ['You come from', 'Lead with', 'Cut', 'How the line reads'],
      rows: [
        [
          'Sales or FMCG field work',
          'A territory problem you diagnosed',
          'Target achievement with no cause',
          'Found that 22 of 90 outlets made up half the returns; changed their order size, and returns in the area fell by a third in two months.',
        ],
        [
          'Engineering or a plant',
          'The constraint you found and what it freed',
          'Machine names and part numbers',
          'Showed that paint-shop waiting, not assembly, held back output; a second drying rack added 30 units a day for ₹2 lakh.',
        ],
        [
          'CA, audit or banking',
          'The question behind the numbers',
          'Lists of standards and filings',
          'Asked why two similar branches had different cost ratios; one was paying for unused locker space, and the lease was renegotiated.',
        ],
        [
          'Software or analytics',
          'The decision your work fed',
          'Frameworks and version numbers',
          'Built the query that showed 3 of 8 features had under 1% use; the team stopped supporting two of them.',
        ],
        [
          'Startup or founder’s office',
          'One thing taken from nothing to working',
          '“Wore many hats”',
          'Opened a second warehouse in 7 weeks: chose the site, hired 9 people, and moved 40% of orders to it.',
        ],
      ],
      note: 'Each example is made up. In the fit round an interviewer may spend ten minutes on one of your lines, so keep only the ones you can take apart.',
    },
    beforeAfter: [
      {
        weak: 'Assisted senior consultants on a cost reduction engagement.',
        strong:
          'Owned the packaging workstream of a cost review: compared 46 box sizes, showed that 12 covered nine-tenths of orders, and the client ended 3 supplier contracts.',
        why: '“Assisted” hides the part that was yours. One workstream, one finding and one action show it.',
      },
      {
        weak: 'Captain of the college football team.',
        strong:
          'Captained a 22-player squad that had lost its coach; set up twice-weekly practice run by seniors and went from last in the group to the semi-final.',
        why: 'The title is common. The problem you inherited and what you did about it are not.',
      },
      {
        weak: 'Excellent analytical and communication skills.',
        strong:
          'Explained a break-even model to 15 shopkeepers in Hindi using a chalkboard; 11 joined the pooled buying scheme it supported.',
        why: 'Both skills are on display, and there is a result. The adjectives are no longer needed.',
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
        mistake: 'Consulting words without consulting content',
        fix: '“Synergies”, “strategic alignment” and “value creation” read as filler from a student. Use the plain noun: price, waste, staff, rent.',
      },
      {
        mistake: 'Six bullets on one internship and none on leadership',
        fix: 'Balance the page. Cap each job at four lines until academics, leadership and work all have proof.',
      },
      {
        mistake: 'A rank with no denominator',
        fix: '“2nd place” could be out of three. Write “2nd of 64 teams” or “top 5% of 240 students”.',
      },
      {
        mistake: 'Naming a confidential client',
        fix: 'Write “a listed cement maker” or “a 200-branch bank”. Firms read a leaked name as a warning.',
      },
      {
        mistake: 'Hiding a weak grade',
        fix: 'Leave the gap and they will ask. State the CGPA and let a strong rank, test score or project sit beside it.',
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
        q: 'How is a consulting CV different from a normal resume?',
        a: 'It carries less description and more proof. There is no objective, few adjectives and hardly any tool lists; academics and leadership get as much room as work. Each line should stand alone, because screeners do not read top to bottom.',
      },
      {
        q: 'Which marks and scores should I include?',
        a: 'For campus and early-career roles, all the ones the placement table asks for, plus any rank that compares you with a group. McKinsey’s Business Analyst post asks for an “outstanding record of academic achievement”, so academics will be checked. After about five years of work, one line is enough.',
      },
      {
        q: 'Do consulting firms ask for a cover letter?',
        a: 'It varies by firm and office. Kearney Belgium asks for a CV and a cover letter; Bain’s associate consultant page asks for a CV and does not mention a letter. Check the form for the office you are applying to.',
      },
      {
        q: 'Can I apply to consulting from a non-business job?',
        a: 'Yes, and the table above shows how to write it. Keep the technical result, drop the technical vocabulary, and add the business effect: money, time, customers or people.',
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
