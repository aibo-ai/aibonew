// How each section heading is laid out, per page, as set in the design:
// "c" centred, "l" left, "s" split (statement left, supporting text right),
// "s-top" split with both sides top-aligned. Keys are section heading ids;
// "faq" and "quote" switch those blocks to their centred versions.
// Anything not listed falls back to a left heading.
const PILLAR_A = { 'h-why': 'c', 'h-audit': 's', 'h-stack': 'l', 'h-approach': 's-top', 'h-process': 'c', 'h-deliv': 'l', 'h-out': 'c', quote: 'c' };
const PILLAR_B = { 'h-why': 'l', 'h-audit': 's', 'h-stack': 'c', 'h-approach': 's-top', 'h-process': 'l', 'h-deliv': 'c', 'h-out': 'l', faq: 'c' };
const CLUSTER_A = { 'h-work': 'c', 'h-frame': 'l', 'h-extra': 's', 'h-rel': 'c' };
const CLUSTER_B = { 'h-work': 'l', 'h-frame': 'c', 'h-extra': 'c', 'h-rel': 'l' };

export const HEADINGS = {
  // Pillars
  geo: PILLAR_A,
  seo: PILLAR_A,
  'ai-automations': PILLAR_A,
  aeo: PILLAR_B,
  'content-marketing': PILLAR_B,
  'full-stack': PILLAR_B,

  // Clusters
  'llmo-company': { 'h-problem': 'l', 'h-work': 'c', 'h-frame': 'l', 'h-rel': 'c' },
  'perplexity-gemini-chatgpt-optimization': CLUSTER_B,
  'zero-click-search-synthetic-traffic': CLUSTER_A,
  'reddit-community-seeding': CLUSTER_A,
  'quora-content-seeding': CLUSTER_A,
  'wikipedia-page-creation': { 'h-frame': 'l', 'h-extra': 'c', 'h-rel': 'l' },
  'llm-bot-compliance-llms-txt': { ...CLUSTER_B, faq: 'c' },
  'semantic-faq-knowledge-graph-schema': { 'h-frame': 'l', 'h-rel': 'c' },
  'topical-authority-entity-seo': { ...CLUSTER_B, faq: 'c' },
  'programmatic-seo-engine': CLUSTER_A,
  'ai-agent-optimization': CLUSTER_A,
  'data-driven-inbound-original-research': CLUSTER_A,
  'multi-channel-b2b-saas-growth-loops': { 'h-frame': 'c', 'h-rel': 'l', faq: 'c' },
  'aiaa-operational-auditing': CLUSTER_A,
  'agentic-workflow-consulting': CLUSTER_A,
  'n8n-automation-services': CLUSTER_A,
  'ai-native-generative-ui-development': CLUSTER_A,
  'enterprise-rag-vector-database-architecture': CLUSTER_B,
  'ai-solutions-integrator-operations': CLUSTER_A,
  'fractional-ai-engineering-cto': CLUSTER_B,

  // Company pages
  about: { 'h-numbers': 'c', 'h-founders': 's' },
  contact: { 'h-reach': 'c' },
  'case-studies': { 'h-work': 'l' },
  'case-study': { 'h-results': 'c', 'h-ch': 's-top', 'h-did': 'l', 'h-outc': 'c' },
  blogs: { 'h-posts': 'l' },
};
