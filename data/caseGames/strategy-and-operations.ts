import type { CaseGame } from './types'

export const strategyAndOperations: CaseGame[] = [
  {
    id: 'dark-store-order',
    type: 'Unit economics',
    title: 'Every store loses ₹3 lakh a month. Fix it.',
    prompt:
      'You work in strategy and operations at a grocery delivery company. Each neighbourhood store does 500 orders a day and loses ₹3 lakh a month. The COO asks: "What do we change?"',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'A month has 30 days, so a store does 15,000 orders a month.',
      'Rent, staff and power for one store cost ₹6 lakh a month and do not change with orders.',
    ],
    rounds: [
      {
        scene: 'You have the loss per store and nothing else.',
        q: 'How do you start?',
        options: [
          {
            text: 'List ways to cut cost and rank them by size.',
            pts: 1,
            why: 'You will get to levers. But without the sums for one order you cannot tell which lever matters.',
          },
          {
            text: 'Compare the best store with the worst.',
            pts: 1,
            why: 'A good second step. First you need to know what a single order earns, or the comparison has no yardstick.',
          },
          {
            text: 'Work out what one order earns and what it costs, and separate costs that grow with orders from those that do not.',
            pts: 2,
            why: 'One order is the building block. The split tells you whether to fix the order or fill the store.',
          },
        ],
      },
      {
        scene: 'The sums for one order.',
        data: [
          { label: 'Average order', value: '₹400' },
          { label: 'Gross margin (20%)', value: '₹80' },
          { label: 'Delivery fee paid by customer', value: '₹20' },
          { label: 'Earned per order', value: '₹100' },
          { label: 'Rider ₹50, packing ₹20, payment and bags ₹10', value: '₹80' },
          { label: 'Left per order before store costs', value: '₹20' },
          { label: 'Store costs spread over 15,000 orders', value: '₹40 per order' },
        ],
        q: 'What does this tell you?',
        options: [
          {
            text: 'Every order loses ₹20, so more orders mean a bigger loss.',
            pts: 0,
            why: 'The ₹40 of store cost is spread, not caused by the order. One more order adds ₹20, it does not lose ₹20.',
          },
          {
            text: 'Each order adds ₹20, but the store needs 30,000 orders a month to cover ₹6 lakh. It does half that.',
            pts: 2,
            why: '6,00,000 ÷ 20 is 30,000 orders, or 1,000 a day. At 15,000 orders the store earns ₹3 lakh and loses ₹3 lakh.',
          },
          {
            text: 'Riders are the biggest cost, so cut rider pay.',
            pts: 0,
            why: 'Riders are the biggest line, but lower pay means fewer riders and late orders. You have not looked at the other levers.',
          },
        ],
      },
      {
        scene: 'The team has tested three levers in a few stores.',
        data: [
          { label: 'A. Ads to grow orders', value: 'needs 1,000 orders a day, double today' },
          { label: 'B. Nudges that lift the average order to ₹500', value: '₹40 left per order' },
          { label: 'C. Two orders per rider trip, rider cost ₹35', value: '₹35 left per order' },
        ],
        q: 'Which lever goes first?',
        options: [
          {
            text: 'B. At ₹40 an order the store breaks even at 500 orders a day, which it already does.',
            pts: 2,
            why: '20% of ₹500 is ₹100, plus the ₹20 fee, less ₹80 of costs, leaves ₹40. 6,00,000 ÷ 40 is 15,000 orders a month.',
          },
          {
            text: 'A. Volume fixes everything.',
            pts: 1,
            why: 'It works on paper, but doubling orders takes ad money and time. B reaches break-even at today’s volume.',
          },
          {
            text: 'C. It is fully in our control.',
            pts: 1,
            why: 'A real gain, but at ₹35 an order the store needs about 17,143 orders a month. That is 572 a day, above today’s 500.',
          },
        ],
      },
      {
        scene: 'The COO asks: "What could go wrong, and how will we know?"',
        q: 'What do you answer?',
        options: [
          {
            text: 'Nothing much. The sums are clear.',
            pts: 0,
            why: 'The sums assume orders stay at 500 a day. A minimum-order nudge can push small baskets away.',
          },
          {
            text: 'Roll it out to every store now and watch the monthly numbers.',
            pts: 1,
            why: 'You would learn the answer, but across the whole company and a month late. A small test costs almost nothing.',
          },
          {
            text: 'Small orders may drop away. Test in five stores for four weeks and track orders a day next to the average order.',
            pts: 2,
            why: 'If orders fell 10% to 450 a day, the store earns ₹5.4 lakh and loses ₹60,000. Still far better than ₹3 lakh.',
          },
        ],
      },
    ],
    close:
      'Each order earns ₹100 and costs ₹80 to serve, so it adds ₹20. The store needs 30,000 orders a month to cover ₹6 lakh of fixed cost and does 15,000. That is the ₹3 lakh loss. Lifting the average order from ₹400 to ₹500 doubles what an order adds to ₹40 and breaks even at today’s 500 orders a day. I would test it in five stores and watch that orders do not fall. Batching riders comes second.',
    lesson:
      'Work out what one order adds, find the break-even volume, and pick the lever that gets there from where you are.',
  },
  {
    id: 'support-backlog',
    type: 'Capacity and root cause',
    title: 'Support wants 20 more agents. Approve it?',
    prompt:
      'You work in strategy and operations at an online furniture store. Support wait times have doubled in a month. The head of support asks for 20 more agents. The COO asks you: "Do we approve it?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'An agent closes 40 tickets a day and costs ₹30,000 a month.',
      'A tracking fix costs ₹5 lakh once and ₹50,000 a month to run. It takes three weeks to build.',
    ],
    rounds: [
      {
        scene: 'You have the request and the complaint about wait times.',
        q: 'What do you look at first?',
        options: [
          {
            text: 'Tickets coming in each day against tickets the team can close each day.',
            pts: 2,
            why: 'Wait time grows when demand is above capacity. The size of the gap tells you how big the fix must be.',
          },
          {
            text: 'What other companies of this size spend on support.',
            pts: 0,
            why: 'A comparison says nothing about why waits doubled here this month.',
          },
          {
            text: 'How productive each agent is.',
            pts: 1,
            why: 'Worth a look, but it is one half of the picture. You need the demand side next to it.',
          },
        ],
      },
      {
        scene: 'Demand and capacity.',
        data: [
          { label: 'Tickets a day, last month → now', value: '2,000 → 2,400' },
          { label: 'Agents', value: '50' },
          { label: 'Capacity: 50 × 40', value: '2,000 a day' },
        ],
        q: 'How big is the gap?',
        options: [
          {
            text: '20 agents, as support says.',
            pts: 0,
            why: '20 agents close 800 tickets a day and the gap is 400. The request is twice the size of the problem.',
          },
          {
            text: '400 tickets a day, which is the work of 10 agents.',
            pts: 2,
            why: '2,400 − 2,000 is 400, and 400 ÷ 40 is 10 agents. The queue grows by 400 every day until that is closed.',
          },
          {
            text: 'There is no gap. The agents need to work faster.',
            pts: 0,
            why: 'The team was keeping up at 2,000 a day last month. Demand rose 20%, and the agents did not slow down.',
          },
        ],
      },
      {
        scene: 'You split tickets by reason.',
        data: [
          { label: '"Where is my order?"', value: '500 → 900' },
          { label: 'Refunds', value: '600 → 600' },
          { label: 'Payments', value: '500 → 500' },
          { label: 'Other', value: '400 → 400' },
          { label: 'Total', value: '2,000 → 2,400' },
          {
            label: 'Change this month',
            value: 'new courier partner, no tracking messages to customers',
          },
        ],
        q: 'What do you propose?',
        options: [
          {
            text: 'Hire 10 agents, not 20.',
            pts: 1,
            why: 'The right size, and it would work. But you would pay ₹3 lakh every month to answer a question a text message can answer.',
          },
          {
            text: 'Bring back tracking messages. All 400 extra tickets are "Where is my order?".',
            pts: 2,
            why: 'One reason went from 500 to 900 and the rest did not move. Fix the cause and the extra demand goes away.',
          },
          {
            text: 'Approve the 20 agents. Customers are waiting.',
            pts: 0,
            why: 'It costs ₹6 lakh a month, takes weeks to hire and train, and leaves the cause in place.',
          },
        ],
      },
      {
        scene: 'The COO asks for the cost, and what happens during the three weeks of building.',
        q: 'What is your recommendation?',
        options: [
          {
            text: 'Build the fix and wait. The queue will clear by itself afterwards.',
            pts: 1,
            why: 'The fix stops new growth, but the queue grows by 400 a day for 21 days. That is 8,400 tickets nobody is clearing.',
          },
          {
            text: 'Build the tracking fix and hire 10 temporary agents for one month. About ₹14 lakh in year one, against ₹36 lakh.',
            pts: 2,
            why: '5 + 6 + 3 is ₹14 lakh, against ₹36 lakh a year for ten permanent agents. That saves ₹22 lakh and removes the cause.',
          },
          {
            text: 'Hire 10 permanent agents and build the fix as well.',
            pts: 0,
            why: 'Once the fix is live, tickets return to 2,000 a day. Ten agents would have nothing to do.',
          },
        ],
      },
    ],
    close:
      'Tickets rose from 2,000 to 2,400 a day and the team can close 2,000. The gap is 400 a day, the work of 10 agents, not 20. All 400 are "Where is my order?", which began when the new courier stopped sending tracking messages. I would bring the messages back and hire 10 temporary agents for one month. That costs about ₹14 lakh in the first year, against ₹36 lakh for 10 permanent agents and ₹72 lakh for 20.',
    lesson:
      'Size the gap between demand and capacity, find where the extra demand came from, and fix the cause before adding people.',
  },
]
