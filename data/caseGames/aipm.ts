import type { CaseGame } from './types'

export const aipm: CaseGame[] = [
  {
    id: 'support-bot-evals',
    type: 'Evals',
    title: 'The support bot scores 92%. Launch on Monday?',
    prompt:
      'You are the AI product manager for a support assistant at an online electronics store. Engineering says: "It answers 92% of our test questions correctly. Can we launch on Monday?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'The test set has 200 questions.',
      'The bot would handle 10,000 chats a week.',
    ],
    rounds: [
      {
        scene: 'You have one number: 92% on the test set.',
        q: 'What do you ask first?',
        options: [
          {
            text: 'How fast does it answer?',
            pts: 1,
            why: 'Speed matters, but it comes second. A fast wrong answer is still a wrong answer.',
          },
          {
            text: 'What is in the test set, and does it look like the chats real customers send?',
            pts: 2,
            why: 'A score only means something if the test looks like real use. This one question decides whether 92% can be trusted.',
          },
          {
            text: 'Nothing. 92% is high enough to launch.',
            pts: 0,
            why: 'You do not know which 8% fail, or how badly. An overall score hides both.',
          },
        ],
      },
      {
        scene: 'You get the test results by topic, and the mix of real chats from last month.',
        data: [
          { label: 'Order status', value: '147 right of 150 (98%)' },
          { label: 'Returns', value: '27 right of 30 (90%)' },
          { label: 'Warranty', value: '10 right of 20 (50%)' },
          { label: 'Total', value: '184 right of 200 (92%)' },
          { label: 'Real chats by topic', value: '50% order status, 20% returns, 30% warranty' },
        ],
        q: 'What score should you expect on real chats?',
        options: [
          {
            text: 'About 82%. Warranty is 10% of the test but 30% of real chats.',
            pts: 2,
            why: '0.5 × 98 + 0.2 × 90 + 0.3 × 50 = 49 + 18 + 15 = 82. The test is heavy on the easy topic.',
          },
          {
            text: '92%. A test score is a test score.',
            pts: 0,
            why: 'The test is 75% order status. Real chats are only 50% order status, so the easy topic is counted too often.',
          },
          {
            text: 'About 50%, the score of the weakest topic.',
            pts: 0,
            why: 'Warranty is 30% of chats, not all of them. Weight each topic by its real share.',
          },
        ],
      },
      {
        scene: 'You read the 10 wrong warranty answers one by one.',
        data: [
          { label: 'Stated a warranty period that is not in the policy', value: '7' },
          { label: 'Said "I am not sure" and passed the chat to an agent', value: '3' },
          { label: 'Total wrong', value: '10 of 20' },
        ],
        q: 'How do you treat these errors?',
        options: [
          {
            text: 'Count all 10 the same and ask for 95% overall before launch.',
            pts: 1,
            why: 'A higher bar helps, but one overall number still hides the made-up answers. They can survive inside a 95% score.',
          },
          {
            text: 'Add a line under every answer: "This reply may contain mistakes."',
            pts: 0,
            why: 'A warning does not stop a customer acting on a wrong warranty promise. The store still has to deal with it.',
          },
          {
            text: 'Split them. A made-up answer is far worse than a handover, so it gets its own launch bar.',
            pts: 2,
            why: '7 of 20 is 35%, about 1,050 wrong promises on 3,000 warranty chats a week. A handover only costs agent time.',
          },
        ],
      },
      {
        scene: 'Engineering asks for a decision today.',
        q: 'What do you recommend?',
        options: [
          {
            text: 'Launch everything on Monday and fix warranty answers as complaints come in.',
            pts: 0,
            why: 'That means about 1,050 wrong warranty promises a week reach customers while you fix it.',
          },
          {
            text: 'Launch order status and returns on Monday. Send warranty chats to agents until made-up answers are under 2%.',
            pts: 2,
            why: 'Those two topics are 70% of chats at about 96% right: (49 + 18) ÷ 70. You ship most of the value and hold back the risky part.',
          },
          {
            text: 'Delay the whole launch by a month and retest.',
            pts: 1,
            why: 'Safe, but 7,000 chats a week that the bot handles well keep waiting for an agent.',
          },
        ],
      },
    ],
    close:
      'The 92% comes from a test that is 75% order status. Weighted by real chats it is about 82%, and 35% of warranty answers state a period that is not in the policy. I would launch order status and returns, which are 70% of chats at about 96% right. Warranty goes to agents until made-up answers are under 2%, and the test set is rebuilt to match real chats.',
    lesson:
      'Check that the test looks like real use, weight the score by real traffic, and give the harmful errors their own bar.',
  },
  {
    id: 'made-up-refund',
    type: 'Incident',
    title: 'The assistant promised a refund that does not exist.',
    prompt:
      'You are the AI product manager for the chat assistant in a travel booking app. On Monday a customer posts a screenshot. The assistant told them: "Full refund if you cancel within 24 hours." The policy has no such rule. The head of support asks what you will do.',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'The assistant handles 20,000 chats a week. 15% are about refunds and cancellations.',
      'Keeping a wrong refund promise costs ₹1,500 on average.',
    ],
    rounds: [
      {
        scene: 'The screenshot is spreading on social media.',
        q: 'What is your first move?',
        options: [
          {
            text: 'Add "never invent a policy" to the prompt and redeploy.',
            pts: 1,
            why: 'It may help, but you do not know the cause yet. An untested change can leave the problem live while you think it is fixed.',
          },
          {
            text: 'Send refund questions to agents for now, and start counting how many chats got a wrong promise.',
            pts: 2,
            why: 'Stop the harm first, then size it. Both can start within the hour and neither needs the cause.',
          },
          {
            text: 'Reply that it is a one-off. Language models make mistakes sometimes.',
            pts: 0,
            why: 'You have one example and no count. Calling it rare without data is a guess.',
          },
        ],
      },
      {
        scene: 'Two reviewers read 300 refund chats sampled from last week.',
        data: [
          { label: 'Correct, matches the policy', value: '264' },
          { label: 'Wrong: a promise that is not in the policy', value: '24' },
          { label: 'Passed to an agent', value: '12' },
          { label: 'Total', value: '300' },
        ],
        q: 'How big is the problem?',
        options: [
          {
            text: 'About 1,600 chats a week: 8% of all 20,000.',
            pts: 0,
            why: 'The sample was refund chats only. The 8% applies to the 3,000 refund chats, not to every chat.',
          },
          {
            text: 'Small. Only 24 chats were wrong.',
            pts: 0,
            why: '24 is the count in a sample of 300. The week had ten times as many refund chats.',
          },
          {
            text: 'About 240 chats a week: 8% of the 3,000 refund chats.',
            pts: 2,
            why: '24 ÷ 300 is 8%. 15% of 20,000 is 3,000 refund chats, and 8% of 3,000 is 240.',
          },
        ],
      },
      {
        scene: 'You look for what changed. The same review on an older week found 3 wrong in 300.',
        data: [
          { label: 'Wrong promises, the week before', value: '3 of 300 (1%)' },
          { label: 'Wrong promises, last week', value: '24 of 300 (8%)' },
          { label: 'Change last Monday', value: 'help centre re-indexed, old articles included' },
          {
            label: 'Wrong answers that quote an expired 2023 launch offer',
            value: '21 of 24',
          },
        ],
        q: 'What is the cause?',
        options: [
          {
            text: 'Search is handing the model an expired article. Remove expired articles and filter by validity date.',
            pts: 2,
            why: '21 of 24 repeat the old article, and the other 3 match the usual 1% rate. The model is repeating a bad source.',
          },
          {
            text: 'The model is making things up. Switch to a larger model.',
            pts: 0,
            why: 'A larger model given the same expired article will repeat it just as well.',
          },
          {
            text: 'The prompt is too loose. Tell the model to quote only current policy.',
            pts: 1,
            why: 'The model cannot tell which article is current unless the index says so. Fix the source first.',
          },
        ],
      },
      {
        scene:
          'The expired articles are removed. The head of support asks: "How do we stop this happening again?"',
        q: 'What do you put in place?',
        options: [
          {
            text: 'Review 300 chats by hand every week.',
            pts: 1,
            why: 'It finds the problem a week late. At last week’s rate that is about 240 wrong promises before anyone sees it.',
          },
          {
            text: 'A set of 100 refund questions with policy answers, run on every index or prompt change. Any made-up promise blocks the release. Honour last week’s promises.',
            pts: 2,
            why: 'The check runs before customers see a change. Keeping about 240 promises costs about ₹3.6 lakh, less than a public fight.',
          },
          {
            text: 'Add a note to every refund answer: "Please check the policy page."',
            pts: 0,
            why: 'It moves the work to the customer and the wrong promise is still on their screen.',
          },
        ],
      },
    ],
    close:
      'About 8% of refund chats last week carried a promise that is not in our policy, about 240 chats. The cause was a re-index that brought back an expired 2023 offer: 21 of 24 wrong answers quote it. Refund chats went to agents within the hour and the expired articles are gone. We honour the promises already made, about ₹3.6 lakh, and a 100-question refund check now runs before every index or prompt change.',
    lesson:
      'Stop the harm, size it from a sample, find what changed, then add a check that runs before release.',
  },
]
