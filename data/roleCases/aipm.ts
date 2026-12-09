import type { RoleCases } from './types'

// Five worked AI PM cases. Written by us as worked examples; numbers are practice assumptions.
// Cost sums in case 4 reconcile: 6,000 × $3/M + 800 × $15/M = $0.030; 20,000 × $0.030 = $600 a day.

const AIPM_CASES: RoleCases = {
  slug: 'aipm',
  metaTitle: 'AI Product Manager Case Studies: 5 Interview Cases Solved Step by Step',
  metaDescription:
    'Five AI PM interview cases with full worked answers: design an AI feature, debug a quality drop, set launch evals, cut cost per task, and copilot vs agent. Free, with a self-check for each.',
  h1: 'AI product manager case studies, solved step by step',
  intro:
    'Try each case out loud first. Then open the steps one at a time and compare. Each case ends with a checklist to score your own answer.',
  directAnswer:
    'AI PM case interviews test five things: designing an AI feature for a real user problem, debugging a quality drop, deciding what "good enough to launch" means with evals, managing cost and latency, and choosing how much autonomy to give the model. A strong answer names the user and the failure modes first, defines success with an eval set and a guardrail metric, and ends with a clear decision.',
  lastUpdated: '2026-12-09',
  method: [
    {
      title: 'Read the prompt, then stop',
      body: 'Take 30 seconds. Write down who the user is and what could go wrong if the model is wrong.',
    },
    {
      title: 'Answer out loud, timed',
      body: 'Set the timer shown on the case. Speaking shows gaps that reading hides.',
    },
    {
      title: 'Open one step at a time',
      body: 'After each step, ask: did I cover this? Note what you missed in one line.',
    },
    {
      title: 'Score yourself',
      body: 'Tick the self-check. Anything unticked is your next practice question.',
    },
  ],
  cases: [
    {
      id: 'design-support-ai',
      type: 'Product design',
      tone: 'sun',
      title: 'Design an AI assistant for a food delivery app’s customer support',
      prompt:
        'You are the PM for support at a food delivery app. Leadership wants an AI assistant to handle customer chats. What would you build first?',
      minutes: 25,
      tests:
        'Whether you start from the user problem and the cost of a wrong answer, not from the model. Interviewers listen for scope, failure modes and how you would know it works.',
      steps: [
        {
          title: 'Clarify the goal and the constraint',
          body: 'Ask what leadership wants most: lower cost per chat, faster replies, or happier customers. Ask what the assistant must never do, such as promise a refund it cannot give.',
          say: 'Before I design anything: is the main goal cost, speed or satisfaction? And which actions carry real money, like refunds?',
        },
        {
          title: 'Pick one user and one job',
          body: 'List the top chat reasons (late order, missing item, wrong item, payment issue, cancel). Choose the one that is frequent, simple to verify and low risk. "Where is my order?" fits: the answer comes from order data, and a wrong answer costs little.',
          say: 'I would start with order-status chats: high volume, the truth is in our own data, and a mistake is cheap to fix.',
        },
        {
          title: 'Design the flow, including the hand-off',
          body: 'The assistant reads the live order state, answers in one message, and offers the next action. For anything involving money or an angry customer, it hands off to a person with the full context, so the customer never repeats themselves.',
        },
        {
          title: 'Name the failure modes and guardrails',
          body: 'Wrong status from stale data, invented policies, and refunds promised without authority. Guardrails: answer only from retrieved order data and the written policy, refuse and hand off when the data is missing, and cap any goodwill credit at a fixed amount.',
        },
        {
          title: 'Define success before launch',
          body: 'Build an eval set of real past chats with the correct answer for each. Track resolution without hand-off as the main metric. Track repeat contact within 24 hours and customer rating as guardrails, so a "resolved" chat that returns counts as a failure.',
        },
        {
          title: 'Plan the rollout',
          body: 'Start with a small share of order-status chats, read the failures every day, and expand to the next chat reason only when the eval score and the guardrails hold.',
        },
      ],
      close:
        'I would launch an assistant for order-status chats only, grounded in live order data, with a clean hand-off for money and anger. Success is resolution without hand-off, guarded by repeat contact and rating, and I would expand one chat reason at a time.',
      mistakes: [
        'Starting with "we will use an LLM with RAG" before naming the user problem.',
        'Trying to automate every chat type in version one.',
        'Measuring only deflection, which rewards an assistant that makes customers give up.',
        'No plan for what happens when the model does not know.',
      ],
      selfCheck: [
        'I asked for the goal and the must-never-do before designing.',
        'I chose one narrow job and said why.',
        'I named at least two failure modes and a guardrail for each.',
        'I defined a main metric and a guardrail metric.',
        'I ended with a clear first launch and how it expands.',
      ],
      followUps: [
        'The assistant resolves chats but ratings fall. What do you check?',
        'Legal says the assistant cannot mention refunds at all. What changes?',
        'How would you decide when to add missing-item chats?',
      ],
      practice: { label: 'Product sense questions on the hub', href: '/aipm#q-product-sense' },
    },
    {
      id: 'quality-drop',
      type: 'Root cause',
      tone: 'blue',
      title: 'Thumbs-down on your AI writing assistant doubled this week',
      prompt:
        'You own an AI writing assistant inside a work app. The thumbs-down rate doubled in the last seven days. Walk me through what you do.',
      minutes: 20,
      tests:
        'A calm, ordered investigation. Interviewers want to see you check the data first, look for what changed, slice the problem, and read real examples before proposing a fix.',
      steps: [
        {
          title: 'Check the number is real',
          body: 'Confirm it is not a logging change, a new feedback button position, or one large customer. Look at thumbs-down as a rate and as a count, and check whether usage also changed.',
          say: 'First I want to rule out a measurement change. Did we move the feedback button or change how we log it?',
        },
        {
          title: 'List what changed in the last two weeks',
          body: 'Model version, system prompt, retrieval index, a product release, a pricing or rate-limit change, or a new group of users. Line each change up against the day the metric moved.',
        },
        {
          title: 'Slice it',
          body: 'Break the rate down by task type (rewrite, summarise, draft), language, platform, customer and document length. A problem in one slice points to a cause; a rise everywhere points to a global change such as the model or prompt.',
        },
        {
          title: 'Read the failures',
          body: 'Read 50 thumbs-down examples and group them by what went wrong: too long, wrong tone, made-up facts, ignored instructions, slow. The biggest group is the real problem statement.',
          say: 'Numbers tell me where. Reading fifty examples tells me what.',
        },
        {
          title: 'Fix, then lock it in',
          body: 'Fix the top cause, or roll back the change that caused it. Add the failing examples to the eval set so the same regression is caught before the next release.',
        },
        {
          title: 'Communicate',
          body: 'Tell the team and affected customers what happened, what was fixed and how it will be caught next time.',
        },
      ],
      close:
        'I would confirm the data, match the jump to a recent change, slice to find where it lives, read fifty failures to learn what it is, then fix or roll back and add those cases to our evals so it cannot quietly return.',
      mistakes: [
        'Jumping to "the model got worse" without checking logging or a release.',
        'Looking only at the average and never slicing.',
        'Proposing a fix before reading any real examples.',
        'Fixing it once and not adding the cases to the eval set.',
      ],
      selfCheck: [
        'I checked for a measurement or logging change first.',
        'I listed specific things that could have changed.',
        'I sliced by at least three dimensions.',
        'I said I would read real failing examples and group them.',
        'I closed the loop by adding the cases to evals.',
      ],
      followUps: [
        'The rise is only in long documents. What is your first guess?',
        'Nothing changed on your side. What now?',
        'How many thumbs-down examples are enough to trust a pattern?',
      ],
      practice: { label: 'Metrics and execution questions', href: '/aipm#q-metrics' },
    },
    {
      id: 'launch-evals',
      type: 'Evals',
      tone: 'leaf',
      title: 'Decide if an AI email-reply feature is good enough to launch',
      prompt:
        'Your team built a feature that drafts replies to customer emails for support agents. Engineering says it is ready. How do you decide whether to launch?',
      minutes: 20,
      tests:
        'Whether you can turn "good" into something measurable. Interviewers listen for a rubric, a representative test set, a bar agreed before looking at results, and a plan for the errors that matter most.',
      steps: [
        {
          title: 'Define what a good draft is',
          body: 'Write a short rubric with the support lead: correct facts and policy, answers the actual question, right tone, and needs little editing. Mark which errors are unacceptable, such as a wrong refund policy.',
          say: 'Before we look at any score, I want us to agree what good means and which mistakes are never acceptable.',
        },
        {
          title: 'Build a representative test set',
          body: 'Pull a few hundred real emails across topics, languages and difficulty, including angry customers and edge cases. For each, record what a correct reply must contain.',
        },
        {
          title: 'Set the bar before you measure',
          body: 'Agree the launch bar in advance: for example, a target share of drafts rated usable, and zero tolerance on the unacceptable errors. Setting the bar after seeing results invites moving it.',
        },
        {
          title: 'Score it three ways',
          body: 'Automated checks for format and banned claims, a model-graded rubric that you have checked against human labels, and human review of a sample by real agents.',
        },
        {
          title: 'Look at errors by type, not the average',
          body: 'A high average can hide a cluster of serious policy errors. Group failures and size each group. Fix the serious ones first even if they are rare.',
        },
        {
          title: 'Launch with a human in the loop',
          body: 'Because agents review every draft before sending, you can launch earlier than a fully automatic feature. Measure edit rate and time saved in production, and keep adding real failures to the test set.',
        },
      ],
      close:
        'I would launch when the draft quality clears a bar we set in advance on a representative set, with zero unacceptable policy errors, and agents keep the final say. After launch I would watch edit rate and time saved and grow the test set from real failures.',
      mistakes: [
        'Saying "we will test it with users" with no definition of good.',
        'Using only an average score.',
        'Trusting a model-graded score that was never compared with human labels.',
        'Forgetting that a human review step lowers the launch risk.',
      ],
      selfCheck: [
        'I defined good with a rubric and named unacceptable errors.',
        'I described a representative test set with hard cases.',
        'I set the launch bar before measuring.',
        'I used more than one scoring method.',
        'I said what I would track after launch.',
      ],
      followUps: [
        'The feature scores well overall but fails on one language. Launch or not?',
        'How would the plan change if replies were sent with no agent review?',
        'Who should own the eval set after launch?',
      ],
      practice: { label: 'AI and technical fluency questions', href: '/aipm#q-ai-technical' },
    },
    {
      id: 'cost-per-task',
      type: 'Cost and latency',
      tone: 'white',
      title: 'Your AI feature is too expensive per task. Bring the cost down.',
      prompt:
        'Finance says your AI summarisation feature costs too much to run. You have a month to cut the cost without hurting quality. What do you do?',
      minutes: 20,
      tests:
        'Comfort with unit economics. Interviewers want a cost-per-task calculation, a ranked list of levers, and proof that quality is protected by evals.',
      assumptions: [
        'Practice numbers, not real prices: 20,000 tasks a day.',
        'Each task sends 6,000 input tokens and gets 800 output tokens.',
        'The large model costs $3 per million input tokens and $15 per million output tokens.',
        'A small model costs one tenth of that.',
      ],
      steps: [
        {
          title: 'Work out the cost of one task',
          body: 'Input: 6,000 × $3 ÷ 1,000,000 = $0.018. Output: 800 × $15 ÷ 1,000,000 = $0.012. One task costs $0.030. At 20,000 tasks a day that is $600 a day, or $18,000 over 30 days.',
          say: 'Let me size it first. One task is about three cents, so we spend about eighteen thousand dollars a month.',
        },
        {
          title: 'Find where the money goes',
          body: 'Input is 60% of the cost ($0.018 of $0.030). So the biggest lever is sending less context, not shortening the answer.',
        },
        {
          title: 'Lever 1: send less context',
          body: 'Retrieve only the relevant parts of the document instead of the whole thing. If input falls from 6,000 to 2,500 tokens, input cost becomes $0.0075 and a task costs $0.0195.',
        },
        {
          title: 'Lever 2: route easy tasks to a small model',
          body: 'Send simple tasks to the small model and keep the large one for hard ones. If 70% go to the small model at one tenth of the price: 0.7 × $0.00195 + 0.3 × $0.0195 = $0.0072 a task.',
        },
        {
          title: 'Add it up',
          body: 'At $0.0072 a task, 20,000 tasks cost about $144 a day, or about $4,330 over 30 days. That is a cut of about 76% from $18,000. Caching repeated documents would lower it further.',
        },
        {
          title: 'Protect quality',
          body: 'Run the eval set before and after each change. Ship a lever only if the quality score holds, and watch user ratings for the routed tasks in the first week.',
          say: 'I would not ship any of these on cost alone. Each one has to hold our eval score first.',
        },
      ],
      close:
        'One task costs about three cents and most of that is input. I would cut context with retrieval, route easy tasks to a small model, and cache repeats, which takes the monthly bill from about $18,000 to about $4,300 in this example, and I would gate every change on the eval score.',
      mistakes: [
        'Suggesting levers without calculating the cost of one task.',
        'Shortening outputs when inputs are the larger cost.',
        'Switching everything to a cheaper model with no quality check.',
        'Ignoring caching and batching.',
      ],
      selfCheck: [
        'I calculated cost per task and per month.',
        'I identified the biggest cost driver.',
        'I proposed at least two levers and sized each.',
        'I tied each change to an eval check.',
      ],
      followUps: [
        'The small model fails on legal documents. How do you route?',
        'Latency matters more than cost for this customer. What changes?',
        'When would you fine-tune a small model instead?',
      ],
      practice: { label: 'AI and technical fluency questions', href: '/aipm#q-ai-technical' },
    },
    {
      id: 'copilot-vs-agent',
      type: 'Strategy',
      tone: 'sun',
      title: 'Copilot or agent? Decide how much the AI should do on its own',
      prompt:
        'You run product for an invoicing tool used by small businesses. The CEO wants an AI agent that chases late payments on its own. Would you build it?',
      minutes: 25,
      tests:
        'Judgment about autonomy and trust. Interviewers want you to weigh the value of automation against the cost of a wrong action, and to propose a staged path instead of a yes or no.',
      steps: [
        {
          title: 'Frame the decision',
          body: 'The real question is how much the AI acts without approval. Lay out the range: it suggests, it drafts and the user sends, it sends within rules, or it runs fully on its own.',
          say: 'I would treat this as a question of how much autonomy, not agent versus no agent.',
        },
        {
          title: 'Size the value',
          body: 'Chasing payments is repetitive, time-sensitive and often avoided by owners because it is awkward. Faster reminders could bring cash in sooner, which small businesses care about a great deal.',
        },
        {
          title: 'Size the cost of being wrong',
          body: 'A wrong reminder to a customer who already paid, or a harsh tone to a key client, damages a relationship the business owner has built. That harm lands on our user, not on us, so trust is easy to lose.',
        },
        {
          title: 'Choose a staged path',
          body: 'Stage 1: the AI drafts reminders and the owner approves with one tap. Stage 2: the owner sets rules (which customers, after how many days, what tone) and the AI sends inside them. Stage 3: wider autonomy, only for customers the owner marks as safe.',
        },
        {
          title: 'Decide what earns the next stage',
          body: 'Move a user from stage 1 to stage 2 when their approval rate without edits is high and there are no complaint signals. Always show a log of what was sent and an undo or pause.',
        },
        {
          title: 'Answer the CEO',
          body: 'Yes to the vision, and here is the path that gets there without burning trust: start with drafts, earn autonomy with evidence, and let each customer set their own limits.',
        },
      ],
      close:
        'I would build towards the agent in stages. Start with one-tap approved drafts, move to rule-based sending when approval-without-edit rates are high, and keep the owner in control with a log and a pause, because a wrong message costs our user a customer relationship.',
      mistakes: [
        'Answering yes or no without discussing levels of autonomy.',
        'Ignoring who pays the price for a wrong action.',
        'No evidence threshold for moving to more autonomy.',
        'No log, undo or pause for the user.',
      ],
      selfCheck: [
        'I reframed the question as levels of autonomy.',
        'I weighed value against the cost of a wrong action.',
        'I proposed stages with a rule for moving between them.',
        'I gave the user control: rules, a log and a pause.',
        'I gave the CEO a clear answer.',
      ],
      followUps: [
        'A competitor launches a fully automatic agent. Do you change the plan?',
        'What metric tells you users trust the agent?',
        'How would you price each stage?',
      ],
      practice: { label: 'Strategy questions on the hub', href: '/aipm#q-strategy' },
    },
  ],
  faqs: [
    {
      q: 'What is an AI product manager case interview?',
      a: 'It is a 20 to 45 minute round where you solve an open product problem that involves an AI model: designing a feature, debugging quality, deciding launch criteria, managing cost, or setting strategy. You are scored on structure, judgment about model failure, and how you measure success.',
    },
    {
      q: 'How is an AI PM case different from a normal PM case?',
      a: 'The product can be wrong in ways normal software is not. Strong answers name failure modes, define quality with an eval set, include guardrails and a human hand-off, and consider cost per task and latency alongside user metrics.',
    },
    {
      q: 'How should I practise these cases?',
      a: 'Read the prompt, answer out loud with a timer, then compare with the worked steps and tick the self-check. Repeat the weakest case after two or three days, then try it in a mock interview.',
    },
    {
      q: 'Are the numbers in the cost case real prices?',
      a: 'No. They are practice assumptions chosen so the arithmetic is easy to follow. In an interview, state your own assumptions clearly and check the current prices on the model provider’s pricing page for real work.',
    },
  ],
}

export default AIPM_CASES
