import type { CvDeep } from './types'

// Keyword scan: 14 internship posts opened on 12 Dec 2026 (8 India, 6 US summer 2027).
// Counts = number of posts that mention the term (or an obvious variant) in the job text.
// Raw scan: docs/research/cv-scans/2026-12-12-internship.md
const internshipResume: CvDeep = {
  updated: '12 Dec 2026',
  lastmod: '2026-12-12',
  answer:
    'An internship resume should prove you can do the work before you have had the job: projects with a result, the coursework and tools the post names, and your degree, year and grades where the post asks for them. In the 14 live internship posts we read on 12 Dec 2026, communication and teamwork appeared in 10 each, problem solving and AI tools in 8 each, and leadership and certifications in none.',
  firstSkim: [
    {
      tag: 'First line',
      title: 'Degree, year and grades',
      body: 'Course, college, graduation year and CGPA or GPA. Five of 14 posts set or preferred a grade (CGPA 6+ at one India campus post; GPA 3.0 to 3.3 in four US posts), and US posts check your year.',
    },
    {
      tag: 'Next',
      title: 'Two or three projects with a result',
      body: 'What you built or analysed, with what tool, and what happened: users, time saved, a finding someone used. Projects beat a list of clubs.',
    },
    {
      tag: 'Then',
      title: 'Skills the post names',
      body: 'Excel and Java or C++ in 4 posts each, Python in 3, SQL in 1. Match the post: a business internship and a software internship want different lines.',
    },
    {
      tag: 'Last',
      title: 'Proof you work well with people',
      body: 'Communication and teamwork were in 10 of 14 posts. One line on a team project, a fest you ran or a class you taught does more than writing "team player".',
    },
  ],
  scan: {
    date: '12 Dec 2026',
    n: 14,
    split:
      '8 in India (software, AI research, product, business analysis, finance and marketing internships) and 6 US summer 2027 internships (software, finance, consulting, data)',
    method:
      'We opened each post and checked whether it mentions the term or a close variant (teamwork / collaborate, problem solving, AI or LLM tools, and so on). A count is the number of posts, not the number of times a word appears. Posts that had closed or showed a different job were left out.',
    terms: [
      { term: 'Communication skills', count: 10 },
      { term: 'Teamwork / collaboration', count: 10 },
      { term: 'Problem solving', count: 8 },
      { term: 'AI or LLM tools', count: 8 },
      { term: 'Analytical thinking', count: 7 },
      { term: 'Willingness to learn', count: 7 },
      { term: 'On-site or in-office work', count: 7 },
      { term: 'Data analysis', count: 6 },
      { term: 'US work authorization', count: 6, note: 'All 6 US posts.' },
      { term: 'A minimum or preferred CGPA / GPA', count: 5 },
      { term: 'Research', count: 5 },
      { term: 'Ownership / self-starter', count: 5 },
      { term: 'Relevant coursework', count: 4 },
      { term: 'Projects', count: 4 },
      { term: 'Excel', count: 4 },
      { term: 'Java or C++', count: 4 },
      { term: 'Attention to detail', count: 4 },
      { term: 'Graduation year', count: 3 },
      { term: 'Python', count: 3 },
      { term: 'GitHub or portfolio', count: 3 },
      { term: 'Previous internship', count: 2 },
      { term: 'Time management', count: 2 },
      { term: 'SQL', count: 1 },
      { term: 'PowerPoint by name', count: 1 },
    ],
    rare: 'Leadership and certifications appeared in none of the 14 posts. SQL and PowerPoint by name appeared in one each, and a previous internship was asked for in two. Clubs and certificates can stay on your resume, but below your projects.',
    posts: [
      {
        company: 'Intuit',
        title: 'Software Engineer Intern, Summer 2027',
        location: 'Bengaluru',
        url: 'https://jobs.intuit.com/job/bengaluru/intern-software-engineering/27595/98731491968',
        asks: 'Students in a BE/BTech or integrated ME/MTech who return to their degree after the internship',
      },
      {
        company: 'Atlassian',
        title: 'Software Engineering Intern, 2027 (IIT Madras)',
        location: 'Bengaluru',
        url: 'https://campus-india-atlassian.icims.com/jobs/25529/iit-madras---software-engineering-intern,-2027-intern-india/job',
        asks: '2028 graduates; CGPA 6+; no active backlogs',
      },
      {
        company: 'HackerRank',
        title: 'AI Researcher Intern',
        location: 'Bengaluru (on-site)',
        url: 'https://job-boards.greenhouse.io/hackerrank/jobs/8281055',
        asks: 'No year stated; asks for PyTorch or JAX work and public work (papers, GitHub); 3–6 months',
      },
      {
        company: 'Peakflo',
        title: 'Product Manager Intern (Paid)',
        location: 'Remote, India',
        url: 'https://www.ycombinator.com/companies/peakflo/jobs/rYzXu6z-product-manager-intern-paid-india-remote',
        asks: "Pursuing or recently finished a bachelor's or master's; 0–2 years including internships",
      },
      {
        company: 'Codemonk',
        title: 'Business Analyst Intern',
        location: 'Bengaluru (in office)',
        url: 'https://wellfound.com/jobs/4511167-business-analyst-intern',
        asks: "Bachelor's done or in progress; no experience required",
      },
      {
        company: 'Thoughtworks',
        title: 'Business Analysis Intern',
        location: 'Bengaluru',
        url: 'https://www.thoughtworks.com/careers/jobs/8305712',
        asks: 'Pursuing or recently finished an MBA or PGDM',
      },
      {
        company: 'Fi (epiFi)',
        title: 'Intern, Business Finance',
        location: 'Bengaluru (on-site)',
        url: 'https://jobs.lever.co/epifi/dde05064-b6bf-4901-bcaf-f02998f88107',
        asks: 'Pursuing CA (articleship or industrial training) or MBA (Finance); 12 months',
      },
      {
        company: 'foundertruth',
        title: 'Marketing Intern',
        location: 'Remote, India',
        url: 'https://wellfound.com/jobs/5008608-marketing-intern',
        asks: 'Freshers or 0–2 years; 6 months',
      },
      {
        company: 'Veeva Systems',
        title: 'Intern Software Engineer, Summer 2027',
        location: 'Pleasanton, California (on-site)',
        url: 'https://jobs.lever.co/veeva/f277bc52-1dd6-4447-ac3b-a6127e625ec7',
        asks: 'Graduating spring 2028 or earlier; GPA 3.0 to 4.0',
      },
      {
        company: 'Disney Advertising',
        title: 'Finance Intern, Summer 2027',
        location: 'New York',
        url: 'https://www.disneycareers.com/en/job/new-york/finance-intern-summer-2027/391/104148139728',
        asks: 'Enrolled in college; juniors or seniors preferred; about June to August',
      },
      {
        company: 'PwC',
        title: 'Software Engineering, Summer 2027 Internship',
        location: '10 US cities',
        url: 'https://jobs.us.pwc.com/job/atlanta/software-engineering-summer-2027-internship/932/90657128048',
        asks: 'Third year of a four-year degree; GPA 3.3 preferred',
      },
      {
        company: 'EY',
        title: 'Consulting, Finance Intern, Summer 2027',
        location: 'Los Angeles and 11 other US cities',
        url: 'https://usearlycareers.ey.com/job/los-angeles/usa-consulting-finance-intern-summer-2027/39053/100310763616',
        asks: "Bachelor's or master's in finance, accounting, business or related; GPA ideally 3.2+",
      },
      {
        company: 'SEP',
        title: 'Software Engineering Intern, Summer 2027',
        location: 'Westfield, Indiana (on-site)',
        url: 'https://jobs.lever.co/sep/4efbdbce-a753-41b5-8ed7-0661cd193178',
        asks: 'CS or computer engineering students; GPA 3.0+; 10–13 weeks',
      },
      {
        company: 'Intuit',
        title: 'Business Data Analyst Intern, Strategy & Planning, Summer 2027',
        location: 'Mountain View, California',
        url: 'https://jobs.anitab.org/companies/intuit/jobs/95526630-summer-2027-business-data-analyst-intern-strategy-planning',
        asks: "Bachelor's or master's in analytics, data science, finance or economics; graduating at least 4 months after the internship",
      },
    ],
    years:
      'India posts rarely state a year or a grade: only the Atlassian campus post set both (2028 graduates, CGPA 6+, no active backlogs). The rest name a degree (BE/BTech, MBA or PGDM, CA articleship) or say freshers are welcome. US posts are for students who go back to college after the summer, often in their third year, and 4 of 6 state a GPA (3.0 required at two, 3.2 or 3.3 preferred at two).',
    stated: [
      {
        label: 'India, business analyst intern',
        value: '₹12,000–₹15,000 (period not stated in the listing), no equity',
        source: 'Codemonk, Bengaluru',
        url: 'https://wellfound.com/jobs/4511167-business-analyst-intern',
      },
      {
        label: 'India, marketing intern',
        value: 'Month 1 unpaid, then ₹10,000 a month for months 2–6',
        source: 'foundertruth, remote',
        url: 'https://wellfound.com/jobs/5008608-marketing-intern',
      },
      {
        label: 'US, finance intern',
        value: '$23.00 an hour',
        source: 'Disney Advertising, New York',
        url: 'https://www.disneycareers.com/en/job/new-york/finance-intern-summer-2027/391/104148139728',
      },
      {
        label: 'US, software intern',
        value: '$40 an hour',
        source: 'Veeva Systems, Pleasanton',
        url: 'https://jobs.lever.co/veeva/f277bc52-1dd6-4447-ac3b-a6127e625ec7',
      },
    ],
  },
  levels: [
    {
      id: 'first',
      label: 'First or second year',
      who: 'No internship yet',
      headline: 'B.Tech CSE, 2nd year (graduating 2029) | Python, SQL | Summer 2027 internship',
      summary:
        'Second-year B.Tech student (CGPA [8.4]) who has built [3] working projects in Python and SQL and co-ran the coding club’s [6]-week beginner course for [80] students. Looking for a summer internship in software or data.',
      bullets: [
        'Built a [mess-menu feedback] app in Python (Flask) and SQLite; [420] students used it in the first month',
        'Analysed [3] years of [city bus] ridership data in Python (pandas); found [4] routes under [20]% seat use and presented them to the transport club',
        'Co-ran a [6]-week Python course for [80] first-years with [2] other students; [61] finished the final project',
        'Coursework: Data Structures, OOP, Probability and Statistics (grade [A] or above in each)',
      ],
      skills: 'Python · SQL · Git and GitHub · Excel · Data analysis (pandas)',
    },
    {
      id: 'tech',
      label: 'Pre-final year, software',
      who: 'One internship or strong projects',
      headline:
        'B.Tech CSE, 3rd year (graduating 2028) | Software engineering intern | Java, Python, React',
      summary:
        'Pre-final-year CSE student (CGPA [8.1], no backlogs) with one backend internship and [2] deployed projects; [350]+ problems solved on [LeetCode]. Applying for summer 2027 software engineering internships.',
      bullets: [
        'Backend intern at a [fintech startup] ([May–Jul 2026]): wrote [6] REST endpoints in Java (Spring Boot) for refunds; manual refund tickets down [30]% in the first month',
        'Built a [campus marketplace] in React and Node.js; [1,200] listings in one semester; GitHub repo with tests and a README',
        'Used an LLM API to tag [5,000] support emails in a class project; checked [300] by hand and [91]% matched',
        'Solved [350]+ problems on LeetCode; Codeforces rating [1,520]',
      ],
      skills:
        'Java · Python · Data structures and algorithms · React · SQL · Git · AI coding tools (output checked by hand)',
    },
    {
      id: 'business',
      label: 'Business or finance',
      who: 'MBA, B.Com or BBA student',
      headline:
        'MBA (Finance), 1st year | Business and finance internships | Excel, SQL, PowerPoint',
      summary:
        'First-year MBA (Finance) student with [2] years as an analyst before the MBA; built a [3]-statement model on a live project and led a [4]-person team to a national case final. Applying for summer business, finance and strategy internships.',
      bullets: [
        'Built a [3]-statement model and [5]-year forecast for a [D2C brand] live project; the founder used it to set the [FY28] marketing budget',
        'Analysed [14] months of sales data in Excel and SQL for a [regional retailer]; [3] slow-moving products dropped, freeing [₹18L] of stock',
        'Led a [4]-person team to the national final of a [consulting case competition] ([top 6] of [1,100] teams)',
        'Before the MBA: analyst at an [IT services firm] for [2] years; automated a weekly [MIS] report, saving [6] hours a week',
      ],
      skills: 'Excel (models, pivots) · SQL · PowerPoint · Financial modelling · Market research',
    },
  ],
  bulletBank: [
    {
      area: 'Projects',
      bullets: [
        'Built [what] in [tools]; [X] users / [X] downloads / used by [who] in [time]',
        'Analysed [X] rows of [data] in [Excel / Python / SQL]; found [finding], used by [who] to [decision]',
        'Rebuilt [process / tool] for [club / department]; [time / cost] down from [X] to [X]',
      ],
    },
    {
      area: 'Coursework and tools',
      bullets: [
        'Coursework: [3–4 courses the post names] (grade [X] or above)',
        'Class project in [course]: [what you built or found], grade [X] of [X]',
        'Used [AI tool] to [task] on [X] items; checked [X] by hand, [X]% correct',
      ],
    },
    {
      area: 'Internships and part-time work',
      bullets: [
        '[Role] intern at [company type] ([months]): [task] for [X] [customers / users / records]; [result]',
        'Part-time [tutor / sales / support] for [X] months; [X] students / customers a week',
        'Freelance [design / code / content] for [X] clients; [result], [₹ / $X] earned',
      ],
    },
    {
      area: 'Clubs, competitions and teaching',
      bullets: [
        '[Rank] of [X] teams in [competition]; [what your team built or proposed]',
        'Ran [event / fest] with [X] volunteers; [₹ / $X] raised or [X] attendees',
        'Taught [topic] to [X] students over [X] weeks; [X] finished',
      ],
    },
  ],
  mistakes: [
    {
      mistake: 'Opening with a long list of clubs, positions and certificates.',
      fix: 'Leadership and certifications appeared in 0 of the 14 posts we read. Put projects and skills first, then one line per club or certificate.',
    },
    {
      mistake: 'Leaving out the year and grades.',
      fix: 'Five of 14 posts set or preferred a CGPA or GPA and US posts check your graduation year. Put degree, college, year and CGPA in the first lines.',
    },
    {
      mistake: 'Projects with no result ("Made a website using React").',
      fix: 'Say who used it or what it found: "React and Node marketplace, 1,200 listings in one semester".',
    },
    {
      mistake: 'Writing "proficient in ChatGPT".',
      fix: 'Eight of 14 posts mention AI tools. Show one task you did with an AI tool and how you checked the output.',
    },
    {
      mistake: 'Two pages, a photo, date of birth or a career objective.',
      fix: 'One page. Skip the photo, date of birth and gender. Replace the objective with two lines on what you have built and what internship you want.',
    },
  ],
  check: {
    q: 'In the 14 live internship posts we read on 12 Dec 2026, which of these appeared in none of them?',
    options: ['Teamwork', 'AI tools', 'Leadership', 'Problem solving'],
    answer: 2,
    why: 'Leadership appeared in 0 of 14 (certifications too). Teamwork was in 10, AI tools in 8 and problem solving in 8. Keep your club roles, but show them as teamwork with a result.',
  },
  faqs: [
    {
      q: 'How do I write an internship resume with no experience?',
      a: 'Lead with your degree, year and CGPA, then two or three projects with a result (who used it, what it found, what it saved), then the skills the post names, then one line each for clubs, competitions and teaching. In the 14 posts we read on 12 Dec 2026, only 2 asked for a previous internship.',
    },
    {
      q: 'What should I put on my internship resume?',
      a: 'Education with year and grades, projects, relevant coursework, skills and tools, any internship or part-time work, and activities written as results. Match the words in the post: communication and teamwork appeared in 10 of the 14 posts we read, problem solving and AI tools in 8.',
    },
    {
      q: 'Should I put my CGPA or GPA on an internship resume?',
      a: 'Yes, when the post asks for one and when it helps. Five of the 14 posts we read set or preferred a grade: CGPA 6+ at one India campus post, GPA 3.0 required at two US posts and 3.2 or 3.3 preferred at two more.',
    },
    {
      q: 'How long should an internship resume be?',
      a: 'One page. Put your strongest project first and keep each bullet to one or two lines.',
    },
    {
      q: 'Which skills should I list on an internship resume?',
      a: 'The ones the post names and you can prove. In our scan, Excel and Java or C++ appeared in 4 posts each, Python in 3, GitHub or a portfolio in 3 and SQL in 1; soft skills such as communication (10), teamwork (10) and problem solving (8) were more common, so show them through a project.',
    },
    {
      q: 'Should I list certifications on my internship resume?',
      a: 'One line is fine, but none of the 14 posts we read asked for a certification. A project that uses what the course taught is stronger than the certificate.',
    },
    {
      q: 'Do I need a cover letter for an internship?',
      a: 'Send one when the form allows it. Five or six lines: the internship, your year and course, one project like their work, and why their team. Our cover letter builder makes one in that shape.',
    },
  ],
  sample: {
    name: 'Rohan Iyer (sample)',
    headline: 'B.Tech CSE, 3rd year (2028) | Software engineering intern',
    contact: 'Pune · rohan.iyer@example.com · github.com/example',
    summary:
      'Pre-final-year CSE student (CGPA 8.1, no backlogs) with one backend internship and 2 deployed projects. Applying for summer 2027 software engineering internships.',
    experience: [
      {
        role: 'Backend Intern',
        org: 'Paylane (fictional)',
        dates: "May '26 – Jul '26",
        bullets: [
          'Wrote 6 REST endpoints in Java (Spring Boot) for refunds; manual refund tickets down 30% in the first month',
          'Added 40 unit tests to the refunds service; test coverage up from 52% to 71%',
        ],
      },
      {
        role: 'Projects',
        org: 'Course and personal projects',
        dates: "Aug '25 – Present",
        bullets: [
          'Campus marketplace in React and Node.js: 1,200 listings in one semester; repo with tests and a README',
          'Tagged 5,000 support emails with an LLM API in a class project; checked 300 by hand, 91% matched',
          'Solved 350+ problems on LeetCode; Codeforces rating 1,520',
        ],
      },
    ],
    skills: ['Java', 'Python', 'Data structures', 'React', 'Node.js', 'SQL', 'Git'],
    education:
      'B.Tech, Computer Science, Eastbrook Institute of Technology (fictional), 2028 · CGPA 8.1 / 10',
  },
  statedTitle: 'Stipends the posts state',
  ctaWhy: 'Why this internship, and why our team?',
  docx: '/downloads/resume-templates/internship-resume-resume-template.docx',
  related: [
    {
      href: '/interview-questions/internship-resume',
      title: 'Internship and fresher interview questions',
      body: 'What interviewers ask once your resume gets you the call, with answers.',
    },
    {
      href: '/tell-me-about-yourself',
      title: 'Tell me about yourself',
      body: 'The first question of almost every internship interview, built from your resume.',
    },
    {
      href: '/cover-letter',
      title: 'Cover letter builder',
      body: 'A six-line cover letter for the internship form.',
    },
  ],
}

export default internshipResume
