// Batch 9 of AI calling countries, researched 10 Dec 2026: Ecuador, Costa Rica, Dominican Republic,
// Panama, Hungary. Where the sources only covered part of the picture, the page says so.
import type { Market, Lang } from './aiCalling'

const ES: Lang[] = [
  { name: 'Spanish', status: 'live' },
  { name: 'English', status: 'live' },
]

export const B8: Market[] = [
  {
    slug: 'ecuador',
    name: 'Ecuador',
    inName: 'in Ecuador',
    region: 'Latin America',
    gdp: 7125,
    growth: 3.7,
    pop: 18.3,
    answer:
      'Yes, with free and informed consent and a caller who says who they are. Ecuador’s data protection law has been in force since May 2021, and since May 2023 a company can be sanctioned with up to 1% of annual turnover for misusing personal data. The telecom regulator Arcotel has also set a procedure so that commercial, advertising and political calls identify the sender. Call centres are the main target of complaints: 65 had been filed against them by March 2025.',
    trap: {
      title: 'Anonymous commercial calls break the rules',
      body: 'Press reports say many commercial calls still arrive without identifying the caller, despite the regulation. An AI agent that opens with the company name and the reason for the call is already ahead of the local norm.',
    },
    consent: 'Free and informed consent; caller identification',
    register: 'None found',
    watchdogs: 'Superintendencia de Protección de Datos Personales, Arcotel (telecom)',
    rules: [
      {
        title: 'Consent, and fines of up to 1% of turnover',
        body: 'The law requires companies to have the free and informed consent of customers or users to use their data. Since May 2023 misuse of personal data can be sanctioned with up to 1% of annual turnover, depending on the infraction.',
        tone: 'sun',
        src: [
          {
            label: 'Primicias, how to report nuisance calls',
            url: 'https://www.primicias.ec/economia/denuncias-llamadas-molestas-datos-personales-superintendencia-87525',
          },
          {
            label: 'Primicias, the process to sanction a call centre',
            url: 'https://primicias.ec/economia/guia-denuncia-superintendencia-proteccion-datos-personales-empresas-sanciones-92790',
          },
        ],
      },
      {
        title: 'Commercial calls must identify the sender',
        body: 'Arcotel established a procedure for identifying the sender in commercial, sales and political calls.',
        tone: 'blue',
        src: [
          {
            label: 'Primicias, commercial calls will be identified',
            url: 'https://www.primicias.ec/noticias/tecnologia/llamadas-comerciales-venta-proselitistas-seran-identificadas/',
          },
        ],
      },
      {
        title: 'Call centres draw the complaints',
        body: 'By 28 March 2025 the data protection authority had received 65 complaints against companies or call centres. Local press describes enforcement as slow, with the authority limited to corrective measures in many cases.',
        tone: 'leaf',
        src: [
          {
            label: 'Teleamazonas, procedure to report companies',
            url: 'https://www.teleamazonas.com/procedimiento-denunciar-empresas-datos-personales/',
          },
          {
            label: 'Expreso, a data law that does not advance',
            url: 'https://www.expreso.ec/actualidad/economia/ley-de-proteccion-de-datos-una-normativa-para-proteger-los-datos-que-no-avanza-256449.html',
          },
        ],
      },
    ],
    langs: ES,
    langNote: 'Ask for an Andean Spanish sample; usted is the norm on business calls in Quito.',
    steps: [
      {
        title: 'Record free and informed consent',
        body: 'Per number, with the wording shown to the person.',
      },
      {
        title: 'Identify the company in the first sentence',
        body: 'And show a number that can be called back.',
      },
      {
        title: 'Honour “stop” on the call',
        body: 'Repeated calls after a request are what people report.',
      },
      { title: 'Use usted', body: 'Set it once in the agent’s instructions.' },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Up to what share of annual turnover can a company in Ecuador be sanctioned for misusing personal data?',
      options: ['0.1%', '1%', '10%'],
      answer: 1,
      why: 'Since May 2023 sanctions can reach up to 1% of annual turnover, depending on the infraction.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Ecuador?',
        a: 'We found no ban on AI voice calls. The data protection law requires free and informed consent to use personal data, and Arcotel requires commercial calls to identify the sender. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Ecuador?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'costa-rica',
    name: 'Costa Rica',
    inName: 'in Costa Rica',
    region: 'Latin America',
    gdp: 19970,
    growth: 4.6,
    pop: 5.2,
    answer:
      'Yes, with a real caller ID and a lawful basis for the data. Costa Rica’s data law is Ley 8968, enforced by the agency Prodhab. In June 2026 the telecom regulator Sutel approved its broadest measures yet against fraudulent calls, including a call authentication standard, after operators blocked more than 2.5 million masked calls in 2024. Collection calls are under particular scrutiny: Prodhab issued a directive in 2026 against contacting third parties to collect debts.',
    trap: {
      title: 'Masked numbers now get blocked by the network',
      body: 'With call authentication coming in, a call that hides or borrows its number is treated as fraud by the carrier before any regulator sees it. Use numbers assigned to you.',
    },
    consent: 'Lawful basis under Ley 8968; authenticated caller ID',
    register: 'None found',
    watchdogs: 'Prodhab (data), Sutel (telecom)',
    rules: [
      {
        title: 'Ley 8968 and Prodhab',
        body: 'Law No. 8968 on the protection of persons regarding the processing of their personal data is the main data law. Prodhab enforces it and has shown growing enforcement authority.',
        tone: 'sun',
        src: [
          {
            label: 'Lex Mundi, data privacy guide: Costa Rica',
            url: 'https://www.lexmundi.com/guides/data-privacy-guide/jurisdictions/latin-america/costa-rica/',
          },
        ],
      },
      {
        title: 'June 2026: call authentication against fraud',
        body: 'Sutel approved measures on 18 June 2026 against SMS and voice fraud, adopting an international call authentication standard. Operators reported blocking more than 2.5 million masked calls during 2024.',
        tone: 'blue',
        src: [
          {
            label: 'ECIJA, new regulatory measures against smishing and vishing (PDF)',
            url: 'https://files.griddo.ecija.com/0726-ecija-nota-informativa-sutel-smishing-vishing.pdf',
          },
        ],
      },
      {
        title: 'Collection calls: no contacting third parties',
        body: 'In 2026 Prodhab issued a directive prohibiting contact with third parties to collect debts. A bill against telephone harassment in collections, which would bar calls outside office hours and excessive calling, has been moving through the legislature.',
        tone: 'leaf',
        src: [
          {
            label: 'Delfino, Prodhab bars contacting third parties',
            url: 'https://delfino.cr/2026/07/prodhab-prohibe-contactar-a-terceros-para-cobrar-deudas',
          },
          {
            label: 'El Observador, bill on telephone harassment',
            url: 'https://observador.cr/diputados-discuten-en-comision-de-seguridad-ley-para-prohibir-el-acoso-telefonico-en-cobros-de-deudas/',
          },
        ],
      },
    ],
    langs: ES,
    langNote:
      'Costa Ricans use usted widely, even informally. Ask for a Central American Spanish sample.',
    steps: [
      { title: 'Call from numbers assigned to you', body: 'Authenticated, never masked.' },
      { title: 'Document your basis under Ley 8968', body: 'Consent is the simplest.' },
      {
        title: 'In collections, speak only to the debtor',
        body: 'Not family, employers or references.',
      },
      { title: 'Keep to office hours', body: 'It is where the collections bill is heading.' },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'What did Costa Rica’s telecom regulator approve in June 2026?',
      options: [
        'A ban on all sales calls',
        'Measures against fraudulent calls, including call authentication',
        'A national do-not-call list',
      ],
      answer: 1,
      why: 'Sutel approved anti-fraud measures on 18 June 2026 that adopt a call authentication standard.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Costa Rica?',
        a: 'We found no ban on AI voice calls. Personal data falls under Ley 8968 and Prodhab, carriers are moving to authenticated caller ID, and collection calls face specific limits. The sources we read say little about marketing calls specifically, so take local advice. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Costa Rica?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'dominican-republic',
    name: 'the Dominican Republic',
    inName: 'in the Dominican Republic',
    region: 'Latin America',
    gdp: 11059,
    growth: 2.1,
    pop: 11.5,
    answer:
      'Yes, and if the calls are about debts there is a specific rulebook. The telecom regulator Indotel has a norm on the use of telecom services for debt collection that sets the hours and the number of contacts allowed, treats night-time calling as misuse of the network, and has been used to sanction collection agencies working for banks over excessive calls and calls to workplaces. For sales calls, the sources we read did not show a comparable rule, so follow the same discipline and the data protection law.',
    trap: {
      title: 'The regulator sanctions the caller, by name',
      body: 'Indotel’s published decisions name collection agencies and the banks they call for. An AI agent run by a vendor does not shield the brand.',
    },
    consent: 'Collection calls: set hours and limits; data law for the rest',
    register: 'None found',
    watchdogs: 'Indotel (telecom)',
    rules: [
      {
        title: 'A norm for debt-collection calls',
        body: 'Indotel’s norm on the use of telecommunications services for debt collection opens with an article on the hours and the number of contacts permitted for collection purposes.',
        tone: 'sun',
        src: [
          {
            label: 'Indotel, Resolución 002-09 (PDF)',
            url: 'https://indotel.gob.do/wp-content/uploads/2022/10/res002-09.pdf',
          },
        ],
      },
      {
        title: 'Night-time calling is misuse',
        body: 'An earlier Indotel process set out that making and scheduling calls during night hours is an improper use of telecom services.',
        tone: 'blue',
        src: [
          {
            label: 'Indotel, Resolución 104-02 (PDF)',
            url: 'https://indotel.gob.do/wp-content/uploads/2022/10/res104-02.pdf',
          },
        ],
      },
      {
        title: 'Sanctions for excessive and workplace calls',
        body: 'In 2019 Indotel ran sanction procedures against collection agencies acting for several banks. The decisions examine wrong-number calls, calls to workplaces and excessive calls.',
        tone: 'leaf',
        src: [
          {
            label: 'Indotel, Resolución DE-049-19 (PDF)',
            url: 'https://indotel.gob.do/wp-content/uploads/2022/12/res-de-049-19-tp-servicios-legales-firmado-digitalmente.pdf',
          },
        ],
      },
    ],
    langs: ES,
    langNote:
      'Dominican Spanish is fast and drops consonants. Ask for a Caribbean Spanish sample and test recognition with local speakers.',
    steps: [
      {
        title: 'Read the collections norm before any debt call',
        body: 'Hours and number of contacts are set.',
      },
      { title: 'No calls at night', body: 'For any purpose.' },
      {
        title: 'Verify numbers before dialling',
        body: 'Wrong-number calls feature in the sanctions.',
      },
      { title: 'Do not call workplaces', body: 'Unless the person asked you to.' },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Which kind of call has its own Indotel norm in the Dominican Republic?',
      options: ['Debt-collection calls', 'Political calls', 'Charity calls'],
      answer: 0,
      why: 'Indotel’s norm sets the hours and number of telecommunications permitted for collecting debts.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in the Dominican Republic?',
        a: 'We found no ban on AI voice calls. Indotel regulates collection calls by hours and number of contacts and treats night-time calling as misuse. We did not find a specific rule on sales calls in the sources we read on 10 Dec 2026, so take local advice. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in the Dominican Republic?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'panama',
    name: 'Panama',
    inName: 'in Panama',
    region: 'Latin America',
    gdp: 19790,
    growth: 4.4,
    pop: 4.6,
    answer:
      'Yes, with consent you can trace. Panama’s Law 81 of 2019 on personal data protection, in force since 29 March 2021 and regulated by Executive Decree 285 of 2021, requires prior, informed consent, given in a way that can be traced. The authority ANTAI takes complaints and can order an organisation to stop storing and processing data in serious cases. Panama is a small, dollarised, high-income market by regional standards, with Spanish and English both in business use.',
    trap: {
      title: '“Traceable” means you can show it later',
      body: 'The law asks for consent in a form that can be traced. A tick in a CRM with no record of when, how and what the person saw will not hold up in front of ANTAI.',
    },
    consent: 'Prior, informed, traceable consent',
    register: 'None found',
    watchdogs: 'ANTAI (data), ASEP (telecom)',
    rules: [
      {
        title: 'Law 81 of 2019 and Decree 285 of 2021',
        body: 'Law No. 81 of 26 March 2019, with Executive Decree No. 285 of 28 May 2021, sets the principles, rights, duties and procedures for personal data protection in Panama.',
        tone: 'sun',
        src: [
          {
            label: 'DLA Piper, Data protection laws: Panama',
            url: 'https://www.dlapiperdataprotection.com/index.html?t=law&c=PA',
          },
        ],
      },
      {
        title: 'Consent must be traceable',
        body: 'Consent is defined as the data owner’s expression of will and has to be given in a way that is traceable.',
        tone: 'blue',
        src: [
          {
            label: 'IAPP, Panama and its data protection law (Spanish)',
            url: 'https://iapp.org/news/a/panama-y-el-futuro-reglamento-de-su-ley-de-proteccion-de',
          },
        ],
      },
      {
        title: 'ANTAI can order you to stop',
        body: 'People can take an unanswered request to ANTAI, which can order an organisation to stop storing and processing data in Panama if the breach is serious enough.',
        tone: 'leaf',
        src: [
          {
            label: 'Fortra, Panama’s data protection law (Spanish)',
            url: 'https://www.fortra.com/es/ley-proteccion-datos-panama',
          },
        ],
      },
    ],
    langs: ES,
    langNote:
      'Spanish first, with English common in banking, logistics and the Canal economy. Let the agent switch on request.',
    steps: [
      {
        title: 'Store consent with time, channel and wording',
        body: 'That is what traceable means in practice.',
      },
      { title: 'Tell people what the data is for', body: 'Informed consent names the use.' },
      { title: 'Answer data requests fast', body: 'Unanswered ones go to ANTAI.' },
      { title: 'Offer Spanish or English', body: 'Both are covered.' },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'What quality must consent have under Panama’s Law 81?',
      options: ['Notarised', 'Traceable', 'Renewed monthly'],
      answer: 1,
      why: 'Consent has to be given in a form that allows it to be traced.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Panama?',
        a: 'We found no ban on AI voice calls. Law 81 of 2019 requires prior, informed and traceable consent to process personal data, and ANTAI enforces it. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Panama?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'hungary',
    name: 'Hungary',
    inName: 'in Hungary',
    region: 'Europe',
    gdp: 25908,
    growth: 0.5,
    pop: 9.5,
    answer:
      'Only with prior explicit consent, given separately for the phone. Hungary’s Advertising Act (Act XLVIII of 2008) requires a natural person’s explicit consent before direct marketing. The media and communications authority NMHH says messages sent without prior consent are illegal, and so are messages that ask for permission. The data protection authority NAIH has ruled that consent must be separate for each purpose and each channel, and fined a company about EUR 73,000 over multi-channel marketing.',
    trap: {
      title: 'One tick box for “all channels” is not consent',
      body: 'NAIH expects a separate choice for post, phone, email and online ads. Consent bundled across channels, or tied to placing an order, was the reason for the fine.',
    },
    consent: 'Prior explicit consent, separate per channel',
    register: 'None found; consent is the control',
    watchdogs: 'NAIH (data), NMHH (media and communications), GVH (competition)',
    rules: [
      {
        title: 'Explicit consent for direct marketing',
        body: 'The Advertising Act requires the natural-person recipient’s explicit consent to any direct marketing communication.',
        tone: 'sun',
        src: [
          {
            label: 'Chambers, Data Protection & Privacy 2025: Hungary',
            url: 'https://gpg-pdf.chambers.com/view/158325293/173/',
          },
        ],
      },
      {
        title: 'Asking for permission is itself illegal',
        body: 'The NMHH states that advertising messages sent without prior consent are illegal, as are messages requesting permission to send advertising.',
        tone: 'blue',
        src: [
          {
            label: 'NMHH, electronic advertising',
            url: 'https://english.nmhh.hu/electronic-advertising',
          },
        ],
      },
      {
        title: 'Separate consent for each channel',
        body: 'In its first decision on the point, NAIH held that separate consent is needed for each purpose and channel, and told the company to delete contact data it could not get proper consent for. The fine was HUF 30 million.',
        tone: 'leaf',
        src: [
          {
            label: 'CMS, Hungary’s privacy decision on direct marketing',
            url: 'https://cms.law/en/hun/legal-updates/hungary-s-privacy-decision-on-direct-marketing-asks-how-much-consent-is-required-for-direct-marketing-through-different-channels',
          },
          {
            label: 'Schoenherr, does direct marketing require specific consent?',
            url: 'https://www.mondaq.com/advertising-marketing-branding/1255496/does-direct-marketing-require-specific-consent',
          },
        ],
      },
    ],
    langs: [
      { name: 'Hungarian', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'German', status: 'live' },
    ],
    langNote:
      'Hungarian is covered. Formal address matters on first contact, so have a native speaker review a sample call.',
    steps: [
      { title: 'Add a phone-specific consent box', body: 'Separate from email, post and ads.' },
      { title: 'Never tie consent to an order', body: 'It must be optional.' },
      {
        title: 'Do not call to ask for consent',
        body: 'The request itself counts as unlawful advertising.',
      },
      { title: 'Delete what you cannot re-consent', body: 'That is what NAIH ordered.' },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'According to Hungary’s data authority, how should consent for phone and email marketing be collected?',
      options: ['One consent for all channels', 'Separately for each channel'],
      answer: 1,
      why: 'NAIH requires separate consent for each purpose and each channel.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Hungary?',
        a: 'Not to individuals without prior explicit consent for phone contact. The Advertising Act requires explicit consent for direct marketing, the NMHH treats requests for permission as unlawful too, and NAIH requires consent per channel. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Hungary?',
        a: 'We did not find a national do-not-call register on 10 Dec 2026. The system is opt-in.',
      },
    ],
  },
]
