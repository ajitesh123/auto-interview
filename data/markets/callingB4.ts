// Batch 5 of AI calling countries, researched 10 Dec 2026: Japan, South Korea, New Zealand, Pakistan.
import type { Market } from './aiCalling'

export const B4: Market[] = [
  {
    slug: 'japan',
    name: 'Japan',
    inName: 'in Japan',
    region: 'East Asia',
    gdp: 35951,
    growth: 1.2,
    pop: 123.4,
    answer:
      'Yes, under rules about how the call is run more than whether it may be made. Japan’s Act on Specified Commercial Transactions has a chapter on telemarketing sales. Before any pitch, the caller must clearly state the seller’s name, that the purpose is to solicit a contract, and what is being sold. If the person indicates they do not want to enter a contract, soliciting them again is prohibited. We did not find a national do-not-call register.',
    trap: {
      title: 'One “no” closes the door',
      body: 'Retry logic is built into most diallers. In Japan, once a person has shown they are unwilling, calling back to try again is itself the violation. A “no” has to become a permanent block for that offer.',
    },
    consent: 'Disclosure before the pitch; no re-solicitation after a refusal',
    register: 'None found',
    watchdogs: 'Consumer Affairs Agency and METI (specified commercial transactions), PPC (data)',
    rules: [
      {
        title: 'Say who you are and why, before you pitch',
        body: 'Prior to solicitation, the seller or service provider must clearly indicate its name, the fact that the purpose is to solicit a sales or service contract, and the type of goods, rights or services.',
        tone: 'sun',
        src: [
          {
            label: 'Act on Specified Commercial Transactions, English translation (PDF)',
            url: 'https://www.japaneselawtranslation.go.jp/en/laws/download/4646/09/s51Aa000570404en17.0_h28A60.pdf',
          },
        ],
      },
      {
        title: 'No soliciting someone who has said no',
        body: 'The Act prohibits soliciting the business of a person who has indicated an unwillingness to enter into a contract.',
        tone: 'blue',
        src: [
          {
            label: 'Act on Specified Commercial Transactions, Japanese Law Translation',
            url: 'https://www.japaneselawtranslation.go.jp/ja/laws/view/2065/en',
          },
        ],
      },
      {
        title: 'Getting someone to call you counts too',
        body: 'Telemarketing sales include cases where you ask a person to phone you without telling them the purpose is to solicit a contract, by phone, post, fax or electronic message. A “please call us back” message that hides the sales purpose does not take you outside the Act.',
        tone: 'leaf',
        src: [
          {
            label: 'Order for Enforcement of the Act, English translation (PDF)',
            url: 'https://www.japaneselawtranslation.go.jp/en/laws/download/4864/09/s51Bc002950403en16.0_r6C22.pdf',
          },
        ],
      },
    ],
    langs: [
      { name: 'Japanese', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'Japanese sales calls depend on keigo, the polite register. Have a native speaker judge a full sample call, not a single sentence.',
    steps: [
      {
        title: 'Script the three disclosures first',
        body: 'Name, sales purpose, what is offered. In the opening seconds.',
      },
      { title: 'Turn every refusal into a block', body: 'No automatic redial after a “no”.' },
      {
        title: 'State the purpose in call-back messages',
        body: 'Voicemail and SMS that ask for a call back must say it is about a sale.',
      },
      {
        title: 'Review the keigo',
        body: 'Politeness errors cost more trust here than anywhere else on this list.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'A person in Japan tells your agent they are not interested. What may you do next week?',
      options: ['Call again with a better offer', 'Not solicit them again for that contract'],
      answer: 1,
      why: 'The Act prohibits soliciting a person who has indicated an unwillingness to enter into the contract.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Japan?',
        a: 'We found no ban on AI voice calls. The Act on Specified Commercial Transactions requires the caller to state its name, the sales purpose and the product before soliciting, and prohibits soliciting again after a refusal. Personal data is covered by the Act on the Protection of Personal Information. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Japan?',
        a: 'We did not find a national do-not-call register in the sources we read on 10 Dec 2026. The control is the ban on re-soliciting anyone who has refused.',
      },
    ],
  },
  {
    slug: 'south-korea',
    name: 'South Korea',
    inName: 'in South Korea',
    region: 'East Asia',
    gdp: 36227,
    growth: 1.0,
    pop: 51.7,
    answer:
      'Yes, as a registered telemarketer that checks the government’s do-not-call system. Korea’s Fair Trade Commission runs a refusal-registration system under the Door-to-Door Sales Act. Telemarketing businesses have to report to the authorities, keep a list of their salespeople and preserve records of calls. When a telemarketer makes a voice call, it must tell the person where it got their personal information.',
    trap: {
      title: '“Where did you get my number?” has a required answer',
      body: 'Voice telemarketing is allowed without prior opt-in only when the caller tells the recipient the source of their personal information. An AI agent that cannot answer that question on the call is outside the exception.',
    },
    consent: 'Source-of-data notice on the call; do-not-call check',
    register: 'KFTC do-not-call system (donotcall.go.kr)',
    watchdogs: 'KFTC (telemarketing), PIPC (data), KCC (network act)',
    rules: [
      {
        title: 'A government do-not-call system',
        body: 'Article 42 of the Door-to-Door Sales Act set up a system where people register their refusal to receive telemarketing calls. It is run under the Fair Trade Commission at donotcall.go.kr.',
        tone: 'sun',
        src: [
          {
            label: 'Japan Cabinet Office, material on Korea’s system (PDF, Japanese)',
            url: 'https://www.cao.go.jp/consumer/history/03/kabusoshiki/tokusho/doc/20150610_sankou2_1.pdf',
          },
        ],
      },
      {
        title: 'Tell them where the number came from',
        body: 'Under Article 50 of the Network Act, telemarketers may make voice calls when they notify recipients of the source from which their personal information was collected.',
        tone: 'blue',
        src: [
          {
            label: 'Baker McKenzie, South Korea: direct marketing',
            url: 'https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/asia-pacific/south-korea/topics/cookies-online-tracking-and-direct-marketing',
          },
        ],
      },
      {
        title: 'Report, list your callers, keep the recordings',
        body: 'The Door-to-Door Sales Act requires telemarketing businesses to report, to prepare a list of telemarketing salespersons, to give consumers set information, and to preserve records of conversations.',
        tone: 'leaf',
        src: [
          {
            label: 'Korea Legislation Research Institute, Act on Door-to-Door Sales',
            url: 'https://elaw.klri.re.kr/eng_service/lawViewTitle.do?hseq=69406',
          },
        ],
      },
      {
        title: 'The data law reaches foreign companies',
        body: 'The Personal Information Protection Act is understood to apply to companies established abroad that process personal information in Korea. The regulator is the Personal Information Protection Commission.',
        tone: 'white',
        src: [
          {
            label: 'Linklaters, Data Protected: Republic of Korea',
            url: 'https://www.linklaters.com/insights/data-protected/data-protected---republic-of-korea',
          },
        ],
      },
    ],
    langs: [
      { name: 'Korean', status: 'live' },
      { name: 'English', status: 'live' },
    ],
    langNote:
      'Korean has speech levels. Set the agent to the formal polite level for customers and have a native speaker check a sample.',
    steps: [
      { title: 'Report as a telemarketing business', body: 'Before the first campaign.' },
      { title: 'Check the do-not-call system', body: 'Scrub every list.' },
      {
        title: 'Put the data source in the script',
        body: 'The agent states it early and can repeat it on request.',
      },
      {
        title: 'Keep call records',
        body: 'The Act requires preserving records of conversations, which an AI platform does by default.',
      },
    ],
    seen: [],
    local: [],
    quiz: {
      q: 'What must a telemarketer tell a person on a voice call in South Korea?',
      options: [
        'Their own home address',
        'Where the caller got the person’s information',
        'The call centre’s headcount',
      ],
      answer: 1,
      why: 'Voice telemarketing is permitted where the caller notifies the recipient of the source of personal information collection.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in South Korea?',
        a: 'We found no ban on AI voice calls. Telemarketers must report under the Door-to-Door Sales Act, check the Fair Trade Commission’s do-not-call system, tell recipients the source of their personal information, and keep call records. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in South Korea?',
        a: 'Yes. The Fair Trade Commission’s refusal-registration system for telemarketing, at donotcall.go.kr.',
      },
    ],
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    inName: 'in New Zealand',
    region: 'Oceania',
    gdp: 49591,
    growth: 0.5,
    pop: 5.3,
    answer:
      'Yes. New Zealand is one of the most open markets on this list for voice calls. Its spam law, the Unsolicited Electronic Messages Act 2007, does not cover voice telemarketing. There is no government do-not-call register; the Marketing Association runs a voluntary one for consumers. What does bind you is the Fair Trading Act: a sale over NZ$100 made on an uninvited call comes with disclosure duties and a five-working-day cooling-off period.',
    trap: {
      title: 'The call is easy; the sale has strings',
      body: 'Because calling is lightly regulated, teams forget the sale itself is not. If your AI agent closes a consumer sale over $100 on an uninvited call, the customer can cancel within five working days and you must have told them so.',
    },
    consent: 'No consent rule for voice; uninvited direct sale rules on the sale',
    register: 'Marketing Association Do Not Call register (voluntary, consumers)',
    watchdogs: 'Commerce Commission (Fair Trading Act), Privacy Commissioner',
    rules: [
      {
        title: 'The spam law leaves voice calls out',
        body: 'The Department of Internal Affairs says the Unsolicited Electronic Messages Act 2007 covers email, fax, instant messaging and text, and does not cover voice telemarketing.',
        tone: 'sun',
        src: [
          {
            label: 'Department of Internal Affairs, New Zealand spam law',
            url: 'https://www.dia.govt.nz/Spam-NZ-Spam-Law',
          },
        ],
      },
      {
        title: 'Uninvited direct sales: disclosure and five working days',
        body: 'Since 17 June 2014 the Fair Trading Act covers telemarketing sales. For sales over $100 negotiated on a call the consumer did not invite, set information must be given and the consumer has five working days to cancel.',
        tone: 'blue',
        src: [
          {
            label: 'Commerce Commission, selling over the phone',
            url: 'https://comcom.govt.nz/business/dealing-with-typical-situations/mobile-trading-and-door-to-door-selling/selling-over-the-phone-or-door-to-door',
          },
          {
            label: 'Consumer NZ, nuisance calls',
            url: 'https://www.consumer.org.nz/articles/nuisance-calls',
          },
        ],
      },
      {
        title: 'A voluntary Do Not Call register',
        body: 'The Marketing Association runs a free Do Not Call service for consumers, not businesses. Its members check it regularly; it is good practice for everyone else.',
        tone: 'leaf',
        src: [
          {
            label: 'Marketing Association, Do Not Call',
            url: 'https://marketing.org.nz/do-not-call-do-not-mail',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Māori', status: 'none' },
    ],
    langNote:
      'English covers the market. Check how the agent pronounces Māori place names and personal names; getting them wrong is noticed.',
    steps: [
      {
        title: 'Scrub against the Do Not Call register anyway',
        body: 'It is voluntary, cheap and expected.',
      },
      {
        title: 'Script the uninvited-sale disclosures',
        body: 'Including the right to cancel within five working days.',
      },
      {
        title: 'Send the agreement in writing',
        body: 'The Fair Trading Act rules cover what the consumer must receive.',
      },
      { title: 'Practise the place names', body: 'Whangārei, Taupō, Ōtaki: test them.' },
    ],
    seen: [
      'talkify.nz',
      'lunacal.ai',
      'ringjenny.com',
      'kordia.co.nz',
      '2talk.co.nz',
      'softwareadvice.co.nz',
      'heyjodie.com',
      'incendo.co.nz',
    ],
    local: ['Talkify NZ', '2talk', 'Kordia'],
    quiz: {
      q: 'Does New Zealand’s anti-spam law cover voice telemarketing calls?',
      options: ['Yes', 'No, only email, fax, messaging and text'],
      answer: 1,
      why: 'The Unsolicited Electronic Messages Act 2007 does not cover voice telemarketing.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in New Zealand?',
        a: 'Yes, in the sources we read. Voice telemarketing is outside the Unsolicited Electronic Messages Act. The Fair Trading Act’s uninvited direct sale rules apply to consumer sales over $100 made on the call, and the Privacy Act 2020 applies to personal information. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in New Zealand?',
        a: 'Only a voluntary one, run by the Marketing Association for consumers. There is no government register.',
      },
    ],
  },
  {
    slug: 'pakistan',
    name: 'Pakistan',
    inName: 'in Pakistan',
    region: 'South Asia',
    gdp: 1596,
    growth: 3.7,
    pop: 255.2,
    answer:
      'Yes, after checking the Do Not Call Register that every mobile operator keeps. The telecom regulator PTA’s 2009 regulations on spam and unsolicited communication make operators run a Do Not Call Register, which people join by texting “reg” to 3627, and take spam reports on 9000. In 2021 PTA ordered the four mobile operators to enforce the register properly. With 255 million people, Pakistan is one of the largest markets on this list. Urdu is understood by a Tough Tongue AI agent but has no realtime voice yet; English is covered.',
    trap: {
      title: 'The register lives with the operators',
      body: 'There is no single download. Each mobile operator keeps its own Do Not Call Register and blocks or penalises senders through its own procedures, so compliance runs through the carrier you call from.',
    },
    consent: 'Do Not Call Register check through the operator',
    register: 'Do Not Call Register (SMS “reg” to 3627)',
    watchdogs: 'PTA (telecom)',
    rules: [
      {
        title: 'Operators must run a Do Not Call Register',
        body: 'The Protection from Spam, Unsolicited, Fraudulent and Obnoxious Communication Regulations 2009 require all telecom operators to set procedures against spam and to establish a Do Not Call Register so subscribers can avoid telemarketing calls.',
        tone: 'sun',
        src: [
          {
            label: 'PTA press release on the regulations',
            url: 'https://www.pta.gov.pk/en/media-center/single-media/pta-issues-regulations-for-unsolicited-and-obnoxious-communications',
          },
        ],
      },
      {
        title: 'Text “reg” to 3627; report spam on 9000',
        body: 'People register a number by sending “reg” to 3627, and report spam through short code 9000.',
        tone: 'blue',
        src: [
          {
            label: 'vLex, PTA measures to block spam',
            url: 'https://pk.vlex.com/vid/pta-introduces-measures-to-863446437',
          },
          {
            label: 'ITU, PTA presentation on consumer protection (PDF)',
            url: 'https://www.itu.int/en/ITU-D/Regional-Presence/AsiaPacific/Documents/Events/2016/Jul-RR-ITP/04-Sajjad_Latif_Awan.pdf',
          },
        ],
      },
      {
        title: '2021: enforce it “in letter and spirit”',
        body: 'After a hearing on spam and unsolicited communication, PTA directed all four cellular operators to implement the Do Not Call Register in letter and spirit.',
        tone: 'leaf',
        src: [
          {
            label: 'ProPakistani, PTA orders telcos to implement DNCR',
            url: 'https://propakistani.pk/2021/11/08/pta-orders-telcos-to-implement-dncr-in-letter-spirit/',
          },
        ],
      },
    ],
    langs: [
      { name: 'English', status: 'live' },
      { name: 'Urdu', status: 'listen', note: 'The agent can understand it; no realtime voice' },
      { name: 'Hindi', status: 'live', note: 'Close to spoken Urdu; test before relying on it' },
      { name: 'Punjabi', status: 'none' },
    ],
    langNote:
      'Urdu is the gap. English works for banks, software and B2B. For consumer calls, hear how an agent handles Urdu speakers in the demo before you commit.',
    steps: [
      {
        title: 'Ask your operator how it applies the register',
        body: 'And what gets a sender grey-listed.',
      },
      { title: 'Use registered business numbers', body: 'Not personal SIMs.' },
      { title: 'Start with English-speaking segments', body: 'Covered today.' },
      {
        title: 'Honour “stop” on the call',
        body: 'Block the number yourself; do not wait for the operator.',
      },
    ],
    seen: [
      'upliftai.org',
      'voiceinfra.ai',
      'visionnexera.com',
      'telecho.io',
      'echo.blutec.ai',
      'convexinteractive.com',
    ],
    local: ['Uplift AI', 'TelEcho'],
    quiz: {
      q: 'How does someone in Pakistan join the Do Not Call Register?',
      options: ['Text “reg” to 3627', 'Call 9000', 'Visit a PTA office'],
      answer: 0,
      why: 'Registration is by SMS “reg” to 3627. Short code 9000 is for reporting spam.',
    },
    faqs: [
      {
        q: 'Is AI cold calling legal in Pakistan?',
        a: 'We found no ban on AI voice calls. PTA’s 2009 regulations require operators to run a Do Not Call Register and act on unsolicited communication, so calls to registered numbers should not be made. The sources we read do not describe a general data protection law in force. This is not legal advice.',
      },
      {
        q: 'Is there a do-not-call list in Pakistan?',
        a: 'Yes. The Do Not Call Register kept by each mobile operator under PTA’s regulations; people join by texting “reg” to 3627.',
      },
      {
        q: 'Can an AI agent speak Urdu?',
        a: 'On Tough Tongue AI’s public list on 10 Dec 2026, Urdu is supported for speech recognition only, not as a realtime voice. English is in the realtime list.',
      },
    ],
  },
]
