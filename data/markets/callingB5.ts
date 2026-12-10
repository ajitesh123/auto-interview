// Batch 6 of AI calling countries, researched 10 Dec 2026: Egypt, Israel, Morocco, Jordan.
import type { Market } from './aiCalling'

const R = 'Middle East and North Africa' as const

export const B5: Market[] = [
  {
    slug: 'egypt',
    name: 'Egypt',
    inName: 'in Egypt',
    region: R,
    gdp: 3086,
    growth: 4.4,
    pop: 118.4,
    answer:
      'Yes, with prior consent and, now, a permit. Egypt’s Personal Data Protection Law (No. 151 of 2020) only became fully operational when its Executive Regulations were issued on 1 November 2025, starting a one-year compliance period. Direct electronic marketing needs the person’s prior consent, must name the sender and the purpose, and requires a separate licence or permit from the Personal Data Protection Centre. Consent has to be available in Arabic and kept in a register.',
    trap: {
      title: 'Marketing itself needs a permit',
      body: 'In most countries you need consent from the person. In Egypt you also need permission from the regulator: direct electronic marketing is a licensed activity, separate from the general licence to process data.',
    },
    consent: 'Prior consent plus a PDPC marketing permit',
    register: 'None found; your own consent register is mandatory',
    watchdogs: 'Personal Data Protection Centre (PDPC), NTRA (telecom)',
    rules: [
      {
        title: 'A marketing permit from the regulator',
        body: 'The Executive Regulations (Ministerial Decision 816 of 2025) require a specific licence or permit for direct electronic marketing, separate from general processing authorisations.',
        tone: 'sun',
        src: [
          {
            label: 'Al Tamimi, Egypt issues the Executive Regulations',
            url: 'https://www.tamimi.com/news/from-policy-to-practice-egypt-issues-executive-regulations-of-the-personal-data-protection-law',
          },
          {
            label: 'Clyde & Co, Egypt regulatory update',
            url: 'https://www.clydeco.com/en/insights/2026/01/egypt-regulatory-update-on-data-privacy',
          },
        ],
      },
      {
        title: 'Prior consent, sender named, purpose stated',
        body: 'Article 17 of the law prohibits direct electronic marketing unless the person approved it, the message identifies the sender, and the person can refuse. Article 18 obliges the sender to state the marketing purpose and keep an electronic register proving approval.',
        tone: 'blue',
        src: [
          {
            label: 'Chambers, Data Protection & Privacy 2025: Egypt',
            url: 'https://gpg-pdf.chambers.com/view/158325293/117/',
          },
        ],
      },
      {
        title: 'One year to comply, counted from November 2025',
        body: 'The regulations were issued on 1 November 2025 and started a one-year compliance countdown. They add formal requirements such as Arabic-language consent and heavier record-keeping.',
        tone: 'leaf',
        src: [
          {
            label: 'CMS, one-year compliance countdown begins',
            url: 'https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins',
          },
        ],
      },
      {
        title: 'It reaches companies abroad',
        body: 'The law has extraterritorial reach: foreign entities that process personal data of people located in Egypt may fall within its scope.',
        tone: 'white',
        src: [
          {
            label: 'Kennedys, the compliance countdown has begun',
            url: 'https://www.kennedyslaw.com/en/thought-leadership/article/2026/egypt-s-personal-data-protection-law-the-compliance-countdown-has-begun',
          },
        ],
      },
    ],
    langs: [
      { name: 'Arabic', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'French', status: 'live' },
    ],
    langNote:
      'The list says “Arabic” without naming a dialect. Egyptian Arabic is distinct and widely understood, so ask for an Egyptian sample call in the demo.',
    steps: [
      {
        title: 'Apply for the marketing permit',
        body: 'Ask the PDPC which licence tier your database size falls in.',
      },
      {
        title: 'Write the consent in Arabic',
        body: 'And store it in the electronic register the law requires.',
      },
      { title: 'Name the sender and the purpose on every call', body: 'In the first sentences.' },
      {
        title: 'Check where recordings are stored',
        body: 'Transfers outside Egypt need their own permit.',
      },
    ],
    seen: [
      'olimi.ai',
      'alloo.ai',
      'echo.blutec.ai',
      'autocalls.ai',
      'roddely.com',
      'reachi.ai',
      'voiceinfra.ai',
      'growaxis.net',
      'egyptcrm.com',
    ],
    local: ['Alloo', 'Reachi', 'Olimi'],
    quiz: {
      q: 'Besides the person’s consent, what does direct electronic marketing in Egypt now require?',
      options: [
        'Nothing else',
        'A specific licence or permit from the data regulator',
        'A government-approved script',
      ],
      answer: 1,
      why: 'The 2025 Executive Regulations make direct electronic marketing a separately licensed activity.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Egypt?',
        a: 'We found no ban on AI voice calls. Direct electronic marketing needs the person’s prior consent under Article 17 of Law 151 of 2020 and a specific permit from the Personal Data Protection Centre under the 2025 Executive Regulations. The law defines electronic marketing broadly, so treat marketing calls as covered and take advice. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Egypt?',
        a: 'We did not find a public national register on 10 Dec 2026. The law works through prior consent and a register of approvals that each sender must keep.',
      },
    ],
  },
  {
    slug: 'israel',
    name: 'Israel',
    inName: 'in Israel',
    region: R,
    gdp: 60337,
    growth: 2.9,
    pop: 10.1,
    answer:
      'Yes, after checking the national “Do Not Call Me” registry, and with opt-in if the call is automated. The registry has been in force since 1 January 2023 under Amendment 61 to the Consumer Protection Law, with enforcement from 22 January 2023. Separately, the Communications Law, known as the Spam Law, requires opt-in for advertising by automatic dialling system. Consumer class actions are common. Hebrew is understood by a Tough Tongue AI agent but has no realtime voice yet.',
    trap: {
      title: 'Consent expires after a year',
      body: 'Where a consumer on the registry gives a business consent to telemarketing, that consent stays valid for one year only and can be withdrawn at any time. Old opt-ins have to be renewed.',
    },
    consent: 'Registry check; opt-in for automatic dialling',
    register: 'Do Not Call Me registry (Consumer Protection Authority)',
    watchdogs: 'Consumer Protection and Fair Trade Authority, Privacy Protection Authority',
    rules: [
      {
        title: 'A national registry since 2023',
        body: 'Amendment 61 to the Consumer Protection Law bans dealers from making marketing calls to consumers whose numbers are in the database. It came into force on 1 January 2023 and the Authority began enforcing on 22 January 2023.',
        tone: 'sun',
        src: [
          {
            label: 'M. Firon & Co, the “Don’t Call Me” database',
            url: 'https://www.firon.co.il/news/starting-in-2023-the-dont-call-me-database',
          },
          {
            label: 'EBN, update on the enforcement date',
            url: 'https://www.ebnlaw.co.il/media-center/update-enforcement-date/',
          },
        ],
      },
      {
        title: 'Automatic dialling needs opt-in',
        body: 'The Communications Law sets restrictions on advertising by email, text message, automatic dialling system and fax, built on opt-in consent.',
        tone: 'blue',
        src: [
          {
            label: 'Herzog, establishment of a “Do Not Call Me” database',
            url: 'https://herzoglaw.co.il/en/news-and-insights/establishment-of-a-do-not-call-me-database/',
          },
        ],
      },
      {
        title: 'Narrow exceptions, one-year consent',
        body: 'Calls to registered numbers are allowed in set cases, such as when the consumer asks to be called back or there is an ongoing transaction. Consent given to a business lasts one year.',
        tone: 'leaf',
        src: [
          {
            label: 'Barnea Jaffa Lande, the end of unsolicited telemarketing?',
            url: 'https://barlaw.co.il/practice_areas/regulation/client_updates/is-the-era-of-unsolicited-telemarketing-coming-to-an-end-in-israel/',
          },
          {
            label: 'Pearl Cohen, the registry law',
            url: 'https://www.mondaq.com/unitedstates/dodd-frank-consumer-protection-act/1011158/israeli-knesset-enacts-the-do-not-call-me-registry-law',
          },
        ],
      },
      {
        title: 'Fines and class actions',
        body: 'Marketers who call listed numbers face significant fines, and consumer class actions are common in Israel.',
        tone: 'white',
        src: [
          {
            label: 'IAPP, Israel tightens marketing rules',
            url: 'https://iapp.org/news/a/israel-tightens-marketing-rules-with-a-do-not-call-registry',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Arabic', status: 'live' },
      { name: 'Russian', status: 'live' },
      { name: 'Hebrew', status: 'listen', note: 'The agent can understand it; no realtime voice' },
    ],
    langNote:
      'Hebrew is the gap. English, Arabic and Russian calls are covered, which suits tech, tourism and some consumer segments. Raise Hebrew in the demo if you sell to the general public.',
    steps: [
      { title: 'Scrub against the registry', body: 'Before each campaign.' },
      {
        title: 'Get opt-in for the AI agent',
        body: 'Treat it as an automatic dialling system under the Spam Law.',
      },
      { title: 'Date every consent and renew yearly', body: 'It lapses after a year.' },
      { title: 'Start with English, Arabic or Russian segments', body: 'Covered today.' },
    ],
    seen: [
      'echo.blutec.ai',
      'direnium.com',
      'autocalls.ai',
      'goyappr.com',
      'inverra.co',
      'connectop.co.il',
    ],
    local: [],
    quiz: {
      q: 'How long does a consumer’s telemarketing consent to a business stay valid under Israel’s registry law?',
      options: ['Forever', 'One year', 'Thirty days'],
      answer: 1,
      why: 'Consent remains valid for one year and can be withdrawn at any time.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Israel?',
        a: 'We found no ban on AI voice calls. Calls must not go to numbers in the Do Not Call Me registry, and advertising by automatic dialling system needs opt-in consent under the Communications Law. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Israel?',
        a: 'Yes. The Do Not Call Me registry run by the Consumer Protection and Fair Trade Authority, in force since 1 January 2023.',
      },
      {
        q: 'Can an AI agent speak Hebrew?',
        a: 'On Tough Tongue AI’s public list on 10 Dec 2026, Hebrew is supported for speech recognition only, not as a realtime voice. English, Arabic and Russian are in the realtime list.',
      },
    ],
  },
  {
    slug: 'morocco',
    name: 'Morocco',
    inName: 'in Morocco',
    region: R,
    gdp: 4672,
    growth: 4.6,
    pop: 38.4,
    answer:
      'Only with express prior consent when the call is automated. Article 10 of Morocco’s data law, Law 09-08, prohibits direct marketing by automatic calling machine, fax, email or similar technology to anyone who has not given prior consent. Most processing of personal data must also be declared to the regulator, the CNDP, before it starts. French calls are covered by Tough Tongue AI’s realtime list; Moroccan Arabic (Darija) differs a lot from standard Arabic, so test it.',
    trap: {
      title: 'Declare the processing before the first call',
      body: 'Morocco still runs a prior-declaration system. A calling campaign that uses personal data should be declared to the CNDP first; consent from the customer does not replace that filing.',
    },
    consent: 'Express prior consent for automated direct marketing',
    register: 'None found',
    watchdogs: 'CNDP (data), ANRT (telecom)',
    rules: [
      {
        title: 'Article 10: no automated marketing without consent',
        body: 'Direct marketing by automatic calling machines, fax, email or similar technology that uses the contact details of a person who has not expressed prior consent is prohibited.',
        tone: 'sun',
        src: [
          {
            label: 'DLA Piper, Data protection laws: Morocco',
            url: 'https://www.dlapiperdataprotection.com/?c=MA&t=law',
          },
          {
            label: 'Chambers, Data Protection & Privacy 2025: Morocco',
            url: 'https://practiceguides.chambers.com/practice-guides/data-protection-privacy-2025/morocco',
          },
        ],
      },
      {
        title: 'Declare to the CNDP first',
        body: 'Processing personal data is subject to a prior declaration to the CNDP, or prior authorisation for sensitive categories.',
        tone: 'blue',
        src: [
          {
            label: 'DLA Piper, registration in Morocco',
            url: 'https://www.dlapiperdataprotection.com/?c=MA&t=law',
          },
        ],
      },
      {
        title: 'The regulator has started issuing warnings',
        body: 'In recent months the CNDP has sent warnings to several major data controllers asking them to comply with Law 09-08, and it works with the telecom regulator ANRT on direct marketing.',
        tone: 'leaf',
        src: [
          {
            label: 'Chambers, Data Protection & Privacy 2026: Morocco',
            url: 'https://chambers.com/practice-guides/guides/data-protection-privacy-2026/morocco/law-and-practice',
          },
          {
            label: 'DataGuidance, Morocco',
            url: 'https://www.dataguidance.com/jurisdiction/morocco',
          },
        ],
      },
    ],
    langs: [
      { name: 'French', status: 'live' },
      { name: 'Arabic', status: 'live', note: 'Standard Arabic; Darija is not listed separately' },
      { name: 'English', status: 'live' },
      { name: 'Spanish', status: 'live' },
    ],
    langNote:
      'French works for banks, telecoms and B2B. Everyday Moroccans speak Darija, which is far from standard Arabic, so judge an Arabic sample with a Moroccan colleague before using it with consumers.',
    steps: [
      { title: 'File the CNDP declaration', body: 'Before the campaign starts.' },
      {
        title: 'Collect express consent for calls',
        body: 'Automated marketing without it is prohibited.',
      },
      {
        title: 'Open in French, offer Arabic',
        body: 'French is the safe default for business calls.',
      },
      { title: 'Never hide the sender', body: 'Say who is calling and for which company.' },
    ],
    seen: [
      'sawtia.ma',
      'echo.blutec.ai',
      'hunterbi.com',
      'echo.ma',
      'sotiby.com',
      'callcorex.com',
      'ziwo.io',
    ],
    local: ['Sawtia'],
    quiz: {
      q: 'Under Morocco’s Law 09-08, what does marketing by automatic calling machine need?',
      options: ['Nothing', 'The person’s express prior consent', 'A weekday-only schedule'],
      answer: 1,
      why: 'Article 10 prohibits direct marketing by automated calling machine without prior consent.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Morocco?',
        a: 'Not without prior consent, if the AI agent counts as an automatic calling machine, which is the careful reading. Article 10 of Law 09-08 prohibits such marketing without the person’s express prior consent, and processing must be declared to the CNDP. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Morocco?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'jordan',
    name: 'Jordan',
    inName: 'in Jordan',
    region: R,
    gdp: 5348,
    growth: 2.8,
    pop: 11.5,
    answer:
      'Yes, with prior consent. Jordan’s first data protection law, No. 24 of 2023, took effect on 17 March 2024 and the one-year period to comply ended on 17 March 2025. Article 4 allows processing of personal data only with the person’s prior consent unless the law permits otherwise, and it applies to data collected before the law existed. Passing personal data to someone else for marketing needs consent for that purpose.',
    trap: {
      title: 'Old lists are covered too',
      body: 'The law applies to personal data whether it was collected before or after it came into force. A customer list from 2020 needs the same lawful basis as one built today.',
    },
    consent: 'Prior consent to processing; consent for marketing transfers',
    register: 'None found',
    watchdogs:
      'Personal Data Protection Council and Directorate (Ministry of Digital Economy), TRC (telecom)',
    rules: [
      {
        title: 'Prior consent is the default',
        body: 'Article 4(a) permits processing of personal data only with the prior consent of the data subject, unless otherwise permitted by law.',
        tone: 'sun',
        src: [
          {
            label: 'Clyde & Co, Jordan issues first data protection law',
            url: 'https://www.clydeco.com/en/insights/2023/10/jordan-issues-first-personal-data-protection-law',
          },
        ],
      },
      {
        title: 'In force since 17 March 2024; grace period over',
        body: 'The law came into effect on 17 March 2024. Organisations had one year, to March 2025, to bring themselves into line.',
        tone: 'blue',
        src: [
          { label: 'Ministry of Digital Economy, FAQs', url: 'https://modee.gov.jo/EN/Pages/FAQs' },
          {
            label: 'DataGuidance, Jordan',
            url: 'https://www.dataguidance.com/jurisdiction/jordan',
          },
        ],
      },
      {
        title: 'No sharing for marketing without consent',
        body: 'A transfer of personal data must not be for marketing products or services unless the person has consented to that purpose.',
        tone: 'leaf',
        src: [
          {
            label: 'DLA Piper, Data protection laws: Jordan',
            url: 'https://www.dlapiperdataprotection.com/index.html?c=JO&t=law',
          },
        ],
      },
    ],
    langs: [
      { name: 'Arabic', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'The list says “Arabic” without naming a dialect. Ask for a Levantine sample call and have a Jordanian colleague judge it.',
    steps: [
      { title: 'Re-check the basis for old lists', body: 'The law looks backwards.' },
      { title: 'Record consent that names phone calls', body: 'And who may call.' },
      {
        title: 'Do not buy or sell lists for marketing',
        body: 'Without the person’s consent to that transfer.',
      },
      {
        title: 'Appoint a data protection officer if required',
        body: 'The ministry lists who must.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Does Jordan’s 2023 data law apply to a customer list collected in 2020?',
      options: ['No, only new data', 'Yes, data collected before the law is covered too'],
      answer: 1,
      why: 'The law applies to personal data whether collected or processed before or after its effective date.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Jordan?',
        a: 'We found no ban on AI voice calls. The Personal Data Protection Law No. 24 of 2023 permits processing only with prior consent unless the law allows otherwise, and bars transfers for marketing without consent. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Jordan?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
]
