/* Guesstimate practice: prompts, editable assumption chains, and an answer key of
   published numbers. Pure functions only (no React), so the page, the client tool and the
   tsx checks all compute the same numbers.

   Every estimate is (sum of terms) ÷ (global divisors), and every term is a chain of
   drivers that multiply or divide. Because each driver enters linearly or inversely, we can
   solve exactly for "the value this one assumption would need to hit the published number". */

export type Src = { label: string; url: string }
export type Op = 'mul' | 'div'
export type DriverKind = 'count' | 'pct' | 'num'

export type Driver = {
  id: string
  label: string
  /** Our worked-example value. Written knowing the published answer, so it shows the method, not how accurate first tries are. */
  value: number
  kind: DriverKind
  unit?: string
  hint?: string
  min: number
  max: number
  /** A known fact (population, days), not a guess: left out of the "easiest fix" pick. */
  known?: boolean
}

export type Term = { label: string; parts: { id: string; op: Op }[] }

export type Prompt = {
  slug: string
  short: string
  q: string
  /** The scope you would confirm with the interviewer before any number. */
  clarify: string
  unit: string
  locale: 'in' | 'us'
  /** A real interview where this (or a close variant) was asked. */
  reported?: { text: string; who: string; src: Src; date: string }
  drivers: Driver[]
  terms: Term[]
  divisors: string[]
  answer: {
    value: number
    asOf: string
    what: string
    src: Src
    quote: string
    primary: boolean
    derived?: string
    /** Exact figure as published, when the rounded lakh/crore form hides it. */
    display?: string
    also?: { text: string; src: Src }
  }
  /** What the gap usually teaches, shown after the reveal. */
  lesson: string
  /** A second angle the candidate can say out loud. */
  check: string
}

/* ------------------------------ sources ------------------------------ */
export const SOURCES = {
  rbi: {
    label: 'RBI, Payment System Indicators, Sep 2026',
    url: 'https://rbi.org.in/scripts/PSIUserView.aspx?Id=64',
  },
  idc: {
    label: 'IDC press release, 16 Feb 2026',
    url: 'https://www.idc.com/resource-center/press-releases/india-smartphone-market-2025-2026/',
  },
  pumps: {
    label: 'Outlook Business citing PPAC, 25 Dec 2025',
    url: 'https://www.outlookbusiness.com/news/indias-petrol-pump-count-crosses-1-lakh-doubles-in-a-decade',
  },
  pibPumps: {
    label: 'PIB (Ministry of Petroleum), 13 Mar 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2239794&reg=48&lang=2',
  },
  rail: {
    label: 'PIB (Ministry of Railways), 1 Apr 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2247768&reg=3&lang=1',
  },
  flights: {
    label: 'PIB, Ministry of Civil Aviation Year End Review, 21 Jan 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2216972&lang=1&reg=3',
  },
  flightsYear: {
    label: 'PTI citing DGCA, 4 Feb 2026',
    url: 'https://www.theweek.in/wire-updates/business/2026/02/04/domestic-air-traffic-rises-to-16.69-crore-in-2025-indigo-market-share-slips-in-dec.amp.html',
  },
  dominos: {
    label: 'Indiantelevision.com on Jubilant FoodWorks Q2 FY27 results, 8 Oct 2026',
    url: 'https://indiantelevision.com/mam/jubilant-foodworks-q2-revenue-rises-11-9-per-cent-as-store-count-hits-3820/',
  },
  upi: {
    label: 'Free Press Journal citing NPCI, 2 Nov 2026',
    url: 'https://www.freepressjournal.in/business/upi-transactions-hit-2547-billion-in-october-value-soars-to-3153-lakh-crore',
  },
  siam: {
    label: 'Outlook Business citing SIAM, Apr 2026',
    url: 'https://www.outlookbusiness.com/industry/automobile-wholesales-in-india-clock-record-283-crore-units-in-fy26-siam',
  },
  bls: {
    label: 'US BLS, OEWS May 2023, SOC 49-9063',
    url: 'https://www.bls.gov/oes/2023/may/oes499063.htm',
  },
} satisfies Record<string, Src>

const S = SOURCES

/* ------------------------------ prompts ------------------------------ */
export const PROMPTS: Prompt[] = [
  {
    slug: 'atms-india',
    short: 'ATMs in India',
    q: 'How many ATMs are there in India?',
    clarify:
      'All cash machines: bank ATMs, cash recyclers and white-label ATMs. Estimate from demand: how many withdrawals a day, and how many one machine can serve.',
    unit: 'ATMs',
    locale: 'in',
    reported: {
      text: 'Guesstimate the number of ATMs in Mumbai.',
      who: 'Mastercard, Associate Consultant (Mumbai)',
      src: {
        label: 'Glassdoor',
        url: 'https://www.glassdoor.com/Interview/Mastercard-Interview-E3677-RVW98097137.htm',
      },
      date: 'Jun 2025',
    },
    drivers: [
      {
        id: 'pop',
        label: 'People in India',
        value: 1450000000,
        kind: 'count',
        min: 1e8,
        max: 2e9,
        known: true,
      },
      {
        id: 'adult',
        label: 'Share who are adults',
        value: 0.72,
        kind: 'pct',
        min: 0.01,
        max: 1,
        known: true,
      },
      {
        id: 'card',
        label: 'Adults with a debit card',
        value: 0.8,
        kind: 'pct',
        min: 0.01,
        max: 1,
      },
      {
        id: 'wd',
        label: 'Cash withdrawals per person',
        value: 1.5,
        kind: 'num',
        unit: 'a month',
        hint: 'UPI has cut cash use',
        min: 0.1,
        max: 30,
      },
      {
        id: 'days',
        label: 'Days in a month',
        value: 30,
        kind: 'num',
        min: 28,
        max: 31,
        known: true,
      },
      {
        id: 'cap',
        label: 'Withdrawals one ATM handles',
        value: 150,
        kind: 'num',
        unit: 'a day',
        hint: 'about one every 5–6 minutes, 14 hours a day',
        min: 10,
        max: 2000,
      },
    ],
    terms: [
      {
        label: 'Withdrawals a month',
        parts: [
          { id: 'pop', op: 'mul' },
          { id: 'adult', op: 'mul' },
          { id: 'card', op: 'mul' },
          { id: 'wd', op: 'mul' },
        ],
      },
    ],
    divisors: ['days', 'cap'],
    answer: {
      value: 252000,
      asOf: 'Sep 2026',
      what: '2.52 lakh ATMs and cash recyclers (2.17 lakh bank-owned, 0.36 lakh white-label)',
      src: S.rbi,
      quote: 'Number of ATMs and CRMs: 2.52',
      primary: true,
    },
    lesson:
      'Machine capacity is the hardest assumption to know. Many ATMs sit in low-traffic places and do far fewer than their maximum, which is why a supply-side check (bank branches × ATMs per branch, plus off-site machines) helps.',
    check:
      'Supply side: about 1.6 lakh bank branches (your assumption) × 1.2 machines each, plus off-site and white-label ATMs. If the two methods disagree by more than 2×, say which assumption you trust less.',
  },
  {
    slug: 'smartphones-india',
    short: 'Smartphones sold a year',
    q: 'How many smartphones are sold in India in a year?',
    clarify:
      'New phones shipped in one calendar year, all brands, online and offline. Second-hand phones do not count.',
    unit: 'phones',
    locale: 'in',
    drivers: [
      {
        id: 'pop',
        label: 'People in India',
        value: 1450000000,
        kind: 'count',
        min: 1e8,
        max: 2e9,
        known: true,
      },
      {
        id: 'users',
        label: 'Share who use a smartphone',
        value: 0.5,
        kind: 'pct',
        min: 0.01,
        max: 1,
      },
      {
        id: 'cycle',
        label: 'Years before a user buys a new phone',
        value: 3.5,
        kind: 'num',
        unit: 'years',
        min: 0.5,
        max: 15,
      },
      {
        id: 'firsts',
        label: 'First-time buyers a year',
        value: 20000000,
        kind: 'count',
        hint: 'feature-phone users moving up',
        min: 0,
        max: 5e8,
      },
    ],
    terms: [
      {
        label: 'Replacements',
        parts: [
          { id: 'pop', op: 'mul' },
          { id: 'users', op: 'mul' },
          { id: 'cycle', op: 'div' },
        ],
      },
      { label: 'First-time buyers', parts: [{ id: 'firsts', op: 'mul' }] },
    ],
    divisors: [],
    answer: {
      value: 152000000,
      asOf: 'Calendar 2025',
      what: '152 million smartphones shipped in India in 2025',
      src: S.idc,
      quote:
        'India’s smartphone market closed 2025 on a flat note, growing marginally by 0.5% year-over-year to reach 152 million units.',
      primary: true,
    },
    lesson:
      'Estimates often come out high when they assume a short replacement cycle. In India many phones are handed down or resold, so a new phone is bought less often than every 3 years.',
    check:
      'Sanity check from the other side: if roughly 15 crore phones are sold a year and the average price is ₹15,000–20,000, the market is ₹2–3 lakh crore a year. Does that feel right next to what you know of Samsung’s or Xiaomi’s India revenue?',
  },
  {
    slug: 'petrol-pumps-india',
    short: 'Petrol pumps in India',
    q: 'How many petrol pumps are there in India?',
    clarify:
      'Retail fuel outlets selling petrol or diesel to the public, all oil companies. Estimate fuel sold a day, then divide by what one pump sells.',
    unit: 'petrol pumps',
    locale: 'in',
    drivers: [
      {
        id: 'tw',
        label: 'Two-wheelers on the road',
        value: 200000000,
        kind: 'count',
        min: 0,
        max: 1e9,
      },
      {
        id: 'twl',
        label: 'Petrol per two-wheeler',
        value: 0.3,
        kind: 'num',
        unit: 'litres a day',
        min: 0,
        max: 10,
      },
      { id: 'car', label: 'Cars on the road', value: 50000000, kind: 'count', min: 0, max: 5e8 },
      {
        id: 'carl',
        label: 'Fuel per car',
        value: 3,
        kind: 'num',
        unit: 'litres a day',
        min: 0,
        max: 50,
      },
      {
        id: 'truck',
        label: 'Trucks, buses and tractors',
        value: 10000000,
        kind: 'count',
        min: 0,
        max: 1e8,
      },
      {
        id: 'truckl',
        label: 'Diesel per truck or bus',
        value: 20,
        kind: 'num',
        unit: 'litres a day',
        min: 0,
        max: 300,
      },
      {
        id: 'sales',
        label: 'Fuel one pump sells',
        value: 6000,
        kind: 'num',
        unit: 'litres a day',
        min: 100,
        max: 100000,
      },
    ],
    terms: [
      {
        label: 'Two-wheelers',
        parts: [
          { id: 'tw', op: 'mul' },
          { id: 'twl', op: 'mul' },
        ],
      },
      {
        label: 'Cars',
        parts: [
          { id: 'car', op: 'mul' },
          { id: 'carl', op: 'mul' },
        ],
      },
      {
        label: 'Trucks and buses',
        parts: [
          { id: 'truck', op: 'mul' },
          { id: 'truckl', op: 'mul' },
        ],
      },
    ],
    divisors: ['sales'],
    answer: {
      value: 100266,
      display: '1,00,266',
      asOf: 'End Nov 2025',
      what: '1,00,266 petrol pumps (PPAC data)',
      src: S.pumps,
      quote: 'At the end of November, the country had 1,00,266 petrol pumps',
      primary: false,
      also: {
        text: 'Ministry of Petroleum: “1 lakh Retail Outlets”, 13 Mar 2026',
        src: S.pibPumps,
      },
    },
    lesson:
      'A truck, bus or tractor burns many times the fuel of a car or scooter each day, so the commercial segment can decide this answer. A rural pump also sells far less than a highway or city pump, so the average per pump is lower than the busy pump you picture.',
    check:
      'Supply side: about 6.5 lakh villages and 8,000 towns (your assumptions). One pump per 6–7 villages plus a few per town gives 1.2–1.4 lakh; then say that many villages share highway pumps, which pulls it down.',
  },
  {
    slug: 'railway-passengers-day',
    short: 'Train passengers a day',
    q: 'How many people travel on Indian Railways every day?',
    clarify:
      'Passenger journeys on an average day; count suburban (local) trains too. Count one journey each time someone boards.',
    unit: 'journeys a day',
    locale: 'in',
    drivers: [
      {
        id: 'sub',
        label: 'Suburban journeys a day',
        value: 10000000,
        kind: 'count',
        hint: 'Mumbai, Kolkata, Chennai and other locals',
        min: 0,
        max: 1e8,
      },
      {
        id: 'trains',
        label: 'Other passenger trains run a day',
        value: 9000,
        kind: 'count',
        min: 0,
        max: 100000,
      },
      {
        id: 'per',
        label: 'Journeys per train run',
        value: 1000,
        kind: 'num',
        hint: 'people board and leave at stops along the way',
        min: 1,
        max: 20000,
      },
    ],
    terms: [
      { label: 'Suburban', parts: [{ id: 'sub', op: 'mul' }] },
      {
        label: 'Other trains',
        parts: [
          { id: 'trains', op: 'mul' },
          { id: 'per', op: 'mul' },
        ],
      },
    ],
    divisors: [],
    answer: {
      value: Math.round(7410000000 / 365),
      asOf: 'FY 2025–26',
      what: '741 crore passengers in the year, about 2.03 crore a day',
      src: S.rail,
      quote: 'The total number of passengers carried rose to 741 crore in 2025–26',
      primary: true,
      derived: '741 crore ÷ 365 days',
    },
    lesson:
      'Splitting suburban from long-distance is the move interviewers want to see: the two behave completely differently, and suburban trains alone are a large share of all journeys.',
    check:
      'Per person: 2 crore journeys a day across 145 crore people is about 5 rail journeys per person a year. Is that plausible next to how often you or your family take a train?',
  },
  {
    slug: 'domestic-flights-day',
    short: 'Domestic flights a day',
    q: 'How many domestic flights take off in India on a busy day?',
    clarify:
      'Scheduled domestic passenger flights, all airports, on a busy (peak-season) day. Build it from passengers, then divide by people per flight.',
    unit: 'flights',
    locale: 'in',
    reported: {
      text: 'How many planes would take off from IGI airport?',
      who: 'ZS Associates, Decision Analytics Associate',
      src: {
        label: 'Glassdoor',
        url: 'https://www.glassdoor.com/Interview/ZS-Associates-Interview-E115506-RVW19962178.htm',
      },
      date: 'Feb 2026',
    },
    drivers: [
      {
        id: 'pop',
        label: 'People in India',
        value: 1450000000,
        kind: 'count',
        min: 1e8,
        max: 2e9,
        known: true,
      },
      {
        id: 'fly',
        label: 'Share who fly in a year',
        value: 0.04,
        kind: 'pct',
        min: 0.001,
        max: 1,
      },
      {
        id: 'trips',
        label: 'One-way flights per flyer',
        value: 3,
        kind: 'num',
        unit: 'a year',
        min: 0.1,
        max: 100,
      },
      {
        id: 'days',
        label: 'Days in a year',
        value: 365,
        kind: 'num',
        min: 360,
        max: 366,
        known: true,
      },
      {
        id: 'peak',
        label: 'Busy-day uplift over average',
        value: 1.15,
        kind: 'num',
        unit: '×',
        min: 1,
        max: 3,
      },
      { id: 'seats', label: 'Seats per plane', value: 180, kind: 'num', min: 10, max: 500 },
      { id: 'lf', label: 'Seats filled', value: 0.85, kind: 'pct', min: 0.1, max: 1 },
    ],
    terms: [
      {
        label: 'Passengers on a busy day',
        parts: [
          { id: 'pop', op: 'mul' },
          { id: 'fly', op: 'mul' },
          { id: 'trips', op: 'mul' },
          { id: 'days', op: 'div' },
          { id: 'peak', op: 'mul' },
        ],
      },
    ],
    divisors: ['seats', 'lf'],
    answer: {
      value: 3356,
      asOf: '23 Nov 2025 (record day)',
      what: '3,356 domestic flights took off on 23 Nov 2025, carrying 5,38,429 passengers',
      src: S.flights,
      quote:
        'airlines in India carried 5,38,429 domestic passengers departing across the country in a single day',
      primary: true,
      also: {
        text: 'DGCA: 16.69 crore domestic passengers in 2025 (about 4.6 lakh a day)',
        src: S.flightsYear,
      },
    },
    lesson:
      'Passengers per flight is the step people forget: smaller regional planes (ATRs with about 70 seats) pull the average below an A320. Also note the published number is a record day: the average day in 2025 carried about 4.6 lakh passengers, not 5.4 lakh.',
    check:
      'Supply side: about 150 airports with scheduled flights (your assumption); a few big ones (Delhi, Mumbai, Bengaluru) handle several hundred departures each, most handle under 20.',
  },
  {
    slug: 'dominos-stores-india',
    short: 'Domino’s stores in India',
    q: 'How many Domino’s Pizza stores are there in India?',
    clarify:
      'Domino’s outlets in India only (not Jubilant’s other brands or countries). Estimate store by store, city tier by city tier.',
    unit: 'stores',
    locale: 'in',
    drivers: [
      { id: 'metro', label: 'Metro cities', value: 8, kind: 'count', min: 0, max: 50 },
      {
        id: 'metroS',
        label: 'Stores per metro',
        value: 100,
        kind: 'num',
        hint: 'one per 3–5 km delivery zone',
        min: 0,
        max: 1000,
      },
      { id: 't2', label: 'Large cities (tier 1–2)', value: 50, kind: 'count', min: 0, max: 500 },
      { id: 't2S', label: 'Stores per large city', value: 12, kind: 'num', min: 0, max: 200 },
      {
        id: 't3',
        label: 'Smaller towns with a store',
        value: 400,
        kind: 'count',
        min: 0,
        max: 5000,
      },
      { id: 't3S', label: 'Stores per smaller town', value: 2, kind: 'num', min: 0, max: 50 },
    ],
    terms: [
      {
        label: 'Metros',
        parts: [
          { id: 'metro', op: 'mul' },
          { id: 'metroS', op: 'mul' },
        ],
      },
      {
        label: 'Large cities',
        parts: [
          { id: 't2', op: 'mul' },
          { id: 't2S', op: 'mul' },
        ],
      },
      {
        label: 'Smaller towns',
        parts: [
          { id: 't3', op: 'mul' },
          { id: 't3S', op: 'mul' },
        ],
      },
    ],
    divisors: [],
    answer: {
      value: 2601,
      asOf: '30 Sep 2026',
      what: '2,601 Domino’s stores in India at the end of Q2 FY27 (Jubilant FoodWorks)',
      src: S.dominos,
      quote: 'Its network stood at 2,601 stores at the end of Q2FY27.',
      primary: false,
    },
    lesson:
      'Delivery radius drives store count: a store covers a few kilometres, so a big metro needs a hundred or more. Store count also changes fast (88 added in one quarter), so give a range and say it is growing.',
    check:
      'Top down: pizza orders a day ÷ orders one store makes. If a store makes 150–250 orders a day, 2,500 stores means 4–6 lakh Domino’s orders a day. Does that match how often people you know order?',
  },
  {
    slug: 'upi-payments-day',
    short: 'UPI payments a day',
    q: 'How many UPI payments are made in India every day?',
    clarify:
      'All UPI transactions in a day: person to person and person to merchant, all apps (PhonePe, Google Pay, Paytm and others).',
    unit: 'payments a day',
    locale: 'in',
    drivers: [
      {
        id: 'pop',
        label: 'People in India',
        value: 1450000000,
        kind: 'count',
        min: 1e8,
        max: 2e9,
        known: true,
      },
      {
        id: 'users',
        label: 'Share who pay with UPI',
        value: 0.35,
        kind: 'pct',
        hint: 'active users, not downloads',
        min: 0.01,
        max: 1,
      },
      {
        id: 'per',
        label: 'Payments per user',
        value: 1.5,
        kind: 'num',
        unit: 'a day',
        hint: 'tea, auto, groceries, rent, splits',
        min: 0.01,
        max: 50,
      },
    ],
    terms: [
      {
        label: 'Payments a day',
        parts: [
          { id: 'pop', op: 'mul' },
          { id: 'users', op: 'mul' },
          { id: 'per', op: 'mul' },
        ],
      },
    ],
    divisors: [],
    answer: {
      value: Math.round(25470000000 / 31),
      asOf: 'October 2026',
      what: '25.47 billion UPI transactions in October 2026, about 82 crore a day',
      src: S.upi,
      quote:
        'UPI transaction volumes went up 23 per cent (year-on-year) to 25.47 billion in the month of October',
      primary: false,
      derived: '25.47 billion ÷ 31 days',
    },
    lesson:
      'This one grows about 20–25% a year, so any number you remember goes stale fast. Say the growth out loud: interviewers like a candidate who knows the answer moves.',
    check:
      'Value check: ₹31.53 lakh crore over 25.47 billion payments is about ₹1,240 a payment. Small merchant payments pull the average down, rent and transfers pull it up.',
  },
  {
    slug: 'two-wheelers-sold-india',
    short: 'Two-wheelers sold a year',
    q: 'How many two-wheelers are sold in India in a year?',
    clarify:
      'New scooters, motorcycles and mopeds sold in India in one financial year, petrol and electric. Exports do not count.',
    unit: 'two-wheelers',
    locale: 'in',
    drivers: [
      {
        id: 'hh',
        label: 'Households in India',
        value: 300000000,
        kind: 'count',
        min: 1e7,
        max: 6e8,
      },
      {
        id: 'own',
        label: 'Households with a two-wheeler',
        value: 0.55,
        kind: 'pct',
        min: 0.01,
        max: 1,
      },
      {
        id: 'per',
        label: 'Two-wheelers per owning household',
        value: 1.2,
        kind: 'num',
        min: 1,
        max: 5,
      },
      {
        id: 'life',
        label: 'Years a two-wheeler is kept',
        value: 8,
        kind: 'num',
        unit: 'years',
        min: 1,
        max: 30,
      },
    ],
    terms: [
      {
        label: 'Replacements and additions',
        parts: [
          { id: 'hh', op: 'mul' },
          { id: 'own', op: 'mul' },
          { id: 'per', op: 'mul' },
          { id: 'life', op: 'div' },
        ],
      },
    ],
    divisors: [],
    answer: {
      value: 21705974,
      display: '2,17,05,974',
      asOf: 'FY 2025–26',
      what: '2,17,05,974 two-wheelers (domestic wholesales, SIAM)',
      src: S.siam,
      quote: 'Two-wheeler wholesales in FY26 were at 2,17,05,974 units',
      primary: false,
    },
    lesson:
      'The fleet ÷ life method only counts replacements. Name the gap: first-time buyers (a growing middle class) add sales, while second-hand bikes take some away. Also say whether the published number is sales to dealers (wholesale) or to buyers (retail).',
    check:
      'Supply side: about 30,000 dealers (your assumption) selling 2 bikes a day each over 365 days is about 2.2 crore.',
  },
  {
    slug: 'piano-tuners-chicago',
    short: 'Piano tuners in Chicago',
    q: 'How many piano tuners are there in Chicago?',
    clarify:
      'The classic Fermi question. Chicago metro area; people who tune pianos for a living. Build it from pianos that need tuning and how many one tuner can do.',
    unit: 'tuners',
    locale: 'us',
    drivers: [
      {
        id: 'pop',
        label: 'People in the Chicago metro',
        value: 9500000,
        kind: 'count',
        min: 1e5,
        max: 5e7,
        known: true,
      },
      {
        id: 'hhs',
        label: 'People per household',
        value: 2.5,
        kind: 'num',
        min: 1,
        max: 8,
        known: true,
      },
      {
        id: 'piano',
        label: 'Households with a piano',
        value: 0.05,
        kind: 'pct',
        min: 0.001,
        max: 1,
      },
      {
        id: 'tunes',
        label: 'Tunings per piano',
        value: 1,
        kind: 'num',
        unit: 'a year',
        min: 0.1,
        max: 12,
      },
      {
        id: 'perDay',
        label: 'Tunings one tuner does',
        value: 4,
        kind: 'num',
        unit: 'a day',
        min: 1,
        max: 20,
      },
      {
        id: 'workDays',
        label: 'Working days a year',
        value: 250,
        kind: 'num',
        min: 50,
        max: 365,
        known: true,
      },
    ],
    terms: [
      {
        label: 'Tunings a year',
        parts: [
          { id: 'pop', op: 'mul' },
          { id: 'hhs', op: 'div' },
          { id: 'piano', op: 'mul' },
          { id: 'tunes', op: 'mul' },
        ],
      },
    ],
    divisors: ['perDay', 'workDays'],
    answer: {
      value: 350,
      asOf: 'May 2023',
      what: '350 musical instrument repairers and tuners employed in the Chicago-Naperville-Elgin area',
      src: S.bls,
      quote: 'Chicago-Naperville-Elgin, IL-IN-WI: 350',
      primary: true,
    },
    lesson:
      'The published number is not exactly the question. BLS counts all instrument repairers and tuners, not only piano tuners, and its survey leaves out the self-employed, which many tuners are. Saying what the official number does and does not count is the sanity check interviewers remember.',
    check:
      'Add schools, churches, concert halls and studios: they own many pianos and tune them more often than homes do.',
  },
]

/* ------------------------------ plausible ranges ------------------------------ */
/** Our judgement of a defensible range for each assumption (not published figures). Used
    after the check to say which single assumption could plausibly explain the gap. */
export const RANGES: Record<string, Record<string, [number, number]>> = {
  'atms-india': {
    pop: [1.4e9, 1.47e9],
    adult: [0.65, 0.75],
    card: [0.6, 0.9],
    wd: [0.5, 4],
    days: [30, 30],
    cap: [60, 300],
  },
  'smartphones-india': {
    pop: [1.4e9, 1.47e9],
    users: [0.4, 0.6],
    cycle: [2.5, 5],
    firsts: [1e7, 4e7],
  },
  'petrol-pumps-india': {
    tw: [1.5e8, 3e8],
    twl: [0.15, 0.5],
    car: [3e7, 7e7],
    carl: [1.5, 5],
    truck: [5e6, 2e7],
    truckl: [10, 60],
    sales: [3000, 15000],
  },
  'railway-passengers-day': { sub: [7e6, 1.5e7], trains: [7000, 14000], per: [500, 2000] },
  'domestic-flights-day': {
    pop: [1.4e9, 1.47e9],
    fly: [0.02, 0.08],
    trips: [2, 6],
    days: [365, 365],
    peak: [1, 1.3],
    seats: [150, 200],
    lf: [0.75, 0.95],
  },
  'dominos-stores-india': {
    metro: [6, 10],
    metroS: [50, 200],
    t2: [30, 100],
    t2S: [5, 25],
    t3: [200, 800],
    t3S: [1, 3],
  },
  'upi-payments-day': { pop: [1.4e9, 1.47e9], users: [0.25, 0.5], per: [1, 3] },
  'two-wheelers-sold-india': {
    hh: [2.8e8, 3.2e8],
    own: [0.45, 0.65],
    per: [1, 1.5],
    life: [6, 12],
  },
  'piano-tuners-chicago': {
    pop: [9.2e6, 9.6e6],
    hhs: [2.3, 2.7],
    piano: [0.02, 0.1],
    tunes: [0.5, 2],
    perDay: [2, 6],
    workDays: [220, 260],
  },
}

/* ------------------------------ maths ------------------------------ */
export type Values = Record<string, number>

export function defaults(p: Prompt): Values {
  return Object.fromEntries(p.drivers.map((d) => [d.id, d.value]))
}

export function termValue(t: Term, v: Values): number {
  return t.parts.reduce((acc, x) => (x.op === 'mul' ? acc * v[x.id] : acc / v[x.id]), 1)
}

export function divisor(p: Prompt, v: Values): number {
  return p.divisors.reduce((acc, id) => acc * v[id], 1)
}

export type Result = {
  terms: { label: string; value: number }[]
  sum: number
  estimate: number
  ok: boolean
}

export function compute(p: Prompt, v: Values): Result {
  const ok = p.drivers.every(
    (d) => Number.isFinite(v[d.id]) && (v[d.id] > 0 || (v[d.id] === 0 && d.min === 0))
  )
  if (!ok) return { terms: [], sum: 0, estimate: 0, ok }
  const terms = p.terms.map((t) => ({ label: t.label, value: termValue(t, v) }))
  const sum = terms.reduce((a, t) => a + t.value, 0)
  return { terms, sum, estimate: sum / divisor(p, v), ok }
}

/** Estimate ÷ published. 1 = exact. */
export function ratio(p: Prompt, v: Values): number {
  const r = compute(p, v)
  return r.ok ? r.estimate / p.answer.value : 0
}

export type Band = { key: 'close' | 'good' | 'order' | 'off'; label: string; note: string }

/** Our practice bands (not a firm's rubric): how far the estimate is from the published number. */
export function band(r: number): Band {
  const f = r >= 1 ? r : 1 / r
  if (f <= 1.25)
    return { key: 'close', label: 'Within 25%', note: 'Very close. Now defend each assumption.' }
  if (f <= 2)
    return {
      key: 'good',
      label: 'Within 2×',
      note: 'A sound estimate for an interview, if the structure is clear.',
    }
  if (f <= 5)
    return {
      key: 'order',
      label: 'Within 5×',
      note: 'Right ballpark, but one assumption is well off. See the table below.',
    }
  return {
    key: 'off',
    label: 'More than 5× off',
    note: 'Check the structure first: a missing segment or a wrong unit (per day vs per month) usually explains a miss this big.',
  }
}

/** "1.4× too high" / "32% too low" style wording. */
export function gapWords(r: number): string {
  if (!Number.isFinite(r) || r <= 0) return ''
  if (Math.abs(r - 1) < 0.005) return 'spot on'
  if (r > 1) return r < 2 ? `${Math.round((r - 1) * 100)}% too high` : `${round1(r)}× too high`
  const f = 1 / r
  return f < 2 ? `${Math.round((1 - r) * 100)}% too low` : `${round1(f)}× too low`
}

function round1(n: number) {
  return Math.round(n * 10) / 10
}

export type Lever = {
  id: string
  label: string
  now: number
  needed: number | null
  /** needed ÷ now; null when this driver alone cannot get there. */
  factor: number | null
  /** Our defensible range for this assumption. */
  range: [number, number] | null
  /** The needed value sits inside that range: a plausible single explanation of the gap. */
  plausible: boolean
}

/**
 * For each assumption on its own: the value it would need for the estimate to equal the
 * published number, everything else unchanged. Exact, because every driver enters as x or 1/x.
 */
export function levers(p: Prompt, v: Values): Lever[] {
  const r = compute(p, v)
  if (!r.ok) return []
  const P = p.answer.value
  const D = divisor(p, v)
  const out: Lever[] = []
  for (const d of p.drivers) {
    const x = v[d.id]
    let needed: number | null = null
    if (p.divisors.includes(d.id)) {
      needed = (x * r.estimate) / P
    } else {
      const ti = p.terms.findIndex((t) => t.parts.some((q) => q.id === d.id))
      if (ti >= 0) {
        const T = r.terms[ti].value
        const rest = r.sum - T
        const target = P * D - rest
        if (target > 0 && T > 0) {
          const op = p.terms[ti].parts.find((q) => q.id === d.id)!.op
          needed = op === 'mul' ? (x * target) / T : (x * T) / target
        }
      }
    }
    const fits = needed !== null && needed >= d.min * 0.999 && needed <= d.max * 1.001
    const range = RANGES[p.slug]?.[d.id] ?? null
    const n = fits ? needed : null
    out.push({
      id: d.id,
      label: d.label,
      now: x,
      needed: n,
      factor: n !== null ? n / x : null,
      range,
      plausible: n !== null && range !== null && n >= range[0] * 0.999 && n <= range[1] * 1.001,
    })
  }
  return out
}

/** Guess-type assumptions whose needed value is still inside our plausible range. */
export function plausibleFixes(p: Prompt, v: Values): Lever[] {
  const known = new Set(p.drivers.filter((d) => d.known).map((d) => d.id))
  return levers(p, v).filter((l) => l.plausible && !known.has(l.id))
}

/* ------------------------------ formatting ------------------------------ */
function trim(n: number, dp: number) {
  return n
    .toFixed(dp)
    .replace(/\.0+$/, '')
    .replace(/(\.\d*[1-9])0+$/, '$1')
}

/** Indian style for India prompts (lakh, crore), plain for US ones. */
export function fmtCount(n: number, locale: 'in' | 'us' = 'in'): string {
  if (!Number.isFinite(n)) return '—'
  if (locale === 'us') {
    if (n >= 1e9) return `${trim(n / 1e9, 2)} billion`
    if (n >= 1e6) return `${trim(n / 1e6, 2)} million`
    return Math.round(n).toLocaleString('en-US')
  }
  if (n >= 1e10) return `${Math.round(n / 1e7).toLocaleString('en-IN')} crore`
  if (n >= 1e7) return `${trim(n / 1e7, n >= 1e9 ? 0 : 2)} crore`
  if (n >= 1e5) return `${trim(n / 1e5, 2)} lakh`
  return Math.round(n).toLocaleString('en-IN')
}

/** Driver value for display: percentages as %, counts compact, others plain. */
export function fmtDriver(d: Driver, x: number, locale: 'in' | 'us' = 'in'): string {
  if (d.kind === 'pct') return `${trim(x * 100, x * 100 < 1 ? 2 : 1)}%`
  if (d.kind === 'count') return fmtCount(x, locale)
  if (x >= 100) return Math.round(x).toLocaleString(locale === 'us' ? 'en-US' : 'en-IN')
  return trim(x, x < 1 ? 3 : x < 10 ? 2 : 1)
}

/** Reads '145 crore', '14.5 cr', '2 lakh', '9.5 million', '1.2k' or a plain number. */
export function parseAmount(t: string): number {
  const m = t
    .trim()
    .toLowerCase()
    .replace(/,/g, '')
    .match(/^(\d*\.?\d+)\s*(crores?|cr|lakhs?|lacs?|l|k|thousand|m|mn|million|bn|b|billion)?$/)
  if (!m) return NaN
  const n = Number(m[1])
  const u = m[2] || ''
  const mult = /^(crores?|cr)$/.test(u)
    ? 1e7
    : /^(lakhs?|lacs?|l)$/.test(u)
      ? 1e5
      : /^(k|thousand)$/.test(u)
        ? 1e3
        : /^(m|mn|million)$/.test(u)
          ? 1e6
          : /^(bn|b|billion)$/.test(u)
            ? 1e9
            : 1
  return n * mult
}

/** The published figure as it should be shown. */
export const answerText = (p: Prompt) => p.answer.display ?? fmtCount(p.answer.value, p.locale)

/** 'Withdrawals one ATM handles' -> 'withdrawals one ATM handles' (keeps acronyms). */
export const lowerFirst = (t: string) =>
  /^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t

export const bySlug = (slug: string) => PROMPTS.find((p) => p.slug === slug)
