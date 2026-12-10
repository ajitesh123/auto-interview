// AI calling by country. One entry per market, every fact with the page it was read on.
// Research files: docs/research/markets/ (World Bank numbers, Google first pages, rules notes).
// Rules for editing:
//  - A rule card needs a source link. No source, no card.
//  - Tough Tongue AI language status comes from its public supported-languages page only.
//  - `seen` is what Google showed for "best ai calling platform in <country>" on CHECKED; it is not
//    a recommendation and we make no claim about those companies.
//  - A new country is a new researched entry, never a copy with the name swapped.

import { MORE } from './callingMore'

export const CHECKED = '2026-12-10'
export const CHECKED_LABEL = '10 Dec 2026'
export const DEMO_URL = 'https://cal.com/ajitesh/30min'
export const TTAI_LANG_URL = 'https://app.toughtongueai.com/docs/guides/supported-languages'
export const WB_URL = 'https://data.worldbank.org/indicator/NY.GDP.PCAP.CD'

export type Src = { label: string; url: string }
export type Tone = 'sun' | 'blue' | 'leaf' | 'white'
export type Rule = { title: string; body: string; src: Src[]; tone: Tone }
/** live = in the realtime voice list; listen = speech recognition only; none = not listed. */
export type Lang = { name: string; status: 'live' | 'listen' | 'none'; note?: string }
export type Region =
  | 'Gulf'
  | 'South-East Asia'
  | 'East Asia'
  | 'Latin America'
  | 'Europe and West Asia'
  | 'Africa'
  | 'Europe'
  | 'Middle East and North Africa'
  | 'South Asia'
  | 'Oceania'
  | 'Central Asia'

export type Market = {
  slug: string
  name: string
  /** "in Saudi Arabia", "in the Philippines" */
  inName: string
  region: Region
  /** World Bank, latest year (2025). */
  gdp: number
  growth: number
  pop: number
  /** Two or three sentences that answer "can I run AI calls here, and what matters most". */
  answer: string
  /** The one thing that surprises teams coming from the US or India. */
  trap: { title: string; body: string }
  /** Short labels for the hub table. */
  consent: string
  register: string
  watchdogs: string
  rules: Rule[]
  langs: Lang[]
  langNote: string
  steps: { title: string; body: string }[]
  seen: string[]
  local: string[]
  quiz: { q: string; options: string[]; answer: number; why: string }
  faqs: { q: string; a: string }[]
}

const GULF_EXTRA: Lang[] = [
  { name: 'Hindi', status: 'live' },
  { name: 'Malayalam', status: 'live' },
  { name: 'Bengali', status: 'live' },
  { name: 'Urdu', status: 'listen' },
  { name: 'Tagalog', status: 'listen' },
]
const GULF_LANG_NOTE =
  'The list says "Arabic" without naming a dialect, so ask for a Gulf Arabic sample call in the demo. Many residents also work in English, Hindi, Malayalam, Bengali, Urdu or Tagalog, which is why they are in the table.'

const CORE: Market[] = [
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    inName: 'in Saudi Arabia',
    region: 'Gulf',
    gdp: 34537,
    growth: 4.5,
    pop: 37.0,
    answer:
      'Yes, with consent first. Saudi Arabia treats a marketing call as something a person must agree to before it happens, under the Personal Data Protection Law and the telecom regulator’s spam rules. So an AI agent fits best on people who asked to be called: web leads, existing customers, booked appointments.',
    trap: {
      title: 'Bought lists do not work here',
      body: 'Phone marketing needs opt-in consent. A list you bought has no consent attached to your company, so an AI agent that dials it at scale multiplies the problem instead of the pipeline.',
    },
    consent: 'Opt-in before marketing calls',
    register: 'None found; the telecom regulator’s spam rules apply',
    watchdogs: 'SDAIA (data), CST (telecom)',
    rules: [
      {
        title: 'Consent comes before the call',
        body: 'Telephone marketing needs the person’s prior opt-in consent. Article 28 of the PDPL Implementing Regulations asks for consent before promotional material is sent to someone you have had no dealings with; the sender must say who they are and give a way to stop.',
        tone: 'sun',
        src: [
          {
            label: 'Baker McKenzie, Saudi Arabia: direct marketing',
            url: 'https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/emea/saudi-arabia/topics/cookies-online-tracking-and-direct-marketing',
          },
        ],
      },
      {
        title: 'The law follows the person, not your office',
        body: 'The Personal Data Protection Law is overseen by SDAIA and covers anyone who handles the personal data of people in the Kingdom. Calling Riyadh from Dubai, Bengaluru or London does not take you outside it.',
        tone: 'blue',
        src: [
          {
            label: 'CMS, one year of the Saudi PDPL',
            url: 'https://cms.law/en/omn/legal-updates/one-year-anniversary-saudi-personal-data-protection-law',
          },
        ],
      },
      {
        title: 'A wider rule is on the table',
        body: 'SDAIA published draft amendments in 2026 that would stretch the consent rule to all marketing, not only first contact. Build for the stricter version now.',
        tone: 'white',
        src: [
          {
            label: 'Clyde & Co, SDAIA draft amendments',
            url: 'https://www.clydeco.com/zh/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl',
          },
        ],
      },
      {
        title: 'The telecom regulator has its own spam rulebook',
        body: 'CST’s “Regulations for Curbing SPAM Messages & Calls” define what counts as a promotional call and a spam call. Your carrier in the Kingdom works under them, so expect questions about your calling pattern.',
        tone: 'leaf',
        src: [
          {
            label: 'CST, Regulations for Curbing SPAM Messages & Calls (PDF)',
            url: 'https://regulations.citc.gov.sa/PublishedDocuments/GovernorApprovalDecision_469/1a52b3e0-02a4-4775-a301-422b0bff61a7_Regulations%20for%20Curbing%20SPAM%20Messages%20&%20Calls.pdf',
          },
        ],
      },
    ],
    langs: [{ name: 'Arabic', status: 'live' }, { name: 'English', status: 'live' }, ...GULF_EXTRA],
    langNote: GULF_LANG_NOTE,
    steps: [
      {
        title: 'Start with people who asked',
        body: 'Web forms, WhatsApp enquiries, existing customers. Keep the consent record next to each number.',
      },
      {
        title: 'Open with who is calling',
        body: 'Company name first, then the reason. The rules ask the sender to identify itself.',
      },
      {
        title: 'Make “stop” work in Arabic and English',
        body: 'When someone says stop, the agent ends politely and the number is blocked the same day.',
      },
      {
        title: 'Test a Gulf Arabic call',
        body: 'Listen to a full sample call with a native speaker from your team before any live traffic.',
      },
    ],
    seen: [
      'agent.sa',
      'auxy.ai',
      'hatif.io',
      'ecolor.com.sa',
      'nabrah.ai',
      'taqnyat.sa',
      'dyna.ai',
      'voho.ai',
      'maqsam.com',
    ],
    local: ['agent.sa', 'Nabrah', 'Taqnyat', 'Maqsam', 'Hatif'],
    quiz: {
      q: 'You bought a list of 20,000 Riyadh mobile numbers. Can an AI agent call them with an offer?',
      options: ['Yes, any time', 'Only if each person opted in first', 'Yes, but only on weekdays'],
      answer: 1,
      why: 'Telephone marketing in Saudi Arabia needs prior opt-in consent, and a bought list carries none for your company.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Saudi Arabia?',
        a: 'Nothing we read bans AI voice calls as such. What is restricted is marketing without consent: phone marketing needs prior opt-in consent under the PDPL Implementing Regulations, and the telecom regulator CST has separate spam-call rules. Calls to people who asked to be contacted, and service calls to your own customers, are the safe ground. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Saudi Arabia?',
        a: 'We did not find a public national do-not-call register in the sources we read on 10 Dec 2026. Control works through consent rules (SDAIA) and the CST spam regulations that carriers follow.',
      },
    ],
  },
  {
    slug: 'qatar',
    name: 'Qatar',
    inName: 'in Qatar',
    region: 'Gulf',
    gdp: 72525,
    growth: 2.9,
    pop: 3.0,
    answer:
      'Yes, for people who agreed to hear from you. Qatar’s data law asks for consent before direct marketing by electronic communication, and each message has to say who is calling, that it is marketing, and how to opt out. With about 3 million residents and one of the highest incomes per person in the world, this is a small, high-value market where a few hundred good calls matter more than volume.',
    trap: {
      title: 'Two rulebooks in one country',
      body: 'Companies registered in the Qatar Financial Centre follow the QFC’s own data rules, not the national law. Check which one your customer sits under before you design the consent flow.',
    },
    consent: 'Prior consent for direct marketing',
    register: 'None found; CRA spam regulation applies',
    watchdogs: 'CRA (telecom); the QFC regulator for QFC firms',
    rules: [
      {
        title: 'Three things every marketing call must carry',
        body: 'Article 22 of Law No. 13 of 2016 needs prior consent for direct marketing by wired or wireless communication. The message must identify the sender, state that it is marketing, and give a way to opt out.',
        tone: 'sun',
        src: [
          {
            label: 'Marhaba, guidelines on the data privacy law',
            url: 'https://marhaba.qa/data-privacy-protection-law-guidelines-issued/',
          },
        ],
      },
      {
        title: 'A data law since 2017',
        body: 'Qatar’s Law No. 13 of 2016 on Protecting Personal Data Privacy has been in effect since 2017, with detailed guidelines added in 2021.',
        tone: 'blue',
        src: [
          {
            label: 'Chambers, Data Protection & Privacy 2026: Qatar',
            url: 'https://chambers.com/practice-guides/guides/data-protection-privacy-2026/qatar/law-and-practice',
          },
        ],
      },
      {
        title: 'The telecom regulator also polices spam',
        body: 'The Communications Regulatory Authority has a Spam Regulation (2016) and a consumer protection policy that covers unsolicited direct marketing over telecom networks.',
        tone: 'leaf',
        src: [
          {
            label: 'Gulf Times, CRA consumer protection policy',
            url: 'https://www.gulf-times.com/article/692948/qatar/cra-issues-consumer-protection-policy-to-enhance-telecom-consumers-experience',
          },
        ],
      },
    ],
    langs: [{ name: 'Arabic', status: 'live' }, { name: 'English', status: 'live' }, ...GULF_EXTRA],
    langNote: GULF_LANG_NOTE,
    steps: [
      {
        title: 'Check: national law or QFC?',
        body: 'Ask where the customer entity is registered. The consent wording differs.',
      },
      {
        title: 'Script the three disclosures',
        body: 'Who we are, this is a marketing call, say “stop” to opt out. In the first 15 seconds.',
      },
      {
        title: 'Keep the list small and warm',
        body: 'Enquiries, renewals, appointment reminders. The market is small enough that reputation travels.',
      },
      {
        title: 'Offer Arabic or English at the start',
        body: 'Let the person pick; the agent switches for the rest of the call.',
      },
    ],
    seen: [
      'ultolabs.com',
      'botsense.io',
      'autocalls.ai',
      'voiceinfra.ai',
      'ozapp.io',
      'dring.ai',
      'edesy.in',
      'rapiddata.com',
    ],
    local: ['Botsense', 'Ozapp', 'Dring'],
    quiz: {
      q: 'Which of these does a marketing call in Qatar NOT have to include?',
      options: [
        'Who is calling',
        'That it is a marketing call',
        'The price of the product',
        'A way to opt out',
      ],
      answer: 2,
      why: 'Article 22 asks for the sender’s identity, a statement that it is marketing, and an opt-out. Price is up to you.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Qatar?',
        a: 'The sources we read do not ban AI voice calls. Direct marketing by electronic communication needs prior consent under Article 22 of Law No. 13 of 2016, and the call must identify the sender, say it is marketing and offer an opt-out. Firms in the Qatar Financial Centre follow QFC rules instead. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Qatar?',
        a: 'We did not find a public national register on 10 Dec 2026. The Communications Regulatory Authority’s Spam Regulation and the data law’s consent rule do the work a register does elsewhere.',
      },
    ],
  },
  {
    slug: 'kuwait',
    name: 'Kuwait',
    inName: 'in Kuwait',
    region: 'Gulf',
    gdp: 32312,
    growth: 2.7,
    pop: 4.9,
    answer:
      'Yes, and the rulebook is thinner than its neighbours’. Kuwait has no single data protection law. The telecom regulator CITRA has a Data Privacy Protection Regulation that binds the telecom and internet providers it licenses, and the E-Transactions Law of 2014 is the general baseline. In practice your carrier’s terms and your customer’s contract set most of the rules, so write consent and opt-out into both.',
    trap: {
      title: 'No single law is not the same as no rules',
      body: 'Because there is no one statute, the duties arrive through your telecom provider (bound by CITRA) and through contracts. “No data law” does not mean “anything goes”: a provider can cut off a number that breaks its terms.',
    },
    consent: 'No single statute; carrier and contract terms',
    register: 'None found',
    watchdogs: 'CITRA (telecom and data privacy for licensees)',
    rules: [
      {
        title: 'One regulation, aimed at telecom providers',
        body: 'CITRA’s Data Privacy Protection Regulation (Decision No. 26 of 2024) applies to the telecom and internet providers CITRA licenses. Your phone numbers come from one of them, so its duties reach you through their terms.',
        tone: 'sun',
        src: [
          {
            label: 'DLA Piper, Data protection laws: Kuwait',
            url: 'https://dlapiperdataprotection.com/?c=KW&t=law',
          },
        ],
      },
      {
        title: 'The baseline is a 2014 e-transactions law',
        body: 'With no stand-alone data protection statute, Law No. 20 of 2014 on electronic transactions is the general reference for how personal records are handled.',
        tone: 'blue',
        src: [
          {
            label: 'Chambers, Data Protection & Privacy 2026: Kuwait',
            url: 'https://chambers.com/practice-guides/guides/data-protection-privacy-2026/kuwait/law-and-practice',
          },
        ],
      },
    ],
    langs: [{ name: 'Arabic', status: 'live' }, { name: 'English', status: 'live' }, ...GULF_EXTRA],
    langNote: GULF_LANG_NOTE,
    steps: [
      {
        title: 'Read your carrier’s acceptable-use terms',
        body: 'They carry CITRA’s duties. Ask what calling volume and pattern they allow.',
      },
      {
        title: 'Put consent in the customer contract',
        body: 'Where the law is silent, the contract is your proof.',
      },
      {
        title: 'Follow the stricter Gulf pattern anyway',
        body: 'Identify the company, state the purpose, honour “stop”. It keeps one script valid across the Gulf.',
      },
      {
        title: 'Pilot on service calls',
        body: 'Reminders, renewals and order updates before any sales outreach.',
      },
    ],
    seen: [
      'ziwo.io',
      'ragorxai.com',
      'autocalls.ai',
      'kipps.ai',
      'futurifysoft.com',
      'almoosawi.com',
      'cloudone-ai.com',
      'voiger.io',
      'kiraco.org',
    ],
    local: ['Ziwo', 'Voiger'],
    quiz: {
      q: 'What is the name of Kuwait’s single, general data protection law?',
      options: ['PDPL 2022', 'Law No. 13 of 2016', 'There isn’t one'],
      answer: 2,
      why: 'Kuwait has no single statute. CITRA’s 2024 regulation covers licensed telecom and internet providers, and the 2014 E-Transactions Law is the baseline.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Kuwait?',
        a: 'We found no law that bans AI voice calls. Kuwait has no single data protection statute; CITRA’s Data Privacy Protection Regulation binds licensed telecom and internet providers, and their terms pass duties on to businesses that call. Treat consent and opt-out as required anyway. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Kuwait?',
        a: 'We did not find a public do-not-call register in the sources we read on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'bahrain',
    name: 'Bahrain',
    inName: 'in Bahrain',
    region: 'Gulf',
    gdp: 30597,
    growth: 3.5,
    pop: 1.6,
    answer:
      'Yes, with clear consent, and the regulator is watching this exact topic. Bahrain’s Personal Data Protection Law has been in force since 1 August 2019, and in October 2026 the data authority publicly warned businesses to get clear, specific consent before using people’s details for adverts or direct marketing. With 1.6 million people, think of Bahrain as a pilot market or a base for banks and fintechs, not a volume play.',
    trap: {
      title: 'A fresh warning, not an old law gathering dust',
      body: 'The October 2026 warning tells you where the authority is looking right now. Launch with the consent wording already fixed.',
    },
    consent: 'Clear, specific consent; right to object',
    register: 'None found',
    watchdogs: 'Personal Data Protection Authority, TRA (telecom)',
    rules: [
      {
        title: 'October 2026: get specific consent',
        body: 'The Personal Data Protection Authority warned businesses to obtain clear and specific consent before using personal details for advertising or direct marketing.',
        tone: 'sun',
        src: [
          {
            label: 'News of Bahrain, warning over unwanted marketing',
            url: 'https://www.newsofbahrain.com/en/article/businesses-warned-over-unwanted-marketing-messages',
          },
        ],
      },
      {
        title: 'A data law in force since 2019',
        body: 'Law No. 30 of 2018 took effect on 1 August 2019. Ten implementing resolutions followed on 17 March 2022.',
        tone: 'blue',
        src: [
          {
            label: 'DLA Piper, Data protection laws: Bahrain',
            url: 'https://www.dlapiperdataprotection.com/index.html?c=BH&t=law',
          },
        ],
      },
      {
        title: 'People can object to direct marketing',
        body: 'The law defines direct marketing and gives people the right to object to their data being used for it. An objection has to stop the calls.',
        tone: 'leaf',
        src: [
          {
            label: 'Law No. 30 of 2018, English text (Word file)',
            url: 'https://www.lloc.gov.bh/FullEn/K3018.docx',
          },
        ],
      },
    ],
    langs: [{ name: 'Arabic', status: 'live' }, { name: 'English', status: 'live' }, ...GULF_EXTRA],
    langNote: GULF_LANG_NOTE,
    steps: [
      {
        title: 'Reword the consent box',
        body: '“Clear and specific” means the box says phone calls about offers, not a general “contact me”.',
      },
      {
        title: 'Log objections as a field, not a note',
        body: 'An objection must block every future campaign, so it lives on the contact record.',
      },
      {
        title: 'Use Bahrain as the pilot',
        body: 'Small population, clear law. Prove the script here, then carry it to Saudi Arabia.',
      },
      {
        title: 'Keep recordings and consent together',
        body: 'If the authority asks, you can show the consent and the call side by side.',
      },
    ],
    seen: [
      'jhsystems.net',
      'autocalls.ai',
      'ziwo.io',
      'bevatel.com',
      'futurifysoft.com',
      'topcalls.ai',
      'syskode.com',
    ],
    local: ['Bevatel', 'Ziwo'],
    quiz: {
      q: 'What did Bahrain’s data authority warn businesses about in October 2026?',
      options: [
        'Using AI voices',
        'Marketing without clear, specific consent',
        'Calling after 9 pm',
      ],
      answer: 1,
      why: 'The warning was about using personal details for adverts and direct marketing without clear and specific consent.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Bahrain?',
        a: 'The sources we read do not ban AI voice calls. Law No. 30 of 2018 governs personal data, lets people object to direct marketing, and the data authority warned in October 2026 that marketing needs clear, specific consent. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Bahrain?',
        a: 'We did not find a public national register on 10 Dec 2026. The right to object under the data law works person by person, so your own block list is the register that matters.',
      },
    ],
  },
  {
    slug: 'oman',
    name: 'Oman',
    inName: 'in Oman',
    region: 'Gulf',
    gdp: 19947,
    growth: 2.4,
    pop: 5.5,
    answer:
      'Yes, with written consent. Oman’s Personal Data Protection Law asks for written consent before advertising or marketing material is sent, and the law moved into full enforcement on 5 February 2026. The telecom regulator has also tightened its rules on promotional calls and texts, with fines of up to OMR 30,000 for certain offences. 2026 is the year Oman stopped being a soft market for outreach.',
    trap: {
      title: '“Written” consent changes your funnel',
      body: 'A verbal “sure, call me” on an earlier call is weak proof here. Capture consent on a form, a message or a signed document before the AI agent dials.',
    },
    consent: 'Written consent before marketing',
    register: 'None found; TRA promotional-call rules apply',
    watchdogs: 'Ministry of Transport, Communications and IT (data), TRA (telecom)',
    rules: [
      {
        title: 'Written consent before marketing',
        body: 'The law requires written consent before advertising or marketing material is sent to a person.',
        tone: 'sun',
        src: [
          {
            label: 'PwC, Oman PDPL series, part 1 (PDF)',
            url: 'https://www.pwc.com/m1/en/blogs/pdf/Oman-PDPL-series-Part1-PDPL.pdf',
          },
        ],
      },
      {
        title: 'Full enforcement began 5 February 2026',
        body: 'Royal Decree 6/2022 came into force on 13 February 2023, became fully enforceable on 5 February 2026, and has since been amended by Royal Decree 68/2026.',
        tone: 'blue',
        src: [
          {
            label: 'CMS, Oman PDPL enters the enforcement phase',
            url: 'https://cms.law/en/omn/legal-updates/oman-personal-data-protection-law-entering-the-enforcement-phase',
          },
          {
            label: 'CMS, Oman updates its PDPL',
            url: 'https://cms.law/en/omn/legal-updates/oman-updates-its-personal-data-protection-law',
          },
        ],
      },
      {
        title: 'Fines of up to OMR 30,000 on promotional calls',
        body: 'The Telecommunications Regulatory Authority tightened its rules on promotional calls and texts; certain offences carry fines of up to OMR 30,000.',
        tone: 'leaf',
        src: [
          {
            label: 'Gulf News, Oman tightens rules on promotional calls',
            url: 'https://gulfnews.com/world/gulf/oman/oman-tightens-rules-on-promotional-calls-and-texts-with-fines-of-up-to-omr30000-for-certain-offences-1.500763250',
          },
        ],
      },
    ],
    langs: [{ name: 'Arabic', status: 'live' }, { name: 'English', status: 'live' }, ...GULF_EXTRA],
    langNote: GULF_LANG_NOTE,
    steps: [
      {
        title: 'Collect consent in writing',
        body: 'Form, SMS reply or WhatsApp message that names phone calls. Store the text and the time.',
      },
      {
        title: 'Split service calls from promotional calls',
        body: 'Run them as two campaigns with two scripts, so a reminder never drifts into a pitch.',
      },
      {
        title: 'Ask your carrier about the TRA rules',
        body: 'They know which sender IDs and patterns trigger complaints.',
      },
      {
        title: 'Start with inbound',
        body: 'An AI agent that answers every call in Arabic and English needs no marketing consent at all.',
      },
    ],
    seen: [
      'aiinoman.com',
      'autocalls.ai',
      'aiwalay.com',
      'ziwo.io',
      'fizmoh.cloud',
      'edesy.in',
      'kaysit.com',
      'cloudone-ai.com',
    ],
    local: ['Fizmoh', 'Ziwo'],
    quiz: {
      q: 'What kind of consent does Oman’s data law ask for before marketing?',
      options: ['Any consent, even implied', 'Written consent', 'None for phone calls'],
      answer: 1,
      why: 'Oman’s PDPL asks for written consent before advertising or marketing material is sent.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Oman?',
        a: 'We found no ban on AI voice calls. Marketing needs written consent under the Personal Data Protection Law, which has been fully enforceable since 5 February 2026, and the telecom regulator’s promotional-call rules carry fines of up to OMR 30,000 for certain offences. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Oman?',
        a: 'We did not find a public national register on 10 Dec 2026. The written-consent rule means you may only call people who are, in effect, on your own opt-in list.',
      },
    ],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    inName: 'in Malaysia',
    region: 'South-East Asia',
    gdp: 13125,
    growth: 5.2,
    pop: 36.0,
    answer:
      'Yes, and the rules are changing under your feet. Malaysia has no national do-not-call register. The Personal Data Protection Act lets anyone tell a company in writing to stop using their data for direct marketing, and a 2025 amendment to the communications law now prohibits unsolicited commercial electronic messages, with the detailed framework still being written. Language needs care: the Tough Tongue AI realtime list covers English, Chinese and Tamil, but Malay is speech recognition only.',
    trap: {
      title: 'No register does not mean open season',
      body: 'Teams see “no do-not-call list” and dial freely. Section 233A is new and aimed at exactly that behaviour. Design for opt-out in every call now, before the detailed rules land.',
    },
    consent: 'Right to stop marketing (s.43); new s.233A ban on unsolicited messages',
    register: 'No national register',
    watchdogs: 'PDP Commissioner (data), MCMC (telecom)',
    rules: [
      {
        title: 'Anyone can make you stop, in writing',
        body: 'Section 43 of the Personal Data Protection Act 2010 lets a person tell a company in writing, at any time, to stop using their data for direct marketing.',
        tone: 'sun',
        src: [
          {
            label: 'Donovan & Ho, direct marketing and the PDPA',
            url: 'https://dnh.com.my/direct-marketing-and-personal-data-protection-in-malaysia/',
          },
        ],
      },
      {
        title: 'New in the communications law: section 233A',
        body: 'The 2025 amendment added section 233A, which prohibits unsolicited commercial electronic messages. The regulator MCMC consulted on the details, including an opt-out in every message and opt-outs handled within five business days.',
        tone: 'blue',
        src: [
          {
            label: 'Rajah & Tann Asia, MCMC consultation paper',
            url: 'https://www.rajahtannasia.com/viewpoints/news-alert-malaysian-communications-and-multimedia-commission-issues-public-consultation-paper-on-proposed-regulatory-framework-for-unsolicited-commercial-electronic-messages/',
          },
          {
            label: 'Baker McKenzie, proposed framework',
            url: 'https://www.bakermckenzie.com/en/insight/publications/alerts/2025/08/malaysia-proposed-new-regulatory-framework-against-unsolicited-commercial',
          },
        ],
      },
      {
        title: 'Privacy notice in two languages',
        body: 'The privacy notice has to be in Bahasa Malaysia and English. If your consent form is English only, fix that before launch.',
        tone: 'leaf',
        src: [
          {
            label: 'Chambers, Data Protection & Privacy 2026: Malaysia',
            url: 'https://chambers.com/practice-guides/guides/data-protection-privacy-2026/malaysia',
          },
        ],
      },
      {
        title: 'No national do-not-call list',
        body: 'There is no register to scrub against. Complaints about unwanted calls go to the PDP Commissioner or MCMC.',
        tone: 'white',
        src: [
          {
            label: 'Malay Mail, what to do about unsolicited calls',
            url: 'https://www.malaymail.com/news/malaysia/2024/11/19/getting-bombarded-with-unsolicited-calls-or-messages-in-malaysia-heres-what-to-do-from-complaints-to-legal-avenues/156757',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Chinese', status: 'live', note: 'Listed as “Chinese”' },
      { name: 'Tamil', status: 'live' },
      { name: 'Malay', status: 'listen', note: 'The agent can understand it; no realtime voice' },
      { name: 'Cantonese', status: 'listen' },
    ],
    langNote:
      'Be honest with yourself about Malay: if most of your customers expect Bahasa Malaysia, raise it in the demo before you commit. English, Chinese and Tamil calls are covered today.',
    steps: [
      {
        title: 'Publish the notice in Bahasa Malaysia and English',
        body: 'It is a legal requirement and it is quick.',
      },
      {
        title: 'Put an opt-out in every call',
        body: 'It is the heart of the proposed 233A framework. Build it before it is mandatory.',
      },
      {
        title: 'Clear opt-outs within five business days',
        body: 'That is the consultation’s number. Same-day is easy with an AI agent.',
      },
      {
        title: 'Pick the language per segment',
        body: 'English, Chinese or Tamil by AI agent today; route Malay-first customers to a person.',
      },
    ],
    seen: [
      'seavoice.ai',
      'echo.blutec.ai',
      'redtone.com',
      'orencloud.com',
      'udeskglobal.com',
      'shakalakaa.my',
      'auxy.ai',
      'elfo.com',
    ],
    local: ['REDtone', 'Oren Cloud', 'Seavoice', 'Elfo'],
    quiz: {
      q: 'Does Malaysia have a national do-not-call register to scrub your list against?',
      options: ['Yes, run by MCMC', 'Yes, run by the PDP Commissioner', 'No'],
      answer: 2,
      why: 'There is no national register. People stop marketing by writing to the company (section 43) or complaining to the PDP Commissioner or MCMC.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Malaysia?',
        a: 'We found no ban on AI voice calls. Section 43 of the PDPA lets a person stop direct marketing in writing, and the new section 233A of the communications law prohibits unsolicited commercial electronic messages, with the detailed framework still in consultation. Plan for an opt-out in every call. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Malaysia?',
        a: 'No. Malaysia has no national do-not-call register. Complaints go to the PDP Commissioner or to MCMC.',
      },
      {
        q: 'Can an AI agent speak Bahasa Malaysia?',
        a: 'On Tough Tongue AI’s public list on 10 Dec 2026, Malay is supported for speech recognition only, not as a realtime voice. English, Chinese and Tamil are in the realtime list. Other platforms may differ; ask each one for a live sample.',
      },
    ],
  },
  {
    slug: 'indonesia',
    name: 'Indonesia',
    inName: 'in Indonesia',
    region: 'South-East Asia',
    gdp: 5060,
    growth: 5.1,
    pop: 285.7,
    answer:
      'Yes, with express consent, and a hard date is coming. Indonesia’s Personal Data Protection Law asks for consent that is express, written or recorded. Its implementing regulation, Government Regulation 33/2026, takes effect on 16 January 2027 and says consent must be unambiguous and not buried in general terms. For banks, lenders and insurers the financial regulator already prohibits phone and text offers without the consumer’s prior consent. Indonesian is in Tough Tongue AI’s realtime list.',
    trap: {
      title: '16 January 2027',
      body: 'From that date, consent tucked inside terms and conditions no longer counts. If your leads come from a partner’s sign-up form, check the wording now.',
    },
    consent: 'Express consent, written or recorded',
    register: 'None found',
    watchdogs: 'PDP agency (data), OJK (financial sector), Komdigi (telecom)',
    rules: [
      {
        title: 'Consent must be express, written or recorded',
        body: 'Law No. 27 of 2022 on Personal Data Protection has applied since 17 October 2022. A recorded “yes” on a call is one way to keep that record.',
        tone: 'sun',
        src: [
          {
            label: 'Norton Rose Fulbright, Indonesia’s PDP Law',
            url: 'https://nortonrosefulbright.com/en/knowledge/publications/31bce8f0/highlights-of-indonesias-personal-data-protection-law',
          },
        ],
      },
      {
        title: 'From 16 January 2027: no bundled consent',
        body: 'Government Regulation 33/2026 was enacted on 16 July 2026 and takes effect on 16 January 2027. Consent has to be unambiguous and kept apart from general terms.',
        tone: 'blue',
        src: [
          {
            label: 'PwC Indonesia, Digital Trust Newsflash (PDF)',
            url: 'https://www.pwc.com/id/en/publications/digital/digital-trust-newsflash-2026-12.pdf',
          },
        ],
      },
      {
        title: 'Financial products: prior consent, no exceptions',
        body: 'OJK’s consumer protection rules prohibit offering financial products by phone or text unless the consumer agreed beforehand.',
        tone: 'leaf',
        src: [
          {
            label: 'Chambers, Data Protection & Privacy 2026: Indonesia',
            url: 'https://chambers.com/practice-guides/guides/data-protection-privacy-2026/indonesia/law-and-practice',
          },
          {
            label: 'Conventus Law, data protection in Indonesia',
            url: 'https://conventuslaw.com/report/data-protection-and-cybersecurity-in-indonesia/',
          },
        ],
      },
    ],
    langs: [
      { name: 'Indonesian', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'Chinese', status: 'live', note: 'Listed as “Chinese”' },
      { name: 'Javanese', status: 'none' },
      { name: 'Sundanese', status: 'none' },
    ],
    langNote:
      'Bahasa Indonesia is the national language and is covered. Regional languages such as Javanese and Sundanese are not on the list, so keep the agent in Indonesian.',
    steps: [
      {
        title: 'Record the “yes”',
        body: 'The law accepts recorded consent. Have the agent ask and keep that clip.',
      },
      {
        title: 'Unbundle your sign-up forms before 16 Jan 2027',
        body: 'A separate tick box for phone calls, not a line in the terms.',
      },
      {
        title: 'In finance, call opted-in customers only',
        body: 'OJK’s rule is stricter than the general law.',
      },
      {
        title: 'Run the agent in Bahasa Indonesia',
        body: 'Offer English only where the customer starts in English.',
      },
    ],
    seen: [
      'qiscus.com',
      'udeskglobal.com',
      'qontak.com',
      'thinnest.ai',
      'echo.blutec.ai',
      'seavoice.ai',
      'kira.id',
    ],
    local: ['Qiscus', 'Qontak (Mekari)', 'Kira'],
    quiz: {
      q: 'When does Indonesia’s Government Regulation 33/2026 on personal data take effect?',
      options: ['It already has', '16 January 2027', '1 January 2028'],
      answer: 1,
      why: 'It was enacted on 16 July 2026 and takes effect six months later, on 16 January 2027.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Indonesia?',
        a: 'We found no ban on AI voice calls. The PDP Law asks for express consent that is written or recorded, Government Regulation 33/2026 tightens that from 16 January 2027, and OJK prohibits phone offers of financial products without prior consent. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Indonesia?',
        a: 'We did not find a public national register on 10 Dec 2026. Consent under the PDP Law is the control.',
      },
    ],
  },
  {
    slug: 'philippines',
    name: 'the Philippines',
    inName: 'in the Philippines',
    region: 'South-East Asia',
    gdp: 4171,
    growth: 4.4,
    pop: 116.8,
    answer:
      'Yes. The Data Privacy Act of 2012 governs how you use phone numbers, the National Privacy Commission enforces it, and the Act reaches companies abroad when there is a link to the country. Every SIM has been registered to a named person since December 2022, so numbers are tied to real identities. English calls are covered by Tough Tongue AI’s realtime list; Tagalog is speech recognition only.',
    trap: {
      title: 'The call-centre capital has rules of its own',
      body: 'The Philippines is known for making calls to other countries. Calling into it is a different matter: the Data Privacy Act applies, and the privacy commission has written specifically about cold calls.',
    },
    consent: 'Lawful basis under the Data Privacy Act',
    register: 'None found; SIM registration since 2022',
    watchdogs: 'National Privacy Commission (data), NTC (telecom)',
    rules: [
      {
        title: 'The Data Privacy Act defines direct marketing',
        body: 'Republic Act 10173 and its implementing rules define direct marketing and set the conditions for using personal data for it.',
        tone: 'sun',
        src: [
          {
            label: 'National Privacy Commission, implementing rules (PDF)',
            url: 'https://privacy.gov.ph/wp-content/uploads/2023/06/IRR_RA-10173-as-amended.pdf',
          },
        ],
      },
      {
        title: 'The regulator has ruled on cold calls',
        body: 'NPC Advisory Opinion No. 2018-050 deals with cold calls and emails. Read it before you write a script; it is the closest thing to official guidance on outreach.',
        tone: 'blue',
        src: [
          {
            label: 'NPC, 2018 compendium of advisory opinions (PDF)',
            url: 'https://privacy.gov.ph/wp-content/uploads/2023/05/compendium_2018_1519.pdf',
          },
        ],
      },
      {
        title: 'It applies from abroad',
        body: 'The Act can apply to processing outside the Philippines where there are links to the country, such as data about Philippine residents.',
        tone: 'leaf',
        src: [
          {
            label: 'Linklaters, Data Protected: Philippines',
            url: 'https://www.linklaters.com/en/insights/data-protected/data-protected---philippines',
          },
        ],
      },
      {
        title: 'Every SIM is registered',
        body: 'The SIM Registration Act (RA 11934) has been in force since 27 December 2022. A phone number is personal data tied to a named person.',
        tone: 'white',
        src: [
          {
            label: 'National Privacy Commission on SIM registration',
            url: 'https://privacy.gov.ph/?p=41666',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      {
        name: 'Tagalog (Filipino)',
        status: 'listen',
        note: 'The agent can understand it; no realtime voice',
      },
      { name: 'Cebuano', status: 'none' },
    ],
    langNote:
      'English is widely used in business, so an English agent covers most B2B and banking calls. For Tagalog-first consumer calls, test the experience in the demo before committing.',
    steps: [
      {
        title: 'Read NPC Advisory Opinion 2018-050',
        body: 'Twenty minutes that shape the whole script.',
      },
      {
        title: 'Name a data protection officer',
        body: 'The commission expects someone to answer for how numbers are used.',
      },
      {
        title: 'Start in English',
        body: 'Covered today. Add Tagalog handling once you have heard it live.',
      },
      {
        title: 'Say where you got the number',
        body: 'A registered SIM means the person will ask. Have the answer in the script.',
      },
    ],
    seen: [
      'seavoice.ai',
      'twilio.com',
      'outsourceaccelerator.com',
      'yellow.ai',
      'aiautomationservices.ph',
      'echo.blutec.ai',
      'lumay.ai',
    ],
    local: [],
    quiz: {
      q: 'Since December 2022, every SIM card in the Philippines must be…',
      options: ['Prepaid only', 'Registered to a named person', 'Blocked from marketing calls'],
      answer: 1,
      why: 'The SIM Registration Act (RA 11934) took effect on 27 December 2022.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in the Philippines?',
        a: 'We found no ban on AI voice calls. The Data Privacy Act of 2012 sets the conditions for using personal data for direct marketing, and the National Privacy Commission addressed cold calls in Advisory Opinion No. 2018-050. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in the Philippines?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
      {
        q: 'Can an AI agent speak Tagalog?',
        a: 'On Tough Tongue AI’s public list on 10 Dec 2026, Tagalog is supported for speech recognition only, not as a realtime voice. English is in the realtime list.',
      },
    ],
  },
  {
    slug: 'vietnam',
    name: 'Vietnam',
    inName: 'in Vietnam',
    region: 'South-East Asia',
    gdp: 5066,
    growth: 8.0,
    pop: 101.6,
    answer:
      'Yes, inside the most detailed calling rules of the South-East Asian markets we checked. Decree 91/2020 requires prior consent for advertising calls, bans them to numbers on the national Do-Not-Call Register, limits you to one advertising call per number in 24 hours, and allows calls only between 8 a.m. and 5 p.m. unless the person agreed otherwise. The economy grew 8.0% in 2025, the fastest on this list, and Vietnamese is in Tough Tongue AI’s realtime list.',
    trap: {
      title: 'One call a day, office hours only',
      body: 'Retry logic that redials three times in an afternoon breaks the rule on its second attempt. Cap retries at one per number per 24 hours and stop at 5 p.m. local time.',
    },
    consent: 'Prior consent for advertising calls',
    register: 'National Do-Not-Call Register',
    watchdogs: 'Decree 91 authorities (telecom), Ministry of Public Security (data)',
    rules: [
      {
        title: 'Consent first',
        body: 'Decree 91/2020/ND-CP on spam messages, emails and calls has been in force since 1 October 2020. Advertising calls need the person’s prior consent.',
        tone: 'sun',
        src: [
          {
            label: 'Tilleke & Gibbins, Decree 91',
            url: 'https://www.tilleke.com/insights/vietnams-new-decree-91-sets-out-stricter-anti-spam-regulations/',
          },
        ],
      },
      {
        title: 'A national Do-Not-Call Register',
        body: 'No advertising calls to numbers on the register. A fine of VND 80 to 100 million is listed for calling them.',
        tone: 'blue',
        src: [
          {
            label: 'LawNet, fines for advertising calls',
            url: 'https://lawnet.vn/thong-tin-phap-luat/en/chinh-sach-moi/severe-fines-for-advertising-email-message-call-services-in-vietnam-from-october-01-2020-115229.html',
          },
        ],
      },
      {
        title: 'One advertising call per number per 24 hours',
        body: 'Unless the person has agreed to more.',
        tone: 'leaf',
        src: [
          {
            label: 'PwC Vietnam, legal newsbrief on anti-spam (PDF)',
            url: 'https://pwc.com/vn/en/publications/2020/201001-pwc-vietnam-legal-newsbrief-anti-spam.pdf',
          },
        ],
      },
      {
        title: 'Calls between 8 a.m. and 5 p.m.',
        body: 'Advertising calls outside those hours need the person’s agreement.',
        tone: 'white',
        src: [
          {
            label: 'Thu Vien Phap Luat, fines for early commercial calls',
            url: 'https://thuvienphapluat.vn/news/headlines/30685/imposing-fines-of-up-to-30-million-dong-for-commercial-calls-made-at-6-a-m',
          },
        ],
      },
    ],
    langs: [
      { name: 'Vietnamese', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'Vietnamese has strong regional accents. Ask to hear both a northern and a southern sample in the demo.',
    steps: [
      {
        title: 'Scrub against the Do-Not-Call Register',
        body: 'Before every campaign, not once a quarter.',
      },
      {
        title: 'Cap at one attempt per number per day',
        body: 'Set it in the dialler, not in a policy document.',
      },
      {
        title: 'Lock the window to 08:00–17:00 Vietnam time',
        body: 'The agent should refuse to dial outside it.',
      },
      {
        title: 'Keep consent proof per number',
        body: 'Decree 91 puts the burden on the caller.',
      },
    ],
    seen: [
      'seavoice.ai',
      'echo.blutec.ai',
      'cybertech.com.vn',
      'vti.com.vn',
      'yitec.net',
      'kipps.ai',
      'mona.media',
    ],
    local: ['CyberTech', 'Yitec'],
    quiz: {
      q: 'How many advertising calls may you make to one Vietnamese number in 24 hours, by default?',
      options: ['One', 'Three', 'No limit if they picked up before'],
      answer: 0,
      why: 'Decree 91/2020 allows at most one advertising call to a number in 24 hours unless the person agreed otherwise.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Vietnam?',
        a: 'We found no ban on AI voice calls, but Decree 91/2020 makes true cold advertising calls hard: you need prior consent, you may not call numbers on the Do-Not-Call Register, and you are limited to one call per number in 24 hours between 8 a.m. and 5 p.m. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Vietnam?',
        a: 'Yes. Vietnam runs a national Do-Not-Call Register under Decree 91/2020. Advertising calls to listed numbers are prohibited.',
      },
    ],
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    inName: 'in Thailand',
    region: 'South-East Asia',
    gdp: 8057,
    growth: 2.4,
    pop: 71.6,
    answer:
      'Yes, under three laws at once. Marketing calls in Thailand touch the Direct Sale and Direct Marketing Act, the Consumer Protection Act and the Personal Data Protection Act, each with its own regulator. In July 2026 the data regulator published draft guidance that says marketing consent must sit apart from the service agreement, with no pre-ticked boxes and a working opt-out. Thai is in Tough Tongue AI’s realtime list.',
    trap: {
      title: 'Selling by phone can make you a “direct marketer”',
      body: 'Thailand has a specific Direct Sale and Direct Marketing Act. If the call itself sells the product, check whether you need to register under it, before you ask about AI.',
    },
    consent: 'Separate marketing consent (PDPA; draft guidance 2026)',
    register: 'None found',
    watchdogs: 'PDPC (data), OCPB (consumer), NBTC (telecom)',
    rules: [
      {
        title: 'Three laws touch one call',
        body: 'The Direct Sale and Direct Marketing Act (2002), the Consumer Protection Act (1979) and the Personal Data Protection Act (2019) all apply to marketing calls, with the OCPB and the PDPC as the main regulators.',
        tone: 'sun',
        src: [
          {
            label: 'Mondaq, Thai e-commerce law series, part 3',
            url: 'https://www.mondaq.com/advertising-marketing-branding/1372024/e-commerce-law-direct-sales-and-marketing-act-consumer-protection-act-and-personal-data-act-thailand-part-3-of-a-3-part-series',
          },
        ],
      },
      {
        title: 'Draft guidance: keep marketing consent separate',
        body: 'Published for consultation on 7 July 2026: marketing consent kept apart from the service agreement, no pre-ticked boxes, and an opt-out that actually works.',
        tone: 'blue',
        src: [
          {
            label: 'Tilleke & Gibbins, draft PDPA guidance on marketing',
            url: 'https://www.tilleke.com/insights/thailand-releases-new-draft-pdpa-guidance-on-lawful-bases-and-marketing',
          },
        ],
      },
      {
        title: 'The telecom regulator protects subscribers’ data too',
        body: 'An NBTC notification from September 2023 protects telecom users’ personal data and privacy, and later notifications against technology crime added identity checks.',
        tone: 'leaf',
        src: [
          {
            label: 'Tilleke & Gibbins, NBTC regulation on telecom users’ data',
            url: 'https://www.tilleke.com/insights/thailand-issues-new-regulation-on-personal-data-protection-for-telecom-users/',
          },
        ],
      },
    ],
    langs: [
      { name: 'Thai', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'Chinese', status: 'live', note: 'Listed as “Chinese”' },
    ],
    langNote:
      'Thai politeness particles (khrap, kha) depend on the speaker. Pick the agent’s voice and persona first, then check the script matches.',
    steps: [
      {
        title: 'Check the Direct Marketing Act first',
        body: 'If the call closes a sale, ask counsel whether registration applies.',
      },
      {
        title: 'Separate the marketing tick box',
        body: 'Unticked by default, apart from the service terms.',
      },
      {
        title: 'Test the opt-out end to end',
        body: 'Say “stop” in Thai on a test call and confirm the number is blocked.',
      },
      {
        title: 'Match voice and politeness',
        body: 'A mismatch is the first thing a Thai listener notices.',
      },
    ],
    seen: [
      'echo.blutec.ai',
      'gowajee.ai',
      'seavoice.ai',
      'business.true.th',
      'echonic.ai',
      'voicegenie.ai',
      'ais.th',
    ],
    local: ['Gowajee', 'True', 'AIS', 'Echonic'],
    quiz: {
      q: 'Under Thailand’s 2026 draft guidance, where should marketing consent sit?',
      options: [
        'Inside the service agreement',
        'Separate from the service agreement',
        'It is not needed for calls',
      ],
      answer: 1,
      why: 'The draft says marketing consent should be separate, with no pre-ticked boxes and a working opt-out.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Thailand?',
        a: 'We found no ban on AI voice calls. Marketing calls fall under the Direct Sale and Direct Marketing Act, the Consumer Protection Act and the PDPA, and the 2026 draft guidance asks for separate marketing consent and a working opt-out. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Thailand?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'hong-kong',
    name: 'Hong Kong',
    inName: 'in Hong Kong',
    region: 'East Asia',
    gdp: 56983,
    growth: 3.5,
    pop: 7.5,
    answer:
      'Yes, but check two things before anything else. Hong Kong’s Do-not-call Registers cover pre-recorded telephone messages, not live person-to-person calls, and nobody has clearly said which side an AI voice agent falls on, so treat the registers as applying. Separately, the privacy ordinance requires consent before personal data is used for direct marketing. On language, Cantonese is speech recognition only on Tough Tongue AI’s list; English and Chinese are in the realtime list.',
    trap: {
      title: 'Is an AI agent a “pre-recorded message”?',
      body: 'The law was written before AI voice agents. A live human call is outside the registers; a recording is inside. An AI agent is neither. The careful reading is to scrub against the register and take advice.',
    },
    consent: 'Consent before data is used for direct marketing (PDPO Part 6A)',
    register: 'Three Do-not-call Registers (OFCA)',
    watchdogs: 'OFCA (telecom), PCPD (privacy)',
    rules: [
      {
        title: 'Three Do-not-call Registers',
        body: 'OFCA runs registers for fax, short messages and pre-recorded telephone messages. Commercial messages to a registered number must stop from the tenth working day after registration unless the person consented. People register by calling 1835 000.',
        tone: 'sun',
        src: [
          {
            label: 'GovHK, guidelines on unsolicited electronic messages',
            url: 'https://www.gov.hk/en/residents/communication/infosec/guidelines/antispam.htm',
          },
        ],
      },
      {
        title: 'Live person-to-person calls sit outside the registers',
        body: 'The Unsolicited Electronic Messages Ordinance does not cover person-to-person telemarketing calls. That gap is why the AI question matters.',
        tone: 'white',
        src: [
          {
            label: 'Legislative Council paper on person-to-person calls (PDF)',
            url: 'https://www.legco.gov.hk/yr09-10/english/panels/itb/papers/itb1109cb1-240-4-e.pdf',
          },
        ],
      },
      {
        title: 'Consent before direct marketing, with criminal teeth',
        body: 'Part 6A of the Personal Data (Privacy) Ordinance, in place since April 2013, requires consent before personal data is used for direct marketing. Oral consent has to be confirmed in writing within 14 days.',
        tone: 'blue',
        src: [
          {
            label: 'PCPD, e-lawbook on Part 6A',
            url: 'https://pcpd.org.hk/misc/booklets/e-lawbook/html/files/assets/basic-html/page-64.html',
          },
        ],
      },
      {
        title: 'Never hide your number',
        body: 'Senders of pre-recorded calls must not withhold calling line identification.',
        tone: 'leaf',
        src: [
          {
            label: 'Hong Kong Government press release, 20 Dec 2007',
            url: 'https://www.info.gov.hk/gia/general/200712/20/P200712200182.htm',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Chinese', status: 'live', note: 'Listed as “Chinese”' },
      {
        name: 'Cantonese',
        status: 'listen',
        note: 'The agent can understand it; no realtime voice',
      },
    ],
    langNote:
      'Most Hong Kong consumers expect Cantonese. An English agent suits finance, B2B and international customers today; raise Cantonese in the demo if you sell to local consumers.',
    steps: [
      {
        title: 'Scrub against the pre-recorded message register',
        body: 'Until someone rules otherwise, treat the AI agent as covered.',
      },
      {
        title: 'Confirm oral consent in writing within 14 days',
        body: 'An automatic SMS or email after the call does it.',
      },
      {
        title: 'Show a real caller ID',
        body: 'A Hong Kong number that rings back to you.',
      },
      {
        title: 'Start with English-speaking segments',
        body: 'Covered today; no language risk.',
      },
    ],
    seen: [
      'seavoice.ai',
      'echo.blutec.ai',
      '1010.com.hk',
      'parami.ai',
      'kanhan.com',
      'hkt-enterprise.com',
      'setsail.ai',
      'topcalls.ai',
    ],
    local: ['Parami', 'KanHan', 'Set Sail AI'],
    quiz: {
      q: 'Do Hong Kong’s Do-not-call Registers cover live calls made by a human agent?',
      options: ['Yes, all commercial calls', 'No, only fax, SMS and pre-recorded messages'],
      answer: 1,
      why: 'Person-to-person calls are outside the Unsolicited Electronic Messages Ordinance. The registers cover fax, short messages and pre-recorded telephone messages.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Hong Kong?',
        a: 'We found no ban on AI voice calls. The open question is whether an AI-voiced call counts as a pre-recorded message under the Unsolicited Electronic Messages Ordinance; the sources we read do not settle it. Part 6A of the privacy ordinance requires consent before personal data is used for direct marketing either way. Take advice; this is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Hong Kong?',
        a: 'Yes, three: for fax, short messages and pre-recorded telephone messages, run by OFCA. They do not cover live person-to-person calls.',
      },
      {
        q: 'Can an AI agent speak Cantonese?',
        a: 'On Tough Tongue AI’s public list on 10 Dec 2026, Cantonese is supported for speech recognition only, not as a realtime voice. English and Chinese are in the realtime list.',
      },
    ],
  },
  {
    slug: 'brazil',
    name: 'Brazil',
    inName: 'in Brazil',
    region: 'Latin America',
    gdp: 10713,
    growth: 2.3,
    pop: 212.8,
    answer:
      'Yes, and most English guides are out of date. The 0303 prefix that telemarketers had to use from 2022 was revoked by the telecom regulator Anatel in August 2025, yet many pages still list it as a rule. What does apply: the LGPD data law, the “Não Me Perturbe” block list for telecom operators and banks, and Anatel’s action against floods of short automated calls. Portuguese is in Tough Tongue AI’s realtime list.',
    trap: {
      title: 'The 0303 prefix is gone',
      body: 'If a vendor’s Brazil page still tells you to dial from an 0303 number, it has not been updated since August 2025. Ask what else on that page is stale.',
    },
    consent: 'LGPD legal basis; block list for telecom and banks',
    register: 'Não Me Perturbe (telecom operators and banks)',
    watchdogs: 'ANPD (data), Anatel (telecom)',
    rules: [
      {
        title: '0303 was revoked in August 2025',
        body: 'Anatel stopped requiring the 0303 prefix on telemarketing calls. It had been mandatory since March 2022.',
        tone: 'sun',
        src: [
          {
            label: 'Exame, Anatel drops the 0303 prefix',
            url: 'https://exame.com/brasil/anatel-deixa-de-exigir-uso-do-prefixo-0303-em-ligacoes-de-telemarketing/',
          },
        ],
      },
      {
        title: '“Não Me Perturbe” for telecom and bank offers',
        body: 'Created in 2019, the list lets people block sales calls from telecom operators and from banks offering payroll loans. If you sell for either sector, scrub against it.',
        tone: 'blue',
        src: [{ label: 'Idec on Não Me Perturbe', url: 'https://idec.org.br/print/30295' }],
      },
      {
        title: 'Short robocalls are a target',
        body: 'Since June 2022 Anatel has acted against mass automated calls that last a few seconds. An agent that hangs up on voicemail thousands of times a day looks exactly like that.',
        tone: 'leaf',
        src: [
          {
            label: 'Idec, technical note on telemarketing (PDF)',
            url: 'https://idec.org.br/sites/default/files/publicacoes/publicacoes/nt_telemarketing.pdf',
          },
        ],
      },
      {
        title: 'The LGPD sits over everything',
        body: 'Brazil’s general data protection law (Lei 13.709/2018) covers the phone numbers and recordings; the ANPD enforces it.',
        tone: 'white',
        src: [{ label: 'ANPD', url: 'https://www.gov.br/anpd/pt-br' }],
      },
    ],
    langs: [
      { name: 'Portuguese', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'Spanish', status: 'live' },
    ],
    langNote:
      'The list says “Portuguese”. Brazilian and European Portuguese sound very different, so ask for a Brazilian sample call in the demo.',
    steps: [
      {
        title: 'Drop any 0303 instructions',
        body: 'Check your own playbook and your vendor’s.',
      },
      {
        title: 'Scrub against Não Me Perturbe if you sell telecom or credit',
        body: 'It is sector-specific, and those are the sectors that call most.',
      },
      {
        title: 'Avoid the short-call pattern',
        body: 'Detect voicemail without mass hang-ups; keep answered calls real conversations.',
      },
      {
        title: 'Write the LGPD basis down',
        body: 'Consent or legitimate interest, per campaign, with the reasoning.',
      },
    ],
    seen: [
      'zendesk.com.br',
      'sourceforge.net',
      'revenuebase.ai',
      'contactpro.com.br',
      'fonio.ai',
      'retellai.com',
      'fin.ai',
      'autocalls.ai',
    ],
    local: ['ContactPro'],
    quiz: {
      q: 'Do telemarketing calls in Brazil still have to come from an 0303 number?',
      options: ['Yes, since 2022', 'No, Anatel revoked it in August 2025', 'Only for banks'],
      answer: 1,
      why: 'Anatel stopped requiring the 0303 prefix in August 2025.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Brazil?',
        a: 'We found no ban on AI voice calls. The LGPD governs the personal data, the Não Me Perturbe list blocks sales calls from telecom operators and banks, and Anatel acts against mass short automated calls. The 0303 prefix rule was revoked in August 2025. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Brazil?',
        a: 'Yes, for two sectors. Não Me Perturbe (naomeperturbe.com.br) covers calls from telecom operators and from banks offering payroll loans. Some states also run their own lists, which we did not verify.',
      },
    ],
  },
  {
    slug: 'mexico',
    name: 'Mexico',
    inName: 'in Mexico',
    region: 'Latin America',
    gdp: 13889,
    growth: 0.6,
    pop: 131.9,
    answer:
      'Yes, after you scrub against two registers. Mexico’s consumer agency Profeco runs REPEP, a free register where people list landline and mobile numbers they do not want advertising calls on; companies have 30 days to stop. Financial firms have a second register, REUS, run by Condusef. The data law also asks for specific consent before personal data is used for advertising. Spanish is in Tough Tongue AI’s realtime list.',
    trap: {
      title: 'Banks and insurers have a second list',
      body: 'A team selling credit cards that scrubs only against REPEP has done half the job. REUS is the register for banks, insurers and pension funds.',
    },
    consent: 'Opt-out registers; specific consent for advertising use',
    register: 'REPEP (Profeco) and REUS (Condusef)',
    watchdogs: 'Profeco (consumer), Condusef (finance)',
    rules: [
      {
        title: 'REPEP: 30 days to stop',
        body: 'People register landline and mobile numbers for free. Companies must stop advertising calls within 30 days. It does not cover government, pollsters, political groups, charities or debt collection.',
        tone: 'sun',
        src: [
          {
            label: 'Eje Central, Profeco explains REPEP',
            url: 'https://www.ejecentral.com.mx/nuestro-eje/asi-puedes-evitar-llamadas-publicitarias-no-deseadas-profeco-explica-el-registro-en-repep',
          },
          { label: 'REPEP register', url: 'https://repep.profeco.gob.mx' },
        ],
      },
      {
        title: 'REUS for financial services',
        body: 'Condusef runs the same kind of register for banks, insurers and Afores (pension funds).',
        tone: 'blue',
        src: [
          {
            label: 'Excélsior, REPEP and REUS',
            url: 'https://www.excelsior.com.mx/nacional/como-reducir-llamadas-comerciales-repep-reus',
          },
        ],
      },
      {
        title: 'Advertising is a “secondary use” that needs its own consent',
        body: 'Under the data law, using someone’s details for advertising goes beyond the original purpose and needs specific consent, which many people give without reading.',
        tone: 'leaf',
        src: [
          {
            label: 'El Imparcial on prior consent',
            url: 'https://www.elimparcial.com/locurioso/2026/04/25/el-truco-legal-que-usan-bancos-telefonias-y-tiendas-en-linea-para-llamarte-sin-que-puedas-quejarte-se-llama-consentimiento-previo-y-probablemente-ya-se-lo-diste-la-ultima-vez-que-presionaste-aceptar-sin-leer/',
          },
        ],
      },
    ],
    langs: [
      { name: 'Spanish', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'The list says “Spanish”. Ask for a Mexican Spanish sample: vocabulary and the usted/tú choice differ from Spain and from South America.',
    steps: [
      {
        title: 'Scrub against REPEP',
        body: 'And re-scrub at least every 30 days, the window companies get to stop.',
      },
      {
        title: 'In finance, add REUS',
        body: 'Two registers, two scrubs.',
      },
      {
        title: 'Check the privacy notice names advertising',
        body: 'It is a secondary purpose that needs its own consent.',
      },
      {
        title: 'Choose usted or tú once',
        body: 'Set it in the agent’s instructions so it never mixes them.',
      },
    ],
    seen: [
      'nerds.ai',
      'zendesk.com.mx',
      'clara.com',
      'fonema.ai',
      'sourceforge.net',
      'telnyx.com',
      'cloudtalk.io',
      'hapwork.ai',
    ],
    local: ['Fonema'],
    quiz: {
      q: 'After someone adds their number to Mexico’s REPEP, how long do companies have to stop advertising calls?',
      options: ['24 hours', '30 days', '6 months'],
      answer: 1,
      why: 'Companies must stop within 30 days of the registration.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Mexico?',
        a: 'We found no ban on AI voice calls. You must not make advertising calls to numbers on REPEP (or REUS for financial services), and the data law asks for specific consent before personal data is used for advertising. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Mexico?',
        a: 'Yes, two. REPEP, run by Profeco, covers advertising calls in general. REUS, run by Condusef, covers banks, insurers and pension funds.',
      },
    ],
  },
  {
    slug: 'colombia',
    name: 'Colombia',
    inName: 'in Colombia',
    region: 'Latin America',
    gdp: 8562,
    growth: 2.6,
    pop: 53.4,
    answer:
      'Yes, inside set hours and after a register check. Colombia’s Ley 2300 de 2023, known as “Dejen de Fregar” (roughly, “stop pestering”), limits the hours and channels companies may use to contact people, with nothing on Sundays or public holidays. Since April 2024 the Registro de Números Excluidos lets people opt out of commercial calls, SMS, app messages and email one channel at a time. Spanish is in Tough Tongue AI’s realtime list.',
    trap: {
      title: 'The opt-out is per channel',
      body: 'Someone can block calls but keep WhatsApp, or the reverse. A single “do not contact” flag in your CRM loses that detail, and either blocks too much or too little.',
    },
    consent: 'Set contact hours; opt-out register',
    register: 'Registro de Números Excluidos (CRC)',
    watchdogs: 'CRC (telecom), SIC (data and consumer)',
    rules: [
      {
        title: 'Ley 2300: hours and channels are limited',
        body: 'In force since 10 October 2023. It sets the hours companies and collectors may contact people on weekdays and Saturdays, and allows none on Sundays or public holidays. Read Article 3 for the exact windows before you schedule a campaign.',
        tone: 'sun',
        src: [
          {
            label: 'Función Pública, text of Ley 2300 de 2023',
            url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=213990',
          },
        ],
      },
      {
        title: 'A register with a switch for each channel',
        body: 'From 10 April 2024 people can sign up to the Registro de Números Excluidos to stop commercial or advertising calls, SMS, app messages and email, choosing channel by channel.',
        tone: 'blue',
        src: [
          {
            label: 'MinTIC, the register opens on 10 April',
            url: 'https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/337870:A-partir-del-10-de-abril-los-colombianos-podran-inscribirse-para-evitar-la-recepcion-de-llamadas-y-mensajes-comerciales-o-publicitarios',
          },
        ],
      },
      {
        title: 'The regulator answers questions on the hours rule',
        body: 'The CRC has published its reading of how the contact rules apply. Useful when your case is not the obvious one.',
        tone: 'leaf',
        src: [
          {
            label: 'CRC concept on Ley 2300 (PDF)',
            url: 'https://www.crcom.gov.co/sites/default/files/normatividad/2024537299.pdf',
          },
        ],
      },
    ],
    langs: [
      { name: 'Spanish', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'Colombian Spanish is formal by default (usted is common even among friends in Bogotá). Ask for a Colombian sample and set the register in the agent’s instructions.',
    steps: [
      {
        title: 'Lock the dialler to the Ley 2300 hours',
        body: 'Load Colombia’s public holidays too; there are many, and several move to Mondays.',
      },
      {
        title: 'Scrub against the RNE per channel',
        body: 'Store call, SMS, app and email opt-outs as four fields.',
      },
      {
        title: 'Count contacts across channels',
        body: 'The law is about how often and by which channel you reach one person, so the call and the WhatsApp message are one plan.',
      },
      {
        title: 'Use usted',
        body: 'The safe default for a first call.',
      },
    ],
    seen: [
      'echo.blutec.ai',
      '1980tic.cloud',
      'meteor.com.co',
      'autocalls.ai',
      'contactship.ai',
      'dapta.ai',
      'fonio.ai',
      'famulor.io',
    ],
    local: ['Dapta', 'Meteor', 'Contactship'],
    quiz: {
      q: 'In Colombia’s Registro de Números Excluidos, a person opts out…',
      options: [
        'Of everything at once',
        'Channel by channel: calls, SMS, apps, email',
        'Only from bank calls',
      ],
      answer: 1,
      why: 'The register lets people choose which channels to block.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Colombia?',
        a: 'We found no ban on AI voice calls. Ley 2300 de 2023 limits the hours and channels for contacting people, with none on Sundays or public holidays, and numbers in the Registro de Números Excluidos must not get commercial calls. The data law, Ley 1581 de 2012, also applies. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Colombia?',
        a: 'Yes. The Registro de Números Excluidos, run by the CRC, has been open since 10 April 2024 and works channel by channel.',
      },
    ],
  },
  {
    slug: 'turkey',
    name: 'Turkey',
    inName: 'in Turkey',
    region: 'Europe and West Asia',
    gdp: 18599,
    growth: 3.6,
    pop: 85.9,
    answer:
      'Yes, if the consent is in the national registry. Turkey treats phone calls, call centres and auto-diallers as “commercial electronic messages” that need prior consent under Law No. 6563. That consent has to be recorded in İYS, the national message management system, and the rule reaches companies abroad that contact people in Turkey. Turkish is in Tough Tongue AI’s realtime list.',
    trap: {
      title: 'Consent in your CRM is not enough',
      body: 'Turkey is unusual: the state runs the consent database. A “yes” that lives only in your own system does not count until it is in İYS, where the person can also withdraw it.',
    },
    consent: 'Prior consent, recorded in İYS',
    register: 'İYS (national consent registry)',
    watchdogs: 'Ministry of Trade (commercial messages), KVKK (data)',
    rules: [
      {
        title: 'Calls are “commercial electronic messages”',
        body: 'Law No. 6563 has applied since 1 May 2015. Commercial messages, which include telephone calls, call centres and auto-diallers, need the recipient’s prior consent.',
        tone: 'sun',
        src: [
          {
            label: 'Gün + Partners, direct marketing in Turkey',
            url: 'https://gun.av.tr/insights/updates/direct-marketing-2020-in-turkey',
          },
        ],
      },
      {
        title: 'İYS: the state keeps the consent list',
        body: 'Senders register with İYS and record each consent there for SMS, email and voice. It applies to companies abroad that message people in Turkey.',
        tone: 'blue',
        src: [
          {
            label: 'DataGuidance, commercial electronic message management',
            url: 'https://www.dataguidance.com/opinion/turkey-commercial-electronic-message-management',
          },
          {
            label: 'İleti Merkezi, İYS guide',
            url: 'https://www.iletimerkezi.com/en/docs/guides/iys-rehberi',
          },
        ],
      },
      {
        title: 'The data law was amended in 2024',
        body: 'Law No. 6698 (KVKK) covers the personal data behind every call. Its 2024 amendments changed the rules for sending data abroad, which matters when your AI platform is hosted outside Turkey.',
        tone: 'leaf',
        src: [
          {
            label: 'Chambers, TMT 2026: Turkey',
            url: 'https://practiceguides.chambers.com/practice-guides/tmt-2026/turkey',
          },
        ],
      },
    ],
    langs: [
      { name: 'Turkish', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'Arabic', status: 'live' },
      { name: 'Russian', status: 'live' },
    ],
    langNote:
      'Turkish is covered. Arabic and Russian are in the table because tourism, property and clinics in Turkey sell to those speakers.',
    steps: [
      {
        title: 'Register with İYS',
        body: 'Before the first call. Usually through a local integrator.',
      },
      {
        title: 'Sync consent both ways',
        body: 'People withdraw consent in İYS; your dialler has to see that the same day.',
      },
      {
        title: 'Ask where call data is stored',
        body: 'The KVKK transfer rules apply if recordings leave Turkey.',
      },
      {
        title: 'Start with inbound and service calls',
        body: 'Answering a call or confirming an order is not a marketing message.',
      },
    ],
    seen: [
      'callingai.app',
      'assistflow.ai',
      'azcsoftware.com',
      'siriusaitech.com',
      'kipps.ai',
      'f6s.com',
      'voicegenie.ai',
    ],
    local: ['CallingAI', 'AssistFlow', 'Sirius AI'],
    quiz: {
      q: 'Where must consent for a commercial call in Turkey be recorded?',
      options: ['Only in your CRM', 'In İYS, the national registry', 'With the phone carrier'],
      answer: 1,
      why: 'Senders record consent in İYS (İleti Yönetim Sistemi), and people can withdraw it there.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Turkey?',
        a: 'We found no ban on AI voice calls. Law No. 6563 requires prior consent for commercial electronic messages, which include telephone calls and auto-diallers, and the consent must be recorded in İYS. A true cold sales call to a consumer does not fit that. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Turkey?',
        a: 'Turkey works the other way round: İYS is a national list of who has said yes. If a number has no consent recorded there for your brand, you should not send it a commercial call.',
      },
    ],
  },
  {
    slug: 'nigeria',
    name: 'Nigeria',
    inName: 'in Nigeria',
    region: 'Africa',
    gdp: 1224,
    growth: 4.0,
    pop: 237.5,
    answer:
      'Yes, with consent and a check for Do-Not-Disturb. The telecom regulator NCC made every mobile operator run a Do-Not-Disturb service on short code 2442, and has publicly said that telemarketing to subscribers without consent is a privacy violation. The Nigeria Data Protection Act 2023 adds a data regulator, the NDPC. With 237.5 million people, Nigeria is the largest market on this list by population, and English calls are covered by Tough Tongue AI’s realtime list.',
    trap: {
      title: 'Do-Not-Disturb can be partial',
      body: 'A subscriber can block everything, or only some categories such as real estate or health. Ask your carrier how category blocks are applied to voice campaigns before you assume a number is open.',
    },
    consent: 'Consent; Do-Not-Disturb on 2442',
    register: 'DND service on short code 2442 (per operator)',
    watchdogs: 'NCC (telecom), NDPC (data)',
    rules: [
      {
        title: 'Do-Not-Disturb on 2442',
        body: 'Texting STOP to 2442 blocks unsolicited messages and calls. Subscribers can instead block chosen categories, for example 2 for real estate, 3 for education, 4 for health.',
        tone: 'sun',
        src: [
          {
            label: 'NCC consumer portal, the DND service',
            url: 'https://consumer.ncc.gov.ng/articles/111-do-not-disturb-dnd-service-in-nigeria',
          },
          {
            label: 'NCC, rules on unsolicited calls and SMS',
            url: 'https://consumer.ncc.gov.ng/articles/33-rules-on-unsolicited-calls-and-sms',
          },
        ],
      },
      {
        title: 'The regulator calls consent-less telemarketing a violation',
        body: 'An NCC public notice says using subscribers’ numbers for telemarketing without consent breaches their privacy, and asks people to report it on the toll-free line 622.',
        tone: 'blue',
        src: [
          {
            label: 'NCC public notice',
            url: 'https://www.ncc.gov.ng/media-center/public-notices/unauthorised-use-telecom-subscribers-phone-numbers-and-other-personal',
          },
        ],
      },
      {
        title: 'A number given for one purpose is not yours for marketing',
        body: 'The Nigeria Data Protection Act was signed on 12 June 2023. A Federal High Court case drew a line between using a customer’s number for the service they signed up for and using it later for direct marketing.',
        tone: 'leaf',
        src: [
          {
            label: 'The Nigeria Lawyer, consent and direct marketing',
            url: 'https://thenigerialawyer.com/data-protection-consent-and-direct-marketing-in-nigeria-legal-implications-of-sharing-members-telephone-numbers-with-telecommunications-companies-for-promotional-purposes/',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Hausa', status: 'none' },
      { name: 'Yoruba', status: 'none' },
      { name: 'Igbo', status: 'none' },
      { name: 'Nigerian Pidgin', status: 'none' },
    ],
    langNote:
      'English is the language of business and is covered. Hausa, Yoruba, Igbo and Pidgin are not on the list, so an AI agent here is an English agent; test how it handles Nigerian accents in the demo.',
    steps: [
      {
        title: 'Ask your carrier how DND is enforced on voice',
        body: 'Full and partial blocks both exist.',
      },
      {
        title: 'Get marketing consent separately',
        body: 'A number collected for delivery updates is not a marketing lead.',
      },
      {
        title: 'Show a real caller ID',
        body: 'A number people can call back, registered to your company.',
      },
      {
        title: 'Test with Nigerian English speakers',
        body: 'Run ten real conversations before launch and read the transcripts.',
      },
    ],
    seen: [
      'icallify.com',
      'theaihub.ng',
      'howwemadeitinafrica.com',
      'obeks.com.ng',
      'callsavvy.com',
      'krosai.com',
      'ensun.io',
      'equalyz.ai',
    ],
    local: ['KrosAI', 'CallSavvy', 'EqualyzAI'],
    quiz: {
      q: 'In Nigeria, what does texting STOP to 2442 do?',
      options: [
        'Cancels your data plan',
        'Turns on full Do-Not-Disturb for unsolicited messages and calls',
        'Reports a scam number',
      ],
      answer: 1,
      why: '2442 is the Do-Not-Disturb short code the NCC told every mobile operator to run.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Nigeria?',
        a: 'We found no ban on AI voice calls. The NCC says telemarketing to subscribers without consent is a privacy violation, subscribers can turn on Do-Not-Disturb on 2442, and the Nigeria Data Protection Act 2023 separates the purpose a number was given for from later marketing. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Nigeria?',
        a: 'In effect, yes: the Do-Not-Disturb service on short code 2442, run by each mobile operator on the NCC’s instruction. It can be full or by category.',
      },
    ],
  },
  {
    slug: 'kenya',
    name: 'Kenya',
    inName: 'in Kenya',
    region: 'Africa',
    gdp: 2363,
    growth: 4.6,
    pop: 57.5,
    answer:
      'Yes, when three conditions are met. Under Kenya’s Data Protection Act 2019 and its 2021 regulations, you may use someone’s details for direct marketing when you collected the data from them, told them marketing was a purpose, and they consented, and every message must offer a way out. The Office of the Data Protection Commissioner enforces this. English calls are covered by Tough Tongue AI’s realtime list; Swahili is not on it.',
    trap: {
      title: '“Collected from the person” rules out scraped lists',
      body: 'The first condition is that the data came from the person. A scraped or bought list fails before you reach the question of consent.',
    },
    consent: 'Consent plus opt-out in every message',
    register: 'None found',
    watchdogs: 'ODPC (data), Communications Authority (telecom)',
    rules: [
      {
        title: 'Three conditions for direct marketing',
        body: 'You collected the data from the person, you told them marketing is a purpose, and they consented. And you must offer an opt-out.',
        tone: 'sun',
        src: [
          {
            label: 'PwC Kenya, data privacy and direct marketing',
            url: 'https://www.pwc.com/ke/en/blog/data-privacy-day.html',
          },
        ],
      },
      {
        title: 'The regulations spell out the opt-out',
        body: 'Part III of the Data Protection (General) Regulations 2021, which began on 14 January 2022, restricts commercial use of personal data. Regulation 15 lists when it is permitted and regulation 16 lists what an opt-out must have.',
        tone: 'blue',
        src: [
          {
            label: 'Kenya Law, Legal Notice 263 of 2021',
            url: 'https://new.kenyalaw.org/akn/ke/act/ln/2021/263',
          },
        ],
      },
      {
        title: 'A data law since 2019, with its own commissioner',
        body: 'The Data Protection Act (No. 24 of 2019) came into force on 25 November 2019 and is enforced by the Office of the Data Protection Commissioner.',
        tone: 'leaf',
        src: [
          {
            label: 'DLA Piper, Data protection laws: Kenya',
            url: 'https://www.dlapiperdataprotection.com/index.html?t=law&c=KE',
          },
        ],
      },
      {
        title: 'Telecom consumer rules add to it',
        body: 'The Kenya Information and Communications (Consumer Protection) Regulations 2010 carry their own consent and opt-out rules for messages over telecom networks.',
        tone: 'white',
        src: [
          { label: 'CIPIT, Strathmore University', url: 'https://cipit.strathmore.edu/?p=4803' },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Swahili', status: 'none' },
    ],
    langNote:
      'English works for banking, SaaS and B2B. Many consumer conversations mix English and Swahili; hear how the agent copes with that mix before a consumer launch.',
    steps: [
      {
        title: 'Keep only numbers you collected yourself',
        body: 'It is the first of the three conditions.',
      },
      {
        title: 'Say “marketing” at the point of collection',
        body: 'The person has to be told it is a purpose.',
      },
      {
        title: 'Build the opt-out to regulation 16',
        body: 'Read the list of features; it is short.',
      },
      {
        title: 'Check whether you must register with the ODPC',
        body: 'Many data controllers and processors must.',
      },
    ],
    seen: [
      'helloduty.com',
      'zynco.africa',
      'echo.blutec.ai',
      'sautikit.com',
      'autocalls.ai',
      'icallify.com',
      'callcentre.co.ke',
      'mikaka.io',
    ],
    local: ['HelloDuty', 'Zynco', 'Sautikit', 'Mikaka'],
    quiz: {
      q: 'Which of these is NOT one of Kenya’s conditions for direct marketing?',
      options: [
        'You collected the data from the person',
        'You told them marketing is a purpose',
        'They consented',
        'They are an existing paying customer',
      ],
      answer: 3,
      why: 'The conditions are about where the data came from, notice and consent, plus an opt-out. Being a paying customer is not on the list.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Kenya?',
        a: 'We found no ban on AI voice calls. Direct marketing is allowed where you collected the data from the person, told them marketing is a purpose and they consented, with an opt-out, under the Data Protection Act 2019 and the 2021 regulations. A bought list does not meet that. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Kenya?',
        a: 'We did not find a public national register on 10 Dec 2026. The opt-out you must offer in every message is the control.',
      },
    ],
  },
]

/** Core 17 (first batch) plus the later batches in callingMore.ts. */
export const MARKETS: Market[] = [...CORE, ...MORE]

export const MARKET_BY_SLUG: Record<string, Market> = Object.fromEntries(
  MARKETS.map((m) => [m.slug, m])
)

export const REGIONS: Region[] = [
  'Gulf',
  'South-East Asia',
  'East Asia',
  'Latin America',
  'Middle East and North Africa',
  'Europe and West Asia',
  'Europe',
  'South Asia',
  'Central Asia',
  'Africa',
  'Oceania',
]

export const marketPath = (slug: string) => `/ai-calling/${slug}`

/** Which of the country's languages the realtime list covers, as a sentence. */
export function langSummary(m: Market): string {
  const live = m.langs.filter((l) => l.status === 'live').map((l) => l.name)
  const listen = m.langs.filter((l) => l.status === 'listen').map((l) => l.name)
  const none = m.langs.filter((l) => l.status === 'none').map((l) => l.name)
  const parts = [`Realtime voice: ${live.join(', ')}.`]
  if (listen.length) parts.push(`Speech recognition only: ${listen.join(', ')}.`)
  if (none.length) parts.push(`Not listed: ${none.join(', ')}.`)
  return parts.join(' ')
}

/** Regional posts we already have; the hub links them so nothing is duplicated. */
export const OTHER_GUIDES: { label: string; href: string }[] = [
  {
    label: 'UAE and Dubai',
    href: '/blog/ai-calling-regulations-dubai-uae-cabinet-resolution-56-2026',
  },
  {
    label: 'Singapore and South-East Asia',
    href: '/blog/top-ai-calling-platforms-singapore-sea-businesses-2026',
  },
  { label: 'Australia', href: '/blog/ai-calling-regulations-australia-acma-dncr-2026' },
  { label: 'South Africa', href: '/blog/best-ai-calling-voice-agents-south-africa-2026' },
  { label: 'Canada', href: '/blog/best-ai-calling-software-canada-compliance-pipeda-2026' },
  { label: 'Germany', href: '/blog/ai-calling-in-germany-gdpr-compliance-local-language-2026' },
  { label: 'UK and Europe', href: '/blog/best-ai-voice-calling-uk-europe-2026' },
  { label: 'India', href: '/blog/ai-calling-india-dpdp-trai-dlt-compliance-complete-guide-2026' },
]

/** True when the country has a register (do-not-call, block list or consent registry) to check. */
export const hasRegister = (m: Market) => !/^(None|No national)/.test(m.register)
