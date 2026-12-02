import type { RoleHub } from './types'

// Management Consultant role hub (MBB, Big 4 strategy arms, Accenture Strategy, Kearney, ZS).
// Research opened on 2026-12-01 (research JSON in the run's scratchpad; brief:
// docs/briefs/2026-12-01-management-consultant-hub.md). A verifier re-opened 20 of the printed URLs
// the same day (all confirmed; IIMB page states "45%" while its own list sums to 267 of 664 = 40.2%).
//
// Official cases and process pages:
//   mckinsey.com/careers/interviewing (+ /beautify, /diconsa, /electrolight, /talbot-trucks, /national-education)
//   bain.com/careers/interview-prep/case-library/coffee-case-study ; bain.com/careers/hiring-process/case-interview/
//   oliverwyman.com/careers/entry-level/interview-preparation/oil-gas-price-strategy-case-interview.html
//   careers.bcg.com/global/en/locations/switzerland/application-interviews ; careers.bcg.com/us/en/interview-process
//   kearney.com/about/locations/belgium/careers
// Reported questions: Glassdoor (ZS Oct/Nov 2025; EY-Parthenon Mar 2025, Dec 2025, Feb 2026), LeetCode Discuss (ZS BTSA,
//   2026 cycle), AmbitionBox (BCG and Kearney India campus Mar 2023; McKinsey BA and Bain undated), Medium (Accenture
//   Strategy India), InsideIIM (Oct 2022; McKinsey IIMB Sep 2019).
// Pay: Levels.fyi title and company pages (dates on each row), PwC/EY US posts, 4 India posts (Cutshort, Workable/Weekday,
//   Michael Page). Campus: IIM Bangalore (20 Mar 2026), IIM Ahmedabad (27 Mar 2026), IIM Indore report PDF, IIM Calcutta
//   via Careers360 (26 Feb 2026). Apollo not used.

const LEVELS_IN = 'https://www.levels.fyi/t/management-consultant/locations/india'
const LEVELS_US = 'https://www.levels.fyi/t/management-consultant'
const IIMB = 'https://www.iimb.ac.in/iimb-pgp-pgpba-placements-2026'
const IIMA = 'https://iima.ac.in/inmediapgp-final-placements-2025-26'
const MCK = 'https://www.mckinsey.com/careers/interviewing'
const AB_BCG = 'https://ambitionbox.com/interviews/bcg-interview-questions/consultant?page=2'
const AB_KEARNEY = 'https://ambitionbox.com/interviews/kearney-interview-questions'
const AB_BAIN = 'https://ambitionbox.com/interviews/bain-and-company-interview-questions?page=4'
const AB_MCK =
  'https://www.ambitionbox.com/interviews/mckinsey-and-company-interview-questions/business-analyst/top-questions'
const INSIDEIIM = 'https://insideiim.com/frequently-asked-questions-in-consulting-interviews'
const ACN_MEDIUM =
  'https://medium.com/@nayana.nair391/my-interview-experience-with-accenture-strategy-consulting-fba90646f232'
const ZS_GD =
  'https://www.glassdoor.co.in/Interview/ZS-Associates-Interview-E115506-RVW92795137.htm'
const ZS_LC =
  'https://leetcode.com/discuss/post/8526745/zs-associates-btsa-tech-interview-experi-avml/'
const EYP_GD = 'https://www.glassdoor.ie/Interview/EY-Parthenon-Interview-E30570-RVW95671706.htm'

const managementConsultant: RoleHub = {
  slug: 'management-consultant',
  visuals: {
    og: '/static/images/roles/management-consultant/og.jpg',
  },
  roleName: 'Management Consultant',
  shortName: 'Consultant',
  metaTitle: 'Management Consultant Interview Prep 2026: Cases & Pay',
  metaDescription:
    'Consulting interview prep: 34 case, guesstimate and fit questions (31 official or reported) with model answers, a maths drill, firm rounds, pay and IIM offers.',
  keywords: [
    'management consultant interview questions',
    'case interview questions',
    'consulting interview questions india',
    'guesstimate questions',
    'mckinsey business analyst interview',
    'bcg interview questions',
    'big 4 consulting interview questions',
    'management consultant salary india',
  ],
  heroTitle: 'Management consulting interview prep',
  heroDescription:
    'The case, the guesstimate and the fit round, explained with the firms’ own practice cases and questions candidates report from McKinsey, BCG, Bain, Kearney, EY-Parthenon, Accenture Strategy and ZS. Two official cases worked through with numbers that add up, pay by firm and level, and a one-page CV template.',
  directAnswer:
    'A management consulting interview is a live business problem (the case), a quick estimate (the guesstimate) and a personal-experience round. Firms say they score how you structure, do maths out loud and communicate, not whether you reach one right answer. Consulting is the largest recruiting sector at the IIMs whose 2026 reports we opened (IIM Indore 41% of offers, IIM Calcutta 38%). At IIM Bangalore in 2026, 24 consulting firms made 267 of 664 final offers, led by Accenture Strategy (94), BCG (27) and Bain (23).',
  lastUpdated: '2026-12-01',
  story: {
    summary:
      'Management consulting began with Arthur D. Little in Boston in 1886 and became a profession with McKinsey (1926), BCG (1963) and Bain (1973). McKinsey opened in Mumbai in 1992, BCG in 1996 and Bain in 2006. Since 2023 the firms have rolled out their own AI tools, and the junior job is shifting from building slides to checking and judging what the tools produce.',
    born: { when: '1886', what: 'Arthur D. Little starts the first consultancy in Boston' },
    rise: { when: '1963–1973', what: 'BCG and Bain turn strategy advice into a business' },
    milestones: [
      {
        when: '1886',
        title: 'Arthur D. Little’s Boston beginnings',
        detail:
          'MIT says Little cofounded a chemical analysis and testing business in Boston in 1886, and that his namesake company “is known as the world’s first management consultancy”.',
        sourceLabel: 'MIT Better World',
        sourceUrl: 'https://betterworld.mit.edu/birth-management-consulting',
      },
      {
        when: '1926',
        title: 'McKinsey is founded',
        detail:
          'McKinsey’s own timeline says James O. McKinsey, a University of Chicago professor, set up his eponymous consulting firm in 1926.',
        sourceLabel: 'McKinsey history timeline',
        sourceUrl: 'https://ceros.mckinsey.com/our-history-timeline-dt',
      },
      {
        when: '1963–1973',
        title: 'BCG, the growth-share matrix, then Bain',
        detail:
          'BCG’s history page lists Bruce Henderson as “Founder and CEO, 1963-1980” and says the growth-share matrix was created in 1968. BCG’s 1970s page adds that in 1973 Bill Bain and two other BCG consultants left to form Bain & Company.',
        sourceLabel: 'BCG: our history',
        sourceUrl: 'https://bcg.com/about/overview/our-history',
      },
      {
        when: '1992',
        title: 'McKinsey opens in India',
        detail:
          'McKinsey’s India page refers to opening its first office in Mumbai in 1992. It now lists offices in Bengaluru, Chennai, Gurugram, Kolkata and Mumbai.',
        sourceLabel: 'McKinsey India overview',
        sourceUrl: 'https://www.mckinsey.com/in/overview',
      },
      {
        when: '1996',
        title: 'BCG opens in India',
        detail:
          'BCG opened its first India office at Free Press House, Mumbai, in 1996, and calls India its “third-largest system in the world”.',
        sourceLabel: 'BCG India 30th anniversary',
        sourceUrl: 'https://www.bcg.com/india/30th-anniversary',
      },
      {
        when: '2006',
        title: 'Bain enters India',
        detail:
          'Bain says it has advised clients in India since 2006, with offices in Bengaluru, Mumbai and New Delhi.',
        sourceLabel: 'Bain India office page',
        sourceUrl: 'https://bain.com/offices/india',
      },
      {
        when: 'Aug 2023',
        title: 'McKinsey launches Lilli',
        detail:
          'McKinsey introduced Lilli, a generative-AI tool that searches and summarises the firm’s knowledge. An associate partner is quoted: “It saves up to 20 percent of my time preparing for meetings.”',
        sourceLabel: 'McKinsey: Meet Lilli',
        sourceUrl:
          'https://www.mckinsey.com/about-us/new-at-mckinsey-blog/meet-lilli-our-generative-ai-tool',
      },
      {
        when: '2025',
        title: 'Smaller firms, more AI in the junior job',
        detail:
          'Fortune reported McKinsey fell from about 45,100 people at the end of 2023 to a reported 40,000 or so (May 2025); the firm credits attrition and reviews, not AI. In India, an unnamed partner told Outlook Business that AI “has automated 60-70% of the Excel and PowerPoint grunt work”.',
        sourceLabel: 'Fortune (May 2025)',
        sourceUrl: 'https://fortune.com/2025/05/29/mckinsey-headcount-down-more-than-10-percent/',
      },
      {
        when: 'Mar 2026',
        title: 'Consulting still tops IIM final placements',
        detail:
          'IIM Ahmedabad says “Boston Consulting Group emerged as the largest recruiter with 33 offers”, followed by McKinsey (21) and Bain (20). At IIM Bangalore, 24 consulting firms made 267 of 664 offers.',
        sourceLabel: 'IIM Ahmedabad (27 Mar 2026)',
        sourceUrl: IIMA,
      },
    ],
    why: [
      'Companies buy an outside team for problems they rarely face: entering a market, a merger, a turnaround, a cost programme.',
      'The method (hypothesis, issue tree, data, a recommendation on one page) can be taught, so firms hire bright generalists from campuses every year.',
      'For graduates it is a fast education across industries, which is why consulting exits lead to strategy, S&O, Chief of Staff and PE roles.',
    ],
  },
  aiAngle:
    'Firms now give juniors AI tools for research and slides (McKinsey’s Lilli since 2023; Business Insider reported BCG’s Deckster grades slides). The value left for you is the part AI does badly: framing the right question, checking every number, and saying “so what” to a client. Practise using Claude or ChatGPT to draft an issue tree, then argue with it.',
  mustKnow:
    'Every case answer follows one rhythm: repeat the question and the goal, lay out 3–4 buckets before diving in, do the maths out loud with round numbers, and finish with a recommendation, the risks and the next step. Interviewers forgive a wrong estimate; they do not forgive silence or a list with no answer.',
  whatTheRoleIs: [
    'A management consultant works in a small team on one client problem at a time, typically for a few weeks to a few months: a market entry, a growth plan, a cost cut, a due diligence. McKinsey’s Business Analyst post says you will work in teams of typically 3–5 consultants; Bain’s associate consultant blog describes building analytical models and slide output, with a morning huddle to align on priorities.',
    'Entry titles differ by firm: Business Analyst (McKinsey), Associate (BCG), Associate Consultant (Bain), Analyst or Consultant (Big 4 and Accenture Strategy), Business Operations or Decision Analytics Associate (ZS). Post-MBA hires join one level up: Associate at McKinsey, Consultant at BCG and Bain.',
    'In India, most hiring happens on campus. At IIM Bangalore in 2026, Accenture Strategy made 94 offers, BCG 27, Bain 23, EY-Parthenon India 22, Kearney 13 and McKinsey 9. Lateral hires join from industry, banking or analytics; Deloitte India’s Senior Consultant post asks for 2–8 years and an MBA from tier 1 or 2 colleges, and Accenture Strategy India posts ask for an MBA or PGDM from a premier institute.',
  ],
  expectationLabels: {
    nav: 'Strategy vs Big 4',
    title: 'What firms expect: strategy houses vs Big 4 and Accenture Strategy',
    sub: 'Both run case interviews. The work, the clients and what they probe are different.',
    a: 'Strategy houses (MBB, Kearney, Oliver Wyman)',
    b: 'Big 4 consulting, Accenture Strategy, ZS',
    aNote: 'McKinsey, BCG, Bain',
    differenceTitle: 'How consulting differs from nearby roles',
  },
  expectations: {
    b2b: {
      headline: 'Strategy houses: CEO questions in short projects',
      points: [
        'Answer a top-management question (where to grow, what to buy, how to cut cost) in a short, fixed-length project.',
        'Build the fact base: interviews, market sizing, competitor and customer analysis.',
        'Turn analysis into a storyline: one message per slide, an executive summary on page one.',
        'Present to client leaders and handle push-back in the room.',
        'Interviews: pure cases plus a deep personal-experience round; maths and structure are probed hard.',
      ],
      metrics: [
        'Quality of the recommendation the client acts on',
        'Speed: a clear answer each week',
        'Client feedback and repeat work',
        'Your review scores (problem solving, communication, leadership)',
      ],
    },
    b2c: {
      headline: 'Big 4, Accenture Strategy, ZS: strategy that turns into delivery',
      points: [
        'Projects often run longer and link strategy to implementation: operating model, technology, finance or supply chain.',
        'More sector and function depth: banking, consumer goods, pharma sales (ZS), M&A and PE deals.',
        'Build models and dashboards that the client team keeps using.',
        'Work with large client teams and, often, offshore delivery teams.',
        'Interviews: a guesstimate and a case, plus CV and fit questions; ZS adds incentive compensation and analytics cases.',
      ],
      metrics: [
        'Delivery on time and to scope',
        'Client satisfaction and extensions',
        'Utilisation (billable time)',
        'Domain depth you build for the practice',
      ],
    },
    difference: [
      'Versus Strategy & Operations: S&O sits inside one company and runs the fix after the recommendation; a consultant advises many clients and leaves.',
      'Versus Founder’s Office or Chief of Staff: those roles follow one leader across everything; consulting has a fixed problem, a team and an end date.',
      'Versus business analyst (IT): an IT business analyst writes requirements for software; a management consulting “Business Analyst” at McKinsey is a generalist strategy role.',
      'Versus investment banking: bankers execute deals and models for transactions; consultants answer operating and strategy questions, sometimes for the same PE clients.',
      'Versus product manager: a PM owns one product for years; a consultant owns a question for weeks.',
    ],
  },
  skills: [
    {
      area: 'Problem solving',
      items: [
        'Build an issue tree that is mutually exclusive and covers the problem',
        'Lead with a hypothesis and test it with data',
        'Profitability, market entry, growth and M&A structures',
        'Guesstimates: top-down and bottom-up, with a sanity check',
      ],
    },
    {
      area: 'Numbers',
      items: [
        'Fast mental maths: percentages, growth, break-even, payback',
        'Read a chart and say the one thing it shows',
        'Excel models with clear inputs and outputs',
        'Unit economics and simple valuation (multiples, IRR)',
      ],
    },
    {
      area: 'Communication',
      items: [
        'Answer first, then the reasons (pyramid principle)',
        'One message per slide, written as a sentence',
        'Summarise a 30-minute case in 30 seconds',
        'Hold your ground politely when challenged',
      ],
    },
    {
      area: 'People and AI',
      items: [
        'Personal stories with impact, leadership and conflict',
        'Interview clients and experts to get facts fast',
        'Draft research and issue trees with AI, then check every number',
        'Work in a 3–5 person team under deadlines',
      ],
    },
  ],
  getHired: {
    intro:
      'In India most consulting offers come through campus placements, so the CV shortlist and the case rounds decide everything. Laterals get in through referrals from people already at the firm. In both cases your CV must show measurable results, leadership and scores, on one page.',
    bullets: [
      {
        weak: 'Worked on a market research project for a client.',
        strong:
          'Sized the Indian two-wheeler EV charging market (₹[X] crore by 2030) from 14 expert calls and state registration data; the client used it to shortlist 3 cities for launch.',
      },
      {
        weak: 'Was part of the college consulting club.',
        strong:
          'Led the consulting club’s 6-person team to the national finals of [competition] (2nd of [N] teams) with a cost-reduction case for a D2C brand.',
      },
      {
        weak: 'Handled operations for the plant.',
        strong:
          'Cut changeover time on 2 packaging lines from 46 to 31 minutes with a SMED workshop; output rose 6% with no new capex.',
      },
      {
        weak: 'Good at Excel and PowerPoint.',
        strong:
          'Built the scenario model behind a ₹[X] crore pricing decision: 3 scenarios, 12 SKUs, sensitivity on volume; presented it to the business head in 10 slides.',
      },
    ],
    resumeTips: [
      'One page. Indian campus CVs use the institute’s table format with marks, ranks and positions of responsibility; our Word template follows it.',
      'Every bullet: action, scale and result with a number. Screeners skim for impact, leadership and spikes (ranks, competitions, scholarships).',
      'Show leadership outside work: clubs, sports captaincy, events you ran, with sizes and outcomes.',
      'Laterals: translate industry work into consulting language (problem, analysis, recommendation, result).',
      'Leave out photo, date of birth and marital status. Keep CTC off the CV.',
    ],
    channels: [
      {
        name: 'Campus placements',
        how: 'MBB, Big 4, Accenture Strategy, Kearney and ZS recruit through IIMs, ISB, IITs and top colleges. Shortlists come from CVs; prepare cases months ahead with your consulting club’s casebook.',
        url: IIMB,
      },
      {
        name: 'Firm career pages',
        how: 'McKinsey, BCG, Bain and the Big 4 post off-campus and lateral roles on their own sites. Apply before the stated deadline; rolling processes fill early.',
        url: 'https://www.mckinsey.com/careers/search-jobs/jobs/businessanalyst-15136',
      },
      {
        name: 'Referrals',
        how: 'A referral from a consultant gets your CV read. Ask for a 15-minute call first, then ask if they would refer you; send a one-line summary and your CV.',
      },
      {
        name: 'Case competitions and internships',
        how: 'Summer internships convert to pre-placement offers, and national case competitions put your name in front of firm recruiters.',
      },
    ],
    outreach: {
      title: 'A short note to a consultant at the firm',
      body: 'Hi [Name], I am a [year/role] at [college/company] preparing for [Firm]’s [Business Analyst/Consultant] process.\n\nI read [one specific thing: a report, an article, their practice area] and would value 15 minutes on what the work in [practice/office] is like.\n\nOne line on me: [best result with a number].\n\nWould you have time this week or next?',
      note: 'Ask for advice, not a referral, in the first message. If the call goes well, ask whether they would be comfortable referring you.',
    },
    proofOfWork: {
      title: 'Bring one sized, sourced idea to every interview',
      why: 'Interviewers ask “what is a big change coming?” (EY-Parthenon, Dec 2025) and “how is Ola doing?” (BCG). A prepared point of view with numbers shows you already think like a consultant.',
      steps: [
        'Pick one industry the firm works in and one live question (for example, quick commerce profitability).',
        'Size it in one page: a driver tree and 4–5 sourced numbers.',
        'Write the answer first, then 3 reasons and one risk.',
        'Practise saying it in 60 seconds, then in 3 minutes when they dig in.',
      ],
    },
  },
  process: [
    {
      companyType: 'McKinsey (official)',
      rounds: [
        'Solve: “a gamified assessment that tests your natural problem-solving abilities” (most consulting roles)',
        'Interviews that pair a Personal Experience Interview with a problem-solving case',
        'Prepare two personal examples for each of the four areas McKinsey lists on its interviewing page',
        'Rounds and order are confirmed by your recruiter',
      ],
    },
    {
      companyType: 'BCG (official)',
      rounds: [
        'US: application, skills interview, case interview, team interview',
        'Switzerland (graduates): a 30-minute cognitive test, then a virtual 45-minute case',
        'Then three in-person case interviews in the Zurich office before an offer',
        'India campus (reported, Mar 2023): an HR round and 2–3 case rounds',
      ],
    },
    {
      companyType: 'Kearney (official, Belgium) and Bain',
      rounds: [
        'Kearney: CV and cover letter, screening, then 3 rounds of 2 interviews',
        'Kearney rounds: an SBA/Associate, then a Manager/Principal, then a Partner',
        'Bain: application review, a possible recruiter call, then several interview rounds with cases',
        'Bain says it is “not looking for a single right answer”, but for how you structure and build on ideas',
      ],
    },
    {
      companyType: 'What candidates reported',
      rounds: [
        'McKinsey BA India (AmbitionBox): 2 online games, then a case + fit round, then a case on energy',
        'EY-Parthenon (Glassdoor, Dec 2025): 2 virtual assessments (maths and video), 2 cases of 30 minutes, then a partner behavioural round and 2 more cases',
        'Accenture Strategy India (Medium): CV shortlist, a PEI + guesstimate round, a partner case round, then a short final chat',
        'ZS Business Operations Associate (Glassdoor, Oct 2025): a case on customer performance and incentive compensation, then a CV and values call',
      ],
    },
  ],
  pay: {
    title: 'Pay: Levels.fyi by firm and level, job posts, and campus offers',
    headline: 'India ₹25.2 LPA median (Levels.fyi) · US $160K',
    intro:
      'Levels.fyi shows a median total pay of ₹25.2 LPA for management consultants in India (300+ salaries, updated Nov 26, 2026) and $160,000 in the US (1,263 salaries, updated Nov 8, 2026). Pay jumps at the post-MBA level: at McKinsey US, a Business Analyst is reported at $125K and an Associate at $217K. Big firms’ India posts do not state pay; the three India posts we found with a usable band are from smaller firms.',
    tables: [
      {
        region: 'India: Levels.fyi total pay (self-reported)',
        tab: 'India · Levels.fyi',
        currency: 'INR (₹, lakh per annum, total pay)',
        rows: [
          {
            band: 'All firms, median (300+ salaries)',
            experience: 'All levels',
            value: '₹25.2 LPA',
            url: LEVELS_IN,
          },
          {
            band: 'PwC India, Associate',
            experience: 'Entry',
            value: '₹16.1 LPA',
            url: 'https://www.levels.fyi/companies/pwc/salaries/management-consultant/locations/india',
          },
          {
            band: 'Accenture (Bengaluru), Analyst',
            experience: 'Entry',
            value: '₹26.3 LPA',
            url: 'https://www.levels.fyi/companies/accenture/salaries/management-consultant/locations/greater-bengaluru',
          },
          {
            band: 'Accenture (Bengaluru), Consultant',
            experience: 'Mid',
            value: '₹35.9 LPA',
            url: 'https://www.levels.fyi/companies/accenture/salaries/management-consultant/locations/greater-bengaluru',
          },
          {
            band: 'Accenture (Bengaluru), Manager',
            experience: 'Senior',
            value: '₹49.4 LPA',
            url: 'https://www.levels.fyi/companies/accenture/salaries/management-consultant/locations/greater-bengaluru',
          },
          {
            band: 'PwC India, Manager',
            experience: 'Senior',
            value: '₹52.2 LPA',
            url: 'https://www.levels.fyi/companies/pwc/salaries/management-consultant/locations/india',
          },
        ],
        note: 'Levels.fyi figures are total pay (base plus bonus) reported by people in the role. Firm medians: PwC India ₹22.0 LPA (updated Nov 6, 2026), Accenture Bengaluru ₹32.2 LPA (updated Nov 26, 2026). Levels.fyi does not show report counts for each level, so treat it as a guide.',
        sourceLabel: 'Levels.fyi',
        sourceUrl: LEVELS_IN,
        asOf: 'Dec 1, 2026',
      },
      {
        region: 'India: job posts with stated pay',
        tab: 'India · job posts',
        currency: 'INR (₹, lakh per annum, as posted)',
        rows: [
          {
            band: 'Business Consulting Analyst, Mumbai (via 1HResource)',
            experience: '3–5 yrs',
            value: '₹5–7 LPA',
            url: 'https://cutshort.io/job/Business-Consulting-Analyst-Mumbai-1HResource-Solutions-RQfxCQHW',
          },
          {
            band: 'IBC Consultants, Strategy Consultant, remote / Pune',
            experience: '1–3 yrs',
            value: '₹10–15 LPA',
            url: 'https://cutshort.io/job/Strategy-Consultants-IBC-Consultants-mx4mekaa',
          },
          {
            band: 'Technology Strategy Consultant, Hyderabad (via Weekday)',
            experience: '7–9 yrs',
            value: '₹22–28 LPA',
            url: 'https://apply.workable.com/weekday-1/jobs/view/0B638096EC.md',
          },
        ],
        note: 'Only three India posts we opened stated a usable band, all from smaller firms or recruiters (posted Apr–Aug 2026). A Michael Page post for a global firm’s consulting manager printed ₹60.00–60.01 LPA, which looks like a placeholder, so it is left out. McKinsey, BCG, Bain, the Big 4 and Accenture Strategy India posts give no pay. For campus offers, see the IIM numbers below.',
        sourceLabel: 'Cutshort, Workable and Michael Page job posts',
        sourceUrl: 'https://cutshort.io/job/Strategy-Consultants-IBC-Consultants-mx4mekaa',
        asOf: 'Dec 1, 2026',
      },
      {
        region: 'United States: Levels.fyi total pay (self-reported)',
        tab: 'US · Levels.fyi',
        currency: 'USD (total pay per year)',
        rows: [
          {
            band: 'All firms, median (1,263 salaries)',
            experience: 'All levels',
            value: '$160K',
            url: LEVELS_US,
          },
          {
            band: 'Deloitte, Analyst',
            experience: 'Entry',
            value: '$92.8K',
            url: 'https://www.levels.fyi/companies/deloitte/salaries/management-consultant',
          },
          {
            band: 'BCG, Associate',
            experience: 'Entry',
            value: '$117K',
            url: 'https://www.levels.fyi/companies/bcg/salaries/management-consultant',
          },
          {
            band: 'McKinsey, Business Analyst',
            experience: 'Entry',
            value: '$125K',
            url: 'https://www.levels.fyi/companies/mckinsey/salaries/management-consultant',
          },
          {
            band: 'Bain, Associate Consultant',
            experience: 'Entry',
            value: '$129K',
            url: 'https://www.levels.fyi/companies/bain/salaries/management-consultant',
          },
          {
            band: 'Deloitte, Senior Consultant',
            experience: 'Mid',
            value: '$178K',
            url: 'https://www.levels.fyi/companies/deloitte/salaries/management-consultant',
          },
          {
            band: 'BCG, Consultant (post-MBA)',
            experience: 'Post-MBA',
            value: '$215K',
            url: 'https://www.levels.fyi/companies/bcg/salaries/management-consultant',
          },
          {
            band: 'McKinsey, Associate (post-MBA)',
            experience: 'Post-MBA',
            value: '$217K',
            url: 'https://www.levels.fyi/companies/mckinsey/salaries/management-consultant',
          },
          {
            band: 'Bain, Consultant (post-MBA)',
            experience: 'Post-MBA',
            value: '$227K',
            url: 'https://www.levels.fyi/companies/bain/salaries/management-consultant',
          },
        ],
        note: 'Firm medians on Levels.fyi: BCG $235K (updated Oct 31, 2026), Bain $221K (Nov 8), McKinsey $220K (Nov 23), Deloitte $195K (Nov 28). Associate (McKinsey) and Consultant (BCG, Bain) are the usual post-MBA entry points; the rows marked Entry sit below them.',
        sourceLabel: 'Levels.fyi',
        sourceUrl: LEVELS_US,
        asOf: 'Dec 1, 2026',
      },
      {
        region: 'United States: job posts with stated pay',
        tab: 'US · job posts',
        currency: 'USD (salary per year, as posted)',
        rows: [
          {
            band: 'PwC Strategy&, Associate, Chicago / New York',
            experience: 'Entry',
            value: '$61K–100K',
            url: 'https://jobs.us.pwc.com/job/chicago/strategy-and-associate-summer-fall-2026/932/85911887472',
          },
          {
            band: 'PwC Strategy&, Senior Associate, 10 US cities',
            experience: '3+ yrs, MBA',
            value: '$77K–202K',
            url: 'https://jobs.us.pwc.com/job/los-angeles/strategy-and-senior-associate-summer-fall-2026/932/85803555744',
          },
          {
            band: 'EY-Parthenon, Senior Associate / Consultant, New York (base)',
            experience: '2+ yrs',
            value: '$130K–205K',
            url: 'https://careers.ey.com/ey/job/New-York-EY-Parthenon-Strategy-and-Execution-Tech-PE-Value-Creation-Senior-Associate-Consultant-NY-10001-8604/1453912933/',
          },
        ],
        note: 'US pay-transparency laws make firms print ranges; one range covers several cities and levels, so it is wide. PwC adds a possible discretionary bonus. EY-Parthenon’s post was dated Nov 3, 2026.',
        sourceLabel: 'PwC and EY career sites',
        sourceUrl:
          'https://jobs.us.pwc.com/job/chicago/strategy-and-associate-summer-fall-2026/932/85911887472',
        asOf: 'Dec 1, 2026',
      },
    ],
    crossCheck:
      'Campus pay sits above the India Levels.fyi median because the sample is different: IIM Calcutta’s 2026 batch reported an overall average of ₹36 LPA and a median of ₹35 LPA across all sectors (Careers360, Feb 26, 2026), with consulting taking 206 of 542 offers (38%). IIM Indore says consulting was 41% of its 2026 final offers. No institute we opened publishes a consulting-only median.',
  },
  hiring: {
    title: 'Who makes the most consulting offers at IIM Bangalore (2026 finals)',
    intro:
      'Campus placement reports are the most reliable public count of consulting hiring in India. At IIM Bangalore’s 2024–26 PGP and PGPBA final placements, 24 consulting firms made 267 of 664 offers. The page itself says consulting was “45% of total offers”; the firm list adds up to 267 of 664, or 40%. At IIM Ahmedabad (Mar 2026), BCG made 33 offers, McKinsey 21 and Bain 20.',
    countLabel: 'Offers',
    figureSub:
      'Final placement offers by firm, IIM Bangalore PGP + PGPBA 2024–26. Firms with 5 or more offers shown; the other 10 consulting firms made 1–3 each.',
    companies: [
      { name: 'Accenture Strategy', count: 94, segment: 'Strategy arm of a services firm' },
      { name: 'Boston Consulting Group', count: 27, segment: 'MBB' },
      { name: 'Bain & Company', count: 23, segment: 'MBB' },
      { name: 'EY-Parthenon India', count: 22, segment: 'Big 4 strategy' },
      { name: 'Kearney', count: 13, segment: 'Strategy house' },
      { name: 'Tata Consultancy Services', count: 11, segment: 'IT consulting' },
      { name: 'Deloitte', count: 10, segment: 'Big 4' },
      { name: 'Fujitsu Consulting', count: 10, segment: 'IT consulting' },
      { name: 'McKinsey & Company', count: 9, segment: 'MBB' },
      { name: 'Accenture Technology Consulting', count: 7, segment: 'IT consulting' },
      { name: 'Alvarez & Marsal', count: 7, segment: 'Restructuring and advisory' },
      { name: 'Oliver Wyman', count: 6, segment: 'Strategy house' },
      { name: 'PwC', count: 6, segment: 'Big 4' },
      { name: 'KPMG', count: 5, segment: 'Big 4' },
    ],
    method:
      'Copied from IIM Bangalore’s placement release (Bengaluru, 20 March 2026), which lists every consulting firm with its offer count. One school’s numbers, not the whole market: firms such as McKinsey hire fewer people per campus but visit many campuses. IIMB’s consulting bucket is “Strategy/Advisory/Technology”, so it includes IT consulting firms such as TCS and Fujitsu Consulting.',
    sourceLabel: 'IIM Bangalore placement release',
    sourceUrl: IIMB,
    asOf: 'Mar 20, 2026',
  },
  questionGroups: [
    {
      id: 'fit',
      title: 'Fit and personal experience (PEI)',
      blurb:
        'Every firm runs a fit round, and McKinsey pairs a Personal Experience Interview with each case. Prepare 5–6 stories with numbers: leading a team, influencing someone, a setback, an achievement, a conflict, a time you changed your mind.',
      questions: [
        {
          q: 'Why consulting, and why this firm?',
          answer:
            'Give two reasons that are about the work, not the brand: you like solving a new problem every few weeks, and you want to learn fast across industries with strong people.\n\nProve each with something you did: a project, a case competition, an internship where you enjoyed structuring a messy problem.\n\nFor “why this firm”, name something specific you learned from a conversation with someone there or from their work in a sector you care about. “Prestige” and “exit options” are true for everyone and say nothing about you.',
          lookFor:
            'Real reasons tied to evidence, and a firm-specific point from a conversation or their work.',
          criteria: [
            'Two reasons about the work itself',
            'Evidence from something you did',
            'One firm-specific point, ideally from a person you spoke to',
          ],
        },
        {
          q: 'Tell me about a time where you led a team.',
          answer:
            'Use one story, told in about 2 minutes: the situation and the stakes, what was going wrong, what you personally did, and the result with a number.\n\nThe middle matters most. Interviewers in a PEI dig 3–4 levels deep: why did you choose that, what did the others think, what would you do differently. Have the details ready (names of roles, dates, numbers).\n\nPick a story where the team was not easy to lead: a deadline slipping, a disagreement, a member who was not delivering.',
          lookFor:
            'Personal actions (I, not we), a real obstacle, and details that hold up when probed.',
          criteria: [
            'Clear stakes and obstacle',
            'Your own actions, step by step',
            'Result with a number',
            'Holds up under 3 follow-up questions',
          ],
          source: { label: 'McKinsey Business Analyst, India (AmbitionBox)', url: AB_MCK },
          round: 'Personal experience interview',
        },
        {
          q: 'Tell me about a proud achievement.',
          answer:
            'Choose an achievement that needed effort over time and shows a trait consultants need: persistence, learning fast, leading others.\n\nSay why it was hard (the base rate, the competition, the constraint), what you did differently, and the result.\n\nEnd with what it taught you and how it shows up in how you work now. Avoid achievements that are just a title or a mark with no story.',
          lookFor: 'Why it was hard, what you did, and a link to how you work today.',
          criteria: ['Shows why it was hard', 'Your actions, not luck', 'A lesson you still use'],
          source: { label: 'EY-Parthenon Associate Consultant (Glassdoor)', url: EYP_GD },
          reportedAt: 'Feb 2026',
          round: 'Behavioural',
        },
        {
          q: 'How would you handle a client who doesn’t trust you?',
          answer:
            'Start by finding out why: are you new, young, from an outside team, or did a past number turn out wrong?\n\nThen earn trust in small steps: deliver one quick, accurate piece of work; show your sources; involve the client in the analysis so it is their answer too; and be honest about what you do not know yet.\n\nIf you have a real example (a sceptical manager, a professor, a client in an internship), tell it in this order.',
          lookFor: 'Diagnosis before action, small reliable wins, transparency.',
          criteria: [
            'Asks why they don’t trust you',
            'Quick, accurate early win',
            'Shares sources and involves them',
          ],
          source: {
            label: 'ZS BTSA (technology track), India campus (LeetCode Discuss)',
            url: ZS_LC,
          },
          reportedAt: '2026',
          round: 'Managerial',
        },
        {
          q: 'Give me two reasons why you wouldn’t want to go into consulting. How will you overcome them?',
          answer:
            'This tests self-awareness. Give two real downsides, such as long and unpredictable hours, frequent travel, or not seeing your recommendations implemented.\n\nFor each, say how you have handled something similar (a tough internship, a long project) and what you will do (protect one fixed commitment a week; pick projects that include implementation).\n\nDo not pretend there are none, and do not pick a downside that disqualifies you, such as disliking ambiguity.',
          lookFor: 'Honest trade-offs and a credible plan, without undermining fit.',
          criteria: [
            'Two real downsides',
            'Evidence you have coped before',
            'A specific plan for each',
          ],
          source: {
            label: 'Kearney Consultant, IIM Lucknow campus (AmbitionBox)',
            url: AB_KEARNEY,
          },
          reportedAt: 'Mar 2023',
          round: 'HR',
        },
        {
          q: 'What is a big change coming?',
          answer:
            'This is a test of business curiosity. Pick one change you can talk about for five minutes, in an industry the firm serves: AI agents in customer service, quick commerce in Indian retail, the new labour codes, EV adoption.\n\nGive it a structure: what is changing, how big it is (one or two numbers you trust), who wins and loses, and what a client should do now.\n\nEnd with your own view. Interviewers will push back to see if you can defend it.',
          lookFor: 'A specific change, a number or two, winners and losers, and your own view.',
          criteria: [
            'One specific change',
            'Sized with a number',
            'Who wins and loses',
            'A clear point of view',
          ],
          source: { label: 'EY-Parthenon Associate Consultant (Glassdoor)', url: EYP_GD },
          reportedAt: 'Dec 2025',
        },
        {
          q: 'How is Ola doing right now? What do you think is the way forward for Ola?',
          answer:
            'Treat it as a mini case. First say which Ola you mean (the ride-hailing business or Ola Electric), and give two or three facts you know, with dates.\n\nThen structure: the market and competition, the company’s economics, and its options. Pick one recommendation and say what you would need to believe for it to work.\n\nIf you do not know recent numbers, say so and reason from what you do know. Bluffing a figure is worse than admitting a gap.',
          lookFor: 'Facts with dates, a quick structure and one committed recommendation.',
          criteria: [
            'Clarifies which business',
            'A few dated facts, no bluffing',
            'One recommendation with conditions',
          ],
          source: { label: 'BCG Consultant, India campus (AmbitionBox)', url: AB_BCG },
          reportedAt: 'Mar 2023',
          round: 'HR',
        },
      ],
    },
    {
      id: 'official',
      title: 'The firms’ own practice cases',
      blurb:
        'McKinsey, Bain and Oliver Wyman publish real practice cases. Do these first: they show exactly what each firm asks. Two of them are worked through below with the firms’ own numbers.',
      questions: [
        {
          q: 'Bain, Coffee Shop Co.: a friend wants to open a coffee shop in Cambridge, England. How much coffee does she need to sell to break even in the first year?',
          answer:
            'Bain’s case gives the numbers: £3 a cup, a variable cost of £1 a cup, £245,610 to open the shop and £163,740 a year to run it.\n\nFirst-year fixed costs = £245,610 + £163,740 = £409,350. Each cup contributes £3 − £1 = £2. Break-even = £409,350 ÷ £2 = 204,675 cups, or about 561 cups a day over 365 days.\n\nBain’s answer key sizes the market at about 7,000,000 cups a year, so break-even needs about 3% of it (204,675 ÷ 7,000,000 = 2.9%). Then judge it: is 561 cups a day realistic for one shop, and what could make it work (location, a second revenue line, lower set-up cost)?',
          lookFor: 'Correct break-even maths said out loud, and a judgement beyond the number.',
          criteria: [
            'Separates one-off and running costs',
            'Contribution per cup = price − variable cost',
            'Converts to cups a day and share of market',
            'Gives a recommendation with risks',
          ],
          source: {
            label: 'Bain: Coffee Shop Co. practice case',
            url: 'https://www.bain.com/careers/interview-prep/case-library/coffee-case-study',
          },
          round: 'Official practice case',
          official: true,
        },
        {
          q: 'Oliver Wyman: an Indian oil and gas company is considering the drinking-water distribution business. Size the domestic potable water market in Bangalore and say whether to enter.',
          answer:
            'Oliver Wyman’s case gives 12 million people (3 million households) and demand of 2,500,000 kilolitres (kL) a day, with low- and middle-income homes at 90% of the population.\n\nAt a 10% share the company sells 250,000 kL a day. At ₹10 per kL over 300 days, revenue = 250,000 × ₹10 × 300 = ₹75 crore a year. Costs: ₹20 crore fixed plus ₹5 per kL × 250,000 × 300 = ₹37.5 crore variable, so ₹57.5 crore. Profit before tax = ₹17.5 crore.\n\nWith ₹200 crore of capex, payback = 200 ÷ 17.5 = 11.4 years, against the client’s 5-year requirement. Recommend not entering on these terms, then name what would change it: a higher price, a larger share, lower capex or a partner.',
          lookFor: 'Clean maths that reconciles, and a recommendation tied to the client’s hurdle.',
          criteria: [
            'Revenue, cost and profit step by step',
            'Payback compared with the 5-year target',
            'Clear go/no-go',
            'Levers that would change the answer',
          ],
          source: {
            label: 'Oliver Wyman practice case',
            url: 'https://www.oliverwyman.com/careers/entry-level/interview-preparation/oil-gas-price-strategy-case-interview.html',
          },
          round: 'Official practice case',
          official: true,
        },
        {
          q: 'McKinsey, Diconsa: the Gates Foundation asks whether a chain of 22,000 stores in rural Mexico could and should be used to offer basic financial services. What should the team investigate?',
          answer:
            'Lay out an issue tree with three branches.\n\nCustomers: do remote families need these services (benefits collection, savings, payments), and would they trust a store to provide them?\n\nThe stores: do they have the cash, security, connectivity and staff skills; what would it cost to equip them?\n\nThe economics and risks: who pays, what each party gains (families save travel time and money, the state saves cost, stores get footfall), and the risks (fraud, cash theft, regulation).\n\nThen say which branch you would test first and why: usually the customer need, because nothing else matters without it.',
          lookFor:
            'A clear, non-overlapping structure covering customer, operations and economics.',
          criteria: [
            'Three or four distinct branches',
            'Covers customers, stores and economics',
            'Picks where to start',
          ],
          source: {
            label: 'McKinsey: Diconsa practice case',
            url: 'https://www.mckinsey.com/careers/interviewing/diconsa',
          },
          round: 'Official practice case',
          official: true,
        },
        {
          q: 'McKinsey, Beautify: a cosmetics company wants to move in-store beauty advisers to virtual selling. What should it consider when shifting these employees to new responsibilities?',
          answer:
            'Split it into the people, the customers and the business.\n\nPeople: do the advisers have the skills for video and social selling, how will they be trained and paid, and will the best ones stay?\n\nCustomers: which customers want virtual advice, and what would make them switch (convenience, expert advice, trying products)?\n\nBusiness: the investment in technology and training, the effect on store sales, and how to measure success.\n\nThe case later asks how many years until the investment turns profitable; set up that maths as cumulative profit against the up-front cost.',
          lookFor: 'Considers employees, customers and economics, not only technology.',
          criteria: [
            'Employee skills, pay and retention',
            'Customer willingness to switch',
            'Investment and payback logic',
          ],
          source: {
            label: 'McKinsey: Beautify practice case',
            url: 'https://www.mckinsey.com/careers/interviewing/beautify',
          },
          round: 'Official practice case',
          official: true,
        },
        {
          q: 'McKinsey, Talbot Trucks: a European truck maker is assessing electric trucks. What is the maximum price it can charge for an eTruck?',
          answer:
            'Customers buy trucks on total cost of ownership (TCO): purchase price plus running costs (energy, maintenance, tolls, taxes) over the truck’s life, minus resale.\n\nSo the most a buyer would pay is the price at which the eTruck’s TCO equals the diesel truck’s TCO: maximum eTruck price = diesel TCO − eTruck running costs over the same life (plus or minus any resale gap).\n\nState the formula before touching the case’s numbers, then compute it, then sanity-check it: subsidies, charging infrastructure and uncertainty about battery life all change what a buyer will accept.',
          lookFor: 'Frames the price from the customer’s total cost, not the maker’s cost.',
          criteria: [
            'Uses total cost of ownership',
            'Sets up the formula before computing',
            'Sanity-checks with real-world factors',
          ],
          source: {
            label: 'McKinsey: Talbot Trucks practice case',
            url: 'https://www.mckinsey.com/careers/interviewing/talbot-trucks',
          },
          round: 'Official practice case',
          official: true,
        },
        {
          q: 'McKinsey, Electro-Light: SuperSoda, a top-three US beverage maker, is deciding whether to launch a flavoured sports drink. What key factors should it consider?',
          answer:
            'Four buckets: the market (size and growth of sports drinks, segments that want low sugar), competition (leaders’ share and how they would react), the company (brand fit, production and distribution it already has, cannibalisation of its own drinks) and the economics (price, cost, marketing spend, break-even volume).\n\nSay which bucket matters most for this client. For a big beverage maker with distribution in place, the question is usually whether it can win share against entrenched brands without eating its own sales.',
          lookFor: 'A complete structure and a view on which factor decides it.',
          criteria: [
            'Market, competition, company, economics',
            'Mentions cannibalisation',
            'Prioritises one factor',
          ],
          source: {
            label: 'McKinsey: Electro-Light practice case',
            url: 'https://mckinsey.com/careers/interviewing/electrolight',
          },
          round: 'Official practice case',
          official: true,
        },
        {
          q: 'McKinsey, national education: the government of Loravia wants to improve the quantity and quality of its schools. What would you investigate to diagnose the current system?',
          answer:
            'Structure by the outcome and its drivers. Outcomes: enrolment, attendance, learning levels, completion.\n\nDrivers: supply (schools, teachers, seats, distance), quality (teacher training, curriculum, materials, testing), demand (cost to families, child labour, value parents see) and system (funding, governance, data).\n\nAsk for data by region and income group, because averages hide the gaps. The case also asks how many fewer schools Loravia would need at a neighbour’s average school size: reduction = today’s number of schools − (total students ÷ the neighbour’s average school size).',
          lookFor: 'Outcomes first, then drivers on supply, quality, demand and system.',
          criteria: [
            'Defines outcomes',
            'Supply, quality, demand, system',
            'Asks for segmented data',
          ],
          source: {
            label: 'McKinsey: national education practice case',
            url: 'https://www.mckinsey.com/careers/interviewing/national-education',
          },
          round: 'Official practice case',
          official: true,
        },
      ],
    },
    {
      id: 'drill',
      title: 'Structures and case maths drill',
      blurb:
        'Two drills to do before any live case: pick the opening structure for each case type, and do the maths that comes up in almost every case in your head, out loud.',
      questions: [
        {
          q: 'Which opening structure fits which case type?',
          answer:
            'Profitability (“profits are falling”): profit = revenue (price × volume, by product and segment) − cost (fixed and variable). Find which line moved first.\n\nMarket entry (“should we enter India?”): market attractiveness, ability to win, mode of entry, economics and risks.\n\nGrowth (“grow 15% a year”): the gap first, then existing products in existing markets, new markets, new products, acquisitions.\n\nPricing: what customers will pay (value), what competitors charge, and what it costs; then the volume effect.\n\nM&A or investment (“should the PE fund buy this hospital?”): the market, the target’s position, synergies or improvements, price and return, risks.\n\nOperations or levers (“cut loan turnaround to one-tenth”): map the process, find where the time or cost goes, then levers by type.\n\nNever recite a framework by name. Adapt the buckets to the client’s words, and say which bucket you will test first.',
          lookFor: 'A structure that fits the question asked, with a stated starting point.',
          criteria: [
            'Matches the structure to the case type',
            'Uses the client’s own words for the buckets',
            'Says which bucket to test first',
          ],
        },
        {
          q: 'Case maths drill: can you do these in your head in under 30 seconds each?',
          answer:
            '1. 15% of ₹840 crore = ₹126 crore (10% is 84, 5% is 42).\n\n2. Revenue grows from ₹200 crore to ₹250 crore: growth = 50 ÷ 200 = 25%.\n\n3. Break-even: fixed cost ₹12 lakh, price ₹500, variable cost ₹300. Contribution ₹200, so 12,00,000 ÷ 200 = 6,000 units.\n\n4. Payback: ₹200 crore capex, ₹17.5 crore profit a year = 11.4 years (Oliver Wyman’s case).\n\n5. Margin: profit ₹18 crore on revenue ₹120 crore = 15%.\n\n6. Doubling time at 7% growth: about 70 ÷ 7 = 10 years (rule of 70).\n\n7. 1.25 to the power 5 ≈ 3.05, so a 25% return over 5 years about triples the money.\n\n8. 3 crore households × 30% × ₹1,200 a year = ₹1,080 crore.\n\n9. A ₹5 price rise on ₹50 with 8% volume loss: new revenue = 1.10 × 0.92 = 1.012, so revenue rises 1.2%.\n\n10. 450 ÷ 0.15 = 3,000 (dividing by 15% is multiplying by about 6.7).\n\nSay each step out loud and round early: interviewers score clarity and speed, not decimals.',
          lookFor: 'Fast, correct maths said out loud, with rounding and a check.',
          criteria: [
            'Percentages and growth',
            'Break-even and payback',
            'Compounding',
            'States each step out loud',
          ],
        },
      ],
    },
    {
      id: 'guesstimates',
      title: 'Guesstimates candidates reported',
      blurb:
        'Indian campus rounds almost always include a guesstimate. The numbers below are our assumptions to show the method: say yours out loud, round them, and sanity-check the answer from a second angle.',
      questions: [
        {
          q: 'Estimate the number of lift rounds between 8 AM and 9 AM on weekdays.',
          answer:
            'Clarify the building: assume a 12-floor office tower with 4 lifts and 1,200 people arriving between 8 and 9 AM.\n\nDemand: assume 75% take the lift (the rest use stairs or work on low floors) = 900 riders. At about 10 people per trip up, that is 90 round trips.\n\nCapacity check: a round trip takes about 2.5 minutes, so 4 lifts can make 4 × (60 ÷ 2.5) = 96 trips an hour. 90 fits under 96, so the answer is about 90 rounds, with lifts nearly full at peak.\n\nThe capacity check is what interviewers remember: it shows you tested your answer.',
          lookFor: 'A clarified scenario, demand built from people, and a capacity check.',
          criteria: [
            'States the building assumptions',
            'Demand from people and trip size',
            'Capacity sanity check',
          ],
          source: {
            label: 'ZS BTSA (technology track), India campus (LeetCode Discuss)',
            url: ZS_LC,
          },
          reportedAt: '2026',
          round: 'Guesstimate',
        },
        {
          q: 'Estimate the daily electricity bill of the college.',
          answer:
            'Build it from the loads. Assume a campus of 3,000 students.\n\nClassrooms: 60 rooms × about 1 kW (fans and lights) × 8 hours = 480 kWh. Labs: 20 × 5 kW × 6 hours = 600 kWh. Hostels: 1,500 rooms × 0.3 kW × 10 hours = 4,500 kWh. Offices with AC: 40 × 1.5 kW × 8 hours = 480 kWh. Total ≈ 6,060 kWh.\n\nAt an assumed ₹9 per unit, the bill is about ₹54,500 a day. Say what would move it most: hostel load and the season (AC in summer), and check your state’s actual tariff.',
          lookFor: 'A load-by-area build-up, a tariff assumption and the biggest driver.',
          criteria: [
            'Splits the campus into areas',
            'Power × hours for each',
            'Tariff applied and named as an assumption',
          ],
          source: {
            label: 'ZS BTSA (technology track), India campus (LeetCode Discuss)',
            url: ZS_LC,
          },
          reportedAt: '2026',
          round: 'Guesstimate',
        },
        {
          q: 'Guesstimate the market size for JEE preparation coaching.',
          answer:
            'Define the market: annual spend on JEE coaching in India, online and offline.\n\nAssume about 12 lakh candidates a year (check the latest NTA count) and that 60% pay for coaching = 7.2 lakh students. Split: 40% offline at ₹1.5 lakh a year = ₹4,320 crore; 60% online at ₹20,000 a year = ₹864 crore. One cohort-year ≈ ₹5,184 crore.\n\nStudents coach for about 1.5 years on average, so about 1.5 cohorts are paying in any year: 1.5 × ₹5,184 ≈ ₹7,800 crore. Sanity-check against a known player’s revenue if you know one.',
          lookFor: 'A clear definition, segmentation by format and a time adjustment.',
          criteria: [
            'Defines the market',
            'Segments online vs offline',
            'Adjusts for years of coaching',
            'Sanity check',
          ],
          source: { label: 'McKinsey Business Analyst, India (AmbitionBox)', url: AB_MCK },
          round: 'Guesstimate',
        },
        {
          q: 'A new hotel has opened in a metro city in India. How many water bottles will it consume in a year?',
          answer:
            'Clarify: a 150-room business hotel. Assume 75% occupancy, so about 112 rooms are occupied a night.\n\nRooms: 2 complimentary bottles per occupied room a day = 224. Restaurant and banquets: about 300 covers a day, half of them taking a bottle = 150. Total ≈ 374 bottles a day.\n\nA year: 374 × 365 ≈ 1.37 lakh bottles. Mention what changes it: hotel class, conference business and whether the hotel has moved to glass bottles.',
          lookFor: 'Segments rooms and food service, and uses occupancy.',
          criteria: [
            'Clarifies hotel size and type',
            'Occupancy applied',
            'Rooms plus food and beverage',
            'Annualised',
          ],
          source: { label: 'BCG Consultant, India campus (AmbitionBox)', url: AB_BCG },
          reportedAt: 'Mar 2023',
          round: 'Guesstimate',
        },
        {
          q: 'Estimate the number of people who would need a meditation application in India.',
          answer:
            'Start from smartphone users; assume about 70 crore in India.\n\nNarrow to the target: urban and semi-urban adults aged 18–45 with stress and some spare income, say 40% = 28 crore. Of those, assume 10% are aware of and interested in mental-wellness apps = 2.8 crore potential users.\n\nPaying users are a smaller slice: if 5% pay, that is about 14 lakh. Give both numbers and say which one the client cares about (downloads for an ad model, payers for a subscription).',
          lookFor: 'A funnel from population to need to payers, with each filter explained.',
          criteria: [
            'Starts from a sensible base',
            'Each filter justified',
            'Separates users from payers',
          ],
          source: { label: 'Accenture Strategy, India (Medium)', url: ACN_MEDIUM },
          round: 'Guesstimate',
        },
        {
          q: 'Estimate the market size for all kinds of legal books in India (company law, criminal law and so on).',
          answer:
            'Segment by buyer. Lawyers: assume about 15 lakh practising advocates (check Bar Council data), 40% buy books at about ₹8,000 a year = ₹480 crore.\n\nLaw students: assume 6 lakh students at ₹5,000 a year = ₹300 crore. Institutions: about 1,500 law colleges at ₹5 lakh each = ₹75 crore, plus courts, firms and corporate legal teams at an assumed ₹100 crore.\n\nTotal ≈ ₹955 crore, so roughly ₹950 crore a year. Note the shift to online databases, which may be cutting print spend.',
          lookFor: 'Buyer segmentation and a trend that affects the number.',
          criteria: [
            'Segments by buyer type',
            'Spend per buyer stated',
            'Mentions digital substitution',
          ],
          source: {
            label: 'Kearney Consultant, IIM Lucknow campus (AmbitionBox)',
            url: AB_KEARNEY,
          },
          reportedAt: 'Mar 2023',
          round: 'Guesstimate',
        },
        {
          q: 'Estimate the number of unemployed people in a large state like Uttar Pradesh, then suggest ways to solve unemployment.',
          answer:
            'Population: assume 24 crore. Working age (15–59) at 62% = 14.9 crore. Labour force participation at 55% = 8.2 crore in the labour force. At an assumed 4% unemployment rate, about 33 lakh people are unemployed.\n\nThen structure solutions by supply and demand of jobs: demand (manufacturing clusters, MSME credit, tourism, agri-processing), supply (skills matched to those sectors, apprenticeships) and matching (job portals, placement fairs, migration support).\n\nPick two levers you would start with and why. The candidate who reported this was then asked to solve the problem, so leave time for it.',
          lookFor: 'Correct labour-force logic, then a structured solution.',
          criteria: [
            'Uses working-age and participation filters',
            'Applies a rate to the labour force',
            'Solutions on demand, supply and matching',
          ],
          source: { label: 'EY-Parthenon Associate Consultant, Mumbai (Glassdoor)', url: EYP_GD },
          reportedAt: 'Mar 2025',
          round: 'Guesstimate + case',
        },
        {
          q: 'Guesstimate the number of ATMs in Kozhikode.',
          answer:
            'Demand side: assume 20 lakh people in the urban area, 75% adults = 15 lakh, 80% with debit cards = 12 lakh. At 2 withdrawals a month, that is 24 lakh a month, or about 80,000 a day.\n\nAn ATM handles about 100 transactions a day, so about 800 ATMs.\n\nCheck from the supply side: assume about 400 bank branches with 1.5 ATMs each = 600, plus about 200 standalone ATMs = 800. The two methods agree here; if they did not, say which assumption you trust less (UPI has reduced cash withdrawals).',
          lookFor: 'A demand build-up, a capacity per ATM, and a supply-side check.',
          criteria: [
            'Demand from adults and frequency',
            'Capacity per machine',
            'Second method to check',
          ],
          source: { label: 'Deloitte, India MBA (InsideIIM)', url: INSIDEIIM },
          reportedAt: 'Oct 2022',
          round: 'Guesstimate',
        },
      ],
    },
    {
      id: 'cases',
      title: 'Business cases candidates reported',
      blurb:
        'Most reported India cases are growth, market entry, profitability or a lever hunt. Clarify the goal, give a structure, ask for data, and finish with a recommendation.',
      questions: [
        {
          q: 'Our client is an NBFC and wants to cut its loan turnaround time to one-tenth of today. Identify the levers.',
          answer:
            'Map the loan journey first: application, document collection, verification (KYC, income, credit bureau), underwriting, approval, agreement, disbursal. Ask how long each step takes today and where the waiting is.\n\nLevers by type: digitise (e-KYC, account aggregator data instead of bank statements, e-sign), automate (rule-based or model-based approval for small, low-risk loans), redesign (run checks in parallel, cut hand-offs), and policy (fewer documents for repeat customers).\n\nA 10x cut usually needs straight-through processing for a large share of loans. Name the risk: faster approvals can raise defaults, so track credit quality alongside speed.',
          lookFor: 'Process mapping before levers, and a balance between speed and risk.',
          criteria: [
            'Maps the steps and waiting time',
            'Levers grouped by type',
            'Names the credit-risk trade-off',
          ],
          source: { label: 'BCG Consultant, India campus (AmbitionBox)', url: AB_BCG },
          reportedAt: 'Mar 2023',
          round: 'Case',
        },
        {
          q: 'Your client is a leading Asian luxury carmaker. Should it enter India, and if so, how?',
          answer:
            'Four questions decide market entry: is the market attractive (size and growth of luxury cars, duties and taxes, competition), can the client win (brand, product fit, price after import duty), how to enter (import fully built, assemble locally from kits, partner, or build a plant) and do the economics work (volumes needed to break even under each mode).\n\nIndia’s import duties make the mode decision central: compare a low-volume import entry against local assembly at higher volume.\n\nRecommend a mode with a trigger for the next step, for example start with imports in 3–4 metros and move to local assembly past a set annual volume.',
          lookFor: 'A full entry structure and a phased recommendation.',
          criteria: [
            'Market attractiveness',
            'Ability to win',
            'Entry mode compared',
            'Phased recommendation with a trigger',
          ],
          source: {
            label: 'Kearney Consultant, IIM Lucknow campus (AmbitionBox)',
            url: AB_KEARNEY,
          },
          reportedAt: 'Mar 2023',
          round: 'Case',
        },
        {
          q: 'A leading detergent brand’s market share is falling. The client needs your help.',
          answer:
            'Clarify first: share by value or volume, since when, in which regions and channels, and is the whole market growing or shrinking.\n\nThen split the cause: customer (preferences shifting to liquids or cheaper packs), competition (a new entrant, price cuts, quick-commerce private labels), company (price rise, distribution gaps, ad spend cut, product change) and channel (losing shelf space in modern trade or online).\n\nAsk for data to test the most likely branch, then recommend actions for that cause. Share loss in one channel needs a different fix from share loss everywhere.',
          lookFor: 'Clarifying questions, then a cause tree, then data to isolate the cause.',
          criteria: [
            'Clarifies value vs volume and where',
            'Customer, competitor, company, channel',
            'Uses data to isolate the cause',
          ],
          source: {
            label: 'Kearney Consultant, IIM Lucknow campus (AmbitionBox)',
            url: AB_KEARNEY,
          },
          reportedAt: 'Mar 2023',
          round: 'Case',
        },
        {
          q: 'Your client is a commodity fertiliser manufacturer. What strategy would let it sell at a premium?',
          answer:
            'A premium needs a reason the farmer can see. Options: product (customised blends for soil and crop, water-soluble or slow-release grades), service (soil testing, agronomy advice, a helpline), brand and trust (consistent quality, no adulteration), and channel (exclusive retailers, bundling with seeds or credit).\n\nCheck the constraints: urea prices in India are controlled and other mass fertilisers are subsidised, so premiums usually come from specialty products outside the subsidy.\n\nRecommend a pilot: one crop region, a specialty grade plus soil testing, and measure yield gain and repeat purchase.',
          lookFor: 'Ways to create real value, awareness of regulation, and a testable next step.',
          criteria: [
            'Product, service, brand, channel levers',
            'Notes regulated prices',
            'A pilot with a success measure',
          ],
          source: { label: 'BCG, India MBA (InsideIIM)', url: INSIDEIIM },
          reportedAt: 'Oct 2022',
          round: 'Case',
        },
        {
          q: 'A PE firm is evaluating a hospital in Gurgaon. How much should it pay if it wants a 25% IRR over 5 years?',
          answer:
            'Work backwards from the exit. Estimate the hospital’s profit (EBITDA) in year 5 from beds, occupancy and revenue per bed, then apply an exit multiple.\n\nIllustration with assumed numbers: year-5 EBITDA of ₹120 crore at a 15x multiple gives an exit value of ₹1,800 crore. To earn 25% a year for 5 years, the money must grow 1.25⁵ ≈ 3.05 times, so the most the fund can pay today is about ₹1,800 ÷ 3.05 ≈ ₹590 crore (ignoring debt and interim cash).\n\nThen discuss what drives the risk: occupancy ramp, doctor retention, payer mix (insurance vs cash) and the exit multiple itself.',
          lookFor: 'Exit value logic, the compounding maths and the key value drivers.',
          criteria: [
            'Builds exit value from EBITDA × multiple',
            'Discounts at 1.25⁵',
            'Names the drivers and risks',
          ],
          source: { label: 'Bain, India (AmbitionBox)', url: AB_BAIN },
          round: 'Case',
        },
        {
          q: 'Our client makes nets used in fishing, agriculture and construction. It wants to grow 15% a year. Can you help?',
          answer:
            'Start with the gap: how fast is it growing today, and how fast are its three markets growing? If markets grow 6% and the client wants 15%, it must take share or find new markets.\n\nGrowth options: existing products in existing markets (price, distribution, share), new markets (exports, new regions), new products (higher-value nets for aquaculture or shade nets) and acquisitions.\n\nSize each option roughly against the gap and recommend the two that close it fastest with the client’s current capabilities.',
          lookFor: 'Quantifies the growth gap, then a growth matrix tied back to it.',
          criteria: [
            'Quantifies the gap',
            'Organic and inorganic options',
            'Ranks options against the gap',
          ],
          source: { label: 'Bain, India (AmbitionBox)', url: AB_BAIN },
          round: 'Case',
        },
        {
          q: 'A fashion retailer was hit by the pandemic. It has an e-commerce platform it never focused on and wants to grow revenue. Suggest ideas.',
          answer:
            'Revenue = traffic × conversion × order value × repeat rate. Ideas by driver: traffic (marketplace listings, social commerce, influencer content), conversion (better photos and sizing, easy returns, cash on delivery), order value (bundles, free-shipping thresholds) and repeat (loyalty, personalised recommendations).\n\nUse the stores as an asset: ship from store, return in store, and store staff selling over WhatsApp.\n\nPrioritise by speed and cost, and pick two to test first with a clear metric.',
          lookFor: 'A revenue driver tree and ideas that use the retailer’s own assets.',
          criteria: [
            'Revenue broken into drivers',
            'Ideas under each driver',
            'Uses the stores',
            'Prioritises',
          ],
          source: { label: 'Accenture Strategy, India (Medium)', url: ACN_MEDIUM },
          round: 'Partner case',
        },
        {
          q: 'A US retail bank has stagnant profits. List the internal and external factors and identify the cause.',
          answer:
            'Profit = revenue − cost. Revenue: net interest income (loan volume × spread) and fee income. Costs: operating cost (branches, staff, technology), credit losses and funding cost.\n\nExternal factors: interest rate changes squeezing spreads, competition from fintechs and big banks, regulation, the economy. Internal: product mix, pricing, branch productivity, credit quality.\n\nAsk for revenue and cost trends over 3–5 years by line, find the line that moved, then dig into it. Stagnant profit often hides a rising cost line offset by revenue growth, or the reverse.',
          lookFor: 'A profit tree, then data to find which line moved.',
          criteria: [
            'Profit tree with bank-specific lines',
            'Internal and external factors',
            'Data-led isolation of the cause',
          ],
          source: { label: 'Deloitte, India MBA (InsideIIM)', url: INSIDEIIM },
          reportedAt: 'Oct 2022',
          round: 'Case',
        },
        {
          q: 'Case on incentive compensation and customer performance.',
          answer:
            'ZS runs sales and incentive work for pharma and other companies, so expect a case like: a sales team’s incentive plan is not driving the right results.\n\nStructure: the goal (which sales outcome the company wants), the plan design (what reps are paid on, targets, caps, payout curve), fairness (are territories and targets comparable) and behaviour (what reps do because of the plan).\n\nUse data: payout against performance by rep, quota attainment spread, and whether top payouts go to territories that were simply easier. Recommend a plan change and how to test it.',
          lookFor: 'Knows how incentive plans shape behaviour and tests fairness with data.',
          criteria: [
            'States the business goal',
            'Plan design elements',
            'Territory and target fairness',
            'Data to test it',
          ],
          source: { label: 'ZS Business Operations Associate (Glassdoor)', url: ZS_GD },
          reportedAt: 'Oct 2025',
          round: 'Round 1 case',
        },
        {
          q: 'Your client is Facebook. It has launched WhatsApp Pay and wants to be one of the top two payment apps in India.',
          answer:
            'Clarify the measure (transaction volume or value, users) and the timeline.\n\nStructure: the market (UPI volumes and who leads), why users pick an app (habit, cashback, merchant acceptance, trust), WhatsApp’s assets (a huge user base, chat-native payments, business accounts) and the constraints (market-share caps and regulatory approvals for UPI apps; check the current NPCI rules).\n\nRecommend where to win first, for example peer-to-peer payments inside chats and small-business payments through WhatsApp Business, with a metric to track.',
          lookFor: 'Market structure, user behaviour, the client’s assets and regulation.',
          criteria: [
            'Clarifies the target metric',
            'Explains why users choose an app',
            'Uses WhatsApp’s assets',
            'Notes regulatory limits',
          ],
          source: { label: 'BCG Consultant, India campus (AmbitionBox)', url: AB_BCG },
          reportedAt: 'Mar 2023',
          round: 'Case',
        },
      ],
    },
  ],
  plans: [
    {
      days: '7 days',
      title: 'Interview next week',
      tasks: [
        'Day 1: do McKinsey’s and Bain’s practice cases on their sites; note the question types.',
        'Day 2: write 5 PEI stories with numbers; tell each in 2 minutes and survive 3 follow-ups.',
        'Day 3: 4 guesstimates out loud, each with a sanity check.',
        'Day 4: 2 profitability and 2 market-entry cases with a partner.',
        'Day 5: mental maths drills: percentages, break-even, payback, growth.',
        'Day 6: a full mock interview, then fix the weakest part.',
        'Day 7: read the firm’s recent work in one sector and prepare 3 questions to ask.',
      ],
    },
    {
      days: '30 days',
      title: 'From zero to case-ready',
      tasks: [
        'Week 1: learn 4 structures (profitability, market entry, growth, M&A) and do 1 case a day.',
        'Week 2: 2 live cases a day with partners from your consulting club; 1 guesstimate a day.',
        'Week 3: chart reading and maths speed; record and watch yourself once.',
        'Week 4: firm-specific practice (McKinsey PEI depth, BCG and Bain casebook cases); 3 mock interviews.',
      ],
    },
    {
      days: '60 days',
      title: 'Campus placement season',
      tasks: [
        'Polish the one-page CV in your institute’s format; get it reviewed by a senior who converted.',
        'Target 40–50 live cases before the first interview, logged with feedback.',
        'Talk to 2 consultants at each target firm; note what their office values.',
        'Two mock interviews a week, one with an AI interviewer so you can practise any time.',
      ],
    },
  ],
  resources: [
    {
      title: 'Interviewing at McKinsey (official practice cases)',
      url: MCK,
      kind: 'Guide',
      why: 'Five real practice cases plus how Solve and the Personal Experience Interview work. Key idea: prepare two examples for each area McKinsey lists.',
      free: true,
    },
    {
      title: 'Bain case library: Coffee Shop Co. and FashionCo.',
      url: 'https://www.bain.com/careers/hiring-process/case-interview/',
      kind: 'Guide',
      why: 'Bain’s own cases with answers. Key idea: break-even is the start of the answer, not the end.',
      free: true,
    },
    {
      title: 'BCG case interview preparation',
      url: 'https://careers.bcg.com/global/en/case-interview-preparation',
      kind: 'Guide',
      why: 'BCG’s tips and OneDay@BCG, a free job simulation. Key idea: there isn’t always a single right answer.',
      free: true,
    },
    {
      title: 'Oliver Wyman interview preparation (India)',
      url: 'https://www.oliverwyman.com/in/careers/entry-level/interview-preparation.html',
      kind: 'Guide',
      why: 'Practice cases including an India water-market case with full numbers. Key idea: ask for the data you need.',
      free: true,
    },
    {
      title: 'Case in Point (Marc Cosentino)',
      url: 'https://careerservices.upenn.edu/resources/case-in-point/',
      kind: 'Book',
      why: 'The classic case book with dozens of practice cases. Key idea: frameworks are a starting point; tailor them to the question.',
      free: false,
    },
    {
      title: 'CaseInterview.com (Victor Cheng)',
      url: 'https://caseinterview.com/',
      kind: 'Course',
      why: 'Free training videos and a maths practice tool; the full programme is paid. Key idea: lead with a hypothesis and test it.',
      free: false,
    },
    {
      title: 'Hacking the Case Interview: free 6-week course',
      url: 'https://www.hackingthecaseinterview.com/pages/free-case-interview-course',
      kind: 'Course',
      why: 'A step-by-step plan built on firm cases and casebooks (it also sells paid courses). Key idea: volume of live practice matters most.',
      free: false,
    },
    {
      title: 'SSCBS Casebook 2026–27 (Delhi University)',
      url: 'https://sscbs.du.ac.in/wp-content/uploads/2026/08/SSCBS-Casebook-2026-27.pdf',
      kind: 'Guide',
      why: 'A current India-focused casebook with guesstimates and industry primers. Key idea: practise with Indian numbers and contexts.',
      free: true,
    },
    {
      title: 'PrepLounge case library',
      url: 'https://preplounge.com/en/case-library',
      kind: 'Tool',
      why: 'A large case library and a partner-matching board (some cases need Premium). Key idea: find practice partners at your level.',
      free: false,
    },
    {
      title: 'STAR answer builder',
      url: '/star-method',
      kind: 'Our guide',
      why: 'Write your PEI stories with a structure and checks. Key idea: one story, your actions, a number.',
      free: true,
    },
    {
      title: 'Interview prep plan',
      url: '/interview-prep-plan',
      kind: 'Our guide',
      why: 'Turn your interview date into a day-by-day plan. Key idea: practise out loud every day.',
      free: true,
    },
    {
      title: 'Strategy & Operations hub',
      url: '/strategy-and-operations',
      kind: 'Our guide',
      why: 'The most common exit from consulting, with take-home cases. Key idea: S&O runs the fix after the recommendation.',
      free: true,
    },
    {
      title: 'Guesstimate practice (free tool)',
      url: '/guesstimate-practice',
      kind: 'Our guide',
      why: 'Practise 9 guesstimates by changing each assumption, then check against the published number (RBI, PIB, IDC). Key idea: question the one assumption that moves the answer most.',
      free: true,
    },
  ],
  related: [
    { label: 'Strategy & Operations hub', href: '/strategy-and-operations' },
    { label: 'Founder’s Office hub', href: '/founders-office' },
    { label: 'Chief of Staff hub', href: '/chief-of-staff' },
    { label: 'Interview prep plan', href: '/interview-prep-plan' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a management consulting interview?',
      a: 'Three kinds: a case (a business problem such as market entry, profitability or growth), a guesstimate (for example, ATMs in a city) and fit or personal-experience questions (leading a team, a proud achievement). McKinsey pairs a Personal Experience Interview with each case.',
    },
    {
      q: 'How do I prepare for a case interview?',
      a: 'Do the firms’ own practice cases first (McKinsey, Bain, Oliver Wyman), learn four structures, then practise live with a partner: about 1–2 cases a day for 3–4 weeks. Drill mental maths and always end with a recommendation.',
    },
    {
      q: 'What is a guesstimate, and how is it scored?',
      a: 'An estimate of a number you cannot look up, built from stated assumptions. Interviewers score the structure, the reasonableness of each assumption and whether you sanity-check the result, not the exact answer.',
    },
    {
      q: 'What is the salary of a management consultant in India?',
      a: 'Levels.fyi shows a median total pay of ₹25.2 LPA across 300+ reported salaries (updated Nov 26, 2026). By firm and level: PwC India Associate ₹16.1 LPA, Accenture Bengaluru Consultant ₹35.9 LPA, PwC India Manager ₹52.2 LPA.',
    },
    {
      q: 'Which consulting firms hire the most from IIMs?',
      a: 'At IIM Bangalore’s 2026 final placements, Accenture Strategy made 94 offers, BCG 27, Bain 23, EY-Parthenon India 22 and Kearney 13. At IIM Ahmedabad, BCG made 33 offers, McKinsey 21 and Bain 20.',
    },
    {
      q: 'What is McKinsey Solve?',
      a: 'McKinsey describes Solve as “a gamified assessment that tests your natural problem-solving abilities”. It is used for most consulting roles before the interviews, and McKinsey says you do not need to prepare for it specially.',
    },
    {
      q: 'Can I get into consulting without an MBA?',
      a: 'Yes. McKinsey hires Business Analysts with an undergraduate or master’s degree or 1–3 years of work after it, and BCG and Bain’s entry titles (Associate, Associate Consultant) sit below their post-MBA Consultant level on Levels.fyi. Many Indian lateral roles at Big 4 and Accenture Strategy ask for an MBA.',
    },
    {
      q: 'How is AI changing consulting jobs?',
      a: 'Firms give consultants their own AI tools (McKinsey’s Lilli since August 2023). The research and slide work is getting faster, so interviews and reviews put more weight on framing problems, checking numbers and client judgement.',
    },
  ],
}

export default managementConsultant
