import type { RoleHub } from './types'

// Sales role hub (SDR / BDR / business development / inside sales / account executive).
// Brief: docs/briefs/2026-12-18-sales-hub.md
// Sources opened on 2026-12-18 (day run, cloud; no browser pane):
// - Glassdoor interview reviews (Salesforce SDR, BDR and AE; HubSpot BDR; Oracle BDR; Gong AE; Gartner AM;
//   Google Account Strategist; BrowserStack BDR; Whatfix BDR; upGrad; BYJU'S), AmbitionBox interview pages
//   (LeadSquared, NoBroker), GeeksforGeeks (Relevel, Mar 2022), Naukri Campus (BYJU'S BDA, Jun 2018).
//   Aggregator question lists are not used.
// - Salesforce Careers blog, "Top tech sales hiring tips from Salesforce recruiters" (May 2024, updated Aug 2025).
// - AmbitionBox salary pages: the average is locked on every page from the cloud, so only the printed RANGE,
//   the number of salaries and the page's own "updated" date are used. Pages do not state base vs total pay.
// - US Bureau of Labor Statistics, Occupational Outlook Handbook (May 2025 wages, 2025 jobs).
// - Story: Aaron Ross on the Selling Power blog (10 Oct 2011) and at SaaStr Europa (page dated 6 Sep 2018).
// - Video: none yet. YouTube oEmbed could not be reached on this run, and CLAUDE.md needs every video verified.

const GD = 'https://www.glassdoor.'
const abProfile = (r: string) => `https://www.ambitionbox.com/profile/${r}-salary`
const ab = (c: string, r: string) => `https://www.ambitionbox.com/salaries/${c}-salaries/${r}`
const BLS_SALES =
  'https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm'
const SF_BLOG =
  'https://www.salesforce.com/blog/top-tech-sales-hiring-tips-from-salesforce-recruiters/'

const SRC = {
  byjusGd: {
    label: 'Glassdoor, BYJU’S Business Development Associate (Bengaluru)',
    url: `${GD}co.in/Interview/BYJU-S-Interview-E690021-RVW20775089.htm`,
  },
  byjusNaukri: {
    label: 'Naukri Campus, BYJU’S BDA placement experience',
    url: 'https://naukri.com/campus/career-guidance/byjus-business-development-associate-placement-experience',
  },
  browserstack: {
    label: 'Glassdoor, BrowserStack Sr. BDR (Outbound)',
    url: `${GD}com/Interview/BrowserStack-Interview-E894257-RVW102269136.htm`,
  },
  gartner: {
    label: 'Glassdoor, Gartner Account Manager',
    url: `${GD}co.in/Interview/Gartner-Interview-E2465-RVW91913489.htm`,
  },
  sfSdr: {
    label: 'Glassdoor, Salesforce SDR reviews',
    url: `${GD}co.in/Interview/Salesforce-Interview-E11159-RVW53564726.htm`,
  },
  sfSdrChicago: {
    label: 'Glassdoor, Salesforce SDR (Chicago)',
    url: `${GD}com/Interview/Salesforce-Interview-E11159-RVW96306565.htm`,
  },
  sfBdr: {
    label: 'Glassdoor, Salesforce BDR (Dublin)',
    url: 'https://clear.glassdoor.nl/Interview/Salesforce-BDR-Business-Development-Representative-Interview-Questions-EI_IE11159.0,10_KO11,50_IP3.htm',
  },
  sfAe: {
    label: 'Glassdoor, Salesforce Account Executive',
    url: `${GD}co.in/Interview/Salesforce-Interview-E11159-RVW103327358.htm`,
  },
  sfAeNy: {
    label: 'Glassdoor, Salesforce Account Executive reviews',
    url: `${GD}co.in/Interview/Salesforce-Interview-E11159-RVW105071559.htm`,
  },
  hubspotDublin: {
    label: 'Glassdoor, HubSpot BDR reviews',
    url: `${GD}co.in/Interview/HubSpot-Interview-E227605-RVW100904017.htm`,
  },
  hubspotQual: {
    label: 'Glassdoor, HubSpot BDR (Dublin)',
    url: `${GD}co.in/Interview/HubSpot-Interview-E227605-RVW100274181.htm`,
  },
  oracle: {
    label: 'Glassdoor, Oracle BDR (Dublin)',
    url: `${GD}ie/Interview/Oracle-Business-Development-Representative-BDR-Interview-Questions-EI_IE1737.0,6_KO7,46.htm`,
  },
  gongAe: {
    label: 'Glassdoor, Gong Account Executive',
    url: `${GD}co.in/Interview/Gong-Interview-E1722176-RVW100224436.htm`,
  },
  gongMm: {
    label: 'Glassdoor, Gong Account Executive reviews',
    url: `${GD}co.in/Interview/Gong-Interview-E1722176-RVW89591501.htm`,
  },
  whatfix: {
    label: 'Glassdoor, Whatfix BDR',
    url: `${GD}co.in/Interview/Whatfix-Business-Development-Representative-BDR-Interview-Questions-EI_IE1016569.0,7_KO8,47.htm`,
  },
  upgrad: {
    label: 'Glassdoor, upGrad Admissions Counselor',
    url: `${GD}com/Interview/upGrad-Interview-E1152122-RVW102964986.htm`,
  },
  relevel: {
    label: 'GeeksforGeeks, Relevel business development interview experience',
    url: 'https://www.geeksforgeeks.org/interview-experiences/relevel-interview-experience-for-business-development/',
  },
  leadsquared: {
    label: 'AmbitionBox, LeadSquared interview questions',
    url: 'https://www.ambitionbox.com/interviews/leadsquared-interview-questions',
  },
  nobroker: {
    label: 'AmbitionBox, NoBroker Sales Executive interview questions',
    url: 'https://www.ambitionbox.com/interviews/nobroker-interview-questions/sales-executive',
  },
  googleTravel: {
    label: 'Glassdoor, Google Account Strategist',
    url: `${GD}co.in/Interview/Google-Interview-E9079-RVW94586735.htm`,
  },
  googleYt: {
    label: 'Glassdoor, Google Account Strategist (Dublin)',
    url: `${GD}co.in/Interview/Google-Interview-E9079-RVW103116727.htm`,
  },
}

const sales: RoleHub = {
  slug: 'sales',
  roleName: 'Sales Representative',
  shortName: 'Sales Rep',
  metaTitle: 'Sales Interview Questions 2026 (SDR, BDR, AE): 30 Real Ones',
  metaDescription:
    'Sales interview prep: 30 questions candidates reported at Salesforce, HubSpot, Oracle, Gong, Google and BYJU’S, with answers, role plays, rounds and pay.',
  keywords: [
    'sales interview questions',
    'sales interview questions and answers',
    'sdr interview questions',
    'bdr interview questions',
    'account executive interview questions',
    'business development executive interview questions',
    'sell me this pen answer',
    'why sales interview answer',
    'sales development representative salary in india',
    'business development executive salary',
    'salesforce sdr interview',
  ],
  heroTitle: 'Sales interview prep: SDR, BDR and Account Executive',
  heroDescription:
    'Sales interviews make you sell in the room. 30 questions candidates reported at Salesforce, HubSpot, Gong, Google and BYJU’S, each with a model answer, plus the role plays, the rounds and pay ranges.',
  directAnswer:
    'A sales interview tests whether you can sell, not whether you can talk about selling. In the interviews we read, several companies asked “why sales” and most ran a live exercise: “sell me a pen” at BYJU’S, a mock cold call at Salesforce and HubSpot, a mock discovery call at Gong, a panel presentation for Salesforce account executives. Experienced sellers are also asked for their quota and their numbers.',
  lastUpdated: '2026-12-18',
  story: {
    summary:
      'For most of sales history one person found the customer and closed the deal. In early 2003 Aaron Ross started an outbound prospecting process at Salesforce. He later described it in the book Predictable Revenue, and splitting the work between prospectors and closers, today’s sales development representatives (SDRs) and account executives (AEs), became the standard way software companies sell.',
    born: { when: 'Early 2003', what: 'Salesforce starts an outbound-only prospecting team' },
    rise: {
      when: '2011 onwards',
      what: 'Ross’s Predictable Revenue method spreads the prospector and closer split',
    },
    milestones: [
      {
        when: 'Early 2003',
        title: 'Prospecting becomes its own job',
        detail:
          'Aaron Ross writes that he developed the outbound process at Salesforce starting in early 2003. He calls it Cold Calling 2.0 and says it helped Salesforce add $100 million in revenue in its first few years.',
        sourceLabel: 'Aaron Ross, Selling Power blog (10 Oct 2011)',
        sourceUrl:
          'https://www.sellingpower.com/blog/how-cold-calling-2-0-added-100-million-to-salesforce-coms-revenues',
      },
      {
        when: '2011',
        title: 'Ross writes the method down',
        detail:
          'Writing in October 2011 as the author of Predictable Revenue, Ross explains the method: the biggest bottleneck is finding the right decision makers, and he counts only highly qualified opportunities.',
        sourceLabel: 'Aaron Ross, Selling Power blog (10 Oct 2011)',
        sourceUrl:
          'https://www.sellingpower.com/blog/how-cold-calling-2-0-added-100-million-to-salesforce-coms-revenues',
      },
      {
        when: '2018',
        title: 'Four specialised roles',
        detail:
          'At SaaStr Europa, Ross describes four core roles: inbound lead qualification, outbound prospectors, closers, and post-sale roles such as customer success. His rule: “you got to split inbound from outbound”.',
        sourceLabel: 'SaaStr, Aaron Ross talk (page dated 6 Sep 2018)',
        sourceUrl: 'https://www.saastr.com/building-outbound-team-aaron-ross',
      },
    ],
    why: [
      'Specialising lets a new graduate start in sales by doing one thing well: opening conversations.',
      'It gives a clear ladder: SDR or BDR, then account executive, then team lead or enterprise sales.',
      'Indian edtech, fintech and SaaS companies hire large inside-sales teams on the same model, often under the titles business development associate or executive.',
    ],
  },
  aiAngle:
    'AI tools now research accounts, draft first emails and log calls, so the human parts of the job carry more weight: a clear opening line, good questions, and staying calm when a prospect pushes back. Salesforce’s own recruiters say of their interviews: “We want to see how you handle objections and how you close a meeting.” Learn to use an AI assistant for account research, then practise the live conversation out loud.',
  mustKnow:
    'Our advice for every sales exercise, from “sell me a pen” to a mock discovery call: ask before you pitch, tie the product to what the buyer said, and ask for a next step. Listing features without asking anything is the usual mistake. Ask two or three questions, repeat the need back, offer one benefit that fits, then close for something small and specific.',
  whatTheRoleIs: [
    'Sales development representatives (SDRs) and business development representatives (BDRs) open conversations. They research accounts, call, email and message prospects, qualify interest, and book meetings for an account executive. They are measured on meetings booked and qualified opportunities created.',
    'Account executives (AEs) run the deal from the first meeting to a signed contract: discovery, demo, proposal, negotiation and close. They carry a revenue quota. Account managers and customer success managers look after customers after the sale.',
    'In India the same work often has other titles: business development associate (BDA) or executive (BDE), inside sales executive, admissions counsellor at edtech companies, and key account manager at marketplaces such as Zomato and IndiaMART.',
  ],
  expectationLabels: {
    nav: 'SDR vs AE',
    title: 'What hiring managers expect: SDR or BDR vs account executive',
    sub: 'One opens the conversation, the other closes the deal. The interviews differ in the same way.',
    a: 'SDR, BDR, BDA or inside sales (opens conversations)',
    b: 'Account executive or account manager (closes and grows deals)',
    aNote: 'Where most people start',
    differenceTitle: 'How sales roles differ from nearby roles',
  },
  expectations: {
    b2b: {
      headline: 'SDR or BDR: can you open a conversation with a stranger and earn a meeting?',
      points: [
        'Expect “why sales”, a mock cold call or “sell me a pen”, and questions on handling rejection.',
        'Salesforce asked an SDR candidate: “Do you think you’d be comfortable calling pretty much all day?”',
        'Know one qualification framework. An Oracle BDR candidate was told to explain BANT (budget, authority, need, timeline).',
        'Freshers have no sales numbers yet: show energy, clear speech and one time you took feedback and improved.',
      ],
      metrics: [
        'Calls, emails and messages a day',
        'Meetings booked',
        'Qualified opportunities created',
        'Pipeline value passed to account executives',
      ],
    },
    b2c: {
      headline: 'Account executive: can you run a deal and hit a number?',
      points: [
        'Expect your numbers first. Gong asked: “What was your quota and give me the numbers?”',
        'A live exercise: a mock discovery call at Gong, a panel presentation or deal review at Salesforce.',
        '“Tell us about a time you lost a deal” was reported at both Salesforce and Gong.',
        'Territory thinking: which accounts would you go after first, and why.',
      ],
      metrics: [
        'Quota attainment (revenue closed vs target)',
        'Win rate',
        'Average deal size',
        'Sales cycle length',
      ],
    },
    difference: [
      'Versus marketing: marketing creates awareness and leads for many people at once; sales talks to one buyer at a time and asks for the decision. BYJU’S asks this in interviews.',
      'Versus customer success: customer success starts after the sale and is measured on renewals and usage, not new deals.',
      'Versus business development in partnerships teams: there the “customer” is a partner company and deals are few and long. In Indian job posts, business development usually means sales.',
      'Versus GTM engineer: a GTM engineer builds the data and automation the sales team uses, and does not carry a quota.',
    ],
  },
  skills: [
    {
      area: 'Opening and prospecting',
      items: [
        'A 20-second opening line that earns the next minute',
        'Researching an account and the person before calling',
        'Email and message sequences',
        'Handling gatekeepers and no-shows',
      ],
    },
    {
      area: 'Discovery and qualification',
      items: [
        'Open questions that uncover a problem and its cost',
        'BANT: budget, authority, need, timeline',
        'Listening and repeating the need back',
        'Knowing when to disqualify',
      ],
    },
    {
      area: 'Pitching and objections',
      items: [
        'Tying one benefit to the stated need',
        'Objections: acknowledge, ask, answer, confirm',
        'Price and discount conversations',
        'Always asking for a clear next step',
      ],
    },
    {
      area: 'Numbers and discipline',
      items: [
        'Your funnel maths: activity to meetings to deals',
        'Quota, attainment and ranking in the team',
        'Keeping the CRM accurate',
        'Bouncing back after a bad day',
      ],
    },
  ],
  getHired: {
    intro:
      'A sales CV is read for numbers: target, what you achieved, and where you ranked. Freshers have no quota yet, so show anything you sold, raised or persuaded: sponsorship for a college fest, a part-time job, a society election. The strong bullets below are illustrative, with made-up numbers: copy the shape, not the figures.',
    bullets: [
      {
        weak: 'Responsible for generating leads.',
        strong:
          'Booked 14 qualified meetings a month against a target of 10 (140%) for 3 quarters; ranked 2nd of 12 SDRs.',
      },
      {
        weak: 'Made cold calls to customers.',
        strong:
          'Made 60 calls a day to finance heads at mid-size firms; raised call-to-meeting rate from 2% to 4.5% by rewriting the opening line.',
      },
      {
        weak: 'Handled key accounts.',
        strong:
          'Closed ₹1.2 crore of new business in FY26 against a ₹1 crore quota; average deal ₹8 lakh, 45-day cycle.',
      },
      {
        weak: 'Organised college fest sponsorship.',
        strong:
          'Raised ₹3.5 lakh in fest sponsorship from 9 local businesses after 70 cold visits and calls; 3 sponsors renewed the next year.',
      },
    ],
    resumeTips: [
      'Put target, achievement and rank in the first bullet of each job.',
      'Name what you sold, to whom (job title, company size) and the deal size.',
      'Show activity and conversion, not only results: calls, meetings, close rate.',
      'List the tools the post names: Salesforce or HubSpot CRM, LinkedIn Sales Navigator, a dialler.',
      'Freshers: one line of proof that you can persuade strangers beats a list of soft skills.',
    ],
    channels: [
      {
        name: 'Campus and mass hiring',
        how: 'Edtech and marketplace companies hire business development associates in large batches through campus drives with an aptitude test, a group discussion and HR rounds.',
      },
      {
        name: 'Career pages and LinkedIn',
        how: 'Search “SDR”, “BDR”, “Business Development Representative”, “Inside Sales” and “Account Executive”. SaaS companies post entry roles under SDR or BDR.',
      },
      {
        name: 'Message the sales manager',
        how: 'Sales is the one job where a good cold message is itself the proof. Write to the SDR manager the way you would write to a prospect.',
      },
      {
        name: 'Internal moves',
        how: 'Customer support and customer success staff often move into SDR roles; SDRs are promoted to account executive.',
      },
    ],
    outreach: {
      title: 'A cold message to a sales manager',
      body: 'Hi [Name], I am applying for the SDR role at [Company] ([link]).\n\nI noticed your team sells to [type of buyer]. At [college/job] I [sold / raised / booked] [number] by [how]. I would bring the same effort to your pipeline.\n\nCould I have 10 minutes this week? If it is easier, I can send a 2-minute recording of my cold call for [Company].',
      note: 'Keep it under 80 words. One follow-up after 3–4 days, then stop.',
    },
    proofOfWork: {
      title: 'Record a 2-minute cold call for the company you want',
      why: 'Most loops we read had a role play. Arriving with a recording of your pitch for their product shows you prepared and lets you practise the hardest round first.',
      steps: [
        'Pick the company’s main product and one buyer (for example, the head of HR at a 500-person firm).',
        'Write an opening line, three discovery questions and one benefit tied to a likely problem.',
        'Write answers to three objections: “not interested”, “we already use a competitor”, “send me an email”.',
        'Practise it out loud on a voice role play until it sounds natural, then record yourself.',
      ],
    },
  },
  process: [
    {
      companyType: 'SaaS SDR or BDR (Salesforce, HubSpot)',
      rounds: [
        'Recruiter phone screen: why sales, why this company, how you are measured today',
        'Hiring manager interview on your experience; at HubSpot this round included a role play (Dublin, Oct 2025)',
        'Role play: Salesforce SDR candidates reported a final exercise “simulating a cold call to a prospect” (Jul 2025); a Salesforce BDR in Dublin reported a role play and a presentation (Jul 2026)',
        'Final: a panel at Salesforce; three 30-minute competency interviews at HubSpot',
      ],
    },
    {
      companyType: 'Account executive (Salesforce, Gong)',
      rounds: [
        'Recruiter call, described by Salesforce as “a brief, get-to-know-you conversation”',
        'Hiring manager call on your sales philosophy, quota and results',
        'Live exercise: a mock discovery call with the manager and a director at Gong (New York, Sep 2025); a panel interview and presentation at Salesforce',
        'Senior leader conversation; at Gong the regional VP round was “more of a culture fit assessment”',
      ],
    },
    {
      companyType: 'India edtech and marketplaces (BYJU’S, upGrad, NoBroker)',
      rounds: [
        'BYJU’S campus drive (reported Jun 2018): aptitude test, group discussion of about 10 candidates, then two HR interviews with “sell me a pen” and “why sales”',
        'upGrad Admissions Counselor (Bengaluru, Feb 2026): “HR Round > Manager > Director > HR”, with a sales pitch',
        'NoBroker Sales Executive (Jun 2024): aptitude test, a manager round on communication, then HR on salary',
      ],
    },
    {
      companyType: 'Big tech sales (Google Account Strategist)',
      rounds: [
        'Screening call',
        'Online assessments',
        'Role play interview with behavioural questions',
        'Role-related knowledge and Googleyness interview (San Francisco, May 2026)',
      ],
    },
  ],
  pay: {
    title: 'Pay: India ranges by title and company (AmbitionBox), US medians (BLS)',
    headline: 'India BD executive ₹1.7–7 LPA · SaaS SDR ₹3.6–18 LPA (AmbitionBox ranges)',
    intro:
      'AmbitionBox shows a salary range of ₹1.7 lakh to ₹7 lakh a year for business development executives in India, from about 85,000 salaries, and ₹2.2 lakh to ₹10 lakh for business development associates. The few SDR and BDR pages we found at software companies sit higher, on small samples of 4 to 12 reports: ₹3.6–7.5 LPA at HackerEarth up to ₹12.2–18 LPA at Coursera (3–5 years of experience). We show ranges, not averages, because that is what the pages printed when we read them on 18 Dec 2026; each row carries the page’s own date. AmbitionBox does not say whether a range is fixed pay or includes incentives, and in sales the variable part can be large, so ask for the fixed and variable split in every offer.',
    tables: [
      {
        region: 'India: range by job title (AmbitionBox)',
        tab: 'India · by title',
        currency: 'INR (₹, lakh per annum, lowest to highest typical salary)',
        rows: [
          {
            band: 'Business Development Executive (about 85,000 salaries)',
            experience: 'Under 1–11 yrs · page dated 5 Mar 2025',
            value: '₹1.7–7 LPA',
            url: abProfile('business-development-executive'),
          },
          {
            band: 'Business Development Associate (24,200 salaries)',
            experience: 'Under 1–5 yrs · page dated 12 Mar 2025',
            value: '₹2.2–10 LPA',
            url: abProfile('business-development-associate'),
          },
          {
            band: 'Inside Sales Executive (7,800 salaries)',
            experience: 'Under 1–7 yrs · page dated 29 Mar 2025',
            value: '₹1.8–7.3 LPA',
            url: abProfile('inside-sales-executive'),
          },
          {
            band: 'Inside Sales (504 salaries)',
            experience: 'Under 1–10 yrs · page dated 21 Mar 2025',
            value: '₹2.2–12.5 LPA',
            url: abProfile('inside-sales'),
          },
        ],
        note: 'Ranges printed on each AmbitionBox profile page, read 18 Dec 2026; the pages do not say whether incentives are included. For business development executives the range in Bengaluru is ₹2–8 LPA and in edtech ₹2.4–8.4 LPA. We could not open the Sales Development Representative and Account Executive profile pages on this date, so those titles appear only in the company table.',
        sourceLabel: 'AmbitionBox salary profile pages',
        sourceUrl: abProfile('business-development-executive'),
        asOf: 'Read Dec 18, 2026 (pages dated Mar 2025)',
      },
      {
        region: 'India: range by company (AmbitionBox)',
        tab: 'India · by company',
        currency: 'INR (₹, lakh per annum, range of employee reports)',
        rows: [
          {
            band: 'Coursera · Sales Development Representative (7 reports)',
            experience: '3–5 yrs · Mar 2025',
            value: '₹12.2–18 LPA',
            url: ab('coursera', 'sales-development-representative'),
          },
          {
            band: 'Infosys · Business Development Executive (41 reports)',
            experience: '2–9 yrs · Jul 2025',
            value: '₹10.4–17.6 LPA',
            url: ab('infosys', 'business-development-executive'),
          },
          {
            band: 'Oracle · Business Development Representative, Bengaluru (12 reports)',
            experience: '1–7 yrs · Jun 2025',
            value: '₹5–11.8 LPA',
            url: `${ab('oracle', 'business-development-representative')}/bengaluru-location`,
          },
          {
            band: 'ZoomInfo · Sales Development Representative (4 reports)',
            experience: '1–4 yrs · Jul 2025',
            value: '₹7.2–9.6 LPA',
            url: ab('zoominfo', 'sales-development-representative'),
          },
          {
            band: 'HackerEarth · Sales Development Representative (6 reports)',
            experience: '0–3 yrs · Oct 2024',
            value: '₹3.6–7.5 LPA',
            url: ab('hackerearth', 'sales-development-representative'),
          },
          {
            band: 'Zomato · Key Account Manager (944 reports)',
            experience: '0–8 yrs · Mar 2025',
            value: '₹4.5–13.9 LPA',
            url: ab('zomato', 'key-account-manager'),
          },
          {
            band: 'Unacademy · Business Development Manager (186 reports)',
            experience: '1–8 yrs · Jul 2025',
            value: '₹5.4–12.8 LPA',
            url: ab('unacademy', 'business-development-manager'),
          },
          {
            band: 'Zoho · Sales Executive (59 reports)',
            experience: '0–5 yrs · Mar 2025',
            value: '₹3–10.5 LPA',
            url: ab('zoho', 'sales-executive'),
          },
          {
            band: 'upGrad · Admission Counsellor (644 reports)',
            experience: '0–4 yrs · Feb 2025',
            value: '₹2–10.5 LPA',
            url: ab('upgrad', 'admission-counsellor'),
          },
          {
            band: 'BYJU’S · BDA (about 2,400 reports)',
            experience: '0–8 yrs · Feb 2025',
            value: '₹1–10 LPA',
            url: ab('byjus', 'bda'),
          },
          {
            band: 'LeadSquared · Sales Executive (9 reports)',
            experience: '0–1 yr · Jan 2023',
            value: '₹4.5–10 LPA',
            url: ab('leadsquared', 'sales-executive'),
          },
          {
            band: 'Scaler Academy · BD Executive (4 reports)',
            experience: '0–2 yrs · Mar 2025',
            value: '₹3–9.5 LPA',
            url: ab('scaler-academy', 'bd-executive'),
          },
          {
            band: 'Swiggy · Sales Manager (523 reports)',
            experience: '0–10 yrs · Mar 2025',
            value: '₹2.4–9 LPA',
            url: ab('swiggy', 'sales-manager'),
          },
          {
            band: 'NoBroker · Business Development Executive (45 reports)',
            experience: '1–6 yrs · Jun 2025',
            value: '₹2.8–6.8 LPA',
            url: ab('nobroker', 'business-development-executive'),
          },
          {
            band: 'IndiaMART · Sales Executive (714 reports)',
            experience: '0–8 yrs · Jul 2025',
            value: '₹1.9–5.6 LPA',
            url: ab('indiamart-intermesh', 'sales-executive'),
          },
          {
            band: 'PhonePe · BD Executive (31 reports)',
            experience: '1–7 yrs · Nov 2024',
            value: '₹1.8–4.7 LPA',
            url: ab('phonepe', 'bd-executive'),
          },
          {
            band: 'Just Dial · Sales Executive (988 reports)',
            experience: '0–7 yrs · Dec 2024',
            value: '₹1.2–4.4 LPA',
            url: ab('justdial', 'sales-executive'),
          },
        ],
        note: 'Salary range on each company’s AmbitionBox page, read 18 Dec 2026; the month beside the experience range is the page’s own “updated” date. Companies with fewer than 4 reports are left out, and AmbitionBox marks the 4-report rows as low confidence. We found no Account Executive page with 4 or more reports, so key account manager and sales manager rows are the nearest closing roles. The Infosys row is likely enterprise business development with 2–9 years of experience, not entry-level inside sales. Ranges may or may not include incentives: the pages do not say.',
        sourceLabel: 'AmbitionBox company salary pages',
        sourceUrl: abProfile('business-development-executive'),
        asOf: 'Read Dec 18, 2026',
      },
      {
        region: 'United States: median annual wage (Bureau of Labor Statistics)',
        tab: 'US · BLS',
        currency: 'USD ($ per year, median, May 2025)',
        rows: [
          {
            band: 'Sales reps, technical and scientific products',
            experience: 'All levels',
            value: '$104,920',
            url: BLS_SALES,
          },
          {
            band: 'Wholesale and manufacturing sales reps (all)',
            experience: 'All levels',
            value: '$76,460',
            url: BLS_SALES,
          },
          {
            band: 'Sales reps, other products',
            experience: 'All levels',
            value: '$72,080',
            url: BLS_SALES,
          },
          {
            band: 'Sales reps of services (not advertising, insurance, finance or travel)',
            experience: 'All levels',
            value: '$69,990',
            url: 'https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm',
          },
          {
            band: 'All occupations (for comparison)',
            experience: 'All levels',
            value: '$50,980',
            url: BLS_SALES,
          },
        ],
        note: 'BLS has no separate category for SDRs or account executives in software. The closest are sales representatives of services and of technical products.',
        sourceLabel: 'US Bureau of Labor Statistics, Occupational Outlook Handbook',
        sourceUrl: BLS_SALES,
        asOf: 'May 2025 wages; read Dec 18, 2026',
      },
    ],
  },
  hiring: {
    title: 'How many sales representative jobs there are in the US',
    segments: true,
    intro:
      'The US Bureau of Labor Statistics counts about 1.57 million wholesale and manufacturing sales representatives and 1.27 million sales representatives of services in 2025. It projects about 123,400 openings a year for wholesale and manufacturing reps through 2035, mostly to replace people who move on.',
    companies: [
      {
        name: 'Sales reps, other products',
        count: 1279400,
        segment: 'Wholesale and manufacturing',
      },
      {
        name: 'Sales reps of services',
        count: 1272700,
        segment: 'Software and business services sit here',
      },
      {
        name: 'Sales reps, technical and scientific products',
        count: 292000,
        segment: 'Wholesale and manufacturing',
      },
    ],
    method:
      'Employment in 2025 from the BLS Occupational Outlook Handbook: wholesale and manufacturing sales representatives (1,571,400 in total, split into technical and other products) and sales representatives of services, except advertising, insurance, financial services and travel. The services figure comes from the BLS page of occupations not covered in detail. These are US jobs, not India, and not new hires.',
    sourceLabel: 'US Bureau of Labor Statistics',
    sourceUrl: BLS_SALES,
    countLabel: 'jobs',
    figureSub:
      'Jobs in the US in 2025. BLS projects 3% growth for services reps and about 0% for wholesale and manufacturing reps from 2025 to 2035.',
    asOf: 'Read Dec 18, 2026',
  },
  questionGroups: [
    {
      id: 'roleplay',
      title: 'Sell it to me: pitches and role plays',
      blurb:
        'The round that decides most sales interviews. Ask before you pitch, tie one benefit to what you heard, and ask for a next step.',
      questions: [
        {
          q: 'Sell me a pen. (Asked at BYJU’S, Business Development Associate, per Glassdoor)',
          answer:
            'Do not describe the pen. Find out why this person would want one, then sell to that.\n\n1. Ask: “Before I tell you about it, when did you last use a pen? What for?” “What do you like or dislike about the one you use now?”\n2. Repeat the need: “So you sign client contracts every week, and your pen has let you down in front of a customer.”\n3. Offer one benefit that fits: “This one has a refill that lasts about a year and a metal body, so it looks right when you hand it to a client to sign.”\n4. Close (with any price you like): “It is ₹200. Shall I give you two, one for your desk and one for your bag?”\n\nIf the interviewer says “I do not need a pen”, ask who in their life writes most, or what they would gift a new joiner. Stay friendly and try a second angle before you stop.',
          lookFor:
            'Questions before the pitch, a benefit tied to the stated need, a clear close and calm under pushback.',
          criteria: [
            'Asks at least two questions first',
            'Repeats the need back',
            'One benefit tied to that need, not a feature list',
            'Asks for the sale',
            'Handles “I do not need it” without giving up',
          ],
          source: SRC.byjusGd,
          reportedAt: 'Sep 2024',
          round: 'Face-to-face interview',
        },
        {
          q: 'How will you sell our app? (Asked at BYJU’S, Business Development Associate, per Naukri Campus)',
          answer:
            'Show you know the product and the buyer. For a learning app the buyer is the parent and the user is the child, so sell to both.\n\n1. Find the need: “Which class is your child in? Which subject worries you most? How does she study it today?”\n2. Show, do not tell: open the one lesson that matches the worry and let the child try it.\n3. Tie it to the parent’s goal: marks in the next exam, less time spent on tuition travel, progress they can see each week.\n4. Handle price by breaking it down per month and comparing with tuition fees.\n5. Close with a next step: a free trial class or a booking today.\n\nSay what you would not do: push a family that clearly cannot afford it. Interviewers at companies that sell to parents listen for that.',
          lookFor:
            'Knowledge of the product, the two audiences, a demo-first approach and an honest close.',
          criteria: [
            'Names the buyer and the user',
            'Discovers the need first',
            'Uses a demo',
            'Handles price',
            'Clear next step',
          ],
          source: SRC.byjusNaukri,
          reportedAt: 'Jun 2018',
          round: 'HR interview',
        },
        {
          q: 'Role play: make a cold call to a prospect. (Final round at Salesforce, SDR, per Glassdoor)',
          answer:
            'A cold call has one goal: a meeting. Not a sale. Use four parts and keep each short.\n\n1. Opener (10 seconds): “Hi Priya, this is Arjun from Salesforce. I know I am calling out of the blue. Do you have 30 seconds for me to say why, and then you can decide if we keep talking?”\n2. Reason (15 seconds): “I work with sales heads at logistics firms your size. Many tell me their reps spend hours updating spreadsheets instead of selling.”\n3. One or two questions: “How does your team track deals today? What happens when a rep leaves?”\n4. Ask: “It sounds worth 20 minutes with our specialist to show how others fixed that. Does Thursday at 11 work?”\n\nExpect an objection. “Send me an email”: “Happy to. So I send the right thing, what is the one problem you would want it to cover?” Then ask for the meeting again.\n\nAt the end, the Salesforce careers blog says recruiters want to see how you close the meeting, so always ask for the time and date.',
          lookFor:
            'A permission-based opener, a relevant reason, questions, a specific ask and a calm objection response.',
          criteria: [
            'Opens in under 15 seconds and asks permission',
            'Gives a reason relevant to this buyer',
            'Asks at least one question',
            'Asks for a specific day and time',
            'Handles one objection and asks again',
          ],
          source: SRC.sfSdr,
          reportedAt: 'Jul 2025',
          round: 'Final role play',
        },
        {
          q: 'Pitch BrowserStack to a customer. (Asked at BrowserStack, Sr. BDR Outbound, per Glassdoor)',
          answer:
            'Pick the customer out loud, then pitch to that person: “Let me pitch to the head of QA at a fintech app with two million users.”\n\n1. Their world: “Your users are on hundreds of phone and browser combinations. A bug on one old Android version can block payments.”\n2. The problem: “Buying and maintaining all those devices is slow and expensive, so teams test on a handful and hope.”\n3. What BrowserStack does: “It lets your team test the website and app on real devices and browsers in the cloud, and run automated tests on them in parallel.”\n4. Proof: name a customer or number only if you know it from their website.\n5. Ask: “How do you test across devices today?” then “Would a 20-minute demo with your QA lead next week be useful?”\n\nThe same shape works for any “pitch our product” question: buyer, their problem, what we do, proof, question, ask. Read the company’s homepage and one customer story before the interview.',
          lookFor:
            'A named buyer, a problem-first pitch, accurate product knowledge and a close with a question.',
          criteria: [
            'Chooses a specific buyer',
            'Starts with the buyer’s problem',
            'Describes the product accurately in one or two lines',
            'Uses only proof they can back',
            'Ends with a question and a next step',
          ],
          source: SRC.browserstack,
          reportedAt: 'Jan 2026',
          round: 'Interview',
        },
        {
          q: 'Demonstrate how you sell our product. (Asked at Gartner, Account Manager, per Glassdoor)',
          answer:
            'Gartner sells research and advice to senior executives, so this is a test of selling something you cannot hold. Run it as a short discovery conversation, not a presentation.\n\n1. Set the scene: “May I treat you as the CIO of a mid-size bank?”\n2. Ask about priorities: “What are the two or three decisions on your desk this year? Which one carries the most risk if it goes wrong?”\n3. Find the cost: “How do you make that call today? What did the last wrong vendor choice cost?”\n4. Connect: “Our clients use analysts who study that exact market every day, so they go into that decision with evidence rather than a vendor’s pitch.”\n5. Close: “Would it help to see the research on that topic and speak to the analyst? I can set that up for next week.”\n\nSay afterwards what you were doing and why. Interviewers often ask you to reflect.',
          lookFor:
            'Selling value to a senior buyer through questions, linking the product to a decision and a next step.',
          criteria: [
            'Sets the buyer and context',
            'Asks about priorities and risk',
            'Quantifies the cost of the problem',
            'Links the product to that decision',
            'Proposes a concrete next step',
          ],
          source: SRC.gartner,
          reportedAt: 'Oct 2024',
          round: 'Interview',
        },
        {
          q: 'If you are the seller of an edtech company, how would you sell your product? (Asked at Relevel, Business Development, per GeeksforGeeks)',
          answer:
            'Give a process, then a 30-second example.\n\nProcess:\n1. Qualify: who is the learner, what goal (a job, a promotion, an exam), by when, and what have they tried?\n2. Diagnose: what is stopping them: time, money, confidence, no guidance?\n3. Present only the part of the course that removes that block: placement support for a job seeker, weekend classes for someone working.\n4. Prove: outcomes you can show honestly, a sample class, a talk with a past learner.\n5. Handle price: instalments and what the course replaces. Do not promise a job.\n6. Close: a seat booking or a trial class with a date.\n\nExample: “You said you want to move from support to data analysis within six months and can study on weekends. Our weekend batch starts on the 5th, with a mentor review every Sunday. Shall I hold a seat while you try Saturday’s class?”',
          lookFor: 'A consultative process, fit before pitch, honest proof and a clear close.',
          criteria: [
            'Qualifies the learner’s goal',
            'Finds the real obstacle',
            'Presents only what fits',
            'Does not overpromise outcomes',
            'Closes with a dated next step',
          ],
          source: SRC.relevel,
          reportedAt: 'Mar 2022',
          round: 'Interview',
        },
      ],
    },
    {
      id: 'why-sales',
      title: 'Why sales, and can you handle it?',
      blurb:
        'Reported at BYJU’S, upGrad, HubSpot and Salesforce. The interviewer is checking that you know what the job is really like and still want it.',
      questions: [
        {
          q: 'Why do you want to work in sales? (Asked at Salesforce, SDR, per Glassdoor)',
          answer:
            'Give three things: a reason that is true for you, proof, and that you know the hard part.\n\n“Three reasons. First, I like work where the result is clear: you hit the number or you do not. Second, I have already done a version of it: I raised ₹3.5 lakh in sponsorship for our college fest by visiting 70 local businesses, and most said no. Third, I want to learn to talk to senior people about their business, and sales is the fastest way to learn that. I know an SDR hears ‘no’ most of the day. What kept me going on sponsorship was tracking my own numbers: every 10 visits gave me one yes.”\n\nIt is fine to mention earning potential, but do not make it the only reason. The same question was reported at HubSpot and upGrad.',
          lookFor:
            'A personal reason, evidence you have sold or persuaded before, and realism about rejection.',
          criteria: [
            'A specific personal reason',
            'One piece of proof with a number',
            'Acknowledges rejection is part of the job',
            'Money is not the only motive',
          ],
          source: SRC.sfSdrChicago,
          reportedAt: 'Mar 2025',
          round: 'Recruiter phone screen',
        },
        {
          q: 'Do you think you’d be comfortable calling pretty much all day? (Asked at Salesforce, SDR, per Glassdoor)',
          answer:
            'Say yes with evidence and a method, not only enthusiasm.\n\n“Yes. In my last role I made about 60 calls a day. What makes it sustainable for me is structure: I block two calling sessions, prepare the list the evening before, and take five minutes after every tenth call to note what worked. I also track conversations, not only dials, so a slow hour does not feel like failure.”\n\nIf you have not done a calling job, use the closest thing: telecalling for a college event, a support desk, fundraising. Then ask a question back: “What does a good day look like for your top SDR: how many calls and how many conversations?” It shows you think in numbers.',
          lookFor:
            'Honest willingness, proof of high activity, and a system for staying consistent.',
          criteria: [
            'A clear yes',
            'Evidence of sustained high activity',
            'A routine that keeps quality up',
            'Asks about the team’s activity numbers',
          ],
          source: SRC.sfSdrChicago,
          reportedAt: 'Mar 2025',
          round: 'Recruiter phone screen',
        },
        {
          q: 'Why do you want to start your career in sales after completing your B.Tech in Mechanical Engineering? (Asked at BYJU’S, Business Development Associate, per Naukri Campus)',
          answer:
            'Do not run down your degree. Connect it to sales and show the choice is deliberate.\n\n“Engineering taught me to break a problem down and to explain technical things simply. During college I found I enjoyed the people side more: I led sponsorship for our technical fest and liked convincing companies more than the lab work. Sales uses both: I can understand a product in depth and explain it to someone who is not technical. I chose this over a core job because I want my results to depend on my own effort, and I want to learn business early.”\n\nExpect the follow-up “will you leave when a core job comes?” Answer with your plan: “My goal for the next two years is to become a top performer here and move into a team lead role.”',
          lookFor: 'A positive, deliberate reason, transferable skills, and commitment.',
          criteria: [
            'Does not dismiss the degree',
            'Links engineering skills to selling',
            'Gives proof of interest in sales',
            'Answers the “will you leave” worry',
          ],
          source: SRC.byjusNaukri,
          reportedAt: 'Jun 2018',
          round: 'HR interview',
        },
        {
          q: 'What is the difference between sales and marketing? (Asked at BYJU’S, Business Development Associate, per Glassdoor)',
          answer:
            'Marketing speaks to many people at once to create awareness and interest. Sales speaks to one buyer at a time to turn that interest into a decision.\n\n- Marketing: finds the right audience, builds the brand, runs ads, content and events, and generates leads. Measured on reach, leads and cost per lead.\n- Sales: talks to those leads, understands each one’s need, handles objections, and closes. Measured on revenue and conversion.\n\nExample: a TV ad and a free trial class that make a parent sign up for a demo are marketing. The counsellor who meets the parent, understands the child’s needs and takes the order is sales.\n\nAdd that they depend on each other: sales tells marketing which leads actually buy, and marketing gives sales better leads.',
          lookFor: 'A clear one-line distinction, an example, and how the two work together.',
          criteria: [
            'One-to-many vs one-to-one',
            'Different metrics for each',
            'A concrete example',
            'Explains how they feed each other',
          ],
          source: SRC.byjusGd,
          reportedAt: 'Sep 2024',
          round: 'Face-to-face interview',
        },
        {
          q: 'Will you be able to handle the pressure of sales? (Asked at LeadSquared, Sales Intern, per AmbitionBox)',
          answer:
            'A bare “yes” is the weak answer. Show a time you were under pressure and what you did.\n\n“Yes, and here is why I think so. In my final year I had to raise sponsorship with a three-week deadline. After the first week I had nothing. I did not work longer hours blindly; I looked at my numbers, saw that shop owners said yes more often than branch managers, and changed my list. I closed nine sponsors in the next two weeks. What I learned is that pressure is easier when I break the target into daily activity I control.”\n\nThen show you understand their pressure: “I expect a monthly target, daily call numbers and weeks where nothing closes. I would rather have that than a job where nobody measures my work.”',
          lookFor: 'Evidence from a real pressured situation and a method for coping.',
          criteria: [
            'A real example with a deadline or target',
            'What they changed, not only effort',
            'The result',
            'Shows they know what sales pressure looks like',
          ],
          source: SRC.leadsquared,
          reportedAt: 'Aug 2023',
          round: 'One-on-one interview',
        },
      ],
    },
    {
      id: 'objections',
      title: 'Objections, rejection and difficult customers',
      blurb:
        'Use one structure every time: acknowledge, ask a question to find the real concern, answer that concern, then confirm and move to the next step.',
      questions: [
        {
          q: 'Tell us about the time you had to handle an objection. (Asked at Salesforce, BDR, per Glassdoor)',
          answer:
            'Tell one story with the exact words you used.\n\nSituation: “A prospect, the operations head at a logistics firm, told me on a cold call: ‘We already have a tool for this.’”\nWhat you did: “I did not argue. I said, ‘That makes sense, most teams I call do. May I ask what you would change about it if you could?’ He said reports took his team a day every week.”\nAnswer: “I told him that was the exact problem two similar customers had fixed with us, and asked for 20 minutes to show how.”\nResult: “He took the meeting, and it became an opportunity worth ₹12 lakh.”\n\nFinish with the lesson: “An objection is usually a request for a reason. My job is to find the real concern with a question before I answer.”',
          lookFor:
            'A specific objection, the acknowledge-ask-answer-confirm pattern, and a result.',
          criteria: [
            'States the exact objection',
            'Acknowledges before answering',
            'Asks a question to find the real concern',
            'Gives the outcome',
            'Draws a lesson',
          ],
          source: SRC.sfBdr,
          reportedAt: 'Jul 2026',
          round: 'Interview',
        },
        {
          q: 'If the customer is asking for more discounts, how will you manage the situation? (Asked at Relevel, Business Development, per GeeksforGeeks)',
          answer:
            'Do not say yes or no straight away. Find out why, defend the value, and trade rather than give.\n\n1. Ask: “Help me understand: is it the total amount, the timing of payment, or are you comparing us with another option?”\n2. Restate the value against their own goal: what they told you the product would fix and what that is worth.\n3. Offer alternatives that do not cut the price: instalments, a smaller plan, a longer term.\n4. If a discount is allowed, trade it for something: “If I can get approval for 10%, can you confirm today?” Never give a discount for nothing.\n5. Know your limit and be willing to say: “This is the best I can do, and I would rather lose the sale than promise something my company will not honour.”\n\nMention that you would follow the company’s discount policy and not approve anything on your own.',
          lookFor:
            'Finding the reason, defending value, trading concessions and respecting policy.',
          criteria: [
            'Asks why before responding',
            'Re-anchors on value',
            'Offers non-price options',
            'Trades a discount for a commitment',
            'Stays within policy',
          ],
          source: SRC.relevel,
          reportedAt: 'Mar 2022',
          round: 'Interview',
        },
        {
          q: 'If you have a meeting with a client and they don’t turn up and are unresponsive, what do you do next? (Asked at Whatfix, BDR, per Glassdoor)',
          answer:
            'Show a calm, planned follow-up, not chasing and not giving up.\n\n1. Same day: wait five minutes, call once, then send a short friendly note: “Looks like today got busy. Here are two other times: Wednesday 11 or Thursday 4.”\n2. Day 2–3: follow up on a different channel (LinkedIn or a call) with something useful, such as a short example of how a similar company solved the problem they mentioned.\n3. Day 5–7: go around, politely: contact a colleague or the person who introduced you.\n4. Day 10–14: a closing message: “I do not want to fill your inbox. Shall I close this for now and check back next quarter?” This often gets a reply.\n5. Then move them to a long-term list and spend the time on new prospects.\n\nAlso say how you prevent no-shows: send a calendar invite with an agenda, confirm the day before, and book the meeting within a few days of the call.',
          lookFor: 'A sequenced, multi-channel follow-up, a point where they stop, and prevention.',
          criteria: [
            'Immediate reschedule with specific times',
            'Varies channel and adds value',
            'Tries another contact',
            'Sends a polite closing message',
            'Explains how to reduce no-shows',
          ],
          source: SRC.whatfix,
          round: 'Interview',
        },
        {
          q: 'Tell me about a time you failed and how you overcame this. (Asked at HubSpot, BDR, per Glassdoor)',
          answer:
            'Choose a real failure with a number, own it, and spend most of the answer on what changed.\n\n“In my second month as an SDR I booked 3 meetings against a target of 10. I had been sending the same email to everyone. I asked the top rep to review ten of my emails and listened to five of her calls. Two things were wrong: my emails talked about our product, not their problem, and I was calling at 3 pm when most of her connects came before 10 am. I rewrote my sequence around one problem per industry and moved my calling block to the morning. The next month I booked 9, and I was above target for the following two quarters.”\n\nAvoid a fake failure (“I work too hard”) and avoid blaming leads, territory or the product.',
          lookFor: 'Ownership, a specific cause, seeking feedback, and a measurable recovery.',
          criteria: [
            'A real failure with a number',
            'Takes responsibility',
            'Asked for feedback or coaching',
            'Specific changes made',
            'Result after the change',
          ],
          source: SRC.hubspotDublin,
          reportedAt: 'Oct 2025',
          round: 'Competency interview',
        },
        {
          q: 'How do you convince a customer to buy something? (Asked at NoBroker, Sales Executive, per AmbitionBox)',
          answer:
            'Start by correcting the word gently: you do not convince, you help the customer decide.\n\n1. Understand: ask what they need, by when, their budget and what worries them.\n2. Match: show only the option that fits. For a tenant looking for a flat: two flats that meet the budget and commute, not ten.\n3. Prove: something they can check: a visit, a review, a clear breakdown of charges.\n4. Remove the worry: answer the real objection (hidden fees, trust, timing) honestly.\n5. Ask: “Shall we book the visit for Saturday morning?”\n\n“If the product does not fit, I say so and suggest what would. That customer comes back or refers a friend.” Interviewers want persistence, but they also want someone customers will trust.',
          lookFor: 'A needs-first method, proof, an honest answer to objections and a direct ask.',
          criteria: [
            'Understands the need first',
            'Narrows to what fits',
            'Offers proof',
            'Addresses the real worry',
            'Asks for the decision',
          ],
          source: SRC.nobroker,
          reportedAt: 'Aug 2023',
          round: 'One-on-one interview',
        },
      ],
    },
    {
      id: 'pipeline',
      title: 'Prospecting, qualification and your numbers',
      blurb:
        'Experienced candidates are asked for their quota and ranking early. Freshers are asked how they would find and qualify buyers. Know your funnel maths either way.',
      questions: [
        {
          q: 'Give me three qualifying questions. (Asked at HubSpot, BDR, per Glassdoor)',
          answer:
            'Give three open questions and say what each one tells you.\n\n1. Need: “What made you look at this now? What happens if nothing changes this year?” Tells you if there is a real problem and urgency.\n2. Authority and process: “Besides you, who else would be involved in a decision like this, and how have you bought similar tools before?” Tells you who decides.\n3. Timeline and budget: “If this looked right, when would you want it running, and is there a budget set aside or would it need approval?”\n\nThese map to BANT (budget, authority, need, timeline). Say that you ask them as part of a conversation, not as a checklist, and that a “no” to need means you politely disqualify and save both sides time.',
          lookFor:
            'Open questions covering need, authority and timing, and what each answer is used for.',
          criteria: [
            'Three open questions, not yes/no',
            'Covers need and urgency',
            'Covers decision maker and process',
            'Covers timing or budget',
            'Knows when to disqualify',
          ],
          source: SRC.hubspotQual,
          reportedAt: 'Sep 2025',
          round: 'Recruiter screen and mock call',
        },
        {
          q: 'How to work an inbound lead call? (Asked at Oracle, BDR, per Glassdoor)',
          answer:
            'An inbound lead asked for something, so start from that and be quick.\n\n1. Respond fast, the same day if possible, and prepare: what they downloaded or asked for, their company, their role.\n2. Open with their request: “You asked for pricing on NetSuite yesterday. Happy to help. May I ask what prompted it?”\n3. Qualify with BANT: need (what problem, what they use today), authority (who else is involved), budget (is money set aside), timeline (when they want it live). The candidate who reported this was told to explain BANT as the go-to framework.\n4. Give value in the call: answer their question honestly, even if part of the answer is “the specialist will confirm exact pricing”.\n5. Book the next step with the account executive while on the call, and send a summary.\n6. Log it in the CRM with clear notes so the AE does not ask the same questions again.',
          lookFor: 'Speed, starting from the lead’s request, BANT, and a clean handover.',
          criteria: [
            'Fast response and preparation',
            'Opens with what the lead asked for',
            'Qualifies with BANT',
            'Books the next step live',
            'Clean notes for the account executive',
          ],
          source: SRC.oracle,
          reportedAt: 'Jan 2026',
          round: 'Screening call and interview',
        },
        {
          q: 'How much experience do you have building your own sequences for outbound prospects? (Asked at HubSpot, BDR, per Glassdoor)',
          answer:
            'Describe one sequence you built: who it was for, the steps, and the results.\n\n“I built my own for finance heads at mid-size manufacturers. Eight touches over 14 working days: day 1 a call and a short email about one problem (month-end close taking too long); day 3 a LinkedIn connection note; day 5 a call and an email with a two-line customer example; day 8 a call; day 10 an email with a question; day 14 a closing email. Each email was under 80 words with one ask. Reply rate went from 2% on the team template to 6%, and I booked 11 meetings from 220 prospects.”\n\nIf you have not built one, say so, then describe how you would: one buyer, one problem, several channels, short messages, and testing one change at a time.',
          lookFor:
            'Real hands-on detail: audience, cadence, channels, message and measured results.',
          criteria: [
            'Names the target buyer',
            'Describes steps, channels and timing',
            'Short, problem-led messages',
            'Reports reply or meeting rates',
            'Tests and improves',
          ],
          source: SRC.hubspotDublin,
          reportedAt: 'Jul 2026',
          round: 'Interview',
        },
        {
          q: 'How are you measured, and how do you compare to your teammates? (Asked at Salesforce, SDR, per Glassdoor)',
          answer:
            'Answer with numbers in three lines: the measure, your result, your rank.\n\n“I am measured on qualified meetings held, target 10 a month, and on pipeline created. Over the last four quarters I averaged 12.5 a month, 125% of target. I ranked second of twelve SDRs last year and first in the most recent quarter.”\n\nThen one line on how: “The difference was calling in the first hour of the day and writing my own emails for my top 20 accounts.”\n\nIf you ranked in the middle, say so and show the trend: “I was sixth of twelve in my first half and third in the second.” Never invent numbers: reference checks and follow-up questions expose them. Freshers can use the closest measure: marks rank, funds raised, or targets at a part-time job.',
          lookFor:
            'Clear metrics, attainment against target, rank, and how the result was achieved.',
          criteria: [
            'States the metric and the target',
            'Gives attainment as a number',
            'Gives rank in the team',
            'Explains what drove it',
          ],
          source: SRC.sfSdrChicago,
          reportedAt: 'Mar 2025',
          round: 'Recruiter phone screen',
        },
        {
          q: 'What was your quota, and give me the numbers. (Asked at Gong, Account Executive, per Glassdoor)',
          answer:
            'Have this ready as a table in your head for every year you want to talk about. A Gartner candidate was asked for quotas for four consecutive years.\n\nFor each year: quota, revenue closed, attainment, rank, average deal size, sales cycle.\n\n“FY25: quota ₹4 crore, closed ₹4.6 crore, 115%, third of 14 AEs. Average deal ₹22 lakh, 60-day cycle, about 60% of pipeline self-sourced. FY24: quota ₹3 crore, closed ₹2.7 crore, 90%. That was my first year in mid-market and my deals slipped at procurement; I started involving finance earlier, which is why FY25 was better.”\n\nBe straight about a miss and say what you changed. Interviewers trust candidates who know their numbers precisely, including the bad year, more than ones who only report wins.',
          lookFor: 'Precise numbers by year, honesty about misses, and what drove the results.',
          criteria: [
            'Quota and attainment for each year',
            'Rank among peers',
            'Deal size and cycle length',
            'Explains a miss without excuses',
            'Share of pipeline self-sourced',
          ],
          source: SRC.gongMm,
          reportedAt: 'May 2025',
          round: 'Interview',
        },
        {
          q: 'If you are handed X number of accounts tomorrow, how will you decide which ones to go after? (Asked at Salesforce, Account Executive, per Glassdoor)',
          answer:
            'Show a simple scoring method, then how you would spend your week.\n\n1. Fit: which accounts look like our best customers (industry, size, tools they use)?\n2. Timing signals: new funding, a new sales or IT head, hiring for relevant roles, a contract with a competitor ending, recent visits to our website.\n3. Access: existing customers or past opportunities, contacts we already know, a referral path.\n4. Potential: how large the deal could be.\n\nScore each account high, medium or low on fit and timing, and sort into three tiers. Tier 1 (the top 15–20%): personal research and multi-person outreach each week. Tier 2: a lighter sequence. Tier 3: marketing emails only, reviewed each quarter.\n\n“In the first two weeks I would also ask the previous owner and customer success which accounts have history, so I do not waste the warm ones.”',
          lookFor: 'A prioritisation framework using fit and timing, tiering, and a plan for time.',
          criteria: [
            'Scores on fit',
            'Uses timing or intent signals',
            'Tiers the accounts',
            'Different effort per tier',
            'Checks account history first',
          ],
          source: SRC.sfAe,
          reportedAt: 'Mar 2026',
          round: 'Interview',
        },
      ],
    },
    {
      id: 'product',
      title: 'Do you know the product, the company and the role?',
      blurb:
        'Salesforce asked candidates to explain its product two different ways, and BrowserStack and Gartner made their own product the pitch. Read the homepage, the pricing page and one customer story before you go.',
      questions: [
        {
          q: 'How would you explain the value of Salesforce’s Sales Cloud to a prospect who is using a competitor’s CRM? (Asked at Salesforce, SDR, per Glassdoor)',
          answer:
            'Do not attack the competitor. Ask, then connect.\n\n1. Respect their choice: “Plenty of good teams use it. What do you like about it?”\n2. Find the gap: “If you could change one thing about how your reps use it, what would it be?” Common answers: reps do not update it, forecasts are unreliable, reports take too long.\n3. Connect one value to that gap in plain words: “Teams move to Sales Cloud when they want one place where every deal, email and forecast lives, so managers can trust the numbers without chasing reps.”\n4. Make the step small: “I am not asking you to switch. Would it be worth 20 minutes to compare how each handles forecasting, so you know your options before renewal?”\n\nIf you do not know a feature, do not guess: “I will bring a specialist for that detail.”',
          lookFor:
            'Respect for the incumbent, discovery of a gap, value in plain words and a low-pressure ask.',
          criteria: [
            'Does not criticise the competitor',
            'Asks what they would change',
            'Links one value to that gap',
            'Asks for a small next step',
            'Does not invent product claims',
          ],
          source: SRC.sfSdr,
          reportedAt: 'Jul 2025',
          round: 'Interview',
        },
        {
          q: 'How would you describe Salesforce to a relative? (Asked at Salesforce, SDR, per Glassdoor)',
          answer:
            'This tests whether you can make something complex simple, which is the job.\n\n“You know how a shopkeeper remembers every regular customer: what they bought, what they asked about, when they last came? A big company with thousands of customers cannot remember that. Salesforce is software that remembers it for them. Every salesperson and support agent can see the full history of a customer, so the customer does not have to repeat themselves and the company knows whom to call next.”\n\nRules: no jargon (do not say CRM or cloud unless you explain it), one comparison from daily life, under 30 seconds. Then check: “Does that make sense?” Use the same approach for any company: who uses it, what problem goes away, one everyday comparison.',
          lookFor: 'A jargon-free explanation with an everyday comparison, delivered briefly.',
          criteria: [
            'No unexplained jargon',
            'An everyday comparison',
            'Says who uses it and why',
            'Under 30 seconds',
          ],
          source: SRC.sfSdr,
          reportedAt: 'Oct 2022',
          round: 'Interview',
        },
        {
          q: 'What is your understanding of the responsibilities for the SDR role? (Asked at Salesforce, SDR, per Glassdoor)',
          answer:
            '“An SDR creates qualified pipeline for account executives. Day to day that means:\n\n- Researching target accounts and the right people in them.\n- Reaching out by phone, email and LinkedIn, many times a day.\n- Responding quickly to inbound leads.\n- Running a short discovery conversation to check need, authority and timing.\n- Booking a meeting with the AE and handing over clear notes.\n- Keeping the CRM accurate.\n\nI am measured on meetings held and qualified opportunities, not on closed revenue. Most of the day is rejection or silence, so consistency matters more than any single call. It is also the training ground for becoming an account executive.”\n\nShowing that you know the hard parts and the measures is what separates you from candidates who say “I will be generating leads”.',
          lookFor:
            'An accurate picture of daily work, the metrics, the hard parts and the career path.',
          criteria: [
            'Pipeline for AEs, not closing',
            'Outbound and inbound activity',
            'Qualification and handover',
            'Names the metrics',
            'Realistic about rejection',
          ],
          source: SRC.sfSdr,
          reportedAt: 'Oct 2021',
          round: 'Panel interview',
        },
        {
          q: 'What is something your manager is coaching you on right now? (Asked at Salesforce, SDR, per Glassdoor)',
          answer:
            'This checks coachability. Give a real, current skill, what the coaching is, and the progress.\n\n“My manager is coaching me on talking less in the first minute of a call. She pointed out from my recordings that I explained the product before asking anything. We agreed a rule: two questions before any pitch. I now review three of my own calls every Friday. My call-to-meeting rate has gone from about 3% to 5% in six weeks, and I am still working on pausing after I ask a question.”\n\nAvoid “nothing” and avoid a disguised strength. Freshers can use a professor, internship manager or team captain. End by saying what feedback you want next: it tells the interviewer you will be easy to coach.',
          lookFor:
            'Self-awareness, a specific skill, action taken on feedback and measurable progress.',
          criteria: [
            'A real, specific skill',
            'What the coach observed',
            'What they changed',
            'Evidence of progress',
            'Still open to feedback',
          ],
          source: SRC.sfSdr,
          reportedAt: 'Oct 2021',
          round: 'Panel interview',
        },
      ],
    },
    {
      id: 'ae',
      title: 'Account executive and strategy questions',
      blurb:
        'For closing roles and big-tech sales teams: lost deals, discovery calls, and how you would grow an account or a market.',
      questions: [
        {
          q: 'Tell us about a time you lost a deal. (Asked at Salesforce, Account Executive, per Glassdoor)',
          answer:
            'Pick a deal that mattered, own the cause, and show what you do differently now. Gong candidates reported the same question.\n\n“Last year I lost a ₹40 lakh deal with a retail chain at the final stage. My champion, the head of operations, loved the product. I had not met the CFO. In the last week the CFO chose the cheaper competitor, and I learned about it by email. Looking back, I confused a keen champion with a decision. Since then I ask in the second meeting: ‘Who signs this, and what do they care about?’ and I do not forecast a deal until I have spoken to that person. My win rate on late-stage deals went from about 45% to 60% the following two quarters.”\n\nDo not blame price, the product or the buyer. The interviewer is checking whether you can diagnose your own deals.',
          lookFor:
            'A real loss, an honest root cause in your own process, and a changed behaviour.',
          criteria: [
            'A significant, specific deal',
            'Root cause in their own process',
            'No blaming price or product',
            'A concrete change since',
            'Evidence the change worked',
          ],
          source: SRC.sfAeNy,
          reportedAt: 'Aug 2026',
          round: 'Interview',
        },
        {
          q: 'Run a mock discovery call. (Interview stage at Gong, Account Executive, per Glassdoor)',
          answer:
            'The candidate who got the offer described this round as “a test of how you run a discovery call”. Run it as you would a real one.\n\n1. Agenda (30 seconds): “I planned 25 minutes: a few questions about your team, then I will share what might be relevant, and we agree a next step. Anything you want to add?”\n2. Current state: “How does your team run sales calls and coaching today?”\n3. Problem and cost: “Where does that break down? What does it cost: lost deals, ramp time for new reps?” Ask “tell me more” at least twice.\n4. Impact and urgency: “If it is the same in six months, what happens?”\n5. Decision: “Who else cares about this? How have you bought tools like this before?”\n6. Summarise: repeat their problem in their words and check you got it right.\n7. Next step: a specific meeting with the right people and a date.\n\nTalk less than the buyer. Do not demo. For closing roles it also helps to bring a short written plan for one target account.',
          lookFor:
            'An agenda, layered questions that reach cost and urgency, a summary and a firm next step.',
          criteria: [
            'Sets an agenda',
            'Uncovers the problem and its cost',
            'Asks follow-up questions, does not pitch early',
            'Maps the decision process',
            'Summarises and books a next step',
          ],
          source: SRC.gongAe,
          reportedAt: 'Sep 2025',
          round: 'Mock discovery call',
        },
        {
          q: 'How would you acquire leads for a small travel agency that has no online presence or familiarity with Google advertising? (Asked at Google, Account Strategist, per Glassdoor)',
          answer:
            'Start with the business, not the ads.\n\n1. Clarify: what do they sell (honeymoon packages, pilgrim tours, corporate travel), where, average booking value, and how customers find them today.\n2. Foundation, free: a Google Business Profile with photos, hours and reviews, so they show up in Maps and “travel agent near me” searches; a simple one-page website with a WhatsApp or call button.\n3. First campaign, small: Search ads on high-intent local phrases (“Kerala honeymoon package from Pune”), a small daily budget, call and lead-form extensions, only in their city.\n4. Measure: cost per enquiry and cost per booking. If a booking earns ₹8,000 and an enquiry costs ₹300 with one in ten booking, it pays.\n5. Grow: add remarketing and seasonal campaigns once the basics work.\n\nExplain it the way you would to the owner: no jargon, a small first step, and how they will know it worked.',
          lookFor:
            'Understanding the client’s business, a staged plan from free to paid, and simple unit economics.',
          criteria: [
            'Asks about the business first',
            'Starts with free local presence',
            'A small, targeted first campaign',
            'Defines cost per lead and per booking',
            'Explains without jargon',
          ],
          source: SRC.googleTravel,
          reportedAt: 'Jan 2025',
          round: 'Interview',
        },
        {
          q: 'If you were in charge of YouTube advertising, what would you do differently? (Asked at Google, Account Strategist, per Glassdoor)',
          answer:
            'Structure it: goal, who is affected, one or two ideas, and how you would measure them.\n\nGoal: grow advertiser revenue without hurting viewers. Three groups matter: viewers, creators, advertisers.\n\nIdea 1, for small advertisers: make it easier for a local business to make a video ad, with templates and guided creation from their photos and website. Measure: number of new small advertisers and how many keep spending after three months.\n\nIdea 2, for viewers: fewer but more relevant ads on long videos, with a frequency cap so the same ad is not repeated. Measure: ad skip rate, watch time, and revenue per viewer hour as the guardrail.\n\nThen the trade-off: fewer ad slots could cut creator income in the short term, so test in one market first.\n\nPick ideas you can defend; the interviewer will push on one of them.',
          lookFor:
            'A stated goal, stakeholder thinking, concrete ideas with metrics and awareness of trade-offs.',
          criteria: [
            'States a goal',
            'Considers viewers, creators and advertisers',
            'One or two specific ideas',
            'A metric and guardrail for each',
            'Names a trade-off and a test',
          ],
          source: SRC.googleYt,
          reportedAt: 'Jun 2026',
          round: 'Interview',
        },
      ],
    },
  ],
  plans: [
    {
      days: 'Days 1–7',
      title: 'If your interview is next week',
      tasks: [
        'Write and rehearse your “why sales” answer with one number in it.',
        'Practise “sell me a pen” and a 2-minute cold call for the company’s product, out loud, five times each.',
        'Learn the company: what it sells, to whom, pricing, two competitors, one customer story.',
        'Prepare three objection answers: not interested, we use a competitor, too expensive.',
        'Know your numbers (target, result, rank) or your closest proof if you are a fresher.',
      ],
    },
    {
      days: 'Days 8–14',
      title: 'Two weeks out',
      tasks: [
        'Work through every question on this page without looking at the answers.',
        'Run three full mock role plays and listen back to yourself.',
        'Write three stories: a win, a failure, and feedback you acted on.',
        'For AE roles: prepare a one-page account plan and a mock discovery call.',
        'Prepare five questions to ask them about targets, ramp time and how top reps work.',
      ],
    },
    {
      days: 'Days 15–30',
      title: 'A month out',
      tasks: [
        'Record a cold call for each of your three target companies.',
        'Send 20 cold messages to sales managers and track replies like a funnel.',
        'Learn one CRM’s basics (HubSpot has a free version).',
        'Read Predictable Revenue or watch Aaron Ross’s SaaStr talk to understand how SaaS sales teams are built.',
        'One role-play practice session every other day.',
      ],
    },
  ],
  resources: [
    {
      title: 'Cold call practice',
      url: '/cold-call-practice',
      kind: 'Our guide',
      why: 'Scripts and voice role play for the cold-call round.',
      free: true,
    },
    {
      title: 'Account Executive CV template',
      url: '/cv-templates/account-executive',
      kind: 'Our guide',
      why: 'Sample one-page resumes with quota and attainment bullets, plus a Word template.',
      free: true,
    },
    {
      title: 'Top tech sales hiring tips from Salesforce recruiters',
      url: SF_BLOG,
      kind: 'Guide',
      why: 'Salesforce’s own description of its three interview stages and what recruiters look for.',
      free: true,
    },
    {
      title: 'Aaron Ross at SaaStr: building an outbound team',
      url: 'https://www.saastr.com/building-outbound-team-aaron-ross',
      kind: 'Guide',
      why: 'How SDR and closer roles are split, from the person who built the model at Salesforce.',
      free: true,
    },
    {
      title: 'Why should we hire you?',
      url: '/why-should-we-hire-you',
      kind: 'Our guide',
      why: 'A three-part pitch for a question BYJU’S candidates reported.',
      free: true,
    },
    {
      title: 'Free mock interview',
      url: '/free-mock-interview',
      kind: 'Our guide',
      why: 'Answer “why sales” and pitch questions out loud and get feedback.',
      free: true,
    },
  ],
  related: [
    { label: 'SDR and sales interview questions', href: '/interview-questions/sales-sdr' },
    { label: 'Account Executive CV template', href: '/cv-templates/account-executive' },
    { label: 'Cold call practice', href: '/cold-call-practice' },
    { label: 'GTM Engineer interview prep', href: '/gtm-engineer' },
    { label: 'Growth interview prep', href: '/growth' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a sales interview?',
      a: 'In the interviews we read, the most common were “why do you want to work in sales”, a live exercise (“sell me a pen”, a mock cold call or a pitch of the company’s product), a story about handling an objection or a failure, and questions on the company’s products. Experienced candidates were also asked for their quota, results and ranking.',
    },
    {
      q: 'How do I answer “sell me this pen”?',
      a: 'Ask before you pitch. Ask how and when the person uses a pen, repeat their need back, offer one benefit that fits that need, and ask for the sale. Listing the pen’s features without asking questions is the usual mistake.',
    },
    {
      q: 'What is the difference between an SDR, a BDR and an account executive?',
      a: 'SDRs and BDRs open conversations and book qualified meetings; the two titles overlap and each company defines them its own way. An account executive takes those meetings and runs the deal to a signed contract, carrying a revenue quota.',
    },
    {
      q: 'What is the salary of a business development executive in India?',
      a: 'AmbitionBox shows a range of ₹1.7 lakh to ₹7 lakh a year for business development executives, from about 85,000 salaries (page dated 5 Mar 2025, read 18 Dec 2026), and ₹2.2 lakh to ₹10 lakh for business development associates. SDR and BDR roles at software companies in our table range from ₹3.6 LPA to ₹18 LPA. The pages do not say whether incentives are included.',
    },
    {
      q: 'How many rounds are there in a sales interview?',
      a: 'Usually three or four. Salesforce describes a recruiter call, a hiring manager round, and a panel interview with a presentation. HubSpot BDR candidates reported a recruiter screen, a manager round with a role play, and three 30-minute interviews. Indian edtech drives often add an aptitude test and a group discussion.',
    },
    {
      q: 'Can a fresher or an engineer get a sales job?',
      a: 'Yes. Edtech, marketplace and SaaS companies hire graduates from any stream as business development associates and SDRs. Interviewers ask engineers why they chose sales, so prepare a deliberate reason and one example of persuading or selling, such as raising sponsorship for a college event.',
    },
    {
      q: 'What should I ask the interviewer in a sales interview?',
      a: 'Ask about the numbers, as you would on a discovery call: what the monthly or quarterly target is, what share of the team hit it last year, how long new hires take to reach full target, how leads are split between inbound and outbound, and what the top performer does differently. These answers also tell you whether the target is realistic.',
    },
    {
      q: 'What should I check in a sales job offer in India?',
      a: 'Ask for the fixed and variable split in writing, how the variable part is calculated and how often it is paid, what happens to incentives if a customer cancels or asks for a refund, the target for your first three months, and the notice period. AmbitionBox ranges do not say whether incentives are included, so compare offers on fixed pay first.',
    },
    {
      q: 'What is BANT?',
      a: 'A way to qualify a lead: Budget (is there money), Authority (who decides), Need (is there a real problem) and Timeline (when they want a solution). An Oracle BDR candidate reported being expected to explain it in the screening call.',
    },
  ],
}

export default sales
