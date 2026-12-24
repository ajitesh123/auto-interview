import type { CaseGame } from './types'

export const customerSuccessManager: CaseGame[] = [
  {
    id: 'churn-save',
    type: 'Churn save',
    title: 'A ₹24 lakh account says it will not renew.',
    prompt:
      'You are a customer success manager at a software company. Your account, a retail chain paying ₹24 lakh a year for 200 seats, emails: "We do not plan to renew." The renewal is 60 days away. Your manager asks for your plan.',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'The price is ₹12,000 a seat a year.',
      'The renewal chances in the last round are your own judgement, not data.',
    ],
    rounds: [
      {
        scene: 'The email is two lines long and gives no reason.',
        q: 'What do you do first?',
        options: [
          {
            text: 'Reply at once with a 20% discount.',
            pts: 0,
            why: 'You do not know that price is the problem. You have also told them your first price was not your real one.',
          },
          {
            text: 'Pull their usage and support history, then ask for a 30-minute call to understand why.',
            pts: 2,
            why: 'The data tells you what to ask, and the call tells you what the data cannot. Both come before any offer.',
          },
          {
            text: 'Ask your VP to call their CEO.',
            pts: 1,
            why: 'It may come to that. But your VP will ask what the problem is, and you cannot answer yet.',
          },
        ],
      },
      {
        scene: 'What the account looks like.',
        data: [
          { label: 'Operations team', value: '100 seats, 70 active last month' },
          { label: 'Sales team', value: '100 seats, 10 active last month' },
          { label: 'Total', value: '200 seats, 80 active (40%)' },
          { label: 'The manager who bought the software', value: 'left 3 months ago' },
          { label: 'Open support tickets', value: '6, the oldest is 45 days old' },
        ],
        q: 'What is the real problem?',
        options: [
          {
            text: 'The product has bugs. Six tickets are open.',
            pts: 1,
            why: 'The tickets need fixing and a 45-day wait is poor. But they do not explain why 90 of 100 sales seats sit unused.',
          },
          {
            text: 'The price is too high.',
            pts: 0,
            why: 'Nobody has said so. The data shows they pay for 200 seats and use 80, which is a different problem.',
          },
          {
            text: 'Nobody owns the software on their side, and the sales team never took it up.',
            pts: 2,
            why: 'Operations uses 70 of 100 seats and sales uses 10 of 100. With the buyer gone, nobody is there to defend the spend.',
          },
        ],
      },
      {
        scene:
          'On the call the new operations head says: "We pay ₹24 lakh for a tool half the company does not use."',
        q: 'What do you offer?',
        options: [
          {
            text: 'Keep all 200 seats at 30% off: ₹16.8 lakh.',
            pts: 1,
            why: 'It keeps more revenue this year. But 120 seats still sit idle, so the same email arrives next year.',
          },
          {
            text: 'Renew 100 seats for operations and 20 for a sales pilot: ₹14.4 lakh. Close the tickets in 30 days.',
            pts: 2,
            why: '120 × ₹12,000 is ₹14.4 lakh. They pay for what they use, and the pilot gives sales a fair second try.',
          },
          {
            text: 'Remind them the contract is for 200 seats and hold the price.',
            pts: 0,
            why: 'The contract ends in 60 days. Holding firm on seats they do not use is how you lose all ₹24 lakh.',
          },
        ],
      },
      {
        scene: 'Your VP asks: "Why are you giving up ₹9.6 lakh?"',
        q: 'How do you explain it?',
        options: [
          {
            text: 'The customer asked for it.',
            pts: 0,
            why: 'That is a reason to listen, not a reason to agree. Your VP wants to see the trade.',
          },
          {
            text: 'We will win the seats back next year.',
            pts: 1,
            why: 'Possible, but it is a hope with no number or plan behind it.',
          },
          {
            text: 'Holding out for 200 seats has perhaps a 20% chance. The smaller deal has about 80%, and the pilot can grow.',
            pts: 2,
            why: '20% of ₹24 lakh is ₹4.8 lakh expected, and 80% of ₹14.4 lakh is ₹11.5 lakh. A good pilot can add back 80 sales seats.',
          },
        ],
      },
    ],
    close:
      'The account pays for 200 seats and uses 80. Operations uses 70 of 100 and sales 10 of 100, and the person who bought it has left. I would renew 120 seats for ₹14.4 lakh: 100 for operations and a 20-seat sales pilot, with the open tickets closed in 30 days. On my estimate that is worth about ₹11.5 lakh expected, against ₹4.8 lakh if we hold out for all 200 seats.',
    lesson:
      'Find out why before you offer anything, sell what the customer uses, and compare offers by expected value.',
  },
  {
    id: 'renewal-book',
    type: 'Renewal maths',
    title: 'Net retention is 102%. Is the book healthy?',
    prompt:
      'You are a customer success manager with 50 accounts and ₹5 crore of yearly revenue up for renewal this year. At the year-end review your manager says: "Net retention is 102%. Looks fine. Anything I should know?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'Gross retention counts only what was lost. Net retention also adds upsell and price rises.',
      'Small accounts pay under ₹10 lakh a year.',
    ],
    rounds: [
      {
        scene: 'You have one number: 102%.',
        q: 'What do you look at before answering?',
        options: [
          {
            text: 'Gross retention: how much revenue was lost before any upsell.',
            pts: 2,
            why: 'Net retention lets upsell hide losses. Gross retention shows what leaked out of the book.',
          },
          {
            text: 'Customer satisfaction scores.',
            pts: 1,
            why: 'A useful signal for next year. But the renewals have already happened, so look at the money first.',
          },
          {
            text: 'Nothing. Above 100% means the book grew.',
            pts: 0,
            why: 'It grew in total. That does not tell you whether customers are leaving underneath.',
          },
        ],
      },
      {
        scene: 'The year in numbers.',
        data: [
          { label: 'Revenue up for renewal', value: '₹500 lakh, 50 accounts' },
          { label: 'Accounts that left', value: '5 accounts, ₹40 lakh' },
          { label: 'Accounts that cut seats', value: '₹30 lakh' },
          { label: 'Upsell', value: '+₹60 lakh' },
          { label: 'Price rise', value: '+₹20 lakh' },
        ],
        q: 'What are gross and net retention?',
        options: [
          {
            text: 'Gross 90%, net 102%.',
            pts: 0,
            why: '90% is the share of accounts kept: 45 of 50. Retention here is measured in revenue, not account count.',
          },
          {
            text: 'Gross 92%, net 102%.',
            pts: 0,
            why: '92% counts only the ₹40 lakh from accounts that left. The ₹30 lakh of seat cuts is lost revenue too.',
          },
          {
            text: 'Gross 86%, net 102%.',
            pts: 2,
            why: 'Lost: 40 + 30 = ₹70 lakh, so gross is 430 ÷ 500. Add 60 + 20 for ₹510 lakh, and net is 510 ÷ 500.',
          },
        ],
      },
      {
        scene: 'You split the losses by account size.',
        data: [
          {
            label: 'Small: 30 accounts, ₹100 lakh',
            value: 'lost ₹50 lakh (5 left ₹40 lakh, cuts ₹10 lakh)',
          },
          { label: 'Large: 20 accounts, ₹400 lakh', value: 'lost ₹20 lakh (cuts only)' },
          { label: 'Gross retention', value: 'small 50%, large 95%' },
        ],
        q: 'Where is the problem?',
        options: [
          {
            text: 'Large accounts. They are 80% of the revenue.',
            pts: 1,
            why: 'They deserve care, and they are getting it: 95% retained. The leak is elsewhere.',
          },
          {
            text: 'Small accounts. They are 20% of the revenue and 71% of the loss.',
            pts: 2,
            why: '₹50 lakh of the ₹70 lakh lost is from small accounts. They kept only half their revenue, and all 5 lost accounts were small.',
          },
          {
            text: 'Everywhere. Spread the effort evenly.',
            pts: 0,
            why: 'Even effort ignores what you just found. One group retains 95% and the other 50%.',
          },
        ],
      },
      {
        scene:
          'Of the 5 small accounts that left, 4 never finished setup. Your manager asks for a plan.',
        q: 'What do you propose?',
        options: [
          {
            text: 'A quarterly review meeting with each of the 30 small accounts.',
            pts: 1,
            why: 'That is 120 meetings a year, and it comes too late. Accounts that never finish setup are lost in month one.',
          },
          {
            text: 'Sell more to large accounts to cover the losses.',
            pts: 0,
            why: 'That is what hid the problem this year. Upsell has a ceiling, and a leak does not.',
          },
          {
            text: 'A group setup session in the first 30 days and a usage alert at day 14. Aim for 70% in small accounts.',
            pts: 2,
            why: 'It acts on the cause and one session serves many accounts. 70% saves ₹20 lakh and lifts the book to 90% gross.',
          },
        ],
      },
    ],
    close:
      'Net retention is 102%, but gross retention is 86%: we lost ₹70 lakh and covered it with ₹80 lakh of upsell and price. Small accounts are 20% of revenue and 71% of the loss. They retain 50% against 95% for large ones, and 4 of the 5 that left never finished setup. A group setup session and a day-14 usage alert should lift small accounts to 70%. That saves ₹20 lakh and takes the book to 90% gross.',
    lesson:
      'Read gross retention before net, split the loss by segment, and fix the cause at the point where accounts are lost.',
  },
]
