import type { CaseGame } from './types'

export const financialAnalyst: CaseGame[] = [
  {
    id: 'profit-bridge',
    type: 'Variance analysis',
    title: 'Revenue beat budget. Profit missed it. Explain.',
    prompt:
      'You are a financial analyst at a company that makes water purifiers. The quarter closed with revenue ₹40 lakh above budget and profit ₹40 lakh below it. The CFO asks: "How can both be true?"',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'Budget: 1,00,000 units at ₹500 each, ₹300 of variable cost per unit, ₹1 crore of fixed cost.',
      'Budget profit is ₹1 crore: ₹5 crore revenue less ₹3 crore variable cost less ₹1 crore fixed cost.',
    ],
    rounds: [
      {
        scene: 'The CFO wants the answer on one page.',
        q: 'How do you set up the analysis?',
        options: [
          {
            text: 'Compare every line of the profit statement with budget and list the differences.',
            pts: 1,
            why: 'It shows where the numbers differ but not why. A price cut and a volume gain both sit inside the revenue line.',
          },
          {
            text: 'Build a bridge from budget profit to actual profit in four steps: volume, price, unit cost, fixed cost.',
            pts: 2,
            why: 'Each step answers one question and the steps add up to the gap. The CFO can read it in a minute.',
          },
          {
            text: 'Ask the sales team what went wrong.',
            pts: 0,
            why: 'Sales beat its revenue target and will say nothing went wrong. Bring the numbers first.',
          },
        ],
      },
      {
        scene: 'The actuals.',
        data: [
          { label: 'Units sold', value: '1,20,000 (budget 1,00,000)' },
          { label: 'Price per unit', value: '₹450 (budget ₹500)' },
          { label: 'Revenue', value: '₹5.4 crore (budget ₹5 crore)' },
          { label: 'Variable cost per unit', value: '₹310 (budget ₹300)' },
          { label: 'Fixed cost', value: '₹1.08 crore (budget ₹1 crore)' },
          { label: 'Profit', value: '₹60 lakh (budget ₹1 crore)' },
        ],
        q: 'What did the extra 20,000 units add to profit, at budget price and cost?',
        options: [
          {
            text: '₹1 crore: 20,000 units at ₹500.',
            pts: 0,
            why: 'That is revenue. Each unit also costs ₹300 to make, so only ₹200 of it reaches profit.',
          },
          {
            text: '₹28 lakh: 20,000 units at the actual margin of ₹140.',
            pts: 1,
            why: 'This mixes volume with price and cost. Keep volume at budget margin so each step shows one cause.',
          },
          {
            text: '₹40 lakh: 20,000 units at the budget margin of ₹200.',
            pts: 2,
            why: '500 − 300 is ₹200 a unit, and 20,000 × 200 is ₹40 lakh. Volume on its own helped.',
          },
        ],
      },
      {
        scene: 'You finish the bridge.',
        data: [
          { label: 'Budget profit', value: '₹100 lakh' },
          { label: 'Volume: 20,000 more units × ₹200', value: '+₹40 lakh' },
          { label: 'Price: ₹50 lower × 1,20,000 units', value: '−₹60 lakh' },
          { label: 'Unit cost: ₹10 higher × 1,20,000 units', value: '−₹12 lakh' },
          { label: 'Fixed cost', value: '−₹8 lakh' },
          { label: 'Actual profit', value: '₹60 lakh' },
        ],
        q: 'What is the story for the CFO?',
        options: [
          {
            text: 'A 10% price cut bought 20% more volume. It cost ₹60 lakh and earned ₹40 lakh. That trade explains half the miss.',
            pts: 2,
            why: 'Price and volume net to −₹20 lakh. Unit cost and fixed cost take ₹20 lakh more, which makes the ₹40 lakh miss.',
          },
          {
            text: 'Costs went up. Unit cost and fixed cost are both over budget.',
            pts: 1,
            why: 'True, and worth ₹20 lakh. But it skips the biggest single item on the page, the ₹60 lakh price effect.',
          },
          {
            text: 'Sales did well. The miss is a cost problem for operations.',
            pts: 0,
            why: 'The discount is the largest negative step. Revenue beat budget only because the price was cut.',
          },
        ],
      },
      {
        scene: 'The CFO asks: "Should we keep the discount next quarter?"',
        q: 'What do you answer?',
        options: [
          {
            text: 'Yes. Revenue grew 8% and market share matters.',
            pts: 0,
            why: 'Revenue grew and profit fell. Share bought at a loss needs a reason, and nobody has given one.',
          },
          {
            text: 'Only where it lifts volume by more than a third. At ₹450 the margin is ₹150, so it takes 1,33,334 units to match budget.',
            pts: 2,
            why: 'Budget margin is ₹2 crore, which at ₹150 a unit needs 1,33,334 units, 33% more. The quarter delivered 20% more.',
          },
          {
            text: 'No. Go back to ₹500 everywhere.',
            pts: 1,
            why: 'Close, but some regions or dealers may respond far more than 20%. Keep the discount where it clears the bar.',
          },
        ],
      },
    ],
    close:
      'Profit was ₹60 lakh against a budget of ₹1 crore. Volume added ₹40 lakh, but the price cut from ₹500 to ₹450 cost ₹60 lakh. Higher unit cost took ₹12 lakh and fixed cost ₹8 lakh. The discount needs 33% more volume to pay for itself and got 20%. I would keep it only where volume clears that bar, and look into the ₹10 rise in unit cost.',
    lesson:
      'Bridge budget to actual one cause at a time, then ask what each decision needed to break even.',
  },
  {
    id: 'store-payback',
    type: 'Investment decision',
    title: 'A new store costs ₹60 lakh. Open it?',
    prompt:
      'You are a financial analyst at a pharmacy chain. The expansion team wants ₹60 lakh to open a store in a new neighbourhood. The finance head asks you: "Does it pay?"',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'The lease runs 5 years and the fit-out has no resale value.',
      'The company wants a 12% return a year. Five yearly payments of ₹1 are worth ₹3.6 today at 12%.',
      'The company rule of thumb is payback within 4 years.',
    ],
    rounds: [
      {
        scene: 'The proposal is 30 pages long. You have ten minutes.',
        q: 'Which number do you look for first?',
        options: [
          {
            text: 'Monthly revenue. A busy store is a good store.',
            pts: 0,
            why: 'Revenue is not what pays back the ₹60 lakh. Most of it goes to the suppliers of the medicines.',
          },
          {
            text: 'The cash the store makes each month after its own costs.',
            pts: 2,
            why: 'The decision is ₹60 lakh out today against cash in later. Monthly store cash is the "in".',
          },
          {
            text: 'Profit after a share of head office costs.',
            pts: 1,
            why: 'Head office costs exist with or without this store. Count only what changes if the store opens.',
          },
        ],
      },
      {
        scene: 'The forecast for a normal month.',
        data: [
          { label: 'Revenue', value: '₹12 lakh' },
          { label: 'Gross margin (25%)', value: '₹3 lakh' },
          { label: 'Rent, staff and power', value: '₹1.8 lakh' },
          { label: 'Store cash each month', value: '₹1.2 lakh' },
        ],
        q: 'How long until the ₹60 lakh comes back?',
        options: [
          {
            text: '20 months.',
            pts: 0,
            why: 'That is 60 ÷ 3, using gross margin. Rent, staff and power still have to be paid from it.',
          },
          {
            text: '5 months.',
            pts: 0,
            why: 'That is 60 ÷ 12, using revenue. The store keeps only ₹1.2 lakh of each ₹12 lakh.',
          },
          {
            text: '50 months, just over 4 years.',
            pts: 2,
            why: '60 ÷ 1.2 is 50 months. That is ₹14.4 lakh a year and it misses the 4-year rule by two months.',
          },
        ],
      },
      {
        scene: 'It is close to the rule, so the forecast matters. You test two inputs.',
        data: [
          { label: 'Revenue 10% lower', value: 'store cash ₹0.9 lakh, payback 67 months' },
          {
            label: 'Rent, staff and power 10% higher',
            value: 'store cash ₹1.02 lakh, payback 59 months',
          },
        ],
        q: 'Which input do you check hardest?',
        options: [
          {
            text: 'Revenue. A 10% miss cuts store cash by 25%.',
            pts: 2,
            why: '10% less revenue removes ₹30,000 of margin from ₹1.2 lakh. Rent is fixed in the lease, but revenue is a forecast.',
          },
          {
            text: 'Costs. They are the larger number: ₹1.8 lakh against ₹1.2 lakh.',
            pts: 1,
            why: 'A 10% rise in costs takes ₹18,000, less than the ₹30,000 from revenue. And rent is fixed in the lease.',
          },
          {
            text: 'Neither. A 10% change is small.',
            pts: 0,
            why: 'A 10% revenue miss moves payback from 50 months to 67. That is past the end of the 5-year lease.',
          },
        ],
      },
      {
        scene: 'The finance head asks for a yes or a no.',
        q: 'What do you say?',
        options: [
          {
            text: 'Yes. Five years at ₹14.4 lakh is ₹72 lakh, more than ₹60 lakh.',
            pts: 0,
            why: 'It treats a rupee in year five like a rupee today. At 12% those five years are worth about ₹52 lakh.',
          },
          {
            text: 'No. Payback is over 4 years and the rule is the rule.',
            pts: 1,
            why: 'The right call, but it stops at the rule. Say what would change the answer so the team can act.',
          },
          {
            text: 'No at ₹60 lakh. The cash is worth about ₹52 lakh today. Yes if the cost drops below that or the rent comes down.',
            pts: 2,
            why: '14.4 × 3.6 is ₹51.8 lakh, about ₹8 lakh short. You gave the answer, the reason, and the number that turns it into a yes.',
          },
        ],
      },
    ],
    close:
      'The store makes ₹1.2 lakh a month after its own costs, ₹14.4 lakh a year. Payback is 50 months against a 4-year rule. Over the 5-year lease that cash is worth about ₹52 lakh today at 12%, which is ₹8 lakh less than the ₹60 lakh asked. I would say no at this cost, and yes if the fit-out comes under ₹52 lakh or the rent drops. Revenue is the forecast to test first.',
    lesson:
      'Count only the cash that changes, find the input that moves it most, and say what would turn a no into a yes.',
  },
]
