/**
 * Internal linking map (SEO PRD, R2 and R4).
 *
 * - CASE_LINKS: the descriptive anchor text used whenever a case study is
 *   linked from elsewhere on the site.
 * - PAGE_PROOF: service pages that show a "Results" block linking to the
 *   matching case studies, plus optional further reading.
 * - BLOG_RELATED: the "Related service" links at the end of each blog post.
 *
 * Paths are site paths. Blog keys are the canonical (renamed) slugs.
 */

export const CASE_LINKS = {
  'tms-software-seo-domain-authority': {
    kicker: 'Logistics SaaS · SEO & Digital PR',
    text: "How we doubled a TMS platform's domain authority in 9 months",
  },
  'payroll-technology-eor-community-strategy': {
    kicker: 'Payroll & HR Tech · Community strategy',
    text: 'How we mapped 100+ communities for a payroll tech company moving upmarket',
  },
  'consumer-healthcare-gamified-wound-care-app': {
    kicker: 'Consumer Healthcare · Full stack',
    text: "How we built a gamified kids' wound-care app without an 18-month ML build",
  },
  'fmcg-nlp-social-listening-sentiment': {
    kicker: 'FMCG · NLP & automation',
    text: 'How we track sentiment on 500K+ daily mentions for an FMCG leader',
  },
};

export const PAGE_PROOF = {
  '/solutions/seo': { cases: ['tms-software-seo-domain-authority'] },
  '/solutions/seo/topical-authority-entity-seo': { cases: ['tms-software-seo-domain-authority'] },
  '/solutions/geo/reddit-community-seeding': { cases: ['payroll-technology-eor-community-strategy'] },
  '/solutions/geo/quora-content-seeding': { cases: ['payroll-technology-eor-community-strategy'] },
  '/solutions/content-marketing': {
    cases: ['payroll-technology-eor-community-strategy'],
    reading: [{ to: '/blog/how-brands-are-really-using-ai-creative', text: 'How brands are really using AI creative in 2026' }],
  },
  '/solutions/full-stack': {
    cases: ['consumer-healthcare-gamified-wound-care-app'],
    reading: [{ to: '/solutions/full-stack/fractional-ai-engineering-cto', text: 'Fractional AI engineering and CTO services' }],
  },
  '/solutions/full-stack/ai-native-generative-ui-development': { cases: ['consumer-healthcare-gamified-wound-care-app'] },
  '/solutions/ai-automations': { cases: ['fmcg-nlp-social-listening-sentiment'] },
  '/solutions/full-stack/enterprise-rag-vector-database-architecture': { cases: ['fmcg-nlp-social-listening-sentiment'] },
  '/solutions/geo': {
    reading: [{ to: '/solutions/seo/ai-agent-optimization', text: 'AI agent optimization: get your site ready for browsing bots' }],
  },
};

export const BLOG_RELATED = {
  'why-most-ai-mvps-never-leave-the-demo': [
    { to: '/solutions/full-stack/fractional-ai-engineering-cto', text: 'Fractional AI engineering and CTO services' },
  ],
  'hire-full-stack-development-company-questions': [
    { to: '/solutions/full-stack/fractional-ai-engineering-cto', text: 'Fractional AI engineering and CTO services' },
  ],
  'full-stack-development-ai-products-2026': [
    { to: '/solutions/full-stack/ai-native-generative-ui-development', text: 'AI-native and generative UI development' },
  ],
  'advanced-json-ld-schema-markup': [
    { to: '/solutions/aeo/llm-bot-compliance-llms-txt', text: 'LLM bot compliance and llms.txt setup' },
  ],
  'faq-pages-dead-structured-answers': [
    { to: '/solutions/aeo/semantic-faq-knowledge-graph-schema', text: 'Semantic FAQ and knowledge graph schema' },
  ],
  'topical-authority-replacing-keywords': [
    { to: '/solutions/seo/programmatic-seo-engine', text: 'Programmatic SEO engine development' },
  ],
  'five-ai-engines-same-question': [
    { to: '/solutions/seo/ai-agent-optimization', text: 'AI agent optimization and MCP server setup' },
    { to: '/solutions/geo/wikipedia-page-creation', text: 'Wikipedia page creation for AI citations' },
  ],
  'the-zero-click-search': [
    { to: '/solutions/geo/zero-click-search-synthetic-traffic', text: 'Zero-click search and synthetic traffic strategy' },
    { to: '/solutions/geo/wikipedia-page-creation', text: 'Wikipedia page creation for AI citations' },
  ],
  'anchor-text-engineering-structuring-high-da-backlinks-without-triggering-algorithmic-penalties': [
    { to: '/solutions/content-marketing/data-driven-inbound-original-research', text: 'Original research that earns links and AI citations' },
  ],
  'ai-native-agency-vs-traditional-marketing-agency': [
    { to: '/solutions/geo/llmo-company', text: 'LLM optimization services' },
    { to: '/blog/how-brands-are-really-using-ai-creative', text: 'How brands are really using AI creative' },
  ],
  'how-brands-are-really-using-ai-creative': [
    { to: '/solutions/content-marketing/multi-channel-b2b-saas-growth-loops', text: 'Multi-channel B2B SaaS growth loops' },
  ],
  'ai-powered-personalisation-d2c-india-cac': [
    { to: '/solutions/content-marketing/multi-channel-b2b-saas-growth-loops', text: 'Growth loops that lower CAC every cycle' },
  ],
  'ai-agents-vs-hiring': [
    { to: '/solutions/ai-automations/agentic-workflow-consulting', text: 'Agentic workflow and multi-agent consulting' },
  ],
  'ai-powered-digital-marketing-indian-smes': [
    { to: '/solutions/ai-automations/aiaa-operational-auditing', text: 'AI operations audit: find where automation pays first' },
  ],
  'pinterest-geo-visual-search-ai-discovery': [
    { to: '/solutions/geo/perplexity-gemini-chatgpt-optimization', text: 'Perplexity, Gemini and ChatGPT optimization' },
  ],
  'website-speed-architecture-seo-ai-ranking-factor': [
    { to: '/solutions/seo/ai-agent-optimization', text: 'AI agent optimization and machine-readable site architecture' },
  ],
};
