import type { CaseGame } from './types'

export const dataScientist: CaseGame[] = [
  {
    id: 'fraud-model',
    type: 'Model evaluation',
    title: 'The fraud model is 98.7% accurate. Is it good?',
    prompt:
      'You are a data scientist at a payments company. A teammate has built a fraud model and reports: "98.7% accuracy on the test data." Your manager asks you to review it before launch.',
    minutes: 7,
    assumptions: [
      'All numbers are made up for practice.',
      'The test data has 1,00,000 transactions and 1,000 of them are fraud.',
      'A missed fraud costs ₹5,000. A false alarm costs ₹100 in review time and customer trouble.',
    ],
    rounds: [
      {
        scene: 'You have one number: 98.7% accuracy.',
        q: 'What do you check first?',
        options: [
          {
            text: 'Which algorithm was used.',
            pts: 0,
            why: 'The algorithm does not tell you whether the result is good. The mistakes do.',
          },
          {
            text: 'How rare fraud is in the data.',
            pts: 2,
            why: 'Fraud is 1% here. A model that never flags anything scores 99%, which beats 98.7% and catches nothing.',
          },
          {
            text: 'Whether accuracy on the training data is similar.',
            pts: 1,
            why: 'A fair check for overfitting. But if the measure itself misleads, it misleads on both sets.',
          },
        ],
      },
      {
        scene: 'You ask for the confusion matrix.',
        data: [
          { label: 'Fraud, flagged', value: '600' },
          { label: 'Fraud, missed', value: '400' },
          { label: 'Genuine, flagged by mistake', value: '900' },
          { label: 'Genuine, passed', value: '98,100' },
          { label: 'Total', value: '1,00,000' },
        ],
        q: 'Which two numbers describe this model best?',
        options: [
          {
            text: 'Precision 60% and recall 40%.',
            pts: 0,
            why: 'The two are swapped. Recall is the share of fraud caught, and precision is the share of flags that are right.',
          },
          {
            text: 'Accuracy 98.7% and error rate 1.3%.',
            pts: 0,
            why: 'Both are driven by the 98,100 easy genuine cases. They say almost nothing about fraud.',
          },
          {
            text: 'Recall 60% and precision 40%.',
            pts: 2,
            why: 'It catches 600 of 1,000 frauds, and 600 of its 1,500 flags are right. Accuracy is (600 + 98,100) ÷ 1,00,000.',
          },
        ],
      },
      {
        scene:
          'The model gives a score. You can move the line above which a transaction is flagged.',
        data: [
          { label: 'Strict line', value: '400 caught, 600 missed, 100 false alarms' },
          { label: 'Current line', value: '600 caught, 400 missed, 900 false alarms' },
          { label: 'Loose line', value: '800 caught, 200 missed, 4,000 false alarms' },
        ],
        q: 'Which line do you choose?',
        options: [
          {
            text: 'The loose line. It costs ₹14 lakh, against ₹20.9 lakh now.',
            pts: 2,
            why: 'Loose: 200 × 5,000 + 4,000 × 100 is ₹14 lakh, against ₹20 lakh + ₹0.9 lakh now. One missed fraud costs as much as 50 false alarms.',
          },
          {
            text: 'The current line. At the loose line precision falls to 17%.',
            pts: 1,
            why: '800 of 4,800 flags is 17%, and that sounds bad. But a false alarm costs ₹100, so low precision is cheap here.',
          },
          {
            text: 'The strict line. Customers hate false alarms.',
            pts: 0,
            why: 'It misses 600 frauds. 600 × 5,000 + 100 × 100 is ₹30.1 lakh, the most costly of the three.',
          },
        ],
      },
      {
        scene: 'Your manager asks: "What do you need to see before it goes live?"',
        q: 'What do you ask for?',
        options: [
          {
            text: 'Nothing more. The test results are enough.',
            pts: 0,
            why: 'Fraud changes month to month. A model that did well on old data can be behind the fraudsters by launch day.',
          },
          {
            text: 'A test on the most recent month only, then two weeks running silently next to the current system.',
            pts: 2,
            why: 'Recent data shows if it holds up over time. The silent run shows whether reviewers can handle 4,800 flags per lakh.',
          },
          {
            text: 'Five-fold cross-validation on the same data.',
            pts: 1,
            why: 'It gives a steadier estimate. But random folds mix old and new months, so they hide how fraud drifts.',
          },
        ],
      },
    ],
    close:
      'Accuracy of 98.7% says little when fraud is 1%: flagging nothing would score 99%. The model catches 60% of fraud and 40% of its flags are right. A missed fraud costs ₹5,000 and a false alarm ₹100, so I would loosen the line. That catches 80% and cuts the cost from ₹20.9 lakh to ₹14 lakh per lakh of transactions. Before launch I want a test on the latest month and a two-week silent run.',
    lesson:
      'For a rare event, ignore accuracy. Read the confusion matrix and put a rupee cost on each kind of mistake.',
  },
  {
    id: 'eta-metric',
    type: 'Metric choice',
    title: 'The new delivery-time model has a lower error. Ship it?',
    prompt:
      'You are a data scientist at a food delivery app. Your new model predicts delivery time with an average error of 4.5 minutes. The old model is at 5.0 minutes. Your manager asks: "It is better. Can we ship it?"',
    minutes: 6,
    assumptions: [
      'All numbers are made up for practice.',
      'Numbers are per 10,000 orders.',
      '10% of late orders lead to a complaint, and a complaint costs ₹200 in refunds.',
      'Each extra minute of promised time loses 0.5% of orders. An order earns ₹60 of margin.',
    ],
    rounds: [
      {
        scene: 'You have two average errors: 4.5 minutes and 5.0 minutes.',
        q: 'What do you ask before answering?',
        options: [
          {
            text: 'Is the difference statistically significant?',
            pts: 1,
            why: 'Worth knowing. But a real gain on the wrong measure can still be a loss for the business.',
          },
          {
            text: 'Does an early order cost the business the same as a late one?',
            pts: 2,
            why: 'Average error counts 5 minutes early and 5 minutes late the same. Customers do not.',
          },
          {
            text: 'Nothing. A lower error is a better model.',
            pts: 0,
            why: 'Better on one measure. You have not checked that the measure matches what the business loses.',
          },
        ],
      },
      {
        scene: 'You count how often each model promises a time the rider does not meet.',
        data: [
          { label: 'Old model', value: 'average error 5.0 minutes, 2,000 late (20%)' },
          { label: 'New model', value: 'average error 4.5 minutes, 3,000 late (30%)' },
        ],
        q: 'Which measure should decide?',
        options: [
          {
            text: 'Average error. It is the standard measure for this kind of model.',
            pts: 0,
            why: 'Standard is not the same as right for the job. On average error the model that upsets more customers wins.',
          },
          {
            text: 'The average of the two measures.',
            pts: 0,
            why: 'Minutes and percentages do not add up to anything. Turn both into rupees if you need one number.',
          },
          {
            text: 'The share of orders that arrive late, with average error as a second check.',
            pts: 2,
            why: 'Late orders are what cost money. The new model costs ₹60,000 in complaints per 10,000 orders against ₹40,000.',
          },
        ],
      },
      {
        scene: 'You try adding a 3-minute buffer to the new model’s promise.',
        data: [
          { label: 'Old model', value: '2,000 late, complaints cost ₹40,000' },
          { label: 'New model', value: '3,000 late, complaints cost ₹60,000' },
          {
            label: 'New model + 3 minutes',
            value: '1,200 late, complaints cost ₹24,000, 150 orders lost',
          },
        ],
        q: 'Which one do you put forward?',
        options: [
          {
            text: 'The old model. It has fewer late orders than the new one.',
            pts: 1,
            why: 'It beats the new model as built. But it costs ₹40,000, and the buffered version costs ₹33,000.',
          },
          {
            text: 'The new model as it is. It has the lower average error.',
            pts: 0,
            why: 'It is the most costly of the three at ₹60,000 per 10,000 orders.',
          },
          {
            text: 'The new model with the buffer: ₹33,000 in total, against ₹40,000 for the old one.',
            pts: 2,
            why: 'A longer promise loses 1.5% of orders, 150 at ₹60, which is ₹9,000. Add ₹24,000 of complaints for ₹33,000.',
          },
        ],
      },
      {
        scene: 'Your manager asks how you will prove it before a full launch.',
        q: 'What do you propose?',
        options: [
          {
            text: 'A live test on a random half of customers. Measure late orders and orders placed, split by peak and quiet hours.',
            pts: 2,
            why: 'Only a live test shows whether a longer promise loses orders. The split by hour catches a model that fails at dinner time.',
          },
          {
            text: 'Run both models on last month’s orders and compare.',
            pts: 1,
            why: 'It checks late orders, but past customers saw the old promise. It cannot show how many would have left.',
          },
          {
            text: 'Launch it and watch the complaint numbers.',
            pts: 0,
            why: 'With no comparison group, a rainy week or a festival will look like the model.',
          },
        ],
      },
    ],
    close:
      'The new model has a lower average error, 4.5 against 5.0 minutes, but 30% of its orders arrive late against 20%. Late orders are what cost money: ₹60,000 per 10,000 orders against ₹40,000. Adding a 3-minute buffer cuts late orders to 12% and total cost to ₹33,000, including ₹9,000 of lost orders. I would test that version live on half of customers, judged on late orders and orders placed.',
    lesson:
      'Choose the measure that matches what the business loses, then turn each kind of error into rupees.',
  },
]
