import type { CaseGame } from './types'

export const foundersOffice: CaseGame[] = [
  {
    id: 'five-asks',
    type: 'Prioritisation',
    title: 'Five asks from the founder. One week.',
    prompt:
      'You work in the founder’s office at a software startup. On Monday morning the founder sends you five tasks and says: "All of these are important." You have five working days.',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'The company has ₹1.2 crore in the bank and spends ₹40 lakh a month more than it earns.',
      'Three customers owe ₹80 lakh in overdue invoices.',
    ],
    rounds: [
      {
        scene: 'The five tasks, with your estimate of the time each needs.',
        data: [
          { label: 'Investor update, board meeting on Friday', value: '1 day' },
          { label: 'Chase ₹80 lakh of overdue invoices', value: '2 days' },
          { label: 'Shortlist for a head of sales', value: '2 days' },
          { label: 'Competitor study', value: '2 days' },
          { label: 'Pick a vendor for the office move', value: '1 day' },
          { label: 'Total', value: '8 days of work, 5 days available' },
        ],
        q: 'What do you ask before you put them in order?',
        options: [
          {
            text: 'What is the biggest risk to the company this quarter, and which of these have a fixed date?',
            pts: 2,
            why: 'Eight days do not fit into five. The biggest risk and the fixed dates tell you what cannot slip.',
          },
          {
            text: 'Which one does the founder want first?',
            pts: 1,
            why: 'Fair, but she has already said all five. Bring her a way to choose, not the same question back.',
          },
          {
            text: 'Nothing. Start with the quickest tasks to clear the list.',
            pts: 0,
            why: 'You would finish the office move and the update, and start the important work on Wednesday.',
          },
        ],
      },
      {
        scene: 'The founder replies: "Cash. And the board meeting cannot move."',
        data: [
          { label: 'Cash in the bank', value: '₹1.2 crore' },
          { label: 'Net spend each month', value: '₹40 lakh' },
          { label: 'Months of cash left', value: '3' },
        ],
        q: 'What goes first?',
        options: [
          {
            text: 'The investor update. It has the only fixed date.',
            pts: 1,
            why: 'It must be done by Friday, but it takes one day. It fits on Thursday with room to spare.',
          },
          {
            text: 'The head of sales shortlist. Sales fixes cash.',
            pts: 0,
            why: 'A new sales head brings money in months from now. The company has three months of cash today.',
          },
          {
            text: 'The overdue invoices. ₹80 lakh is two more months of cash.',
            pts: 2,
            why: '80 ÷ 40 is 2 months, so cash goes from 3 months to 5. Nothing else on the list changes the company’s position as much.',
          },
        ],
      },
      {
        scene:
          'Your plan: invoices on Monday and Tuesday, sales shortlist on Wednesday and Thursday, investor update on Friday morning.',
        q: 'What do you do about the other two tasks?',
        options: [
          {
            text: 'Work late every night and do all five.',
            pts: 0,
            why: 'Eight days of work in five means everything is done badly, the cash work included.',
          },
          {
            text: 'Leave them off quietly and hope she does not ask.',
            pts: 0,
            why: 'She will find out on Friday. A missed task you flagged is a plan, and one you hid is a surprise.',
          },
          {
            text: 'Tell her today: the office move goes to the admin lead, and the competitor study waits a week. Ask if she agrees.',
            pts: 2,
            why: '2 + 2 + 1 is 5 days. You have said plainly what will not happen and given her the chance to change it.',
          },
        ],
      },
      {
        scene:
          'Wednesday morning. The invoices are chased. The founder messages: "A big customer wants a pilot proposal by Friday. It could be ₹50 lakh a year. Drop everything."',
        q: 'What do you do?',
        options: [
          {
            text: 'Offer the trade: proposal on Wednesday and Thursday, investor update on Friday, sales shortlist moves to next week.',
            pts: 2,
            why: '2 + 1 is the 3 days left. The fixed date holds, and the task that slips has no deadline.',
          },
          {
            text: 'Do the proposal and ask the founder to write the investor update herself.',
            pts: 1,
            why: 'It protects both deadlines, but pushes a day of work on to the busiest person in the company.',
          },
          {
            text: 'Say the week is already planned and the proposal must wait.',
            pts: 0,
            why: 'A ₹50 lakh customer with a Friday deadline matters more than a shortlist with no date. Plans exist to be changed.',
          },
        ],
      },
    ],
    close:
      'Five tasks needed 8 days and I had 5. The company has 3 months of cash, so chasing ₹80 lakh of invoices came first: it adds 2 months. The investor update has a fixed date and takes one day. I told the founder on Monday that the office move would go to the admin lead and the competitor study would wait. When the ₹50 lakh proposal arrived on Wednesday, I moved the sales shortlist to next week and kept the board date.',
    lesson:
      'Order work by the company’s biggest risk and by fixed dates, and say early and plainly what will not get done.',
  },
  {
    id: 'second-city',
    type: 'Unit economics',
    title: 'The founder wants to launch a second city. Ready?',
    prompt:
      'You work in the founder’s office at a home-services startup that runs in one city. The founder says: "Investors want to see two cities. Launch the second next month. It will cost ₹60 lakh." She asks you to check the plan.',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'The company keeps 20% of each job as its revenue.',
      'The launch plan expects 5,000 new customers in the second city in year one.',
    ],
    rounds: [
      {
        scene: 'You have the launch budget and a date.',
        q: 'What do you check first?',
        options: [
          {
            text: 'Which city has the largest population.',
            pts: 1,
            why: 'You will need it to choose the city. First find out whether the model is worth copying at all.',
          },
          {
            text: 'Whether the first city earns back what it spends to win a customer.',
            pts: 2,
            why: 'A second city copies the first. If one customer loses money here, a new city makes the loss bigger.',
          },
          {
            text: 'How fast a city team can be hired.',
            pts: 0,
            why: 'That is about how to launch. Nobody has yet asked whether to launch.',
          },
        ],
      },
      {
        scene: 'The first city, per job and per customer.',
        data: [
          { label: 'Average job', value: '₹500' },
          { label: 'Company revenue (20%)', value: '₹100' },
          { label: 'Partner bonus ₹25, payment and support ₹15', value: '₹40' },
          { label: 'Left per job', value: '₹60' },
          { label: 'Cost to win a new customer', value: '₹600' },
          { label: 'Jobs per customer in the first year', value: '4' },
        ],
        q: 'What do these numbers say?',
        options: [
          {
            text: 'Each job makes ₹60, so the model works. Launch.',
            pts: 0,
            why: 'A job makes ₹60 only after the customer exists. Winning that customer cost ₹600.',
          },
          {
            text: 'A customer costs ₹600 and a job is ₹500, so we are nearly even after one job.',
            pts: 0,
            why: '₹500 is what the customer pays. The company keeps ₹100 and has ₹60 left after costs.',
          },
          {
            text: 'A customer returns ₹240 in the first year against ₹600 spent. We lose ₹360 on each one.',
            pts: 2,
            why: '4 × ₹60 is ₹240, which is 40% of ₹600. It would take 10 jobs to earn the cost back.',
          },
        ],
      },
      {
        scene: 'The founder asks: "What would have to be true for you to say yes?"',
        q: 'What bar do you set?',
        options: [
          {
            text: 'Six jobs a year per customer, and a cost of ₹360 or less to win one. Test both here for one quarter.',
            pts: 2,
            why: '6 × ₹60 is ₹360, so a customer pays for itself within a year. A bar she can measure, with a date.',
          },
          {
            text: 'Raise our share of each job from 20% to 30%.',
            pts: 0,
            why: 'Revenue becomes ₹150 and ₹110 is left, so 4 × 110 is ₹440, still short of ₹600. Partners may also leave.',
          },
          {
            text: 'Cut the cost of winning a customer to ₹240.',
            pts: 1,
            why: 'It meets the bar on paper. But a 60% cut on one lever is hard to get without growth stopping.',
          },
        ],
      },
      {
        scene: 'She pushes back: "Investors will not wait a quarter."',
        q: 'What do you tell her?',
        options: [
          {
            text: 'Then launch next month. Investors matter most.',
            pts: 0,
            why: 'You were asked to check the plan. Agreeing against your own numbers is not a check.',
          },
          {
            text: 'Do not launch a second city until the whole company is profitable.',
            pts: 1,
            why: 'Too strict. The test is whether a customer pays back, not whether the whole company is in profit.',
          },
          {
            text: 'Not yet. 5,000 customers at today’s numbers lose ₹18 lakh on top of the ₹60 lakh. Start low-cost groundwork in the new city now.',
            pts: 2,
            why: '5,000 × ₹360 is ₹18 lakh. You gave the cost of going early, a dated path to yes, and something to show investors now.',
          },
        ],
      },
    ],
    close:
      'In the first city a job leaves ₹60 and a customer does 4 jobs a year: ₹240 back on ₹600 spent to win them. A second city would repeat that. 5,000 new customers would lose ₹18 lakh on top of the ₹60 lakh launch cost. I would set a one-quarter bar here: six jobs a year and a cost of ₹360 or less per customer. Meanwhile we start signing partners in the new city, so launch is quick once the bar is met.',
    lesson:
      'Before copying a model to a new place, check that one customer pays back, and tell the founder what would make it a yes.',
  },
]
