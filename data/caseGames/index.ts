import type { CaseGame } from './types'
import { aipm } from './aipm'
import { customerSuccessManager } from './customer-success-manager'
import { dataScientist } from './data-scientist'
import { financialAnalyst } from './financial-analyst'
import { foundersOffice } from './founders-office'
import { marketingManager } from './marketing-manager'
import { productAnalyst } from './product-analyst'
import { sales } from './sales'
import { softwareEngineer } from './software-engineer'
import { strategyAndOperations } from './strategy-and-operations'

const pm: CaseGame[] = [
  {
    id: 'checkout-drop',
    type: 'Root cause',
    title: 'Orders dropped this week. Find out why.',
    prompt:
      'You are the product manager for a food delivery app. On Friday your manager says: "Cart-to-order conversion fell from 50% to 46% this week. What is going on?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'Half of all carts are on Android and half on iPhone.',
      'Android has 10,000 carts a day.',
    ],
    rounds: [
      {
        scene: 'Your manager is waiting for your first move.',
        q: 'What do you do first?',
        options: [
          {
            text: 'Confirm the number: same definition, same days of the week, and when exactly it started.',
            pts: 2,
            why: 'A drop can be a tracking change or a holiday. Thirty seconds of checking saves a day of chasing a problem that is not there.',
          },
          {
            text: 'List five ideas to improve checkout and pick the fastest one.',
            pts: 0,
            why: 'You are fixing before you know what broke. Interviewers mark this down more than anything else in a root-cause case.',
          },
          {
            text: 'Ask engineering what shipped this week.',
            pts: 1,
            why: 'A good question, but second. First make sure the drop is real and know the day it began, so the release list means something.',
          },
        ],
      },
      {
        scene: 'The number is real. It started on Tuesday. You can cut the data one way first.',
        data: [
          { label: 'Android, before → now', value: '50% → 42%' },
          { label: 'iPhone, before → now', value: '50% → 50%' },
          { label: 'Overall (half and half)', value: '50% → 46%' },
        ],
        q: 'What does this tell you?',
        options: [
          {
            text: 'The whole drop is on Android. Look at what changed on Android on Tuesday.',
            pts: 2,
            why: 'Half of 42 plus half of 50 is 46, so Android explains all of it. You have halved the search in one cut.',
          },
          {
            text: 'Conversion is down everywhere, so it is probably prices or a competitor.',
            pts: 0,
            why: 'iPhone did not move. An outside cause would hit both.',
          },
          {
            text: 'Android users are lower intent, so this may be normal.',
            pts: 0,
            why: 'Android was at 50% last week. The question is what changed, not how the two groups differ.',
          },
        ],
      },
      {
        scene: 'Android app version 7.2 went out on Tuesday. You look at payments on Android.',
        data: [
          { label: 'UPI payments that succeed', value: '90% → 70%' },
          { label: 'Card payments that succeed', value: '92% → 92%' },
        ],
        q: 'Which check do you run next?',
        options: [
          {
            text: 'Compare UPI success on version 7.2 against 7.1, the version before.',
            pts: 2,
            why: 'This is the one test that confirms or kills the idea: if 7.1 is still at 90%, the release broke UPI.',
          },
          {
            text: 'Survey Android users about checkout.',
            pts: 0,
            why: 'Too slow and too vague when the logs can answer in minutes.',
          },
          {
            text: 'Ask the payment partner whether UPI had an outage.',
            pts: 1,
            why: 'Worth one message, but an outage would hit iPhone UPI as well, and iPhone is fine.',
          },
        ],
      },
      {
        scene:
          'Confirmed: UPI succeeds 90% of the time on 7.1 and 70% on 7.2. Engineering says a proper fix needs three days.',
        q: 'What do you recommend today?',
        options: [
          {
            text: 'Roll back to 7.1 today, fix UPI properly, then ship again. We are losing about 800 orders a day.',
            pts: 2,
            why: '8 points of 10,000 Android carts is 800 orders a day. Stopping the loss comes before the perfect fix, and you gave the number.',
          },
          {
            text: 'Wait three days for the fix so we ship only once.',
            pts: 0,
            why: 'Three days costs about 2,400 orders. Neater for the team, worse for the business.',
          },
          {
            text: 'Hide UPI on Android until the fix is ready.',
            pts: 1,
            why: 'It stops failed payments, but UPI users may leave instead of switching to cards. A rollback loses nothing.',
          },
        ],
      },
    ],
    close:
      'Conversion fell 4 points and all of it is Android. Version 7.2, released Tuesday, took UPI success from 90% to 70%. I recommend rolling back today, which stops a loss of about 800 orders a day, and shipping the fix behind a check on payment success by method.',
    lesson:
      'Confirm, cut the data until one group explains the drop, test one idea, then stop the loss.',
  },
  {
    id: 'three-features',
    type: 'Prioritisation',
    title: 'Three features, one quarter. Pick one.',
    prompt:
      'You run the product for a grocery app. You have one team for one quarter and three requests on the table. Your manager asks: "Which one do we build, and why?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'This quarter the company goal is more repeat orders.',
    ],
    rounds: [
      {
        scene:
          'Three requests: a one-tap reorder button, a loyalty points programme, and dark mode.',
        q: 'What do you ask before comparing them?',
        options: [
          {
            text: 'What is the one goal for this quarter, and how do we measure it?',
            pts: 2,
            why: 'Without a goal, any of the three can win the argument. With "repeat orders" you have a ruler.',
          },
          {
            text: 'Which one do users ask for most?',
            pts: 1,
            why: 'Useful, but loud requests are not the same as impact on the goal.',
          },
          {
            text: 'Which one is quickest to build?',
            pts: 0,
            why: 'Speed matters only after you know what each one is worth.',
          },
        ],
      },
      {
        scene: 'The goal is repeat orders. Here is what the team estimates.',
        data: [
          { label: 'Reorder button', value: '800 extra orders a month, 2 weeks to build' },
          { label: 'Loyalty points', value: '1,500 extra orders a month, 10 weeks to build' },
          { label: 'Dark mode', value: 'no measured effect on orders, 3 weeks to build' },
        ],
        q: 'Which goes first?',
        options: [
          {
            text: 'Reorder button: 400 extra orders per week of work, against 150 for loyalty.',
            pts: 2,
            why: '800 ÷ 2 is 400 and 1,500 ÷ 10 is 150. Per week of effort the button is worth almost three times as much, and it ships early enough to learn from.',
          },
          {
            text: 'Loyalty points: it has the biggest number.',
            pts: 1,
            why: 'It is the biggest total, but it uses the whole quarter and the estimate is the least certain. A fine second project.',
          },
          {
            text: 'Dark mode: users keep asking for it.',
            pts: 0,
            why: 'It does nothing for this quarter’s goal.',
          },
        ],
      },
      {
        scene:
          'The head of sales objects: a large corporate client asked for dark mode and she promised it.',
        q: 'How do you respond?',
        options: [
          {
            text: 'Ask what the client needs it for and what the account is worth, then offer a date after the reorder button ships.',
            pts: 2,
            why: 'You take her problem seriously, get the missing number, and keep the plan. Two weeks of delay is easy to sell.',
          },
          {
            text: 'Explain that the data says no.',
            pts: 0,
            why: 'True and useless. She still has a promise to keep and you have made an opponent.',
          },
          {
            text: 'Switch to dark mode to keep the client happy.',
            pts: 0,
            why: 'You dropped the company goal for one request without knowing what the account is worth.',
          },
        ],
      },
      {
        scene: 'The reorder button is approved.',
        q: 'How will you know it worked?',
        options: [
          {
            text: 'Repeat orders per user per month in a test group against a control group, and watch refunds as a safety check.',
            pts: 2,
            why: 'One success number tied to the goal, a fair comparison, and one number that tells you if you caused harm.',
          },
          {
            text: 'Count taps on the button.',
            pts: 1,
            why: 'Taps show it is used, not that people order more. They may only be ordering in a different way.',
          },
          {
            text: 'Ask users if they like it.',
            pts: 0,
            why: 'Liking a feature and ordering more are different things.',
          },
        ],
      },
    ],
    close:
      'The goal is repeat orders. The reorder button gives 400 extra orders per week of work against 150 for loyalty, so it goes first and loyalty second. Dark mode gets a date after that for the corporate client. Success is repeat orders per user against a control group, with refunds as the safety check.',
    lesson: 'Name the goal, compare value per week of effort, and give the person who lost a date.',
  },
]

const consulting: CaseGame[] = [
  {
    id: 'coffee-profit',
    type: 'Profitability',
    title: 'A coffee chain’s profit fell 20%. Find the leak.',
    prompt:
      'Your client is a coffee chain. Revenue was flat at ₹100 crore, but profit fell from ₹20 crore to ₹16 crore. The CEO asks why, and what to do.',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'The chain sold 5 crore cups in both years.',
      'A black coffee costs ₹5 to make and a milk drink costs ₹9.',
    ],
    rounds: [
      {
        scene: 'The interviewer has stated the case and is waiting.',
        q: 'How do you open?',
        options: [
          {
            text: 'Profit is revenue minus cost. Revenue is flat, so costs rose by ₹4 crore. I will find which cost.',
            pts: 2,
            why: 'One sentence turns a vague problem into a precise one: 100 − 80 = 20 last year, 100 − 84 = 16 now.',
          },
          {
            text: 'I would study the market and the competitors first.',
            pts: 0,
            why: 'Revenue did not fall. The market is not where the problem is.',
          },
          {
            text: 'They should raise prices.',
            pts: 0,
            why: 'A fix before a diagnosis. You may be right by luck, but the interviewer cannot tell.',
          },
        ],
      },
      {
        scene: 'You ask for the cost breakdown.',
        data: [
          { label: 'Ingredients, last year → this year', value: '₹35 crore → ₹39 crore' },
          { label: 'Rent', value: '₹20 crore → ₹20 crore' },
          { label: 'Staff', value: '₹20 crore → ₹20 crore' },
          { label: 'Other', value: '₹5 crore → ₹5 crore' },
          { label: 'Total', value: '₹80 crore → ₹84 crore' },
        ],
        q: 'Where do you go next?',
        options: [
          {
            text: 'Ingredients explain all ₹4 crore. Is it more cups, or more cost per cup?',
            pts: 2,
            why: 'You found the line and immediately split it into its two drivers: volume and cost per unit.',
          },
          {
            text: 'Rent is a big fixed cost, so renegotiate leases.',
            pts: 0,
            why: 'Rent did not change. It may be worth doing one day, but it does not answer the question.',
          },
          {
            text: 'Cut staff to recover the ₹4 crore.',
            pts: 0,
            why: 'You are cutting a cost that did not move to pay for one that did.',
          },
        ],
      },
      {
        scene: 'Cups sold are flat at 5 crore. So cost per cup went from ₹7.0 to ₹7.8.',
        data: [
          { label: 'Share of milk drinks', value: '50% → 70%' },
          { label: 'Price paid for beans and milk', value: 'unchanged' },
        ],
        q: 'What is driving the cost per cup?',
        options: [
          {
            text: 'The mix. Customers moved to milk drinks, which cost ₹9 to make against ₹5.',
            pts: 2,
            why: 'Half and half gives ₹7.0. At 70% milk drinks: 0.7 × 9 + 0.3 × 5 = ₹7.8. The mix explains the whole rise.',
          },
          {
            text: 'Suppliers raised their prices.',
            pts: 0,
            why: 'The data says input prices are unchanged.',
          },
          {
            text: 'Stores are wasting more.',
            pts: 1,
            why: 'A fair idea to test, but the mix already explains every rupee, so waste is not needed to close the gap.',
          },
        ],
      },
      {
        scene: 'The CEO wants one recommendation.',
        q: 'What do you recommend?',
        options: [
          {
            text: 'Raise milk drink prices by ₹1. On 3.5 crore cups that recovers ₹3.5 crore of the ₹4 crore. Test in a few stores first.',
            pts: 2,
            why: '70% of 5 crore cups is 3.5 crore. You sized the fix, showed it nearly closes the gap, and named the risk by proposing a test.',
          },
          {
            text: 'Promote black coffee to shift customers back.',
            pts: 1,
            why: 'It attacks the cause, but pushing customers away from what they want is slow and may cost revenue.',
          },
          {
            text: 'Cut costs by 5% across the board.',
            pts: 0,
            why: 'A blunt cut ignores what you just found and risks quality in the product customers are choosing.',
          },
        ],
      },
    ],
    close:
      'Profit fell ₹4 crore because ingredient cost rose ₹4 crore. Volume was flat; customers moved from black coffee to milk drinks, taking cost per cup from ₹7.0 to ₹7.8. A ₹1 increase on milk drinks recovers ₹3.5 crore. I would test it in a few stores and watch volumes before rolling it out.',
    lesson:
      'Split profit into revenue and cost, find the one line that moved, then split that line again.',
  },
  {
    id: 'scooter-market',
    type: 'Market sizing',
    title: 'How many electric scooters sell in Bengaluru each year?',
    prompt:
      'A client wants to open electric scooter showrooms in Bengaluru. The partner asks you: "Roughly how many electric scooters are sold there in a year?"',
    minutes: 6,
    assumptions: [
      'Every number here is a practice assumption, not a market fact.',
      'Population 1.3 crore, 4 people per household.',
      '60% of households own a two-wheeler and replace it every 8 years.',
      '20% of new two-wheelers are electric. An electric scooter sells for ₹1.2 lakh.',
      'For the cross-check: about 100 two-wheeler showrooms in the city.',
    ],
    rounds: [
      {
        scene: 'You have thirty seconds to choose an approach.',
        q: 'How do you start?',
        options: [
          {
            text: 'Households → those owning a two-wheeler → how often they replace it → the electric share.',
            pts: 2,
            why: 'Each step is something you can estimate and defend, and the interviewer can follow it on paper.',
          },
          {
            text: 'Recall a figure from a news report.',
            pts: 0,
            why: 'The case tests whether you can build a number, not whether you remember one.',
          },
          {
            text: 'Count showrooms and guess sales per showroom.',
            pts: 1,
            why: 'A valid second method for checking, but both inputs are harder to defend than households.',
          },
        ],
      },
      {
        scene: 'You run the numbers out loud.',
        data: [
          { label: 'Households', value: '1.3 crore ÷ 4 = 32.5 lakh' },
          { label: 'Own a two-wheeler (60%)', value: '19.5 lakh' },
          { label: 'Replaced each year (÷ 8)', value: 'about 2.44 lakh' },
        ],
        q: 'How many of those are electric each year?',
        options: [
          {
            text: 'About 49,000.',
            pts: 2,
            why: '20% of 2.44 lakh is about 48,750. Rounding to 49,000 is right: more digits would pretend to a precision you do not have.',
          },
          {
            text: 'About 3.9 lakh.',
            pts: 0,
            why: 'That is 20% of all two-wheeler households, not of yearly sales. You skipped the replacement step.',
          },
          {
            text: 'About 4,900.',
            pts: 0,
            why: 'A slip of one zero. Say each step aloud so the interviewer can catch it with you.',
          },
        ],
      },
      {
        scene: 'The partner asks: "Does that feel right?"',
        q: 'How do you check it?',
        options: [
          {
            text: 'Try a second route: about 49,000 a year is roughly 135 a day across the city. With around 100 showrooms that is one or two each a day, which is believable.',
            pts: 2,
            why: '49,000 ÷ 365 is about 134. A second route that lands in a believable place is the strongest check there is.',
          },
          {
            text: 'Say you are confident in the method.',
            pts: 0,
            why: 'Confidence is not a check.',
          },
          {
            text: 'Offer to redo the arithmetic.',
            pts: 1,
            why: 'It catches slips, but not a wrong assumption. A different route can catch both.',
          },
        ],
      },
      {
        scene: 'The partner asks: "So what does this mean for the client?"',
        q: 'What is your answer?',
        options: [
          {
            text: 'About ₹585 crore a year at ₹1.2 lakh each. A 5% share is roughly 2,400 scooters, about ₹29 crore. The number most worth checking is the 20% electric share.',
            pts: 2,
            why: '48,750 × ₹1.2 lakh is ₹585 crore; 5% of 48,750 is about 2,440, worth about ₹29 crore. You turned a count into money, into the client’s slice, and named the weakest assumption.',
          },
          {
            text: 'The market is about 49,000 scooters.',
            pts: 1,
            why: 'Correct, but it repeats the number. The partner asked what it means.',
          },
          {
            text: 'The market is large, so they should enter.',
            pts: 0,
            why: 'Market size alone does not decide entry. You have said nothing about share, margin or rivals.',
          },
        ],
      },
    ],
    close:
      'About 49,000 electric scooters a year: 32.5 lakh households, 60% with a two-wheeler, replaced every 8 years, 20% electric. That is about ₹585 crore. A 5% share would be around 2,400 scooters and ₹29 crore. The electric share is the assumption I would check first.',
    lesson:
      'Build the number in steps you can defend, check it by a second route, and say what it means in money.',
  },
]

const ba: CaseGame[] = [
  {
    id: 'crm-dashboard',
    type: 'Requirements',
    title: '"The CRM is slow. Build us a dashboard."',
    prompt:
      'You are a business analyst. The head of sales says: "The CRM is too slow for my team. We need a new dashboard." You have one week to come back with a plan.',
    minutes: 6,
    assumptions: ['All numbers are made up for practice.', 'A sales rep updates 10 leads a day.'],
    rounds: [
      {
        scene: 'The request is on your desk.',
        q: 'What do you do first?',
        options: [
          {
            text: 'Sit with three reps for an hour each and watch what "slow" means in their day.',
            pts: 2,
            why: 'A requested solution is a clue, not a requirement. Watching the work shows the real problem within a day.',
          },
          {
            text: 'Write the specification for the dashboard.',
            pts: 0,
            why: 'You are documenting a solution nobody has tested against the problem.',
          },
          {
            text: 'Send a survey to the whole sales team.',
            pts: 1,
            why: 'You will get opinions. Observation gets facts, faster.',
          },
        ],
      },
      {
        scene:
          'What you saw: the pages load quickly. But updating one lead means 14 fields across three screens.',
        data: [
          { label: 'Time to update one lead', value: '6 minutes' },
          { label: 'Fields actually used later', value: '5 of 14' },
        ],
        q: 'What is the real requirement?',
        options: [
          {
            text: 'Cut the time to update a lead. A dashboard would not change it.',
            pts: 2,
            why: '"Slow" meant slow to use, not slow to load. You have restated the need as an outcome the business can measure.',
          },
          {
            text: 'A dashboard, as requested.',
            pts: 0,
            why: 'The reps would still spend 6 minutes per lead, now with a nicer chart.',
          },
          {
            text: 'Faster servers.',
            pts: 0,
            why: 'Pages already load quickly. The delay is in the typing.',
          },
        ],
      },
      {
        scene: 'You must write it down so engineering can build it.',
        q: 'Which version is best?',
        options: [
          {
            text: 'As a sales rep, I can update a lead on one screen with 5 fields, so that it takes under 2 minutes. Done when 9 of 10 test updates finish in under 2 minutes.',
            pts: 2,
            why: 'Who, what, why, and a test anyone can run. Nobody can argue later about whether it is finished.',
          },
          {
            text: 'Make lead updates faster and easier.',
            pts: 0,
            why: 'Nobody can build or test "easier".',
          },
          {
            text: 'Remove nine fields from the lead form.',
            pts: 1,
            why: 'Clear to build, but it names a solution and loses the reason. If one of the nine is needed for a report, nobody knows what to trade.',
          },
        ],
      },
      {
        scene: 'The head of sales asks: "Is this worth doing instead of my dashboard?"',
        q: 'What do you tell her?',
        options: [
          {
            text: 'It saves each rep 40 minutes a day: 10 updates, 4 minutes saved on each. I would still add one small view she needs, after this ships.',
            pts: 2,
            why: '10 × (6 − 2) = 40 minutes. You gave the number in her terms and kept her original need alive.',
          },
          {
            text: 'The analysis shows a dashboard is not the right solution.',
            pts: 0,
            why: 'Correct and likely to lose the room. She asked about value, so answer in value.',
          },
          {
            text: 'Offer to build both at once.',
            pts: 1,
            why: 'It avoids the argument but splits the team and delays the part that saves time.',
          },
        ],
      },
    ],
    close:
      'The CRM is not slow to load; it is slow to use. Updating a lead takes 6 minutes across three screens and 14 fields, of which 5 are used. One screen with 5 fields brings that under 2 minutes and saves each rep 40 minutes a day. I would ship that first, then add the one view the head of sales needs.',
    lesson:
      'Treat the requested solution as a clue, watch the work, and write the need as a result someone can test.',
  },
  {
    id: 'refund-process',
    type: 'Process improvement',
    title: 'Refunds take 9 days. Cut that.',
    prompt:
      'You are a business analyst at an online store. Customers complain that refunds take 9 days. Operations asks you to bring it down.',
    minutes: 6,
    assumptions: ['All numbers are made up for practice.', '70% of refunds are under ₹500.'],
    rounds: [
      {
        scene: 'You are starting from the complaint alone.',
        q: 'What is your first step?',
        options: [
          {
            text: 'Map the process as it runs today, step by step, with the time each step takes.',
            pts: 2,
            why: 'You cannot shorten what you have not measured. The map shows where the 9 days go.',
          },
          {
            text: 'Propose a new refund system.',
            pts: 0,
            why: 'A new system can copy the same delay.',
          },
          {
            text: 'Ask the bank to move faster.',
            pts: 0,
            why: 'You do not yet know the bank is the slow step.',
          },
        ],
      },
      {
        scene: 'The map.',
        data: [
          { label: 'Support agent checks the request', value: '1 day' },
          { label: 'Finance approves', value: '5 days' },
          { label: 'Bank sends the money', value: '3 days' },
          { label: 'Total', value: '9 days' },
        ],
        q: 'Where do you focus?',
        options: [
          {
            text: 'Finance approval: 5 of the 9 days. Find out why it takes 5.',
            pts: 2,
            why: 'Go to the biggest block first, and ask why before proposing anything.',
          },
          {
            text: 'The agent check, because it is in our team and easy to change.',
            pts: 0,
            why: 'Even at zero days you would still be at 8.',
          },
          {
            text: 'The bank, because 3 days is long.',
            pts: 1,
            why: 'Worth a look later, but it is outside the company and smaller than the approval step.',
          },
        ],
      },
      {
        scene: 'Finance approves refunds in one batch a week, to check for fraud.',
        q: 'What do you propose?',
        options: [
          {
            text: 'Approve refunds under ₹500 automatically. Finance keeps reviewing the larger ones.',
            pts: 2,
            why: 'It removes the wait for 70% of customers and keeps the fraud check where the money is.',
          },
          {
            text: 'Ask finance to approve every day instead of every week.',
            pts: 1,
            why: 'It helps everyone a little, but adds daily work to finance and still leaves a queue.',
          },
          {
            text: 'Remove finance approval entirely.',
            pts: 0,
            why: 'Fast, and it removes the fraud check on the large refunds, which is the reason the step exists.',
          },
        ],
      },
      {
        scene: 'Operations asks: "What will the average be, and what could go wrong?"',
        q: 'What do you answer?',
        options: [
          {
            text: 'About 5.5 days on average. Small refunds take 4 days, the rest stay at 9. The risk is many small fake refunds, so cap them per customer per month.',
            pts: 2,
            why: 'Small ones: 1 + 0 + 3 = 4 days. Average: 0.7 × 4 + 0.3 × 9 = 5.5. You gave the number, how it is made, and a guard against the obvious abuse.',
          },
          {
            text: 'About 4 days.',
            pts: 1,
            why: 'True for small refunds only. The 30% that still wait pull the average to 5.5.',
          },
          {
            text: 'It will be much faster.',
            pts: 0,
            why: 'Operations asked for a number and a risk.',
          },
        ],
      },
    ],
    close:
      'Refunds take 9 days: 1 with support, 5 waiting for a weekly finance batch, 3 at the bank. Approving refunds under ₹500 automatically takes 70% of them to 4 days and the average to 5.5. A monthly cap per customer guards against abuse, and finance keeps reviewing large refunds.',
    lesson:
      'Map it, go to the biggest block, ask why it exists, and keep the reason while removing the wait.',
  },
]

const da: CaseGame[] = [
  {
    id: 'aov-up',
    type: 'Reading a metric',
    title: 'Average order value is up 10%. Good news?',
    prompt:
      'You are a data analyst at an online store. Marketing ran a campaign: free delivery on orders above ₹400. They report: "Average order value rose 10%. The campaign worked." Your manager asks if you agree.',
    minutes: 5,
    assumptions: ['All numbers are made up for practice.'],
    rounds: [
      {
        scene: 'You have one number: average order value went from ₹400 to ₹440.',
        q: 'What do you check first?',
        options: [
          {
            text: 'The number of orders and the total revenue in the same weeks.',
            pts: 2,
            why: 'An average can rise because small orders disappeared. Only the total tells you if the business gained.',
          },
          {
            text: 'Nothing. A 10% rise is clear.',
            pts: 0,
            why: 'An average on its own hides how many orders are behind it.',
          },
          {
            text: 'Whether the rise is statistically significant.',
            pts: 1,
            why: 'A fair question, but a significant rise in an average can still mean less money.',
          },
        ],
      },
      {
        scene: 'You pull the totals.',
        data: [
          { label: 'Before: orders × average', value: '1,000 × ₹400 = ₹4,00,000' },
          { label: 'After: orders × average', value: '800 × ₹440 = ₹3,52,000' },
        ],
        q: 'What happened?',
        options: [
          {
            text: 'Revenue fell 12%. The average rose because 200 orders went missing.',
            pts: 2,
            why: '3,52,000 ÷ 4,00,000 is 0.88. Fewer orders at a higher average is a smaller business.',
          },
          {
            text: 'The campaign worked: customers spend more per order.',
            pts: 0,
            why: 'Per order, yes. In total the store took ₹48,000 less.',
          },
          {
            text: 'The data must be wrong.',
            pts: 0,
            why: 'Check it, but this pattern is common and has a plain explanation.',
          },
        ],
      },
      {
        scene: 'You want to know which orders went missing.',
        q: 'Which view shows it best?',
        options: [
          {
            text: 'Orders grouped by size (under ₹200, ₹200–400, over ₹400), before and after.',
            pts: 2,
            why: 'If the small groups shrank and the top group barely grew, the campaign pushed small buyers away instead of moving them up.',
          },
          {
            text: 'A line chart of average order value by day.',
            pts: 0,
            why: 'It shows the same average again, day by day.',
          },
          {
            text: 'Revenue by city.',
            pts: 1,
            why: 'It might show where, but not which kind of order was lost.',
          },
        ],
      },
      {
        scene:
          'The grouping confirms it: orders under ₹400 fell sharply. Your manager wants a recommendation.',
        q: 'What do you say?',
        options: [
          {
            text: 'The campaign cut revenue 12%. Test a lower free-delivery line, such as ₹300, against the old one, and judge it on revenue per visitor.',
            pts: 2,
            why: 'You state the result plainly, propose a test instead of an opinion, and pick a measure an average cannot fool.',
          },
          {
            text: 'Stop the campaign.',
            pts: 1,
            why: 'It stops the loss, but the store learns nothing about what would work.',
          },
          {
            text: 'Keep it: average order value is the target.',
            pts: 0,
            why: 'The target was a stand-in for revenue. When the two disagree, revenue wins.',
          },
        ],
      },
    ],
    close:
      'Average order value rose 10%, but orders fell from 1,000 to 800, so revenue fell 12%. Small orders dropped away instead of growing. I recommend testing a lower free-delivery line and judging it on revenue per visitor.',
    lesson: 'Never read an average without its count and its total.',
  },
  {
    id: 'ab-button',
    type: 'A/B test',
    title: 'The new button converts 5.5% against 5.0%. Ship it?',
    prompt:
      'You are a data analyst. A designer tested a new "Buy" button for three days. Old button: 5.0% of visitors bought. New button: 5.5%. She asks: "Can we ship it?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'Each version was shown to 2,000 visitors.',
      'The sample-size figure uses a common rule of thumb, not an exact calculation.',
    ],
    rounds: [
      {
        scene: 'You have two percentages and nothing else.',
        q: 'What do you ask for?',
        options: [
          {
            text: 'How many visitors saw each version, and for how long the test ran.',
            pts: 2,
            why: 'A half-point gap means one thing on 2,000 visitors and another on 200,000.',
          },
          {
            text: 'Nothing: 5.5 is more than 5.0.',
            pts: 0,
            why: 'Two samples from the same button would differ by this much quite often.',
          },
          {
            text: 'Which colour the new button is.',
            pts: 0,
            why: 'Interesting, and it does not tell you whether the result is real.',
          },
        ],
      },
      {
        scene: 'The counts.',
        data: [
          { label: 'Old button', value: '100 buyers of 2,000 visitors' },
          { label: 'New button', value: '110 buyers of 2,000 visitors' },
        ],
        q: 'What do you conclude?',
        options: [
          {
            text: 'Ten extra buyers is too few to tell. Chance alone could produce this gap.',
            pts: 2,
            why: 'With these numbers the usual margin of error on the gap is about 1.4 points either way, far wider than the 0.5 points observed.',
          },
          {
            text: 'A 10% lift in buyers. Ship it.',
            pts: 0,
            why: '110 against 100 is a 10% lift on paper, but on counts this small it is not evidence.',
          },
          {
            text: 'The new button is worse than it looks.',
            pts: 0,
            why: 'The data does not say worse either. It says "not known yet".',
          },
        ],
      },
      {
        scene: 'She asks: "How long do we need to run it, then?"',
        q: 'What do you tell her?',
        options: [
          {
            text: 'Roughly 30,000 visitors per version to detect a half-point lift. At today’s traffic that is about six weeks.',
            pts: 2,
            why: 'Rule of thumb: 16 × 0.05 × 0.95 ÷ 0.005² is about 30,400. At about 667 visitors a day per version (2,000 in three days) that is about 46 days.',
          },
          {
            text: 'Another three days should do.',
            pts: 0,
            why: 'That doubles the sample to 4,000, still far short.',
          },
          {
            text: 'Until the result becomes significant.',
            pts: 0,
            why: 'Stopping the moment it looks good is a known way to fool yourself. Fix the length before you start.',
          },
        ],
      },
      {
        scene: 'Six weeks is a long time for one button.',
        q: 'What do you suggest?',
        options: [
          {
            text: 'Either run it for the full time, or test a bolder change that could move conversion by a full point and needs about a quarter of the visitors.',
            pts: 2,
            why: 'Doubling the effect you look for cuts the sample needed to about a quarter. You gave her a real choice instead of a refusal.',
          },
          {
            text: 'Ship it anyway. It cannot hurt.',
            pts: 1,
            why: 'Sometimes a fair business call for a small change, but say clearly that the test proved nothing.',
          },
          {
            text: 'Run the test again and hope for a bigger gap.',
            pts: 0,
            why: 'Repeating a small test until one looks good is the same mistake as stopping early.',
          },
        ],
      },
    ],
    close:
      'The gap is 110 buyers against 100 on 2,000 visitors each, well inside what chance produces. Detecting a half-point lift needs about 30,000 visitors per version, about six weeks. I would either commit to that or test a bolder change that needs a quarter of the traffic.',
    lesson:
      'Ask for counts, decide the test length before it starts, and size the test to the lift you care about.',
  },
]

export const CASE_GAMES: Record<string, CaseGame[]> = {
  'product-manager': pm,
  'management-consultant': consulting,
  'business-analyst': ba,
  'data-analyst': da,
  aipm,
  'product-analyst': productAnalyst,
  'financial-analyst': financialAnalyst,
  sales,
  'marketing-manager': marketingManager,
  'data-scientist': dataScientist,
  'software-engineer': softwareEngineer,
  'customer-success-manager': customerSuccessManager,
  'strategy-and-operations': strategyAndOperations,
  'founders-office': foundersOffice,
}

export type { CaseGame } from './types'
