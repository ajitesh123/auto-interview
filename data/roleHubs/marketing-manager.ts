import type { RoleHub } from './types'

// Marketing manager role hub (marketing manager, brand manager, product marketing manager, performance
// and growth marketing manager). Brief: docs/briefs/2026-12-21-marketing-manager-hub.md
// Sources opened on 2026-12-21 (day run, cloud; no browser pane):
// - Interview reports: Glassdoor review pages and Glassdoor question-list pages (each question there shows
//   its company, title and date), AmbitionBox interview pages (Hindustan Unilever). Aggregator lists are not used.
// - Pay: AmbitionBox profile and company pages. From the cloud only the printed RANGE, the number of
//   salaries and the page's own "updated" date are visible; averages are locked. Pages say "annual salary"
//   and do not state base vs total.
// - US Bureau of Labor Statistics, Occupational Outlook Handbook, Advertising, Promotions, and Marketing
//   Managers (page last modified 30 Nov 2026: May 2025 wages, 2025 jobs, 2025–35 projections).
// - Story: HBS Working Knowledge excerpt of McCraw (P&G, 1925 and the 13 May 1931 memo); Sean Ellis,
//   startup-marketing.com (26 Jul 2010).
// - Video: none yet. YouTube oEmbed could not be reached on this run (CLAUDE.md needs every video verified).

const ab = (c: string, r: string) => `https://www.ambitionbox.com/salaries/${c}-salaries/${r}`
const abProfile = (r: string) => `https://www.ambitionbox.com/profile/${r}-salary`
const BLS_MM =
  'https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm'
const HBS_PG =
  'https://hbswk.hbs.edu/archive/american-business-1920-2000-how-it-worked-pg-changing-the-face-of-consumer-marketing'

const marketingManager: RoleHub = {
  slug: 'marketing-manager',
  roleName: 'Marketing Manager',
  shortName: 'Marketing Manager',
  metaTitle: 'Marketing Manager Interview Questions 2026: 33 Real Ones',
  metaDescription:
    'Marketing manager interview prep: 33 questions candidates reported at HUL, Unilever, Google, Microsoft, Salesforce and Nykaa, with answers, rounds and pay.',
  keywords: [
    'marketing manager interview questions',
    'marketing manager interview questions and answers',
    'brand manager interview questions',
    'assistant brand manager interview questions',
    'product marketing manager interview questions',
    'performance marketing manager interview questions',
    'hul brand manager interview',
    'marketing manager salary in india',
    'brand manager salary in india',
    'product marketing manager salary india',
    'marketing case study interview',
  ],
  heroTitle: 'Marketing manager interview prep: brand, product and performance marketing',
  heroDescription:
    '33 questions candidates reported at HUL, Unilever, Google, Microsoft, Salesforce and Nykaa, each with a model answer, plus the rounds, the case tasks and pay ranges.',
  directAnswer:
    'A marketing manager interview tests whether you can think from the customer to a plan to a number. In the reports we read, brand roles at HUL and Unilever asked about the consumer, a favourite brand and a budget or pricing case; product marketing roles at HubSpot, Microsoft and TikTok set a launch plan, a go-to-market case or a mock pitch; performance roles asked for ROAS, cost per lead and what to check when a campaign fails.',
  lastUpdated: '2026-12-21',
  story: {
    summary:
      'Modern marketing management started with brands. On 13 May 1931 Neil McElroy at Procter & Gamble wrote a memo proposing one person in charge of each brand, with a team, running it like a separate business. That brand manager model spread across consumer companies, and software companies later added product marketing and growth roles on top of it.',
    born: { when: '13 May 1931', what: 'P&G approves McElroy’s one-manager-per-brand memo' },
    rise: {
      when: '2010 onwards',
      what: 'Software companies add product marketing and growth marketing roles',
    },
    milestones: [
      {
        when: '1925',
        title: 'P&G sets up market research',
        detail:
          'Procter & Gamble created a formal Market Research Department. Neil McElroy, who would write the brand memo, joined the company the same year.',
        sourceLabel: 'HBS Working Knowledge, excerpt from McCraw, American Business 1920–2000',
        sourceUrl: HBS_PG,
      },
      {
        when: '13 May 1931',
        title: 'One person in charge of each brand',
        detail:
          'McElroy’s three-page memo proposed a manager for each brand with a dedicated team, running the brand like a separate business so that P&G’s own soaps, Camay and Ivory, would compete less with each other. Management approved it.',
        sourceLabel: 'HBS Working Knowledge, excerpt from McCraw, American Business 1920–2000',
        sourceUrl: HBS_PG,
      },
      {
        when: '26 Jul 2010',
        title: 'Sean Ellis names the growth hacker',
        detail: 'Sean Ellis wrote: “A growth hacker is a person whose true north is growth.”',
        sourceLabel: 'Sean Ellis, startup-marketing.com (26 Jul 2010)',
        sourceUrl: 'https://www.startup-marketing.com/where-are-all-the-growth-hackers/',
      },
    ],
    why: [
      'Every company that sells to many people needs someone who owns the customer, the message and the number.',
      'Digital channels made marketing measurable, so interviews now ask for ROAS, cost per lead and attribution.',
      'Software companies split the work: brand, product marketing (positioning and launches) and performance or growth marketing.',
    ],
  },
  aiAngle:
    'AI tools now draft copy, make ad variations and summarise research, so the parts that stay human carry more weight: picking the consumer and the one message, deciding where the money goes, and reading the numbers honestly. Learn to brief an AI assistant for first drafts and research, then spend your preparation on the judgment questions on this page.',
  mustKnow:
    'Our advice for every marketing case, from “spend ₹10 crore” to “launch this product”: start with the objective and the consumer, then choose channels, then say how you will measure and when you would move money. Jumping straight to a TV ad or a list of channels is a common mistake.',
  whatTheRoleIs: [
    'Brand managers (assistant brand manager at entry level) own a brand or product line, mostly at consumer goods companies such as HUL, P&G, ITC, Marico and Nestlé: the consumer, positioning, pack and price, advertising with agencies, and the brand’s sales and margin with the sales team.',
    'Product marketing managers (PMMs) work at software and tech companies. They own who a product is for, how it is positioned, launches, pricing input, and the material sales uses to sell it.',
    'Performance, growth and digital marketing managers run paid and owned channels (search, social, app, email, SEO) against numbers such as cost per acquisition, ROAS and leads. In India the title “marketing manager” can mean any of these, so read the job post closely.',
  ],
  expectationLabels: {
    nav: 'Brand vs product marketing',
    title: 'What hiring managers expect: brand marketing vs product and performance marketing',
    sub: 'Consumer companies hire for consumer insight and P&L ownership; tech companies for launches and numbers.',
    a: 'Brand manager (FMCG and consumer brands)',
    b: 'Product, performance or growth marketing (tech and startups)',
    aNote: 'Common in Indian campus placements',
    differenceTitle: 'How marketing roles differ from nearby roles',
  },
  expectations: {
    b2b: {
      headline:
        'Brand manager: do you understand the consumer and can you run a brand like a business?',
      points: [
        'Expect consumer and brand questions. Unilever asked: “Who is the typical consumer for the particular brand you are interviewing for?”',
        'Expect a case on price, pack or budget, such as HUL’s “If I give you 10 crores, how do you plan on spending it?”',
        'HUL campus loops reported a group discussion before the interviews.',
        'Know the company’s brands and recent ads before you walk in.',
      ],
      metrics: [
        'Sales volume and value growth',
        'Market share',
        'Gross margin',
        'Awareness and brand health from tracking studies',
      ],
    },
    b2c: {
      headline: 'Product or performance marketing: can you launch a product and move a number?',
      points: [
        'Some product marketing loops included a task: a launch plan at HubSpot, a go-to-market case at Microsoft, a mock pitch at TikTok.',
        'Positioning and competitors: Zendesk asked “How do you position a product?”',
        'Performance roles test the numbers: ROAS, cost per lead, and what to check when a campaign is not performing.',
        'Big tech adds product sense, such as Google’s “How would you monetize Google Maps?”',
      ],
      metrics: [
        'Pipeline or revenue from launches',
        'Cost per acquisition or per lead',
        'ROAS (return on ad spend)',
        'Activation and adoption of the product',
      ],
    },
    difference: [
      'Versus sales: sales talks to one buyer at a time and asks for the decision; marketing reaches many people and creates the demand sales works on.',
      'Versus product manager: the PM decides what gets built; the product marketing manager decides who it is for, how it is described and how it reaches the market.',
      'Versus growth roles in product teams: growth teams change the product and run experiments; marketing managers mostly work through campaigns and channels.',
      'Versus agency roles: an agency makes the ads and plans media; the brand or marketing manager owns the brief, the budget and the result.',
    ],
  },
  skills: [
    {
      area: 'Consumer and positioning',
      items: [
        'Describing a target consumer as a person, with a need and a buying moment',
        'Positioning: alternatives, what is different, why it matters',
        'Reading competitors’ pages, prices and ads',
        'Turning research into one clear message',
      ],
    },
    {
      area: 'Brand and pricing',
      items: [
        'Price and pack decisions with a cost floor',
        'Briefing an agency and judging an ad',
        'Working with sales and distribution',
        'Reading a brand’s P&L: volume, price, margin',
      ],
    },
    {
      area: 'Channels and campaigns',
      items: [
        'Splitting a budget across the funnel',
        'Search, social, video, influencer and email basics',
        'Launch plans and sales enablement',
        'Testing before scaling',
      ],
    },
    {
      area: 'Numbers',
      items: [
        'CAC, LTV, ROAS and break-even ROAS',
        'Funnel conversion and where it breaks',
        'Attribution, mix models and holdout tests',
        'A one-page readout of what worked and what did not',
      ],
    },
  ],
  getHired: {
    intro:
      'A marketing CV is read for results: what you launched or ran, for whom, with what budget, and what moved. Freshers can use college fests, a club’s social pages, a small online store or an internship campaign. The strong bullets below are illustrative, with made-up numbers: copy the shape, not the figures.',
    bullets: [
      {
        weak: 'Handled social media for the brand.',
        strong:
          'Ran Instagram and YouTube for a D2C skincare brand on ₹4 lakh a month; cut cost per first order from ₹620 to ₹410 in two quarters by testing 40 creatives.',
      },
      {
        weak: 'Worked on product launches.',
        strong:
          'Led positioning and sales enablement for a new mid-market plan; 6 launch assets used on every first call, ₹2.1 crore pipeline in the first quarter.',
      },
      {
        weak: 'Managed Google Ads campaigns.',
        strong:
          'Rebuilt search campaigns by intent for a tax-filing product; conversion rate 2.8% to 4.1%, cost per sign-up down 31% in the filing season.',
      },
      {
        weak: 'Organised college fest marketing.',
        strong:
          'Planned the fest’s ₹1.5 lakh promotion budget across 12 colleges; footfall up 35% on the previous year, 4 sponsors renewed.',
      },
    ],
    resumeTips: [
      'Lead each job with one result: a number moved, a launch shipped, a budget run.',
      'Name the brand or product, the audience and the channels.',
      'Show the budget you handled; it tells the reader your level.',
      'List the tools the post names: Google Ads, Meta Ads Manager, GA4, HubSpot or Salesforce, a BI tool.',
      'For brand roles, show consumer work: research, store visits, a pack or price change.',
    ],
    channels: [
      {
        name: 'Campus placements (brand roles)',
        how: 'FMCG companies such as HUL hire assistant brand managers and sales and marketing trainees from business schools, with a group discussion and case rounds.',
      },
      {
        name: 'Career pages and LinkedIn',
        how: 'Search “Brand Manager”, “Product Marketing Manager”, “Performance Marketing Manager”, “Growth Marketing” and “Marketing Manager”. Titles vary, so read the duties.',
      },
      {
        name: 'Message the marketing head',
        how: 'Send a short note with one idea for their brand or one teardown of their funnel. It is itself a marketing sample.',
      },
      {
        name: 'Agency or sales first',
        how: 'Agency, sales and analytics roles are common ways into brand and performance marketing.',
      },
    ],
    outreach: {
      title: 'A note to a marketing head',
      body: 'Hi [Name], I am applying for the [role] at [Company] ([link]).\n\nI looked at how [brand/product] shows up for [customer] on [channel]. One idea I would test: [one sentence]. At [college/job] I [ran / launched / grew] [result].\n\nCould I have 15 minutes this week? I can send a one-page version of the idea first.',
      note: 'Keep it under 90 words, one idea only. One follow-up after 4–5 days, then stop.',
    },
    proofOfWork: {
      title: 'A one-page plan for the brand or product you want to work on',
      why: 'Several loops we read (HUL, HubSpot, Microsoft, TikTok) had a case, a launch plan or a pitch. Arriving with a one-page plan for their brand shows preparation and rehearses the hardest round.',
      steps: [
        'Pick one product and one target customer, and write who they are, their need and their buying moment.',
        'Write the one message and two proof points.',
        'Split an assumed budget across awareness, trial and retention, with the reason for each.',
        'Add three metrics and the rule for moving money; then practise presenting it in five minutes.',
      ],
    },
  },
  process: [
    {
      companyType: 'FMCG brand and sales & marketing (HUL, India)',
      rounds: [
        'Résumé shortlist',
        'Group discussion (one report: 8 people, 20 minutes; a reported topic: should CSR be mandatory)',
        'One-on-one interview: about you, favourite brand and ads, why sales and marketing',
        'Case round: price-pack trade-off or how to spend a budget',
      ],
    },
    {
      companyType: 'Global FMCG brand manager (P&G, Glassdoor reviews Feb–Aug 2026)',
      rounds: [
        'Online application',
        'Online assessment (personality plus reasoning)',
        'First behavioural interview',
        'Second behavioural interview with senior managers',
      ],
    },
    {
      companyType: 'B2B SaaS product marketing (HubSpot, Salesforce, Zendesk)',
      rounds: [
        'Recruiter screen',
        'Hiring manager interview',
        'Task: a launch plan to build (HubSpot, reported Nov 2022) or a product marketing case (Zendesk, Jan 2022)',
        'Interviews with marketing leaders (Salesforce, Jan 2024)',
      ],
    },
    {
      companyType: 'Indian consumer tech and SaaS (Nykaa, Zoho)',
      rounds: [
        'HR round',
        'Hiring manager',
        'Head of department or head of marketing (Nykaa, Mar 2026)',
        'An assignment in some loops (an earlier Nykaa review, Sep 2023)',
      ],
    },
  ],
  pay: {
    title: 'Pay: India ranges by title and company (AmbitionBox), US medians (BLS)',
    headline: '₹2.6–57 LPA at 14 firms (AmbitionBox) · US median $166,790',
    intro:
      'AmbitionBox shows a range of ₹6.5 lakh to ₹35 lakh a year for product marketing managers in India (about 2,600 salaries) and ₹3.6 lakh to ₹33 lakh for brand managers (about 9,000). For the title “marketing manager” at single companies the ranges run from ₹6–19 LPA at Zomato to ₹22–57 LPA at Asian Paints. We show ranges, not averages, because that is what the pages printed when we read them; each row carries the page’s own date, from 2024 to 2025. The pages say “annual salary” and do not state base vs total, so ask for the fixed and variable split in any offer. In the US, the Bureau of Labor Statistics puts the median marketing manager’s pay at $166,790 (May 2025).',
    tables: [
      {
        region: 'India: range by job title (AmbitionBox)',
        tab: 'India · by title',
        currency: 'INR (₹, lakh per annum, lowest to highest typical salary)',
        rows: [
          {
            band: 'Product Marketing Manager (about 2,600 salaries)',
            experience: '2–13 yrs · page dated 11 Mar 2025',
            value: '₹6.5–35 LPA',
            url: abProfile('product-marketing-manager'),
          },
          {
            band: 'Brand Manager (about 9,000 salaries)',
            experience: '2–13 yrs · page dated 5 Mar 2025',
            value: '₹3.6–33 LPA',
            url: abProfile('brand-manager'),
          },
          {
            band: 'Assistant Brand Manager (about 2,400 salaries)',
            experience: '1–11 yrs · page dated 15 Mar 2025',
            value: '₹2.8–26.3 LPA',
            url: abProfile('assistant-brand-manager'),
          },
        ],
        note: 'Ranges printed on each AmbitionBox profile page, read 21 Dec 2026. The general “Marketing Manager” profile page could not be opened on this date, so that title appears only in the company table. AmbitionBox’s separate “Marketing” profile is a different, more junior title and is not used here.',
        sourceLabel: 'AmbitionBox salary profile pages',
        sourceUrl: abProfile('product-marketing-manager'),
        asOf: 'Read Dec 21, 2026 (pages dated Mar 2025)',
      },
      {
        region: 'India: range by company (AmbitionBox)',
        tab: 'India · by company',
        currency: 'INR (₹, lakh per annum, lowest to highest typical salary)',
        rows: [
          {
            band: 'Asian Paints · Marketing Manager (18 reports)',
            experience: '2–7 yrs · Feb 2025',
            value: '₹22–57 LPA',
            url: ab('asian-paints', 'marketing-manager'),
          },
          {
            band: 'Marico · Brand Manager (41 reports)',
            experience: '4–10 yrs · Mar 2025',
            value: '₹18.7–53 LPA',
            url: ab('marico-limited', 'brand-manager'),
          },
          {
            band: 'Amazon · Marketing Manager (177 reports)',
            experience: '3–12 yrs · Feb 2025',
            value: '₹12.9–45 LPA',
            url: ab('amazon', 'marketing-manager'),
          },
          {
            band: 'Google · Marketing Manager (38 reports)',
            experience: '0–9 yrs · Feb 2025',
            value: '₹10–40 LPA',
            url: ab('google', 'marketing-manager'),
          },
          {
            band: 'Flipkart · Marketing Manager (49 reports)',
            experience: '3–10 yrs · Jan 2025',
            value: '₹13–30 LPA',
            url: ab('flipkart', 'marketing-manager'),
          },
          {
            band: 'Deloitte · Marketing Manager (30 reports)',
            experience: '0–15 yrs · Mar 2025',
            value: '₹7.8–27.8 LPA',
            url: ab('deloitte', 'marketing-manager'),
          },
          {
            band: 'Swiggy · Marketing Manager (39 reports)',
            experience: '3–10 yrs · Jan 2025',
            value: '₹16.6–26.3 LPA',
            url: ab('swiggy', 'marketing-manager'),
          },
          {
            band: 'Infosys · Marketing Manager (36 reports)',
            experience: '0–15 yrs · Feb 2025',
            value: '₹8–26.3 LPA',
            url: ab('infosys', 'marketing-manager'),
          },
          {
            band: 'Accenture · Marketing Manager (33 reports)',
            experience: '0–13 yrs · Feb 2025',
            value: '₹6.4–22.9 LPA',
            url: ab('accenture', 'marketing-manager'),
          },
          {
            band: 'TCS · Marketing Manager (93 reports)',
            experience: '3–11 yrs · Mar 2025',
            value: '₹6–22.9 LPA',
            url: ab('tcs', 'marketing-manager'),
          },
          {
            band: 'Zomato · Marketing Manager (29 reports)',
            experience: '2–6 yrs · Feb 2025',
            value: '₹6–19.2 LPA',
            url: ab('zomato', 'marketing-manager'),
          },
          {
            band: 'ITC · Marketing Manager (17 reports)',
            experience: '0–10 yrs · Apr 2024',
            value: '₹7–17.4 LPA',
            url: ab('itc', 'marketing-manager'),
          },
          {
            band: 'BYJU’S · Marketing Manager (573 reports)',
            experience: '1–10 yrs · Mar 2025',
            value: '₹5–14 LPA',
            url: ab('byjus', 'marketing-manager'),
          },
          {
            band: 'Paytm · Marketing Manager (26 reports)',
            experience: '0–11 yrs · Dec 2024',
            value: '₹2.6–9.7 LPA',
            url: ab('paytm', 'marketing-manager'),
          },
        ],
        note: 'Salary range on each company’s AmbitionBox page, read 21 Dec 2026; the month beside the experience range is the page’s own “updated” date. Companies with fewer than 10 reports are left out. Where AmbitionBox shows a fixed and variable split (Accenture, ITC, Marico), most of the pay is fixed: 84–86%. The same title means different jobs at different firms: at an IT services company “marketing manager” is often B2B or event marketing, at Asian Paints or Marico it is brand management.',
        sourceLabel: 'AmbitionBox company salary pages',
        sourceUrl: ab('amazon', 'marketing-manager'),
        asOf: 'Read Dec 21, 2026',
      },
      {
        region: 'United States: median annual wage (Bureau of Labor Statistics)',
        tab: 'US · BLS',
        currency: 'USD ($ per year, May 2025)',
        rows: [
          {
            band: 'Marketing managers, top 10% earn more than',
            experience: 'All levels',
            value: '$293,610',
            url: BLS_MM,
          },
          {
            band: 'Marketing managers in information (tech, media), median',
            experience: 'All levels',
            value: '$192,600',
            url: BLS_MM,
          },
          {
            band: 'Marketing managers, median',
            experience: 'All levels',
            value: '$166,790',
            url: BLS_MM,
          },
          {
            band: 'Advertising and promotions managers, median',
            experience: 'All levels',
            value: '$133,660',
            url: BLS_MM,
          },
          {
            band: 'Marketing managers, lowest 10% earn less than',
            experience: 'All levels',
            value: '$90,260',
            url: BLS_MM,
          },
        ],
        note: 'From the BLS Occupational Outlook Handbook page last modified 30 Nov 2026. BLS lists median pay for marketing managers by industry: information $192,600, management of companies $172,580, finance and insurance $172,350, professional and technical services $170,050, wholesale trade $165,630.',
        sourceLabel: 'US Bureau of Labor Statistics, Occupational Outlook Handbook',
        sourceUrl: BLS_MM,
        asOf: 'May 2025 wages; read Dec 21, 2026',
      },
    ],
  },
  hiring: {
    title: 'How many marketing manager jobs there are in the US',
    segments: true,
    intro:
      'The US Bureau of Labor Statistics counts 421,600 marketing managers and 33,200 advertising and promotions managers in 2025. It projects 7% growth for marketing managers and a 4% fall for advertising and promotions managers from 2025 to 2035, with about 36,300 openings a year across both.',
    companies: [
      {
        name: 'Marketing managers',
        count: 421600,
        segment: 'Projected +7% by 2035',
      },
      {
        name: 'Advertising and promotions managers',
        count: 33200,
        segment: 'Projected −4% by 2035',
      },
    ],
    method:
      'Employment in 2025 from the BLS Occupational Outlook Handbook, Advertising, Promotions, and Marketing Managers (454,800 jobs in total). BLS also reports where marketing managers work: professional, scientific and technical services 23%, management of companies 12%, and finance and insurance, information, and wholesale trade 10% each. These are US jobs, not India, and not new hires.',
    sourceLabel: 'US Bureau of Labor Statistics',
    sourceUrl: BLS_MM,
    countLabel: 'jobs',
    figureSub: 'Jobs in the US in 2025, with the BLS projection for 2025 to 2035.',
    asOf: 'Read Dec 21, 2026',
  },
  questionGroups: [
    {
      id: 'why',
      title: 'About you and why marketing',
      blurb:
        'Short, specific and about them: one result of yours, one observation about their brand or product.',
      questions: [
        {
          q: 'What do you think you could add to this role? What made you interested in this role in particular? (Asked at HubSpot, Product Marketing Manager, per Glassdoor)',
          answer:
            "Answer in three beats: what the role needs, the proof you have it, and why this team now. Read the job post and pull out its two biggest needs, for example 'launch messaging for mid-market' and 'sales enablement'. Match each need to one result of yours: 'I rewrote the pitch deck for our SMB plan and sales used it on every first call; win rate on those deals went up' (give your real number). Then say why this role and not any PMM job: a product you use, the customer segment you know, or the stage of the company. Close with what you would do in your first 90 days, such as talking to 10 customers and 5 sales reps before touching messaging. Keep it under two minutes and specific to their product, not to marketing in general.",
          lookFor:
            "A clear match between the role's needs and one or two concrete results, plus a reason that is specific to this company.",
          criteria: [
            "Names the role's top 2 needs",
            'Backs each with a real result',
            'Gives a company-specific reason',
            'Ends with a first-90-days idea',
          ],
          source: {
            label: 'Glassdoor, HubSpot Product Marketing Manager',
            url: 'https://www.glassdoor.co.in/Interview/HubSpot-Interview-E227605-RVW70728155.htm',
          },
          reportedAt: 'Nov 2022',
          round: 'Recruiter / hiring manager',
        },
        {
          q: 'Why are you choosing a career in marketing after studying engineering? (Asked at Zoho, Product Marketing Associate, per Glassdoor)',
          answer:
            "Treat the switch as an advantage, not an apology. Structure: the moment you got pulled in, what you did about it, and why engineering helps. Example: 'In my final year I built a small app and found that getting 200 users was harder than building it (for example). I ran the launch posts, a college WhatsApp push and a feedback form, and learned I enjoy the user side most.' Then link the degree to product marketing: you can read a spec, talk to engineers in their language, and turn a feature into a customer benefit. For a SaaS company like Zoho, say you want to market technical products where that translation matters. End with proof you are serious: a course, a blog, a campaign you ran, or a teardown of one of their products.",
          lookFor:
            'A real trigger story and a convincing link between technical skill and explaining products to customers.',
          criteria: [
            "Gives a specific moment, not 'I always liked marketing'",
            'Shows something they actually did',
            'Links engineering to product marketing',
            "Mentions the company's products",
          ],
          source: {
            label: 'Glassdoor, Zoho Product Marketing Associate (Chennai)',
            url: 'https://www.glassdoor.sg/Interview/Zoho-Interview-E328604-RVW54680926.htm',
          },
          reportedAt: 'Oct 2024',
          round: 'One-on-one rounds',
        },
        {
          q: 'Tell me about yourself and your interest in Nykaa Beauty. (Asked at Nykaa, Senior Executive, per Glassdoor)',
          answer:
            "Use present, past, future in 60 to 90 seconds. Present: your current role and one result, for example 'I run Instagram and influencer campaigns for a D2C skincare brand.' Past: the one or two steps that led here. Future: why Nykaa Beauty. Make the interest concrete: you shop on the app, you noticed how it mixes content (tutorials, reviews) with commerce, or how it runs sale events and brand launches. Add one observation and one idea, for example 'search for a skin concern gives great products but thin how-to content; I'd test short creator videos on those pages.' Avoid listing your whole CV. The interviewer wants to see that you know the category, the customer and the platform, and that your experience fits the team you are joining.",
          lookFor:
            "A tight personal story plus genuine, specific knowledge of Nykaa's customer and app.",
          criteria: [
            'Under 90 seconds',
            'One quantified result',
            'A specific observation about Nykaa',
            'A small idea tied to the role',
          ],
          source: {
            label: 'Glassdoor, Nykaa Senior Executive (Mumbai)',
            url: 'https://www.glassdoor.com/Interview/Nykaa-Interview-E3950094-RVW79915114.htm',
          },
          reportedAt: 'Mar 2026',
          round: 'HR / hiring manager',
        },
        {
          q: 'Tell me something about yourself for 15 minutes. (Asked at Hindustan Unilever, Global Assistant Brand Manager, per Glassdoor)',
          answer:
            "Fifteen minutes is a test of storytelling and self-awareness, so give it a shape. Open with a one-line headline ('I like turning consumer insight into growth'). Then tell three chapters, each about four minutes: a defining early experience, your best work result, and a setback you learned from. Use STAR inside each: for example 'I ran a sampling drive in 40 college hostels; trial went up but repeat did not, so we changed the pack size' (numbers here are examples, use your own). Weave in brand-manager traits HUL looks for: consumer obsession, ownership, working with sales and agencies. Leave two minutes on why HUL and this category. Check in once ('Shall I go deeper on any part?') so it feels like a conversation, not a speech.",
          lookFor:
            'Structure and energy over a long time, with clear evidence of consumer thinking and leadership.',
          criteria: [
            'Has a headline and chapters',
            'Each chapter has a result',
            'Shows a failure and learning',
            'Ends on why HUL',
          ],
          source: {
            label: 'Glassdoor, Hindustan Unilever Global Assistant Brand Manager',
            url: 'https://clear.glassdoor.nl/Interview/brand-manager-interview-questions-SRCH_KO0,13_IP11.htm',
          },
          reportedAt: 'Apr 2024',
        },
        {
          q: 'What do you know about the brand? (Asked at Reckitt, Brand Manager, per Glassdoor)',
          answer:
            "Show homework in a simple frame: consumer, position, performance, opportunity. Consumer: who buys it and why (for a hygiene brand like Dettol, for example, a parent wanting protection for family). Position: its promise and how ads express it. Performance: what you could find in public sources, such as the company's annual report or results commentary on the category; say where you read it. Competition: the two main rivals and how they differ on price or claim. Then give one opportunity and one risk, for example a growing need in a channel such as quick commerce, and private-label pressure. End with a question back ('How is the brand thinking about premium versus mass?'). Never quote numbers you cannot source; say 'from the annual report' or 'from my store visits'.",
          lookFor:
            "Real preparation, a clear view of the brand's consumer and position, and one sensible opportunity.",
          criteria: [
            'Names target consumer and promise',
            'Knows main competitors',
            'Cites where facts came from',
            'Offers one opportunity and one risk',
          ],
          source: {
            label: 'Glassdoor, Reckitt Brand Manager',
            url: 'https://www.glassdoor.co.in/Interview/Reckitt-Interview-E3600-RVW79711932.htm',
          },
          reportedAt: 'May 2025',
          round: 'Interview with a current brand manager',
        },
        {
          q: 'Tell me about yourself. An influencer you follow. (Asked at Unilever, Assistant Brand Manager, per Glassdoor)',
          answer:
            "Keep 'about yourself' to 90 seconds (present, past, why brand management), then use the influencer question to show marketing judgment, not fandom. Pick one creator and explain three things: who their audience is, why it trusts them, and what a brand could learn. For example: 'I follow a finance creator who explains one idea per reel in simple Hindi; comments show the audience is first-time earners in small cities. Brands that work with her well let her keep her format instead of forcing a script.' Then link it to Unilever: which of its brands could reach a similar audience and how you would measure the collaboration (reach is not enough; look at saves, comments and search lift). Avoid naming someone controversial.",
          lookFor:
            'Whether the candidate reads creators as a marketer: audience, trust and fit with a brand.',
          criteria: [
            'Short personal pitch',
            "Explains the influencer's audience",
            'Draws a brand lesson',
            'Mentions how to measure it',
          ],
          source: {
            label: 'Glassdoor, Unilever Assistant Brand Manager',
            url: 'https://www.glassdoor.co.in/Interview/Unilever-Interview-E3513-RVW537470.htm',
          },
          reportedAt: 'Oct 2025',
        },
      ],
    },
    {
      id: 'brand',
      title: 'Brand, consumer and pricing',
      blurb:
        'The brand manager round: who the consumer is, what the brand stands for, and price and pack decisions with numbers that add up.',
      questions: [
        {
          q: 'Who is the typical consumer for the particular brand you are interviewing for? (Asked at Unilever, Assistant Brand Manager, per Glassdoor)',
          answer:
            "Describe a person, not a demographic table. Use who, need, moment, barrier. Who: for example, for a mass shampoo in India, a woman of 25 to 40 in a town, buying for the family. Need: clean, manageable hair at a price she trusts. Moment: weekly shopping at the kirana or a monthly online order; sachets when cash is short. Barrier: switching cost is low and promotions pull her to rivals. Then show how the brand speaks to her today (pack sizes, ad message, channels) and one gap you see. Say how you would check your view: store visits, talking to five shoppers, or the brand's own research. Ending with 'what I would validate first' shows you treat this as a hypothesis.",
          lookFor:
            'A vivid, specific consumer picture tied to buying moments, plus humility about validating it.',
          criteria: [
            'Concrete person, not just age band',
            'Names need and buying moment',
            'Links to how brand reaches them',
            'Says how to validate',
          ],
          source: {
            label: 'Glassdoor, Unilever Assistant Brand Manager',
            url: 'https://www.glassdoor.co.in/Interview/Unilever-Interview-E3513-RVW537470.htm',
          },
          reportedAt: 'Jun 2026',
        },
        {
          q: 'Tell me your favorite brand. Why is it your favorite? Which is your favorite ad of Bru? (Asked at Hindustan Unilever, Sales & Marketing, per AmbitionBox)',
          answer:
            "They want brand thinking, so explain the 'why' like a brand manager. Pick a brand you know well and cover: the consumer it serves, the single idea it owns, how every touchpoint repeats that idea, and what it does better than rivals. For example: 'Amul: it owns honest, everyday Indian taste. The topical billboard ads keep it fresh daily for very little money, and the price stays mass.' For the ad question, if they name an HUL brand like Bru, prepare by watching two or three of its recent ads before the interview. Describe the ad, the insight behind it (for example coffee as a moment of togetherness), whether the brand is clearly linked, and what you would change. Have one HUL brand ready too.",
          lookFor:
            'Whether you can explain why a brand works (insight, consistency, distinctiveness), not just that you like it.',
          criteria: [
            "Names the brand's core idea",
            'Explains consistency across touchpoints',
            'Breaks an ad into insight and execution',
            "Prepared on the company's own brands",
          ],
          source: {
            label: 'AmbitionBox, Hindustan Unilever Sales & Marketing',
            url: 'https://www.ambitionbox.com/interviews/hindustan-unilever-interview-questions/sales-and-marketing',
          },
          round: 'One-on-one',
        },
        {
          q: 'What would you prefer if two options are given: increase the quantity by 100 mg and price Dove at 70, or reduce the quantity and price it around 40? (Asked at Hindustan Unilever, Sales & Marketing, per AmbitionBox)',
          answer:
            'This is a trade-up versus a low price point. Ask for the objective first: more households trying Dove (penetration), more margin, or protecting the premium image.\n\nOption A, a bigger pack at ₹70, gives current users better value per gram and keeps Dove’s premium cues, but it does not bring in new buyers who find the entry price high.\n\nOption B, a smaller pack at around ₹40, lowers the cost of trying the brand and reaches new users and smaller towns, but it usually raises the cost per gram for the company and can make the brand look cheaper.\n\nCompare both on price per gram for the shopper, margin per unit for the company and the retailer, and who each pack is for. A common answer: keep the core pack, add the low price point as a trial pack in chosen markets, and measure new buyers, repeat and margin before rolling it out.',
          lookFor:
            'Asking for the objective, then comparing the two packs on shopper value, margin and brand image, ending in a testable recommendation.',
          criteria: [
            'Asks for the objective',
            'Compares price per gram and margin',
            'Weighs reach against premium image',
            'Recommends a test',
          ],
          source: {
            label: 'AmbitionBox, Hindustan Unilever Sales & Marketing',
            url: 'https://www.ambitionbox.com/interviews/hindustan-unilever-interview-questions/sales-and-marketing',
          },
          round: 'Case study',
        },
        {
          q: 'How will you calculate the price? (Asked at Honasa Consumer, Brand Manager, per Glassdoor)',
          answer:
            'Walk through three lenses and then a check. Cost: unit cost plus packaging, freight, the marketplace or retailer margin, and GST, since MRP in India includes GST; adding your target gross margin gives a target price. Competitor range: price per ml or gram of the 3 to 5 closest products. Customer value: what your target pays for and the price points they recognise. Worked example (assumed numbers): unit cost Rs 90, channel margin 30%, target gross margin 65% gives a net price near Rs 370 before GST; add GST (check the product’s HSN rate) and the MRP lands roughly between Rs 390 and Rs 435. If rivals sit at Rs 349 to Rs 449, Rs 449 works, or Rs 399 if you accept a lower margin. Then check discount headroom for sales events and how it fits your range ladder. Mention testing two price points on D2C traffic before fixing marketplace prices.',
          lookFor:
            'A clear method that combines cost, competition and consumer value, with numbers that add up.',
          criteria: [
            'Builds up cost, channel margin and GST',
            'Benchmarks per-unit competitor prices',
            'Uses consumer price points',
            'Leaves room for discounts and tests',
          ],
          source: {
            label: 'Glassdoor, Honasa Consumer (Mamaearth), Brand Manager page (Gurgaon, Haryana)',
            url: 'https://www.glassdoor.com.au/Interview/Honasa-Consumer-Interview-E8307385-RVW90074144.htm',
          },
          reportedAt: 'Aug 2024',
        },
        {
          q: 'How would you address TOMA (top-of-mind awareness) of Brand A for SEC A, B? (Asked at Dialog Axiata, Assistant Brand Manager, per Glassdoor)',
          answer:
            'First diagnose, then act, then measure. Diagnose: is low top-of-mind awareness caused by low spend, weak distinctive assets (logo, sound, colour), or a message that does not matter to upper socio-economic groups? Check brand tracking against competitors. Act: give one clear, relevant message for SEC A/B, use consistent distinctive assets, and pick channels they use, for example connected TV, premium digital video, airport and office outdoor, and sponsorships tied to their interests. Keep reach high with frequency of a few exposures per week during bursts. Measure: unaided recall and TOMA in brand tracking before and after (for example a quarterly wave), plus search volume for the brand. Name what you would stop doing to fund it.',
          lookFor:
            'Understanding of awareness metrics and how reach, consistency and distinctive assets build them.',
          criteria: [
            'Diagnoses why TOMA is low',
            'Targets SEC A/B channels',
            'Uses distinctive brand assets',
            'Measures with brand tracking',
          ],
          source: {
            label: 'Glassdoor, Dialog Axiata Assistant Brand Manager',
            url: 'https://clear.glassdoor.nl/Interview/brand-manager-interview-questions-SRCH_KO0,13_IP11.htm',
          },
          reportedAt: 'Jan 2024',
        },
        {
          q: 'What do you think our competitors are doing that is better than us? (Asked at Zendesk, Product Marketing Manager, per Glassdoor)',
          answer:
            "Be honest, specific and constructive. Prepare by visiting two competitors' websites, pricing pages and review sites. Then structure: one or two things a rival does better, why it matters to buyers, and what you would do. Example: 'Competitor A's pricing page lets a small team see the total cost in one click; yours needs a sales call for some plans. For a small-business buyer that is friction.' Another angle: a clearer message for one segment, stronger content, or faster onboarding. End with your idea and how to test it, for example a page experiment measured by trial starts. Do not trash the company; show you would bring outside-in thinking.",
          lookFor:
            'Real competitive research and a calm, actionable view rather than flattery or criticism.',
          criteria: [
            'Names specific competitors',
            'Points to concrete differences',
            'Explains buyer impact',
            'Suggests a testable response',
          ],
          source: {
            label: 'Glassdoor, Zendesk Product Marketing Manager',
            url: 'https://www.glassdoor.co.in/Interview/Zendesk-Interview-E360923-RVW58857547.htm',
          },
          reportedAt: 'Jan 2022',
        },
      ],
    },
    {
      id: 'campaigns',
      title: 'Campaigns, budgets and channels',
      blurb:
        'Start from the objective, split the money across the funnel, keep some back to test, and say when you would move it.',
      questions: [
        {
          q: 'If I give you 10 crores, how do you plan on spending it? You can do anything with it. (Asked at Hindustan Unilever, Sales & Marketing, per AmbitionBox)',
          answer:
            'Do not jump to a TV ad. First set an objective and a brand: for example, grow trial of a new variant in two states. Then split the budget by the funnel and keep a reserve. A sample plan with assumed shares: 50% awareness (regional TV and YouTube in the two states), 25% trial (sampling, retailer schemes, quick-commerce placement), 15% content and influencers in local languages, 10% held back for what works. Add the measures: reach and recall for awareness, trial and repeat from retail data, and sales lift versus a control state. Close with what would make you shift money mid-way, such as a channel with a cost per trial far above plan.',
          lookFor:
            'Starting from an objective, a funnel-based split, and a way to measure and reallocate.',
          criteria: [
            'Sets a clear objective first',
            'Splits budget across funnel with reasons',
            'Keeps a test or reserve budget',
            'Defines success metrics',
          ],
          source: {
            label: 'AmbitionBox, Hindustan Unilever Sales & Marketing',
            url: 'https://www.ambitionbox.com/interviews/hindustan-unilever-interview-questions/sales-and-marketing',
          },
          round: 'Case study',
        },
        {
          q: 'Develop a strategy to increase women viewership of cricket. (Asked at Hindustan Unilever, Sales & Marketing, per AmbitionBox)',
          answer:
            'Segment, find barriers, then design moves per segment. Segments: young women already into sport, homemakers who watch with family, and casual fans. Barriers: long formats, jargon, few relatable stars, viewing time clashing with routines. Moves: short highlight formats and explainers in regional languages, stories of women players, women commentators, watch-party events in colleges, and social content built around personalities rather than stats. Partnerships: brands that already reach women. Measure with viewership share by gender from ratings or streaming data, app sign-ups by women, and engagement on clips. Prioritise one segment first (for example college women) and say why: easiest to reach and likely to influence others.',
          lookFor: 'Consumer segmentation and barrier-based thinking, not a list of random ideas.',
          criteria: [
            'Segments the audience',
            'Identifies real barriers',
            'Matches ideas to barriers',
            'Defines how to measure viewership change',
          ],
          source: {
            label: 'AmbitionBox, Hindustan Unilever Sales & Marketing',
            url: 'https://www.ambitionbox.com/interviews/hindustan-unilever-interview-questions/sales-and-marketing',
          },
          reportedAt: 'Dec 2015',
        },
        {
          q: 'Explain how you scaled a brand from 0 to X. (Asked at Licious, Growth Marketing, per Glassdoor)',
          answer:
            "Tell it in stages with numbers you actually own. Stage 1, find fit: who bought first and why, for example 'first 500 orders came from two neighbourhoods via WhatsApp groups and referrals' (assumed example). Stage 2, find a repeatable channel: which paid or organic channel gave acceptable cost per order and why you chose it. Stage 3, scale: what broke (creative fatigue, rising CAC, delivery limits) and how you fixed it. Give the key metrics at each stage: orders, CAC, repeat rate, contribution per order. End with what you would do differently. If you have not scaled from zero, use the closest example and say so; interviewers dislike inflated claims.",
          lookFor:
            'Ownership of a real growth journey with stage-by-stage metrics and honest lessons.',
          criteria: [
            'Breaks growth into stages',
            'Names channels and why',
            'Quantifies CAC, repeat or orders',
            'Shares what broke and what they learned',
          ],
          source: {
            label: 'Glassdoor, Licious Growth Marketing (Bengaluru)',
            url: 'https://www.glassdoor.com/Interview/Licious-Interview-E1193565-RVW103347104.htm',
          },
          reportedAt: 'Mar 2026',
        },
        {
          q: 'How would you prioritize customer acquisition channels? (Asked at Tevra Brands, Senior Manager Brand Marketing, per Glassdoor)',
          answer:
            'Score channels against a few criteria, then test. Criteria: where the target customer already is, expected cost per acquisition versus customer value, scale available, speed to learn, and fit with the brand. Example (assumed): for a pet-products brand, search and marketplace ads catch existing demand at a known cost; social video builds new demand but costs more per sale; partnerships with vets are slow but high-trust. Start with two or three channels, give each a small test budget and a clear target (for example CAC under one third of expected 12-month gross profit), and run for a fixed period. Double down on winners, cut losers, and revisit as costs change.',
          lookFor:
            'A clear scoring method grounded in unit economics, followed by disciplined testing.',
          criteria: [
            'Uses explicit criteria',
            'Links CAC to customer value',
            'Starts small with tests',
            'Has a rule to scale or cut',
          ],
          source: {
            label: 'Glassdoor, Tevra Brands Senior Manager, Brand Marketing',
            url: 'https://clear.glassdoor.nl/Interview/brand-manager-interview-questions-SRCH_KO0,13_IP7.htm',
          },
          reportedAt: 'Mar 2022',
        },
        {
          q: 'Tell me about how you create PPC strategies. (Asked at ClearTax, Senior Performance Marketing Manager, per Glassdoor)',
          answer:
            "Go from goal to keywords to structure to optimisation. Goal: for example sign-ups for tax filing at a target cost per sign-up. Keywords: split brand, competitor, high-intent ('file ITR online') and research terms; add negatives. Structure: campaigns by intent and product, tight ad groups, landing pages that match the search. Bidding: start with manual or maximise conversions to gather data, then move to target CPA once conversions are steady. Seasonality: for a tax product, budgets peak near the filing deadline, so plan bids and budgets around it. Optimise weekly: search terms, ad copy tests, landing page conversion, and quality score. Report on cost per sign-up and paid conversion, not just clicks.",
          lookFor:
            'Hands-on knowledge of search campaign structure, bidding and optimisation tied to business outcomes.',
          criteria: [
            'Starts from a business goal',
            'Structures by intent',
            'Explains bidding approach',
            'Mentions seasonality and optimisation loop',
          ],
          source: {
            label: 'Glassdoor, ClearTax Senior Performance Marketing Manager (Bengaluru)',
            url: 'https://www.glassdoor.ie/Interview/ClearTax-Interview-E1164808-RVW98197232.htm',
          },
          reportedAt: 'Jun 2025',
          round: 'Hiring manager technical round',
        },
        {
          q: 'How would you increase paid MQLs month on month by 15-20% in the next 6 months and pull cost per MQL down? (Asked at vFairs, Performance Marketing Manager, per Glassdoor)',
          answer:
            'Check the math, then work three levers. Math: 15% a month compounds to about 2.3x in six months (20% a month to about 3x), so spend alone will not do it. Lever 1, conversion: fix landing pages and forms (fewer fields, clear offer); a lift from 3% to 4% conversion (example) cuts cost per MQL by a quarter. Lever 2, targeting: move budget to campaigns and keywords with the best MQL-to-opportunity rate, add negatives, refresh audiences. Lever 3, new demand: test LinkedIn or YouTube with gated content and retarget. Agree the MQL definition with sales so quality does not drop. Track weekly: spend, CTR, conversion rate, cost per MQL, MQL-to-SQL rate.',
          lookFor:
            'Understanding that cost per MQL falls through conversion and targeting, with quality protected.',
          criteria: [
            'Does the compounding math',
            'Prioritises conversion rate fixes',
            'Reallocates by downstream quality',
            'Aligns MQL definition with sales',
          ],
          source: {
            label: 'Glassdoor, vFairs Performance Marketing Manager',
            url: 'https://static.glassdoor.com.mx/Interview/performance-marketing-manager-interview-questions-SRCH_KO0,29_IP44.htm',
          },
          reportedAt: 'Apr 2023',
        },
      ],
    },
    {
      id: 'metrics',
      title: 'Metrics and measurement',
      blurb:
        'Performance and growth roles test the numbers: ROAS, cost per lead, attribution and how you diagnose a bad campaign.',
      questions: [
        {
          q: 'How do you measure success on a marketing campaign? What KPIs do you look at? (Asked at Salesforce, Product Marketing Manager, per Glassdoor)',
          answer:
            "Set the KPI before launch and tie it to the campaign's job. Use three layers. Business outcome: pipeline created, revenue influenced, or adoption of the feature you launched. Funnel health: leads or sign-ups, conversion between stages, cost per lead or per opportunity. Leading signals: reach, click-through, content engagement. Example: for a launch webinar, the goal might be, for example, 300 registrations, 40% attendance and 20 sales opportunities within 30 days. Explain how you attribute: UTM tags, CRM campaign tracking, and a comparison group where possible. Finally, say how you report: a short readout of what worked, what did not, and what changes next time.",
          lookFor:
            'KPIs linked to business outcomes, set in advance, with a way to attribute and learn.',
          criteria: [
            'Sets KPIs before launch',
            'Separates outcome, funnel and leading metrics',
            'Explains attribution method',
            'Closes with learnings',
          ],
          source: {
            label: 'Glassdoor, Salesforce Product Marketing Manager',
            url: 'https://www.glassdoor.co.uk/Interview/Salesforce-Interview-E11159-RVW90849781.htm',
          },
          reportedAt: 'Jan 2024',
          round: 'Interviews with marketing leaders',
        },
        {
          q: 'What are the metrics you will look at when a campaign is not performing? (Asked at Headout, Performance Marketing Manager, per Glassdoor)',
          answer:
            'Walk down the funnel to find where it breaks. Delivery: is spend pacing, impressions and reach as planned, frequency not too high? Attention: CTR and CPC versus benchmark; a low CTR points to creative or targeting. Landing: bounce rate, page speed, landing-page conversion rate. Conversion: cost per acquisition, ROAS, and conversion lag (some sales arrive days later). Quality: average order value, refund or cancellation rate. Also check tracking: a broken pixel looks like poor performance. Example: CTR is fine but conversion fell from 3% to 1.5% (assumed) after a site change, so the fix is the page, not the ads. Then act on one variable at a time.',
          lookFor:
            'A systematic funnel diagnosis that finds the broken step before changing anything.',
          criteria: [
            'Checks delivery first',
            'Moves through CTR, landing, conversion',
            'Checks tracking issues',
            'Changes one variable at a time',
          ],
          source: {
            label: 'Glassdoor, Headout Performance Marketing Manager',
            url: 'https://static.glassdoor.com.mx/Interview/performance-marketing-manager-interview-questions-SRCH_KO0,29_IP44.htm',
          },
          reportedAt: 'Feb 2025',
        },
        {
          q: 'How do you measure attribution success? How do you structure mix models? Do you know what a matched market test is? (Asked at Thumbtack, Marketing Manager, per Glassdoor)',
          answer:
            "Explain the three tools and how they fit. Click attribution (last click or data-driven) is fast but over-credits search and retargeting. A marketing mix model uses weekly spend by channel, plus price, seasonality and promotions, to estimate each channel's contribution and diminishing returns; it typically needs two to three years of weekly data and is often refreshed quarterly. A matched market test picks similar regions, runs the campaign in some and not others, and compares the change in sales; it shows true incremental lift. Good practice: use tests to check and calibrate the model, and judge attribution by whether its numbers agree with test results. Example: if a test shows TV lifted bookings 4% (assumed) and the model says 1%, recalibrate.",
          lookFor:
            'Understanding of incrementality, the limits of click attribution, and how tests calibrate models.',
          criteria: [
            'Explains limits of click attribution',
            'Describes MMM inputs and output',
            'Defines matched market test correctly',
            'Uses tests to calibrate',
          ],
          source: {
            label: 'Glassdoor, Thumbtack Marketing Manager',
            url: 'https://www.glassdoor.com/Interview/Thumbtack-Interview-E414078-RVW97181629.htm',
          },
          reportedAt: 'Apr 2025',
        },
        {
          q: 'What is the metric to calculate ROAS in Google Ads? (Asked at Wildnet Technologies, Performance Marketing Manager, per Glassdoor)',
          answer:
            "ROAS is conversion value divided by ad cost. In Google Ads it is shown as 'Conv. value / cost'. Example with assumed numbers: spend Rs 50,000, tracked purchase value Rs 2,00,000, ROAS = 4 (or 400%). To trust it, conversion tracking must pass the real order value, ideally net of discounts, and you should know the attribution model and window in use. Then link it to profit: break-even ROAS = 1 / gross margin, so with a 40% margin you need ROAS of 2.5 just to break even before other costs. Mention target ROAS bidding, which uses this value, and that ROAS ignores repeat purchases, so pair it with customer lifetime value for subscription or repeat-heavy businesses.",
          lookFor: 'Correct definition plus understanding of tracking quality and break-even ROAS.',
          criteria: [
            'Gives the formula correctly',
            'Mentions conversion value tracking',
            'Calculates break-even ROAS from margin',
            'Notes ROAS limits vs LTV',
          ],
          source: {
            label: 'Glassdoor, Wildnet Technologies Performance Marketing Manager',
            url: 'https://static.glassdoor.com.ar/Interview/performance-marketing-manager-interview-questions-SRCH_KO0,29_IP4.htm',
          },
          reportedAt: 'May 2024',
        },
        {
          q: "Name one project you worked on that didn't go well and how did you contribute to that process? (Asked at Microsoft, Marketing Manager, per Glassdoor)",
          answer:
            "Pick a real miss where you had a part, and use STAR plus a lesson. Situation: for example a product email campaign meant to drive upgrades. Task: your role, such as owning the targeting. Action: what you did, including the mistake ('I used a broad list to hit volume, skipping a usage filter'). Result with a number: open rates were fine but upgrades were well below plan, and unsubscribes rose. Then the recovery: you analysed by segment, found active users converted far better, rebuilt the targeting, and set up a holdout group so future campaigns measure true lift. Close with how you work differently now. Own your part clearly; do not blame others.",
          lookFor:
            'Honest ownership, data-based diagnosis and a concrete change in how the candidate works.',
          criteria: [
            'Real failure with their own role',
            'Quantifies the miss',
            'Shows diagnosis and fix',
            'States a lasting lesson',
          ],
          source: {
            label: 'Glassdoor, Microsoft Marketing Manager',
            url: 'https://www.glassdoor.co.in/Interview/Microsoft-Interview-E1651-RVW95596365.htm',
          },
          reportedAt: 'Feb 2026',
        },
      ],
    },
    {
      id: 'pmm',
      title: 'Product marketing and go-to-market',
      blurb:
        'Positioning, launches and working with product and sales, the core of product marketing interviews at tech companies.',
      questions: [
        {
          q: 'How do you position a product? (Asked at Zendesk, Product Marketing Manager, per Glassdoor)',
          answer:
            'Use a clear sequence. 1) Competitive alternatives: what customers would use if you did not exist (a rival, spreadsheets, doing nothing). 2) Unique capabilities you have that they lack. 3) Value: what those capabilities let the customer achieve, backed by proof. 4) Best-fit customer: who cares most about that value. 5) Market category that frames you. Then write a positioning statement and test it with customer interviews and sales calls. Example: for a help-desk tool for small teams, the alternative is a shared inbox; the unique capability is setup in a day with ready workflows; the value is answering customers faster without hiring an admin. Finally, show how positioning flows into messaging, the website and the sales pitch.',
          lookFor:
            'A repeatable framework anchored in alternatives, differentiation and best-fit customers, validated with customers.',
          criteria: [
            'Starts from competitive alternatives',
            'Links capability to customer value',
            'Defines best-fit customer',
            'Validates and cascades into messaging',
          ],
          source: {
            label: 'Glassdoor, Zendesk Product Marketing Manager',
            url: 'https://www.glassdoor.co.in/Interview/Zendesk-Interview-E360923-RVW58857547.htm',
          },
          reportedAt: 'Jan 2022',
        },
        {
          q: 'What should a good relationship with Product Management look like? (Asked at Zendesk, Product Marketing Manager, per Glassdoor)',
          answer:
            "Describe it as a partnership with clear roles. Product owns what gets built and why; product marketing owns who it is for, how it is positioned and how it reaches the market. Good signs: PMM joins discovery early and brings customer, win-loss and sales insight; both agree on a launch tier (big, medium, small) early; there is one shared launch plan with dates and owners; feedback from sales and customers flows back into the roadmap. Example: 'Our PM and I had a weekly 30-minute sync and a shared doc; when win-loss calls showed buyers wanted a specific integration, I brought the data and it moved up the roadmap.' Mention how you handle disagreement: with customer evidence, not opinion.",
          lookFor: 'Clear role boundaries, early involvement and evidence-based collaboration.',
          criteria: [
            'Defines PM vs PMM roles',
            'Mentions early involvement and launch tiers',
            'Shows a feedback loop to roadmap',
            'Handles disagreement with data',
          ],
          source: {
            label: 'Glassdoor, Zendesk Product Marketing Manager',
            url: 'https://www.glassdoor.co.in/Interview/Zendesk-Interview-E360923-RVW58857547.htm',
          },
          reportedAt: 'Jan 2022',
        },
        {
          q: 'Tell me about a time you handled a launch of a product. (Asked at Salesforce, Product Marketing Manager, per Glassdoor)',
          answer:
            "Use a launch story with the full PMM arc. Context: what launched and for whom. Positioning: the problem, target persona and key message you chose, and why. Readiness: sales enablement (pitch deck, battle card, demo script, training), support docs, pricing and packaging decisions. Go-to-market: channels, such as email to existing customers, webinar, partner announcement, analyst briefing. Results with numbers: for example pipeline created in the first quarter, adoption by existing customers, win rate versus a rival. Lessons: one thing you would change. Make your own role clear (owned messaging and enablement) versus the team's. Pick a B2B example if possible, since Salesforce sells to businesses.",
          lookFor:
            'End-to-end ownership of positioning, enablement and channels, with measured outcomes.',
          criteria: [
            'Clear persona and message',
            'Covers sales enablement',
            'Gives launch metrics',
            'States own role and a lesson',
          ],
          source: {
            label: 'Glassdoor, Salesforce Product Marketing Manager',
            url: 'https://www.glassdoor.co.uk/Interview/Salesforce-Interview-E11159-RVW90849781.htm',
          },
          reportedAt: 'Apr 2026',
        },
        {
          q: 'How would you monetize Google Maps? (Asked at Google, Product Marketing Manager, per Glassdoor)',
          answer:
            "Structure by customer and avoid harming user trust. Clarify the goal (revenue growth with no drop in user satisfaction) and the users: people navigating, local businesses, and developers or enterprises. Then list options per group: local businesses (promoted pins, ads in search results, booking and ordering tools), developers and enterprises (API pricing for routing, logistics and fleet use), and consumers (premium features are risky; mostly keep free). Prioritise with a simple scorecard: revenue size, fit with user intent, effort, and risk to trust. For example, promoted listings for 'near me' searches fit intent well. Define success metrics: revenue per search, advertiser retention, and user satisfaction and query volume as guardrails. Mention a phased test in a few cities.",
          lookFor:
            'Structured segmentation of customers, prioritisation, and guardrail metrics protecting the user experience.',
          criteria: [
            'Clarifies goal and users',
            'Options per customer segment',
            'Prioritises with criteria',
            'Sets guardrail metrics',
          ],
          source: {
            label: 'Glassdoor, Google Product Marketing Manager',
            url: 'https://www.glassdoor.com.hk/Interview/Google-Interview-E9079-RVW100018221.htm',
          },
          reportedAt: 'Dec 2025',
        },
        {
          q: 'Tell me about a time you launched products. How do you plan the GTM strategy? Who are your target customers? What channels did you use? (Asked at TikTok, Product Marketing Manager, per Glassdoor)',
          answer:
            "Answer the follow-ups as your structure. GTM plan: goal, target segment, positioning, pricing or offer, channels, sales and support readiness, timeline and success metrics. Target customers: describe the persona with a pain and a trigger, for example 'small advertisers running their first video ads who lack creative skills'. Channels: say why each fits the persona and stage, such as in-product announcements for existing users, partner agencies for mid-size clients, and webinars plus case studies for consideration. Results: for example adoption in the first 60 days and revenue from launched features (use your real numbers). Show what you learned post-launch and how you adjusted channels or messaging.",
          lookFor:
            'A coherent GTM plan where segment, message and channel choices connect and are measured.',
          criteria: [
            'Lists GTM components',
            'Defines persona with pain',
            'Justifies each channel',
            'Shares results and adjustments',
          ],
          source: {
            label: 'Glassdoor, TikTok Product Marketing Manager (San Jose, CA)',
            url: 'https://www.glassdoor.com/Interview/TikTok-Interview-E2230881-RVW41914961.htm',
          },
          reportedAt: 'Feb 2021',
          round: 'Interviews (HR, hiring manager, cross-functional team, senior team member)',
        },
        {
          q: 'Which product would you tell Satya to discontinue? Why Microsoft? (Asked at Microsoft, Product Marketing Manager, per Glassdoor)',
          answer:
            "Show portfolio judgment with care. Pick a product and give criteria: strategic fit, customer overlap with a stronger product, growth trend, and cost to maintain. Use public facts only, and say where you got them. A safe structure: 'I would look at products that overlap; if two tools serve the same user for the same job, I would fold the weaker one into the stronger and give users a migration path.' Then plan the exit: tell customers early, migration tools, a sunset timeline, and messages for sales. For 'Why Microsoft', be specific: a product you use and admire, the reach of its platforms, and the team you would join. Avoid sounding dismissive; the interviewer may work on that product.",
          lookFor:
            'Clear decision criteria, a customer-friendly sunset plan, and a genuine reason for Microsoft.',
          criteria: [
            'States decision criteria',
            'Uses public facts only',
            'Plans customer migration',
            'Specific reason for joining',
          ],
          source: {
            label: 'Glassdoor, Microsoft Product Marketing Manager (New York, NY)',
            url: 'https://www.glassdoor.com/Interview/Microsoft-Interview-RVW76604121.htm',
          },
          reportedAt: 'Feb 2026',
        },
      ],
    },
    {
      id: 'cases',
      title: 'Case tasks, launch plans and pitches',
      blurb:
        'Tasks candidates reported as a round: a launch plan, a go-to-market case or a mock pitch. Clarify, structure, prioritise, measure.',
      questions: [
        {
          q: 'Project round: build a launch plan, then get feedback on it from the recruiter. (Asked at HubSpot, Product Marketing Manager, per Glassdoor)',
          answer:
            'Treat the launch plan like a one-page brief plus a timeline. Sections: 1) objective and success metrics, for example trials started and paid conversions in 90 days (assumed targets), 2) target persona and the problem, 3) positioning and key message with proof points, 4) launch tier and channels (in-app, email to existing customers, blog, webinar, partners, sales outreach), 5) enablement: pitch, FAQ, demo, objection handling, 6) timeline: pre-launch, launch day, first 30/60/90 days, 7) risks and how you will measure and adjust. Keep it to 6 to 8 slides. State your assumptions openly, and if possible base the persona on real reviews or a few user conversations.',
          lookFor:
            'Clear structure, measurable goals, realistic channels and honest assumptions in a short deck.',
          criteria: [
            'Goals and metrics first',
            'Persona and positioning',
            'Channels plus enablement',
            'Timeline and measurement plan',
          ],
          source: {
            label: 'Glassdoor, HubSpot Product Marketing Manager',
            url: 'https://www.glassdoor.co.in/Interview/HubSpot-Interview-E227605-RVW70728155.htm',
          },
          reportedAt: 'Nov 2022',
          round: 'Project (third stage)',
        },
        {
          q: 'Case: build a go-to-market plan from the information they give you. (Asked at Microsoft, Product Marketing Manager, per Glassdoor)',
          answer:
            'When a case gives you a brief, repeat it back and ask two or three clarifying questions: goal, audience, budget, timing. Then build a GTM in order: objective and metric (for example new players or engagement in the first month), audience segments (for a game, say existing players, lapsed players, parents), the core message for each, channels per segment (in-game messages, creators and streamers, store pages, social), launch sequence (tease, launch, sustain), and measurement. Prioritise: name the one segment and one channel you would bet on and why. Finish with risks and what you would learn in the first two weeks. Speak your reasoning aloud; the process matters more than a perfect answer.',
          lookFor:
            'Clarifying first, then a prioritised, segment-based plan with metrics, explained out loud.',
          criteria: [
            'Asks clarifying questions',
            'Segments the audience',
            'Picks channels per segment',
            'Prioritises and names metrics',
          ],
          source: {
            label: 'Glassdoor, Microsoft Product Marketing Manager',
            url: 'https://www.glassdoor.com/Interview/Microsoft-Interview-RVW76604121.htm',
          },
          reportedAt: 'Feb 2025',
        },
        {
          q: 'Mock pitch with a prompt given in advance: sell a new product to existing clients of a different product, using slides. (Asked at TikTok, Product Marketing Manager, per Glassdoor)',
          answer:
            "This is a cross-sell pitch. Build 6 to 8 slides: 1) the client's current goal and what they already use, 2) a problem or missed opportunity they likely have, 3) the new product and how it solves that, 4) proof (case study or a sensible example, labelled as illustrative), 5) how it works with what they already have, so switching cost is low, 6) offer and next step, for example a 4-week pilot with agreed success metrics. In the room, start with questions about the client's goals before the slides, keep each slide to one idea, and handle objections such as budget and effort calmly. Practise to 10 minutes and leave time for questions.",
          lookFor:
            "Customer-first storytelling that links the new product to the client's existing goals and ends in a clear next step.",
          criteria: [
            "Opens with the client's goals",
            'Clear problem-solution-proof flow',
            'Lowers switching effort',
            'Ends with a pilot and metrics',
          ],
          source: {
            label: 'Glassdoor, TikTok Product Marketing Manager',
            url: 'https://www.glassdoor.com/Interview/TikTok-Interview-E2230881-RVW41914961.htm',
          },
          reportedAt: 'Aug 2025',
          round: 'Mock pitch round',
        },
        {
          q: 'If you were Amazon, what business opportunity would you leverage in India? (Asked at Hindustan Unilever, Sales & Marketing, per AmbitionBox)',
          answer:
            "Use a short case structure: Amazon's strengths, India trends, options, pick one. Strengths: logistics network, Prime membership, payments, seller base, cloud. Trends: shopping growth in smaller towns, regional languages, fast delivery expectations. Options: quick grocery delivery, regional-language and voice shopping, small-business tools for kirana stores, or credit for sellers. Pick one and argue it: for example regional-language voice shopping for first-time online buyers, because it uses existing logistics and widens the base. Explain how you would test it (one or two states, measure first orders and repeat) and what could go wrong (returns, trust). Keep claims qualitative unless you have a sourced number.",
          lookFor:
            "Structured opportunity sizing based on the company's strengths and real market trends, ending in a clear pick.",
          criteria: [
            'Lists company strengths',
            'Links to India trends',
            'Compares options then picks one',
            'Plans a test and names risks',
          ],
          source: {
            label: 'AmbitionBox, Hindustan Unilever Sales & Marketing',
            url: 'https://www.ambitionbox.com/interviews/hindustan-unilever-interview-questions/sales-and-marketing',
          },
          round: 'One-on-one',
        },
      ],
    },
  ],
  plans: [
    {
      days: 'Days 1–7',
      title: 'If your interview is next week',
      tasks: [
        'Learn the company’s brands or products: who buys them, the price, two competitors, the last three ads or launches.',
        'Write and rehearse “tell me about yourself” in 90 seconds with one result in it.',
        'Practise one budget case and one pricing case out loud with the structure on this page.',
        'Know the numbers: CAC, LTV, ROAS, break-even ROAS, conversion rate. Work one example of each.',
        'Prepare three stories: a campaign that worked, one that failed, and a disagreement you resolved.',
      ],
    },
    {
      days: 'Days 8–14',
      title: 'Two weeks out',
      tasks: [
        'Work through every question on this page without looking at the answers.',
        'Do two store visits or app walk-throughs for the brand and note what you would change.',
        'For product marketing: write a one-page launch plan for one of their recent features.',
        'For brand roles: practise a group discussion on a current-affairs topic with friends.',
        'Prepare five questions to ask them: the brand’s biggest problem, the budget, how success is measured.',
      ],
    },
    {
      days: 'Days 15–30',
      title: 'A month out',
      tasks: [
        'Build the one-page plan from the proof-of-work section and practise presenting it in five minutes.',
        'Take Google’s free Skillshop courses for Google Ads to learn the terms performance roles use.',
        'Read positioning and pricing basics, then apply them to one product you use daily.',
        'Send five notes to marketing heads with one idea each.',
        'One mock interview every other day; record and listen back.',
      ],
    },
  ],
  resources: [
    {
      title: 'Marketing Manager CV template',
      url: '/cv-templates/marketing-manager',
      kind: 'Our guide',
      why: 'Sample resume bullets with budgets and results, ATS keywords and a Word template.',
      free: true,
    },
    {
      title: 'Marketing manager interview questions',
      url: '/interview-questions/marketing-manager',
      kind: 'Our guide',
      why: 'More practice questions with sample answers.',
      free: true,
    },
    {
      title: 'Google Skillshop',
      url: 'https://skillshop.withgoogle.com/',
      kind: 'Course',
      why: 'Google’s own free training and certifications for Google Ads and Analytics.',
      free: true,
    },
    {
      title: 'Guesstimate practice',
      url: '/guesstimate-practice',
      kind: 'Our guide',
      why: 'Market sizing practice for case rounds.',
      free: true,
    },
    {
      title: 'Growth interview prep',
      url: '/growth',
      kind: 'Our guide',
      why: 'For growth marketing roles: experiments, funnels and metrics.',
      free: true,
    },
    {
      title: 'Free mock interview',
      url: '/free-mock-interview',
      kind: 'Our guide',
      why: 'Answer brand, launch and metrics questions out loud and get feedback.',
      free: true,
    },
  ],
  related: [
    {
      label: 'Marketing manager interview questions',
      href: '/interview-questions/marketing-manager',
    },
    { label: 'Marketing Manager CV template', href: '/cv-templates/marketing-manager' },
    { label: 'Growth interview prep', href: '/growth' },
    { label: 'Product Manager interview prep', href: '/product-manager' },
    { label: 'Sales interview prep', href: '/sales' },
  ],
  faqs: [
    {
      q: 'What questions are asked in a marketing manager interview?',
      a: 'In the reports we read: tell me about yourself and why marketing, questions about the company’s brand and its consumer, a case on budget, pricing or a launch, metrics questions such as how you measure a campaign or calculate ROAS, and a story about a project that did not go well. Some product marketing loops (HubSpot, Microsoft, TikTok) added a launch plan, a go-to-market case or a mock pitch.',
    },
    {
      q: 'How do I prepare for an HUL brand manager interview?',
      a: 'HUL candidates reported a résumé shortlist, a group discussion, a one-on-one interview about themselves and their favourite brand and ads, and a case such as a price-pack trade-off or how to spend ₹10 crore. Watch recent ads of HUL brands, practise one budget case and one pricing case out loud, and prepare a clear reason for choosing sales and marketing.',
    },
    {
      q: 'What is the difference between a brand manager and a product marketing manager?',
      a: 'A brand manager owns a consumer brand: its consumer, positioning, pack, price, advertising and results, usually at a consumer goods company. A product marketing manager works at a tech company and owns how a product is positioned, launched and sold: messaging, launches, pricing input and sales material.',
    },
    {
      q: 'What is the salary of a marketing manager in India?',
      a: 'AmbitionBox company pages show ranges for the title marketing manager for example ₹2.6–9.7 LPA at Paytm, ₹6–22.9 LPA at TCS, ₹12.9–45 LPA at Amazon and ₹22–57 LPA at Asian Paints (pages dated 2024–2025, read 21 Dec 2026). Product marketing managers show ₹6.5–35 LPA and brand managers ₹3.6–33 LPA across India. Most pages do not split fixed and variable pay; where they do (Accenture, ITC, Marico), 84–86% is fixed.',
    },
    {
      q: 'How do you calculate ROAS?',
      a: 'ROAS is the conversion value from ads divided by the ad cost. If you spend ₹50,000 and tracked sales are ₹2,00,000, ROAS is 4. Break-even ROAS is 1 divided by the gross margin: at a 40% margin you need a ROAS of 2.5 to cover the product cost and the ad spend itself, before shipping, returns and overheads. It was asked at Wildnet Technologies (Performance Marketing Manager, May 2024, per Glassdoor).',
    },
    {
      q: 'How many rounds are there in a marketing manager interview?',
      a: 'It varies. HUL campus loops reported a shortlist, a group discussion, an interview and a case round. SaaS product marketing loops reported a recruiter screen, a hiring manager interview, a task such as a launch plan, and interviews with marketing leaders. TikTok product marketing candidates reported five or six rounds.',
    },
    {
      q: 'Can an engineer become a marketing manager?',
      a: 'Yes. A Zoho product marketing candidate who studied engineering reported being asked why they chose marketing, so prepare a specific reason and something you have done: a launch, a campaign, a blog or a teardown.',
    },
    {
      q: 'What should I ask at the end of a marketing interview?',
      a: 'Ask what the brand or product’s biggest problem is this year, how marketing success is measured for the role, the budget and the channels you would own, who you would work with most, and what the last person in the role did well.',
    },
  ],
}

export default marketingManager
