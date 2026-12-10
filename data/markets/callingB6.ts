// Batch 7 of AI calling countries, researched 10 Dec 2026: Bangladesh, Sri Lanka, Ghana, Uganda.
import type { Market } from './aiCalling'

export const B6: Market[] = [
  {
    slug: 'bangladesh',
    name: 'Bangladesh',
    inName: 'in Bangladesh',
    region: 'South Asia',
    gdp: 2597,
    growth: 3.5,
    pop: 175.7,
    answer:
      'Yes, and the rulebook is being written now. Bangladesh’s government approved a Personal Data Protection Ordinance in 2025 that makes explicit consent the basis for processing personal data. Until now the visible rules came from the telecom regulator BTRC and were aimed at mobile operators: a Do Not Disturb service for promotional messages and a cap of three promotional SMS a day, which it has fined operators for breaking. Bengali is in Tough Tongue AI’s realtime list.',
    trap: {
      title: 'The Do Not Disturb codes are per operator',
      body: 'There is no single national list to download. Each operator has its own code, and the service was built to stop the operators’ own promotions. Do not assume a number is fair game because you found no register; plan around explicit consent under the new ordinance.',
    },
    consent: 'Explicit consent under the 2025 data ordinance',
    register: 'Operator Do Not Disturb service (promotional messages)',
    watchdogs: 'BTRC (telecom), National Data Governance Authority (planned)',
    rules: [
      {
        title: 'A data protection ordinance was approved in 2025',
        body: 'The Personal Data Protection Ordinance 2025 has 57 sections, treats personal data as belonging to the individual, and requires the data subject’s explicit consent for processing. A companion ordinance sets up a National Data Governance Authority to enforce it.',
        tone: 'sun',
        src: [
          {
            label: 'Dhaka Tribune, government approves the ordinance',
            url: 'https://www.dhakatribune.com/amp/bangladesh/393590/bangladesh-government-approves-personal-data',
          },
          {
            label: 'The Daily Star, key takeaways',
            url: 'https://www.thedailystar.net/tech-startup/news/bangladeshs-personal-data-protection-ordinance-2025-key-takeaways-4015401',
          },
        ],
      },
      {
        title: 'Do Not Disturb, by operator code',
        body: 'BTRC told users to activate Do Not Disturb to stop promotional messages: *121*1101# on Grameenphone, *121*8*6# on Banglalink and *7# on Robi and Airtel.',
        tone: 'blue',
        src: [
          {
            label: 'Banglanews24, BTRC introduces DND service',
            url: 'https://www.banglanews24.com/english/technology/news/bd/89401.details',
          },
        ],
      },
      {
        title: 'The regulator fines over promotional volume',
        body: 'BTRC fined Grameenphone, Robi and Banglalink Tk 5 lakh each for sending more than three promotional SMS a day, after warnings. It shows the regulator acts on complaints about unwanted promotion.',
        tone: 'leaf',
        src: [
          {
            label: 'Views Bangladesh, operators fined Tk 15 lakh',
            url: 'https://viewsbangladesh.com/grameenphone-robi-banglalink-fined-tk-15-lakh',
          },
        ],
      },
    ],
    langs: [
      { name: 'Bengali', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'Bengali is covered. Ask for a Bangladeshi (Dhaka) sample, since the accent and some vocabulary differ from West Bengal.',
    steps: [
      {
        title: 'Collect explicit consent for calls',
        body: 'It is the basis the new ordinance expects.',
      },
      {
        title: 'Keep volume modest',
        body: 'The regulator’s fines so far have been about frequency.',
      },
      {
        title: 'Ask your operator about Do Not Disturb and voice',
        body: 'How it treats business callers varies.',
      },
      {
        title: 'Run the agent in Bengali',
        body: 'With English for business customers who prefer it.',
      },
    ],
    seen: [
      'sworborno.com',
      'bulksmsdhaka.com',
      'autocalls.ai',
      'faraitltd.com',
      'todvob.com',
      'selorax.io',
      'talkify.com.bd',
    ],
    local: ['Sworborno', 'Talkify', 'Todvob'],
    quiz: {
      q: 'What does Bangladesh’s 2025 Personal Data Protection Ordinance require before personal data is processed?',
      options: ['Nothing', 'The data subject’s explicit consent', 'A BTRC licence'],
      answer: 1,
      why: 'Processing personal data requires the explicit consent of the data subject under the ordinance.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Bangladesh?',
        a: 'We found no ban on AI voice calls and no rule aimed specifically at third-party voice telemarketing in the sources we read. The Personal Data Protection Ordinance 2025 makes explicit consent the basis for processing personal data, and BTRC acts on unwanted promotion by operators. Take local advice; this is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Bangladesh?',
        a: 'There is a Do Not Disturb service for promotional messages, switched on with a code on each operator. We did not find a national do-not-call register for voice calls on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'sri-lanka',
    name: 'Sri Lanka',
    inName: 'in Sri Lanka',
    region: 'South Asia',
    gdp: 5002,
    growth: 5.0,
    pop: 21.8,
    answer:
      'Yes, with consent. Sri Lanka was the first country in South Asia to pass a full data protection law, the Personal Data Protection Act No. 9 of 2022, amended in 2025. Its Part IV says controllers may send marketing messages only with the person’s consent and a clear way to opt out. That part was given a later start date than the rest of the Act, so check with the Data Protection Authority whether it is in force when you launch. Sinhala is not on Tough Tongue AI’s list yet; Tamil and English are.',
    trap: {
      title: 'The marketing part has its own start date',
      body: 'The Act came in stages. Different sources give different dates for Part IV on marketing messages. Build to the consent rule now, and confirm the status with the Authority instead of relying on an old article.',
    },
    consent: 'Consent for marketing messages (Part IV)',
    register: 'None found',
    watchdogs: 'Data Protection Authority of Sri Lanka, TRCSL (telecom)',
    rules: [
      {
        title: 'Marketing messages only with consent',
        body: 'Under Part IV of the Act, controllers may send solicited messages or advertising only with the data subject’s consent, and must give a clear way to opt out.',
        tone: 'sun',
        src: [
          {
            label: 'WilmerHale, Sri Lanka passes comprehensive privacy law',
            url: 'https://www.wilmerhale.com/en/insights/blogs/wilmerhale-privacy-and-cybersecurity-law/20220330-sri-lanka-becomes-the-first-south-asian-country-to-pass-comprehensive-privacy-legislation',
          },
          { label: 'Digital Watch, the PDPA', url: 'https://dig.watch/?p=201877' },
        ],
      },
      {
        title: 'A staged law: check Part IV’s status',
        body: 'DLA Piper gives 18 March 2026 as the latest date for Part IV to come into operation. The Authority’s own circular said the date would be declared after 18 March 2025. Confirm before launch.',
        tone: 'blue',
        src: [
          {
            label: 'DLA Piper, Data protection laws: Sri Lanka',
            url: 'https://www.dlapiperdataprotection.com/?c=LK&t=law',
          },
          {
            label: 'Data Protection Authority, Circular 01/2024 (PDF)',
            url: 'https://dpa.gov.lk/guid/DPA%20Circular%2001-2024%20English%20-%2013%20Sep2024.pdf',
          },
        ],
      },
      {
        title: 'A regulator since 2023, an amendment in 2025',
        body: 'The Data Protection Authority was established in August 2023. The Act was amended by Act No. 22 of 2025.',
        tone: 'leaf',
        src: [{ label: 'Data Protection Authority, Sri Lanka', url: 'https://dpa.gov.lk/' }],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Tamil', status: 'live' },
      { name: 'Sinhala', status: 'none' },
    ],
    langNote:
      'Sinhala, the majority language, is the gap. English and Tamil calls are covered, which suits banks, export businesses and the north and east.',
    steps: [
      { title: 'Get consent for marketing calls', body: 'And record it per number.' },
      { title: 'Add a spoken opt-out', body: 'The Act asks for a clear one.' },
      { title: 'Confirm Part IV’s status with the Authority', body: 'Before the first campaign.' },
      { title: 'Start with English and Tamil segments', body: 'Covered today.' },
    ],
    seen: [
      'safenetcreations.com',
      'autocalls.ai',
      'thinnest.ai',
      'taskforceai.tech',
      'inforwaves.com',
      'echo.blutec.ai',
      'topcalls.ai',
    ],
    local: ['TaskForce AI'],
    quiz: {
      q: 'Which was the first South Asian country to pass a comprehensive data protection law?',
      options: ['India', 'Sri Lanka', 'Bangladesh'],
      answer: 1,
      why: 'Sri Lanka enacted the Personal Data Protection Act No. 9 of 2022 in March 2022.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Sri Lanka?',
        a: 'We found no ban on AI voice calls. Part IV of the Personal Data Protection Act No. 9 of 2022 allows marketing messages only with consent and an opt-out; its commencement was staged, so confirm its status with the Data Protection Authority. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Sri Lanka?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'ghana',
    name: 'Ghana',
    inName: 'in Ghana',
    region: 'Africa',
    gdp: 3257,
    growth: 6.0,
    pop: 35.1,
    answer:
      'Only with prior written consent. Three Ghanaian laws say the same thing. Section 40 of the Data Protection Act 2012 requires the person’s prior written consent before their data is used for direct marketing. The Electronic Transactions Act 2008 prohibits unsolicited electronic communications to consumers without prior consent, with fines or prison. And the Electronic Communications Regulations 2011 require the subscriber’s consent for direct marketing by email, text or call.',
    trap: {
      title: 'Consent has to be written',
      body: 'A verbal “okay” on a first call does not meet section 40. Get the consent in writing, on a form or a message, before the AI agent dials.',
    },
    consent: 'Prior written consent',
    register: 'None found',
    watchdogs: 'Data Protection Commission, National Communications Authority',
    rules: [
      {
        title: 'Section 40: prior written consent for direct marketing',
        body: 'The Data Protection Act prohibits a data controller from providing, using or obtaining information about a person for direct marketing without that person’s prior written consent.',
        tone: 'sun',
        src: [
          {
            label: 'Lex Mundi, data privacy guide: Ghana',
            url: 'https://www.lexmundi.com/guides/data-privacy-guide/jurisdictions/africa/ghana',
          },
        ],
      },
      {
        title: 'Calls are named in the telecom regulations',
        body: 'The Electronic Communications Regulations 2011 (L.I. 1991) say anyone who wants to send unsolicited direct marketing by email, text message or a call must first obtain the subscriber’s consent.',
        tone: 'blue',
        src: [
          {
            label: 'Chambers, Advertising & Marketing 2025: Ghana',
            url: 'https://gpg-pdf.chambers.com/Advertising-and-Marketing-2025/161/',
          },
        ],
      },
      {
        title: 'Fines or prison under the Electronic Transactions Act',
        body: 'Section 50 prohibits unsolicited electronic communication to consumers without prior consent. A sender is liable to a fine of up to 5,000 penalty units or a prison term.',
        tone: 'leaf',
        src: [
          {
            label: 'Chambers, Advertising & Marketing 2025: Ghana',
            url: 'https://gpg-pdf.chambers.com/Advertising-and-Marketing-2025/161/',
          },
        ],
      },
      {
        title: 'Service messages are different',
        body: 'Billing information, receipts, tariff changes and network notices to your own customers do not need prior consent. Promotional messages do.',
        tone: 'white',
        src: [
          {
            label: 'Bentsi-Enchill, Letsa & Ankomah, direct marketing and privacy',
            url: 'https://www.mondaq.com/privacy-protection/1818138/direct-marketing-and-privacy',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Twi', status: 'none' },
      { name: 'Ga', status: 'none' },
    ],
    langNote:
      'English is the official language and covers business calls. Twi and Ga are not on the list, so test how the agent copes with Ghanaian English and code-switching.',
    steps: [
      { title: 'Register with the Data Protection Commission', body: 'Data controllers must.' },
      { title: 'Collect written consent', body: 'A signed form or a message the person sends.' },
      {
        title: 'Split service calls from promotional ones',
        body: 'Only the second needs the consent.',
      },
      { title: 'Stop on request', body: 'A consumer can ask you to stop at any time.' },
    ],
    seen: [
      'autocalls.ai',
      'helloduty.com',
      'arkesel.com',
      'useresolv.com',
      'edesy.in',
      'cloudone-ai.com',
      'famulor.io',
    ],
    local: ['Arkesel', 'Resolv'],
    quiz: {
      q: 'What kind of consent does Ghana’s Data Protection Act require for direct marketing?',
      options: ['Implied', 'Verbal', 'Prior written'],
      answer: 2,
      why: 'Section 40 requires the prior written consent of the data subject.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Ghana?',
        a: 'Not without prior consent. The Data Protection Act requires prior written consent for direct marketing, and the Electronic Communications Regulations require the subscriber’s consent for direct marketing calls. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Ghana?',
        a: 'We did not find a public national register on 10 Dec 2026. The system is opt-in.',
      },
    ],
  },
  {
    slug: 'uganda',
    name: 'Uganda',
    inName: 'in Uganda',
    region: 'Africa',
    gdp: 1206,
    growth: 6.3,
    pop: 51.4,
    answer:
      'Yes, with consent and registration. Uganda’s Data Protection and Privacy Act 2019 says a person shall not collect or process personal data without the prior consent of the data subject, and section 26 gives everyone the right to stop their data being used for direct marketing. Organisations that collect or process personal data must register with the Personal Data Protection Office. The Act also reaches organisations outside Uganda that handle Ugandan citizens’ data.',
    trap: {
      title: 'Register before you process',
      body: 'The data office keeps a register of everyone collecting or processing personal data. A foreign AI calling vendor and its Ugandan client can both be on the hook if neither is registered.',
    },
    consent: 'Prior consent; right to stop direct marketing',
    register: 'None found',
    watchdogs: 'Personal Data Protection Office (under NITA-U), UCC (telecom)',
    rules: [
      {
        title: 'Prior consent to collect or process',
        body: 'Section 7 of the Act gives the data subject the right to consent: a person shall not collect or process personal data without prior consent, subject to the Act’s exceptions.',
        tone: 'sun',
        src: [
          {
            label: 'Angualia Busiku & Co, what you need to know',
            url: 'https://www.mondaq.com/privacy-protection/926740/data-protection-and-privacy-act-2019-what-you-need-to-know',
          },
        ],
      },
      {
        title: 'A right to stop direct marketing',
        body: 'Section 26 is headed “Right to prevent processing of personal data for direct marketing”. A person can require you to stop, and can complain to the Authority.',
        tone: 'blue',
        src: [
          {
            label: 'ULII, Data Protection and Privacy Act',
            url: 'https://www.ulii.org/akn/ug/act/2019/9',
          },
          {
            label: 'PwC Uganda legal alert (PDF)',
            url: 'https://pwc.com/ug/en/assets/pdf/legal-alert-data-protection-and-privacy-act.pdf',
          },
        ],
      },
      {
        title: 'Register with the Personal Data Protection Office',
        body: 'The office, operational since August 2021 under NITA-U, registers every person, institution or public body collecting or processing personal data. The Regulations took effect on 12 March 2021.',
        tone: 'leaf',
        src: [
          {
            label: 'RSM Uganda, data protection overview',
            url: 'https://www.rsm.global/uganda/node/78',
          },
          {
            label: 'DLA Piper, Data protection laws: Uganda',
            url: 'https://www.dlapiperdataprotection.com/index.html?t=law&c=UG',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Luganda', status: 'none' },
      { name: 'Swahili', status: 'none' },
    ],
    langNote:
      'English is the official language and covers business calls. Luganda and Swahili are not on the list.',
    steps: [
      { title: 'Register with the PDPO', body: 'You and your processor.' },
      { title: 'Get prior consent', body: 'And keep the record.' },
      { title: 'Honour “stop” at once', body: 'Section 26 gives people that right.' },
      {
        title: 'Check where call data is stored',
        body: 'Section 19 sets conditions for processing outside Uganda.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Which body registers organisations that process personal data in Uganda?',
      options: ['The Personal Data Protection Office', 'The central bank', 'The police'],
      answer: 0,
      why: 'The PDPO, under NITA-U, keeps the data protection register.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Uganda?',
        a: 'We found no ban on AI voice calls. The Data Protection and Privacy Act 2019 requires prior consent to collect or process personal data, gives people the right to stop direct marketing, and requires registration with the Personal Data Protection Office. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Uganda?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
]
