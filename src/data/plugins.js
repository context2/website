// One description of every plugin for the hub and its pages.
const catalog = require('./catalog.json');

const CATEGORIES = {
  Platform: ['store', 'events'],
  Connectors: ['connector'],
  Processing: ['parser', 'chunker', 'contextualizer', 'summarizer', 'extractor'],
  Guardrails: ['guardrail', 'policy', 'limits'],
  Models: ['embedder', 'reranker', 'tokenizer', 'rewriter', 'memory', 'analyzer'],
  Extensions: ['telemetry', 'quality', 'conformance'],
};
const SPELLING = {
  llm: 'LLM', pii: 'PII', onnx: 'ONNX', csv: 'CSV', pdf: 'PDF', docx: 'DOCX', html: 'HTML', json: 'JSON', opa: 'OPA',
  nats: 'NATS', sqlite: 'SQLite', postgres: 'PostgreSQL', github: 'GitHub', gitlab: 'GitLab',
  openai: 'OpenAI', otel: 'OpenTelemetry', tiktoken: 'tiktoken', sharepoint: 'SharePoint',
  s3: 'S3', google: 'Google', drive: 'Drive', jira: 'Jira',
  clickup: 'ClickUp', hubspot: 'HubSpot', onedrive: 'OneDrive', youtrack: 'YouTrack', testrail: 'TestRail', xenforo: 'XenForo',
};
const title = (name) => name.split('-').map((word, i) => SPELLING[word] || (i ? word : word.replace(/^\w/, (c) => c.toUpperCase()))).join(' ');
const category = (kind) => Object.keys(CATEGORIES).find((c) => CATEGORIES[c].includes(kind)) || 'Extensions';
const DOCS = {
  Platform: ['Storage', '/docs/administrator/storage'], Connectors: ['Connector guide', '/docs/userguide/connectors'],
  Processing: ['Documents', '/docs/userguide/documents'], Guardrails: ['Guardrails', '/docs/administrator/guardrails'],
  Models: ['Retrieval', '/docs/core-concepts/retrieval'], Extensions: ['Observability', '/docs/administrator/observability'],
};
const ORDER = Object.values(CATEGORIES).flat();
// Customer-facing words for plugins whose names or notes would name a vendor, a library or a model: what they do, not what they use
const PLAIN = {
  'store-postgres': { title: 'PostgreSQL', description: 'Content, grants, versions, keyword search and vectors in one database.', summary: 'One database holds content, grants, versions, keyword search and the vectors. Required.', about: 'Every passage is stored once and shared by the versions that hold it, with its grants in an indexed table that every read filters on, so access is decided inside the query.' },
  'parser-docling': { title: 'Layout-aware documents', description: 'PDF and Office files with their layout, inside the gateway.', summary: 'Reads PDF, Word and other Office files with their layout.', about: 'Headings, tables and reading order survive in the indexed text.', bestFor: 'PDFs, contracts, reports and Office documents.' },
  'parser-docling-serve': { title: 'Layout-aware documents, remote', description: 'Layout, tables and text recognition as a separate service.', summary: 'The same layout-aware reading, run as its own service next to the gateway.', about: 'Keeps heavy document processing out of the gateway itself.' },
  'guardrail-presidio-pii': { title: 'Sensitive-data detection', description: 'Finds and removes names, addresses and other personal data.', summary: 'Finds personal data that patterns miss, such as names and addresses, then redacts it.', about: 'Recognises personal data from context, not only from patterns.', bestFor: 'Regulated data and stricter privacy requirements.' },
  'guardrail-injection-classifier': { description: 'Flags prompt injection with a small classifier on the gateway.', about: 'Scores each passage in overlapping windows. It flags and never blocks, because every detector can be evaded.' },
  'guardrail-safety-classifier': { description: 'Flags harmful content with a safety classifier you host.', summary: 'Flags harmful content with a safety classifier served by you.', about: 'Asks your own safety service whether a text is safe.' },
  'embedder-sentence-transformers': { title: 'Local embeddings', description: 'Embeds text on the gateway for vector and hybrid search.', summary: 'Embeddings computed on the gateway for vector and hybrid search.', about: 'Search understands meaning as well as keywords, and no outside service is called.', bestFor: 'Semantic search without sending data to a third party.' },
  'embedder-onnx': { title: 'Compact embeddings', description: 'Small, fast embeddings on the CPU. The default.' },
  'embedder-openai': { title: 'Remote embeddings', description: 'Embeddings from a compatible service you choose.' },
  'reranker-onnx': { title: 'Compact reranking', description: 'Reorders results by relevance, small and fast on the CPU.' },
  'conformance-conformance-kit': { description: 'The CXI conformance checks for a context provider.' },
  'tokenizer-tiktoken': { title: 'Exact token counting', description: 'Counts tokens exactly, so budgets are precise.', summary: 'Counts tokens exactly, so token budgets are precise.', about: 'A response never exceeds its token budget.', bestFor: 'Tight context windows.' },
};

const plugins = [...catalog.parts]
  .sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind))
  .map((p) => ({ ...p, title: title(p.name), category: category(p.kind), kindTitle: title(p.kind), slug: `${p.kind}-${p.name}`, docs: DOCS[category(p.kind)] }))
  .map((p) => ({ ...p, ...PLAIN[p.slug], plain: PLAIN[p.slug] }));

module.exports = { plugins, categories: Object.keys(CATEGORIES), modules: catalog.modules };
