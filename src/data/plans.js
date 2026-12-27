// The Cloud plans, as the control plane's catalog (contextgw-control, src/cp/catalog.py) defines them by default. Keep the two in step.
const plans = [
  {
    id: 'free', name: 'Basic', price: 0, per1k: 0, description: 'Try it on your own.',
    limits: { orgs: 3, spaces: 1, tokens: 3, documents: 200, requests_per_minute: 30, searches_per_day: 200, context_tokens_per_day: 50000, intelligence_calls_per_day: 50, skills: 10, skill_bytes: 50000000 },
    features: { intelligence: false, memory: true, skills: true, connectors: 'uploads' },
  },
  {
    id: 'basic', name: 'Standard', price: 49, per1k: 0, description: 'For small teams.',
    limits: { orgs: 3, spaces: 3, tokens: 10, documents: 2000, requests_per_minute: 60, searches_per_day: 2000, context_tokens_per_day: 500000, intelligence_calls_per_day: 500, skills: 50, skill_bytes: 200000000 },
    features: { intelligence: true, memory: true, skills: true, connectors: 'uploads' },
  },
  {
    id: 'pro', name: 'Ultimate', price: 399, per1k: 20, description: 'For teams in production.',
    limits: { orgs: 3, spaces: 50, tokens: 200, documents: 100000, requests_per_minute: 600, searches_per_day: 100000, context_tokens_per_day: 20000000, intelligence_calls_per_day: 5000, skills: 500, skill_bytes: 2000000000 },
    features: { intelligence: true, memory: true, skills: true, connectors: 'all' },
  },
];

// What a customer reads for each limit, as on the console and in the mails
const limitNames = {
  orgs: 'Organizations', spaces: 'Spaces', tokens: 'Access tokens', documents: 'Documents',
  searches_per_day: 'Searches a day', requests_per_minute: 'Requests a minute',
  context_tokens_per_day: 'Context tokens a day', intelligence_calls_per_day: 'Intelligence calls a day',
  skills: 'Skills', skill_bytes: 'Skill storage',
};
const limitOrder = ['spaces', 'documents', 'searches_per_day', 'context_tokens_per_day', 'requests_per_minute', 'tokens', 'skills', 'skill_bytes', 'intelligence_calls_per_day'];

const intelligenceFeatures = [
  'Context discovery', 'Document classification', 'Retrieval scoring', 'Agent routing', 'Source routing',
  'Query rewrite', 'Rerank', 'Query intent', 'Memory curation', 'Personalization',
];
// The skills registry's extras: every plan has the last three, and only Ultimate has the security review
const skillFeatures = ['Skill security review', 'Skill suggestions', 'Skill health check', 'Description helper'];

module.exports = { plans, limitNames, limitOrder, intelligenceFeatures, skillFeatures };
