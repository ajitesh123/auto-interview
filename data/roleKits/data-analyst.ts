import type { RoleKits } from './types'

// Keywords condensed from the requirement text of the job posts in keywordSources (opened Nov 9, 2026).
// Facts about the role (rounds, tools, questions) match data/roleHubs/data-analyst.ts.
// Sample people, companies, colleges and numbers are fictional and labelled as samples on the page.

export const DATA_ANALYST_KITS: RoleKits = {
  resume: {
    metaTitle: 'Data Analyst Resume (CV): Prove SQL, Scale and Results',
    metaDescription:
      'Write a data analyst resume that proves each tool: lines for SQL, Excel, Power BI and Python, the question each one invites, 12 bullets and 3 rewrites.',
    h1: 'Data analyst resume (CV): how to prove each tool you list',
    updated: '2027-01-01',
    directAnswer:
      'On a data analyst resume, every tool needs a line that proves it. Name the table you queried, how many rows or users it had, what you found, and what someone did about it. Put SQL first, because it is the tool every post we read asked for, and link one analysis that a stranger can open.',
    recruiterLens: [
      'The stack. Of the five analyst posts we opened, all asked for SQL, for Python or R, and for a BI tool; four named Tableau, and both Indian posts wanted Excel.',
      'Size and source of the data. “Orders table, 2 years, 3 cities” lets a manager guess how hard the query was.',
      'Who used the answer. A store team, a finance lead or a product manager is a better reader than “stakeholders”.',
      'Whether you check your own numbers: a reconciliation, a second source, a note on what the data could not show.',
    ],
    format: {
      length:
        'One page until you lead other analysts. Senior analysts can use two if the second page is analyses, not tools.',
      sections: [
        'Name, city, email, and the link you most want opened: a GitHub repo of queries or a Tableau Public page',
        'Two lines: the business area you report on and one finding you are known for',
        'Experience: start each bullet with the finding, then the method and the size of the data',
        'Projects with links; for freshers this sits above experience',
        'Tools grouped by what you do with them: query, model, chart, test',
        'Education and one line of certificates',
      ],
      indiaNote:
        'Services and analytics firms (Deloitte, EY, ZS, Mu Sigma) hire analysts in campus batches and screen with an aptitude test first, so marks matter and the placement-cell table is the safe format. Product companies care more about the SQL round: move the query work up. Write amounts in lakh and crore only if the reader is in India.',
      usNote:
        'List the warehouse by name (Snowflake, BigQuery, Redshift) because it saves the reader a question. Skip marks unless you graduated in the last year or two. A portfolio link is welcome and is usually placed next to the email.',
    },
    summaries: [
      {
        level: 'Fresher or career switcher',
        text: 'Economics graduate who learned SQL by answering questions about city bus data: 11 months of trips, 3 tables, one public dashboard. Found that two routes caused most of the long waits. Comfortable with joins, window functions and pivot tables; learning pandas.',
      },
      {
        level: 'Working analyst (2 to 5 years)',
        text: 'Analyst for the lending team of a fintech. Keeps the definition of “active borrower” that five teams report on, and built the early-warning report that flags a missed second instalment. Daily SQL, weekly Power BI, occasional Python for clean-up.',
      },
      {
        level: 'Senior analyst',
        text: 'Senior analyst for [business area], covering [N] product and finance teams. Set the rules for how [metric] is counted, retired [N] duplicate dashboards, and reviews the queries of [N] analysts before they reach leadership.',
      },
    ],
    bulletBank: [
      {
        area: 'SQL that answered a question',
        bullets: [
          'Joined [orders] to [refunds] across [N] months to show that [X]% of refunds came from [N] products; the category team delisted [N] of them.',
          'Used LAG and a 30-day window to mark customers who had gone quiet; the list of [N] now feeds the weekly win-back call.',
          'Found a double count in [metric] caused by a one-to-many join, corrected [N] months of history and wrote a test so it cannot return.',
        ],
      },
      {
        area: 'Dashboards people open',
        bullets: [
          'Merged [N] overlapping reports into one page that [team] opens before its Monday call; the other [N] were switched off.',
          'Changed a [Power BI / Tableau] model from imported tables to [aggregated tables / DirectQuery]; refresh time went from [X] minutes to [Y].',
          'Added a target line and a “what changed” note to [dashboard]; questions to the analytics inbox fell from [X] to [Y] a week.',
        ],
      },
      {
        area: 'Excel and finance checks',
        bullets: [
          'Matched [N] bank entries to [ledger or gateway] with XLOOKUP and Power Query and traced a [amount] gap to [cause].',
          'Turned a monthly file that [N] people edited into one template with locked formulas; version errors stopped.',
          'Modelled [price or discount] at [N] levels so the category head could see margin before choosing one.',
        ],
      },
      {
        area: 'Tests, forecasts and Python',
        bullets: [
          'Told the team not to ship [change]: the test was [N] users short of the planned sample and the gain sat in one segment.',
          'Forecast [demand or calls] by [day / store] with [method], missed by [X]% on the last [N] weeks, and planned staffing from it.',
          'Wrote a pandas script that standardises [N] supplier files into one layout; a [N]-hour job now takes [N] minutes.',
        ],
      },
    ],
    guide: {
      toc: 'Prove each tool',
      title: 'A proof line for every tool, and the question it invites',
      sub: 'Interviewers pick a tool from your resume and dig. Write the line so that the follow-up is one you want.',
      columns: [
        'Tool',
        'A line that only claims it',
        'A line that proves it',
        'What they will ask next',
      ],
      rows: [
        [
          'SQL',
          'Advanced SQL',
          'Ranked each customer’s orders with ROW_NUMBER to find the first purchase, then compared 90-day spend by first category across 14 months.',
          'Why ROW_NUMBER and not RANK? What did you do with cancelled orders?',
        ],
        [
          'Excel',
          'Expert in Excel',
          'Rebuilt the branch expense tracker with Power Query so 12 branch files load into one sheet; month-end close for the team moved up by 2 days.',
          'What breaks if a branch adds a column?',
        ],
        [
          'Power BI',
          'Power BI dashboards',
          'Wrote the margin measure with SUMX because discounts vary by line item; the old SUM version had overstated margin in 3 categories.',
          'When would SUM have been fine? Import or DirectQuery?',
        ],
        [
          'Tableau',
          'Tableau, data storytelling',
          'Redrew a 9-chart page as 3 charts titled with their findings; the regional head now forwards it without a covering note.',
          'Which charts did you cut, and who complained?',
        ],
        [
          'Python',
          'Python, pandas, NumPy',
          'Merged 6 survey files in pandas, found 4% of respondents twice under different emails, and removed them before scoring.',
          'How did you decide that two rows were the same person?',
        ],
        [
          'Statistics',
          'A/B testing',
          'Planned the sample for a delivery-fee test, ran it for 3 full weeks to cover pay day, and reported a result too small to act on.',
          'What would you have needed to see to ship it?',
        ],
      ],
      note: 'If you cannot answer the last column for a tool, move it off the page until you can.',
    },
    beforeAfter: [
      {
        weak: 'Generated weekly and monthly reports for management.',
        strong:
          'Dropped 7 of 12 weekly reports after checking the view logs, and put the remaining 5 on one page; the sales head asked for one of them back, and it returned as a single chart.',
        why: 'Counting who reads a report is analysis too, and the one that came back makes the line believable.',
      },
      {
        weak: 'Performed data cleaning and validation.',
        strong:
          'Traced a 6% gap between app orders and the finance ledger to orders placed after midnight and dated to the wrong day; fixed the timezone in the query and the gap closed.',
        why: 'Names the mismatch, the cause and the fix. Any analyst reading it has met the same bug.',
      },
      {
        weak: 'Provided insights to improve customer retention.',
        strong:
          'Showed that customers who used two payment methods stayed longer, then warned that the link could be tenure, not payment; the team ran a small test before spending on it.',
        why: 'Separating correlation from cause, in writing, is what a hiring manager hopes to see.',
      },
    ],
    keywords: [
      {
        group: 'SQL and data',
        terms: [
          'SQL (advanced)',
          'stored procedures',
          'data warehousing',
          'data modeling',
          'ETL pipelines',
          'Redshift',
          'SparkSQL',
        ],
      },
      {
        group: 'BI and Excel',
        terms: [
          'Power BI',
          'DAX',
          'Tableau',
          'Looker',
          'QuickSight',
          'Excel (advanced)',
          'KPIs and dashboards',
        ],
      },
      {
        group: 'Python and statistics',
        terms: ['Python', 'R', 'PySpark', 'regression', 'forecasting', 'clustering'],
      },
      {
        group: 'Cloud and ways of working',
        terms: [
          'Azure Synapse / Databricks',
          'AWS',
          'stakeholder communication',
          'presentation skills',
          'metrics recommendations',
          'GenAI tools',
        ],
      },
    ],
    keywordSources: [
      {
        label: 'Trent Limited, Executive – Power BI Analyst, Mumbai',
        url: 'https://careers.trentlimited.com/job/Mumbai-Executive-Power-Bi-Analyst-Maha/54963444/',
      },
      {
        label: 'Amazon, Data Analyst (Emerging Stores), Bengaluru (closed)',
        url: 'https://jobs.anitab.org/companies/amazon-3-60ad394d-c673-4474-9694-344b0cae748f/jobs/58471550-data-analyst-emsx',
      },
      {
        label: 'Amazon Prime Video, Business Intelligence Engineer, Culver City / Seattle',
        url: 'https://amazon.jobs/en/jobs/10561033/business-intelligence-engineer-prime-video-partner-experience-supply-chain',
      },
      {
        label: 'Dexian, Data Analyst with Tableau and SQL, Charlotte (expired)',
        url: 'https://justjobs.com/career/16744842/Data-Analyst-W-Tableau-Sql-North-Carolina-Charlotte',
      },
      {
        label: 'Data Analyst contract (unnamed client), via Dice',
        url: 'https://www.dice.com/job-detail/0c898bac-7104-4724-a478-61d388d75877',
      },
    ],
    projects: [
      {
        title: 'A root-cause analysis on public data',
        what: 'Take an e-commerce or food-delivery dataset, ask one business question (why did repeat orders fall in one city?), answer it in SQL and keep the queries in a GitHub repo with a short README.',
        proves: 'You can do the SQL round and the case round in one piece of work.',
      },
      {
        title: 'One dashboard page that makes a point',
        what: 'Build a single Power BI or Tableau Public page with three charts, each titled with its finding, and a one-line recommendation.',
        proves:
          'You can choose charts, cut clutter and lead with the answer, which interviewers test directly.',
      },
      {
        title: 'An A/B test readout',
        what: 'Use a public A/B test dataset, state the hypothesis and guardrail, run the test in Python or a spreadsheet, and write a ship / do-not-ship note.',
        proves: 'You understand experiments, which product-company loops ask about.',
      },
    ],
    mistakes: [
      {
        mistake: 'Fourteen tools in one comma-separated line',
        fix: 'Keep the five you could be tested on this week. Put each in a bullet with a table, a size and a finding.',
      },
      {
        mistake: '“Insights” with nothing after it',
        fix: 'Replace the word with the insight. If you cannot state it in one sentence, the bullet is about effort, not analysis.',
      },
      {
        mistake: 'The Titanic, Iris or Superstore project',
        fix: 'Interviewers have seen them many times. Use data from your city, your college or a trade you know, and ask one question of it.',
      },
      {
        mistake: 'Percentages with no base',
        fix: '“Improved accuracy by 40%” needs a from and a to. Write “errors per file fell from 10 to 6”.',
      },
      {
        mistake: 'Star ratings or bars beside each skill',
        fix: 'Nobody can tell what 4 out of 5 in SQL means, and parsers may drop the graphic. A line of work says it better.',
      },
    ],
    sample: {
      name: 'Ishita Rao (sample)',
      headline: 'Data Analyst, e-commerce reporting and root cause',
      contact: 'Bengaluru · ishita@example.com · github.com/example',
      summary:
        'Data analyst with 3 years in e-commerce. Replaced a 6-hour weekly Excel pack with a Power BI dashboard on 2.1M rows for 40 regional managers, and traced a 9% fall in repeat orders to delivery delays. Writes SQL with window functions daily; pandas for cleaning.',
      experience: [
        {
          role: 'Data Analyst',
          org: 'Kirana Cart (fictional)',
          dates: '2023 – present',
          bullets: [
            'Built a Power BI sales dashboard on 2.1M order rows for 40 regional managers; weekly reporting time fell from 6 hours to 30 minutes.',
            'Wrote SQL cohort queries showing repeat orders fell 9% after waits over 45 minutes; a delay coupon recovered repeat rate in 4 weeks.',
            'Analysed a 2-week checkout A/B test (52K users per arm): conversion up 1.8 points with no change in refunds; shipped to all users.',
            'Set up row-level security so each regional manager sees only their region in one shared report.',
          ],
        },
        {
          role: 'MIS Analyst',
          org: 'Coastline Logistics (fictional)',
          dates: '2022 – 2023',
          bullets: [
            'Reconciled 180K rows of vendor invoices in Excel and SQL and found ₹14L of duplicate payments; finance now runs the check monthly.',
            'Automated the daily shipment report with Power Query, saving 5 hours a week.',
          ],
        },
      ],
      projects: [
        {
          name: 'Food delivery root cause (public data, GitHub)',
          line: 'SQL analysis of 1.2M orders: repeat rate by wait time and city, with a one-page Tableau Public summary.',
        },
      ],
      skills: [
        'SQL (window functions, CTEs)',
        'Power BI (DAX, data modelling, RLS)',
        'Excel (pivots, XLOOKUP, Power Query)',
        'Python (pandas)',
        'A/B test analysis',
        'Query drafts with Copilot, checked by hand',
      ],
      education: 'B.Com (Business Analytics), 8.4 / 10, 2022',
    },
    coverLetter: {
      subject: 'Data Analyst application: [Your name]',
      body: 'Hi [Hiring manager name],\n\nI am applying for the Data Analyst role on [team]. At Kirana Cart I own the weekly business review numbers for 40 regional managers. I replaced a 6-hour Excel pack with a Power BI dashboard on 2.1M rows, and my SQL cohort analysis traced a 9% fall in repeat orders to delivery delays, which the ops team fixed within a month.\n\nI looked at public data on [their product or market] and made one chart on [finding] (link). I would like to do this kind of work on [team’s metric].\n\nCould we find 15 minutes this week?\n\n[Your name]',
    },
    linkedin: {
      headline:
        'Data Analyst | SQL, Power BI, Python | E-commerce metrics, root cause and A/B tests',
      about:
        'I turn business questions into numbers people act on. In e-commerce I built the Power BI dashboard 40 regional managers use each week, cut reporting time from 6 hours to 30 minutes, and traced a 9% fall in repeat orders to delivery delays. I write SQL every day, clean data in pandas, and use AI tools for first drafts that I check by hand. My public analyses are on GitHub.',
    },
    faqs: [
      {
        q: 'What should a data analyst put on a resume with no experience?',
        a: 'Two projects where you asked a question and answered it with public data, each with a link to the queries or the dashboard, and any job or club role where you kept a tracker that others used. Write the finding first and the tool second.',
      },
      {
        q: 'Which skills should a data analyst resume list?',
        a: 'SQL first, then one BI tool, then Excel, then Python or R. In the five posts we opened, SQL, a BI tool and Python or R were in every one; Tableau was in four, and Excel was in both Indian posts. Use the product name from the post, such as “Power BI”, not “visualisation tools”.',
      },
      {
        q: 'Do certificates such as PL-300 or Google Data Analytics help?',
        a: 'They can help you past a keyword filter when the post names them, and PL-300 suits Power BI roles at services firms. Give them one line. A linked analysis tells the interviewer more, because they can question it.',
      },
      {
        q: 'I have an MIS or reporting job. How do I present it as analyst work?',
        a: 'Pick the reports that changed something. Say what the report showed, who acted on it and what you automated. “Prepared daily MIS” becomes “spotted that one depot caused most late dispatches; its loading slot was moved”.',
      },
    ],
  },

  lor: {
    metaTitle: 'Letter of Recommendation for a Data Analyst (Sample)',
    metaDescription:
      'How to get a letter of recommendation for a data analyst job or a master’s in analytics: who should write it, what to prove, a sample letter and the ask email.',
    h1: 'Letter of recommendation for a data analyst',
    directAnswer:
      'The strongest data analyst recommendation comes from someone who used your analysis to make a decision: your manager, or the business lead who acted on your numbers. It should prove three things with specific examples: your numbers were right, you explained them so people understood, and a decision changed because of them.',
    whoShouldWrite: [
      {
        who: 'Your manager or analytics lead',
        why: 'They reviewed your queries and can vouch for accuracy, speed and judgement.',
      },
      {
        who: 'A business or operations lead who used your analysis',
        why: 'They can say what decision your work changed, which is the strongest evidence for an analyst.',
      },
      {
        who: 'A professor or project guide (for freshers and master’s applications)',
        why: 'They can speak to statistics, rigour and a project they supervised.',
      },
    ],
    whatToHighlight: [
      {
        quality: 'Numbers you can trust',
        evidence:
          '“Ishita reconciled every figure to finance before the review; in three years I never had to correct one of her numbers in front of leadership.”',
      },
      {
        quality: 'Finds the real cause',
        evidence:
          '“She traced a 9% fall in repeat orders to delivery waits over 45 minutes, when we had assumed it was pricing.”',
      },
      {
        quality: 'Explains clearly',
        evidence:
          '“Her one-page summaries led with the answer, so regional managers acted on them the same week.”',
      },
      {
        quality: 'Saves the team time',
        evidence: '“Her Power BI dashboard replaced a six-hour weekly Excel pack.”',
      },
    ],
    structure: [
      {
        part: 'Opening',
        what: 'Who you are, how long and how you worked with the candidate, and what they are applying for.',
      },
      {
        part: 'Headline claim',
        what: 'One sentence that sums them up, e.g. “the analyst whose numbers we never had to re-check”. Only if true.',
      },
      {
        part: 'Two specific analyses',
        what: 'Each: the question, what they did (data, method), what they found, and the decision it led to.',
      },
      {
        part: 'How they work with others',
        what: 'One short paragraph on explaining numbers to non-analysts and handling a challenge to their figures.',
      },
      {
        part: 'Close',
        what: 'A clear recommendation and an offer to talk, with your contact details.',
      },
    ],
    sampleLetter: {
      context: 'From an analytics manager, for a job application (fictional people and company)',
      paragraphs: [
        'I am Vikram Joshi, Analytics Manager at Kirana Cart (fictional), an online grocery company. Ishita Rao has worked on my team since 2023 as a data analyst, owning the numbers for our weekly business review. I am glad to recommend her.',
        'Ishita is the analyst whose numbers we never had to re-check. Before each review she reconciles every figure to finance, and in three years I have not had to correct one of her numbers in front of leadership.',
        'When repeat orders fell 9% last year, most of us suspected a price change. Ishita built cohort queries by delivery wait time and showed the drop came from customers who waited more than 45 minutes. Operations added a delay coupon and repeat rate recovered within four weeks.',
        'She also makes the numbers easy to use. Her Power BI dashboard replaced a six-hour weekly Excel pack for 40 regional managers, and her one-page summaries lead with the answer, so managers act on them the same week.',
        'I recommend Ishita without reservation and would be happy to speak with you about her work.',
      ],
      signoff: 'Vikram Joshi, Analytics Manager, Kirana Cart (fictional) · vikram@example.com',
    },
    askEmail: {
      subject: 'Would you be a reference for a data analyst role?',
      body: 'Hi [Name],\n\nI am applying for data analyst roles, starting with [Company]. You saw my work on [analysis or dashboard] more closely than anyone, so I would be grateful if you could write a short recommendation or take a reference call.\n\nI have attached a one-page brief: the role, two analyses you might mention, and the decisions they led to. Please change anything that does not match your memory, and tell me if any number should stay private.\n\nThe deadline is [date]. If now is a bad time, no problem at all.\n\nThank you,\n[Your name]',
    },
    brief: [
      'The job description or programme, and why you want it (two lines).',
      'Two analyses they saw: the question, your method, the finding and the decision it changed.',
      'One time your numbers were challenged and how you handled it.',
      'Which numbers are safe to share outside the company, and which to give as percentages only.',
      'The deadline, the format (letter, form or call) and where to send it.',
    ],
    variants: [
      {
        context: 'Job application or reference call',
        tweak:
          'One page, led by an analysis and the decision it changed. Many companies prefer a short call, so ask which they want.',
      },
      {
        context: 'Master’s in analytics or data science',
        tweak:
          'Add rigour and potential: statistics they used, a project they drove on their own, how fast they learned a new tool. Answer the university’s questions exactly.',
      },
      {
        context: 'Internal move (MIS, ops or support to analyst)',
        tweak:
          'Focus on analysis already done in the current role: a report they automated, a question they answered with data, and who used it.',
      },
      {
        context: 'Referral note to a recruiter',
        tweak:
          'Three sentences: how you know them, the best analysis they did and its result, and why they fit this team.',
      },
    ],
    mistakes: [
      'Listing tools (“expert in SQL and Power BI”) with no analysis behind them.',
      'Describing the dashboard but not who used it or what changed.',
      'Claiming the business result as the analyst’s own. Say what they found and how it was used.',
      'A senior recommender who never saw the work. A specific letter from a direct manager beats a vague one from a director.',
      'Writing the letter yourself and asking them to sign it. Send a brief and let them use their own words.',
    ],
    faqs: [
      {
        q: 'Do data analyst jobs ask for letters of recommendation?',
        a: 'Most companies use reference calls with your last manager. Letters matter more for master’s applications, internal moves and some Indian employers. The same brief works for both.',
      },
      {
        q: 'Who should write my recommendation for a master’s in analytics?',
        a: 'A professor or project guide who saw your quantitative work, and a manager who saw your analysis used at work. Universities want specific examples of rigour, not general praise.',
      },
      {
        q: 'How long should the letter be?',
        a: 'One page, four to five short paragraphs: introduction, two specific analyses with results, how the candidate explains numbers, and a clear close.',
      },
      {
        q: 'Can I write my own letter of recommendation?',
        a: 'Avoid it. Send your recommender a one-page brief with your analyses and numbers, and let them write in their own voice.',
      },
    ],
  },
}
