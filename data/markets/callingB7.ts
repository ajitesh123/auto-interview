// Batch 8 of AI calling countries, researched 10 Dec 2026: Portugal, Sweden, Tanzania, Kazakhstan.
import type { Market } from './aiCalling'

export const B7: Market[] = [
  {
    slug: 'portugal',
    name: 'Portugal',
    inName: 'in Portugal',
    region: 'Europe',
    gdp: 32082,
    growth: 1.9,
    pop: 10.8,
    answer:
      'For individuals, an automated call needs prior express consent. Article 13-A of Portugal’s electronic privacy law, Lei 41/2004, makes unsolicited direct marketing to natural persons by automated means subject to prior express consent. Companies are treated differently: they fall under an opposition regime, with a national list of legal persons kept by the consumer directorate DGC that marketers must consult. So a B2B AI calling campaign is possible after the list check; a consumer one needs opt-in.',
    trap: {
      title: 'Consumers and companies sit under different rules',
      body: 'The same law is opt-in for people and opt-out for companies. Mixing sole traders and consumers into a “B2B” list is where campaigns go wrong, because a sole trader is a natural person.',
    },
    consent: 'Individuals: prior express consent. Companies: opposition list',
    register: 'National list of legal persons (DGC)',
    watchdogs: 'CNPD (data), DGC (consumer), ANACOM (telecom)',
    rules: [
      {
        title: 'Article 13-A: prior express consent for individuals',
        body: 'As a rule, unsolicited electronic marketing aimed at subscribers who are natural persons requires prior express consent. The article was added to Lei 41/2004 by Lei 46/2012.',
        tone: 'sun',
        src: [
          {
            label: 'Legiscope, electronic marketing in Portugal (Portuguese)',
            url: 'https://www.legiscope.com/blog/marketing-eletronico-portugal-prova-oposicao.html',
          },
          {
            label: 'Diário da República, Lei 46/2012',
            url: 'https://diariodarepublica.pt/dr/detalhe/lei/46-2012-174793',
          },
        ],
      },
      {
        title: 'Article 13-B: a national list for companies',
        body: 'For subscribers that are legal persons there is an opposition regime. A national list of legal persons, kept by the DGC, must be consulted by organisations that run marketing; the consolidated text refers to monthly updates.',
        tone: 'blue',
        src: [
          {
            label: 'Legiscope, electronic marketing in Portugal (Portuguese)',
            url: 'https://www.legiscope.com/blog/marketing-eletronico-portugal-prova-oposicao.html',
          },
        ],
      },
      {
        title: 'Every message must let the person refuse',
        body: 'The data regulator’s guideline on direct marketing stresses that the right to object must be offered when data is collected and that each marketing message must carry an easy way to refuse.',
        tone: 'leaf',
        src: [
          {
            label: 'Garrigues, new CNPD guideline on direct marketing (Portuguese)',
            url: 'https://www.garrigues.com/pl/pt-PT/news/nova-diretriz-da-cnpd-marketing-direto-o-tem-mudar-na-forma-empresas-fazem-marketing.md',
          },
        ],
      },
    ],
    langs: [
      { name: 'Portuguese', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'Spanish', status: 'live' },
    ],
    langNote:
      'The list says “Portuguese”. European and Brazilian Portuguese sound different, so ask for a European Portuguese sample call.',
    steps: [
      { title: 'Separate natural persons from companies', body: 'Sole traders go with consumers.' },
      { title: 'Consumers: collect express consent', body: 'Before any automated call.' },
      {
        title: 'Companies: consult the DGC list monthly',
        body: 'And keep the list apart from your sales data.',
      },
      { title: 'Announce recording at the start', body: 'And let the person choose.' },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'In Portugal, which group falls under an opt-out (opposition) regime for marketing calls?',
      options: ['Individuals', 'Companies (legal persons)'],
      answer: 1,
      why: 'Individuals need prior express consent under Article 13-A; legal persons have an opposition regime with a national list.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Portugal?',
        a: 'To companies, yes, after consulting the national opposition list of legal persons. To individuals, automated marketing needs prior express consent under Article 13-A of Lei 41/2004. The GDPR applies in both cases. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Portugal?',
        a: 'For companies, yes: the national list of legal persons kept by the DGC under Article 13-B. For individuals the control is prior consent.',
      },
    ],
  },
  {
    slug: 'sweden',
    name: 'Sweden',
    inName: 'in Sweden',
    region: 'Europe',
    gdp: 63133,
    growth: 1.5,
    pop: 10.6,
    answer:
      'Yes, but a sale agreed on the call does not count until the customer confirms it in writing afterwards. Since 1 September 2018 a contract from a telemarketing call is valid only if the consumer accepts the offer in writing after the call has ended. Companies are expected to check numbers against the industry block register NIX-Telefon, which covers around three million numbers. The government is looking at whether to ban telemarketing. Swedish is not on Tough Tongue AI’s list yet; English is.',
    trap: {
      title: 'A “yes” on the phone is not a sale',
      body: 'The consumer’s acceptance can only happen after the call ends, in writing: a signed paper, an email, a text or BankID. An AI agent that closes on the call has closed nothing.',
    },
    consent: 'NIX check; written confirmation after the call',
    register: 'NIX-Telefon (industry block register)',
    watchdogs: 'Konsumentverket (Swedish Consumer Agency), IMY (data)',
    rules: [
      {
        title: 'Written acceptance after the call',
        body: 'For the contract to be valid, the customer must accept the offer in writing after the telephone call. The offer sent must match what was said on the call. The rule has applied since 1 September 2018 when the company calls on its own initiative.',
        tone: 'sun',
        src: [
          {
            label: 'Konsumentverket, telemarketing rules for companies',
            url: 'https://www.konsumentverket.se/en/articles/telemarketing-rules-for-companies/',
          },
          {
            label: 'Telekområdgivarna, written confirmation requirement',
            url: 'https://telekomradgivarna.se/en/abonnemang/att-teckna-avtal/telemarketing',
          },
        ],
      },
      {
        title: 'Check NIX-Telefon',
        body: 'The Consumer Agency’s checklist tells companies to check each number against the national do-not-call register, NIX-Telefon. The client is principally responsible for what its telemarketing contractors do.',
        tone: 'blue',
        src: [
          {
            label: 'Konsumentverket, telemarketing rules for companies',
            url: 'https://www.konsumentverket.se/en/articles/telemarketing-rules-for-companies/',
          },
        ],
      },
      {
        title: '14 days to withdraw, and one banned product',
        body: 'Consumers generally have a 14-day right of withdrawal on agreements made by phone. Telesales of services related to premium pensions are prohibited.',
        tone: 'leaf',
        src: [
          {
            label: 'Konsumentverket, rules for telemarketing',
            url: 'https://konsumentverket.se/en/articles/rules-for-telemarketing',
          },
        ],
      },
      {
        title: 'A ban is being studied',
        body: 'Swedish business press reports that the government is investigating a ban on telemarketing and that the Consumer Agency, which ended its cooperation with the NIX industry body, supports one.',
        tone: 'white',
        src: [
          {
            label: 'Realtid, telemarketing may be banned in Sweden (Swedish)',
            url: 'https://www.realtid.se/juridik/telefonforsaljning-kan-forbjudas-i-sverige-frankrike-har-redan-gjort-det/',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Swedish', status: 'none' },
    ],
    langNote:
      'Swedes speak excellent English, which works for B2B and tech. Consumer sales calls are expected in Swedish, so raise it in the demo.',
    steps: [
      { title: 'Scrub against NIX-Telefon', body: 'Before each campaign.' },
      {
        title: 'Send the offer in writing after the call',
        body: 'Email, SMS or BankID; it must match what the agent said.',
      },
      {
        title: 'Do not ask people to call back to dodge the rule',
        body: 'That workaround is not allowed.',
      },
      {
        title: 'Say the purpose is to sell',
        body: 'Courts have ruled against callers who hid it.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'In Sweden, when is a consumer contract from a telemarketing call valid?',
      options: ['When they say yes on the call', 'When they accept in writing after the call'],
      answer: 1,
      why: 'Since 1 September 2018 the consumer must accept the offer in writing after the call has ended.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Sweden?',
        a: 'We found no ban on AI voice calls today. Companies are expected to check NIX-Telefon, must make clear the call is a sales call, and a consumer contract is valid only with written acceptance after the call. A ban on telemarketing is under study. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Sweden?',
        a: 'Yes. NIX-Telefon, an industry-run block register with around three million numbers.',
      },
    ],
  },
  {
    slug: 'tanzania',
    name: 'Tanzania',
    inName: 'in Tanzania',
    region: 'Africa',
    gdp: 1319,
    growth: 5.9,
    pop: 70.5,
    answer:
      'Yes, with registration and separate consent for marketing. Tanzania’s Personal Data Protection Act 2022 came into force on 1 May 2023 and its commission was launched on 3 April 2024. Anyone who collects or processes personal data in Tanzania must register with the commission. Data collected to deliver a service may not be reused for marketing unless the customer gives additional consent, and people have the right to stop processing for direct marketing. Swahili is not on Tough Tongue AI’s list yet; English is.',
    trap: {
      title: 'A customer is not automatically a marketing lead',
      body: 'A number collected for delivery or account service cannot be used for promotion later without a second, specific consent. Many customer bases fail this test.',
    },
    consent: 'Additional consent for marketing; right to object',
    register: 'None found',
    watchdogs: 'Personal Data Protection Commission (PDPC), TCRA (telecom)',
    rules: [
      {
        title: 'Service data needs fresh consent before marketing',
        body: 'If a company collects a customer’s personal data for service delivery, it cannot then use the same data for marketing unless the customer has given additional consent.',
        tone: 'sun',
        src: [
          {
            label: 'Clyde & Co, key obligations under Tanzania’s PDPA',
            url: 'https://www.clydeco.com/en/insights/2025/02/key-obligations-for-data-controllers-and-processor',
          },
        ],
      },
      {
        title: 'Register with the commission',
        body: 'The Act requires any person who intends to collect or process personal data in Tanzania to be registered by the Personal Data Protection Commission, which can also cancel a registration.',
        tone: 'blue',
        src: [
          {
            label: 'Clyde & Co, the Personal Data Protection Act of 2022',
            url: 'https://www.clydeco.com/en/insights/2023/02/tanzania-personal-data-protection-act-of-2022',
          },
          {
            label: 'DLA Piper, Data protection laws: Tanzania',
            url: 'https://www.dlapiperdataprotection.com/index.html?t=law&c=TZ',
          },
        ],
      },
      {
        title: 'Consent must be easy to withdraw',
        body: 'Withdrawing consent has to be simple, available at any time, and free of charge or explanation. People also have the right to prevent processing of their data for direct marketing.',
        tone: 'leaf',
        src: [
          {
            label: 'Clyde & Co, what consent looks like in Tanzania',
            url: 'https://www.clydeco.com/en/insights/2025/08/what-does-consent-look-like',
          },
          {
            label: 'Clyde & Co, personal data protection under Tanzanian law',
            url: 'https://www.clydeco.com/en/insights/2026/april/personal-data-protection-under-tanzanian-law',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Swahili', status: 'none' },
    ],
    langNote:
      'Swahili is the everyday language, so this is a real limit for consumer calls. English works for banks, telecoms’ business customers and B2B; raise Swahili in the demo.',
    steps: [
      { title: 'Register with the PDPC', body: 'Before collecting or processing.' },
      {
        title: 'Ask for marketing consent separately',
        body: 'Not bundled with the service sign-up.',
      },
      { title: 'Make “stop” work on the call', body: 'Free, at once, no reason needed.' },
      {
        title: 'Use registered sender IDs and numbers',
        body: 'Carriers and TCRA watch for fraud patterns.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'A Tanzanian company collected phone numbers to deliver orders. Can it use them for promotional calls?',
      options: ['Yes, they are customers', 'Only with additional consent for marketing'],
      answer: 1,
      why: 'Data collected for service delivery cannot be reused for marketing without the customer’s additional consent.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Tanzania?',
        a: 'We found no ban on AI voice calls. The Personal Data Protection Act 2022 requires registration with the commission, additional consent before service data is used for marketing, and an easy way to object. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Tanzania?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
  {
    slug: 'kazakhstan',
    name: 'Kazakhstan',
    inName: 'in Kazakhstan',
    region: 'Central Asia',
    gdp: 14692,
    growth: 6.5,
    pop: 20.8,
    answer:
      'Yes, with consent, and under rules that tightened twice in 2026. On 25 August 2026 the main amendments to Kazakhstan’s personal data law took effect: automated processing now has its own consent and objection requirements, a public register of data processors was created, fines went up, and data a person has posted publicly is no longer treated as free to use. Separately, new telecom rules bring caller labelling for calls made by companies. The economy grew 6.5% in 2025. Russian is in Tough Tongue AI’s realtime list; Kazakh is not yet.',
    trap: {
      title: 'A number found online is not consent',
      body: 'Since August 2026, the fact that someone published their phone number does not count as consent to collect it or call it. Scraped lead lists lost their legal footing.',
    },
    consent: 'Consent; specific rules for automated processing since Aug 2026',
    register: 'None found; company calls are labelled on caller ID',
    watchdogs: 'Ministry of Artificial Intelligence and Digital Development',
    rules: [
      {
        title: '25 August 2026: tighter personal data rules',
        body: 'Automated processing is now subject to specific consent and objection requirements, new registers were created, and fines are higher. Processing is permitted with the data subject’s consent or where the law expressly provides.',
        tone: 'sun',
        src: [
          {
            label: 'Rödl & Partner, Kazakhstan strengthens personal data regulation',
            url: 'https://www.roedl.com/en/insights/kazakhstan-personal-data-regulation/',
          },
        ],
      },
      {
        title: 'Public data is still protected',
        body: 'A person publishing their own data does not automatically consent to its later collection, distribution or other processing. A register of entities that collect or process personal data is being set up.',
        tone: 'blue',
        src: [
          {
            label: 'Morgan Lewis, data protection law amendments in 2026',
            url: 'https://www.morganlewis.com/de/pubs/2026/07/republic-of-kazakhstan-data-protection-law-amendments-in-2026',
          },
        ],
      },
      {
        title: 'Company calls get a label',
        body: 'A telecom law introduces caller identification labelling for calls made by legal entities, so subscribers can tell official calls from suspicious ones. New service rules from 28 June also ban operators’ short automated “missed-call” pings.',
        tone: 'leaf',
        src: [
          {
            label: 'Kazakhstan Today, new telecom rules',
            url: 'https://www.kt.kz/eng/society/no_more_missed-call_pings_or_hidden_subscriptions_1377993365.html',
          },
        ],
      },
      {
        title: 'An AI law since January 2026',
        body: 'The Law “On Artificial Intelligence” was signed on 17 November 2025 and entered into force on 18 January 2026. Check what it asks of an AI system that talks to the public.',
        tone: 'white',
        src: [
          {
            label: 'PwC Kazakhstan newsletter (PDF)',
            url: 'https://www.pwc.com/kz/en/alert/special-edition-278-december-eng.pdf',
          },
        ],
      },
    ],
    langs: [
      { name: 'Russian', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'Kazakh', status: 'none' },
    ],
    langNote:
      'Russian is widely used in business and is covered. Kazakh is the state language and is not on the list, so raise it in the demo if you call the general public.',
    steps: [
      {
        title: 'Collect consent that covers automated processing',
        body: 'The 2026 amendments single it out.',
      },
      { title: 'Drop scraped numbers', body: 'Public posting is not consent.' },
      {
        title: 'Register your business numbers for labelling',
        body: 'Ask your operator how the caller label is assigned.',
      },
      {
        title: 'Read the AI law with counsel',
        body: 'It is new and applies to systems like a voice agent.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Since August 2026, does a phone number that someone posted publicly count as consent to call it in Kazakhstan?',
      options: ['Yes', 'No'],
      answer: 1,
      why: 'Voluntary publication of personal data does not automatically constitute consent to its later collection or processing.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Kazakhstan?',
        a: 'We found no ban on AI voice calls. The personal data law requires consent, with specific rules for automated processing since 25 August 2026, and the Law on Artificial Intelligence has been in force since 18 January 2026. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Kazakhstan?',
        a: 'We did not find a public national register on 10 Dec 2026.',
      },
    ],
  },
]
