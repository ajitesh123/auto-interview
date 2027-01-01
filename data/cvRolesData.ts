import type { ResumeKit } from '@/data/roleKits/types'

export interface CVRoleData {
  slug: string
  roleName: string
  category: string
  metaTitle: string
  metaDescription: string
  heroTitle: string
  heroDescription: string
  docxUrl: string
  gdocsUrl: string
  atsKeywords: string[]
  sampleBullets: {
    heading: string
    bullet: string
    metric: string
  }[]
  skillsMatrix: {
    category: string
    skills: string[]
  }[]
  dosAndDonts: {
    do: string
    dont: string
  }[]
  faqs: {
    q: string
    a: string
  }[]
  /** "1 Jan 2027": shown on the page; lastmod is the same day for the sitemap */
  updated?: string
  lastmod?: string
  /** What goes in each part of the page for this job */
  layout?: { part: string; note: string }[]
  /** A full one-page sample. People, companies and numbers are made up and the page says so. */
  sample?: ResumeKit['sample']
}

export const CV_ROLES: Record<string, CVRoleData> = {
  'software-engineer': {
    slug: 'software-engineer',
    roleName: 'Software Engineer',
    category: 'Engineering',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Software Engineer Resume Template in Word + Full Sample',
    metaDescription:
      'Software engineer resume template for Word, with a full one-page sample to copy, 7 backend and product bullets, three mistakes and the skills to group.',
    heroTitle: 'Software engineer resume template (Word) with a full sample',
    heroDescription:
      'A software engineer resume has one job: show what you built, what it ran on and what got better. Put languages and systems near the top where a hiring engineer looks for a match, then spend the rest of the page on two or three pieces of work you could redraw on a whiteboard.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Java',
      'Python',
      'Go',
      'TypeScript',
      'C++',
      'SQL',
      'REST',
      'gRPC',
      'GraphQL',
      'Spring Boot',
      'Node.js',
      'Microservices',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'Kafka',
      'Docker',
      'Kubernetes',
      'AWS',
      'CI/CD',
      'Unit and integration tests',
      'Monitoring',
    ],
    sampleBullets: [
      {
        heading: 'Slow endpoint',
        bullet:
          'Traced a 3-second search page to one query per result row and replaced it with a single join.',
        metric: 'Page now loads in 400 ms for the largest customer.',
      },
      {
        heading: 'Migration',
        bullet:
          'Split user profiles out of a shared database with dual writes and a daily comparison job.',
        metric: 'Moved 6 million rows with no maintenance window.',
      },
      {
        heading: 'Reliability',
        bullet: 'Put a timeout and a fallback price on calls to the tax service.',
        metric: 'Its next outage cost 4 minutes of stale prices instead of a closed checkout.',
      },
      {
        heading: 'Testing',
        bullet:
          'Wrote tests around the discount rules before changing them, and found two that contradicted each other.',
        metric: 'Finance chose one; refunds for wrong discounts stopped.',
      },
      {
        heading: 'Cost',
        bullet:
          'Measured which background jobs used the large machines and moved the small ones off.',
        metric: 'Monthly compute bill fell from $9,400 to $6,100.',
      },
      {
        heading: 'Product work',
        bullet:
          'Built the saved-cart feature with a designer, behind a flag, for 10% of users first.',
        metric: 'One in six saved carts was bought within a week.',
      },
      {
        heading: 'Helping others',
        bullet: 'Wrote a one-command local setup after watching a new joiner lose two days to it.',
        metric: 'The next three people ran the service on day one.',
      },
    ],
    skillsMatrix: [
      { category: 'Languages', skills: ['Java', 'Python', 'Go', 'TypeScript', 'C++', 'SQL'] },
      {
        category: 'Services and APIs',
        skills: ['REST', 'gRPC', 'GraphQL', 'Spring Boot', 'Node.js', 'Microservices'],
      },
      {
        category: 'Data and messaging',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka'],
      },
      {
        category: 'Shipping and running',
        skills: [
          'Docker',
          'Kubernetes',
          'AWS',
          'CI/CD',
          'Unit and integration tests',
          'Monitoring',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: 'Name the three you would take a live coding round in. An interviewer may open with any word on the page.',
        dont: 'Listing every language you have touched since college',
      },
      {
        do: 'Say what problem made you split the service or add the queue. If there was none, leave the word out.',
        dont: 'Architecture words with no reason: “microservices, event-driven, scalable”',
      },
      {
        do: 'Pick the worst bug. One line on the symptom, the cause and how you made sure it stayed fixed beats the whole duty list.',
        dont: '“Fixed bugs and wrote unit tests”',
      },
    ],
    faqs: [
      {
        q: 'Should a software engineer resume be one page?',
        a: 'One page suits most people with under ten years of work. Use a second only when older systems still explain the job you want, such as a platform you led for years.',
      },
      {
        q: 'Where should the skills section go?',
        a: 'Under the summary for engineering roles, because the reader checks the stack first. Keep it to three or four rows and repeat the main tools inside your bullets.',
      },
      {
        q: 'What if my work is under an NDA?',
        a: 'Describe the shape, not the client: “a payments system for a large bank”, the load in round figures, and the technique. Leave out names, screenshots and internal code names.',
      },
      {
        q: 'Do I need side projects on a software engineer resume?',
        a: 'Not if your job shows the skill. Add one when you are changing stack, have a gap, or are early in your career, and choose something a stranger can run.',
      },
    ],
    layout: [
      {
        part: 'Top line',
        note: 'Name, city, email, GitHub. Link a repository only if its README explains how to run it.',
      },
      {
        part: 'Skills',
        note: 'Directly under the summary, in three short rows: languages, services and data stores, tools. Put the language you want to be interviewed in first.',
      },
      {
        part: 'Experience',
        note: 'Open each job with what the system does and how busy it is. A reader cannot weigh “made it faster” without the traffic.',
      },
      {
        part: 'Projects',
        note: 'Keep one that other people use or have sent changes to. Drop the to-do app once you have a year of paid work.',
      },
      {
        part: 'Education',
        note: 'Two lines at the bottom after your first job. Above experience if you are still studying.',
      },
    ],
    sample: {
      name: 'Arjun Nambiar (sample)',
      headline: 'Software Engineer, backend | Java, Go, PostgreSQL',
      contact: 'Pune · arjun@example.com · github.com/example',
      summary:
        'Backend engineer with 4 years on order and inventory systems. Happiest with slow queries, retries and the failures that only appear on sale days.',
      experience: [
        {
          role: 'Software Engineer II',
          org: 'Parcelwing (fictional)',
          dates: '2023 – present',
          bullets: [
            'Own the order-state service (Java, Kafka, PostgreSQL), which handles 900 updates a second at peak',
            'Replaced a nightly stock sync with change events; stores now see stock within 20 seconds instead of the next morning',
            'Made the payment callback safe to receive twice after 312 orders were marked paid and then pending in one evening',
            'Review design notes for two new joiners and run the on-call handover every other Friday',
          ],
        },
        {
          role: 'Software Engineer',
          org: 'Lathe Software (fictional)',
          dates: '2021 – 2023',
          bullets: [
            'Built the bulk invoice upload in Go: files of 50,000 rows are checked in 40 seconds, with a line number for every error',
            'Added contract tests between three teams’ services; broken releases caused by field changes went from 5 in a quarter to none',
          ],
        },
      ],
      projects: [
        {
          name: 'pg-wait-view (open source)',
          line: 'Command-line tool that lists which queries block others in PostgreSQL; 140 stars and 6 outside contributors.',
        },
      ],
      skills: [
        'Java, Go, SQL',
        'Spring Boot, gRPC, REST',
        'PostgreSQL, Redis, Kafka',
        'Docker, Kubernetes, GitHub Actions',
        'Grafana, OpenTelemetry',
      ],
      education: 'B.E. Computer Engineering, 2021',
    },
  },

  'product-manager': {
    slug: 'product-manager',
    roleName: 'Product Manager',
    category: 'Product',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Product Manager Resume Template in Word + Full Sample',
    metaDescription:
      'Product manager resume template for Word: a full one-page B2B sample to copy, what goes in each section, 7 bullets with results and three PM mistakes.',
    heroTitle: 'Product manager resume template (Word) with a full sample',
    heroDescription:
      'This is the page to take the file from. The sample is a B2B product manager with five years of work, laid out in one column so that you can paste it into Word and overwrite it. Keep the order: product context, decisions, results, then skills.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Customer interviews',
      'Usability testing',
      'Problem statements',
      'Jobs to be done',
      'Market research',
      'PRD',
      'User stories',
      'Backlog prioritisation',
      'Release planning',
      'Agile / Scrum',
      'A/B testing',
      'Funnels and cohorts',
      'Activation and retention',
      'North-star metric',
      'SQL',
      'Pricing',
      'Go-to-market',
      'Stakeholder management',
      'B2B SaaS',
      'Product-led growth',
    ],
    sampleBullets: [
      {
        heading: 'Activation',
        bullet:
          'Moved the first invoice into the setup flow, using the clinic’s own logo and one real patient visit.',
        metric: 'Accounts sending an invoice in week one went from 38% to 57%.',
      },
      {
        heading: 'Retention',
        bullet:
          'Called every customer who cancelled in March and sorted the reasons into four groups.',
        metric: 'Fixed the largest, late reports, and cancellations for that reason ended by June.',
      },
      {
        heading: 'Pricing',
        bullet:
          'Replaced per-user pricing with per-branch pricing for hospitals after losing five deals to shared logins.',
        metric: 'Won back two of the five.',
      },
      {
        heading: 'Removal',
        bullet:
          'Switched off a chat add-on that 9 accounts used and that took a fifth of support time.',
        metric: 'Moved all nine to email within a month.',
      },
      {
        heading: 'Integration',
        bullet:
          'Chose one accounting package to support first by counting which one customers exported to.',
        metric: '132 accounts connected it in the first 60 days.',
      },
      {
        heading: 'Compliance',
        bullet:
          'Worked with legal to turn a new consent rule into two screens and one audit report.',
        metric: 'Released three weeks before the deadline.',
      },
      {
        heading: 'AI feature',
        bullet:
          'Set a pass mark for auto-filled visit notes with four doctors before any model was chosen.',
        metric: 'Two of three vendors failed it and were dropped early.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Discovery',
        skills: [
          'Customer interviews',
          'Usability testing',
          'Problem statements',
          'Jobs to be done',
          'Market research',
        ],
      },
      {
        category: 'Delivery',
        skills: [
          'PRD',
          'User stories',
          'Backlog prioritisation',
          'Release planning',
          'Agile / Scrum',
        ],
      },
      {
        category: 'Measurement',
        skills: [
          'A/B testing',
          'Funnels and cohorts',
          'Activation and retention',
          'North-star metric',
          'SQL',
        ],
      },
      {
        category: 'Commercial',
        skills: [
          'Pricing',
          'Go-to-market',
          'Stakeholder management',
          'B2B SaaS',
          'Product-led growth',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: 'Name the product and the customer instead. “PM, clinic billing” tells the reader more in three words.',
        dont: 'A headline that says “passionate product leader”',
      },
      {
        do: '“Launched Phoenix 2.0” means nothing to a stranger. Write what a user could do afterwards that they could not do before.',
        dont: 'Feature names nobody outside knows',
      },
      {
        do: 'B2B hiring managers look for buyers, renewals and seats. If you only mention users, they may assume you have not sold to a business.',
        dont: 'No sign of who pays',
      },
    ],
    faqs: [
      {
        q: 'Which Word template should a product manager use?',
        a: 'A plain one-column file. It copies cleanly into job portals and gives your bullets the full width of the page. Campus applicants in India may need the placement-cell table instead; the PM resume guide has that file.',
      },
      {
        q: 'Should I send the PM resume as Word or PDF?',
        a: 'Edit in Word and send a PDF unless the post asks for .docx. Open the PDF once on your phone before sending, in case it is read there.',
      },
      {
        q: 'How many bullets should each PM job have?',
        a: 'Four for the job you hold now, two or three for the one before, one for anything older. If a launch needs two lines, drop a weaker one to make room.',
      },
      {
        q: 'Should I add a section for side products?',
        a: 'Only if people outside your circle use it. One line with the number of users and what you learned is enough.',
      },
    ],
    layout: [
      {
        part: 'Headline',
        note: 'Your product area and customer type, such as “billing for small clinics”. It tells a hiring manager whether your experience is close to theirs.',
      },
      {
        part: 'Product line',
        note: 'Under each employer, one grey line saying what the product does, who pays and roughly how many use it.',
      },
      {
        part: 'Bullets',
        note: 'Three or four for the current job, two for the one before. Put the release you would demo first at the top.',
      },
      {
        part: 'Evidence link',
        note: 'One link under your contact details: a public changelog, a talk, a case write-up.',
      },
      {
        part: 'Skills',
        note: 'Two rows. Methods in one, tools in the other. Leave out “roadmapping”; the job title covers it.',
      },
    ],
    sample: {
      name: 'Tara Deshpande (sample)',
      headline: 'Product Manager, B2B billing and reporting',
      contact: 'Hyderabad · tara@example.com · linkedin.com/in/example',
      summary:
        'Product manager with 5 years in software for clinics. Spent the last two turning a billing module that customers avoided into the reason they renew.',
      experience: [
        {
          role: 'Product Manager',
          org: 'Medlattice (fictional)',
          dates: '2022 – present',
          bullets: [
            'Visited 14 clinics and found that reception staff kept a paper bill book as backup; offline billing became the year’s first release',
            'Clinics billing through the product rose from 130 to 305 of 410 in three quarters',
            'Cut the report builder from 22 options to 6 saved reports after usage showed that most clinics opened the same four',
            'Agreed a price change with sales by testing it on new customers in two states before touching existing contracts',
          ],
        },
        {
          role: 'Associate Product Manager',
          org: 'Medlattice (fictional)',
          dates: '2020 – 2022',
          bullets: [
            'Took over the insurance claim form, removed 11 fields the insurers did not need, and brought rejected claims down from 1 in 6 to 1 in 11',
            'Ran the weekly call with support to choose which three complaints reached the sprint',
          ],
        },
      ],
      projects: [
        {
          name: 'Talk: what a paper bill book taught us',
          line: '20-minute session for a local product meetup on finding offline workarounds.',
        },
      ],
      skills: [
        'Field visits, interviews, usability tests',
        'Pricing tests and release notes',
        'SQL, Metabase, Mixpanel',
        'Figma, Jira, Notion',
      ],
      education: 'B.Pharm, 2018 · Diploma in Product Management, 2020',
    },
  },

  'sales-sdr': {
    slug: 'sales-sdr',
    roleName: 'Sales & SDR',
    category: 'Sales & GTM',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Sales and SDR Resume Template in Word + Full Sample',
    metaDescription:
      'SDR and sales resume template for Word with a full one-page sample: quota, meetings and pipeline lines, 7 bullets to adapt and three mistakes to avoid.',
    heroTitle: 'SDR and sales resume template (Word) with a full sample',
    heroDescription:
      'Sales managers read a resume the way they read a dashboard: target, actual, how. Write your quota and what you hit beside every sales job, month by month or year by year, and say how the meetings were won. If you have never carried a target, show persistence and talking to strangers from any job you have had.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Cold calling',
      'Outbound email',
      'Lead qualification',
      'LinkedIn Sales Navigator',
      'Account research',
      'Quota attainment',
      'Discovery call',
      'Product demo',
      'Objection handling',
      'Closing',
      'Salesforce',
      'HubSpot',
      'Apollo.io',
      'Outreach',
      'CRM hygiene',
      'B2B SaaS',
      'Inside sales',
      'Field sales',
      'SMB',
      'Mid-market',
    ],
    sampleBullets: [
      {
        heading: 'Outbound',
        bullet:
          'Built a list of 220 warehouses that had posted jobs for supervisors, then called with that as the reason.',
        metric: '19 meetings from one list in three weeks.',
      },
      {
        heading: 'Qualification',
        bullet: 'Added one question about the current contract end date to the first call.',
        metric: 'Account executives stopped losing demos to “call us next year”.',
      },
      {
        heading: 'Follow-up',
        bullet: 'Went back to 90 leads marked dead in the CRM with a short note on a price change.',
        metric: '7 took a meeting and 2 bought.',
      },
      {
        heading: 'Email',
        bullet: 'Cut the first email from 140 words to 45 and removed the attachment.',
        metric: 'Replies per hundred went from 2 to 5.',
      },
      {
        heading: 'Closing',
        bullet: 'Ran the full cycle for accounts under 50 seats while an AE was on leave.',
        metric: 'Closed 6 of 17 at list price.',
      },
      {
        heading: 'Show rate',
        bullet: 'Sent a calendar note with the two questions we would cover, the evening before.',
        metric: 'No-shows fell from 1 in 3 to 1 in 6.',
      },
      {
        heading: 'Coaching',
        bullet:
          'Listened to five calls a week with a new SDR and marked the moment each one turned.',
        metric: 'They reached full target in month three.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Prospecting',
        skills: [
          'Cold calling',
          'Outbound email',
          'Lead qualification',
          'LinkedIn Sales Navigator',
          'Account research',
        ],
      },
      {
        category: 'Pipeline',
        skills: [
          'Quota attainment',
          'Discovery call',
          'Product demo',
          'Objection handling',
          'Closing',
        ],
      },
      {
        category: 'Systems',
        skills: ['Salesforce', 'HubSpot', 'Apollo.io', 'Outreach', 'CRM hygiene'],
      },
      {
        category: 'Market',
        skills: ['B2B SaaS', 'Inside sales', 'Field sales', 'SMB', 'Mid-market'],
      },
    ],
    dosAndDonts: [
      {
        do: 'Give both figures and the period. The interviewer will ask anyway, so save them the question.',
        dont: '“Exceeded targets” with the target missing',
      },
      {
        do: 'Eighty calls a day is effort. Put the meetings or revenue first and the calls after it.',
        dont: 'Counting dials as an achievement',
      },
      {
        do: 'State it if asked and have the reason ready. A page where every quarter is above 120% gets doubted.',
        dont: 'Hiding the quarter you missed',
      },
    ],
    faqs: [
      {
        q: 'How do I show quota on an SDR resume?',
        a: 'Write the monthly target, your average and the number of months: “16 meetings a month, averaged 18 over 9 months”. If your plan was in revenue sourced, use that. Percentages alone leave the reader guessing.',
      },
      {
        q: 'I am new to sales. What goes on the page?',
        a: 'Any work where you spoke to strangers and were counted: retail, fundraising, tuition, event sponsorship. Name the target or the tally, and what you changed to beat it.',
      },
      {
        q: 'Can I list customers by name?',
        a: 'Only if your company already names them in public. Otherwise give industry and size, such as “a 600-bed hospital group”.',
      },
      {
        q: 'What is different on an account executive resume?',
        a: 'Deal size, sales cycle and win rate replace meetings booked. We keep separate account executive resume examples for three levels.',
      },
    ],
    layout: [
      {
        part: 'Number strip',
        note: 'One line under your name: target, attainment and the months it covers. It can be the only line a busy manager reads.',
      },
      {
        part: 'Experience',
        note: 'Say what you sold, to whom, and the deal size. Selling payroll to factories and selling ads to cafes are different jobs.',
      },
      {
        part: 'Activity',
        note: 'Calls and emails go in one bullet only, next to the meetings they produced.',
      },
      {
        part: 'Tools',
        note: 'A single row: CRM, dialler, prospecting. Managers want to know how long training will take.',
      },
      { part: 'Proof', note: 'Awards with the size of the group: “top of 14 SDRs in Q3”.' },
    ],
    sample: {
      name: 'Zoya Merchant (sample)',
      headline: 'Sales Development Representative | 112% of meeting target, 9 months',
      contact: 'Mumbai · zoya@example.com · linkedin.com/in/example',
      summary:
        'SDR selling attendance software to factories and warehouses. Books meetings by phone in Hindi, Gujarati and English, mostly with plant HR heads.',
      experience: [
        {
          role: 'Sales Development Representative',
          org: 'Shiftmark (fictional)',
          dates: '2025 – present',
          bullets: [
            'Target of 16 qualified meetings a month; averaged 18 over 9 months and missed it twice',
            'Meetings I booked turned into 11 customers worth ₹74 lakh in yearly contracts',
            'Started calling at 8:15 am, before the shift change, after noticing that plant HR heads answered most then; connect rate went from 6% to 13%',
            'Wrote the two-sentence opener the team of 8 now uses for contract-labour compliance',
            'Log every call the same day with the plant size, the current system and the contract end date, so that an account executive can prepare in 5 minutes',
          ],
        },
        {
          role: 'Store Associate, electronics',
          org: 'Kohinoor Mobiles (fictional)',
          dates: '2023 – 2025',
          bullets: [
            'Sold an average of 41 phones a month against a store target of 35, and the most extended warranties of 6 staff',
            'Rang customers 7 days after purchase to check setup; a quarter of my sales came from people they sent',
          ],
        },
      ],
      skills: [
        'Cold calling and voicemail',
        'Qualification: need, authority, timing',
        'HubSpot, LinkedIn Sales Navigator',
        'Objection handling',
        'Hindi, Gujarati, English',
      ],
      education: 'B.Com, 2023',
    },
  },

  'data-analyst': {
    slug: 'data-analyst',
    roleName: 'Data Analyst',
    category: 'Data & Analytics',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Data Analyst Resume Template in Word + Full Sample',
    metaDescription:
      'Data analyst resume template for Word with a full one-page sample from healthcare reporting, 7 SQL and dashboard bullets, three mistakes and a skills list.',
    heroTitle: 'Data analyst resume template (Word) with a full sample',
    heroDescription:
      'Take this layout if you want a plain Word file with room for both tools and findings. The sample belongs to an analyst at a diagnostics lab. Notice that each bullet starts with what was found or changed; the software comes at the end of the line.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'SQL',
      'Joins and window functions',
      'Data modelling',
      'BigQuery',
      'Snowflake',
      'Tableau',
      'Power BI',
      'Looker',
      'Dashboard design',
      'KPI reporting',
      'Excel',
      'Power Query',
      'Python',
      'pandas',
      'R',
      'A/B testing',
      'Cohort analysis',
      'Forecasting',
      'Root-cause analysis',
      'Stakeholder communication',
    ],
    sampleBullets: [
      {
        heading: 'Wrong metric',
        bullet:
          'Showed that “average wait” hid a long tail and moved the report to the share of patients waiting over 30 minutes.',
        metric: 'Two centres changed their morning rota.',
      },
      {
        heading: 'Broken data',
        bullet:
          'Spotted a sudden jump in new patients that turned out to be a form that no longer checked phone numbers.',
        metric: 'Fixed within a day; 2,300 duplicates merged.',
      },
      {
        heading: 'Forecast',
        bullet: 'Predicted daily walk-ins by centre from two years of visits and local holidays.',
        metric: 'Off by 9% on average across eight test weeks; used for staffing.',
      },
      {
        heading: 'Self-service',
        bullet:
          'Built a filter-by-centre view after counting the same request 40 times in a month.',
        metric: 'Ad hoc requests halved.',
      },
      {
        heading: 'Price test',
        bullet: 'Compared two package prices across matched centres for five weeks.',
        metric: 'Recommended no change: the gain vanished without one festival weekend.',
      },
      {
        heading: 'Documentation',
        bullet: 'Wrote a one-page glossary for 12 terms that departments counted differently.',
        metric: 'It is now the first link in every report.',
      },
      {
        heading: 'Automation',
        bullet:
          'Scheduled the daily collection report and added a check that refuses to send if a centre is missing.',
        metric: 'No wrong report has gone out since March.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Query and model',
        skills: ['SQL', 'Joins and window functions', 'Data modelling', 'BigQuery', 'Snowflake'],
      },
      {
        category: 'Visualise',
        skills: ['Tableau', 'Power BI', 'Looker', 'Dashboard design', 'KPI reporting'],
      },
      {
        category: 'Spreadsheets and code',
        skills: ['Excel', 'Power Query', 'Python', 'pandas', 'R'],
      },
      {
        category: 'Reason',
        skills: [
          'A/B testing',
          'Cohort analysis',
          'Forecasting',
          'Root-cause analysis',
          'Stakeholder communication',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: 'Cut tools until the page is mostly findings. Interview questions come from the findings.',
        dont: 'A skills list longer than the experience section',
      },
      {
        do: 'Add the audience and the habit: “checked by store heads each morning”. An unused dashboard is a file.',
        dont: 'Saying “dashboard” without saying who opens it',
      },
      {
        do: '“Improved efficiency by 50%” invites doubt. “From 6 days to 2” is easier to believe and easier to explain.',
        dont: 'Rounded numbers that look invented',
      },
    ],
    faqs: [
      {
        q: 'What is the best Word layout for a data analyst resume?',
        a: 'One column, standard headings, no charts of your skills. Save the graphs for the portfolio link. If a campus cell asks for the table format with marks, use the file in our data analyst resume guide.',
      },
      {
        q: 'Should I attach a dashboard screenshot?',
        a: 'Not in the resume file. Link the live version and describe what it shows in one line. Screenshots make the file heavy and the text inside them cannot be searched.',
      },
      {
        q: 'How do I list SQL if I am still learning?',
        a: 'Write what you can do today: joins, grouping, window functions. Then link a public set of queries so the reader can judge the level.',
      },
      {
        q: 'Is domain knowledge worth a line?',
        a: 'Yes, if the job is in the same field. “Three years of lab and billing data” can count for more at a hospital than one more tool.',
      },
    ],
    layout: [
      {
        part: 'Link line',
        note: 'Portfolio first, LinkedIn second. Check both in a private window so that no login appears.',
      },
      {
        part: 'Tools row',
        note: 'SQL, one BI tool, Excel, one language. Four items fit on one line and can all be defended.',
      },
      {
        part: 'Experience',
        note: 'Name the data in the first bullet of each job: which system it came from and how many records.',
      },
      {
        part: 'Projects',
        note: 'For beginners, two entries with a question as the title: “Which bus routes run late?”',
      },
      {
        part: 'Extras',
        note: 'Certificates, languages and a case competition share one line at the foot of the page.',
      },
    ],
    sample: {
      name: 'Farhan Qureshi (sample)',
      headline: 'Data Analyst, healthcare operations',
      contact: 'Chennai · farhan@example.com · public.tableau.com/example',
      summary:
        'Data analyst with 3 years at a diagnostics chain. Works on waiting times, sample rejections and the monthly numbers that centre managers are paid on.',
      experience: [
        {
          role: 'Data Analyst',
          org: 'Clearline Labs (fictional)',
          dates: '2024 – present',
          bullets: [
            'Found that 4 of 31 centres caused over half of rejected blood samples, all from one courier route; a cooler box fixed it',
            'Rewrote the turnaround-time query so that samples collected after 8 pm count from the next morning, which ended a monthly argument with centre heads',
            'Keep one Tableau page for 31 managers; 27 opened it in the last week of the quarter',
            'Send a five-line note every Monday: what moved, why, and what I am not sure about',
          ],
        },
        {
          role: 'Reporting Executive',
          org: 'Clearline Labs (fictional)',
          dates: '2022 – 2024',
          bullets: [
            'Replaced 31 emailed spreadsheets with one form and a Power Query import; month-end closed on day 2 instead of day 6',
            'Checked 18 months of invoices against test records in SQL and recovered ₹5.2 lakh of unbilled tests',
          ],
        },
      ],
      projects: [
        {
          name: 'Which city bus routes run late?',
          line: 'Six weeks of public GPS data in BigQuery; two routes explained most of the delay. Queries and map are public.',
        },
      ],
      skills: [
        'SQL (PostgreSQL, BigQuery)',
        'Tableau',
        'Excel, Power Query',
        'Python (pandas) for cleaning',
        'Hypothesis tests',
      ],
      education: 'B.Sc. Statistics, 2022',
    },
  },

  fresher: {
    slug: 'fresher',
    roleName: 'Fresher',
    category: 'Students & Graduates',
    metaTitle: 'Resume Format for Freshers: Free Word Template (2027)',
    metaDescription:
      'Resume format for freshers in Word, free: one page, education and projects first. Section order, sample lines and mistakes to avoid. No sign-up.',
    heroTitle: 'Resume format for freshers: free Word template',
    heroDescription:
      'The best resume format for freshers is one page in this order: name and contact, education with marks, internships, projects, positions of responsibility, then skills. No internship yet? Put projects straight after education. Start from the sample below or download a Word file.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Capstone Project',
      'Academic Achievements',
      'Internship Experience',
      'Problem-Solving',
      'Team Collaboration',
      'Coursework & Certifications',
      'Technical Communication',
      'Agile Basics',
      'Data Analysis',
      'Git / GitHub Version Control',
      'Presentation Skills',
    ],
    sampleBullets: [
      {
        heading: 'Capstone Project / Real-World Simulation',
        bullet:
          'Led a 4-person engineering team to design and build a full-stack automated scheduling application using React, Node.js, and PostgreSQL.',
        metric:
          'Delivered project 2 weeks ahead of deadline; selected among Top 3 capstone projects in 2025 graduating class.',
      },
      {
        heading: 'Summer Internship Impact',
        bullet:
          'Reconciled daily sales data and summarised customer feedback for senior analysts using Python and Excel.',
        metric:
          'Automated 3 manual reporting spreadsheets, cutting team preparation time by 5 hours weekly.',
      },
      {
        heading: 'Leadership & Extracurricular Excellence',
        bullet:
          'Elected Vice President of University Tech & Entrepreneurship Society, managing a $12,000 annual event budget and coordinating 6 technical workshops.',
        metric:
          'Increased club active membership by 65% (from 140 to 230 members) across 2 academic semesters.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Technical Fundamentals',
        skills: ['Python', 'Java', 'SQL Basics', 'Git / GitHub', 'HTML/CSS', 'Excel'],
      },
      {
        category: 'Soft Skills & Execution',
        skills: [
          'Analytical Thinking',
          'Cross-Functional Teamwork',
          'Technical Writing',
          'Time Management',
          'Rapid Prototyping',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: 'Put Education and Capstone Projects at the top of your resume above work history.',
        dont: 'Do not leave the resume blank if you lack formal experience; treat university capstone projects like real jobs.',
      },
      {
        do: 'Keep your resume to one page; a fresher rarely needs more.',
        dont: 'Never include a photograph, marital status, or full street address. Recruiters do not need them, and leaving them out keeps the focus on your work.',
      },
    ],
    faqs: [
      {
        q: 'What is the best resume format for freshers?',
        a: 'One page, with education near the top because it is your strongest proof so far. Follow it with internships, projects, positions of responsibility and skills. Write two or three lines under each project: what you built, the tools you used and what came of it. Leave out the photo, date of birth and full address.',
      },
      {
        q: 'Should a fresher resume be in Word or PDF?',
        a: 'Write it in Word so it is easy to change, then save a PDF copy to send. If the job post or your placement cell asks for a Word file, send the .docx.',
      },
      {
        q: 'How can a fresher with no work experience pass an ATS resume filter?',
        a: 'ATS systems look for relevant skill keywords and clear structure, not just years of experience. By detailing substantial course projects, internships, leadership roles, and technical tools using clear bullet points with numbers, you give a recruiter’s search the same words an experienced candidate’s resume would have.',
      },
      {
        q: 'Should I include my GPA or college percentage on my resume?',
        a: 'Include your GPA or percentage only if it is strong (e.g. 3.5/4.0 GPA or 75%+ / First Class with Distinction). If not, highlight capstone projects, coding repositories, and certifications instead.',
      },
    ],
  },
  'devops-engineer': {
    slug: 'devops-engineer',
    roleName: 'DevOps Engineer',
    category: 'Engineering & Cloud',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'DevOps Engineer Resume Template in Word + Full Sample',
    metaDescription:
      'DevOps engineer resume template for Word: a full one-page sample with deploy, on-call and cost lines, 7 bullets to adapt and three common mistakes.',
    heroTitle: 'DevOps engineer resume template (Word) with a full sample',
    heroDescription:
      'A DevOps resume is read for three things: how code reaches production, what happens when it breaks, and what it all costs. Give each of them a line with a before and an after. Tool names matter less than the size of what you run, so state the number of services, clusters and teams.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'AWS',
      'Azure',
      'Google Cloud',
      'VPC and IAM',
      'Cost management',
      'Kubernetes',
      'Docker',
      'Helm',
      'CI/CD',
      'GitHub Actions',
      'Jenkins',
      'Argo CD',
      'Terraform',
      'Ansible',
      'CloudFormation',
      'GitOps',
      'Linux',
      'Prometheus',
      'Grafana',
      'Incident response',
      'On-call',
      'SLOs and error budgets',
      'Bash and Python',
    ],
    sampleBullets: [
      {
        heading: 'Build time',
        bullet: 'Cached dependencies and ran tests in parallel on a 24-minute pipeline.',
        metric: 'Down to 8 minutes; developers stopped batching changes.',
      },
      {
        heading: 'Rollback',
        bullet: 'Added a health check that reverses a release when errors pass a set limit.',
        metric: 'It fired 3 times in six months, each before a customer wrote in.',
      },
      {
        heading: 'Alert noise',
        bullet: 'Deleted or merged 70 of 110 alerts after asking which ones anyone had acted on.',
        metric: 'Night pages dropped from 20 a month to 4.',
      },
      {
        heading: 'Spend',
        bullet: 'Found idle test databases left on over weekends and put them on a schedule.',
        metric: 'Cloud bill down by $2,800 a month.',
      },
      {
        heading: 'Secrets',
        bullet: 'Took passwords out of 19 repositories and into a managed vault with rotation.',
        metric: 'Passed the customer’s security review on the first try.',
      },
      {
        heading: 'Scaling',
        bullet: 'Load-tested the salary-day peak at twice the usual traffic and raised two limits.',
        metric: 'The 1st of the month passed without a page.',
      },
      {
        heading: 'Self-service',
        bullet:
          'Gave teams a template that creates a new service with logs, alerts and a pipeline already attached.',
        metric: '14 services started from it, without a ticket.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Cloud',
        skills: ['AWS', 'Azure', 'Google Cloud', 'VPC and IAM', 'Cost management'],
      },
      {
        category: 'Containers and releases',
        skills: ['Kubernetes', 'Docker', 'Helm', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Argo CD'],
      },
      {
        category: 'Infrastructure as code',
        skills: ['Terraform', 'Ansible', 'CloudFormation', 'GitOps', 'Linux'],
      },
      {
        category: 'Operations',
        skills: [
          'Prometheus',
          'Grafana',
          'Incident response',
          'On-call',
          'SLOs and error budgets',
          'Bash and Python',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: 'Keep the ones you have been on call for. Move the rest to a short “have used” row or delete them.',
        dont: 'A wall of logos: every cloud, every CI tool',
      },
      {
        do: 'Say how it was measured, over what period, and what you did when it slipped. A bare figure is the first thing an interviewer will test.',
        dont: '“99.99% uptime” with no explanation',
      },
      {
        do: 'Include on-call, restores, upgrades and cleaning up. Teams hire for the second year of a platform as much as the first.',
        dont: 'Only building, never running',
      },
    ],
    faqs: [
      {
        q: 'What is the difference between a DevOps and an SRE resume?',
        a: 'An SRE resume leans on service levels, error budgets and incident work. A DevOps one leans on pipelines, environments and infrastructure as code. Reorder the same jobs to suit the title in the post.',
      },
      {
        q: 'Should I list AWS or Kubernetes certificates?',
        a: 'Yes, in one line with the year, when the post mentions them. Put something you ran on that platform in the bullets too, because the exam does not show that.',
      },
      {
        q: 'I am a system administrator. How do I move my resume towards DevOps?',
        a: 'Start with anything you automated: backups, user accounts, patching. Say what was manual, what you wrote, and how much time it gave back. Then add one small public project with Terraform or a pipeline.',
      },
      {
        q: 'Can I share infrastructure code from work?',
        a: 'No. Write a small clean example of your own and link that. Mention private work only in general terms, without addresses, account names or vendor settings.',
      },
    ],
    layout: [
      {
        part: 'Scope line',
        note: 'Beneath each job title: services, clusters, cloud accounts, teams supported. Four small numbers set the scene.',
      },
      {
        part: 'Pipelines',
        note: 'One bullet on build and release. Say how long it takes and how often people deploy.',
      },
      {
        part: 'Incidents',
        note: 'One bullet on something that failed at night and what stopped it from recurring.',
      },
      {
        part: 'Tools',
        note: 'Group by purpose: cloud, containers, infrastructure as code, observability. Add versions only if the post does.',
      },
      {
        part: 'Certificates',
        note: 'Current ones with the year, on one line. Expired ones come off.',
      },
    ],
    sample: {
      name: 'Nikhil Bhatt (sample)',
      headline: 'DevOps Engineer | AWS, Kubernetes, Terraform',
      contact: 'Ahmedabad · nikhil@example.com · github.com/example',
      summary:
        'DevOps engineer with 5 years running platforms for lending and logistics products. Likes boring releases and short incident reviews.',
      experience: [
        {
          role: 'DevOps Engineer',
          org: 'Kestrel Credit (fictional)',
          dates: '2023 – present',
          bullets: [
            'Run 3 Kubernetes clusters and 46 services on AWS for 7 product teams, with one other engineer',
            'Moved releases from a Thursday night window to any weekday hour; teams went from 4 deploys a month to 60',
            'Brought the whole staging setup into Terraform, so a new copy takes 35 minutes instead of a week of tickets',
            'Led the review after a 50-minute outage caused by an expired certificate; renewals are now automatic and alert at 21 days',
          ],
        },
        {
          role: 'Systems Engineer',
          org: 'Roadstar Freight (fictional)',
          dates: '2020 – 2023',
          bullets: [
            'Retired 11 hand-configured servers and replaced them with one Ansible playbook',
            'Set up off-site backups and restored from them every quarter; the first drill failed and led to two fixes',
          ],
        },
      ],
      projects: [
        {
          name: 'tf-drift-note',
          line: 'Small script that posts a daily message when cloud settings differ from the Terraform code.',
        },
      ],
      skills: [
        'AWS (EKS, RDS, IAM)',
        'Kubernetes, Helm, Docker',
        'Terraform, Ansible',
        'GitHub Actions, Argo CD',
        'Prometheus, Grafana, Loki',
        'Bash, Python, Linux',
      ],
      education: 'B.Tech. Electronics, 2020 · AWS certified solutions architect, associate',
    },
  },

  'frontend-developer': {
    slug: 'frontend-developer',
    roleName: 'Frontend Developer',
    category: 'Engineering & UI',
    metaTitle: 'Frontend Developer Resume Examples (3 Levels) + Word CV',
    metaDescription:
      'Frontend developer resume examples for freshers, engineers and seniors, a free Word CV, 12 bullets to fill in and the words 14 live frontend posts use.',
    heroTitle: 'Frontend Developer resume (CV): samples, keywords and a free Word template',
    heroDescription:
      'For React and TypeScript frontend engineers in India and the US: features you shipped, speed you measured, and the people you built with.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'React.js',
      'Next.js App Router',
      'TypeScript',
      'Tailwind CSS',
      'Redux Toolkit / Zustand',
      'Core Web Vitals (LCP, FID, CLS)',
      'Server-Side Rendering (SSR)',
      'REST & GraphQL APIs',
      'Web Accessibility (WCAG 2.1 AA)',
      'Jest & React Testing Library',
      'Micro-Frontends',
      'Bundle Size Optimization',
      'Responsive Mobile-First UI',
    ],
    sampleBullets: [
      {
        heading: 'Core Web Vitals & Performance',
        bullet:
          'Refactored enterprise web portal from legacy SPA to Next.js App Router with dynamic imports and image optimization.',
        metric:
          'Lifted Google Lighthouse Performance score from 48 to 96; improved LCP by 64% (from 4.1s to 1.4s).',
      },
      {
        heading: 'Component Design System',
        bullet:
          'Engineered an accessible, WCAG 2.1 AA compliant UI component library in TypeScript, Tailwind CSS, and Storybook across 8 engineering pods.',
        metric: 'Accelerated frontend feature delivery time by 35% across 22 web applications.',
      },
      {
        heading: 'State Management & Caching',
        bullet:
          'Implemented React Query / TanStack Query client caching and optimistic mutations for complex data table application.',
        metric:
          'Reduced redundant backend API round-trips by 72% across 80,000 daily active users.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Frameworks & Libraries',
        skills: ['React', 'Next.js', 'Vue.js', 'Angular', 'Tailwind CSS'],
      },
      {
        category: 'Languages',
        skills: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3/PostCSS'],
      },
      {
        category: 'State & Data Fetching',
        skills: ['TanStack Query', 'Zustand', 'Redux Toolkit', 'GraphQL', 'REST'],
      },
      {
        category: 'Testing & Tools',
        skills: ['Jest', 'React Testing Library', 'Cypress', 'Playwright', 'Vite', 'Webpack'],
      },
    ],
    dosAndDonts: [
      {
        do: 'Include live URLs to your production web portfolio or GitHub repositories in plain text.',
        dont: 'Do not use multi-column graphical portfolio resumes that ATS text parsers may misread.',
      },
      {
        do: 'Quantify client-side metrics: bundle size reduction, Lighthouse scores, and conversion lifts.',
        dont: 'Don’t leave out TypeScript if you use it; many frontend job posts list it.',
      },
    ],
    faqs: [
      {
        q: 'How should I include my portfolio and GitHub links on a frontend resume?',
        a: 'Place clickable plain-text links in your header (e.g. portfolio.dev, github.com/username) so both automated parsers and human reviewers can evaluate your live work effortlessly.',
      },
    ],
  },

  'full-stack-developer': {
    slug: 'full-stack-developer',
    roleName: 'Full Stack Developer',
    category: 'Engineering',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Full Stack Developer Resume Template in Word + Full Sample',
    metaDescription:
      'Full stack developer resume template for Word: a full one-page sample, a way to show front end and back end in one line, 7 bullets and three mistakes.',
    heroTitle: 'Full stack developer resume template (Word) with a full sample',
    heroDescription:
      'The risk for a full stack developer is looking average at two jobs. Avoid it by following features from screen to database: what the user saw, what the server did, where the data went. One such line proves range better than a list with React at one end and Docker at the other.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'React',
      'Next.js',
      'Vue',
      'TypeScript',
      'HTML and CSS',
      'Accessibility',
      'Node.js',
      'Express',
      'Django',
      'REST APIs',
      'GraphQL',
      'Authentication',
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Redis',
      'ORM',
      'Git',
      'Docker',
      'AWS',
      'Vercel',
      'Automated tests',
      'CI/CD',
    ],
    sampleBullets: [
      {
        heading: 'Payments',
        bullet: 'Added UPI autopay with a retry screen that explains each failure in plain words.',
        metric: 'Failed renewals recovered without support went from 20% to 44%.',
      },
      {
        heading: 'Search',
        bullet:
          'Built filter-as-you-type search with a debounced request and a PostgreSQL text index.',
        metric: 'Results appear in under 200 ms across 80,000 listings.',
      },
      {
        heading: 'Access rules',
        bullet:
          'Moved permission checks out of the interface and onto the server after a tester opened another user’s order by changing the address.',
        metric: 'Covered by 24 tests.',
      },
      {
        heading: 'Forms',
        bullet: 'Split a 30-field sign-up into three saved steps.',
        metric: 'Half of the people who used to leave midway now came back to finish.',
      },
      {
        heading: 'Admin tools',
        bullet: 'Made a refund screen for support instead of running scripts by hand.',
        metric: 'Developers got back about four hours a week.',
      },
      {
        heading: 'Real-time',
        bullet: 'Showed live rider position with WebSockets and a fallback for weak networks.',
        metric: '“Where is my order” calls dropped by a third.',
      },
      {
        heading: 'Upgrade',
        bullet: 'Took the app across two major framework versions, one route at a time.',
        metric: 'Customers saw no downtime over five weeks.',
      },
    ],
    skillsMatrix: [
      {
        category: 'In the browser',
        skills: ['React', 'Next.js', 'Vue', 'TypeScript', 'HTML and CSS', 'Accessibility'],
      },
      {
        category: 'On the server',
        skills: ['Node.js', 'Express', 'Django', 'REST APIs', 'GraphQL', 'Authentication'],
      },
      { category: 'Data', skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'ORM'] },
      {
        category: 'Delivery',
        skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Automated tests', 'CI/CD'],
      },
    ],
    dosAndDonts: [
      {
        do: 'If the front-end bullets and the back-end bullets could belong to different people, rewrite one as a single feature that needed both.',
        dont: 'Two separate lists that never meet',
      },
      {
        do: 'A shopping cart copy shows that you can follow a video. Build something small for ten real people and say what they asked you to change.',
        dont: 'Tutorial clones as projects',
      },
      {
        do: 'Free hosting sleeps and trials end. Check the link the morning you apply, or replace it with a one-minute recording.',
        dont: 'A dead demo',
      },
    ],
    faqs: [
      {
        q: 'Should I call myself full stack or pick a side?',
        a: 'Use the title from the post. In the summary, say which side is stronger. A team that needs both will still want to know where you start.',
      },
      {
        q: 'How many technologies should I list?',
        a: 'About twelve, split between browser and server. If a tool appears in no bullet and no project, it can go.',
      },
      {
        q: 'Is a portfolio site necessary?',
        a: 'It helps if you have few years of work, since it is itself a sample of full stack skill. Keep it quick to load and put three pieces on it, each with the problem and a link.',
      },
      {
        q: 'How do I present freelance projects?',
        a: 'As one job with your own name or studio, the dates, and a count of clients. Then describe the two with the clearest result, and ask before naming a client.',
      },
    ],
    layout: [
      {
        part: 'Headline',
        note: 'Name your stronger side. “Full stack, back-end leaning” helps the recruiter place you.',
      },
      {
        part: 'Live link',
        note: 'A working product above your LinkedIn. Test the sign-up with a new email address before you send it.',
      },
      {
        part: 'Stack rows',
        note: 'Two rows only: what runs in the browser, what runs on the server.',
      },
      {
        part: 'Experience',
        note: 'Mix the bullets on purpose: one interface, one API, one database, one release.',
      },
      {
        part: 'Freelance work',
        note: 'Group small clients under one heading with a count, and describe the two best.',
      },
    ],
    sample: {
      name: 'Ritika Solanki (sample)',
      headline: 'Full Stack Developer | React, Node.js, PostgreSQL',
      contact: 'Indore · ritika@example.com · ritika.example.com',
      summary:
        'Full stack developer with 4 years at two small companies where nobody else owned the feature. Back-end leaning, comfortable shipping the screen as well.',
      experience: [
        {
          role: 'Full Stack Developer',
          org: 'Tiffinroute (fictional)',
          dates: '2023 – present',
          bullets: [
            'Built meal-plan pausing end to end: calendar screen in React, rules in Node.js, a ledger table so refunds always add up; 1,900 customers used it in the first month',
            'Halved the home screen’s load on slow phones by sending smaller images and dropping a charting library used once',
            'Designed the kitchen tablet view with two cooks; order mistakes reported by kitchens fell from 30 a week to 12',
            'Set up previews for every pull request so that the founder can try a change before it is merged',
          ],
        },
        {
          role: 'Web Developer',
          org: 'Pinewood Studio (fictional)',
          dates: '2021 – 2023',
          bullets: [
            'Delivered 9 client sites and 2 booking systems, including hosting, payments and the handover call',
            'Moved the largest client from PHP pages to Next.js in stages, keeping every old address working',
          ],
        },
      ],
      projects: [
        {
          name: 'Shelfshare',
          line: 'Book-lending app for my housing society: 210 flats, login by phone number, 60 loans a month.',
        },
      ],
      skills: [
        'React, Next.js, TypeScript, Tailwind CSS',
        'Node.js, Express, REST',
        'PostgreSQL, Prisma, Redis',
        'Playwright, Jest',
        'Vercel, AWS, Docker',
      ],
      education: 'BCA, 2021',
    },
  },

  'data-scientist': {
    slug: 'data-scientist',
    roleName: 'Data Scientist',
    category: 'AI & Analytics',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Data Scientist Resume Template in Word + Full Sample',
    metaDescription:
      'Data scientist resume template for Word with a full one-page sample: baseline, model and decision lines, 7 bullets to adapt and three mistakes to avoid.',
    heroTitle: 'Data scientist resume template (Word) with a full sample',
    heroDescription:
      'Write each piece of data science work as a decision that used a model, not as a model. Say what people did before, what your method added over that baseline, and who acts on it now. A modest gain on a question the business cared about reads better than a high score on a public leaderboard.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Experiment design',
      'Hypothesis testing',
      'Causal inference',
      'Regression',
      'Bayesian methods',
      'Machine learning',
      'Time-series forecasting',
      'Classification',
      'Clustering',
      'Natural language processing',
      'Python',
      'scikit-learn',
      'SQL',
      'R',
      'Spark',
      'Feature engineering',
      'Model validation',
      'MLflow',
      'Data storytelling',
      'Stakeholder management',
    ],
    sampleBullets: [
      {
        heading: 'Baseline first',
        bullet: 'Tested a three-rule system against a gradient-boosted model for late payments.',
        metric: 'The rules came within a point, so the team shipped the rules.',
      },
      {
        heading: 'Experiment design',
        bullet:
          'Worked out that a planned two-week test needed seven weeks to detect the effect finance hoped for.',
        metric: 'The team chose a larger change to test instead.',
      },
      {
        heading: 'Uplift',
        bullet:
          'Ranked customers by how much an offer changed their behaviour, not by how likely they were to buy.',
        metric: 'Same sales with 35% fewer coupons.',
      },
      {
        heading: 'Segmentation',
        bullet:
          'Grouped 50,000 shops by order pattern and named each group after a real shop owner.',
        metric: 'Sales visits are now planned by group.',
      },
      {
        heading: 'Text data',
        bullet: 'Tagged 18,000 complaint notes with a small classifier and checked 500 by hand.',
        metric: 'Packaging, not delay, was the top cause of refunds.',
      },
      {
        heading: 'Model decay',
        bullet: 'Plotted error by month and found that it climbed after a menu change.',
        metric: 'Retraining moved from yearly to monthly.',
      },
      {
        heading: 'Communication',
        bullet: 'Swapped a 30-slide readout for one chart with a range and a recommendation.',
        metric: 'The decision was made in the meeting.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Statistics',
        skills: [
          'Experiment design',
          'Hypothesis testing',
          'Causal inference',
          'Regression',
          'Bayesian methods',
        ],
      },
      {
        category: 'Modelling',
        skills: [
          'Machine learning',
          'Time-series forecasting',
          'Classification',
          'Clustering',
          'Natural language processing',
        ],
      },
      { category: 'Code and data', skills: ['Python', 'scikit-learn', 'SQL', 'R', 'Spark'] },
      {
        category: 'In practice',
        skills: [
          'Feature engineering',
          'Model validation',
          'MLflow',
          'Data storytelling',
          'Stakeholder management',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: '“92% accurate” may be worse than guessing the common class. Write what the old method scored on the same data.',
        dont: 'Accuracy with no baseline',
      },
      {
        do: 'Put it in one line lower down. The stronger story is how you chose the question, since at work nobody hands it to you.',
        dont: 'A Kaggle rank as the headline',
      },
      {
        do: '“Used XGBoost” can go at the end. Lead with the decision the model served.',
        dont: 'Naming the algorithm before the problem',
      },
    ],
    faqs: [
      {
        q: 'What is the difference between a data scientist and a data analyst resume?',
        a: 'An analyst’s page shows what happened and why. A data scientist’s page shows a prediction or an experiment that changed what people did next. If your work is mostly reporting, apply with the analyst version and add one modelling project.',
      },
      {
        q: 'Should I include Kaggle on a data scientist resume?',
        a: 'Yes, in a line, if you placed well or wrote a notebook others use. Spend more space on a project where you had to define the target yourself.',
      },
      {
        q: 'How technical should the bullets be?',
        a: 'One method per line is enough. The first reader may be a recruiter, so the sentence must make sense if the method name is removed.',
      },
      {
        q: 'Do I need a PhD section?',
        a: 'If you have one, give the topic in everyday words, the year and one result. Leave the full list of papers to a linked page.',
      },
    ],
    layout: [
      {
        part: 'Summary',
        note: 'Domain and method in two lines: “pricing and causal tests” or “forecasting for retail”.',
      },
      {
        part: 'Experience',
        note: 'For each project keep four facts: the question, the baseline, your result, the decision.',
      },
      {
        part: 'Publications or talks',
        note: 'Only if they exist. One line each, with a link, below experience.',
      },
      {
        part: 'Methods row',
        note: 'Statistics and modelling in one row, languages and tools in the next. Put the methods you can derive on paper first.',
      },
      {
        part: 'Education',
        note: 'Degree and thesis topic in plain English. A PhD may go above work if it is under two years old.',
      },
    ],
    sample: {
      name: 'Ananya Ghosh (sample)',
      headline: 'Data Scientist, pricing and demand',
      contact: 'Kolkata · ananya@example.com · github.com/example',
      summary:
        'Data scientist with 4 years in retail and travel. Starts with the simplest model that could work and spends the saved time on the experiment.',
      experience: [
        {
          role: 'Data Scientist',
          org: 'Hillway Stays (fictional)',
          dates: '2023 – present',
          bullets: [
            'Replaced a manager’s price sheet with a demand model for 640 properties; revenue per room rose 4% against a held-out group over 12 weeks',
            'Kept last year’s same-week price as the baseline in every report, because it beat my first 2 models',
            'Ran a switchback test on weekend discounts and showed that 7 in 10 went to guests who would have booked anyway; the discount was cut from 20% to 10%',
            'Explain the weekly price changes to 9 city managers, who can override them and say why',
          ],
        },
        {
          role: 'Junior Data Scientist',
          org: 'Basketry (fictional)',
          dates: '2021 – 2023',
          bullets: [
            'Forecast daily demand for 1,200 grocery items; waste on fresh items fell from 11% to 8% in the pilot stores',
            'Found that a churn model scored 97% only because it had seen the cancellation date, and rebuilt it without the leak at an honest 74%',
          ],
        },
      ],
      projects: [
        {
          name: 'Rain and ride prices',
          line: 'Bayesian model of two years of public taxi data; the write-up says where it fails.',
        },
      ],
      skills: [
        'Python (pandas, scikit-learn, LightGBM)',
        'SQL',
        'Causal inference, experiment design',
        'Time series, Bayesian models',
        'Airflow, MLflow',
      ],
      education: 'M.Sc. Statistics, 2021',
    },
  },

  'machine-learning-engineer': {
    slug: 'machine-learning-engineer',
    roleName: 'Machine Learning Engineer',
    category: 'AI & ML',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Machine Learning Engineer Resume Template in Word + Sample',
    metaDescription:
      'Machine learning engineer resume template for Word: a full one-page sample on serving, retraining and evaluation, 7 bullets and three mistakes to fix.',
    heroTitle: 'Machine learning engineer resume template (Word) with a full sample',
    heroDescription:
      'An ML engineer is hired to keep a model useful after the notebook is closed. So the page should show serving, monitoring, retraining and cost, next to the score. For each system, give the traffic it takes, how fast it answers, and what happens when the input data goes wrong.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'PyTorch',
      'TensorFlow',
      'Transformers',
      'Recommendation and ranking',
      'Fine-tuning',
      'Retrieval-augmented generation',
      'Model deployment',
      'ONNX',
      'FastAPI',
      'Batch and streaming inference',
      'GPU optimisation',
      'Airflow',
      'MLflow',
      'Feature store',
      'Model monitoring',
      'Docker',
      'Kubernetes',
      'Python',
      'SQL',
      'Spark',
      'Distributed training',
      'Evaluation design',
    ],
    sampleBullets: [
      {
        heading: 'Latency',
        bullet: 'Batched requests and trimmed the input to the fields that mattered.',
        metric: 'Median response went from 310 ms to 120 ms on the same machine.',
      },
      {
        heading: 'Training and serving mismatch',
        bullet: 'Found that one feature was computed in UTC offline and local time online.',
        metric: 'Fixing it gave a larger gain than the last two model changes.',
      },
      {
        heading: 'Retrieval',
        bullet: 'Added a keyword search beside the vector index for a help-centre assistant.',
        metric: 'Questions with product codes went from often missed to answered.',
      },
      {
        heading: 'Evaluation',
        bullet:
          'Wrote 250 test questions with the support team and ran them on every prompt or model change.',
        metric: 'Two releases were stopped before customers saw them.',
      },
      {
        heading: 'Rollout',
        bullet: 'Sent 5% of traffic to the new ranker and compared complaints as well as clicks.',
        metric: 'Clicks rose but complaints did too, so it was rolled back.',
      },
      {
        heading: 'Labels',
        bullet: 'Used model disagreement to pick which 2,000 items to label next.',
        metric: 'Matched the score of 8,000 random labels.',
      },
      {
        heading: 'Cost',
        bullet: 'Moved nightly scoring to cheaper interruptible machines with checkpoints.',
        metric: 'Same finish time at less than half the price.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Models',
        skills: [
          'PyTorch',
          'TensorFlow',
          'Transformers',
          'Recommendation and ranking',
          'Fine-tuning',
          'Retrieval-augmented generation',
        ],
      },
      {
        category: 'Serving',
        skills: [
          'Model deployment',
          'ONNX',
          'FastAPI',
          'Batch and streaming inference',
          'GPU optimisation',
        ],
      },
      {
        category: 'MLOps',
        skills: ['Airflow', 'MLflow', 'Feature store', 'Model monitoring', 'Docker', 'Kubernetes'],
      },
      {
        category: 'Foundations',
        skills: ['Python', 'SQL', 'Spark', 'Distributed training', 'Evaluation design'],
      },
    ],
    dosAndDonts: [
      {
        do: 'Add the line after deployment: who calls the model, how it is watched, what you did the first time it drifted.',
        dont: 'Every bullet ends at the validation score',
      },
      {
        do: 'Say how you know that it works. Number of test cases, who wrote them, and the failure you still see.',
        dont: '“Built an LLM app” with no evaluation',
      },
      {
        do: 'Write “ranks jobs for a search” before “two-tower retrieval model”. The manager reading may not be from your subfield.',
        dont: 'Copying the paper’s vocabulary',
      },
    ],
    faqs: [
      {
        q: 'How is an ML engineer resume different from a data scientist’s?',
        a: 'It spends more lines on systems: speed, reliability, pipelines and releases. A data scientist’s page spends them on questions and experiments. If you do both, lead with whichever the post mentions first.',
      },
      {
        q: 'Should I list LLM tools and frameworks?',
        a: 'Name the ones in the post that you have used, then describe one system with its tests. The tests are what sets you apart from someone who followed a tutorial.',
      },
      {
        q: 'I am a software engineer moving into ML. What do I highlight?',
        a: 'Anything near data or traffic: pipelines, queues, low-latency services. Add one model that you trained, served and measured yourself, even a small one.',
      },
      {
        q: 'Do research papers belong on the page?',
        a: 'If you wrote one, yes, with your part in it. If you reproduced one, list it as a project and say whether your results matched.',
      },
    ],
    layout: [
      {
        part: 'Systems line',
        note: 'Under each job: number of models in production, requests a day, how often they retrain.',
      },
      {
        part: 'Model work',
        note: 'State the metric you improved offline, then the result with live users. They are often different, and saying so is a strength.',
      },
      {
        part: 'Platform work',
        note: 'Feature stores, queues, GPUs, rollouts. Give one of them a full bullet.',
      },
      {
        part: 'LLM work',
        note: 'Say how answers are checked. A list of model names goes out of date within months.',
      },
      {
        part: 'Code',
        note: 'One repository that installs cleanly. Papers you have reproduced fit here too.',
      },
    ],
    sample: {
      name: 'Karthik Venkat (sample)',
      headline: 'Machine Learning Engineer | ranking, serving, evaluation',
      contact: 'Bengaluru · karthik@example.com · github.com/example',
      summary:
        'Machine learning engineer with 5 years taking models from a notebook to live traffic, mostly search ranking and document reading.',
      experience: [
        {
          role: 'Machine Learning Engineer',
          org: 'Jobstream (fictional)',
          dates: '2023 – present',
          bullets: [
            'Serve the job-ranking model to 2.4 million searches a day in PyTorch and ONNX; slowest 1% answer in 90 ms',
            'Moved retraining from a monthly manual run to a weekly pipeline that refuses to release if it loses to the current model',
            'Caught a silent failure when one partner’s salary field changed from monthly to yearly; added checks on 40 input features',
            'Cut GPU cost for resume parsing by 60% by sending easy pages to a small model and only hard ones to the large one',
          ],
        },
        {
          role: 'Software Engineer, data',
          org: 'Readwell (fictional)',
          dates: '2020 – 2023',
          bullets: [
            'Built the labelling tool and guide used by 6 annotators for 30,000 receipts; agreement between them rose from 78% to 93%',
            'Shipped the first text-extraction model behind a flag, with a button to report wrong fields that became the next training set',
          ],
        },
      ],
      projects: [
        {
          name: 'Small-model bake-off',
          line: 'Compared 5 open models on 300 support questions in Hindi and English, with scoring code and raw answers published.',
        },
      ],
      skills: [
        'Python, PyTorch, Hugging Face',
        'ONNX Runtime, FastAPI, Ray',
        'Kafka, Airflow, Spark',
        'Docker, Kubernetes, AWS',
        'Offline and online evaluation',
      ],
      education: 'B.Tech. Computer Science, 2020',
    },
  },

  'cybersecurity-analyst': {
    slug: 'cybersecurity-analyst',
    roleName: 'Cybersecurity Analyst',
    category: 'Security & IT',
    metaTitle: 'Cybersecurity Analyst Resume Examples (3 Levels) + Word CV',
    metaDescription:
      'Cybersecurity and SOC analyst resume examples for freshers, L2 and senior analysts, a free Word CV, 12 bullets to fill in and the words 14 live posts use.',
    heroTitle: 'Cybersecurity Analyst resume (CV): samples, keywords and a free Word template',
    heroDescription:
      'For SOC and security operations analysts in India and the US: alerts you triaged, incidents you contained, the tools you used and how you wrote it up.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Incident Response & Triage',
      'SIEM (Splunk, Microsoft Sentinel)',
      'Threat Intelligence & Hunting',
      'Vulnerability Assessment (Nessus, Qualys)',
      'NIST / ISO 27001 / SOC 2 Compliance',
      'Endpoint Detection & Response (EDR / CrowdStrike)',
      'Zero-Trust Architecture',
      'Penetration Testing',
      'Firewalls & Network Security',
      'Identity & Access Management (IAM)',
    ],
    sampleBullets: [
      {
        heading: 'SOC Incident Response & Threat Hunting',
        bullet:
          'Monitored and investigated 400+ daily security alerts across 12,000 corporate endpoints using Splunk SIEM and CrowdStrike Falcon.',
        metric:
          'Reduced Mean Time to Remediate (MTTR) critical security incidents by 46% (from 85 minutes to 46 minutes).',
      },
      {
        heading: 'Vulnerability Management & Patching',
        bullet:
          'Led bi-weekly vulnerability scanning across AWS cloud infrastructure and on-premises servers using Tenable Nessus.',
        metric:
          'Remediated 180+ critical and high CVE vulnerabilities within 14-day SLA, achieving 100% SOC 2 audit compliance.',
      },
      {
        heading: 'Security Awareness & Phishing Simulation',
        bullet:
          'Executed automated phishing awareness campaigns and security training modules for 1,800 enterprise employees.',
        metric:
          'Decreased simulated phishing click-through rate from 16.4% to under 2.1% in 6 months.',
      },
    ],
    skillsMatrix: [
      {
        category: 'SIEM & Monitoring',
        skills: ['Splunk', 'Microsoft Sentinel', 'CrowdStrike Falcon', 'Wireshark'],
      },
      {
        category: 'Frameworks & Standards',
        skills: ['NIST CSF', 'ISO 27001', 'SOC 2 Type II', 'MITRE ATT&CK'],
      },
      {
        category: 'Tools & Security',
        skills: ['Nessus', 'Qualys', 'Burp Suite', 'Metasploit', 'Okta IAM', 'Palo Alto Firewalls'],
      },
    ],
    dosAndDonts: [
      {
        do: 'List certifications prominently: CISSP, CompTIA Security+, CEH, or CySA+ at the top of your resume.',
        dont: 'Never disclose confidential breach details or sensitive customer network topology names.',
      },
    ],
    faqs: [
      {
        q: 'How can I ensure my cybersecurity resume passes enterprise ATS filters?',
        a: 'Ensure your resume includes industry-standard framework terms like NIST, MITRE ATT&CK, SIEM, and EDR, alongside verified certifications (Security+, CISSP).',
      },
    ],
  },

  'ui-ux-designer': {
    slug: 'ui-ux-designer',
    roleName: 'UI/UX Designer',
    category: 'Design & Product',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'UI/UX Designer Resume Template in Word + Full Sample',
    metaDescription:
      'UI/UX designer resume template for Word: a plain one-page sample that sends readers to your portfolio, 7 bullets with outcomes and three mistakes to fix.',
    heroTitle: 'UI/UX designer resume template (Word) with a full sample',
    heroDescription:
      'Your portfolio shows taste; your resume has to show judgement. Keep the resume plain, put the portfolio link where nobody can miss it, and use the lines to say what was confusing, what you changed and how you knew it helped. Save colour and layout for the work itself.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'User interviews',
      'Usability testing',
      'Personas',
      'Journey mapping',
      'Card sorting',
      'Wireframes',
      'User flows',
      'Prototyping',
      'Information architecture',
      'Mobile design',
      'UI design',
      'Design system',
      'Typography',
      'Accessibility (WCAG)',
      'Responsive design',
      'Figma',
      'Adobe Creative Cloud',
      'Maze',
      'Framer',
      'HTML and CSS',
    ],
    sampleBullets: [
      {
        heading: 'Research',
        bullet: 'Spent three evenings in a kirana shop to see how orders were really taken.',
        metric: 'The app’s main flow changed from typing to voice notes.',
      },
      {
        heading: 'Onboarding',
        bullet: 'Removed a five-card tour and put one hint on the first empty screen.',
        metric: 'More new users created a list on day one, 41% against 29%.',
      },
      {
        heading: 'Navigation',
        bullet: 'Ran a card sort with 20 customers on a 34-item menu.',
        metric: 'Six groups replaced it, and “where do I find” tickets halved.',
      },
      {
        heading: 'Accessibility',
        bullet: 'Checked every screen with a screen reader and at 200% text size.',
        metric: 'Fixed 27 issues before launch.',
      },
      {
        heading: 'Conversion',
        bullet: 'Moved the delivery fee from the last step to the product page.',
        metric: 'Fewer people started checkout, more finished, and refunds fell.',
      },
      {
        heading: 'Design system',
        bullet: 'Merged 11 button styles into 3 and wrote when to use each.',
        metric: 'Design review comments on buttons stopped.',
      },
      {
        heading: 'Working with data',
        bullet: 'Asked for recordings of the 50 slowest sign-ups before proposing anything.',
        metric: 'The cause was one date picker.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Research',
        skills: [
          'User interviews',
          'Usability testing',
          'Personas',
          'Journey mapping',
          'Card sorting',
        ],
      },
      {
        category: 'Interaction',
        skills: [
          'Wireframes',
          'User flows',
          'Prototyping',
          'Information architecture',
          'Mobile design',
        ],
      },
      {
        category: 'Visual and systems',
        skills: [
          'UI design',
          'Design system',
          'Typography',
          'Accessibility (WCAG)',
          'Responsive design',
        ],
      },
      {
        category: 'Tools',
        skills: ['Figma', 'Adobe Creative Cloud', 'Maze', 'Framer', 'HTML and CSS'],
      },
    ],
    dosAndDonts: [
      {
        do: 'Columns, icons and skill circles fight with the text and may not survive a portal. Keep the file plain and let the link impress.',
        dont: 'A resume designed like a poster',
      },
      {
        do: 'Every designer writes it. Say what a person could not do before and can do now.',
        dont: '“Designed intuitive, user-friendly interfaces”',
      },
      {
        do: 'Mention the version you threw away. How you changed your mind is what an interviewer wants to discuss.',
        dont: 'Case studies that show only the final screens',
      },
    ],
    faqs: [
      {
        q: 'Should a designer use a creative resume?',
        a: 'Use a plain one for applications and keep the creative work in the portfolio. Portals pull the text out, and decoration can get in the way.',
      },
      {
        q: 'How many portfolio projects should I link?',
        a: 'Three strong ones. Put the one closest to the job first and tell the reader in the resume which it is.',
      },
      {
        q: 'Can I show work that is under NDA?',
        a: 'Describe the problem and your process in words, change the brand and the data, or protect the page with a password that you put on the resume. Never publish screens the client has asked you to keep private.',
      },
      {
        q: 'How do I apply as a UX designer with no clients?',
        a: 'Pick a real service near you that is hard to use, test it with a few people, and redesign one task. Label it as your own study, not as client work.',
      },
    ],
    layout: [
      {
        part: 'Portfolio link',
        note: 'Second line of the page, written in full, with the password beside it if there is one.',
      },
      {
        part: 'Role line',
        note: 'Say what you covered: research, flows, interface, design system. “UI/UX” alone can mean any of them.',
      },
      {
        part: 'Experience',
        note: 'Name the product and the platform, then the problem. Each bullet should point to a case in the portfolio.',
      },
      {
        part: 'Team',
        note: 'Mention engineers and product managers by count. It shows that your files were built by someone.',
      },
      {
        part: 'Tools',
        note: 'One row at the end. Everyone lists Figma, so it does not need to be first.',
      },
    ],
    sample: {
      name: 'Ira Fernandes (sample)',
      headline: 'Product Designer (UI/UX), mobile and services',
      contact: 'Goa · ira@example.com · irafernandes.example.com',
      summary:
        'Designer with 5 years on transport and banking apps, often for people using a phone in the sun with one hand.',
      experience: [
        {
          role: 'Product Designer',
          org: 'Busline (fictional)',
          dates: '2022 – present',
          bullets: [
            'Redesigned seat booking after watching 16 people at a bus stand; finished bookings on small phones went from 54% to 68%',
            'Replaced a colour-only seat map with shapes and labels, so that it works in sunlight and for colour-blind riders',
            'Built a library of 42 components with two engineers; new screens now take days, not weeks',
            'Dropped my own favourite idea, a map-first home screen, when 11 of 12 testers went straight for the search box',
          ],
        },
        {
          role: 'UI Designer',
          org: 'Saraswat Digital (fictional)',
          dates: '2020 – 2022',
          bullets: [
            'Rewrote 60 error messages in a banking app with the support team; calls about failed transfers fell by a quarter',
            'Prepared handover files with empty, loading and error states for every screen',
          ],
        },
      ],
      projects: [
        {
          name: 'Ration card form, redrawn',
          line: 'Self-started study with 8 neighbours; a two-page paper form became six questions.',
        },
      ],
      skills: [
        'User interviews, usability tests',
        'Flows, wireframes, prototypes',
        'Design systems, accessibility',
        'Figma, FigJam, Maze',
        'Basic HTML and CSS',
      ],
      education: 'B.Des. Communication Design, 2020',
    },
  },

  'account-executive': {
    slug: 'account-executive',
    roleName: 'Account Executive (AE)',
    category: 'Sales & GTM',
    metaTitle: 'Account Executive Resume Examples (3 Levels) + Word CV',
    metaDescription:
      'Account Executive resume samples for SDR-to-AE, mid-market and enterprise, a free Word CV, 12 bullets to fill in and the keywords 14 live AE job posts use.',
    heroTitle: 'Account Executive resume (CV): samples, keywords and a free Word template',
    heroDescription:
      'Designed for Mid-Market, Commercial, and Enterprise Account Executives. Proves revenue closing velocity, sales cycle compression, and multi-year contract values.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Quota Attainment (%)',
      'Closed-Won Revenue ($ ARR)',
      'MEDDPICC / MEDDIC Deal Qualification',
      'Contract Negotiation & Closing',
      'Enterprise Sales Cycles',
      'C-Suite Executive Presentations',
      'Annual Contract Value (ACV)',
      'Pipeline Forecasting',
      'Salesforce CRM Pipeline Management',
      'Challenger Sales Methodology',
      'Complex Stakeholder Management',
    ],
    sampleBullets: [
      {
        heading: 'Quota Attainment & Closed-Won Revenue',
        bullet:
          'Closed $2.4M in new enterprise software ARR across 18 multi-year contracts, leading team in deal velocity.',
        metric:
          "Achieved 142% of annual sales quota; awarded President's Club top performer for 2025.",
      },
      {
        heading: 'Deal Qualification & MEDDPICC Execution',
        bullet:
          'Executed MEDDPICC qualification frameworks across complex multi-stakeholder buying committees with 6+ executive decision-makers.',
        metric:
          'Shortened average sales cycle from 120 days to 74 days while increasing average ACV by 28%.',
      },
      {
        heading: 'Competitive Displacement & Renewals',
        bullet:
          'Navigated intense incumbent vendor pushback by leading ROI benchmark workshops with CFO and CTO prospects.',
        metric:
          'Displaced legacy incumbent in 8 competitive bake-offs, totaling $820k in high-margin SaaS revenue.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Methodologies',
        skills: ['MEDDPICC', 'Challenger Sale', 'Sandler Selling System', 'Force Management'],
      },
      {
        category: 'Sales Tools',
        skills: ['Salesforce', 'Gong.io', 'Outreach', 'ZoomInfo', 'LinkedIn Sales Navigator'],
      },
    ],
    dosAndDonts: [
      {
        do: 'Put your quota % attainment and exact ARR dollar figures in bold in the very first bullet.',
        dont: 'Do not hide behind team metrics—show your own numbers, not only the team’s.',
      },
    ],
    faqs: [
      {
        q: 'What do sales leaders look for first on an Account Executive resume?',
        a: 'Direct proof of quota attainment over multiple quarters (e.g. "135% quota attainment in 2024; 142% in 2025") and total dollar revenue generated.',
      },
    ],
  },

  'customer-success-manager': {
    slug: 'customer-success-manager',
    roleName: 'Customer Success Manager (CSM)',
    category: 'GTM & Retention',
    metaTitle: 'Customer Success Manager Resume Examples + Word CV',
    metaDescription:
      'Customer Success Manager resume samples for new, mid-market and enterprise CSMs, a free Word CV, 12 bullets to fill in and the words 14 live CSM posts use.',
    heroTitle: 'Customer Success Manager resume (CV): samples, keywords and a free Word template',
    heroDescription:
      'Tailored for Enterprise CSMs, Account Managers, and Retention Leaders. Demonstrates Net Retention Rate (NRR) expansion, customer health scoring, and renewals.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Net Retention Rate (NRR)',
      'Gross Retention Rate (GRR)',
      'Customer Health Scoring',
      'Churn Reduction & Mitigation',
      'Executive Business Reviews (QBRs)',
      'Upsell & Cross-Sell Expansion',
      'Client Onboarding & Adoption',
      'Customer Advocacy & NPS',
      'Gainsight / Totango',
      'Contract Renewal Management',
    ],
    sampleBullets: [
      {
        heading: 'Account Retention & NRR Growth',
        bullet:
          'Managed portfolio of 38 tier-1 enterprise SaaS accounts representing $4.8M in Annual Recurring Revenue (ARR).',
        metric:
          'Achieved 118% Net Retention Rate (NRR) and 96% Gross Retention Rate (GRR) over 4 consecutive quarters.',
      },
      {
        heading: 'Account Expansion & Upselling',
        bullet:
          'Partnered with product and sales to identify expansion use cases during quarterly executive business reviews (QBRs).',
        metric:
          'Generated $680,000 in expansion and upsell ARR across existing enterprise client portfolio.',
      },
      {
        heading: 'Onboarding & Time-to-Value',
        bullet:
          'Redesigned customer onboarding playbook with milestone-based health score tracking in Gainsight.',
        metric:
          'Reduced customer Time-to-Value (TTV) by 38% (from 60 days to 37 days) across 45 new customer cohorts.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Customer Success Platforms',
        skills: ['Gainsight', 'Totango', 'ChurnZero', 'Salesforce CRM'],
      },
      {
        category: 'Core Metrics',
        skills: [
          'Net Revenue Retention (NRR)',
          'Gross Retention Rate (GRR)',
          'NPS / CSAT',
          'QBR Delivery',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: 'Quantify your portfolio size ($ ARR managed) and specific NRR/GRR percentages.',
        dont: 'Do not list generic customer support duties like "Answered client emails and resolved tickets".',
      },
    ],
    faqs: [
      {
        q: 'How should a CSM prove revenue retention impact on a resume?',
        a: 'By leading with commercial retention metrics: net revenue retention, gross churn, and concrete upsell ARR generated through strategic relationship building.',
      },
    ],
  },

  'financial-analyst': {
    slug: 'financial-analyst',
    roleName: 'Financial Analyst',
    category: 'Finance & Banking',
    metaTitle: 'Financial Analyst & FP&A Resume Samples + Word CV',
    metaDescription:
      'Financial Analyst resume samples for CA/MBA freshers, FP&A analysts and senior analysts, a free Word CV, 12 bullets to fill in and the words 14 live FP&A posts use.',
    heroTitle: 'Financial Analyst resume (CV): samples, keywords and a free Word template',
    heroDescription:
      'For corporate financial analysts and FP&A analysts in India and the US: forecasts, budgets, variance analysis and the reports leaders read.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Financial Modeling & Forecasting',
      'Discounted Cash Flow (DCF)',
      'Variance Analysis (Budget vs Actual)',
      'Corporate FP&A',
      'Advanced Excel (VBA, Power Query)',
      'Capital Budgeting & CapEx',
      'Three-Statement Financial Models',
      'ERP Systems (SAP, NetSuite)',
      'Cost Optimization Analysis',
      'Mergers & Acquisitions (M&A) Due Diligence',
    ],
    sampleBullets: [
      {
        heading: 'Corporate Financial Modeling & Forecasting',
        bullet:
          'Built dynamic 3-statement integrated financial forecast and annual operating budget for $140M business unit.',
        metric:
          'Improved quarterly revenue forecasting accuracy within 2.1% variance over 8 quarters.',
      },
      {
        heading: 'Variance Analysis & Cost Reduction',
        bullet:
          'Conducted monthly OPEX and CAPEX variance analysis across 14 operational cost centers in NetSuite.',
        metric:
          'Identified redundant vendor licensing and procurement discrepancies, eliminating $480,000 in unbudgeted overhead.',
      },
      {
        heading: 'M&A Valuation & Due Diligence',
        bullet:
          'Constructed Discounted Cash Flow (DCF) and comparable company analysis (Comps) for $45M target acquisition.',
        metric:
          'Delivered executive board deck modeling synergies and debt payback schedules, supporting successful deal close.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Financial Modeling',
        skills: ['3-Statement Models', 'DCF Valuation', 'LBO Models', 'Scenario Analysis'],
      },
      {
        category: 'Software & Tools',
        skills: ['Advanced Excel', 'SAP ERP', 'Oracle NetSuite', 'Bloomberg Terminal', 'Power BI'],
      },
    ],
    dosAndDonts: [
      {
        do: 'Use a clean single-column layout, such as the free bullet-point template published by Harvard’s Mignone Center for Career Success.',
        dont: 'Never use colorful charts or graphics; keep a finance resume plain black text.',
      },
    ],
    faqs: [
      {
        q: 'Why do investment banks insist on single-column resume formats?',
        a: 'A single-column, reverse-chronological layout lets a reader find your education, modelling work and deal size quickly.',
      },
    ],
  },

  'business-analyst': {
    slug: 'business-analyst',
    roleName: 'Business Analyst',
    category: 'Strategy & Operations',
    metaTitle: 'Business Analyst Resume Examples (3 Levels) + Word CV',
    metaDescription:
      'Business analyst resume examples for freshers, BAs and senior BAs, a free Word CV, 12 bullets to fill in and the words 14 live BA job posts use.',
    heroTitle: 'Business Analyst resume (CV): samples, keywords and a free Word template',
    heroDescription:
      'For business analysts in banking, IT services, insurance and healthcare: requirements, user stories, UAT and the business result.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Business Requirements Document (BRD)',
      'Process Mapping (BPMN)',
      'SQL Querying',
      'Stakeholder Management',
      'Gap Analysis',
      'Agile / Scrum Frameworks',
      'Cost-Benefit Analysis',
      'User Acceptance Testing (UAT)',
      'Jira & Confluence',
      'Cross-Functional Process Optimization',
    ],
    sampleBullets: [
      {
        heading: 'Requirements Gathering & Process Automation',
        bullet:
          'Authored comprehensive BRD and functional specifications to automate manual loan application approval pipeline.',
        metric:
          'Reduced loan application processing cycle from 5 days to 4 hours; saved 2,400 operational hours annually.',
      },
      {
        heading: 'SQL Data Analysis & Gap Identification',
        bullet:
          'Executed SQL queries across 1.2M customer fulfillment records in PostgreSQL to pinpoint supply chain bottlenecks.',
        metric:
          'Eliminated order fulfillment delays by 28%, improving customer satisfaction (CSAT) from 78% to 92%.',
      },
      {
        heading: 'User Acceptance Testing (UAT) & Rollout',
        bullet:
          'Coordinated UAT testing across 60 business users and 14 engineers, tracking 110 bug tickets to resolution in Jira.',
        metric:
          'Delivered CRM migration on schedule with zero critical post-launch business interruptions.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Analysis & Methodologies',
        skills: ['Requirements Gathering', 'Gap Analysis', 'BPMN Mapping', 'Agile/Scrum', 'UAT'],
      },
      {
        category: 'Data & Tools',
        skills: ['SQL', 'Jira', 'Confluence', 'Visio', 'Excel Power Query', 'Tableau'],
      },
    ],
    dosAndDonts: [
      {
        do: 'Connect process improvements to tangible business value: hours saved, error rates reduced, and cost savings.',
        dont: 'Do not simply list business documents created without explaining the problem they resolved.',
      },
    ],
    faqs: [
      {
        q: 'How do I highlight business analysis competencies for ATS parsers?',
        a: 'Use single-column layout highlighting key methodologies (BRD, BPMN, UAT, Agile) and data competencies (SQL, Tableau) in clear bullet points.',
      },
    ],
  },

  'scrum-master': {
    slug: 'scrum-master',
    roleName: 'Scrum Master',
    category: 'Agile & Project Management',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Scrum Master Resume Template in Word + Full Sample',
    metaDescription:
      'Scrum Master resume template for Word: a full one-page sample, lines that show what changed in the team, 7 bullets to adapt and three mistakes to avoid.',
    heroTitle: 'Scrum Master resume template (Word) with a full sample',
    heroDescription:
      'Anyone can write that they ran stand-ups. A Scrum Master resume has to show what the team could do after you joined that it could not do before: finish what it planned, release without drama, raise a problem early. Describe the obstacle, the small change you tried and how the team’s own numbers moved.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Scrum',
      'Kanban',
      'SAFe',
      'Sprint planning',
      'Retrospectives',
      'Facilitation',
      'Coaching',
      'Conflict resolution',
      'Servant leadership',
      'Stakeholder management',
      'Cycle time',
      'Throughput',
      'Backlog refinement',
      'Dependency management',
      'Release planning',
      'Jira',
      'Confluence',
      'Azure DevOps',
      'CSM',
      'PSM I',
    ],
    sampleBullets: [
      {
        heading: 'Planning',
        bullet:
          'Stopped splitting stories by layer and asked for one small thing a user could try.',
        metric: 'Something usable was ready on day four, not day ten.',
      },
      {
        heading: 'Retrospectives',
        bullet: 'Limited each one to a single change, with an owner and a date.',
        metric:
          '16 of 20 changes stuck; before that, the same three complaints came back each month.',
      },
      {
        heading: 'Meetings',
        bullet: 'Timed every recurring meeting for two weeks and proposed cancelling four.',
        metric: 'Each developer got back about three hours a week.',
      },
      {
        heading: 'Dependencies',
        bullet: 'Put three teams’ shared work on one wall and met for 15 minutes twice a week.',
        metric: 'Late surprises at release dropped from five to one.',
      },
      {
        heading: 'Product owner support',
        bullet: 'Sat with a new product owner for a month to cut a 400-item backlog.',
        metric: 'It fell to 60, and planning finished on time.',
      },
      {
        heading: 'Conflict',
        bullet:
          'Spoke to two senior developers apart, then together, about review comments that had turned personal.',
        metric: 'The team wrote its own review rules.',
      },
      {
        heading: 'Forecasting',
        bullet: 'Replaced promised dates with a range based on the last ten sprints.',
        metric: 'The client accepted it after the first two ranges held.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Framework',
        skills: ['Scrum', 'Kanban', 'SAFe', 'Sprint planning', 'Retrospectives'],
      },
      {
        category: 'People',
        skills: [
          'Facilitation',
          'Coaching',
          'Conflict resolution',
          'Servant leadership',
          'Stakeholder management',
        ],
      },
      {
        category: 'Flow',
        skills: [
          'Cycle time',
          'Throughput',
          'Backlog refinement',
          'Dependency management',
          'Release planning',
        ],
      },
      {
        category: 'Tools and papers',
        skills: ['Jira', 'Confluence', 'Azure DevOps', 'CSM', 'PSM I'],
      },
    ],
    dosAndDonts: [
      {
        do: '“Facilitated daily stand-ups, planning and retrospectives” describes the calendar. Say what one of those meetings changed.',
        dont: 'A diary of ceremonies',
      },
      {
        do: 'Velocity is easy to inflate and belongs to the team. Use finished work, lead time or release frequency, and say what you did to help.',
        dont: 'Claiming the team’s velocity as your achievement',
      },
      {
        do: 'List them once, then give the space to a team that was stuck and how it got moving.',
        dont: 'Certificates with no story behind them',
      },
    ],
    faqs: [
      {
        q: 'Is a certificate required on a Scrum Master resume?',
        a: 'Some posts ask for CSM or PSM, so place it near your name if you have it. If you do not, show a team you have already facilitated and say which exam you are preparing for.',
      },
      {
        q: 'What numbers can a Scrum Master use?',
        a: 'Share of planned work finished, time from start to release, age of blocked items, how often the team ships. Ask the team before quoting them, and give the before as well as the after.',
      },
      {
        q: 'How do I move from tester, developer or project manager to Scrum Master?',
        a: 'Write about times you helped the group rather than did the task: ran a retrospective, unblocked a colleague, changed how work was split. Keep your old title; the mix is useful.',
      },
      {
        q: 'Should I use “Agile coach” as my title?',
        a: 'Only if you held it or worked across many teams. For one to three teams, Scrum Master is clearer and easier to search for.',
      },
    ],
    layout: [
      {
        part: 'Certificates',
        note: 'Beside your name or directly below it, with the issuing body and year, because some posts ask for one.',
      },
      {
        part: 'Team line',
        note: 'Under each job: number of teams, size, product, in one place or spread out.',
      },
      {
        part: 'Experience',
        note: 'Lead with obstacles you removed. Put ceremonies in the background, where they belong.',
      },
      {
        part: 'Scale',
        note: 'If you coordinated several teams, say how you handled what they needed from each other.',
      },
      {
        part: 'Earlier career',
        note: 'Testing, development or support work stays on the page. It tells a team that you know the job.',
      },
    ],
    sample: {
      name: 'Joel Thomas (sample)',
      headline: 'Scrum Master, CSM | 3 teams, insurance and health',
      contact: 'Kochi · joel@example.com · linkedin.com/in/example',
      summary:
        'Scrum Master with 6 years, the first three as a tester. Works with teams that have been told to “be agile” and would like to know why.',
      experience: [
        {
          role: 'Scrum Master',
          org: 'Palmshore Insurance (fictional)',
          dates: '2022 – present',
          bullets: [
            'Serve 3 teams, 22 people, in Kochi and Leeds, building the claims portal',
            'Work carried into the next sprint fell from 48% to 20% after the teams agreed to start fewer items at once',
            'Traced 31 of 50 blocked stories to one shared test database; argued for a second and got it in 6 weeks',
            'Changed the review so that 2 claims handlers use the new screen live; 14 of their comments shipped last quarter',
          ],
        },
        {
          role: 'QA Analyst, then part-time Scrum Master',
          org: 'Northpier Systems (fictional)',
          dates: '2019 – 2022',
          bullets: [
            'Took over facilitation when the Scrum Master left, and was asked by the team to keep it',
            'Brought testing into the sprint instead of after it; releases moved from every 10 weeks to every 3',
          ],
        },
      ],
      skills: [
        'Scrum, Kanban',
        'Facilitation, conflict handling',
        'Jira, Confluence, Miro',
        'Cycle time, throughput, burn-down',
        'Test planning',
      ],
      education: 'B.Sc. Computer Science, 2019 · Certified ScrumMaster (CSM), renewed 2026',
    },
  },

  'marketing-manager': {
    slug: 'marketing-manager',
    roleName: 'Marketing Manager',
    category: 'Growth & Brand',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'Marketing Manager Resume Template in Word + Full Sample',
    metaDescription:
      'Marketing manager resume template for Word: a full one-page sample with budget, channel and revenue lines, 7 campaign bullets and three common mistakes.',
    heroTitle: 'Marketing manager resume template (Word) with a full sample',
    heroDescription:
      'Say how much you spent, on what, and what came back. That one sentence separates a marketing manager from someone who posts content. Add the channel you know best and the customer you sold to, because a hospital launch and a snack launch need different people.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Brand positioning',
      'Market research',
      'Go-to-market',
      'Campaign planning',
      'Budget management',
      'Performance marketing',
      'Google Ads',
      'Meta Ads',
      'SEO',
      'Content marketing',
      'Email marketing',
      'Marketing automation',
      'CRM',
      'Customer retention',
      'Lead nurturing',
      'GA4',
      'ROAS',
      'Customer acquisition cost',
      'A/B testing',
      'Marketing attribution',
    ],
    sampleBullets: [
      {
        heading: 'Positioning',
        bullet:
          'Interviewed 24 parents and found that they bought for school tiffin, not for health.',
        metric: 'The pack front changed, and so did the aisle.',
      },
      {
        heading: 'Search',
        bullet: 'Rewrote 30 product pages around the questions customers asked on WhatsApp.',
        metric: 'Visits from search doubled in five months.',
      },
      {
        heading: 'Lead quality',
        bullet: 'Agreed with sales what counts as a lead before spending on a webinar series.',
        metric: 'Fewer leads, 130 against 400, but 22 became customers against 9.',
      },
      {
        heading: 'Agency',
        bullet:
          'Re-pitched the media account after finding 30% of spend on placements nobody had approved.',
        metric: 'Same reach for ₹18 lakh less.',
      },
      {
        heading: 'Launch',
        bullet: 'Planned a city launch with three small shops per area instead of one big event.',
        metric: 'On shelves in 210 stores by week six.',
      },
      {
        heading: 'Retention',
        bullet: 'Sent a refill reminder timed to how long a jar lasts.',
        metric: 'A third of reminded customers reordered within ten days.',
      },
      {
        heading: 'Measurement',
        bullet: 'Switched ads off in two cities for three weeks to see what they added.',
        metric: 'A quarter of “ad sales” happened anyway, so the budget was reset.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Strategy',
        skills: [
          'Brand positioning',
          'Market research',
          'Go-to-market',
          'Campaign planning',
          'Budget management',
        ],
      },
      {
        category: 'Acquisition',
        skills: ['Performance marketing', 'Google Ads', 'Meta Ads', 'SEO', 'Content marketing'],
      },
      {
        category: 'Lifecycle',
        skills: [
          'Email marketing',
          'Marketing automation',
          'CRM',
          'Customer retention',
          'Lead nurturing',
        ],
      },
      {
        category: 'Measurement',
        skills: [
          'GA4',
          'ROAS',
          'Customer acquisition cost',
          'A/B testing',
          'Marketing attribution',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: 'Put them in brackets, if at all. Lead with orders, leads that sales accepted, or repeat rate.',
        dont: 'Followers and impressions as the result',
      },
      {
        do: 'A hiring manager cannot tell whether you ran ₹5 lakh or ₹5 crore. Give a round figure, or a range if it is confidential.',
        dont: 'No budget anywhere',
      },
      {
        do: 'Say which three things you did and which of them worked. Admitting that one did not makes the other two believable.',
        dont: '“360-degree integrated campaign”',
      },
    ],
    faqs: [
      {
        q: 'What numbers should a marketing manager put on a resume?',
        a: 'Budget, cost per customer or per lead, revenue from the channel, and repeat rate. Choose the two that your manager reviewed each month and give the change over time.',
      },
      {
        q: 'How do I show brand marketing, which has no clear number?',
        a: 'Use things you can observe: search volume for the brand name, shop owners asking for stock, a price rise that did not cut sales, survey results. State the method in a few words.',
      },
      {
        q: 'Should I have separate resumes for B2B and consumer roles?',
        a: 'Yes. The first needs pipeline, sales alignment and account lists. The second needs reach, trial, repeat and shops or marketplaces. Your jobs stay the same; the first two bullets change.',
      },
      {
        q: 'Do I attach creative samples?',
        a: 'Link two and say what you did: brief, script, media plan or approval. Agencies and teams share credit, so be exact.',
      },
    ],
    layout: [
      {
        part: 'Money line',
        note: 'Under each job title: yearly budget, team and agencies, main market.',
      },
      {
        part: 'Experience',
        note: 'One bullet for each part of the funnel you owned: being known, getting leads, making sales, bringing people back.',
      },
      {
        part: 'Brand work',
        note: 'It is harder to count, so describe the before and after: shelf space, search for your name, a price rise that held.',
      },
      {
        part: 'Links',
        note: 'Two campaigns that a reader can look at, with your role in each in five words.',
      },
      {
        part: 'Tools',
        note: 'Ads, email, analytics, CRM. Mention the one you can set up without an agency.',
      },
    ],
    sample: {
      name: 'Devika Rao (sample)',
      headline: 'Marketing Manager, consumer food | ₹2.4 crore budget',
      contact: 'Bengaluru · devika@example.com · linkedin.com/in/example',
      summary:
        'Marketing manager with 7 years in packaged food, half in performance channels and half in shops. Likes campaigns that the sales team asks to repeat.',
      experience: [
        {
          role: 'Marketing Manager',
          org: 'Millet & Co (fictional)',
          dates: '2022 – present',
          bullets: [
            'Run a ₹2.4 crore yearly budget, 3 people and 2 agencies for a breakfast brand sold in 5 states',
            'Moved ₹40 lakh from celebrity posts to in-store tasting in 180 shops; repeat purchase in those shops went from 18% to 27%',
            'Launched a ₹10 trial pack with sales; 1 in 7 buyers came back for the full size within two months',
            'Stopped a discount campaign early when new-buyer share fell, and told the founder before the month closed',
            'Meet the 5 state sales heads every month to agree which shops get tasting stands, displays or nothing, and share the results with all of them',
          ],
        },
        {
          role: 'Digital Marketing Executive',
          org: 'Orchard Skincare (fictional)',
          dates: '2018 – 2022',
          bullets: [
            'Brought cost per first order down from ₹610 to ₹390 by sending search visitors to one page per concern',
            'Wrote and tested a 6-email welcome series that produced 14% of online revenue by its third month',
          ],
        },
      ],
      skills: [
        'Campaign planning and budgets',
        'Google Ads, Meta Ads',
        'Email and CRM (Klaviyo, HubSpot)',
        'GA4, Looker Studio',
        'Trade and in-store marketing',
      ],
      education: 'BBA (Marketing), 2018',
    },
  },

  'human-resources-specialist': {
    slug: 'human-resources-specialist',
    roleName: 'HR Specialist',
    category: 'HR & Talent',
    updated: '1 Jan 2027',
    lastmod: '2027-01-01',
    metaTitle: 'HR Resume Template in Word: Full HR Specialist Sample',
    metaDescription:
      'HR resume template for Word: a full one-page HR specialist sample, 7 bullets on hiring, payroll and staff issues, three mistakes and the keywords to use.',
    heroTitle: 'HR resume template (Word) with a full HR specialist sample',
    heroDescription:
      'HR covers hiring, payroll, policy, training and difficult conversations, and few people do all five equally. Say at the top which two are yours and how many employees you looked after. Then show that you can be trusted with details: dates, compliance, and people’s private matters told without names.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'Talent acquisition',
      'Sourcing',
      'Structured interviews',
      'Onboarding',
      'Applicant tracking system',
      'Grievance handling',
      'Performance reviews',
      'Employee engagement',
      'Exit interviews',
      'Disciplinary process',
      'Payroll',
      'PF and ESI',
      'Labour law',
      'Leave management',
      'Benefits',
      'HRIS',
      'Zoho People',
      'Workday',
      'SAP SuccessFactors',
      'Excel',
    ],
    sampleBullets: [
      {
        heading: 'Hiring',
        bullet:
          'Asked three good supervisors what they wished they had been asked, and rebuilt the interview around it.',
        metric: 'Supervisor exits in the first year fell from five to one.',
      },
      {
        heading: 'Offer stage',
        bullet: 'Called candidates on the day of the offer and again a week before joining.',
        metric: 'Offer drop-outs went from 30% to 12%.',
      },
      {
        heading: 'Exit interviews',
        bullet: 'Read two years of exit notes and found one team behind a third of them.',
        metric: 'Coaching for its manager began that month.',
      },
      {
        heading: 'Payroll',
        bullet: 'Built a two-person check for overtime entries before the file goes out.',
        metric: 'Wrong payslips dropped from 25 a month to 2.',
      },
      {
        heading: 'Training',
        bullet: 'Timed safety refreshers for shift change, 15 minutes instead of a half day.',
        metric: 'Attendance went from 62% to 97%.',
      },
      {
        heading: 'Policy',
        bullet: 'Wrote a plain work-from-home rule with four examples.',
        metric: 'Managers stopped sending exceptions to HR.',
      },
      {
        heading: 'HR system',
        bullet:
          'Moved paper files for 420 people into an HR system and had each person confirm their own details.',
        metric: 'Found 38 wrong bank or nominee entries.',
      },
    ],
    skillsMatrix: [
      {
        category: 'Hiring',
        skills: [
          'Talent acquisition',
          'Sourcing',
          'Structured interviews',
          'Onboarding',
          'Applicant tracking system',
        ],
      },
      {
        category: 'Employee relations',
        skills: [
          'Grievance handling',
          'Performance reviews',
          'Employee engagement',
          'Exit interviews',
          'Disciplinary process',
        ],
      },
      {
        category: 'Pay and compliance',
        skills: ['Payroll', 'PF and ESI', 'Labour law', 'Leave management', 'Benefits'],
      },
      {
        category: 'Systems',
        skills: ['HRIS', 'Zoho People', 'Workday', 'SAP SuccessFactors', 'Excel'],
      },
    ],
    dosAndDonts: [
      {
        do: 'Show it with something that people did differently because of you: stayed, joined, showed up, complained and were heard.',
        dont: '“People person” in the summary',
      },
      {
        do: 'Remove names, dates and anything that a former colleague could recognise. Interviewers notice how you speak about staff.',
        dont: 'Telling a confidential story',
      },
      {
        do: 'Forty hires mean little if half left. Add how many were still there after three or six months.',
        dont: 'Recruitment numbers with no quality',
      },
    ],
    faqs: [
      {
        q: 'What should an HR fresher put on a resume?',
        a: 'Internship tasks with counts: resumes screened, interviews scheduled, joining files checked. Add any club role where you recruited or trained people, and one project on a policy you rewrote in plain words.',
      },
      {
        q: 'Should HR generalists and recruiters use the same template?',
        a: 'The layout can be the same. A recruiter leads with time to fill, offers accepted and sources. A generalist leads with headcount, compliance and employee issues.',
      },
      {
        q: 'How do I describe a layoff or a disciplinary case?',
        a: 'By type, scale and your part: “supported a closure affecting 60 people, ran the one-to-one meetings”. No names, no reasons, no opinions.',
      },
      {
        q: 'Which HR certificates are worth a line?',
        a: 'Those that the post names, such as SHRM-CP, or a labour-law course if the job includes compliance. Put the year, and leave out short webinars.',
      },
    ],
    layout: [
      {
        part: 'Headcount',
        note: 'Beside each job title: employees covered, locations, type of workforce such as office, factory or field.',
      },
      {
        part: 'Specialism',
        note: 'Choose two for the summary: recruitment, payroll and compliance, employee relations, learning, HR systems.',
      },
      { part: 'Experience', note: 'Mix one people outcome with one process outcome in every job.' },
      {
        part: 'Compliance',
        note: 'Name the laws or filings you handled yourself. Skip the ones a consultant did for you.',
      },
      {
        part: 'Discretion',
        note: 'Describe sensitive cases by type only. A name or a small detail on this page can cost you the interview.',
      },
    ],
    sample: {
      name: 'Shreya Kulkarni (sample)',
      headline: 'HR Specialist | hiring and employee relations, 420 employees',
      contact: 'Nashik · shreya@example.com · linkedin.com/in/example',
      summary:
        'HR specialist with 5 years in manufacturing and services. Handles hiring for the shop floor and the awkward conversations that come after it.',
      experience: [
        {
          role: 'HR Specialist',
          org: 'Trident Castings (fictional)',
          dates: '2022 – present',
          bullets: [
            'Look after 420 employees on two shifts with one HR assistant and a payroll vendor',
            'Filled 64 operator jobs last year in 19 days on average, down from 34, by holding walk-in days at two ITI colleges',
            'Met every new joiner on day 7 and day 30; people leaving within 90 days went from 1 in 4 to 1 in 9',
            'Rewrote the leave policy on one page in Marathi and Hindi; payroll corrections for leave fell from 40 a month to 6',
            'Sit in on first-level disciplinary meetings, keep the written record, and explain the next step to both sides in their own language',
          ],
        },
        {
          role: 'HR Executive',
          org: 'Greenfield Facility Services (fictional)',
          dates: '2020 – 2022',
          bullets: [
            'Prepared monthly PF and ESI records for 900 contract staff with no late filing in two years',
            'Recorded and followed up 75 grievances, closing 9 out of 10 within the promised 7 days',
          ],
        },
      ],
      skills: [
        'Recruitment and onboarding',
        'Employee relations, grievance handling',
        'PF, ESI, gratuity, leave rules',
        'Zoho People, Excel',
        'Marathi, Hindi, English',
      ],
      education: 'MBA (Human Resources), 2020',
    },
  },

  'internship-resume': {
    slug: 'internship-resume',
    roleName: 'Internship (College & Co-op)',
    category: 'Students & Graduates',
    metaTitle: 'Internship Resume Template & Examples for Students (Word)',
    metaDescription:
      'Internship resume samples for first-years, software and business students, a free one-page Word CV, 12 bullets to fill in and what 14 live internship posts ask for.',
    heroTitle: 'Internship resume (CV): samples for students, keywords and a free Word template',
    heroDescription:
      'For college students applying for summer internships in software, data, business and finance: projects, coursework, skills and grades.',
    docxUrl:
      'https://cdn-careerservices.fas.harvard.edu/wp-content/uploads/sites/161/2025/09/2025-template_bullet.docx',
    gdocsUrl:
      'https://docs.google.com/document/d/1nlD4BGOyKF2vnC1Zhcbd8_jvkRRmIw-OAa-tT0MSCj0/copy',
    atsKeywords: [
      'University Coursework',
      "Academic Honors & Dean's List",
      'Student Leadership',
      'Technical Projects',
      'Problem-Solving Skills',
      'Team Collaboration',
      'Research & Presentation',
      'Extracurricular Activities',
      'Fast Learner',
    ],
    sampleBullets: [
      {
        heading: 'Course Project & Hands-On Application',
        bullet:
          'Collaborated with 3 peers to develop an interactive web data visualizer analyzing campus dining sustainability metrics.',
        metric:
          'Presented findings to campus administration; project awarded 1st place in Annual Department Showcase.',
      },
      {
        heading: 'Campus Organization Leadership',
        bullet:
          'Elected Treasurer of student business association, managing financial allocations for 8 annual networking events.',
        metric:
          'Organized career fair with 15 corporate sponsors, attracting 400+ student attendees.',
      },
      {
        heading: 'Academic Excellence & Coursework',
        bullet:
          'Maintained 3.8/4.0 GPA with relevant coursework in Data Structures, Linear Algebra, and Corporate Finance.',
        metric: "Awarded Dean's Honor List for 4 consecutive academic semesters.",
      },
    ],
    skillsMatrix: [
      {
        category: 'Technical Skills',
        skills: ['Python / Java', 'Excel (Pivot Tables)', 'Google Workspace', 'Git Basics'],
      },
      {
        category: 'Core Competencies',
        skills: [
          'Public Speaking',
          'Critical Thinking',
          'Project Coordination',
          'Technical Writing',
        ],
      },
    ],
    dosAndDonts: [
      {
        do: 'Place your Education and Expected Graduation Date (e.g. "Expected May 2027") at the very top of your resume.',
        dont: 'Do not include high school achievements if you are past your freshman year of university.',
      },
    ],
    faqs: [
      {
        q: 'How long should a student or internship resume be?',
        a: 'One page. Recruiters skim internship resumes quickly, so put your strongest project bullets first and keep each to one or two lines.',
      },
    ],
  },
}
