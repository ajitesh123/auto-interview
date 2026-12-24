import type { CaseGame } from './types'

export const marketingManager: CaseGame[] = [
  {
    id: 'channel-budget',
    type: 'Channel choice',
    title: 'Search has the best ROAS. Move the whole budget there?',
    prompt:
      'You are the marketing manager at an online skincare brand with ₹30 lakh a month to spend. The CEO looks at the dashboard and says: "Search ads return three times the spend. Put everything into search."',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'Gross margin is 50% of revenue.',
      'ROAS means first-order revenue divided by ad spend. CAC means spend divided by new customers.',
    ],
    rounds: [
      {
        scene: 'Last month by channel.',
        data: [
          { label: 'Search ads', value: '₹10 lakh, 2,000 customers, CAC ₹500, ROAS 3.0' },
          { label: 'Social ads', value: '₹15 lakh, 2,500 customers, CAC ₹600, ROAS 2.0' },
          { label: 'Influencers', value: '₹5 lakh, 500 customers, CAC ₹1,000, ROAS 2.0' },
          { label: 'Total', value: '₹30 lakh, 5,000 customers, CAC ₹600' },
        ],
        q: 'What do you ask before agreeing?',
        options: [
          {
            text: 'Which channel has the highest click-through rate?',
            pts: 0,
            why: 'Clicks are two steps away from money. The CEO’s question is about return, so stay with return.',
          },
          {
            text: 'What is a customer from each channel worth over a year, and what does the next rupee in search buy?',
            pts: 2,
            why: 'ROAS counts the first order only and averages all spend. Both can point the wrong way.',
          },
          {
            text: 'Can we get a bigger budget instead?',
            pts: 1,
            why: 'Maybe later. First show that the ₹30 lakh you have is in the right places.',
          },
        ],
      },
      {
        scene: 'You pull one year of orders for customers from each channel.',
        data: [
          { label: 'Search', value: 'first order ₹1,500, 1.5 orders a year, margin ₹1,125' },
          { label: 'Social', value: 'first order ₹1,200, 2 orders a year, margin ₹1,200' },
          { label: 'Influencers', value: 'first order ₹2,000, 3 orders a year, margin ₹3,000' },
        ],
        q: 'Which channel brings the most valuable customer?',
        options: [
          {
            text: 'Influencers. ₹3,000 of margin for ₹1,000 of CAC leaves ₹2,000 a customer.',
            pts: 2,
            why: 'Search leaves 1,125 − 500 = ₹625 and social 1,200 − 600 = ₹600. The channel with the worst CAC has the best customer.',
          },
          {
            text: 'Search. It has the lowest CAC and the best ROAS.',
            pts: 0,
            why: 'Search customers order 1.5 times a year. After CAC each one leaves ₹625, less than a third of an influencer customer.',
          },
          {
            text: 'Social. It brings the most customers.',
            pts: 0,
            why: 'Most customers, but each leaves ₹600 after CAC. Count is not value.',
          },
        ],
      },
      {
        scene: 'Last month you ran a small test: ₹2 lakh extra on two channels.',
        data: [
          { label: 'Extra ₹2 lakh on search', value: '200 more customers, CAC ₹1,000' },
          { label: 'Extra ₹2 lakh on influencers', value: '160 more customers, CAC ₹1,250' },
        ],
        q: 'Where should the next rupee go?',
        options: [
          {
            text: 'Split it evenly to spread the risk.',
            pts: 1,
            why: 'Safe, but you already have a test. Half the money would earn ₹125 a customer when it could earn ₹1,750.',
          },
          {
            text: 'Search. Its CAC is ₹500.',
            pts: 0,
            why: '₹500 is the average. The extra customers cost ₹1,000 each, because the cheap searches are already bought.',
          },
          {
            text: 'Influencers. An extra customer there leaves ₹1,750, against ₹125 in search.',
            pts: 2,
            why: '3,000 − 1,250 is ₹1,750 and 1,125 − 1,000 is ₹125. The next rupee is judged on the extra customer, not the average one.',
          },
        ],
      },
      {
        scene: 'The CEO asks: "So what do we change next month?"',
        q: 'What do you recommend?',
        options: [
          {
            text: 'Move ₹3 lakh from social to influencers as a test. Hold search flat. Judge it on one-year margin less CAC.',
            pts: 2,
            why: '₹3 lakh buys 240 influencer customers worth ₹4.2 lakh. The 500 social customers given up were worth ₹3 lakh, so it is ₹1.2 lakh better.',
          },
          {
            text: 'Move the whole budget to influencers.',
            pts: 0,
            why: 'The test covered ₹2 lakh extra, and CAC already rose from ₹1,000 to ₹1,250 on that. At ₹30 lakh nobody knows.',
          },
          {
            text: 'Change nothing until there is a full year of data.',
            pts: 1,
            why: 'Careful, but a ₹3 lakh move is small and can be undone. Waiting costs about ₹1.2 lakh a month.',
          },
        ],
      },
    ],
    close:
      'Search has the best ROAS at 3.0, but ROAS counts the first order and the average rupee. Over a year an influencer customer leaves ₹2,000 after CAC, against ₹625 for search and ₹600 for social. The next customer costs ₹1,000 in search and leaves only ₹125. I would move ₹3 lakh from social to influencers, worth about ₹1.2 lakh more a month, and track the cost of each extra customer.',
    lesson:
      'Judge a channel on what a customer is worth over time and on the cost of the next customer, not the average one.',
  },
  {
    id: 'festive-campaign',
    type: 'Campaign read',
    title: 'Orders rose 40% during the campaign. Did it work?',
    prompt:
      'You are the marketing manager at a grocery delivery app. You ran a two-week festive campaign in four cities: ads plus ₹100 off every order. The agency reports: "Orders up 40%. A great success." The CEO asks if you agree.',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'An order earns ₹500 of margin before any discount.',
      'Two similar cities had no campaign.',
    ],
    rounds: [
      {
        scene: 'You have one number: orders in campaign cities went from 10,000 to 14,000.',
        q: 'What do you compare it with?',
        options: [
          {
            text: 'The same two weeks last year.',
            pts: 1,
            why: 'It allows for the festival, but the app itself has grown since last year. That growth would be counted as campaign.',
          },
          {
            text: 'Nothing. 40% in two weeks is clear.',
            pts: 0,
            why: 'It was a festive fortnight. Orders would have risen with no campaign at all.',
          },
          {
            text: 'Similar cities in the same two weeks that had no campaign.',
            pts: 2,
            why: 'Same festival, same app, no campaign. Whatever those cities did is what would have happened anyway.',
          },
        ],
      },
      {
        scene: 'Orders for the two weeks before and the two weeks of the campaign.',
        data: [
          { label: 'Campaign cities', value: '10,000 → 14,000 (+40%)' },
          { label: 'Cities with no campaign', value: '5,000 → 6,000 (+20%)' },
        ],
        q: 'How many orders did the campaign add?',
        options: [
          {
            text: 'About 2,000.',
            pts: 2,
            why: 'With the festive lift of 20% alone, campaign cities would have reached 12,000. 14,000 − 12,000 is 2,000.',
          },
          {
            text: '4,000.',
            pts: 0,
            why: 'That gives the campaign credit for the festival. Half of the rise happened in cities with no campaign.',
          },
          {
            text: 'About 1,000, the same as the rise in the other cities.',
            pts: 0,
            why: '1,000 is the rise in the other cities, which are half the size. Use their 20% rate, not their count.',
          },
        ],
      },
      {
        scene: 'Now the cost side.',
        data: [
          { label: 'Ad spend', value: '₹8 lakh' },
          { label: 'Discount: ₹100 × 14,000 orders', value: '₹14 lakh' },
          { label: 'Total cost', value: '₹22 lakh' },
        ],
        q: 'Did the campaign make money?',
        options: [
          {
            text: 'Yes. 2,000 orders earned ₹10 lakh against ₹8 lakh of ads.',
            pts: 1,
            why: 'Right on orders, but it leaves out the discount. Every order got ₹100 off, even the 12,000 that were coming anyway.',
          },
          {
            text: 'No. It added ₹10 lakh of margin and cost ₹22 lakh, a loss of ₹12 lakh.',
            pts: 2,
            why: '2,000 × ₹500 is ₹10 lakh and 8 + 14 is ₹22 lakh. Of the discount, ₹12 lakh went to orders that needed no push.',
          },
          {
            text: 'Yes. 4,000 extra orders earned ₹20 lakh against ₹8 lakh of ads.',
            pts: 0,
            why: 'Both sides are wrong. Half the extra orders were the festival, and the ₹14 lakh discount is missing.',
          },
        ],
      },
      {
        scene: 'The CEO asks what to do for the next festival.',
        q: 'What do you recommend?',
        options: [
          {
            text: 'Run it again with ₹150 off to push orders higher.',
            pts: 0,
            why: 'A bigger discount on every order makes the main leak bigger. At ₹150 the discount alone would be ₹21 lakh.',
          },
          {
            text: 'Give the discount to new and lapsed customers only, and keep two cities without the campaign.',
            pts: 2,
            why: 'If the same 2,000 orders come, the discount costs ₹2 lakh. Total cost is ₹10 lakh against ₹10 lakh of margin.',
          },
          {
            text: 'Stop festive campaigns. They lose money.',
            pts: 1,
            why: 'This one lost money because of how the discount was given. The ads may be fine once that leak is closed.',
          },
        ],
      },
    ],
    close:
      'Orders rose 40%, but cities with no campaign rose 20% from the festival alone. So the campaign added about 2,000 orders and ₹10 lakh of margin. It cost ₹22 lakh: ₹8 lakh of ads and ₹14 lakh of discount, most of it on orders that were coming anyway. That is a loss of ₹12 lakh. Next time I would limit the discount to new and lapsed customers, which breaks even at ₹10 lakh, and keep the no-campaign cities.',
    lesson:
      'Measure a campaign against what would have happened anyway, and count the discount given to people who needed no push.',
  },
]
