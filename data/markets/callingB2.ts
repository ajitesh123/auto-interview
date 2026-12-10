// Batch 3 of AI calling countries, researched 10 Dec 2026: Spain, Italy, France, Netherlands.
import type { Market } from './aiCalling'

export const B2: Market[] = [
  {
    slug: 'spain',
    name: 'Spain',
    inName: 'in Spain',
    region: 'Europe',
    gdp: 38627,
    growth: 2.8,
    pop: 49.4,
    answer:
      'Only with prior consent, and the law names automated calls directly. Since 29 June 2023, Article 66.1 of Spain’s telecom law gives people the right not to receive unwanted commercial calls unless they consented or another GDPR basis applies, and it says automated calls without human intervention always need prior consent. From June 2025 companies may no longer use ordinary mobile numbers for commercial or customer-service calls. An AI agent in Spain is for opted-in leads and existing customers.',
    trap: {
      title: 'An AI agent is an “automated call without human intervention”',
      body: 'A human caller can sometimes rely on legitimate interest with an existing customer. The same article says automated calls always need prior consent. Read it as covering AI agents and get the consent first.',
    },
    consent: 'Prior consent; always for automated calls',
    register: 'Lista Robinson (and Lista Stop Publicidad)',
    watchdogs: 'AEPD (data protection), telecom ministry and CNMC',
    rules: [
      {
        title: 'Article 66.1: no unwanted commercial calls',
        body: 'People have the right not to receive commercial calls unless they gave prior consent or another lawful basis under the GDPR applies. Automated calls without human intervention for commercial purposes always need prior consent.',
        tone: 'sun',
        src: [
          {
            label: 'Hogan Lovells, phone marketing rules in Spain',
            url: 'https://engage.hoganlovells.com/knowledgeservices/news/public-consultation-on-binding-rules-for-phone-marketing-spanish-update',
          },
          {
            label: 'AEPD Circular 1/2023 (BOE)',
            url: 'https://www.boe.es/eli/es/cir/2023/06/26/1/con',
          },
        ],
      },
      {
        title: 'Consent must be express and specific, and Robinson still applies',
        body: 'The data regulator’s circular says consent must be express, specific and given by the user. Calls to randomly generated numbers are prohibited, and a person on an opt-out list such as the Lista Robinson may only be called with their consent.',
        tone: 'blue',
        src: [
          {
            label: 'Pérez-Llorca legal briefing (PDF)',
            url: 'https://perezllorca.com/wp-content/uploads/2023/06/Legal-Briefing-New-Regulation-prohibiting-unauthorised-commercial-calls.pdf',
          },
          {
            label: 'Linklaters, AEPD guidance on marketing calls',
            url: 'https://techinsights.linklaters.com/post/102iie1/spain-data-regulator-issues-guidance-on-nuisance-marketing-calls',
          },
        ],
      },
      {
        title: 'No ordinary mobile numbers for business calls',
        body: 'Regulations from 2025, including Order TDF/149/2025, banned the use of regular mobile numbers for marketing or customer-service calls from June 2025, and commercial calls are being moved to identifiable 800 and 900 numbers that operators can filter.',
        tone: 'leaf',
        src: [
          {
            label: 'Euro Weekly News, new laws against spam calls',
            url: 'https://euroweeklynews.com/2026/01/13/new-laws-in-spain-for-2026-in-fight-against-spam-calls/',
          },
          {
            label: 'Comunidad de Madrid consumer guide',
            url: 'https://www.comunidad.madrid/node/73251',
          },
        ],
      },
    ],
    langs: [
      { name: 'Spanish', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'Catalan', status: 'none' },
    ],
    langNote:
      'Ask for a Castilian Spanish sample: the accent and the vosotros form differ from Latin America.',
    steps: [
      {
        title: 'Get express consent that names phone calls',
        body: 'And keep the proof; the burden is on you.',
      },
      {
        title: 'Scrub against the Lista Robinson',
        body: 'Even with consent, check it before each campaign.',
      },
      {
        title: 'Ask your carrier for a compliant number',
        body: 'Not a mobile number; a geographic, 800 or 900 number as the rules require.',
      },
      {
        title: 'Tell people it is an AI agent',
        body: 'The EU AI Act expects people to know when they talk to a machine.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Under Spain’s telecom law, when does an automated commercial call (no human on the line) need prior consent?',
      options: ['Only for new customers', 'Always', 'Never, if the number is public'],
      answer: 1,
      why: 'Article 66.1 says automated calls without human intervention for commercial purposes always need the recipient’s prior consent.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Spain?',
        a: 'Not without prior consent. Article 66.1 of Law 11/2022 bars unwanted commercial calls unless there is consent or another GDPR basis, and requires prior consent in every case for automated calls without human intervention. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Spain?',
        a: 'Yes. The Lista Robinson is the long-standing advertising opt-out list, and the Lista Stop Publicidad launched on 31 January 2025. Companies must check before commercial calls.',
      },
    ],
  },
  {
    slug: 'italy',
    name: 'Italy',
    inName: 'in Italy',
    region: 'Europe',
    gdp: 43309,
    growth: 0.5,
    pop: 58.9,
    answer:
      'Yes, after checking the public opposition register, which now covers mobiles and robocalls. Italy’s Registro Pubblico delle Opposizioni was extended in 2022 to every national number, and signing up cancels consents the person gave earlier. The rule applies to human callers and automated calls alike. Callers must consult the register every month and before each campaign, and the privacy regulator fines both the brand and the call centres it uses.',
    trap: {
      title: 'Joining the register wipes out old consent',
      body: 'In most countries consent beats the do-not-call list. In Italy, registration cancels marketing consents given before it. Only consent given after the registration date, or an active contract, lets you call.',
    },
    consent: 'Opt-out register that cancels earlier consents',
    register: 'Registro Pubblico delle Opposizioni (RPO)',
    watchdogs: 'Garante Privacy (data), AGCOM (communications)',
    rules: [
      {
        title: 'The register covers every number, mobiles included',
        body: 'Presidential Decree 26 of 27 January 2022 extended the register from listed landlines to all national numbers. Registration is free and blocks use of the number for advertising, direct sales, commercial communication and market research.',
        tone: 'sun',
        src: [
          {
            label: 'Garante Privacy, unwanted advertising calls',
            url: 'https://garanteprivacy.it/telemarketing',
          },
        ],
      },
      {
        title: 'It applies to robocalls and cancels earlier consents',
        body: 'Registering revokes consents previously given for telemarketing, for calls with a human operator and for automated ones. Afterwards only calls under an active contract, or one that ended no more than 30 days ago, or with fresh consent are allowed.',
        tone: 'blue',
        src: [
          {
            label: 'Garante Privacy, how to object',
            url: 'https://garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/1794339',
          },
        ],
      },
      {
        title: 'Consult monthly and before each campaign',
        body: 'Telemarketing operators must check their lists against the register every month and whenever they start a promotional campaign.',
        tone: 'leaf',
        src: [
          {
            label: 'Deloitte Legal, telemarketing and the RPO (PDF)',
            url: 'https://www.deloitte.com/content/dam/Deloitte/it/Documents/legal/DeloitteLegal-BreakingNews-Telemarketing_Gennaio2022.pdf',
          },
        ],
      },
      {
        title: 'The brand and its agencies are both fined',
        body: 'In a decision dated 10 April 2025 the regulator fined an energy company 3 million euros and the agencies involved 850,000 euros over telemarketing with unlawfully obtained lists.',
        tone: 'white',
        src: [
          {
            label: 'European Data Protection Board news',
            url: 'https://www.edpb.europa.eu/news/telemarketing-the-italian-sa-imposes-fines-of-3-million-eu-on-an-energy-company-and-eu-850-000_it',
          },
        ],
      },
    ],
    langs: [
      { name: 'Italian', status: 'live' },
      { name: 'English', status: 'live' },
      { name: 'German', status: 'live', note: 'Spoken in South Tyrol' },
    ],
    langNote:
      'Italian business calls are formal: set the agent to use Lei, and ask for an Italian sample call.',
    steps: [
      { title: 'Register to consult the RPO', body: 'Through the register’s operator portal.' },
      { title: 'Check every month and before each campaign', body: 'Both are required.' },
      {
        title: 'Date-stamp every consent',
        body: 'You need to show it was given after any registration.',
      },
      {
        title: 'Vet your list suppliers',
        body: 'The regulator traces lists back through the chain.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'An Italian customer gave marketing consent in 2023, then joined the opposition register in 2025. Can you call with an offer in 2026?',
      options: [
        'Yes, the 2023 consent still stands',
        'No, registration cancelled it',
        'Yes, by robocall only',
      ],
      answer: 1,
      why: 'Registering in the RPO revokes earlier telemarketing consents, for human and automated calls. You need new consent or an active contract.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Italy?',
        a: 'We found no ban on AI voice calls. Numbers in the Registro Pubblico delle Opposizioni must not be called for marketing, by human or automated means, and the GDPR requires a lawful basis for the rest. Callers must consult the register monthly. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Italy?',
        a: 'Yes. The Registro Pubblico delle Opposizioni, free for citizens and open to all national numbers including mobiles since 2022.',
      },
    ],
  },
  {
    slug: 'france',
    name: 'France',
    inName: 'in France',
    region: 'Europe',
    gdp: 48986,
    growth: 0.8,
    pop: 68.7,
    answer:
      'Not for cold sales calls to consumers. Since 11 August 2026 telephone canvassing in France is banned by default: a company may only call a consumer who gave prior consent, with narrow exceptions, and a contract signed after an unlawful call is not valid. The Bloctel opt-out list was shut down the same day because it is no longer needed. AI calling in France now means opted-in leads, existing customers and inbound.',
    trap: {
      title: 'Most guides still tell you to scrub against Bloctel',
      body: 'Bloctel ceased to exist on 11 August 2026. Any vendor page that still describes it as the rule was written for the old opt-out system and has not been updated.',
    },
    consent: 'Opt-in since 11 Aug 2026; canvassing banned by default',
    register: 'None; Bloctel closed on 11 Aug 2026',
    watchdogs: 'DGCCRF (consumer), CNIL (data)',
    rules: [
      {
        title: 'Banned by default since 11 August 2026',
        body: 'Article 13 of Law 2025-594 of 30 June 2025 moved France from opt-out to opt-in. Unsolicited telephone canvassing is prohibited in every sector unless the consumer gave explicit prior consent.',
        tone: 'sun',
        src: [
          {
            label: 'Ministry of Economy, rules for businesses',
            url: 'https://www.economie.gouv.fr/entreprises/bloctel-professionnels-reglementation',
          },
          {
            label: 'CMS France, from opt-out to opt-in',
            url: 'https://www.cms.law/fr/fra/news-information/interdiction-prochaine-du-demarchage-telephonique-sans-consentement-prealable-du-consommateur',
          },
        ],
      },
      {
        title: 'Bloctel is gone',
        body: 'With canvassing banned by default, the Bloctel service stopped on 11 August 2026.',
        tone: 'blue',
        src: [
          {
            label: 'Service Public, new rules',
            url: 'https://www.service-public.gouv.fr/particuliers/actualites/A19003',
          },
        ],
      },
      {
        title: 'A contract from an unlawful call is not valid',
        body: 'From 11 August, any contract concluded after canvassing that broke the new rules is not valid. Permitted calls must still respect the authorised days and hours.',
        tone: 'leaf',
        src: [
          {
            label: 'Service Public, what changes',
            url: 'https://www.service-public.gouv.fr/particuliers/actualites/A19003?lang=fr',
          },
        ],
      },
    ],
    langs: [
      { name: 'French', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote: 'Use vous throughout and ask for a metropolitan French sample call.',
    steps: [
      {
        title: 'Stop cold consumer campaigns',
        body: 'There is no register to scrub your way around the ban.',
      },
      {
        title: 'Collect explicit consent to be called',
        body: 'Stored with the wording and the time, because you must prove it.',
      },
      {
        title: 'Keep to the authorised days and hours',
        body: 'They still apply to permitted calls; check the current decree.',
      },
      {
        title: 'Lead with inbound',
        body: 'An AI agent that answers every call in French needs no canvassing consent.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'What happened to France’s Bloctel do-not-call list on 11 August 2026?',
      options: [
        'It became mandatory to scrub weekly',
        'It was shut down',
        'It was extended to businesses',
      ],
      answer: 1,
      why: 'Telephone canvassing is banned by default from that date, so the opt-out list was no longer needed and the service ended.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in France?',
        a: 'Not to consumers without prior consent. Since 11 August 2026, Law 2025-594 bans telephone canvassing by default, with narrow exceptions, and contracts concluded after an unlawful call are not valid. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in France?',
        a: 'Not any more. Bloctel closed on 11 August 2026 when France switched to an opt-in system.',
      },
    ],
  },
  {
    slug: 'netherlands',
    name: 'the Netherlands',
    inName: 'in the Netherlands',
    region: 'Europe',
    gdp: 73684,
    growth: 1.8,
    pop: 18.1,
    answer:
      'Only with explicit consent, and since July 2026 that includes your own customers. The Netherlands replaced its do-not-call register with an opt-in system on 1 July 2021, for automated and human calls to consumers and sole traders. On 1 July 2026 the remaining exception for existing customers was abolished, so consent is now almost always required. The consumer authority ACM enforces it and puts the burden of proof on the caller.',
    trap: {
      title: 'You cannot collect consent on a service call',
      body: 'ACM says consent has to meet all legal requirements and cannot be obtained over the phone during a service call. An AI agent that ends a support call with “may we call you with offers?” does not create valid consent.',
    },
    consent: 'Explicit opt-in; customer exception ended 1 Jul 2026',
    register: 'None; Bel-me-niet Register abolished in 2021',
    watchdogs: 'ACM (consumers and markets), AP (data)',
    rules: [
      {
        title: 'Opt-in since 1 July 2021',
        body: 'An amendment to the Telecommunications Act requires prior opt-in consent for automated and non-automated unsolicited calls to individuals. The Bel-me-niet Register was abolished at the same time.',
        tone: 'sun',
        src: [
          {
            label: 'DataGuidance, amendments to the Telecommunications Act',
            url: 'https://www.dataguidance.com/opinion/netherlands-amendments-made-dutch-telecommunication',
          },
          {
            label: 'KVK, how to comply with the telemarketing rules',
            url: 'https://kvk.nl/en/rules-and-laws/how-to-comply-with-the-telemarketing-rules',
          },
        ],
      },
      {
        title: 'From 1 July 2026: no more customer exception',
        body: 'The soft opt-in that let organisations call existing or former customers was abolished on 1 July 2026. Consent gathered earlier stays valid only if it meets the GDPR standard.',
        tone: 'blue',
        src: [
          {
            label: 'Osborne Clarke, Netherlands tightens telemarketing rules',
            url: 'https://www.osborneclarke.com/insights/netherlands-tightens-telemarketing-rules-july',
          },
        ],
      },
      {
        title: 'You must be able to prove consent',
        body: 'ACM warned the industry that the burden of proof sits with telemarketers, and that consent cannot be obtained during a service call.',
        tone: 'leaf',
        src: [
          {
            label: 'ACM, telemarketers must demonstrate consent',
            url: 'https://www.acm.nl/en/publications/acm-issues-warning-telemarketers-must-be-able-demonstrate-explicit-consent',
          },
          {
            label: 'ACM, stricter telemarketing rules',
            url: 'https://www.acm.nl/en/publications/stricter-telemarketing-rules-effect-starting-july-1-only-allowed-if-customers-have-given-consent',
          },
        ],
      },
    ],
    langs: [
      { name: 'Dutch', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'Dutch callers are direct. Keep the opener short, say who is calling and why, and offer English if the person prefers.',
    steps: [
      {
        title: 'Re-collect consent from your customer base',
        body: 'The customer exception ended on 1 July 2026.',
      },
      { title: 'Get it in writing or on a form', body: 'Not on a phone call.' },
      { title: 'Store proof per number', body: 'What was agreed, when and how.' },
      { title: 'Use the agent for inbound and service', body: 'Neither is telemarketing.' },
    ],
    seen: [
      'appfront.nl',
      'lumay.ai',
      'datasciencelab.nl',
      'simplyboost.io',
      'autocalls.ai',
      'datawonder.nl',
      'voiceinfra.ai',
      'serviceform.com',
    ],
    local: [],
    quiz: {
      q: 'Since 1 July 2026, may a Dutch company call its existing customers with offers without their consent?',
      options: ['Yes, customers are exempt', 'No, the customer exception was abolished'],
      answer: 1,
      why: 'The soft opt-in for existing and former customers ended on 1 July 2026; consent is now almost always required.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in the Netherlands?',
        a: 'Not without explicit prior consent. The Telecommunications Act has required opt-in for automated and human telemarketing calls to individuals since 1 July 2021, and the exception for existing customers ended on 1 July 2026. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in the Netherlands?',
        a: 'No. The Bel-me-niet Register was abolished on 1 July 2021 when the opt-in system replaced it.',
      },
    ],
  },
]
