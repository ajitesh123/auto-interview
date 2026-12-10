// Batch 4 of AI calling countries, researched 10 Dec 2026: Ireland, Poland, Belgium, Switzerland.
import type { Market } from './aiCalling'

export const B3: Market[] = [
  {
    slug: 'ireland',
    name: 'Ireland',
    inName: 'in Ireland',
    region: 'Europe',
    gdp: 131592,
    growth: 12.3,
    pop: 5.5,
    answer:
      'For mobiles, only with consent; for landlines, after checking the opt-out register. Ireland’s ePrivacy Regulations (S.I. 336 of 2011) prohibit marketing calls to mobile phones unless the person has told the caller they consent, or a general consent is recorded for that number in the National Directory Database. Mobile operators opt all their subscribers out by default. Landline numbers on the NDD opt-out register must not be called, and breaking the rules is a criminal offence.',
    trap: {
      title: 'Mobiles and landlines follow opposite rules',
      body: 'A landline is callable unless it is on the opt-out register. A mobile is not callable unless there is consent. Most lists today are mobile numbers, so for most of your list the answer is consent first.',
    },
    consent: 'Mobiles: consent. Landlines: opt-out register',
    register: 'National Directory Database opt-out register',
    watchdogs: 'Data Protection Commission, ComReg (telecom)',
    rules: [
      {
        title: 'No marketing calls to mobiles without consent',
        body: 'Under S.I. 336 of 2011, marketing calls to mobile phones are prohibited unless the subscriber has notified the caller that they consent, or has consented generally and that is recorded in the National Directory Database for the number.',
        tone: 'sun',
        src: [
          {
            label: 'Data Protection Commission FAQ on mobiles',
            url: 'https://dataprotection.ie/en/faqs/direct-marketing/can-my-mobile-phone-be-targeted-marketing-phone-calls',
          },
          {
            label: 'ComReg, unsolicited contacts and the NDD',
            url: 'https://comreg.ie/advice-information/unsolicited-contacts-national-directory-database/',
          },
        ],
      },
      {
        title: 'Landlines: check the NDD opt-out register',
        body: 'Marketers in Ireland may not call a landline number recorded on the NDD opt-out register for direct marketing. Ex-directory numbers are placed on it automatically.',
        tone: 'blue',
        src: [
          {
            label: 'Data Protection Commission, NDD FAQs',
            url: 'https://dataprotection.ie/en/organisations/rules-electronic-and-direct-marketing/ndd-faqs',
          },
        ],
      },
      {
        title: 'Two regulators, and it is an offence',
        body: 'Complaints go to the Data Protection Commission, which may prosecute persistent offenders, or to ComReg, which can issue enforceable directions. Regulation 13 sits alongside the GDPR.',
        tone: 'leaf',
        src: [
          {
            label: 'Data Protection Commission, direct marketing',
            url: 'https://dataprotection.ie/en/dpc-guidance/blogs/direct-marketing-what-you-need-know-about-direct-marketing',
          },
          {
            label: 'S.I. No. 336 of 2011',
            url: 'https://www.irishstatutebook.ie/eli/2011/si/336/made/en/print',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Irish', status: 'none' },
    ],
    langNote:
      'English covers business in Ireland. Test the agent on Irish accents and place names before launch.',
    steps: [
      { title: 'Split your list into mobile and landline', body: 'They need different checks.' },
      { title: 'Mobile: consent on file, per number', body: 'Given to you, not to a list broker.' },
      { title: 'Landline: check the NDD opt-out register', body: 'Before each campaign.' },
      {
        title: 'Stop on request',
        body: 'A person can tell you directly to stop, whatever the register says.',
      },
    ],
    seen: [
      'auxy.ai',
      'digitalwell.com',
      'echo.blutec.ai',
      'yam.ie',
      'a63digital.com',
      'thinnest.ai',
    ],
    local: ['DigitalWell', 'YAM'],
    quiz: {
      q: 'In Ireland, may you make a marketing call to a mobile number that is not on any opt-out list?',
      options: ['Yes, it is not opted out', 'Only if the person consented'],
      answer: 1,
      why: 'Marketing calls to mobiles are prohibited unless the person consented; mobile operators opt their subscribers out by default.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Ireland?',
        a: 'We found no ban on AI voice calls. Marketing calls to mobiles need the person’s consent, landlines on the NDD opt-out register must not be called, and breaches of Regulation 13 of S.I. 336 of 2011 are an offence. Automated calling machines have their own consent rule in the same regulation, so take advice on how an AI agent is classed. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Ireland?',
        a: 'Yes, the opt-out register of the National Directory Database, for landlines. Mobiles are opted out by default and need consent instead.',
      },
    ],
  },
  {
    slug: 'poland',
    name: 'Poland',
    inName: 'in Poland',
    region: 'Europe',
    gdp: 28420,
    growth: 3.6,
    pop: 36.4,
    answer:
      'Only with prior consent, and you may not call to ask for it. Poland’s Electronic Communications Law has applied since 10 November 2024. Article 398 prohibits using automatic calling systems or phones for commercial information and direct marketing without prior consent, and the regulators have confirmed that a contact made to obtain consent is itself not allowed. Three authorities share enforcement: UKE, UOKiK and the data regulator UODO.',
    trap: {
      title: '“May I tell you about our offer?” is already a breach',
      body: 'The opening question that many scripts use to get consent on the call does not work in Poland. Decisions of UKE and UOKiK treat the consent-seeking contact as unlawful marketing in its own right.',
    },
    consent: 'Prior consent; no calls to obtain it',
    register: 'None found; consent is the control',
    watchdogs: 'UKE (telecom), UOKiK (consumer), UODO (data)',
    rules: [
      {
        title: 'Article 398: one consent for marketing by phone',
        body: 'The Electronic Communications Law of 12 July 2024 came into force on 10 November 2024, replacing the Telecommunications Act. Article 398 bars automatic calling systems and terminal equipment from being used for commercial information, including direct marketing, without prior consent.',
        tone: 'sun',
        src: [
          {
            label: 'Linklaters, Data Protected: Poland',
            url: 'https://www.linklaters.com/insights/data-protected/data-protected---poland',
          },
          {
            label: 'Shoper, what the new law means',
            url: 'https://investors.shoper.pl/en/press-office/nowe-prawo-komunikacji-elektronicznej-co-to-oznacza-dla-branzy-e-commerce',
          },
        ],
      },
      {
        title: 'No contact to collect consent',
        body: 'A government reply to parliament in 2025 states that contact made in order to obtain consent is not permitted either, as decisions of the heads of UKE and UOKiK have confirmed.',
        tone: 'blue',
        src: [
          {
            label: 'Sejm, reply to interpellation 12337 (PDF, Polish)',
            url: 'https://api.sejm.gov.pl/sejm/term10/interpellations/attachment/ATTDMGHNP/i12337-o1.pdf',
          },
        ],
      },
      {
        title: 'Fines for telemarketing without consent continue',
        body: 'The consumer authority UOKiK announced fines in 2026 for telemarketing without consumers’ consent, with the message that holding a phone number does not mean you may call it.',
        tone: 'leaf',
        src: [
          {
            label: 'UOKiK, telemarketing news',
            url: 'https://uokik.gov.pl/public/en/tag/telemarketing',
          },
        ],
      },
    ],
    langs: [
      { name: 'Polish', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'Polish uses formal address (Pan, Pani) on business calls. Set that in the agent’s instructions.',
    steps: [
      {
        title: 'Collect consent off the phone',
        body: 'Web form, email reply or contract clause, with proof.',
      },
      { title: 'Remove “can I ask for your consent” openers', body: 'They are the breach.' },
      {
        title: 'Make withdrawal easy at any time',
        body: 'One sentence on the call ends future calls.',
      },
      {
        title: 'Check list suppliers’ consent wording',
        body: 'Consent has to name your company or be specific enough to cover it.',
      },
    ],
    seen: [
      'ciunkos.com',
      'famulor.io',
      'getjarvis.eu',
      'fetchersolutions.pl',
      'lumay.ai',
      'ondial.ai',
      'retellai.com',
    ],
    local: ['Jarvis', 'Ondial'],
    quiz: {
      q: 'In Poland, can you phone someone just to ask for their consent to marketing calls?',
      options: ['Yes, once', 'No, that contact is itself not allowed'],
      answer: 1,
      why: 'Regulators’ decisions confirm that contact made to obtain consent is not permitted.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Poland?',
        a: 'Not without prior consent. Article 398 of the Electronic Communications Law, in force since 10 November 2024, prohibits direct marketing by automatic calling systems or phone without prior consent, and a call made to obtain the consent is not allowed either. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Poland?',
        a: 'We did not find a national do-not-call register on 10 Dec 2026. The system is opt-in: without prior consent the call should not be made.',
      },
    ],
  },
  {
    slug: 'belgium',
    name: 'Belgium',
    inName: 'in Belgium',
    region: 'Europe',
    gdp: 60750,
    growth: 1.0,
    pop: 11.9,
    answer:
      'Yes, if you buy a licence for the Do Not Call Me list and scrub against it first. Since 2014 Belgium’s Code of Economic Law has let any phone subscriber, person or company, object to marketing calls by registering on the list, and every company running phone campaigns must use it. That covers customers and prospects, consumer and business numbers. Parliament is considering a bill to move to an opt-in system.',
    trap: {
      title: 'The list covers business numbers too',
      body: 'In many countries do-not-call lists protect consumers only. In Belgium legal persons can register, so a B2B campaign needs the same scrub as a consumer one.',
    },
    consent: 'Opt-out list, mandatory licence; opt-in bill pending',
    register: 'Do Not Call Me list (DNCM)',
    watchdogs: 'FPS Economy (Economic Inspectorate), BIPT (telecom), APD/GBA (data)',
    rules: [
      {
        title: 'You must use the Do Not Call Me list',
        body: 'Articles VI.111 to VI.114 of the Code of Economic Law oblige all companies setting up commercial phone campaigns to use the list. Since 31 May 2014, natural and legal persons can register their numbers.',
        tone: 'sun',
        src: [
          {
            label: 'DNCM, legislation',
            url: 'https://www.dncm.be/en/purchase_the_list/legislation',
          },
        ],
      },
      {
        title: 'A licence is a legal requirement before the first call',
        body: 'The non-profit DNCM was recognised by Royal Decree in June 2015 to manage licences. Whether you call customers or prospects, B2B or B2C, listed numbers have to come out of your contact lists.',
        tone: 'blue',
        src: [{ label: 'Do Not Call Me', url: 'https://dncm.be' }],
      },
      {
        title: 'Opt-in is on the table',
        body: 'A bill filed in October 2025 would amend the Code to fight unwanted cold calling more effectively. The telecom regulator BIPT gave its opinion on 25 November 2025.',
        tone: 'leaf',
        src: [
          {
            label: 'BIPT opinion on bill 1081',
            url: 'https://bipt.be/consumers/publication/opinion-of-25-november-2025-on-bill-no-1081-001-of-3-october-2025-amending-the-code-of-economic-law-in-order-to-combat-unwanted-cold-calling-more-effectively',
          },
        ],
      },
    ],
    langs: [
      { name: 'Dutch', status: 'live' },
      { name: 'French', status: 'live' },
      { name: 'German', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'Language follows region: Dutch in Flanders, French in Wallonia, both in Brussels. Let the agent open in the likely language and switch on request.',
    steps: [
      { title: 'Buy the DNCM licence', body: 'Register your company on the platform first.' },
      { title: 'Scrub consumer and business lists', body: 'Both are covered.' },
      { title: 'Pick the opening language by postcode', body: 'Then offer the other one.' },
      {
        title: 'Build for opt-in now',
        body: 'If the bill passes, consent records will be what you need.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Can a Belgian company put its own office number on the Do Not Call Me list?',
      options: ['No, consumers only', 'Yes, legal persons can register too'],
      answer: 1,
      why: 'The Code of Economic Law gives all subscribers, natural and legal persons, the option to object.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Belgium?',
        a: 'We found no ban on AI voice calls. Companies must hold a Do Not Call Me licence and must not call listed numbers for commercial offers, and the GDPR applies to the data. A bill to switch to opt-in is before parliament. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Belgium?',
        a: 'Yes. The Do Not Call Me list, managed by the non-profit DNCM under the Code of Economic Law. People and companies can both register.',
      },
    ],
  },
  {
    slug: 'switzerland',
    name: 'Switzerland',
    inName: 'in Switzerland',
    region: 'Europe',
    gdp: 114769,
    growth: 1.3,
    pop: 9.1,
    answer:
      'Only to existing customers or people who agreed, for most numbers. Swiss unfair-competition law makes it unfair to make marketing calls to anyone whose directory entry carries an asterisk and, since 1 January 2021, to anyone with no directory entry at all, which is most mobile numbers, unless there is an existing business relationship. Automated advertising calls are treated as spam and need consent. The caller must also display a number that is listed in the directory.',
    trap: {
      title: 'No directory entry now means “do not call”',
      body: 'Before 2021 only the asterisk protected people. Now an unlisted number is treated the same way, so nearly every mobile number is off limits for cold marketing.',
    },
    consent: 'No calls to asterisk or unlisted numbers without a business relationship',
    register: 'Asterisk in the phone directory; SDV Robinson list',
    watchdogs: 'SECO (unfair competition), BAKOM/OFCOM (telecom)',
    rules: [
      {
        title: 'Asterisk and unlisted numbers are protected',
        body: 'Article 3(1)(u) of the Unfair Competition Act makes telemarketing to people with an asterisk entry unfair unless there is a pre-existing business relationship. Since 1 January 2021, people without a directory entry are treated the same way.',
        tone: 'sun',
        src: [
          {
            label: 'Schellenberg Wittmer, stricter telemarketing rules',
            url: 'https://www.swlegal.com/en/insights/newsletter-detail/stricter-fairness-rules-for-telemarketing-in-switz/',
          },
          {
            label: 'SECO, unsolicited advertising calls (German)',
            url: 'https://www.seco.admin.ch/de/unerbetene-werbeanrufe',
          },
        ],
      },
      {
        title: 'Automated advertising calls are spam',
        body: 'The telecom office says a call from a human agent is not spam, but canvassing with recordings is banned, and automated telemarketing follows the same consent rules as email marketing.',
        tone: 'blue',
        src: [
          {
            label: 'BAKOM, when is mass sending allowed',
            url: 'https://www.bakom.admin.ch/en/when-is-mass-sending-allowed',
          },
          {
            label: 'Chambers, Advertising & Marketing 2025: Switzerland',
            url: 'https://gpg-pdf.chambers.com/Advertising-and-Marketing-2025/285/',
          },
        ],
      },
      {
        title: 'Show a listed number, and do not use tainted data',
        body: 'It is prohibited to make advertising calls without displaying a number that is listed in the directory and that the caller may use, and to rely on information obtained by breaking these rules.',
        tone: 'leaf',
        src: [
          {
            label: 'Chambers, Advertising & Marketing 2025: Switzerland',
            url: 'https://gpg-pdf.chambers.com/Advertising-and-Marketing-2025/285/',
          },
        ],
      },
    ],
    langs: [
      { name: 'German', status: 'live', note: 'Swiss German dialects are not listed separately' },
      { name: 'French', status: 'live' },
      { name: 'Italian', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'People in German-speaking Switzerland speak dialect but accept standard German on business calls. Ask for a sample and judge it with a local colleague.',
    steps: [
      {
        title: 'Limit outbound to customers and opted-in leads',
        body: 'That is what the law leaves open.',
      },
      { title: 'Treat the AI agent as automated', body: 'Get consent, as you would for email.' },
      {
        title: 'Display a directory-listed number',
        body: 'Hidden or borrowed numbers are a breach on their own.',
      },
      {
        title: 'Choose language by canton',
        body: 'German, French or Italian, with English as a fallback.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'Since 2021, how does Swiss law treat a mobile number that is not in the phone directory?',
      options: ['Free to call', 'Like a number with an asterisk: no cold marketing calls'],
      answer: 1,
      why: 'From 1 January 2021 numbers without a directory entry are protected in the same way as asterisk entries.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Switzerland?',
        a: 'Hardly ever. Marketing calls to asterisk entries and to unlisted numbers are unfair under Article 3(1)(u) of the Unfair Competition Act unless there is an existing business relationship, and automated advertising calls need consent. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Switzerland?',
        a: 'The asterisk in the phone directory does that job, and unlisted numbers are protected automatically. People without an entry can also join the SDV Robinson list.',
      },
    ],
  },
]
