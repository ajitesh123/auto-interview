// Paid AI meeting assistants: every price, seat minimum and plan feature read on the vendor's own
// pricing or help page on 1 Dec 2026, then re-opened by a second check the same day.
// Feeds /blog/best-ai-meeting-assistant-tough-tongue-ai-2026 (tables, figures, team cost tool).
// No AI API, no key: the cost tool is arithmetic over these numbers.

export const CHECKED = '1 Dec 2026'

export type Capture = 'bot' | 'botfree' | 'both' | 'unknown'
export type Billing = 'annual' | 'monthly'

export type Plan = {
  name: string
  /** USD per seat per month when billed yearly, as written. null = not shown. */
  annual: number | null
  /** USD per seat per month when billed monthly, as written. null = not shown. */
  monthly: number | null
  minSeats?: number
  maxSeats?: number
  crm: boolean // syncs notes or fields into a CRM on this plan
  coaching: boolean // call scoring / coaching scorecards on this plan
  cap?: string // a usage cap that matters on this plan
  /** The page shows one price, or two, without saying which is yearly. */
  unlabeled?: true
}

export type Vendor = {
  id: string
  name: string
  url: string
  also?: { label: string; url: string }[]
  capture: Capture
  captureNote: string
  plans: Plan[]
  crmNames: string
  security: string
  watch?: string // a catch, a promo or a conflict on the vendor's own pages
}

export const VENDORS: Vendor[] = [
  {
    id: 'otter',
    name: 'Otter.ai',
    url: 'https://otter.ai/pricing',
    capture: 'bot',
    captureNote: 'Assistant joins Zoom, Teams and Meet; also mobile, desktop and Chrome apps',
    plans: [
      {
        name: 'Pro',
        annual: 8.33,
        monthly: 16.99,
        crm: true,
        coaching: false,
        cap: '1,200 min per user a month, 90 min per meeting',
      },
      {
        name: 'Business',
        annual: 19.99,
        monthly: 30,
        crm: true,
        coaching: false,
        cap: 'Unlimited minutes, 4 h per meeting',
      },
    ],
    crmNames: 'Salesforce, HubSpot ("subject to user limits")',
    security: 'SSO/SCIM and HIPAA on Enterprise (100-user minimum for SSO)',
    watch:
      'On 1 Dec the page showed promotions (a Cyber Monday banner, an offer for India-issued cards, Business at $24 monthly for 3 months); list prices used here.',
  },
  {
    id: 'fireflies',
    name: 'Fireflies.ai',
    url: 'https://guide.fireflies.ai/articles/3734844560-learn-about-the-fireflies-pricing-plans',
    also: [
      {
        label: 'Fireflies pricing blog',
        url: 'https://fireflies.ai/blog/fireflies-pricing-which-plan-is-right-for-you',
      },
    ],
    capture: 'both',
    captureNote: 'Bot via calendar; desktop app captures system audio',
    plans: [
      {
        name: 'Pro',
        annual: 10,
        monthly: 18,
        crm: true,
        coaching: false,
        cap: '8,000 storage minutes per seat',
      },
      { name: 'Business', annual: 19, monthly: 29, crm: true, coaching: true },
    ],
    crmNames: 'Salesforce, HubSpot (Pro and up)',
    security:
      'SOC 2 Type II on all plans; HIPAA only on Enterprise ($39, yearly) with a signed BAA',
  },
  {
    id: 'fathom',
    name: 'Fathom',
    url: 'https://www.fathom.ai/pricing',
    capture: 'both',
    captureNote: 'Bot, or bot-free capture (beta, Mac only)',
    plans: [
      {
        name: 'Premium (one person)',
        annual: 16,
        monthly: 20,
        crm: false,
        coaching: false,
        unlabeled: true,
      },
      {
        name: 'Team',
        annual: 15,
        monthly: 19,
        minSeats: 2,
        crm: false,
        coaching: false,
        unlabeled: true,
      },
      {
        name: 'Business',
        annual: 25,
        monthly: 34,
        minSeats: 2,
        crm: true,
        coaching: true,
        unlabeled: true,
      },
    ],
    crmNames: 'CRM field sync on Business (CRMs not named on the page)',
    security: 'HIPAA with a standard BAA from Team; SSO/SCIM on Enterprise',
    watch:
      'Each card shows two prices under a Monthly / Annually toggle without labels; lower = yearly is our reading.',
  },
  {
    id: 'tldv',
    name: 'tl;dv',
    url: 'https://tldv.io/blog/tldv-vs-fireflies/',
    capture: 'both',
    captureNote: 'Bot, or desktop app recording computer audio (audio only)',
    plans: [
      { name: 'Pro', annual: 18, monthly: 29, crm: true, coaching: false },
      { name: 'Business', annual: 29, monthly: 39, crm: true, coaching: true },
    ],
    crmNames: 'HubSpot, Salesforce, Pipedrive, Zoho (field filling from Pro)',
    security: 'SOC 2 Type II, GDPR, EU servers; SSO/SCIM on Enterprise',
    watch:
      'Its pricing page did not load without JavaScript; prices are from tl;dv’s own comparison post, which says they were checked 23 Nov 2026.',
  },
  {
    id: 'avoma',
    name: 'Avoma',
    url: 'https://www.avoma.com/pricing',
    capture: 'bot',
    captureNote: 'Bot joins and records; viewers are free',
    plans: [
      {
        name: 'Startup',
        annual: 19,
        monthly: 29,
        maxSeats: 25,
        crm: true,
        coaching: false,
        cap: 'Up to 25 paid seats',
      },
      {
        name: 'Startup + Conversation Intelligence add-on',
        annual: 19 + 29,
        monthly: 29 + 35,
        maxSeats: 25,
        crm: true,
        coaching: true,
        cap: 'Up to 25 paid seats',
      },
    ],
    crmNames: 'Salesforce, HubSpot, Zoho, Pipedrive, Copper',
    security: 'HIPAA and SSO on Enterprise ($39, yearly only, 10-seat minimum)',
    watch: 'Priced per "recorder" seat; people who only watch recordings are free.',
  },
  {
    id: 'fellow',
    name: 'Fellow',
    url: 'https://fellow.ai/pricing',
    capture: 'both',
    captureNote: 'Bot, or bot-free desktop recording',
    plans: [
      {
        name: 'Team',
        annual: 7,
        monthly: 11,
        crm: false,
        coaching: false,
        cap: '10 AI recordings per user a month',
      },
      { name: 'Business', annual: 15, monthly: 23, crm: true, coaching: false },
    ],
    crmNames: 'Salesforce, HubSpot (Business)',
    security: 'SOC 2 Type II, HIPAA, GDPR (FAQ); SSO on Enterprise',
  },
  {
    id: 'readai',
    name: 'Read AI',
    url: 'https://www.read.ai/plans-pricing',
    also: [
      {
        label: 'Read AI help: paid plans',
        url: 'https://support.read.ai/hc/en-us/articles/22307341312275-What-are-the-different-paid-plans-that-Read-offers',
      },
    ],
    capture: 'both',
    captureNote: 'Assistant joins, or Windows/macOS app records from the computer',
    plans: [
      {
        name: 'Pro',
        annual: 15,
        monthly: 19.75,
        crm: true,
        coaching: false,
        cap: '4 h per meeting',
      },
      { name: 'Enterprise', annual: 22.5, monthly: 29.75, crm: true, coaching: false },
    ],
    crmNames: 'Salesforce, HubSpot (Pro and up)',
    security: 'HIPAA, SAML SSO and SCIM on Enterprise+ ($29.75 yearly, 5+ licences)',
    watch:
      'Meeting Coach (talk speed, filler words) is on every plan but is not sales call scoring.',
  },
  {
    id: 'granola',
    name: 'Granola',
    url: 'https://www.granola.ai/pricing',
    capture: 'botfree',
    captureNote: 'No bot: records device audio',
    plans: [
      { name: 'Business', annual: 14, monthly: 14, crm: true, coaching: false, unlabeled: true },
    ],
    crmNames: 'HubSpot, Attio, Affinity (Business); Salesforce on Enterprise ($35)',
    security: 'SOC 2 Type II on all plans; HIPAA and SSO on Enterprise',
    watch: 'One price per plan; the page does not say whether it is billed yearly or monthly.',
  },
  {
    id: 'grain',
    name: 'Grain',
    url: 'https://support.grain.com/en/articles/9134931-billing',
    also: [{ label: 'Grain Business', url: 'https://grain.com/get-started/business' }],
    capture: 'both',
    captureNote: 'Bot, or computer audio with no bot',
    plans: [
      {
        name: 'Pro (one person)',
        annual: 15,
        monthly: 19,
        crm: false,
        coaching: false,
        cap: 'Single seat, 4 h per meeting',
      },
      { name: 'Business', annual: 29, monthly: 39, minSeats: 2, crm: true, coaching: true },
    ],
    crmNames: 'HubSpot, Salesforce (Business)',
    security: 'SOC 2 Type II, GDPR; SSO/SCIM on Enterprise',
  },
  {
    id: 'sembly',
    name: 'Sembly AI',
    url: 'https://www.sembly.ai/pricing/',
    capture: 'unknown',
    captureNote: 'Meeting capture and microphone recording (bot use not stated)',
    plans: [
      { name: 'Basic (one person)', annual: 10, monthly: 14, crm: false, coaching: false },
      { name: 'Pro', annual: 20, monthly: 29, crm: false, coaching: false },
    ],
    crmNames: 'No CRM named (Zapier on paid plans)',
    security: 'SOC 2 Type II, GDPR; HIPAA and SSO on MAX/Enterprise',
    watch: 'A 30% Cyber Monday code (ends 3 Dec) was on the page; list prices used here.',
  },
  {
    id: 'meetgeek',
    name: 'MeetGeek',
    url: 'https://meetgeek.ai/pricing',
    capture: 'both',
    captureNote: 'Bot, or bot-free Chrome extension / desktop recorder',
    plans: [
      {
        name: 'Pro',
        annual: 9.99,
        monthly: 15.99,
        crm: true,
        coaching: false,
        cap: '20 h a month, then $0.50 an hour; 2 h per recording',
      },
      { name: 'Business', annual: 17, monthly: 27, crm: true, coaching: false },
    ],
    crmNames: 'HubSpot, Salesforce, Pipedrive (from Pro)',
    security: 'SOC 2 Type II, GDPR; HIPAA BAA on yearly plans; SSO on Enterprise',
    watch: 'A 30% Black Friday code was on the page; list prices used here.',
  },
  {
    id: 'krisp',
    name: 'Krisp',
    url: 'https://krisp.ai/pricing/',
    capture: 'both',
    captureNote: 'Bot-free by default; a record-with-bot option exists',
    plans: [
      { name: 'Core', annual: 8, monthly: 16, crm: true, coaching: false, unlabeled: true },
      { name: 'Advanced', annual: 15, monthly: 30, crm: true, coaching: false, unlabeled: true },
    ],
    crmNames: 'HubSpot, Pipedrive, Affinity (Core); Salesforce (Advanced)',
    security: 'SOC 2 Type II, GDPR; SSO/SCIM on Advanced; BAA needs 100+ seats',
    watch: 'Toggle says "Annually, save 50%"; prices are not tied to labels one by one.',
  },
  {
    id: 'bluedot',
    name: 'Bluedot',
    url: 'https://www.bluedothq.com/pricing',
    capture: 'botfree',
    captureNote: 'No bot: browser extension and desktop apps',
    plans: [
      {
        name: 'Basic',
        annual: 14,
        monthly: 18,
        crm: false,
        coaching: false,
        cap: 'Audio only, 1 h per recording',
        unlabeled: true,
      },
      { name: 'Business', annual: 32, monthly: 39, crm: true, coaching: false, unlabeled: true },
    ],
    crmNames: 'Salesforce, HubSpot (Business only)',
    security: 'SSO/SCIM on Business',
  },
  {
    id: 'jamie',
    name: 'Jamie',
    url: 'https://www.meetjamie.ai/pricing',
    capture: 'botfree',
    captureNote: 'No bot: records computer audio; in-person too',
    plans: [{ name: 'Team', annual: 37, monthly: null, crm: true, coaching: false }],
    crmNames: 'Salesforce, HubSpot, Attio, Dynamics 365, Pipedrive',
    security: 'GDPR, EU hosting, ISO 27001; SOC 2 Type II pending; SSO on Enterprise',
    watch: 'Team shows only a yearly price; the same vendor’s blog quotes euros.',
  },
  {
    id: 'circleback',
    name: 'Circleback',
    url: 'https://circleback.ai/pricing',
    capture: 'both',
    captureNote: 'Bot, or bot-free desktop app',
    plans: [
      { name: 'Pro', annual: 15, monthly: null, crm: true, coaching: false, unlabeled: true },
      { name: 'Business', annual: 25, monthly: null, crm: true, coaching: false, unlabeled: true },
    ],
    crmNames: 'HubSpot, Salesforce, Attio (Pro)',
    security: 'SSO, SCIM, HIPAA on Enterprise',
    watch: 'One unlabeled price per plan; the page’s own FAQ maths treats it as a yearly rate.',
  },
  {
    id: 'notion',
    name: 'Notion AI Meeting Notes',
    url: 'https://www.notion.com/pricing',
    also: [
      {
        label: 'Notion help: AI Meeting Notes',
        url: 'https://www.notion.com/help/ai-meeting-notes',
      },
    ],
    capture: 'botfree',
    captureNote: 'No bot: desktop captures system audio and mic',
    plans: [
      {
        name: 'Business',
        annual: 20,
        monthly: 20,
        crm: false,
        coaching: false,
        cap: '10 h a day per user',
        unlabeled: true,
      },
    ],
    crmNames: 'None named',
    security: 'SAML SSO on Business',
    watch:
      'Needs Notion Business or Enterprise; "save up to 20% with yearly" but no yearly figure shown.',
  },
]

/** Published, but not per seat: not in the cost tool. */
export const FLAT = {
  name: 'Supernormal',
  url: 'https://www.supernormal.com/pricing',
  text: 'Team $20 a month and Business $40 a month for the whole workspace with "unlimited seats", paid in shared credits; the page does not say how many credits a meeting uses, so we cannot cost it per seat.',
}

/** No public price. */
export const UNPUBLISHED = [
  {
    name: 'Gong',
    url: 'https://www.gong.io/pricing',
    text: '"Licenses are priced per user" plus "a platform fee based on the number of users supported"; quote only.',
  },
  {
    name: 'Clari Copilot',
    url: 'https://prod.clari.com/products/copilot/',
    text: 'Real-time battlecards and playbooks; no price on the product page and the pricing link redirects to a demo form.',
  },
]

export type BuiltIn = {
  id: 'zoom' | 'meet' | 'teams'
  name: string
  url: string
  also?: { label: string; url: string }[]
  includedWith: string
  extra: string
  /** USD per user per month you add on top of what you already pay, list price. */
  addOn: number
  addOnNote: string
  promo?: string
}

export const BUILT_IN: BuiltIn[] = [
  {
    id: 'zoom',
    name: 'Zoom AI Companion',
    url: 'https://www.zoom.com/en/products/collaboration-tools/zoom-workplace-pro/',
    includedWith: 'Any paid Zoom Workplace plan (Pro is $15.99 per user a month billed monthly)',
    extra:
      '"AI Companion is included at no additional cost with the paid services in your Zoom user account."',
    addOn: 0,
    addOnNote: '$0 if you already pay for Zoom',
  },
  {
    id: 'meet',
    name: 'Gemini "Take notes for me" in Google Meet',
    url: 'https://workspace.google.com/pricing?hl=en_us',
    also: [
      {
        label: 'Google admin help: editions',
        url: 'https://knowledge.workspace.google.com/admin/meet/let-google-meet-ai-take-notes-for-my-users',
      },
      { label: 'Meet help', url: 'https://support.google.com/meet/answer/14754931?hl=en' },
    ],
    includedWith:
      'Business Standard ($14 a user a month on an annual plan, list) and up; not Business Starter',
    extra:
      'The meeting organiser must hold an eligible edition; one language at a time, 8 languages.',
    addOn: 7,
    addOnNote: '+$7 a user to move Starter ($7) to Standard ($14), annual-plan list',
    promo: 'Google showed both at half price from 9 Nov 2026 to 9 Feb 2027.',
  },
  {
    id: 'teams',
    name: 'Intelligent recap in Microsoft Teams',
    url: 'https://learn.microsoft.com/en-us/microsoftteams/intelligent-recap-calls-meetings',
    also: [
      {
        label: 'Teams Premium price',
        url: 'https://www.microsoft.com/en-us/microsoft-teams/premium',
      },
      {
        label: 'Copilot Business price',
        url: 'https://www.microsoft.com/en-us/copilot/pricing/business',
      },
    ],
    includedWith:
      'Teams Premium ($10) or Microsoft 365 Copilot ($21, business), per user a month, paid yearly',
    extra:
      '"You must assign a Teams Premium license or Microsoft Copilot license to your users." Audio recap needs Copilot.',
    addOn: 10,
    addOnNote: '+$10 a user for Teams Premium (yearly)',
    promo: 'Copilot Business was $18 instead of $21 from 1 Jul to 31 Dec 2026, first year only.',
  },
]

// ---- the cost engine (pure) ----

export type Need = {
  seats: number
  billing: Billing
  crm: boolean
  coaching: boolean
  botFree: boolean
}

export type Quote = {
  vendor: Vendor
  plan: Plan | null
  perSeat: number | null
  seatsBilled: number
  year: number | null
  why?: string // reason it does not fit
  unlabeled?: boolean
}

export const money = (n: number) => {
  const r = Math.round(n * 100) / 100
  const whole = Math.abs(r - Math.round(r)) < 1e-9
  return (
    '$' +
    r.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })
  )
}

function captureFits(v: Vendor, botFree: boolean) {
  if (!botFree) return true
  return v.capture === 'botfree' || v.capture === 'both'
}

/** Cheapest plan of one vendor that meets the needs, priced for the team for 12 months. */
export function quote(v: Vendor, n: Need): Quote {
  const seats = Math.max(1, Math.round(n.seats))
  if (!captureFits(v, n.botFree))
    return {
      vendor: v,
      plan: null,
      perSeat: null,
      seatsBilled: seats,
      year: null,
      why: v.capture === 'unknown' ? 'Bot-free capture not stated' : 'Needs a bot in the meeting',
    }
  const sized = v.plans.filter(
    (p) => !(seats > 1 && /one person/i.test(p.name)) && seats <= (p.maxSeats ?? Infinity)
  )
  if (!sized.length)
    return {
      vendor: v,
      plan: null,
      perSeat: null,
      seatsBilled: seats,
      year: null,
      why: `No published plan for ${seats} seats`,
    }
  const ok = sized.filter((p) => (!n.crm || p.crm) && (!n.coaching || p.coaching))
  if (!ok.length) {
    const hasCrm = sized.some((p) => p.crm)
    const hasCoach = sized.some((p) => p.coaching)
    const missing = [
      n.crm && !hasCrm ? 'CRM sync' : null,
      n.coaching && !hasCoach ? 'call coaching' : null,
    ].filter(Boolean)
    const why = missing.length
      ? `No published plan with ${missing.join(' or ')}`
      : 'No single published plan with both CRM sync and call coaching'
    return { vendor: v, plan: null, perSeat: null, seatsBilled: seats, year: null, why }
  }
  const priced = ok
    .map((p) => ({ p, price: n.billing === 'annual' ? p.annual : p.monthly }))
    .filter((x) => x.price !== null) as { p: Plan; price: number }[]
  if (!priced.length)
    return {
      vendor: v,
      plan: ok[0],
      perSeat: null,
      seatsBilled: seats,
      year: null,
      why: 'No monthly price published',
    }
  const best = priced
    .map((x) => {
      const billed = Math.max(seats, x.p.minSeats ?? 1)
      return { ...x, billed, year: x.price * billed * 12 }
    })
    .sort((a, b) => a.year - b.year)[0]
  return {
    vendor: v,
    plan: best.p,
    perSeat: best.price,
    seatsBilled: best.billed,
    year: Math.round(best.year * 100) / 100,
    unlabeled: !!best.p.unlabeled,
  }
}

export function quoteAll(n: Need) {
  const all = VENDORS.map((v) => quote(v, n))
  const fit = all
    .filter((q) => q.year !== null)
    .sort((a, b) => (a.year as number) - (b.year as number))
  const out = all.filter((q) => q.year === null)
  return { fit, out }
}

export function builtInYear(b: BuiltIn, seats: number) {
  return b.addOn * Math.max(1, Math.round(seats)) * 12
}

// ---- computed facts for prose (never hard-code these) ----

export const COUNT = VENDORS.length
export const BOT_FREE_ONLY = VENDORS.filter((v) => v.capture === 'botfree')
export const BOTH = VENDORS.filter((v) => v.capture === 'both')

/** Cheapest yearly-billed per-seat price of a plan with CRM sync, per vendor. */
export const CRM_ENTRY = VENDORS.map((v) => {
  const p = v.plans
    .filter((x) => x.crm && x.annual !== null && !/one person/i.test(x.name))
    .sort((a, b) => (a.annual as number) - (b.annual as number))[0]
  return p ? { vendor: v, plan: p, price: p.annual as number } : null
})
  .filter((x): x is { vendor: Vendor; plan: Plan; price: number } => x !== null)
  .sort((a, b) => a.price - b.price)

export const COACH_ENTRY = VENDORS.map((v) => {
  const p = v.plans
    .filter((x) => x.coaching && x.annual !== null)
    .sort((a, b) => (a.annual as number) - (b.annual as number))[0]
  return p ? { vendor: v, plan: p, price: p.annual as number } : null
})
  .filter((x): x is { vendor: Vendor; plan: Plan; price: number } => x !== null)
  .sort((a, b) => a.price - b.price)

export const EXAMPLE: Need = {
  seats: 10,
  billing: 'annual',
  crm: true,
  coaching: false,
  botFree: false,
}
