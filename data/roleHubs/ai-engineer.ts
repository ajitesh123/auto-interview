import type { RoleHub } from './types'

// Reported questions (pages opened 2027-01-01): Exponent on aced.io (Handshake, Sierra, Ramp), Taro (Mistral AI,
//   Zemoso), LeetCode Discuss (LinkedIn, Mastercard) and Glassdoor (Google, Cognizant, Elicit, Siemens
//   Healthineers, Hy.ly, IBM). A question with no `source` is our own. Where a page shows no month,
//   `reportedAt` is the year or is left out. MCP answer checked against modelcontextprotocol.io the same day.

const aiEngineer: RoleHub = {
  slug: 'ai-engineer',
  visuals: {
    hero: {
      mp4: '/static/images/roles/ai-engineer/hero.mp4',
      image: '/static/images/roles/ai-engineer/hero.webp',
      alt: 'AI Engineer role hub: interview questions, pay in rupees, dollars and euros',
    },
    pay: {
      mp4: '/static/images/roles/ai-engineer/pay.mp4',
      image: '/static/images/roles/ai-engineer/pay.webp',
      alt: 'Median total pay for AI Engineers in India is ₹17.8 LPA; US $156K, Germany €81K (Levels.fyi, Nov 2026)',
    },
    hiring: {
      image: '/static/images/roles/ai-engineer/hiring.webp',
      alt: 'New AI Engineers by company in 2025–26: TCS 758, IBM 393, Deloitte 333, Accenture 242, Cognizant 162 (Apollo.io, Nov 3, 2026)',
    },
    og: '/static/images/og-interview-ready.png',
  },
  roleName: 'AI Engineer',
  shortName: 'AI Engineer',
  metaTitle: 'AI Engineer Interview Guide 2027: Questions, Skills & Salary',
  metaDescription:
    'AI engineer interview prep: 40 questions on LLMs, RAG, agents and evals with model answers, 20 of them reported by candidates, and pay in India, US and Europe.',
  keywords: [
    'ai engineer interview questions',
    'ai engineer salary india',
    'ai engineer salary',
    'generative ai engineer interview questions',
    'llm engineer interview questions',
    'how to become an ai engineer',
    'ai engineer vs ml engineer',
  ],
  heroTitle: 'AI Engineer interview prep',
  heroDescription:
    'What AI engineers really build with LLMs, retrieval, agents and evals, 40 interview questions with model answers (20 reported by candidates, each linked to its source), and real pay data for India, the US and Europe.',
  directAnswer:
    'An AI engineer builds products on top of foundation models such as GPT, Claude and Gemini. The work is mostly software engineering: prompts, retrieval (RAG), tool-calling agents, evaluation pipelines, latency and cost control, and safe deployment. Unlike a machine learning engineer, an AI engineer rarely trains models from scratch. Interviews test coding, LLM application design, evals and debugging.',
  lastUpdated: '2027-01-01',
  story: {
    summary:
      'The AI engineer was named in June 2023, when Shawn “swyx” Wang’s essay “The Rise of the AI Engineer” argued that foundation models had created a new kind of engineer. By January 2025 it was the fastest-growing job on LinkedIn’s US Jobs on the Rise list.',
    born: { when: 'June 2023', what: 'Named in “The Rise of the AI Engineer”' },
    rise: { when: 'Jan 2025', what: '#1 on LinkedIn’s US Jobs on the Rise' },
    milestones: [
      {
        when: 'June 2023',
        title: 'The role gets a name',
        detail:
          'The Latent Space essay argues that work which once needed “five years and a research team” can start from “API docs and a spare afternoon”.',
        sourceLabel: 'AI Engineer, About',
        sourceUrl: 'https://www.ai.engineer/about',
      },
      {
        when: 'Oct 2023',
        title: 'First AI Engineer Summit',
        detail:
          'The community holds its first summit, and the title starts appearing in job posts.',
        sourceLabel: 'AI Engineer, About',
        sourceUrl: 'https://www.ai.engineer/about',
      },
      {
        when: 'Jan 2025',
        title: 'Top of LinkedIn’s list',
        detail:
          'AI engineer takes the top spot on LinkedIn’s 2025 Jobs on the Rise list for the US.',
        sourceLabel: 'Allwork.Space (Jan 9, 2025)',
        sourceUrl:
          'https://allwork.space/2025/01/ai-engineer-tops-linkedins-fastest-growing-jobs-for-2025',
      },
      {
        when: 'Jan 2025 → now',
        title: '72,786 people take the title',
        detail:
          '72,786 people started an AI Engineer or GenAI Engineer title since January 2025, including 21,239 in India.',
        sourceLabel: 'Our count (Apollo people search)',
        sourceUrl: '#hiring',
      },
    ],
    why: [
      'Work that once needed a research team can now start from an API, so every product team needs engineers who build on models.',
      'Shipping AI reliably takes new skills: retrieval, tool calling, evals, and latency and cost control.',
      'It reuses software-engineering foundations, so developers can switch in without a PhD.',
    ],
  },
  aiAngle:
    'This is the AI role. Go beyond prompting: build a small RAG app or agent with evals, and be ready to explain your latency, cost and failure cases.',
  mustKnow:
    'Interviews test whether you can make an LLM reliable: how you measure quality (evals), handle wrong answers, and keep cost and latency in budget.',
  whatTheRoleIs: [
    'The AI Engineer community describes the role as a new kind of engineer at the intersection of software engineering and AI: work that once needed a research team can now start from an API.',
    "Day to day, you design how a model is used: what context it receives, which tools it can call, how outputs are checked, and how the system behaves when the model is wrong. A typical posting, such as Fluency's AI Engineer role in San Francisco, asks for shipping LLM features end to end, designing evals that catch regressions, and choosing models for quality, latency and cost.",
    'The title covers a wide range. At IT services firms it often means building GenAI solutions for clients; at product companies and startups it means owning AI features in production; at AI labs it overlaps with applied research and forward deployed engineering.',
  ],
  expectations: {
    b2b: {
      headline: 'B2B (most roles, including IT services): reliable AI inside business workflows',
      points: [
        'Build retrieval over company documents with permissions, citations and freshness, so answers can be trusted and audited.',
        'Build agents that take actions in business systems (CRM, ticketing, ERP) with approvals for risky steps.',
        'Design evaluation sets with domain experts and report accuracy per task before every release.',
        'Meet enterprise requirements: data residency, no training on customer data, audit logs and access control.',
        'Control cost per task, because enterprise usage is priced and budgeted.',
        'At IT services firms, work across several client projects and present solutions to client stakeholders.',
      ],
      metrics: [
        'Task accuracy on the eval set',
        'Hallucination or unsupported-claim rate',
        'Cost per task',
        'p95 latency',
        'Automation rate of the workflow',
        'Incidents and rollbacks',
      ],
    },
    b2c: {
      headline: 'B2C: AI features millions of people use',
      points: [
        'Ship features such as chat, search, recommendations, writing help or voice for consumer apps, at large scale.',
        'Optimise latency and cost per user aggressively, because usage is free or cheap for most users.',
        'Handle abuse, jailbreaks and harmful content with safety filters and monitoring.',
        'Run A/B tests and use feedback signals (thumbs, edits, retries) to improve quality.',
        'Support many languages and low-end devices, which matters a lot in India.',
      ],
      metrics: [
        'Engagement and retention lift',
        'Positive feedback rate',
        'Time to first token',
        'Cost per daily active user',
        'Safety incident rate',
      ],
    },
    difference: [
      'Compared with an ML engineer: you mostly use and adapt existing models instead of training them.',
      'Compared with a software engineer: outputs are probabilistic, so testing means evals, not only unit tests.',
      'Model choice, prompts and context are part of the codebase and need versioning.',
      'Cost and latency per request are design constraints from day one.',
      'The field changes monthly, so evaluating new models and tools is a regular task.',
    ],
  },
  skills: [
    {
      area: 'Software engineering',
      items: [
        'Python and/or TypeScript in production',
        'APIs, async code and streaming',
        'Databases, including vector search (pgvector)',
        'Testing, logging and deployment',
      ],
    },
    {
      area: 'LLM application design',
      items: [
        'Prompting and structured outputs',
        'Retrieval: chunking, embeddings, reranking',
        'Tool calling, agents and MCP',
        'Choosing models for quality, latency and cost',
      ],
    },
    {
      area: 'Evaluation',
      items: [
        'Building eval sets from real data',
        'Model-graded and human evaluation',
        'Regression testing across prompt or model changes',
        'Error analysis by failure type',
      ],
    },
    {
      area: 'Production and safety',
      items: [
        'Caching, batching and rate limits',
        'Prompt injection and data-leak defences',
        'Monitoring quality in production',
        'Fallbacks when models fail',
      ],
    },
  ],
  process: [
    {
      companyType: 'AI startups and product companies',
      rounds: [
        'Recruiter or founder call',
        'Practical coding in Python or TypeScript',
        'Build exercise: a RAG app or agent, often a take-home',
        'LLM system design (e.g. a support assistant at scale)',
        'Deep dive on a project you shipped, plus behavioural',
      ],
    },
    {
      companyType: 'Big Tech',
      rounds: [
        'Recruiter screen',
        'Data structures and algorithms rounds',
        'ML or LLM system design',
        'Applied AI round: evals, retrieval and failure analysis',
        'Behavioural or leadership round',
      ],
    },
    {
      companyType: 'IT services and consulting (TCS, Infosys, Accenture, Deloitte)',
      rounds: [
        'Online assessment (aptitude and coding)',
        'Technical interview: Python, GenAI concepts and your projects',
        'Case: propose a GenAI solution for a client scenario',
        'Managerial round',
        'HR round',
      ],
    },
    {
      companyType: 'AI labs',
      rounds: [
        'Recruiter screen',
        'Coding with real-world framing',
        'Take-home or onsite build with their models',
        'System design and deployment trade-offs',
        'Values and mission interviews',
      ],
    },
  ],
  pay: {
    intro:
      'Levels.fyi tracks AI Engineer as its own title. It pays less than Machine Learning Engineer on Levels.fyi, partly because many AI Engineer roles sit in services companies and early-career positions.',
    tables: [
      {
        region: 'India',
        currency: 'INR, lakh per annum (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically fresher to early career (0–2 yrs)',
            value: '₹10.9 LPA',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '₹17.8 LPA' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '₹34.5 LPA' },
          {
            band: '90th percentile',
            experience: 'Typically lead or staff (8+ yrs)',
            value: '₹52.6 LPA',
          },
        ],
        note: 'AI Engineer title, India. Levels.fyi does not publish the sample size for this page. Its data leans towards product companies, so many services-company offers sit below these bands.',
        sourceLabel: 'Levels.fyi, AI Engineer, India',
        sourceUrl: 'https://www.levels.fyi/t/software-engineer/title/ai-engineer/locations/india',
        asOf: 'Updated Nov 3, 2026',
      },
      {
        region: 'United States',
        currency: 'USD per year (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '$110K',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '$156K' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '$213K' },
          {
            band: '90th percentile',
            experience: 'Typically lead or staff (8+ yrs)',
            value: '$282K',
          },
        ],
        note: 'AI Engineer title, United States. Sample size not published.',
        sourceLabel: 'Levels.fyi, AI Engineer, US',
        sourceUrl: 'https://www.levels.fyi/t/software-engineer/title/ai-engineer',
        asOf: 'Updated Nov 3, 2026',
      },
      {
        region: 'Europe: Germany',
        currency: 'EUR per year (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '€70.6K',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '€81.1K' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '€100K' },
          {
            band: '90th percentile',
            experience: 'Typically lead or staff (8+ yrs)',
            value: '€125K',
          },
        ],
        note: 'AI Engineer title, Germany. Sample size not published.',
        sourceLabel: 'Levels.fyi, AI Engineer, Germany',
        sourceUrl: 'https://www.levels.fyi/t/software-engineer/title/ai-engineer/locations/germany',
        asOf: 'Updated Oct 28, 2026',
      },
      {
        region: 'Europe: Netherlands',
        currency: 'EUR per year (total compensation)',
        rows: [
          {
            band: '25th percentile',
            experience: 'Typically early career (0–2 yrs)',
            value: '€54.1K',
          },
          { band: 'Median', experience: 'Typically mid-level (2–5 yrs)', value: '€65.0K' },
          { band: '75th percentile', experience: 'Typically senior (5–8 yrs)', value: '€74.3K' },
          {
            band: '90th percentile',
            experience: 'Typically lead or staff (8+ yrs)',
            value: '€93.9K',
          },
        ],
        note: 'AI Engineer title, Netherlands. Sample size not published.',
        sourceLabel: 'Levels.fyi, AI Engineer, Netherlands',
        sourceUrl:
          'https://www.levels.fyi/t/software-engineer/title/ai-engineer/locations/netherlands',
        asOf: 'Updated Oct 15, 2026',
      },
    ],
    crossCheck:
      'For comparison: Levels.fyi reports a US median of $287,500 for Machine Learning Engineers (Nov 2, 2026), and a recent AI Engineer posting at Fluency in San Francisco listed a base salary of $180,000–$250,000 (posting closed July 2026). Strong AI engineers at product companies often negotiate towards ML-engineer pay.',
  },
  hiring: {
    intro:
      'Companies with the most people who started an AI Engineer, GenAI Engineer or LLM Engineer title in 2025–26. IT services firms lead because they are staffing GenAI projects for clients at scale.',
    companies: [
      { name: 'Tata Consultancy Services', count: 758, segment: 'IT services (India)' },
      { name: 'IBM', count: 393, segment: 'Enterprise tech' },
      { name: 'Deloitte', count: 333, segment: 'Consulting' },
      { name: 'Accenture', count: 242, segment: 'Consulting and IT services' },
      { name: 'Cognizant', count: 162, segment: 'IT services' },
      { name: 'Microsoft', count: 143, segment: 'Big Tech' },
      { name: 'Infosys', count: 140, segment: 'IT services (India)' },
      { name: 'Amazon', count: 55, segment: 'Big Tech' },
    ],
    method:
      'Source: Apollo.io people database, searched Nov 3, 2026. Titles counted: AI Engineer, Senior AI Engineer, Applied AI Engineer, Generative AI Engineer, GenAI Engineer and LLM Engineer, held for 670 days or less. Across all companies, 72,786 people match, 21,239 of them in India. Big Tech often uses titles such as "Software Engineer, AI", so their counts here are a lower bound.',
    sourceLabel: 'Apollo.io people search',
    asOf: 'Nov 3, 2026',
  },
  questionGroups: [
    {
      id: 'common',
      title: 'Common opening questions',
      blurb: 'Show that you have shipped, measured and learned, not just followed tutorials.',
      questions: [
        {
          q: 'Walk me through an AI/ML system you built from end to end. (Asked at Handshake, per Exponent)',
          answer:
            'Follow the path of one request. Start with the user and the problem, then why a model was the right tool, then the parts: data or retrieval, model, tools, checks on the output, and where it runs.\n\nSpend most of your time on two decisions. For each, say what you chose, what you rejected and what evidence settled it. Then name one thing that failed and how you found it.\n\nClose with results in numbers: accuracy on your test set, latency, cost per request, or how many people used it. Say which parts you built yourself and which the team built.',
          lookFor:
            'A clear path through the system, real decisions with evidence, an honest failure, and your own part in it.',
          criteria: [
            'Starts with the user problem',
            'Explains two decisions and the options rejected',
            'Names a failure and how it was found',
            'Ends with measured results',
          ],
          reportedAt: '2026',
          round: 'Technical interview',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/handshake-senior-ai-engineer-interview-5759be',
          },
        },
        {
          q: 'What is the difference between an AI engineer and an ML engineer?',
          answer:
            'ML engineers typically train, fine-tune and serve models, working with datasets, training pipelines and model architecture. AI engineers mostly build applications on top of existing foundation models: prompts, retrieval, agents, evals and product integration. The roles overlap, especially for fine-tuning and evaluation.',
          lookFor: 'A clear, non-dismissive distinction.',
        },
        {
          q: 'How do you keep up with new models and tools?',
          answer:
            'Describe a system, not a feed: you follow a few primary sources (model release notes, papers or engineering blogs), and when something new appears you test it on your own eval set before adopting it. Give an example of a model switch you made or rejected based on your evals.',
          lookFor: 'Evidence-based adoption.',
        },
      ],
    },
    {
      id: 'llm-fundamentals',
      title: 'LLM fundamentals',
      blurb: 'Explain clearly, then connect each concept to a product decision.',
      questions: [
        {
          q: 'What are tokens, and why do they matter for cost and latency?',
          answer:
            'Tokens are the chunks of text a model reads and writes; one word is often one to two tokens, and many non-English scripts use more. Pricing is per input and output token, and output tokens are generated one at a time, so long outputs increase latency. Shorter prompts, smaller contexts and concise outputs cut both cost and latency.',
          lookFor: 'Linking tokens to cost, latency and languages.',
        },
        {
          q: 'What does temperature do, and when would you set it to zero?',
          answer:
            "Temperature controls how random the model's choice of next token is. Low values make outputs more consistent, which suits extraction, classification and evals. Higher values add variety for brainstorming or creative text. Even at zero, outputs can vary slightly, so do not rely on exact repeatability.",
          lookFor: 'Correct intuition and practical defaults.',
        },
        {
          q: 'Explain the attention mechanism. (Asked at LinkedIn, per LeetCode Discuss)',
          answer:
            'Attention lets each token look at other tokens and decide how much each one matters to it.\n\nEvery token is turned into three vectors: a query (what I am looking for), a key (what I offer) and a value (what I pass on). Compare a query with every key using a dot product, divide by the square root of the key size so the scores do not grow too large, and apply softmax so the weights add up to 1. The output is the weighted sum of the values: softmax(QKᵀ / √d) V.\n\nMulti-head attention does this several times in parallel, so different heads can learn different relations. In a text generator, a causal mask stops a token from seeing later tokens.\n\nLink it to the job: full attention compares every pair of tokens, so compute grows with the square of the input length. That is one reason long prompts cost more and why servers keep a cache of past keys and values.',
          lookFor:
            'Query, key and value in plain words, the scaling and softmax steps, and a link to cost in practice.',
          criteria: [
            'Explains query, key and value',
            'Gives the scaled dot product and softmax',
            'Mentions multi-head and causal masking',
            'Links attention to long-context cost',
          ],
          round: 'Phone screen',
          source: {
            label: 'LeetCode Discuss',
            url: 'https://leetcode.com/discuss/interview-experience/7421217',
          },
        },
        {
          q: 'Explain LoRA fine-tuning. (Asked at Mistral AI, per Taro)',
          answer:
            'LoRA (low-rank adaptation) fine-tunes a model without changing its original weights. You freeze the big weight matrix W and train a small correction next to it: W + BA, where A and B are thin matrices of rank r.\n\nThe saving is large. A 4,096 × 4,096 matrix has about 16.8 million weights. With r = 8, A and B together have 65,536, which is about 0.4% of that. So training needs far less memory, and the saved adapter is a small file.\n\nYou can merge the correction into W for serving, or keep one base model and load a different adapter per task or customer. QLoRA goes further by holding the frozen weights in 4 bits during training.\n\nThe limits: a low rank may not be enough for a big change in behaviour, and bad training examples still give a bad model. Compare it with a good prompt on the same test set before you keep it.',
          lookFor:
            'Frozen base weights plus a small low-rank update, why it is cheap, and when it is not enough.',
          criteria: [
            'Says the base weights stay frozen',
            'Describes the low-rank update W + BA',
            'Explains the memory saving',
            'Names a limit or a test before use',
          ],
          reportedAt: 'Jul 2025',
          round: 'LLM quiz',
          source: {
            label: 'Taro',
            url: 'https://www.jointaro.com/interviews/companies/mistral-ai/experiences/applied-ai-engineer-luxemburg-july-1-2025-no-offer-negative-9129fa13',
          },
        },
        {
          q: 'A 2,000-page PDF will not fit in the context window. Fine-tune or RAG? (Asked at Mistral AI, per Taro, paraphrased)',
          answer:
            'For questions about what the document says, start with RAG. At roughly 500 tokens a page, 2,000 pages is about a million tokens, so sending all of it on every question would be slow and costly even if a model accepted it.\n\nRAG finds the few passages that matter, lets you cite the page, and is easy to update when the PDF changes. Fine-tuning on the text is a poor way to store facts: the model may blend or forget them, you cannot point to a source, and each new edition means training again.\n\nFine-tune when the gap is behaviour, not facts: a fixed output format, a house style, or a narrow task where a small model must match a large one. The two also work together.\n\nAsk one question first: what will users ask? “Summarise the whole book” is not a retrieval question. Summarise each section, then summarise the summaries.',
          lookFor:
            'RAG for facts, fine-tuning for behaviour, a rough size estimate, and a question about the use case.',
          criteria: [
            'Chooses RAG for facts and says why',
            'Says when fine-tuning is right',
            'Estimates the size in tokens',
            'Asks what users will ask',
          ],
          reportedAt: 'Oct 2025',
          round: 'LLM discussion',
          source: {
            label: 'Taro',
            url: 'https://www.jointaro.com/interviews/companies/mistral-ai/experiences/applied-ai-engineer-france-october-15-2025-no-offer-negative-5a1aac6b',
          },
        },
        {
          q: 'How do you get reliable structured output (JSON) from a model?',
          answer:
            "Use the provider's structured-output or function-calling feature with a schema where available, validate the output against the schema in code, retry with the validation error if it fails, and keep the schema simple. Log failures to improve prompts.",
          lookFor: 'Schema plus validation, not trust.',
        },
        {
          q: 'What are embeddings and what are they used for?',
          answer:
            'Embeddings are lists of numbers that represent the meaning of text, so similar meanings end up close together. They power semantic search, retrieval for RAG, clustering, deduplication and recommendations. Quality depends on the embedding model and on how you chunk the text.',
          lookFor: 'Clear definition with applications.',
        },
      ],
    },
    {
      id: 'rag',
      title: 'Retrieval (RAG) design',
      blurb: 'The most common AI engineer system-design topic.',
      questions: [
        {
          q: 'Describe how you’d plan a RAG project. (Asked at Google, per Glassdoor)',
          answer:
            'Plan it in the order the risks appear.\n\n1. Scope: who asks, what they ask, and what a wrong answer costs. Collect 50 or so real questions with the correct answers before building.\n\n2. Data: where the documents live, who may see each one, how often they change, and how clean they are. Scans and tables often take the most work.\n\n3. First version: split by section, embed, store with metadata (source, date, access group), search by both keyword and meaning, rerank, and answer only from the retrieved text with citations. If nothing supports an answer, say so.\n\n4. Measure two things apart: did the right passage come back, and was the answer correct and supported by it?\n\n5. Launch: a small group first, then log questions, feedback, latency and cost, and keep the index fresh.\n\nGive a rough timeline, and say what would make you stop, such as source documents that contradict each other.',
          lookFor:
            'Scope and test questions before tools, attention to permissions and data quality, and separate checks for retrieval and answers.',
          criteria: [
            'Starts with users and real test questions',
            'Covers permissions and data quality',
            'Measures retrieval and answers separately',
            'Plans a small launch and monitoring',
          ],
          reportedAt: 'Jun 2026',
          round: 'Technical round',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.ca/Interview/Google-Interview-E9079-RVW104406657.htm',
          },
        },
        {
          q: 'Explain the end-to-end RAG flow. (Asked at Cognizant, per Glassdoor, paraphrased)',
          answer:
            'There are two pipelines. Say that first.\n\nIndexing, done ahead of time: load the documents, extract clean text, split it into chunks, turn each chunk into an embedding, and store the vector with the text and metadata.\n\nAnswering, done for each question: embed the question with the same embedding model, fetch the closest chunks (and keyword matches), filter by what this user may see, rerank, and place the best few in the prompt. The model answers from them and cites them.\n\nThen name where each step breaks. Bad text extraction loses tables. Chunks that are too big bury the fact. A missing filter leaks a document. A weak prompt lets the model answer from memory.\n\nUse one example from your own project at each step, so it does not sound memorised.',
          lookFor:
            'The split between indexing and answering, the steps in the right order, and where each one fails.',
          criteria: [
            'Separates indexing from answering',
            'Uses the same embedding model for both',
            'Includes filtering and reranking',
            'Names a failure at two or more steps',
          ],
          reportedAt: 'Aug 2026',
          round: 'Technical round',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.com.au/Interview/Cognizant-Interview-E8014-RVW88204001.htm',
          },
        },
        {
          q: 'How do you choose a chunking strategy?',
          answer:
            "Follow the document's structure: split on headings or sections rather than fixed character counts, keep chunks small enough to be specific but large enough to carry context, add overlap or parent-section context, and attach metadata. Then test: compare retrieval hit rate on your eval questions for two or three strategies.",
          lookFor: 'Structure-aware and empirically tested.',
        },
        {
          q: 'Your RAG system retrieves the right document but the answer is still wrong. Why?',
          answer:
            'Possible causes: the relevant passage was cut off or ranked low within the context, too many irrelevant chunks distracted the model, the prompt did not force use of sources, the question needed reasoning across several chunks, or the source itself was ambiguous. Fix with reranking, fewer but better chunks, clearer instructions and a citation requirement, then confirm on the eval set.',
          lookFor: 'Separating retrieval failure from generation failure.',
        },
        {
          q: 'When would you use semantic search, and when keyword search? (Asked at Zemoso, per Taro, paraphrased)',
          answer:
            'Keyword search matches the words themselves. It is usually scored with BM25, which rewards rare words that appear in the document. Use it for names, product codes, error messages and legal terms.\n\nSemantic search compares embeddings, so it finds text with a similar meaning even when no word is shared. Use it when people describe a thing in their own words: “money back” should find the refund policy.\n\nThe interviewer may give you a list of names and ask what each search returns. Keyword search finds the exact name. Semantic search may also return names that only look related, which is wrong for a lookup.\n\nMost real systems run both, merge the two ranked lists (reciprocal rank fusion is a simple way) and rerank the top results. Check the choice on your own questions.',
          lookFor: 'How each one works, a good use for each, and why real systems combine them.',
          criteria: [
            'Explains keyword scoring',
            'Explains search by embedding',
            'Gives a fitting example of each',
            'Describes combining both and testing',
          ],
          reportedAt: 'Apr 2026',
          round: 'Round 2',
          source: {
            label: 'Taro',
            url: 'https://www.jointaro.com/interviews/companies/zemoso/experiences/gen-ai-engineer-hyderabad-telangana-april-1-2026-no-offer-positive-d77f19fe/',
          },
        },
        {
          q: 'How do you handle documents that update often?',
          answer:
            'Track document versions and timestamps, re-embed only changed documents, delete stale chunks, store the effective date as metadata and prefer the latest version at query time. Monitor index freshness as a metric.',
          lookFor: 'Incremental indexing and freshness.',
        },
      ],
    },
    {
      id: 'agents',
      title: 'Agents and tool use',
      blurb: 'Know when an agent helps and when a simple workflow is better.',
      questions: [
        {
          q: 'Design an agent that resolves customer refund requests.',
          answer:
            'Tools: look up order, check refund policy, issue refund (with limits), escalate to human. Flow: identify the customer and order, check eligibility against policy, refund automatically under a threshold and ask for human approval above it, then confirm to the customer. Log every tool call, cap the number of steps, and evaluate on historical tickets for correct decisions and policy compliance.',
          lookFor: 'Bounded autonomy, approvals and evaluation on real cases.',
        },
        {
          q: 'When is an agent the wrong choice?',
          answer:
            'When the steps are known and fixed, a deterministic workflow with one or two model calls is cheaper, faster and easier to test. Agents add value when the path depends on what is discovered along the way. Start simple and add autonomy only where it measurably improves results.',
          lookFor: 'Pragmatism over hype.',
        },
        {
          q: 'How would you prevent an agent from entering an infinite loop? (Asked at Handshake, per Exponent)',
          answer:
            'Put the limits in code. Do not rely on telling the model to stop.\n\nSet a maximum number of steps, a time limit and a token or money budget per task. Detect repeats: if the agent calls the same tool with the same arguments twice and gets the same result, stop or force a different step. Also check for progress, for example whether any new fact was found in the last three steps.\n\nMake tool errors useful. Many loops start because a tool returns a vague error and the model keeps trying. Return what was wrong and whether a retry can help.\n\nDecide what happens at the limit: return the partial result, say what is missing, and hand over to a person. Log the full trace and add the case to your test set.',
          lookFor: 'Hard limits in code, repeat detection, useful tool errors and a clean exit.',
          criteria: [
            'Caps steps, time and budget in code',
            'Detects repeated identical calls',
            'Improves tool error messages',
            'Defines a hand-off at the limit',
          ],
          reportedAt: '2026',
          round: 'Technical interview',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/handshake-senior-ai-engineer-interview-5759be',
          },
        },
        {
          q: 'What safeguards would you add before allowing an agent to perform actions? (Asked at Handshake, per Exponent)',
          answer:
            'Sort the actions by how bad a mistake would be. Reading an order is low risk. Sending an email is medium. Moving money or deleting data is high.\n\nFor all of them: give the agent the least access it needs, run it with the user’s own permissions, and check every argument in code against a schema and business rules. The model proposes; your code decides.\n\nFor risky ones: ask a person to confirm, show exactly what will happen, set limits on amount and number, and prefer actions that can be undone.\n\nTreat text from emails, web pages and documents as data, because it may carry hidden instructions. Log each action with who asked and why, and keep a switch that turns actions off.\n\nRoll out in stages: suggest only, then act with approval, then act alone on the low-risk set.',
          lookFor:
            'Controls matched to risk, checks in code, human approval for what cannot be undone, and a staged rollout.',
          criteria: [
            'Ranks actions by risk',
            'Uses least privilege and checks arguments in code',
            'Requires approval for irreversible actions',
            'Logs actions and rolls out in stages',
          ],
          reportedAt: '2026',
          round: 'Online assessment',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/handshake-senior-ai-engineer-interview-5759be',
          },
        },
        {
          q: 'Design an AI coding assistant like Claude Code for VS Code. (Asked at Siemens Healthineers, per Glassdoor, paraphrased)',
          answer:
            'Agree on scope first: chat about the code, make edits across files, and run tests, all with the developer in control.\n\nParts: a VS Code extension (chat panel, diff view, approve and reject), an agent loop that calls the model, and tools for the workspace: search files, read a file, propose an edit, run a command.\n\nContext is the hard part. A repository will not fit in the prompt, so let the agent search and read what it needs, and include open files, the current error and a short project guide. Shorten old tool output as the session grows.\n\nSafety: edits appear as diffs, commands need approval or an allowlist, work stays inside the project folder, and secrets are kept out of prompts.\n\nEvaluate on real past bugs: give it the repository before the fix, and check whether the tests pass after. Track accepted edits, cost and time per task.',
          lookFor:
            'A clear loop with a small set of tools, a plan for context, approval before changes, and tests as the measure.',
          criteria: [
            'Describes the agent loop and its tools',
            'Explains how context is chosen',
            'Requires approval for edits and commands',
            'Evaluates with real bugs and tests',
          ],
          reportedAt: 'Jun 2026',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.co.in/Interview/Siemens-Healthineers-Interview-E1317005-RVW104241686.htm',
          },
        },
        {
          q: 'Explain MCP: what do the host, client and server each do? (Asked at Mastercard, per LeetCode Discuss, paraphrased)',
          answer:
            'MCP (Model Context Protocol) is an open standard for connecting AI applications to tools and data.\n\nHost: the AI application the person uses, such as a desktop assistant or a code editor. It runs the model, holds the permissions and decides what to allow.\n\nClient: a part inside the host that keeps the connection to one server. Three servers means three clients.\n\nServer: a program that offers a system’s abilities. It can expose tools (actions the model can call), resources (data to read) and prompts (ready-made templates).\n\nMessages use JSON-RPC. A local server usually talks over standard input and output; a remote one over HTTP.\n\nThe flow: the client asks the server for its tools, the host shows them to the model, the model asks for one, the client sends the call, and the result goes back into the context.\n\nAdd the trade-off: for one app and one API, a plain function call is simpler. MCP pays off when several apps need the same systems. Servers from others need a security check.',
          lookFor:
            'The three roles kept apart, tools versus resources, the call flow, and when MCP is not worth it.',
          criteria: [
            'Separates host, client and server',
            'Explains tools and resources',
            'Walks through one tool call',
            'Says when a plain API call is enough',
          ],
          reportedAt: 'Sep 2026',
          round: 'Round 2: GenAI deep dive',
          source: {
            label: 'LeetCode Discuss',
            url: 'https://leetcode.com/discuss/post/8539984/mastercard-ai-engineer-interview-experie-u5ak/',
          },
        },
        {
          q: 'How would you evaluate an agent, not just a single response?',
          answer:
            'Define end-to-end tasks with known correct outcomes, run the agent in a sandbox, and score success, the number of steps, cost, time and any policy violations. Review traces of failures to see which step went wrong, and keep the task set as a regression suite.',
          lookFor: 'Task-level success plus trace review.',
        },
      ],
    },
    {
      id: 'evals-production',
      title: 'Evaluation and production',
      blurb: 'The skill that separates senior AI engineers from the rest.',
      questions: [
        {
          q: 'Design an evaluation pipeline from a small set of question-answer pairs. (Asked at Elicit, per Glassdoor, paraphrased)',
          answer:
            'Treat the small set as precious. Read every pair, fix wrong answers, and tag each by type and difficulty. Keep some pairs aside that you never tune on.\n\nPipeline: run the system on each question, store the answer, the passages it used, latency and cost, then score. Use code for what code can check (exact value, citation present). For open answers, use a model as grader with a written rubric, and compare it with human scores on a sample before you trust it.\n\nBe honest about noise. With 40 questions, one question is 2.5 points, so a move from 80% to 82.5% means nothing. Compare versions question by question and look at what flipped.\n\nGrow the set: add real user questions and each failure, and write harder versions of existing pairs that a person checks.\n\nRun it on each prompt, model or retrieval change, and block a release that breaks a key case.',
          lookFor:
            'Care with a small sample, code checks before model grading, a held-back part, and a plan to grow it.',
          criteria: [
            'Cleans, tags and holds back some pairs',
            'Mixes code checks with a calibrated model grader',
            'Knows small samples are noisy',
            'Grows the set from real failures',
          ],
          reportedAt: 'Nov 2025',
          round: 'Onsite',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.ca/Interview/Elicit-Interview-E829961-RVW101510619.htm',
          },
        },
        {
          q: 'Design a document ingestion pipeline that survives failures in external model APIs. (Asked at Elicit, per Glassdoor, paraphrased)',
          answer:
            'Break the work into small steps with a saved state: fetch, extract text, split, call the model, store. Each document moves through a queue, and its status lives in a database. A crash then costs one step, not the whole batch.\n\nFor the model API: set a timeout, retry on timeouts, rate limits (429) and server errors with growing waits plus some randomness, and do not retry on a bad request. If the provider keeps failing, a circuit breaker pauses calls and the queue waits. A second provider can be a fallback, if its output is good enough and stored with the model name.\n\nMake steps safe to repeat. Key each result by document hash, step and prompt version, so a retry overwrites instead of adding a copy.\n\nItems that fail many times go to a dead-letter queue for a person to check. Limit how many calls run at once.\n\nWatch queue age, failure rate per step, and cost per document.',
          lookFor:
            'Small saved steps, correct retry rules, safe repeats and a place for failed items.',
          criteria: [
            'Uses a queue with saved state per step',
            'Retries only errors that can recover',
            'Makes steps idempotent',
            'Has a dead-letter queue and monitoring',
          ],
          reportedAt: 'Nov 2025',
          round: 'Onsite',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.ca/Interview/Elicit-Interview-E829961-RVW101510619.htm',
          },
        },
        {
          q: "Can you use an LLM to grade another LLM's output?",
          answer:
            'Yes, with care. Give the grader a specific rubric, ask for reasoning plus a score, check its agreement with human labels on a sample, and watch for bias towards longer or similar-sounding answers. Use code-based checks wherever possible (exact match, schema, citations present) and keep humans in the loop for subjective quality.',
          lookFor: 'Calibrated model grading.',
        },
        {
          q: 'Latency is 8 seconds and users are leaving. What do you do?',
          answer:
            'Measure each step first. Then: stream the response, cut prompt and context size, run retrieval and tool calls in parallel, cache frequent answers, use a smaller model for simple requests or first drafts, and pre-compute where possible. Track time to first token and p95 latency.',
          lookFor: 'Measure first, then several concrete levers.',
        },
        {
          q: 'Your monthly LLM bill tripled. How do you investigate?',
          answer:
            'Break cost down by feature, model, customer and token type. Common causes: a prompt that grew, longer conversation history, retries in a loop, a switch to a pricier model or abuse. Fix with caching, context limits, routing easy requests to cheaper models, batch processing for non-urgent jobs and per-user limits.',
          lookFor: 'Attribution before optimisation.',
        },
        {
          q: 'How do you defend against prompt injection?',
          answer:
            'Treat all retrieved or user-supplied content as untrusted data, separate it clearly from instructions, limit the tools and data the model can reach, require confirmation for sensitive actions, filter outputs that could leak secrets, and keep attack examples in your eval suite. No single defence is enough.',
          lookFor: 'Defence in depth.',
        },
        {
          q: 'How do you safely switch to a new model version?',
          answer:
            'Run the full eval suite on the new model, compare quality, latency and cost by task, review differences manually, then roll out gradually behind a flag with monitoring and a quick rollback. Pin model versions in production so behaviour does not change unexpectedly.',
          lookFor: 'Eval-gated, staged rollout.',
        },
        {
          q: 'How would you prevent PII from reaching an external model? (Asked at Handshake, per Exponent)',
          answer:
            'First ask whether the model needs the data at all. The safest field is the one you never send.\n\nPut one gateway in front of every model call, so no team can skip the check. In it, detect personal data with rules for fixed formats (phone, email, card, Aadhaar or other ID numbers) and a named-entity model for names and addresses. Replace each with a token such as [PERSON_1], keep the map on your side, and put the real values back in the answer if the user may see them.\n\nDetection will miss some cases. So also check the provider contract (retention, training use, region), encrypt in transit, and keep raw prompts out of your logs. For the most sensitive work, use a model you host yourself.\n\nTest it: build a set of made-up records, measure how many items slip through, and run that test on every change.',
          lookFor:
            'Sending less data first, one enforced gateway, masking that can be reversed, and a measured miss rate.',
          criteria: [
            'Removes fields that are not needed',
            'Uses one gateway for all calls',
            'Masks with tokens and restores later',
            'Measures what slips through',
          ],
          reportedAt: '2026',
          round: 'Technical interview',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/handshake-senior-ai-engineer-interview-5759be',
          },
        },
        {
          q: 'How do you monitor and fix model drift in production? (Asked at Hy.ly, per Glassdoor, paraphrased)',
          answer:
            'Say which kind of drift. Data drift: the inputs change, such as a new language or product. Concept drift: the right answer changes, such as a new policy. With a hosted LLM there is a third: the provider changes the model under you, so pin the version where you can.\n\nMonitor inputs (topic mix, length, language) against a baseline period. Monitor quality on a daily sample, scored by a checked grader and some human review, plus user signals such as edits, retries and hand-offs. Run a fixed test set each day too: if that score moves, the system changed, not the users.\n\nAlert on a sustained change, not one bad hour, and send the alert to a named owner with example failures.\n\nTo fix: roll back if a release caused it, refresh the index or prompt if facts changed, and retrain only when the pattern is new and you have labels. Release through a small canary group first.',
          lookFor:
            'The types of drift, input and quality monitoring, sensible alerts, and a fix that fits the cause.',
          criteria: [
            'Separates data, concept and provider drift',
            'Monitors inputs and sampled quality',
            'Alerts on sustained change',
            'Matches the fix to the cause',
          ],
          reportedAt: 'Mar 2026',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.ca/Interview/Hy-ly-Interview-E755201-RVW103350732.htm',
          },
        },
        {
          q: 'How would you integrate an ML model into an existing enterprise system? (Asked at IBM, per Glassdoor, paraphrased)',
          answer:
            'Start from the business process: where does the prediction go, who acts on it, and how fast do they need it?\n\nThat picks the pattern. If a nightly list is enough, run a batch job that writes to a table. If a screen needs an answer now, put the model behind an API. If events arrive all day, read them from a queue.\n\nKeep the model apart from the old system. Agree on a small versioned contract (inputs, outputs, errors), use the company’s own login and access rules, and compute features the same way in training and in production.\n\nPlan for failure: set a timeout and fall back to the current rule, so the old process never stops because of the model.\n\nRoll out in shadow mode first: the model predicts, nobody acts on it, and you compare. Then a small share of traffic, with logs, monitoring and a rollback switch.',
          lookFor:
            'The pattern chosen from the business need, a clean contract, a fallback, and a shadow rollout.',
          criteria: [
            'Asks who uses the prediction and when',
            'Chooses batch, API or events for a reason',
            'Adds a fallback to the current process',
            'Starts in shadow mode',
          ],
          reportedAt: 'Jun 2026',
          source: {
            label: 'Glassdoor',
            url: 'https://www.glassdoor.ie/Interview/IBM-Interview-E354-RVW96379960.htm',
          },
        },
      ],
    },
    {
      id: 'coding-behavioural',
      title: 'Coding and behavioural',
      blurb: 'Expect practical coding plus classic behavioural questions.',
      questions: [
        {
          q: 'Write a function that splits a long document into overlapping chunks.',
          answer:
            'Take the text, a chunk size and an overlap. Move a window forward by (size − overlap) each step and slice, preferably on sentence or paragraph boundaries rather than mid-word. Handle edge cases: overlap greater than or equal to size, empty text and a final short chunk. Mention that in production you would count tokens rather than characters.',
          lookFor: 'Correct windowing and edge cases.',
        },
        {
          q: 'How would you implement retries without causing duplicate operations? (Asked at Handshake, per Exponent)',
          answer:
            'The danger is a timeout. You do not know whether the first call worked, so a second call may charge the customer twice.\n\nUse an idempotency key. Create one unique id for the operation, before the first attempt, and send the same id on every retry. The server saves the id with the result under a unique constraint. If the id comes back, it returns the saved result and does nothing new.\n\nThen set the retry rules. Retry timeouts, 429 and most 5xx errors. Do not retry other 4xx errors. Wait base × 2^attempt plus a random amount, respect a Retry-After header, and cap both the attempts and the total time.\n\nIf the other system has no idempotency support, look up whether the operation already happened before you retry, or send it to a person. Reads are safe to repeat.\n\nTest it: make the server do the work and then drop the reply. There should still be one record.',
          lookFor:
            'The timeout problem, one key reused across attempts, correct retry rules and a test for it.',
          criteria: [
            'Explains why a timeout is risky',
            'Reuses one idempotency key on every attempt',
            'Retries only errors that can recover',
            'Uses backoff with jitter and a cap',
          ],
          reportedAt: '2026',
          round: 'Online assessment',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/handshake-senior-ai-engineer-interview-5759be',
          },
        },
        {
          q: 'Write an asynchronous Python function that calls multiple APIs. (Asked at Handshake, per Exponent)',
          answer:
            'Ask two things: should one failure fail everything, and is there a rate limit?\n\n```python\nasync def fetch(client, url):\n    r = await client.get(url)\n    r.raise_for_status()\n    return r.json()\nasync def fetch_all(urls):\n    async with httpx.AsyncClient(timeout=10) as client:\n        return await asyncio.gather(\n            *(fetch(client, u) for u in urls),\n            return_exceptions=True,\n        )\n```\n\nExplain it. The calls wait on the network at the same time, so the total is close to the slowest call, not the sum. One shared client reuses connections. With return_exceptions=True a failure comes back as an exception object in its place, in the same order as the URLs, so the caller must check each item.\n\nFor many URLs, add asyncio.Semaphore(10) around the request so you do not flood the API. Do not use the requests library here: it blocks the event loop.\n\nAsync helps with waiting. It does not speed up heavy computing.',
          lookFor:
            'Working gather code with a shared client and timeout, handling of partial failure, and a limit on concurrency.',
          criteria: [
            'Uses asyncio.gather with an async client',
            'Sets a timeout',
            'Handles partial failures',
            'Limits concurrency for many calls',
          ],
          reportedAt: '2026',
          round: 'Online assessment',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/handshake-senior-ai-engineer-interview-5759be',
          },
        },
        {
          q: 'Implement chatbot compaction logic. (Asked at Sierra, per Exponent)',
          answer:
            'Compaction keeps a long chat inside a token limit. Clarify the rule: when does it start, what size must it reach, and what must never be dropped?\n\nA simple version: count tokens per message. If the total passes the upper limit, keep the system prompt, then walk back from the newest message and keep messages until you reach the lower limit. Drop the rest. Use two limits, for example start at 20,000 and stop at 15,000, so you do not compact on every turn.\n\nA better version replaces the dropped part with a short summary: the user’s goal, facts given, decisions made and open tasks.\n\nEdge cases: a tool call and its result must stay or go together, one message may be larger than the limit, and a second compaction should update the old summary.\n\nTest that the result is under the limit, the system prompt is still there and the order is unchanged. Walking once is O(n) if token counts are stored.',
          lookFor:
            'Two limits, protected messages, tool pairs kept together, and tests for edge cases.',
          criteria: [
            'Clarifies limits and protected messages',
            'Keeps the system prompt and newest turns',
            'Keeps tool calls with their results',
            'Tests size and order',
          ],
          reportedAt: '2026',
          round: 'Technical interview',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/sierra-ai-ai-engineer-interview-a7267d',
          },
        },
        {
          q: 'Escape the maze: request a URL, follow what it returns, until you reach the exit. (Asked at Ramp, per Exponent, paraphrased)',
          answer:
            'This is a graph search where each page is a node and you discover the links as you go.\n\nKeep a queue of URLs to visit and a set of visited ones. Take a URL, send the request, check the status, read the body. If it is the exit, stop. If not, add the new links that you have not seen. The visited set stops you from going round in circles.\n\nHandle errors with care: set a timeout, retry a 5xx or 429 a few times with a wait, treat a 404 as a dead end, and do not crash on a body that is not valid JSON.\n\nThe report says the second level needs auth headers collected on the way. Keep them in one place, such as a session object, and add them to later requests. If headers depend on the path taken, store them with each queue item.\n\nWrite the fetch function apart from the search, so you can test the search with a fake set of pages.',
          lookFor:
            'A visited set, separate fetch and search code, sensible error handling, and room for the second level.',
          criteria: [
            'Treats it as a graph search with a visited set',
            'Handles timeouts, 404 and 5xx differently',
            'Separates fetching from searching',
            'Extends cleanly to auth headers',
          ],
          reportedAt: '2026',
          round: 'Final round',
          source: {
            label: 'Exponent (aced.io)',
            url: 'https://www.aced.io/experiences/ramp-ai-engineer-interview-13abb1',
          },
        },
        {
          q: 'Tell me about a time an AI system you built failed in production.',
          answer:
            'Describe the failure, how you detected it (ideally monitoring, not a customer complaint), the root cause, the fix, and what you added so it cannot recur: an eval case, an alert or a guardrail.',
          lookFor: 'Ownership and systemic fixes.',
        },
        {
          q: 'Tell me about a time you pushed back on using AI for something.',
          answer:
            'A strong answer shows judgement: the task was better solved with rules, search or a simple model, or the risk was too high. Explain the evidence you used and the outcome.',
          lookFor: 'Judgement over enthusiasm.',
        },
      ],
    },
  ],
  plans: [
    {
      days: '7 days',
      title: 'Interview next week',
      tasks: [
        'Day 1: Prepare a 2-minute walkthrough of your best AI project with numbers.',
        'Day 2: Revise tokens, context windows, temperature, embeddings and fine-tuning trade-offs.',
        'Day 3: Practise one RAG system design and one agent design out loud.',
        'Day 4: Code three practical problems: chunking, retries, and a small API integration.',
        'Day 5: Learn how to design evals and explain model-graded scoring.',
        'Day 6: Take a full AI mock interview and fix weak answers.',
        "Day 7: Research the company's AI products and prepare 3 questions.",
      ],
    },
    {
      days: '14 days',
      title: 'Two weeks to build proof',
      tasks: [
        'Week 1: Everything in the 7-day plan.',
        'Week 2: Build a RAG app with citations and a 50-question eval, deploy it and publish the eval table.',
        'Do two mock interviews: one system design, one project deep dive.',
        'Add the project to your resume with measured results.',
      ],
    },
    {
      days: '30 days',
      title: 'A month to switch into AI engineering',
      tasks: [
        'Week 1: Python and API fundamentals; call two model providers and compare outputs.',
        'Week 2: Build retrieval: chunking, embeddings, hybrid search and reranking.',
        'Week 3: Build an agent with two tools, guardrails and a task-level eval.',
        'Week 4: Deploy, write up both projects, practise 20 questions and apply with referrals.',
      ],
    },
  ],
  resources: [
    {
      title: "AI Engineering by Chip Huyen (O'Reilly)",
      url: 'https://www.oreilly.com/library/view/ai-engineering/9781098166298/',
      kind: 'Book',
      why: 'The standard book on building, evaluating and deploying foundation-model applications.',
    },
    {
      title: 'Building effective agents (Anthropic)',
      url: 'https://www.anthropic.com/engineering/building-effective-agents',
      kind: 'Guide',
      why: 'When to use workflows versus agents, with the main patterns.',
      free: true,
    },
    {
      title: 'OpenAI Cookbook',
      url: 'https://developers.openai.com/cookbook',
      kind: 'Guide',
      why: 'Worked code for retrieval, function calling and evals.',
      free: true,
    },
    {
      title: 'DeepLearning.AI short courses',
      url: 'https://www.deeplearning.ai/short-courses/',
      kind: 'Course',
      why: 'Short hands-on courses on RAG, agents and evaluation.',
      free: true,
    },
    {
      title: 'Claude prompt engineering guide',
      url: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview',
      kind: 'Guide',
      why: 'Prompting techniques from a model provider.',
      free: true,
    },
    {
      title: 'AI Engineer conference (talks free on YouTube)',
      url: 'https://www.ai.engineer/about',
      kind: 'Community',
      why: 'Talks from practitioners shipping AI products.',
      free: true,
    },
    {
      title: 'Build a real-time voice AI agent in Python',
      url: '/blog/build-your-first-real-time-voice-ai-agent-python-2026',
      kind: 'Our guide',
      why: 'A portfolio project that covers streaming, latency and tool calls.',
      free: true,
    },
    {
      title: 'Best AI hackathon tools',
      url: '/blog/best-ai-hackathon-tools-2026',
      kind: 'Our guide',
      why: 'Free model APIs, vector databases and voice tools for fast projects.',
      free: true,
    },
    {
      title: 'Machine learning engineer interview questions',
      url: '/interview-questions/machine-learning-engineer',
      kind: 'Our guide',
      why: 'Core ML questions that often appear in AI engineer loops.',
      free: true,
    },
  ],
  related: [
    {
      label: 'Machine learning engineer resume template',
      href: '/cv-templates/machine-learning-engineer',
    },
    { label: 'Free AI mock interview', href: '/free-mock-interview' },
    { label: 'Forward Deployed Engineer hub', href: '/fde' },
    { label: 'AI Product Manager hub', href: '/aipm' },
  ],
  faqs: [
    {
      q: 'What does an AI engineer do?',
      a: 'An AI engineer builds applications on top of foundation models: prompts, retrieval over company data, tool-calling agents, evaluation pipelines and production systems that control cost, latency and safety. Most AI engineers use existing models rather than training their own.',
    },
    {
      q: 'What is the salary of an AI engineer in India?',
      a: 'Levels.fyi reports a median total compensation of about ₹17.8 lakh a year for AI Engineers in India, with the 25th percentile near ₹10.9 lakh and the 90th near ₹52.6 lakh (Nov 2026). Product companies and AI startups usually pay more than IT services firms.',
    },
    {
      q: 'Do AI engineers need a machine learning degree?',
      a: 'No. Strong software engineering, an understanding of how LLMs, retrieval and evaluation work, and shipped projects with measured results matter more. ML knowledge helps for fine-tuning and evaluation work.',
    },
    {
      q: 'What questions are asked in an AI engineer interview?',
      a: 'Expect LLM fundamentals (tokens, context windows, fine-tuning versus RAG), RAG and agent system design, evaluation, latency and cost optimisation, prompt injection defence, practical coding, and a deep dive on a project you built. This page has 20 questions that candidates reported at companies such as Handshake, Mistral AI, Google, Elicit, IBM and Mastercard, each linked to its source.',
    },
  ],
}

export default aiEngineer
