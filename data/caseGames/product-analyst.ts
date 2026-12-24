import type { CaseGame } from './types'

export const productAnalyst: CaseGame[] = [
  {
    id: 'retention-mix',
    type: 'Reading a metric',
    title: 'Week-one retention fell from 40% to 35%. Did the product get worse?',
    prompt:
      'You are a product analyst at a language learning app. The weekly review shows week-one retention down from 40% to 35% in a month. The head of product asks: "What did we break?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'Week-one retention means the share of new users who come back in their second week.',
      'A retained user is worth ₹1,000 of margin in the first year.',
    ],
    rounds: [
      {
        scene: 'You have two percentages, one for each month.',
        q: 'What do you ask for first?',
        options: [
          {
            text: 'The list of features shipped this month.',
            pts: 1,
            why: 'Useful later. First check whether the same kind of user is being measured in both months.',
          },
          {
            text: 'Ideas from the design team to improve onboarding.',
            pts: 0,
            why: 'You are fixing onboarding before you know that onboarding is the problem.',
          },
          {
            text: 'How many users signed up in each month, and where they came from.',
            pts: 2,
            why: 'A rate is a count over a count. If the people at the bottom changed, the rate moves even when the product did not.',
          },
        ],
      },
      {
        scene: 'Marketing started a paid campaign this month. You split both months by source.',
        data: [
          { label: 'Last month, organic', value: '6,000 signups, 3,000 retained (50%)' },
          { label: 'Last month, paid', value: '4,000 signups, 1,000 retained (25%)' },
          { label: 'Last month, total', value: '10,000 signups, 4,000 retained (40%)' },
          { label: 'This month, organic', value: '6,000 signups, 3,000 retained (50%)' },
          { label: 'This month, paid', value: '9,000 signups, 2,250 retained (25%)' },
          { label: 'This month, total', value: '15,000 signups, 5,250 retained (35%)' },
        ],
        q: 'What happened?',
        options: [
          {
            text: 'Nothing broke. Each group retains as before. The mix moved towards paid users, who retain at 25%.',
            pts: 2,
            why: 'Organic stayed at 50% and paid at 25%. Paid went from 40% of signups to 60%, and that alone moves the total to 35%.',
          },
          {
            text: 'The product got worse for everyone.',
            pts: 0,
            why: 'Neither group moved by a single point. Only the share of each group changed.',
          },
          {
            text: 'Paid users are poor quality, so stop the campaign.',
            pts: 0,
            why: 'Paid users always retained at 25%. Whether that is worth paying for is a money question you have not answered yet.',
          },
        ],
      },
      {
        scene: 'The head of product asks: "Fine, but was the campaign worth it?"',
        data: [
          { label: 'Campaign spend', value: '₹15 lakh' },
          { label: 'Extra paid signups', value: '5,000' },
          { label: 'Extra retained users (25%)', value: '1,250' },
        ],
        q: 'What do you tell her?',
        options: [
          {
            text: 'Yes. ₹300 per signup is cheap.',
            pts: 0,
            why: '15 lakh ÷ 5,000 is ₹300, but three in four of those signups leave in a week. Cost per signup hides that.',
          },
          {
            text: 'Not yet. Each retained user cost ₹1,200 and is worth ₹1,000, so it lost about ₹2.5 lakh.',
            pts: 2,
            why: '15 lakh ÷ 1,250 is ₹1,200, and the gap of ₹200 on 1,250 users is ₹2.5 lakh. You judged the campaign on retained users.',
          },
          {
            text: 'No. Retention fell, so the campaign failed.',
            pts: 1,
            why: 'Right answer, wrong reason. The total rate fell because of the mix, and it is the money that decides.',
          },
        ],
      },
      {
        scene: 'She asks for one change to the review and one for the campaign.',
        q: 'What do you recommend?',
        options: [
          {
            text: 'Report total retained users instead of the rate. That number went up.',
            pts: 0,
            why: 'Retained users rose from 4,000 to 5,250 because spend rose. A count that grows with spend hides a real drop later.',
          },
          {
            text: 'Stop all paid campaigns until retention is back at 40%.',
            pts: 1,
            why: 'It restores the headline but throws away a channel that is ₹50 per signup away from paying for itself.',
          },
          {
            text: 'Show retention by source in the review. Keep the campaign only if cost per signup falls to ₹250 or less.',
            pts: 2,
            why: 'A signup is worth 25% of ₹1,000, which is ₹250. Split by source, the review cannot be fooled by the mix again.',
          },
        ],
      },
    ],
    close:
      'Retention fell from 40% to 35% because of the mix, not the product. Organic users still retain at 50% and paid at 25%, but paid went from 40% of signups to 60%. The campaign paid ₹1,200 for each retained user worth ₹1,000, a loss of about ₹2.5 lakh. I would report retention by source and keep the campaign only at ₹250 per signup or less.',
    lesson: 'When a rate moves, check whether the groups changed or only the mix of groups did.',
  },
  {
    id: 'wishlist-effect',
    type: 'Cause or coincidence',
    title: 'Wishlist users buy three times as often. Invest in wishlists?',
    prompt:
      'You are a product analyst at a fashion app. A product manager shows you a chart: users of the wishlist buy three times as often as other users. She wants a full team on wishlists next quarter and asks you to confirm the number.',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'The app has 2 lakh active users a month.',
      'A first purchase earns ₹150 of margin.',
      'The margin of error uses the usual formula for comparing two proportions.',
    ],
    rounds: [
      {
        scene: 'The chart is correct.',
        data: [
          { label: 'Wishlist users', value: '600 buyers of 2,000 (30%)' },
          { label: 'Other users', value: '1,800 buyers of 18,000 (10%)' },
          { label: 'All users', value: '2,400 buyers of 20,000 (12%)' },
        ],
        q: 'What do you say about the number?',
        options: [
          {
            text: 'Confirmed. Getting everyone to use the wishlist would triple purchases.',
            pts: 0,
            why: 'That assumes the wishlist creates buyers. The chart cannot tell that apart from buyers choosing the wishlist.',
          },
          {
            text: 'The sample is too small to say anything.',
            pts: 0,
            why: '20,000 users is plenty. The problem is who chose to use the feature, not how many.',
          },
          {
            text: 'The number is right, but people who already plan to buy are the ones who save items.',
            pts: 2,
            why: 'Users chose the wishlist themselves. The 30% may describe keen shoppers, not the effect of the feature.',
          },
        ],
      },
      {
        scene: 'She asks: "Then how do we find out what the wishlist does?"',
        q: 'Which test do you propose?',
        options: [
          {
            text: 'Show a "save for later" prompt to a random half of users and compare purchases with the other half.',
            pts: 2,
            why: 'Random halves are alike in everything except the prompt. Any gap in purchases is caused by it.',
          },
          {
            text: 'Compare purchases before and after the wishlist launched.',
            pts: 1,
            why: 'Simple, but sales, seasons and other launches also changed between those dates.',
          },
          {
            text: 'Compare wishlist users with other users who have the same past orders.',
            pts: 1,
            why: 'Better than the raw chart, but you can only match on what you measure. Intent to buy is not in the data.',
          },
        ],
      },
      {
        scene: 'The test ran for four weeks.',
        data: [
          { label: 'Prompt shown', value: '5,040 buyers of 40,000 (12.6%)' },
          { label: 'No prompt', value: '4,800 buyers of 40,000 (12.0%)' },
          { label: 'Wishlist use', value: '25% with the prompt, 10% without' },
          { label: 'Margin of error on the gap', value: 'about 0.46 points' },
        ],
        q: 'How do you read the result?',
        options: [
          {
            text: 'No effect. 12.6% and 12.0% are almost the same.',
            pts: 0,
            why: 'The gap of 0.6 points is wider than the 0.46 margin of error. It is small, but it is real.',
          },
          {
            text: 'A real lift of 0.6 points: 240 extra buyers per 40,000 users. That is 5% more, not three times.',
            pts: 2,
            why: '5,040 − 4,800 is 240. 0.6 on a base of 12.0 is a 5% lift, and it clears the margin of error.',
          },
          {
            text: 'Wishlist use more than doubled, so the test worked.',
            pts: 1,
            why: 'Use went from 10% to 25%, but use was never the goal. Purchases are, and they rose 5%.',
          },
        ],
      },
      {
        scene: 'She asks: "So do I get my team?"',
        q: 'What do you recommend?',
        options: [
          {
            text: 'Yes. The test proved that the wishlist drives purchases.',
            pts: 0,
            why: 'It proved a 5% lift from one prompt. A plan built on three times would be off by a wide margin.',
          },
          {
            text: 'No. The effect is too small to matter.',
            pts: 1,
            why: 'A prompt that earns ₹1.8 lakh a month for a few days of work is worth shipping. Only the big plan is not supported.',
          },
          {
            text: 'Ship the prompt to everyone. It is worth about ₹1.8 lakh a month. Fund more only if a second test shows more.',
            pts: 2,
            why: '0.6% of 2 lakh users is 1,200 extra buyers, worth ₹1.8 lakh a month at ₹150 each. Good for a prompt, thin for a team.',
          },
        ],
      },
    ],
    close:
      'Wishlist users do buy three times as often, 30% against 10%, but they chose the feature themselves. A random test of a save prompt on 40,000 users each lifted purchases from 12.0% to 12.6%, a real 5% lift. On 2 lakh users that is 1,200 extra buyers and about ₹1.8 lakh of margin a month. I would ship the prompt and ask for a second test before funding a team.',
    lesson:
      'A gap between users who chose a feature and users who did not is not the effect of the feature. Test it at random.',
  },
]
