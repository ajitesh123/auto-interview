import type { CaseGame } from './types'

export const sales: CaseGame[] = [
  {
    id: 'send-me-pricing',
    type: 'Discovery and objection',
    title: '"Just send me the pricing."',
    prompt:
      'You sell payroll software. You are on a first call with the HR head of a logistics company with 300 employees. Two minutes in she says: "I am short on time. Just send me the pricing."',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'Your software costs ₹1.8 lakh a year for a company this size.',
      'A day of a payroll executive’s time costs ₹2,000. A working day is 8 hours.',
    ],
    rounds: [
      {
        scene: 'She is waiting for your reply.',
        q: 'What do you do?',
        options: [
          {
            text: 'Agree, and ask for three minutes first: "So I send the right plan, how do you run payroll today?"',
            pts: 2,
            why: 'You respect the request and earn the right to ask. A price with no problem attached is only a cost.',
          },
          {
            text: 'Send the price list and follow up next week.',
            pts: 0,
            why: 'She will compare one number with a rival’s number. You have given her nothing else to weigh.',
          },
          {
            text: 'Share your screen and run the full product demo.',
            pts: 0,
            why: 'She said she is short on time. A demo before you know her problem is a tour, not a sale.',
          },
        ],
      },
      {
        scene: 'She gives you three minutes and describes payroll today.',
        data: [
          { label: 'Payroll run each month', value: '3 people for 6 days' },
          { label: 'Payslips with an error', value: '12 of 300 (4%)' },
          { label: 'Time to fix one error', value: '2 hours' },
        ],
        q: 'What is your next question?',
        options: [
          {
            text: '"We have an error-check feature. Would you like to see it?"',
            pts: 1,
            why: 'It fits the problem, but you are pitching before she has said why the errors matter to her.',
          },
          {
            text: '"What is your budget for this?"',
            pts: 1,
            why: 'You need it in time. Asked now, it invites a low number before she has seen any value.',
          },
          {
            text: '"When 12 payslips are wrong, what happens next, and who hears about it?"',
            pts: 2,
            why: 'The facts are on the table. This question turns them into a cost she feels and tells you who else cares.',
          },
        ],
      },
      {
        scene:
          'She says drivers call her directly when pay is wrong, and the finance head complains every month. Then: "A rival quoted ₹1.2 lakh. Your ₹1.8 lakh is too high."',
        data: [
          { label: 'Payroll run today: 18 person-days', value: '₹36,000 a month' },
          { label: 'Fixing errors: 24 hours, 3 days', value: '₹6,000 a month' },
          { label: 'Cost today', value: '₹42,000 a month, ₹5.04 lakh a year' },
          { label: 'With your software: 6 person-days and 4 errors', value: '₹14,000 a month' },
          { label: 'Saving', value: '₹28,000 a month, ₹3.36 lakh a year' },
        ],
        q: 'How do you handle the price objection?',
        options: [
          {
            text: 'Offer 20% off to get closer to the rival.',
            pts: 0,
            why: 'You gave away ₹36,000 a year before finding out what the rival’s price covers.',
          },
          {
            text: 'Go back to her numbers. Payroll costs ₹5.04 lakh a year today. Ask what the ₹1.2 lakh plan does about that.',
            pts: 2,
            why: 'The saving is ₹3.36 lakh against a price of ₹1.8 lakh. The ₹60,000 gap is small beside it, if the rival saves less.',
          },
          {
            text: 'List the features the rival does not have.',
            pts: 1,
            why: 'Some may matter, but a feature list makes her do the sums. Her own numbers already make the case.',
          },
        ],
      },
      {
        scene: 'She says: "This makes sense. Let me think about it and get back to you."',
        q: 'How do you end the call?',
        options: [
          {
            text: '"Of course. I will check in next week."',
            pts: 0,
            why: 'There is no date and no next step. Deals left like this go quiet.',
          },
          {
            text: 'Send the contract today while she is positive.',
            pts: 1,
            why: 'Keen, but the finance head has not seen the numbers. A contract nobody can sign will sit in her inbox.',
          },
          {
            text: 'Ask who else signs off, and book 30 minutes with the finance head on Thursday with a one-page savings sheet.',
            pts: 2,
            why: 'The finance head already complains each month, so he is part of the decision. A dated meeting keeps the deal moving.',
          },
        ],
      },
    ],
    close:
      'I did not send a price list. In three minutes of questions I learned that payroll takes 18 person-days a month and 12 payslips go out wrong. That costs about ₹5.04 lakh a year. Our software saves ₹3.36 lakh of it for ₹1.8 lakh. When she raised the ₹1.2 lakh rival, I went back to her numbers instead of cutting the price. The next step is a call with the finance head on Thursday.',
    lesson:
      'Earn a few questions before the price, turn the answers into her yearly cost, and always leave with a dated next step.',
  },
  {
    id: 'pipeline-gap',
    type: 'Pipeline maths',
    title: 'Week 5 of 13. Will you hit your number?',
    prompt:
      'You are an account executive with a quarterly target of ₹60 lakh. It is the end of week 5 of 13 and you have closed ₹15 lakh. Your manager asks: "Will you hit the number?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'A deal takes 6 weeks from the first discovery call to signature.',
      'Win rates by stage are your own averages from the last four quarters.',
    ],
    rounds: [
      {
        scene: 'You open your pipeline. It adds up to ₹130 lakh.',
        q: 'How do you work out an answer?',
        options: [
          {
            text: 'Yes. I need ₹45 lakh more and I have ₹130 lakh open, almost three times cover.',
            pts: 1,
            why: 'Cover is a quick sanity check, but it counts a first call the same as a proposal about to be signed.',
          },
          {
            text: 'Multiply each stage by its win rate, add what is closed, and compare with the target.',
            pts: 2,
            why: 'A deal at proposal is worth far more than one at discovery. Weighting by stage gives a number you can defend.',
          },
          {
            text: 'Go by feel. I know my deals.',
            pts: 0,
            why: 'Your manager cannot check a feeling, and reps who forecast by feel are optimistic more often than not.',
          },
        ],
      },
      {
        scene: 'Your open pipeline by stage.',
        data: [
          { label: 'Proposal sent', value: '6 deals, ₹30 lakh, win rate 50%' },
          { label: 'Demo done', value: '10 deals, ₹40 lakh, win rate 25%' },
          { label: 'Discovery', value: '20 deals, ₹60 lakh, win rate 10%' },
          { label: 'Total open', value: '36 deals, ₹130 lakh' },
          { label: 'Closed so far', value: '₹15 lakh' },
        ],
        q: 'What is your forecast for the quarter?',
        options: [
          {
            text: '₹31 lakh, so the gap is ₹29 lakh.',
            pts: 0,
            why: '₹31 lakh is the weighted pipeline alone. You forgot the ₹15 lakh already closed.',
          },
          {
            text: '₹46 lakh, so the gap is ₹14 lakh.',
            pts: 2,
            why: '15 + 10 + 6 is ₹31 lakh of weighted pipeline, and ₹15 lakh closed makes ₹46 lakh. 60 − 46 leaves ₹14 lakh.',
          },
          {
            text: '₹145 lakh, well over target.',
            pts: 0,
            why: 'That assumes every open deal closes. Your own history says one in ten discovery deals does.',
          },
        ],
      },
      {
        scene: 'You have 8 weeks left and a ₹14 lakh gap.',
        q: 'Where do you spend your time?',
        options: [
          {
            text: 'Prospecting. Fill the top of the pipeline with new deals.',
            pts: 1,
            why: '₹14 lakh at a 10% win rate needs ₹140 lakh of new pipeline, about 47 deals. They must all start within 2 weeks.',
          },
          {
            text: 'Late-stage deals first. Move ₹32 lakh of demo deals to proposal and lift proposal wins from 50% to 70%.',
            pts: 2,
            why: 'Moving ₹32 lakh from 25% to 50% adds ₹8 lakh. 20 more points on ₹30 lakh adds ₹6 lakh, which closes the ₹14 lakh gap.',
          },
          {
            text: 'Offer discounts to everyone at the proposal stage.',
            pts: 0,
            why: 'A discount cuts the value of deals you were going to win anyway. It also teaches buyers to wait for quarter end.',
          },
        ],
      },
      {
        scene: 'Your manager is still waiting for an answer.',
        q: 'What do you tell her?',
        options: [
          {
            text: '"Yes, I will hit ₹60 lakh."',
            pts: 0,
            why: 'Your own numbers say ₹46 lakh. A promise with no plan behind it becomes a surprise in week 12.',
          },
          {
            text: '"I am at ₹46 lakh. That is the most I can do."',
            pts: 1,
            why: 'Honest, but it hands her a problem with no plan. She needs to know what you will do about the gap.',
          },
          {
            text: '"I forecast ₹46 lakh, a ₹14 lakh gap. Here is the plan. Can you join two proposal calls?"',
            pts: 2,
            why: 'A number, the gap, a plan and one clear ask. She can now help you and forecast her own team.',
          },
        ],
      },
    ],
    close:
      'I have closed ₹15 lakh. The open pipeline of ₹130 lakh is worth ₹31 lakh when weighted by stage, so I forecast ₹46 lakh against ₹60 lakh. New prospecting would need about 47 deals to start in two weeks. So the plan is late-stage work. Moving ₹32 lakh of demo deals to proposal adds ₹8 lakh, and lifting proposal wins to 70% adds ₹6 lakh.',
    lesson:
      'Weight the pipeline by stage, name the gap early, and close it with deals that can still finish in time.',
  },
]
