// Batch 2 of AI calling countries, researched 10 Dec 2026: Chile, Argentina, Peru, Uruguay.
import type { Market, Lang } from './aiCalling'

const ES: Lang[] = [
  { name: 'Spanish', status: 'live' },
  { name: 'English', status: 'live' },
]

export const B1: Market[] = [
  {
    slug: 'chile',
    name: 'Chile',
    inName: 'in Chile',
    region: 'Latin America',
    gdp: 17995,
    growth: 2.5,
    pop: 19.9,
    answer:
      'Yes, and your caller ID tells people what kind of call it is. Since 13 August 2025 Chile makes companies call from an 809 number when the call is an unsolicited offer and from a 600 number when the person is already a customer. People can also block you through SERNAC’s free “No Molestar” tool, and a new data protection law, Ley 21.719, takes effect in December 2026 with a consent requirement and a new agency.',
    trap: {
      title: 'Your number announces “this is a sales call”',
      body: 'An 809 prefix tells the person it is an unsolicited offer before they answer. Pick-up rates on cold lists will be low by design. The 600 prefix, for existing customers, is where an AI agent earns its keep.',
    },
    consent: 'Prefix rule (809 unsolicited, 600 customers); consent under the new data law',
    register: 'No Molestar (SERNAC)',
    watchdogs: 'Subtel (telecom), SERNAC (consumer), new data protection agency from Dec 2026',
    rules: [
      {
        title: '809 for offers, 600 for your own customers',
        body: 'A Subtel rule in force since 13 August 2025 makes mass calls use special numbering: 600 when the company has a contract with the person, 809 for offers and campaigns. Press reports put fines at roughly 350 thousand to 350 million pesos.',
        tone: 'sun',
        src: [
          {
            label: 'CNN Chile on the 600 and 809 prefixes',
            url: 'https://www.cnnchile.com/pais/sernac-oficia-a-subtel-por-eventual-mal-uso-de-prefijos-600-y-809-solicito-antecedentes/',
          },
          {
            label: 'Emol, three months into the rule',
            url: 'https://www.emol.com/noticias/Economia/2025/11/07/1182620/norma-anti-spam-empresas-eluden.html',
          },
        ],
      },
      {
        title: '“No Molestar”: a free block request',
        body: 'Under Article 28 B of the consumer law, people use SERNAC’s No Molestar tool to tell a company to stop calls and emails. In its first month it received more than 66 thousand requests, and SERNAC reported ten companies that did not stop.',
        tone: 'blue',
        src: [
          {
            label: 'SERNAC, No Molestar',
            url: 'https://sernac.cl/portal/618/w3-propertyvalue-62998.html',
          },
          {
            label: 'SERNAC, companies reported',
            url: 'https://sernac.cl/portal/604/w3-article-56353.html',
          },
        ],
      },
      {
        title: 'A new data law arrives in December 2026',
        body: 'Ley 21.719 on personal data takes effect in December 2026. It brings explicit consent for using personal data and a new data protection agency. A separate bill to ban calls without the consumer’s consent is before the Senate.',
        tone: 'leaf',
        src: [
          {
            label: 'Ministry of Economy presentation on the bill (PDF)',
            url: 'https://www.economia.gob.cl/wp-content/uploads/2026/01/presentacion-sobre-proyecto-de-ley-que-prohibe-llamadas-sin-consentimiento-del-consumidor-y-exige-identificacion-de-llamadas-de-cobranza.pdf',
          },
          {
            label: 'Portal Innova on the prefixes and Ley 21.719',
            url: 'https://portalinnova.cl/comienzan-a-regir-los-nuevos-prefijos-600-y-809-para-llamadas-telefonicas-de-spam-o-no-deseadas/',
          },
        ],
      },
    ],
    langs: ES,
    langNote:
      'Chilean Spanish is fast and full of local words. Ask for a Chilean sample call and test it with someone from Santiago.',
    steps: [
      {
        title: 'Get the right prefix from your carrier',
        body: '600 for customers, 809 for offers. Mixing them is the breach SERNAC is asking Subtel about.',
      },
      {
        title: 'Process No Molestar requests the same day',
        body: 'They arrive company by company; feed them straight into the agent’s block list.',
      },
      { title: 'Rewrite consent for Ley 21.719', body: 'Explicit, and specific to phone calls.' },
      {
        title: 'Start on the 600 side',
        body: 'Renewals, reminders and collections follow-ups to people who already know you.',
      },
    ],
    seen: [
      'echo.blutec.ai',
      'fonema.ai',
      'kemenystudio.com',
      'reddit.com',
      'fonio.ai',
      'famulor.io',
      'bnamericas.com',
      'firecrawl.dev',
      '11x.ai',
    ],
    local: [],
    quiz: {
      q: 'In Chile, a company calls you with an offer you never asked for. Which prefix must the call come from?',
      options: ['600', '809', 'Any mobile number'],
      answer: 1,
      why: '809 is for unsolicited calls such as offers and campaigns; 600 is for calls from a company you already have a contract with.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Chile?',
        a: 'We found no ban on AI voice calls. Unsolicited commercial calls must come from an 809 number, people can block a company through SERNAC’s No Molestar, and Ley 21.719 brings explicit consent rules from December 2026. A bill to ban calls without consent is in the Senate. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Chile?',
        a: 'Yes, in effect: No Molestar, run by the consumer agency SERNAC. A person names the companies that must stop contacting them.',
      },
    ],
  },
  {
    slug: 'argentina',
    name: 'Argentina',
    inName: 'in Argentina',
    region: 'Latin America',
    gdp: 14898,
    growth: 4.4,
    pop: 45.9,
    answer:
      'Yes, after you check the national register. Argentina’s Registro Nacional “No Llame”, created by Ley 26.951 in 2014, lists numbers that must not get advertising calls. Anyone who calls to advertise, offer, sell or give away goods or services must consult it at least every 30 days. The data protection authority AAIP enforces it and publishes sanctions, including one case with 767 serious infractions by a single operator.',
    trap: {
      title: 'Consult every 30 days, not once',
      body: 'The law sets a rhythm: download the register at least every 30 days. A list scrubbed in January is non-compliant by March, and each call to a registered number counts as its own infraction.',
    },
    consent: 'Opt-out register; data law for the rest',
    register: 'Registro Nacional No Llame (AAIP)',
    watchdogs: 'AAIP (data protection and No Llame)',
    rules: [
      {
        title: 'No advertising calls to registered numbers',
        body: 'Ley 26.951 created the register to protect phone users from abusive contact, advertising, offers and sales. Once a number is registered, advertisers have up to 30 days to stop calling it.',
        tone: 'sun',
        src: [
          {
            label: 'Argentina.gob.ar, Registro No Llame',
            url: 'https://www.argentina.gob.ar/node/159880',
          },
          {
            label: 'Text of Ley 26.951',
            url: 'https://www.argentina.gob.ar/normativa/nacional/norma-233066/texto',
          },
        ],
      },
      {
        title: 'Check the register at least every 30 days',
        body: 'Article 7 requires anyone who processes personal data for advertising to consult the register at least every 30 days and to stay away from the lines on it.',
        tone: 'blue',
        src: [
          {
            label: 'Boletín Oficial, AAIP resolution',
            url: 'https://www.boletinoficial.gob.ar/detalleAviso/primera/222411/20191202',
          },
        ],
      },
      {
        title: 'Three kinds of call are exempt',
        body: 'Public-good campaigns, emergency calls for health and safety, and electoral campaigns fall outside the law. Ordinary sales calls do not.',
        tone: 'leaf',
        src: [
          {
            label: 'Marval O’Farrell Mairal, the No Llame register',
            url: 'https://www.marval.com/publicacion/nuevo-registro-nacional-no-llame-12551',
          },
        ],
      },
      {
        title: 'Each wrongful call is counted',
        body: 'In one published sanction, the authority found 767 serious infractions by one mobile operator for contacting registered lines.',
        tone: 'white',
        src: [
          {
            label: 'AAIP resolution 49/2022 (PDF)',
            url: 'https://www.argentina.gob.ar/sites/default/files/rs-2022-49-apn-aaip_censurado.pdf',
          },
        ],
      },
    ],
    langs: ES,
    langNote:
      'Argentine Spanish uses vos, not tú. Set that in the agent’s instructions and ask for a Rioplatense sample call.',
    steps: [
      {
        title: 'Register as an obligated company',
        body: 'You need access to download the list from the AAIP.',
      },
      {
        title: 'Automate the 30-day download',
        body: 'Put it on a calendar no one can forget: a scheduled job, not a person.',
      },
      { title: 'Scrub before every campaign', body: 'Registered numbers never reach the dialler.' },
      { title: 'Use vos', body: 'A tú-speaking agent sounds foreign from the first sentence.' },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'How often must an advertiser in Argentina consult the No Llame register?',
      options: ['Once, when it starts calling', 'At least every 30 days', 'Once a year'],
      answer: 1,
      why: 'Article 7 of Ley 26.951 sets a consultation at least every 30 days.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Argentina?',
        a: 'We found no ban on AI voice calls. Advertising calls must not go to numbers in the Registro Nacional No Llame, which callers must consult at least every 30 days, and the data protection law Ley 25.326 covers the personal data. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Argentina?',
        a: 'Yes. The Registro Nacional “No Llame” was created by Ley 26.951 in 2014 and is run by the Agencia de Acceso a la Información Pública (AAIP). Registration is free.',
      },
    ],
  },
  {
    slug: 'peru',
    name: 'Peru',
    inName: 'in Peru',
    region: 'Latin America',
    gdp: 9684,
    growth: 3.4,
    pop: 34.6,
    answer:
      'Only to people who came to you first. In 2025 Peru changed its consumer code to prohibit commercial calls, texts and emails unless the consumer gave prior consent, and the consent has to come from the consumer’s own initiative: a company may not make a “first contact” to ask for it. Breaking the rule is a very serious infraction with fines of up to 450 UIT, about 2.4 million soles. So AI calling in Peru is an inbound and opted-in business.',
    trap: {
      title: 'You cannot call to ask for permission',
      body: 'In most countries a first call that asks “may we contact you?” is the workaround. Peru closed it: the first contact itself is banned. Consent must start on the consumer’s side, through a form, an enquiry or a request.',
    },
    consent: 'Prior consent on the consumer’s own initiative; no first contact',
    register: 'None; cold contact is banned outright',
    watchdogs: 'Indecopi (consumer protection)',
    rules: [
      {
        title: 'No first contact',
        body: 'The 2025 law stops companies from contacting consumers to offer products or services unless the consumer asked first. Consent can be withdrawn at any time without giving a reason.',
        tone: 'sun',
        src: [
          {
            label: 'Garrigues, Peru bans the “first contact”',
            url: 'https://www.garrigues.com/es_ES/noticia/peru-congreso-prohibe-primer-contacto-empresas-ofrecer-productos-o-servicios-consumidores',
          },
          {
            label: 'Indecopi presentation to Congress, July 2025 (PDF)',
            url: 'https://www.congreso.gob.pe/Docs/comisiones2024/Consumidor/files/se-03-exposicion-01-indecopi-01-07-2025.pdf',
          },
        ],
      },
      {
        title: 'Fines of up to 450 UIT',
        body: 'The breach is classed as very serious. Indecopi can fine up to 450 UIT, which it puts at S/ 2,407,500, and order remedies for the consumers affected.',
        tone: 'blue',
        src: [
          {
            label: 'CMS Peru, law against spam calls and messages',
            url: 'https://cms.law/en/per/publication/promulgan-ley-contra-llamadas-y-mensajes-spam',
          },
        ],
      },
      {
        title: 'It is being enforced',
        body: 'In 2026 El Peruano reported a bank fined 279 UIT for spam calls, and proceedings against an insurer and its call centre. The company that hires the call centre is on the hook too.',
        tone: 'leaf',
        src: [
          {
            label: 'El Peruano, bank fined 279 UIT',
            url: 'https://elperuano.pe/noticia/287922-llamadas-spam-salen-caras-banco-recibe-multa-de-279-uit-por-infringir-el-codigo-del-consumidor',
          },
        ],
      },
      {
        title: 'Debt collection is a separate regime',
        body: 'The ban covers commercial offers. Collection calls follow different rules, also supervised by Indecopi.',
        tone: 'white',
        src: [
          {
            label: 'América Noticias on the new law',
            url: 'https://www.americatv.com.pe/noticias/actualidad/prohiben-llamadas-spam-y-multas-superaran-s-2-millones-n506289',
          },
        ],
      },
    ],
    langs: ES,
    langNote:
      'Peruvian Spanish is clear and formal on business calls. Use usted and ask for a Peruvian sample.',
    steps: [
      {
        title: 'Build the inbound path first',
        body: 'An AI agent that answers every enquiry at once is fully inside the law.',
      },
      {
        title: 'Capture consent where the consumer starts',
        body: 'A web form or WhatsApp message they send, with the text and time stored.',
      },
      {
        title: 'Make withdrawal one sentence',
        body: '“No me llamen más” ends the call and blocks the number.',
      },
      {
        title: 'Audit your call-centre partners',
        body: 'Indecopi pursues the brand as well as the caller.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'In Peru, may a company make one call to ask a consumer for permission to send offers?',
      options: ['Yes, once', 'No, the first contact is itself prohibited', 'Yes, on weekdays'],
      answer: 1,
      why: 'Consent must come from the consumer’s own initiative. A first contact by the company to obtain it is banned.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Peru?',
        a: 'Not to consumers. Since 2025 the consumer code prohibits commercial calls without prior consent given on the consumer’s own initiative, and a first contact to ask for consent is also banned. Fines reach 450 UIT. Calls to people who asked to be contacted are allowed. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Peru?',
        a: 'It is no longer the main control. Because unsolicited commercial calls are prohibited outright, the question is whether you hold the consumer’s own prior consent, not whether they are on a list.',
      },
    ],
  },
  {
    slug: 'uruguay',
    name: 'Uruguay',
    inName: 'in Uruguay',
    region: 'Latin America',
    gdp: 25216,
    growth: 1.8,
    pop: 3.4,
    answer:
      'Yes, if you register with the regulator and check its list before every campaign. Uruguay’s Registro Nacional “No llame”, created in 2021 and run by the telecom regulator URSEC, must be consulted before any sales contact, and the rule applies to callers inside or outside the country. By the end of February 2025, 365,738 numbers were on it, which is a large share of a country of 3.4 million people.',
    trap: {
      title: 'Calling from abroad does not exempt you',
      body: 'The decree covers entities that contact people from inside the national territory or outside it. An offshore call centre or an AI platform hosted elsewhere still has to register with URSEC and consult the list.',
    },
    consent: 'Opt-out register, consulted before each contact',
    register: 'Registro Nacional No llame (URSEC)',
    watchdogs: 'URSEC (telecom)',
    rules: [
      {
        title: 'Consult the register before you contact anyone',
        body: 'Article 181 of Ley 19.996 created the register. Decree 132/022 makes consulting it mandatory before any contact to advertise, offer, sell or give away goods or services. Callers must first register with URSEC.',
        tone: 'sun',
        src: [
          { label: 'IMPO, Decreto 132/022', url: 'https://impo.com.uy/bases/decretos/132-2022' },
          {
            label: 'gub.uy, consulting the register',
            url: 'https://www.gub.uy/tramites/consulta-registro-nacional-no-llame',
          },
        ],
      },
      {
        title: 'Show your number or say who you are',
        body: 'Calls must come from a number visible on caller ID, or the caller must give the name of the call-centre company and the brand it is calling for.',
        tone: 'blue',
        src: [
          {
            label: 'IMPO, Decreto 132/022, obligations',
            url: 'https://impo.com.uy/bases/decretos/132-2022/4',
          },
        ],
      },
      {
        title: 'Fines follow a published formula',
        body: 'URSEC’s protocol sets how fines are calculated for contacting registered numbers or calling outside the permitted hours.',
        tone: 'leaf',
        src: [
          {
            label: 'URSEC, Resolución 275/023',
            url: 'https://www.gub.uy/unidad-reguladora-servicios-comunicaciones/institucional/normativa/resolucion-n-275023-protocolo-actuacion-del-registro-llame-comprende',
          },
        ],
      },
      {
        title: '365,738 numbers and 4,103 complaints',
        body: 'URSEC’s count at 28 February 2025: 365,738 numbers registered, 186 companies had consulted the register, and 4,103 complaints had been received.',
        tone: 'white',
        src: [
          {
            label: 'URSEC, updated register data',
            url: 'https://www.gub.uy/unidad-reguladora-servicios-comunicaciones/comunicacion/noticias/datos-actualizados-del-registro-nacional-llame',
          },
        ],
      },
    ],
    langs: ES,
    langNote:
      'Uruguayan Spanish is close to Argentina’s: vos, not tú. Ask for a Rioplatense sample.',
    steps: [
      { title: 'Register with URSEC', body: 'It is the entry ticket to consult the list.' },
      {
        title: 'Consult the latest list before each campaign',
        body: 'The decree says before the contact, not monthly.',
      },
      { title: 'Show a visible number', body: 'No withheld caller ID.' },
      {
        title: 'Check the permitted hours',
        body: 'Fines also apply to calls outside them; confirm the window with URSEC before scheduling.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Does Uruguay’s No llame rule apply to a call centre that phones Uruguayans from another country?',
      options: ['No, only local companies', 'Yes, inside or outside the national territory'],
      answer: 1,
      why: 'The decree covers entities contacting people from within the national territory or from outside it.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Uruguay?',
        a: 'We found no ban on AI voice calls. Callers must register with URSEC and consult the Registro Nacional No llame before any sales contact, show a visible number or identify themselves, and keep to the permitted hours. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Uruguay?',
        a: 'Yes. The Registro Nacional “No llame”, created by Article 181 of Ley 19.996 in 2021 and run by URSEC. Registration is free.',
      },
    ],
  },
]
