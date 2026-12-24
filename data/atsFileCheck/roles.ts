/**
 * Target roles for the ATS checker's "Job match" part when the reader has no job post.
 * Each role lists terms recruiters commonly search for that role: our own list, drawn from the role
 * guides on this site (data/roleHubs) and the skills dictionary (data/keywordChecker/skills.ts).
 * It is a starting point, not a job post: the page says so and gives the role match less weight than
 * a real post (score.ts). Rules only, no AI.
 * alt = other spellings that count as the same term. Matching ignores case.
 */
export type RoleTerm = { name: string; alt?: string[] }
export type Role = { id: string; label: string; titles: string[]; terms: RoleTerm[] }

const t = (name: string, ...alt: string[]): RoleTerm => ({ name, alt })

export const ROLES: Role[] = [
  {
    id: 'product-manager',
    label: 'Product Manager',
    titles: ['product manager', 'product owner', 'product lead', 'APM'],
    terms: [
      t('Product roadmap', 'roadmap'),
      t('User research', 'user interviews', 'customer interviews', 'customer research'),
      t('A/B testing', 'A/B tests', 'experimentation', 'experiments'),
      t('SQL'),
      t('Metrics', 'KPIs', 'KPI', 'OKRs', 'north star'),
      t('Prioritization', 'prioritisation', 'prioritized', 'prioritised', 'backlog'),
      t('PRD', 'product requirements', 'user stories', 'specs'),
      t('Go-to-market', 'GTM', 'product launch', 'launched'),
      t('Stakeholder management', 'stakeholders', 'cross-functional'),
      t('Agile', 'Scrum', 'sprint', 'sprints'),
      t('Product analytics', 'Amplitude', 'Mixpanel', 'Google Analytics', 'Power BI', 'Tableau'),
      t('Jira', 'Linear', 'Asana'),
      t('Retention', 'churn', 'activation', 'conversion'),
      t('Pricing', 'monetization', 'monetisation', 'revenue'),
    ],
  },
  {
    id: 'ai-product-manager',
    label: 'AI Product Manager',
    titles: ['ai product manager', 'product manager', 'AI PM'],
    terms: [
      t('LLMs', 'LLM', 'large language model', 'GPT', 'Claude', 'Gemini'),
      t('Generative AI', 'GenAI', 'Gen AI'),
      t('Evals', 'evaluation', 'evaluations'),
      t('RAG', 'retrieval'),
      t('Prompt engineering', 'prompts', 'prompting'),
      t('AI agents', 'agents', 'agentic'),
      t('Product roadmap', 'roadmap'),
      t('Metrics', 'KPIs', 'KPI', 'OKRs'),
      t('A/B testing', 'experimentation', 'experiments'),
      t('User research', 'user interviews', 'customer interviews'),
      t('APIs', 'API'),
      t('SQL', 'Python'),
      t('Guardrails', 'safety', 'hallucination', 'hallucinations'),
      t('Go-to-market', 'GTM', 'launched', 'product launch'),
    ],
  },
  {
    id: 'data-analyst',
    label: 'Data Analyst',
    titles: ['data analyst', 'business intelligence analyst', 'bi analyst', 'analyst'],
    terms: [
      t('SQL', 'PostgreSQL', 'MySQL', 'BigQuery'),
      t('Excel', 'spreadsheets', 'Google Sheets'),
      t('Power BI', 'Tableau', 'Looker'),
      t('Python', 'pandas'),
      t('Dashboards', 'dashboard', 'reporting', 'reports'),
      t('Data visualization', 'data visualisation', 'visualization', 'charts'),
      t('Statistics', 'statistical', 'hypothesis testing', 'regression'),
      t('A/B testing', 'A/B tests', 'experimentation'),
      t('Data cleaning', 'cleaned', 'data quality', 'ETL'),
      t('Metrics', 'KPIs', 'KPI'),
      t('Stakeholders', 'stakeholder management', 'business teams'),
      t('Data modeling', 'data modelling', 'DAX', 'data model'),
    ],
  },
  {
    id: 'data-scientist',
    label: 'Data Scientist',
    titles: ['data scientist', 'machine learning engineer', 'ml engineer', 'applied scientist'],
    terms: [
      t('Python'),
      t('SQL'),
      t('Machine learning', 'ML', 'predictive model', 'models'),
      t('Statistics', 'statistical', 'hypothesis testing'),
      t('A/B testing', 'experimentation', 'experiments', 'causal inference'),
      t('scikit-learn', 'sklearn', 'XGBoost', 'LightGBM'),
      t('Deep learning', 'PyTorch', 'TensorFlow', 'neural network', 'neural networks'),
      t('pandas', 'NumPy'),
      t('Regression', 'classification', 'clustering'),
      t('Feature engineering', 'features'),
      t('Model deployment', 'deployed', 'production', 'MLOps'),
      t('NLP', 'LLMs', 'LLM', 'natural language'),
      t('Forecasting', 'time series'),
      t('Data visualization', 'data visualisation', 'Tableau', 'Power BI', 'Matplotlib'),
    ],
  },
  {
    id: 'business-analyst',
    label: 'Business Analyst',
    titles: ['business analyst', 'product analyst', 'analyst'],
    terms: [
      t('Requirements gathering', 'requirements', 'BRD', 'FRD'),
      t('User stories', 'use cases', 'acceptance criteria'),
      t('SQL'),
      t('Excel', 'spreadsheets'),
      t('Stakeholder management', 'stakeholders'),
      t('Process mapping', 'process improvement', 'process flows', 'BPMN', 'workflows'),
      t('Agile', 'Scrum', 'sprint'),
      t('Jira', 'Confluence'),
      t('Power BI', 'Tableau', 'dashboards', 'dashboard'),
      t('Data analysis', 'analysed', 'analyzed', 'analysis'),
      t('UAT', 'user acceptance testing', 'testing'),
      t('Documentation', 'documented'),
    ],
  },
  {
    id: 'software-engineer',
    label: 'Software Engineer',
    titles: [
      'software engineer',
      'software developer',
      'SDE',
      'developer',
      'backend engineer',
      'frontend engineer',
      'full stack',
    ],
    terms: [
      t(
        'Programming language',
        'Java',
        'Python',
        'C++',
        'JavaScript',
        'TypeScript',
        'Go',
        'Golang',
        'Kotlin',
        'C#',
        'Rust'
      ),
      t('Data structures', 'algorithms', 'DSA'),
      t('System design', 'distributed systems', 'microservices', 'architecture', 'scalable'),
      t('APIs', 'API', 'REST', 'GraphQL', 'gRPC'),
      t('Databases', 'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'),
      t('Cloud', 'AWS', 'GCP', 'Azure'),
      t('Docker', 'Kubernetes', 'containers'),
      t('CI/CD', 'Jenkins', 'GitHub Actions', 'pipelines'),
      t('Git', 'GitHub', 'GitLab', 'code review', 'code reviews'),
      t('Testing', 'unit tests', 'unit testing', 'test coverage', 'TDD'),
      t('Frameworks', 'React', 'Node.js', 'Spring', 'Spring Boot', 'Django', 'Angular', 'Next.js'),
      t('Performance', 'latency', 'optimized', 'optimised', 'throughput'),
    ],
  },
  {
    id: 'ai-engineer',
    label: 'AI Engineer',
    titles: [
      'ai engineer',
      'machine learning engineer',
      'ml engineer',
      'llm engineer',
      'software engineer',
    ],
    terms: [
      t('Python'),
      t('LLMs', 'LLM', 'GPT', 'Claude', 'Gemini', 'OpenAI'),
      t('RAG', 'retrieval', 'vector database', 'vector search', 'embeddings'),
      t('Evals', 'evaluation', 'evaluations'),
      t('Prompt engineering', 'prompts', 'prompting'),
      t('AI agents', 'agents', 'agentic', 'tool calling', 'MCP'),
      t('Fine-tuning', 'fine tuning', 'fine-tuned', 'LoRA'),
      t('APIs', 'API', 'FastAPI', 'REST'),
      t('LangChain', 'LlamaIndex', 'LangGraph'),
      t('PyTorch', 'TensorFlow', 'Hugging Face', 'transformers'),
      t('Cloud', 'AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes'),
      t('Observability', 'monitoring', 'latency', 'cost'),
    ],
  },
  {
    id: 'sales',
    label: 'Sales (SDR / AE)',
    titles: [
      'account executive',
      'sales development',
      'SDR',
      'BDR',
      'business development',
      'sales manager',
      'sales executive',
      'inside sales',
    ],
    terms: [
      t('Quota', 'target', 'targets', 'attainment'),
      t('Pipeline', 'pipeline generation', 'opportunities'),
      t('Prospecting', 'cold calling', 'cold calls', 'outbound', 'cold email'),
      t('CRM', 'Salesforce', 'HubSpot', 'Zoho'),
      t('Lead generation', 'leads', 'lead qualification', 'qualified'),
      t('Closing', 'closed', 'deals', 'won'),
      t('Negotiation', 'negotiated'),
      t('Revenue', 'ARR', 'MRR', 'bookings'),
      t('Demos', 'demo', 'discovery calls', 'discovery'),
      t('B2B', 'SaaS', 'enterprise'),
      t('Account management', 'upsell', 'cross-sell', 'renewals'),
      t('Sales methodology', 'MEDDIC', 'MEDDPICC', 'BANT', 'SPIN'),
    ],
  },
  {
    id: 'marketing-manager',
    label: 'Marketing Manager',
    titles: [
      'marketing manager',
      'digital marketing',
      'growth marketing',
      'product marketing',
      'brand manager',
      'marketing executive',
    ],
    terms: [
      t('Campaigns', 'campaign'),
      t('SEO', 'organic'),
      t(
        'Paid media',
        'Google Ads',
        'Meta Ads',
        'Facebook Ads',
        'PPC',
        'SEM',
        'performance marketing'
      ),
      t('Content marketing', 'content strategy', 'content'),
      t('Social media', 'LinkedIn', 'Instagram'),
      t('Email marketing', 'email campaigns', 'newsletter', 'marketing automation'),
      t('Analytics', 'Google Analytics', 'GA4', 'attribution'),
      t('Lead generation', 'leads', 'MQL', 'MQLs', 'demand generation'),
      t('Conversion', 'CRO', 'conversion rate', 'funnel'),
      t('Budget', 'ROI', 'ROAS', 'CAC'),
      t('Brand', 'branding', 'positioning', 'messaging'),
      t('Go-to-market', 'GTM', 'product launch', 'launch'),
      t('CRM', 'HubSpot', 'Salesforce'),
    ],
  },
  {
    id: 'financial-analyst',
    label: 'Financial Analyst',
    titles: [
      'financial analyst',
      'finance analyst',
      'fp&a',
      'investment analyst',
      'equity research',
      'corporate finance',
    ],
    terms: [
      t('Financial modeling', 'financial modelling', 'financial model', 'financial models'),
      t('Excel', 'VBA', 'spreadsheets'),
      t('Forecasting', 'forecast', 'forecasts'),
      t('Budgeting', 'budget', 'budgets'),
      t('Variance analysis', 'variance'),
      t('Valuation', 'DCF', 'comparable', 'comps'),
      t('Financial statements', 'P&L', 'balance sheet', 'cash flow'),
      t('FP&A', 'financial planning'),
      t('Reporting', 'MIS', 'dashboards', 'Power BI', 'Tableau'),
      t('M&A', 'due diligence', 'mergers'),
      t('SQL', 'Python'),
      t('ERP', 'SAP', 'Oracle', 'Tally', 'NetSuite'),
      t('Credentials', 'CFA', 'CA', 'CPA', 'MBA'),
    ],
  },
  {
    id: 'customer-success-manager',
    label: 'Customer Success Manager',
    titles: ['customer success', 'account manager', 'client success', 'CSM'],
    terms: [
      t('Retention', 'churn', 'renewals', 'renewal'),
      t('Onboarding', 'implementation'),
      t('Upsell', 'expansion', 'cross-sell'),
      t('NRR', 'GRR', 'ARR', 'net revenue retention'),
      t('Customer health', 'health score', 'NPS', 'CSAT'),
      t('QBRs', 'QBR', 'business reviews'),
      t('Account management', 'accounts', 'portfolio'),
      t('CRM', 'Salesforce', 'HubSpot', 'Gainsight'),
      t('Adoption', 'product adoption', 'usage'),
      t('Stakeholder management', 'stakeholders', 'executive'),
      t('Escalations', 'escalation', 'support'),
      t('SaaS', 'B2B'),
    ],
  },
  {
    id: 'strategy-and-operations',
    label: "Strategy & Ops / Founder's Office",
    titles: [
      'strategy',
      'operations',
      "founder's office",
      'founders office',
      'chief of staff',
      'program manager',
      'business operations',
    ],
    terms: [
      t('Strategy', 'strategic'),
      t('SQL', 'Excel', 'spreadsheets'),
      t('Financial modeling', 'financial modelling', 'business case', 'unit economics'),
      t('Dashboards', 'dashboard', 'Power BI', 'Tableau', 'reporting'),
      t('Metrics', 'KPIs', 'KPI', 'OKRs'),
      t('Stakeholder management', 'stakeholders', 'leadership team', 'cross-functional'),
      t('Go-to-market', 'GTM', 'market entry', 'launch'),
      t('Process improvement', 'automation', 'automated', 'streamlined', 'efficiency'),
      t('Market research', 'competitive analysis', 'benchmarking', 'market sizing'),
      t('Program management', 'project management', 'governance'),
      t('P&L', 'revenue', 'margins', 'cost'),
      t('Forecasting', 'planning', 'annual operating plan', 'AOP'),
    ],
  },
  {
    id: 'management-consultant',
    label: 'Management Consultant',
    titles: ['consultant', 'associate', 'business analyst', 'strategy analyst'],
    terms: [
      t('Client', 'clients', 'client-facing', 'engagement', 'engagements'),
      t('Strategy', 'strategic'),
      t('Market sizing', 'market research', 'market entry', 'benchmarking'),
      t('Financial modeling', 'financial modelling', 'business case', 'valuation'),
      t('Due diligence', 'M&A', 'post-merger'),
      t('Excel', 'PowerPoint', 'decks', 'presentations'),
      t('Stakeholder management', 'stakeholders', 'CXO', 'leadership'),
      t('Problem solving', 'structured', 'hypothesis', 'frameworks'),
      t('Cost reduction', 'cost optimization', 'cost optimisation', 'margins', 'savings'),
      t('Process improvement', 'operating model', 'transformation'),
      t('Data analysis', 'analysis', 'SQL', 'Power BI', 'Tableau'),
      t('Proposals', 'RFP', 'RFPs', 'pitch'),
    ],
  },
]

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/**
 * Whole-word match. "C++", "P&L", "A/B" and "CI/CD" need non-letter edges, not \b. Terms of three
 * letters or fewer (Go, CA, ML, R, APM) must match in the same case, or "go-to-market" would count
 * as the Go language.
 */
const has = (text: string, term: string) =>
  new RegExp(`(^|[^A-Za-z0-9])${esc(term)}(?![A-Za-z0-9])`, term.length <= 3 ? '' : 'i').test(text)

export function roleMatch(roleId: string, resumeText: string) {
  const role = ROLES.find((r) => r.id === roleId)
  if (!role) return null
  const text = resumeText.replace(/\s+/g, ' ')
  const matched: string[] = []
  const missing: string[] = []
  for (const term of role.terms) {
    const found = [term.name, ...(term.alt ?? [])].find((x) => has(text, x))
    if (found)
      matched.push(
        found.toLowerCase() === term.name.toLowerCase() ? term.name : `${term.name} (${found})`
      )
    else missing.push(term.name)
  }
  const titleFound = role.titles.some((x) => has(text, x))
  return {
    role,
    matched,
    missing,
    titleFound,
    share: role.terms.length ? matched.length / role.terms.length : 0,
  }
}
