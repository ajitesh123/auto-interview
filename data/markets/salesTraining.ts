// AI sales training by country. Same rules as aiCalling.ts: every local fact has a source link,
// languages come from Tough Tongue AI's public list, and a new country needs its own sourced
// local fact (a levy, a mandate, a quota or an incentive) before it gets a page.
// Research notes: docs/research/markets/sales-training-notes-2026-12-10.md

import type { Lang, Rule } from './aiCalling'
import { MARKET_BY_SLUG } from './aiCalling'

export type SalesMarket = {
  slug: string
  name: string
  inName: string
  /** Page title and H1 hook: the local fact that makes this page different. */
  title: string
  h1: string
  answer: string
  stats: { label: string; value: string; sub: string; href: string }[]
  facts: Rule[]
  langs: Lang[]
  langNote: string
  /** Our suggested first roleplays for this market. Suggestions, not data. */
  drills: { title: string; body: string }[]
  google?: string
  quiz: { q: string; options: string[]; answer: number; why: string }
  faqs: { q: string; a: string }[]
}

const langsOf = (slug: string) => MARKET_BY_SLUG[slug].langs

export const SALES_MARKETS: SalesMarket[] = [
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    inName: 'in Saudi Arabia',
    title: 'AI sales training in Saudi Arabia (2026): the 60% Saudization rule and Arabic roleplay',
    h1: 'AI sales training in Saudi Arabia: ramping a 60% Saudi sales team',
    answer:
      'Since 2026, private companies in Saudi Arabia with three or more sales staff must have Saudi nationals in 60% of their sales roles. That means many teams are hiring and ramping new Saudi reps at the same time. AI roleplay lets each new rep practise the pitch, the price objection and the close out loud in Arabic or English, as many times as they need, before they meet a customer.',
    stats: [
      {
        label: 'Sales roles that must be Saudi',
        value: '60%',
        sub: 'Private sector · KPMG, Jan 2026',
        href: 'https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2026/01/fa26-022.pdf.coredownload.pdf',
      },
      {
        label: 'Applies from',
        value: '3 sales staff',
        sub: 'Establishments with 3 or more · HRSD',
        href: 'https://www.hrsd.gov.sa/en/node/5578960',
      },
      {
        label: 'Sales job titles covered',
        value: '8',
        sub: 'From sales manager to commodity broker · KPMG',
        href: 'https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2026/01/fa26-022.pdf.coredownload.pdf',
      },
    ],
    facts: [
      {
        title: '60% of sales roles, in companies with three or more sales staff',
        body: 'The Ministry of Human Resources and Social Development announced the rule on 19 January 2026. It covers sales managers, retail and wholesale sales representatives, sales representatives, IT and telecom sales specialists, sales specialists, commercial specialists and commodity brokers.',
        tone: 'sun',
        src: [
          {
            label: 'KPMG, new nationalization rules for marketing and sales roles (PDF)',
            url: 'https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2026/01/fa26-022.pdf.coredownload.pdf',
          },
        ],
      },
      {
        title: 'Enforced after a grace period',
        body: 'Clyde & Co gives 19 April 2026 as the date the 60% requirement for sales professions took effect. The earlier rule, from 2023, was 15% in companies with five or more sales staff.',
        tone: 'blue',
        src: [
          {
            label: 'Clyde & Co, the first Saudisation updates of 2026',
            url: 'https://www.clydeco.com/en/insights/2026/02/the-first-saudisation-updates-of-2026-key-changes',
          },
          {
            label: 'HRSD guide to the 2023 decision (PDF)',
            url: 'https://www.hrsd.gov.sa/sites/default/files/2023-05/The%20Decision%20to%20Localize%20Sales%20Professions.pdf',
          },
        ],
      },
      {
        title: 'The state helps pay for training',
        body: 'The ministry says affected companies get support for recruitment, training and upskilling, and priority access to the programmes of the Human Resources Development Fund (Hadaf). Ask Hadaf what applies to your training before you budget.',
        tone: 'leaf',
        src: [
          { label: 'HRSD announcement', url: 'https://www.hrsd.gov.sa/en/node/5578960' },
          {
            label: 'DLA Piper, Saudisation in marketing and sales roles',
            url: 'https://knowledge.dlapiper.com/dlapiperknowledge/globalemploymentlatestdevelopments/2026/Saudi-Arabia-increases-Saudisation-requirements-in-marketing-and-sales-roles',
          },
        ],
      },
    ],
    langs: langsOf('saudi-arabia').slice(0, 2),
    langNote:
      'The list says “Arabic” without naming a dialect. Ask for a roleplay in Gulf Arabic in the demo and have a Saudi colleague judge how natural it sounds.',
    drills: [
      {
        title: 'The first 60 seconds, in Arabic',
        body: 'Greeting, who you are, why you are calling. New reps repeat it until it is smooth, then switch to English for the same opener.',
      },
      {
        title: '“Your price is higher than the other quote”',
        body: 'The AI buyer pushes on price three times. The rep has to hold value without discounting on the first push.',
      },
      {
        title: 'Handover from the expat rep',
        body: 'A roleplay where the customer already knows the outgoing rep. The new rep practises taking over the relationship without restarting it.',
      },
    ],
    google:
      'On 10 Dec 2026, Google in Saudi Arabia read “AI sales training platform” mostly as “courses that teach AI to sales teams”, alongside classroom trainers and course directories. Pages about practising sales conversations with AI were rare.',
    quiz: {
      q: 'A Riyadh distributor has 15 people in sales roles. Under the 2026 rule, how many must be Saudi nationals?',
      options: ['3', '6', '9', '15'],
      answer: 2,
      why: '60% of 15 is 9. The rule applies to private companies with three or more workers in the listed sales professions.',
    },
    faqs: [
      {
        q: 'What is the Saudization rate for sales jobs in 2026?',
        a: '60% of workers in the listed sales professions must be Saudi nationals, in private-sector establishments with three or more sales workers. The ministry announced it on 19 January 2026; Clyde & Co gives 19 April 2026 as the date it took effect.',
      },
      {
        q: 'Does the government fund sales training in Saudi Arabia?',
        a: 'The ministry says companies affected by the sales localization rule get support for recruitment, training and upskilling, with priority access to Human Resources Development Fund (Hadaf) programmes. We have not confirmed which training formats qualify, so ask Hadaf directly.',
      },
    ],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    inName: 'in Malaysia',
    title: 'AI sales training in Malaysia (2026): HRD Corp levy, e-learning claims and roleplay',
    h1: 'AI sales training in Malaysia: make the HRD Corp levy work harder',
    answer:
      'Most Malaysian employers with ten or more local staff already pay 1% of wages into the HRD Corp levy, and get it back only by claiming approved training. E-learning is claimable by the hour under the HRD Corp Claimable Courses scheme. AI roleplay adds the piece a classroom day cannot: every rep practising the conversation out loud, in English, Chinese or Tamil, every week. Whether a roleplay tool itself is claimable is a question for your training provider and HRD Corp; we have not confirmed it.',
    stats: [
      {
        label: 'Levy on monthly wages',
        value: '1%',
        sub: 'Employers with 10+ Malaysian staff · Act 612',
        href: 'https://malaysia4u.com/hrd-corp-guide',
      },
      {
        label: 'E-learning claim, 1 hour',
        value: 'RM125',
        sub: 'Maximum per person · HRD Corp FAQ',
        href: 'https://hrdcorp.gov.my/wp-content/uploads/2025/11/Training-Providers-Circular-No3-2024_FAQ-V3.pdf',
      },
      {
        label: 'Apply before training',
        value: '1 day',
        sub: 'At least · HRD Corp cost matrix, Nov 2025',
        href: 'https://hrdcorp.gov.my/wp-content/uploads/2025/11/Allowable-Cost-Matrix-2025-November-2025-Edition.pdf',
      },
    ],
    facts: [
      {
        title: 'You are probably already paying for training',
        body: 'Under the Pembangunan Sumber Manusia Berhad Act 2001, employers with ten or more Malaysian employees must register with HRD Corp and pay a levy of 1% of monthly wages. With five to nine employees, registering is optional at 0.5%.',
        tone: 'sun',
        src: [
          {
            label: 'Malaysia4u, HRD Corp and the levy',
            url: 'https://malaysia4u.com/hrd-corp-guide',
          },
          {
            label: 'Learnsignal, how employer claims work',
            url: 'https://www.learnsignal.com/blog/malaysia-hrd-corp-levy-employer-training-claims-guide/',
          },
        ],
      },
      {
        title: 'E-learning is claimed by the hour',
        body: 'Under the HRD Corp Claimable Courses scheme, e-learning must run at least one hour with one complete module. The maximum financial assistance is RM125 per person for one hour and RM250 for two.',
        tone: 'blue',
        src: [
          {
            label: 'HRD Corp, training providers FAQ (PDF)',
            url: 'https://hrdcorp.gov.my/wp-content/uploads/2025/11/Training-Providers-Circular-No3-2024_FAQ-V3.pdf',
          },
          {
            label: 'HRD Corp, cost matrix table, Nov 2025 (PDF)',
            url: 'https://hrdcorp.gov.my/wp-content/uploads/2025/11/Attachment-ACM-Table-November-2025-Edition.pdf',
          },
        ],
      },
      {
        title: 'Coaching and mentoring are in the scheme too',
        body: 'The Claimable Courses scheme lists e-learning, coaching and mentoring, and mobile e-learning. Grant applications go in at least one day before the training starts.',
        tone: 'leaf',
        src: [
          {
            label: 'HRD Corp, Allowable Cost Matrix guidebook, Nov 2025 (PDF)',
            url: 'https://hrdcorp.gov.my/wp-content/uploads/2025/11/Allowable-Cost-Matrix-2025-November-2025-Edition.pdf',
          },
        ],
      },
    ],
    langs: langsOf('malaysia'),
    langNote:
      'Roleplays run today in English, Chinese and Tamil. Malay is understood but has no realtime voice on the list yet, so plan Bahasa Malaysia practice with a human coach for now.',
    drills: [
      {
        title: 'Switch language mid-call',
        body: 'The AI customer starts in English and moves to Chinese. The rep follows without losing the thread.',
      },
      {
        title: 'The procurement gatekeeper',
        body: 'A buyer who asks for three quotes and a discount before a meeting. The rep practises earning the meeting first.',
      },
      {
        title: 'After the classroom day',
        body: 'Take the framework from your claimable course and drill it in ten short roleplays the following week, while it is fresh.',
      },
    ],
    google:
      'On 10 Dec 2026, Google in Malaysia read “AI sales training platform” mostly as HRD Corp-claimable courses that teach AI to sales teams. Classroom trainers and course directories filled the first page for “best sales training companies”.',
    quiz: {
      q: 'A Malaysian company has 40 local employees. What does it pay into the HRD Corp levy?',
      options: ['Nothing, it is voluntary', '0.5% of monthly wages', '1% of monthly wages'],
      answer: 2,
      why: 'Employers with ten or more Malaysian employees must register and pay 1% of monthly wages. The 0.5% rate is the optional one for five to nine employees.',
    },
    faqs: [
      {
        q: 'Is sales training HRD Corp claimable?',
        a: 'Training delivered by a registered provider under an HRD Corp scheme can be claimed against your levy, and the Claimable Courses scheme includes e-learning and coaching and mentoring. Check the specific course and provider in HRD Corp’s system before you book.',
      },
      {
        q: 'Can I claim an AI roleplay tool from the HRD Corp levy?',
        a: 'We have not confirmed that. E-learning is claimed by training hours (up to RM125 per person for one hour) through HRD Corp’s process, so ask your registered training provider and HRD Corp whether a roleplay programme can be structured to fit.',
      },
    ],
  },
  {
    slug: 'philippines',
    name: 'the Philippines',
    inName: 'in the Philippines',
    title:
      'AI sales training in the Philippines (2026): the EBET Act tax deduction and English roleplay',
    h1: 'AI sales training in the Philippines: practice at scale, in English',
    answer:
      'The Philippines trains salespeople and call agents at huge scale, mostly in English. Since November 2024 the Enterprise-Based Education and Training (EBET) Framework Act gives employers an additional tax deduction for training run as a registered programme with TESDA. AI roleplay fits the way teams here already learn: short, spoken, repeated practice against a scorecard. English roleplays are covered by Tough Tongue AI’s realtime list; Tagalog is understood but has no realtime voice yet.',
    stats: [
      {
        label: 'EBET Act signed',
        value: '7 Nov 2024',
        sub: 'Republic Act 12063 · TESDA',
        href: 'https://tesda.gov.ph/Media/NewsDetail/20380',
      },
      {
        label: 'Old deduction per trainee',
        value: '50%',
        sub: 'Dual Training System Act · Senate',
        href: 'https://senate.gov.ph/press_release/2024/0221_edcom1.asp',
      },
      {
        label: 'Used the old tax break since 1996',
        value: '0 firms',
        sub: 'EDCOM 2 finding, Feb 2024 · Senate',
        href: 'https://senate.gov.ph/press_release/2024/0221_edcom1.asp',
      },
    ],
    facts: [
      {
        title: 'A 2024 law rewards training done inside the company',
        body: 'Republic Act 12063, the Enterprise-Based Education and Training Framework Act, was signed on 7 November 2024. TESDA runs it. It brings apprenticeship, dual training and upskilling under one framework.',
        tone: 'sun',
        src: [
          { label: 'TESDA announcement', url: 'https://tesda.gov.ph/Media/NewsDetail/20380' },
          {
            label: 'Text of RA 12063',
            url: 'https://lawphil.net/statutes/repacts/ra2024/ra_12063_2024.html',
          },
        ],
      },
      {
        title: 'The extra deduction needs a registered programme',
        body: 'The Act grants an additional deduction for training expenses, but only when the programme is properly registered. Training you simply run and pay for is an ordinary business expense.',
        tone: 'blue',
        src: [
          {
            label: 'NDV Law, claiming deductions under the EBET Act',
            url: 'https://ndvlaw.com/how-to-claim-corporate-tax-deductions-under-the-ebet-act/',
          },
        ],
      },
      {
        title: 'Why the law was needed: nobody used the old one',
        body: 'Under the 1994 Dual Training System Act, 50% of expenses per trainee was deductible. A congressional commission found in 2024 that no company had claimed those incentives since 1996.',
        tone: 'leaf',
        src: [
          {
            label: 'Senate press release, EDCOM 2',
            url: 'https://senate.gov.ph/press_release/2024/0221_edcom1.asp',
          },
        ],
      },
    ],
    langs: langsOf('philippines'),
    langNote:
      'English roleplays work today. For Taglish or Tagalog-first selling, the agent can follow what the rep says but answers in English, so test that in the demo.',
    drills: [
      {
        title: 'The US customer who wants to cancel',
        body: 'A retention call with an impatient buyer. The rep practises slowing down, finding the reason and making one offer.',
      },
      {
        title: 'Upsell on a support call',
        body: 'The issue is solved; now move to the upgrade without sounding scripted.',
      },
      {
        title: 'Neutral accent, natural pace',
        body: 'Read back the transcript after each roleplay to spot where the customer asked “sorry?” and why.',
      },
    ],
    google:
      'On 10 Dec 2026, Google in the Philippines read “AI sales training platform” mostly as courses that teach AI to sales teams, with classroom trainers and directories for “best sales training companies”.',
    quiz: {
      q: 'Before the 2024 EBET Act, how many companies had claimed the Dual Training tax incentive since 1996?',
      options: ['Thousands', 'A few hundred', 'None'],
      answer: 2,
      why: 'The Second Congressional Commission on Education found that no single entity had availed of the incentives since 1996.',
    },
    faqs: [
      {
        q: 'Is sales training tax-deductible in the Philippines?',
        a: 'Training is an ordinary business expense. On top of that, Republic Act 12063 (the EBET Framework Act, 2024) gives an additional deduction for training expenses when the programme is registered under the Act with TESDA. Talk to your tax adviser about registration.',
      },
      {
        q: 'Can AI roleplay be done in Tagalog?',
        a: 'On Tough Tongue AI’s public list on 10 Dec 2026, Tagalog is speech recognition only: the agent understands it but has no realtime Tagalog voice. English is fully covered.',
      },
    ],
  },
  {
    slug: 'indonesia',
    name: 'Indonesia',
    inName: 'in Indonesia',
    title:
      'AI sales training in Indonesia (2026): what the 200% super deduction covers, and Bahasa roleplay',
    h1: 'AI sales training in Indonesia: roleplay in Bahasa Indonesia',
    answer:
      'Indonesia has 285.7 million people and a fast-growing sales workforce, and Bahasa Indonesia is in Tough Tongue AI’s realtime list, so reps can practise real conversations in their own language. One thing to know before you budget: Indonesia’s well-known 200% “super deduction” is for apprenticeship and vocational programmes run with vocational schools, not for ordinary in-house sales training. Plan sales training as a normal cost and judge it on results.',
    stats: [
      {
        label: 'Super deduction, at most',
        value: '200%',
        sub: 'Vocational programmes only · PwC Indonesia',
        href: 'https://www.pwc.com/id/en/taxflash/assets/english/2019/taxflash-2019-15.pdf',
      },
      {
        label: 'In force since',
        value: '9 Sep 2019',
        sub: 'MoF Regulation 128/PMK.010/2019 · EY',
        href: 'https://taxnews.ey.com/news/2019-1834',
      },
      {
        label: 'People',
        value: '285.7 million',
        sub: 'Population, 2025 · World Bank',
        href: 'https://data.worldbank.org/indicator/SP.POP.TOTL',
      },
    ],
    facts: [
      {
        title: 'The 200% deduction is real, and narrow',
        body: 'Government Regulation 45/2019 and Finance Ministry Regulation 128/2019 allow a deduction of up to 200% of the cost of apprenticeship, internship and vocational training in certain competencies: 100% of the real cost plus up to 100% more.',
        tone: 'sun',
        src: [
          {
            label: 'PwC Indonesia TaxFlash 2019/15 (PDF)',
            url: 'https://www.pwc.com/id/en/taxflash/assets/english/2019/taxflash-2019-15.pdf',
          },
        ],
      },
      {
        title: 'It needs a vocational partner',
        body: 'The company must have a cooperation agreement with a vocational school, a diploma-level institution or a training centre, and the extra deduction cannot create a tax loss. In-house sales coaching does not fit that shape.',
        tone: 'blue',
        src: [
          {
            label: 'EY Tax News, implementing regulations',
            url: 'https://taxnews.ey.com/news/2019-1834',
          },
        ],
      },
      {
        title: 'Few companies use it',
        body: 'A 2023 opinion piece in The Jakarta Post described the vocational super deduction as underused and called for better publicity.',
        tone: 'leaf',
        src: [
          {
            label: 'The Jakarta Post, Sept 2023',
            url: 'https://www.thejakartapost.com/opinion/2023/09/25/why-the-super-tax-deduction-for-vocational-training-is-underutilized',
          },
        ],
      },
    ],
    langs: langsOf('indonesia'),
    langNote:
      'Run roleplays in Bahasa Indonesia. Javanese and Sundanese are not on the list, so regional-language selling still needs a human coach.',
    drills: [
      {
        title: 'The polite “no”',
        body: 'The AI buyer says “nanti saya kabari” (I will let you know). The rep practises finding out what that really means and agreeing a next step.',
      },
      {
        title: 'Selling to the owner and the family',
        body: 'A small-business roleplay where the decision is shared. The rep practises asking who else should hear the offer.',
      },
      {
        title: 'WhatsApp to call',
        body: 'Turn a chat enquiry into a five-minute phone conversation and a booked visit.',
      },
    ],
    quiz: {
      q: 'Does Indonesia’s 200% super deduction cover a normal in-house sales training course?',
      options: [
        'Yes, all training',
        'No, it is for vocational programmes with a partner institution',
      ],
      answer: 1,
      why: 'It covers apprenticeship, internship and vocational training in certain competencies, run under a cooperation agreement with a vocational institution.',
    },
    faqs: [
      {
        q: 'Is there a tax incentive for employee training in Indonesia?',
        a: 'Yes, but a narrow one. Government Regulation 45/2019 and MoF Regulation 128/PMK.010/2019 allow up to a 200% deduction for apprenticeship, internship and vocational training in certain competencies, under a cooperation agreement with a vocational institution. Ordinary sales training is a normal deductible business cost without the uplift. Check with your tax adviser.',
      },
      {
        q: 'Can sales roleplay be done in Bahasa Indonesia?',
        a: 'Yes. Indonesian is in Tough Tongue AI’s realtime list (read 10 Dec 2026), so the AI customer speaks and understands it.',
      },
    ],
  },
  {
    slug: 'mexico',
    name: 'Mexico',
    inName: 'in Mexico',
    title:
      'AI sales training in Mexico (2026): the legal duty to train, DC-3 certificates and Spanish roleplay',
    h1: 'AI sales training in Mexico: training is a legal duty, so make it count',
    answer:
      'In Mexico, training workers is an obligation written into the Federal Labour Law (Articles 153-A to 153-X), it must happen within working hours, and completed courses are certified with a DC-3 record. Most companies meet the duty with courses. AI roleplay is how you turn that paperwork into skill: reps practise the actual sales conversation in Spanish, during the working day, in fifteen-minute sessions.',
    stats: [
      {
        label: 'Where the duty is written',
        value: 'Art. 153-A to 153-X',
        sub: 'Ley Federal del Trabajo · Justia México',
        href: 'https://mexico.justia.com/federales/leyes/ley-federal-del-trabajo/titulo-cuarto/capitulo-iii-bis',
      },
      {
        label: 'When training happens',
        value: 'Working hours',
        sub: 'Article 153-E · Buk',
        href: 'https://www.buk.mx/blog/capacitacion-para-el-empleo-obligaciones-patronales-lft-mexico',
      },
      {
        label: 'Proof of a passed course',
        value: 'DC-3',
        sub: 'STPS format · Diario Oficial',
        href: 'https://dof.gob.mx/nota_detalle_popup.php?codigo=5124925',
      },
    ],
    facts: [
      {
        title: 'Training is the employer’s obligation',
        body: 'Title Four, Chapter III Bis of the Federal Labour Law is headed “Productivity, education and training of workers”. Articles 153-A to 153-X set out what employers must provide.',
        tone: 'sun',
        src: [
          {
            label: 'Justia México, Ley Federal del Trabajo, Capítulo III Bis',
            url: 'https://mexico.justia.com/federales/leyes/ley-federal-del-trabajo/titulo-cuarto/capitulo-iii-bis',
          },
        ],
      },
      {
        title: 'Inside the working day',
        body: 'Article 153-E says training is given within the hours of the normal working day. Short roleplay sessions between calls fit; a weekend seminar does not.',
        tone: 'blue',
        src: [
          {
            label: 'Buk, employer training obligations',
            url: 'https://www.buk.mx/blog/capacitacion-para-el-empleo-obligaciones-patronales-lft-mexico',
          },
        ],
      },
      {
        title: 'The DC-3 is the record',
        body: 'The DC-3 “constancia de competencias o de habilidades laborales” certifies that a worker finished and passed a specific course. The labour ministry (STPS) publishes the format.',
        tone: 'leaf',
        src: [
          {
            label: 'Diario Oficial de la Federación, DC-3 and DC-4 formats',
            url: 'https://dof.gob.mx/nota_detalle_popup.php?codigo=5124925',
          },
        ],
      },
    ],
    langs: langsOf('mexico'),
    langNote:
      'Ask for Mexican Spanish in the demo and decide once whether your reps use usted or tú with customers; set the AI buyer to answer the same way.',
    drills: [
      {
        title: '“Mándame la información por correo”',
        body: 'The classic brush-off: send me the information by email. The rep practises earning two more minutes instead.',
      },
      {
        title: 'Price in pesos, value in outcomes',
        body: 'The AI buyer compares you with a cheaper local option. The rep holds the price and names the result.',
      },
      {
        title: 'Fifteen minutes inside the shift',
        body: 'One scenario, three attempts, one score. Short enough to schedule within working hours, as the law expects.',
      },
    ],
    quiz: {
      q: 'Under Mexico’s Federal Labour Law, when should job training take place?',
      options: ['After hours, unpaid', 'Within working hours', 'Only on weekends'],
      answer: 1,
      why: 'Article 153-E says training and instruction are given within the hours of the working day.',
    },
    faqs: [
      {
        q: 'Is employee training mandatory in Mexico?',
        a: 'Yes. The Federal Labour Law (Title Four, Chapter III Bis, Articles 153-A to 153-X) makes training an employer obligation, to be given within working hours. Completed courses are recorded with the DC-3 certificate.',
      },
      {
        q: 'Does AI roleplay count towards the DC-3?',
        a: 'We have not confirmed that, and it depends on how the course is registered and who the instructor is. Treat roleplay as the practice layer on top of your registered training plan, and ask your STPS-registered training provider how to document it.',
      },
    ],
  },
  {
    slug: 'brazil',
    name: 'Brazil',
    inName: 'in Brazil',
    title:
      'AI sales training in Brazil (2026): Senac, the 1% payroll contribution and Portuguese roleplay',
    h1: 'AI sales training in Brazil: add daily practice to what Senac teaches',
    answer:
      'Brazilian commerce companies already fund sales education: 1% of payroll goes to Senac, the national commercial training service, by a law from 1946. Senac teaches the knowledge. What most teams still lack is repetition: saying the pitch and handling the objection out loud, many times, with feedback. AI roleplay in Portuguese does that part, and Brazil is the one market we checked where Google already shows roleplay tools for “AI sales training”.',
    stats: [
      {
        label: 'Payroll to Senac',
        value: '1%',
        sub: 'Commerce employers · Decreto-Lei 8.621/1946',
        href: 'https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-8621-10-janeiro-1946-416555-normaatualizada-pe.html',
      },
      {
        label: 'Senac revenue for free places',
        value: 'Two-thirds',
        sub: 'Of net compulsory revenue · Decreto 61.843',
        href: 'https://planalto.gov.br/ccivil_03/decreto/1950-1969/D61843.htm',
      },
      {
        label: 'People',
        value: '212.8 million',
        sub: 'Population, 2025 · World Bank',
        href: 'https://data.worldbank.org/indicator/SP.POP.TOTL',
      },
    ],
    facts: [
      {
        title: 'A 1% contribution since 1946',
        body: 'Decree-Law 8.621 of 1946 created Senac and requires commerce employers to pay a monthly contribution of one per cent of total pay to fund it.',
        tone: 'sun',
        src: [
          {
            label: 'Câmara dos Deputados, Decreto-Lei 8.621/1946',
            url: 'https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-8621-10-janeiro-1946-416555-normaatualizada-pe.html',
          },
        ],
      },
      {
        title: 'Two-thirds goes to free places',
        body: 'Senac’s regulation commits two-thirds of its net compulsory revenue to free training places. Check what your regional Senac offers your team before you buy the same course elsewhere.',
        tone: 'blue',
        src: [
          {
            label: 'Planalto, Decreto 61.843 (Senac regulation)',
            url: 'https://planalto.gov.br/ccivil_03/decreto/1950-1969/D61843.htm',
          },
        ],
      },
      {
        title: 'Sesc takes another 1.5%',
        body: 'Companies in the commerce plan also contribute 1.5% of payroll to Sesc, the social service arm. Together that is 2.5% of payroll already going to the system.',
        tone: 'leaf',
        src: [
          {
            label: 'Sesc, Manual de aderência ao plano do comércio 2026 (PDF)',
            url: 'https://www.sescsp.org.br/wp-content/uploads/2026/01/Manual-de-aderencia-ao-plano-do-comercio-2026.pdf',
          },
        ],
      },
    ],
    langs: langsOf('brazil'),
    langNote:
      'Ask for Brazilian Portuguese in the demo. Tone matters here: decide whether the AI buyer is formal (o senhor, a senhora) or informal (você) to match your customers.',
    drills: [
      {
        title: '“Vou pensar”',
        body: 'The buyer says “I will think about it”. The rep practises asking what exactly needs thinking about, warmly.',
      },
      {
        title: 'Parcelado or à vista',
        body: 'A price conversation where instalments are the real question. The rep practises leading with the monthly figure.',
      },
      {
        title: 'WhatsApp voice note to call',
        body: 'Move a lead who prefers voice notes into a live five-minute call.',
      },
    ],
    google:
      'On 10 Dec 2026, Google in Brazil answered “AI sales training platform” with roleplay tools (sparringlabs.com, salesroleplay.app, tldv.io, secondbody.ai among them). Buyers here already know the category, so compare on Portuguese quality and scoring, not on novelty.',
    quiz: {
      q: 'What share of payroll do Brazilian commerce employers pay to Senac?',
      options: ['0.2%', '1%', '5%'],
      answer: 1,
      why: 'Decree-Law 8.621 of 1946 sets a monthly contribution of one per cent of total remuneration.',
    },
    faqs: [
      {
        q: 'What is Senac and who pays for it?',
        a: 'Senac is Brazil’s national commercial training service. Commerce employers fund it through a compulsory contribution of 1% of payroll under Decree-Law 8.621 of 1946, and its regulation commits two-thirds of net compulsory revenue to free training places.',
      },
      {
        q: 'Can sales roleplay be done in Brazilian Portuguese?',
        a: 'Portuguese is in Tough Tongue AI’s realtime list (read 10 Dec 2026). The list does not name the variety, so ask for a Brazilian Portuguese roleplay in the demo.',
      },
    ],
  },
]

export const SALES_MARKET_BY_SLUG: Record<string, SalesMarket> = Object.fromEntries(
  SALES_MARKETS.map((m) => [m.slug, m])
)
export const salesMarketPath = (slug: string) => `/ai-sales-training/${slug}`
