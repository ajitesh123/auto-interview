import type { RoleKits } from './types'

// Keywords condensed from the requirement text of the job posts in keywordSources (opened Nov 7, 2026).
// Facts about the role (rounds, take-homes, metrics) match data/roleHubs/strategy-and-operations.ts.
// Sample people, companies and numbers are fictional and labelled as samples on the page.

export const STRATEGY_AND_OPERATIONS_KITS: RoleKits = {
  resume: {
    metaTitle: 'Strategy & Operations Resume: Lines for BizOps Roles',
    metaDescription:
      'Write a strategy and operations resume for the team you want: city ops, central BizOps, revenue or risk. Lead lines, 12 bullets, 3 rewrites and keywords.',
    h1: 'Strategy and operations resume (CV): write it for the team you want',
    updated: '2027-01-01',
    directAnswer:
      'Strategy and operations is several jobs under one title, so decide which one you are applying for before you write. A city team wants proof that you fixed supply or service. A central BizOps team wants planning and models. A revenue team wants pipeline and headcount maths. Lead with the line that matches, and show that you stayed until the fix was running.',
    recruiterLens: [
      'That you finished. Many applicants can recommend; fewer can say what was still working three months after they left the project.',
      'The cost side. “Faster” is half a result. Say what it cost, or that it cost nothing extra.',
      'The people who had to change. Warehouse leads, account executives, risk reviewers: name the group and what they now do differently.',
      'A model someone else used. A staffing sheet, a pricing calculator or a forecast that outlived the meeting it was built for.',
    ],
    format: {
      length:
        'One page is the norm. If you have run a city or a region with its own P&L, a second page is fair.',
      sections: [
        'Name, city, email and LinkedIn; add a link to one model or memo if you can share it',
        'Two lines: the kind of business you know and the problem you are best at',
        'Experience: open each role with its scope (cities, orders, team, budget), then the problems you closed',
        'Consulting or banking projects: client type and size, your finding, what the client did',
        'Tools and methods in two lines: what you model in, what you query in, what you automate with',
        'Education; short, unless you are on campus',
      ],
      indiaNote:
        'Delivery, quick-commerce and fintech firms need both city and central roles, and the job title may not tell you which. Read the post for field travel, zones or shifts; if they are there, put ground work above decks. Campus applicants should follow the placement-cell table and use its work rows for live projects.',
      usNote:
        'The same job may be posted as BizOps, Business Operations or Strategy & Operations, so copy the title from the post into your headline. Stripe, Plaid and Ramp list business operations roles by area, such as payments or compensation; name your area too.',
    },
    summaries: [
      {
        level: 'Leaving consulting, banking or analytics',
        text: 'Consultant who keeps ending up in the operating part of the project. On the last one, stayed 10 weeks after the final deck to run daily stand-ups at a client’s returns centre, until the backlog fell from 9 days to 3. Wants to own that kind of work full time.',
      },
      {
        level: 'City, category or central ops (3 to 6 years)',
        text: 'Runs weekend operations for a grocery app in two cities: 11 stores, 180 pickers, one shared staffing plan. Brought missed delivery slots down from 1 in 8 to 1 in 20 by moving breaks, not by adding people.',
      },
      {
        level: 'S&O or BizOps lead',
        text: 'Leads [N] people who plan and review [business line]. Owns the annual plan, the monthly forecast and the list of projects leadership has agreed to stop. Forecast error for [metric] is [X]%, down from [Y]% when the team started.',
      },
    ],
    bulletBank: [
      {
        area: 'Supply, cities and service',
        bullets: [
          'Redrew [N] delivery zones around [hospitals / colleges / traffic]; average trip fell from [X] km to [Y] and late orders from [A]% to [B]%.',
          'Spent [N] shifts with [riders / pickers], listed [N] causes of delay, and fixed the [N] that needed no budget first.',
          'Opened [city] with [N] partners in [N] weeks; reached [X] orders a day at [cost] each before asking for more staff.',
        ],
      },
      {
        area: 'Planning and forecasts',
        bullets: [
          'Built the [annual plan / headcount] model that [N] department heads fill in; the first full cycle closed [N] days earlier than the last one.',
          'Compared forecast with actual for [N] months, found that [input] caused most of the miss, and replaced it with [better signal].',
          'Put [N] running projects on one list with owner and cost; leadership stopped [N], which freed [N] people.',
        ],
      },
      {
        area: 'Process repair',
        bullets: [
          'Followed [N] cases of [refund / onboarding / claim] from start to end; [X]% of the time was spent waiting for one approval, which was removed below [limit].',
          'Wrote the one-page rule for [exception] that used to reach the founder; [N] such cases a week are now closed by the team.',
          'Moved [manual check] into [form / script / tool] with a person reviewing the odd ones; errors went from [X] to [Y] per thousand.',
        ],
      },
      {
        area: 'Trials and unit economics',
        bullets: [
          'Tried [incentive or price] in [N] areas and held [N] similar ones back; the gain was [X] orders for [cost], so it was kept only on [days].',
          'Showed that [customer type] lost [amount] per order after returns; a minimum basket of [X] brought it to break-even.',
          'Ended a pilot after [N] weeks when [stop rule] was met, and wrote up why for the next city.',
        ],
      },
    ],
    guide: {
      toc: 'Match the team',
      title: 'Four S&O teams, four different first lines',
      sub: 'The title is the same; the work is not. Read the post, find the row, and move the matching work to the top.',
      columns: ['Team', 'Signs in the job post', 'Lead with', 'How the line reads'],
      rows: [
        [
          'City or marketplace operations',
          'Merchants, onboarding, SLA tracking, root cause (as in DoorDash’s associate post)',
          'A service level you moved and what it cost',
          'Cut restaurants’ average wait for a rider from 9 minutes to 6 in the evening peak by staggering shift starts; rider pay per hour did not change.',
        ],
        [
          'Central BizOps',
          'Annual plan, leadership reviews, special projects',
          'A model or a rhythm that other teams use',
          'Replaced 14 department budget files with one driver-based sheet; finance now reruns the plan in an afternoon.',
        ],
        [
          'Revenue or sales strategy',
          'Revenue, headcount and compensation planning (as in Sierra’s lead post)',
          'Territory, quota or capacity maths',
          'Worked out that new reps needed 5 months to reach quota, not 3, and moved hiring forward so the year’s target was covered.',
        ],
        [
          'Payments, risk or support operations',
          'Queues, vendors, error rates, automation',
          'Volume handled and mistakes avoided',
          'Split the dispute queue by amount; small cases are settled by rule, and reviewers clear the large ones in 2 days instead of 8.',
        ],
      ],
      note: 'GoodScore’s post asks for spotting “automation opportunities”. If a post uses that phrase, name the task you removed and who checks the result.',
    },
    beforeAfter: [
      {
        weak: 'Led cross-functional initiatives to drive efficiency.',
        strong:
          'Got sales and support to share one handover form; new customers stopped being asked for the same documents twice, and the first support reply came in 4 hours instead of 19.',
        why: 'The two teams, the object that changed and the customer’s view replace three abstract nouns.',
      },
      {
        weak: 'Developed a market entry strategy for a new city.',
        strong:
          'Ranked 6 cities by order density and rent, chose the third largest because two rivals were already losing money in the first, and opened there with 2 stores and not the planned 5.',
        why: 'Strategy shows in what you chose not to do. The smaller opening shows control of cost.',
      },
      {
        weak: 'Managed vendor relationships.',
        strong:
          'Moved a third of packing volume to a second vendor before the festive season after the first missed 3 dispatch dates; no order waited for boxes in October.',
        why: 'A risk seen early and a quiet month are a result, and operations readers know how rare that is.',
      },
    ],
    keywords: [
      {
        group: 'Analysis',
        terms: [
          'data analysis',
          'financial modeling',
          'ROI modeling',
          'building business cases',
          'root cause',
        ],
      },
      {
        group: 'Tools',
        terms: ['SQL', 'Excel', 'dashboards', 'KPIs', 'Salesforce'],
      },
      {
        group: 'Operations and planning',
        terms: [
          'process improvements',
          'operational excellence',
          'automation opportunities',
          'revenue planning',
          'headcount planning',
          'quarterly forecasts',
        ],
      },
      {
        group: 'Ways of working',
        terms: [
          'stakeholder communication',
          'cross-functional collaboration',
          'influence without formal authority',
          'comfort with ambiguity',
          'managing multiple concurrent projects',
        ],
      },
    ],
    keywordSources: [
      {
        label: 'DevRev, Strategic Operations Manager / Sr. Associate, Bengaluru (Greenhouse)',
        url: 'https://job-boards.greenhouse.io/devrev/jobs/5576360004',
      },
      {
        label: 'GoodScore, Manager, Strategy & Operations, Bengaluru',
        url: 'https://getmereferred.com/in/job-listing/manager-strategy-operations-iit-nit-iim-goodscore-inkabengaluru-3-to-6-years-experience-19925420-a78e-404c-b45d-ff1a941a34a9',
      },
      {
        label: 'DoorDash, Associate, Strategy & Operations, Merchant Onboarding (Greenhouse)',
        url: 'https://job-boards.greenhouse.io/doordashusa/jobs/7397585',
      },
      {
        label: 'Sierra, Strategy & Operations Lead, San Francisco',
        url: 'https://joinrise.co/sierra/strategy-operations-lead-05ge',
      },
    ],
    projects: [
      {
        title: 'A practice take-home on their business',
        what: 'Pick one metric that matters to the company, find public data (reviews, annual reports, pricing pages), build a small model and write a 5-slide answer-first deck.',
        proves:
          'You can do the round that decides most S&O offers. Link it from your CV or attach it to your note.',
      },
      {
        title: 'A driver tree and dashboard',
        what: 'Take a public dataset (a Kaggle delivery or e-commerce dataset), break the main metric into drivers, and build a one-page dashboard with three findings.',
        proves: 'You think in drivers and can answer your own questions with data.',
      },
      {
        title: 'An automated weekly report',
        what: 'Automate a recurring summary (for a club, a small business or your own job) with SQL, a spreadsheet script or n8n, with a human check before it goes out.',
        proves: 'You remove manual work, which S&O teams value and AI now makes faster.',
      },
    ],
    mistakes: [
      {
        mistake: 'Stopping at the recommendation',
        fix: 'Add the next clause: who ran it, what went wrong in week one, and where the number settled.',
      },
      {
        mistake: 'The same CV for a city role and a planning role',
        fix: 'Keep two versions. Field work and service levels lead one; models and forecasts lead the other.',
      },
      {
        mistake: 'Savings with no trade-off',
        fix: 'If cost fell, say what happened to speed or quality. A reader in operations will assume something broke unless you tell them.',
      },
      {
        mistake: '“Special projects” as a job description',
        fix: 'Name two of them in six words each. The phrase alone suggests that nobody knew what you did.',
      },
      {
        mistake: 'Client work described by the firm’s process',
        fix: 'Skip “diagnostic phase” and “steering committee”. Say what the client sells, what hurt, and what they changed.',
      },
    ],
    sample: {
      name: 'Kavya Menon (sample)',
      headline: 'Strategy & Operations Manager, supply and city operations',
      contact: 'Bengaluru · kavya@example.com · linkedin.com/in/example',
      summary:
        'Strategy & Operations manager with 4 years in food delivery and consulting. Owns supply planning for 14 zones: on-time deliveries up from 82% to 88% at flat incentive spend, and merchant go-live time down from 11 days to 6. Works in SQL, Excel models and controlled pilots.',
      experience: [
        {
          role: 'Manager, Strategy & Operations',
          org: 'Thaali Express (fictional)',
          dates: '2023 – present',
          bullets: [
            'Built a supply model for 14 zones and moved 9% of rider incentives to peak hours; on-time deliveries rose from 82% to 88% at flat spend.',
            'Root-caused a 7% drop in repeat orders to a delivery-fee change in 2 cities with SQL cohorts; the rollback recovered it in 3 weeks.',
            'Cut 3 hand-offs from merchant onboarding across sales, ops and risk; median go-live time fell from 11 days to 6.',
            'Set up the weekly business review for 5 city teams; actions closed on time rose from 54% to 81%.',
          ],
        },
        {
          role: 'Business Analyst',
          org: 'Northbridge Advisory (fictional)',
          dates: '2021 – 2023',
          bullets: [
            'Built the branch-level cost model for a 10-week retail-bank programme; the client approved the savings in its next budget.',
            'Sized a new SME lending market with top-down and bottom-up models for a fintech client’s board.',
          ],
        },
      ],
      projects: [
        {
          name: 'Practice take-home: quick-commerce dark-store placement in Pune',
          line: 'Scored 40 neighbourhoods on density and demand from public data; 5-slide answer-first deck.',
        },
      ],
      skills: [
        'SQL (cohorts, window functions)',
        'Excel and Sheets modelling',
        'Driver trees and root-cause analysis',
        'Pilot design with control groups',
        'Looker and Tableau dashboards',
        'Analysis drafts with Claude; n8n automations',
      ],
      education: 'B.Tech, Mechanical Engineering, 2021',
    },
    coverLetter: {
      subject: 'Strategy & Operations application: [Your name]',
      body: 'Hi [Hiring manager name],\n\nI am applying for the Strategy & Operations role on [team]. At Thaali Express I own supply planning for 14 zones. A zone-level model let us move 9% of rider incentives to peak hours, and on-time deliveries rose from 82% to 88% with no extra spend. I also cut merchant go-live time from 11 days to 6 by removing three hand-offs between sales, ops and risk.\n\nI looked at [Company] from public data and wrote a one-page analysis of [metric], with the two drivers I would check first and a small pilot to test the fix (attached).\n\nCould we find 20 minutes this week to go through it?\n\n[Your name]',
    },
    linkedin: {
      headline:
        'Strategy & Operations | Supply planning, unit economics, root-cause analysis | SQL, Excel, pilots | Food delivery',
      about:
        'I find the business problem that matters most and then run the fix with the teams who own it. In food delivery I rebuilt supply planning for 14 zones and lifted on-time deliveries from 82% to 88% at flat incentive spend, and cut merchant go-live time from 11 days to 6. Before that I built cost and market models as a consulting analyst. I write my own SQL and test changes against control zones before rolling them out.',
    },
    faqs: [
      {
        q: 'What is the difference between an S&O resume and a consulting resume?',
        a: 'A consulting CV proves that you can analyse and lead, and gives space to marks and ranks. An S&O resume has to prove that you ran something: the week after launch, the people who pushed back, the number three months later. Keep the analysis to one clause and give the rest to the running.',
      },
      {
        q: 'How do I move from consulting to an S&O role on paper?',
        a: 'Pick the two projects where you stayed for implementation and give them most of the space. Name the client by type and size. If you have never run anything, take a small operation now, such as an office move, a hiring drive or a college event, and write up what broke.',
      },
      {
        q: 'I am a fresher. What counts as operations work?',
        a: 'Anything with a queue, a deadline and people: mess committee, fest logistics, a family shop, a delivery shift. Count how many people it served, what it cost and what you changed. Add one practice analysis of a company you would like to join.',
      },
      {
        q: 'Which tools should an S&O resume name?',
        a: 'Excel and SQL first, then one dashboard tool and, if you have used it, one automation tool. Put each inside a result. The four posts we read mention SQL, Excel, dashboards and Salesforce next to planning and process work, so write them that way.',
      },
    ],
  },

  lor: {
    metaTitle: 'Letter of Recommendation for Strategy & Operations (Sample)',
    metaDescription:
      'How to get a letter of recommendation for a Strategy & Operations or BizOps role: who should write it, what to highlight, a sample letter, the ask email and brief.',
    h1: 'Letter of recommendation for a Strategy & Operations role',
    directAnswer:
      'The strongest S&O recommendation comes from someone who saw you solve a business problem end to end: your manager, or the operations or business lead whose metric you moved. It should prove three things with specific stories: you found the real cause in messy data, you got other teams to act, and the number moved.',
    whoShouldWrite: [
      {
        who: 'Your manager or S&O lead',
        why: 'They set your problems and can confirm the analysis, the change and the result.',
      },
      {
        who: 'An operations, sales or finance leader whose metric you moved',
        why: 'S&O works through other teams, so a partner who acted on your work is strong evidence.',
      },
      {
        who: 'A former engagement manager (for ex-consultants)',
        why: 'They can speak to structured problem solving and how clients responded to your work.',
      },
    ],
    whatToHighlight: [
      {
        quality: 'Finds the real cause',
        evidence:
          '“Kavya traced our drop in repeat orders to a delivery-fee change in two cities, when everyone suspected app quality.”',
      },
      {
        quality: 'Gets other teams to act',
        evidence:
          '“She brought sales, operations and risk into one room and removed three hand-offs from onboarding.”',
      },
      {
        quality: 'Moves the number',
        evidence:
          '“Her supply model lifted on-time deliveries from 82% to 88% without adding incentive spend.”',
      },
      {
        quality: 'Thinks about cost',
        evidence: '“Every recommendation came with its cost, its payback and a pilot to test it.”',
      },
    ],
    structure: [
      {
        part: 'Opening',
        what: 'Who you are, how long and how you worked with the candidate, and the role they are applying for.',
      },
      {
        part: 'Headline claim',
        what: 'One sentence that sums them up, e.g. “the person I give the problems nobody owns”. Only if true.',
      },
      {
        part: 'Two specific cases',
        what: 'Each: the problem, how they analysed it, which teams they moved, and the measured result.',
      },
      {
        part: 'How they work with others',
        what: 'One short paragraph on influence without authority and how they handled being wrong or challenged.',
      },
      {
        part: 'Close',
        what: 'A clear recommendation and an offer to talk, with your contact details.',
      },
    ],
    sampleLetter: {
      context:
        'From a head of strategy & operations, for a job application (fictional people and company)',
      paragraphs: [
        'I am Rohan Bhatia, Head of Strategy & Operations at Thaali Express (fictional), a food delivery company. Kavya Menon has worked on my team for two years as a manager, owning supply planning across fourteen zones. I am glad to recommend her for a Strategy & Operations role.',
        'Kavya is the person I give the problems nobody owns. When repeat orders fell 7% in two cities, most of us suspected the app. She ran a cohort analysis, traced the drop to a delivery-fee change, and made the case to roll it back. Repeat rate recovered within three weeks.',
        'She is just as strong at running the fix. Her zone-level supply model showed that we paid incentives at the wrong hours. She tested a shift against matched control zones, then rolled it out: on-time deliveries rose from 82% to 88% with no extra spend.',
        'She also brings people with her. Merchant onboarding took eleven days because sales, operations and risk each waited on the others. Kavya got all three teams to agree a new order of checks; go-live now takes six days, and the teams still use her tracker.',
        'I recommend Kavya without reservation and would be happy to speak with you about her work.',
      ],
      signoff:
        'Rohan Bhatia, Head of Strategy & Operations, Thaali Express (fictional) · rohan@example.com',
    },
    askEmail: {
      subject: 'Would you be a reference for a Strategy & Operations role?',
      body: 'Hi [Name],\n\nI am applying for Strategy & Operations roles, starting with [Company]. You saw my work on [project] more closely than anyone, so I would be grateful if you could write a short recommendation or take a reference call.\n\nI have attached a one-page brief: the role, two cases you might mention, and the before-and-after numbers. Please change anything that does not match your memory, and tell me if any number should stay private.\n\nThe deadline is [date]. If now is a bad time, no problem at all.\n\nThank you,\n[Your name]',
    },
    brief: [
      'The job description and why you want the role (two lines).',
      'Two cases they saw, each with the problem, your analysis, the teams involved and the result.',
      'One time you were challenged or wrong, so they can speak to how you handle it.',
      'Which numbers are safe to share outside the company, and which to give as percentages only.',
      'The deadline, the format (letter, form or call) and where to send it.',
    ],
    variants: [
      {
        context: 'Job application or reference call',
        tweak:
          'Keep it to one page and lead with a case and its number. Many companies prefer a 15-minute call, so ask which they want.',
      },
      {
        context: 'MBA or master’s application',
        tweak:
          'Add growth and potential: how the candidate’s scope grew, a setback they learned from, and how they led people. Answer the school’s questions exactly.',
      },
      {
        context: 'Internal move (operations or analytics to S&O)',
        tweak:
          'Focus on S&O work already done: a cross-team problem they solved, the analysis and how other teams responded.',
      },
      {
        context: 'Referral note to a recruiter',
        tweak:
          'Three sentences: how you know them, the best problem they solved and its number, and why they fit this team.',
      },
    ],
    mistakes: [
      'Generic praise (“strategic, analytical, a great communicator”) with no case behind it.',
      'Describing the analysis but not the change it led to or the result.',
      'Crediting the candidate with the operations team’s work. Say what they found and drove.',
      'A senior recommender who barely saw the work. A specific letter from a direct manager beats a vague one from a VP.',
      'Writing the letter yourself and asking them to sign it. Send a brief and let them use their own words.',
    ],
    faqs: [
      {
        q: 'Do S&O roles ask for letters of recommendation?',
        a: 'Most companies use reference calls with your last manager and a peer. Letters matter more for MBA and master’s applications, internal moves and some Indian employers. The same brief works for both.',
      },
      {
        q: 'Who is the best person to recommend me for S&O?',
        a: 'Your direct manager first, then a business or operations leader who acted on your work. For ex-consultants, a former engagement manager who saw your analysis up close.',
      },
      {
        q: 'How long should the letter be?',
        a: 'One page, four to five short paragraphs: introduction, two specific cases with numbers, how the candidate works with others, and a clear close.',
      },
      {
        q: 'Can I write my own letter of recommendation?',
        a: 'Avoid it. Send your recommender a one-page brief with your cases and numbers, and let them write in their own voice.',
      },
    ],
  },
}
