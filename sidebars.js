// One sidebar, grouped by area; only the area you are reading is open. Page ids, and so URLs, are unchanged.
const group = (label, items, extra = {}) => ({ type: 'category', label, collapsed: true, items, ...extra });
const landing = (label, description, slug) => ({ type: 'generated-index', title: label, description, slug });
const area = (label, description, slug, items) => group(label, items, { link: landing(label, description, slug) });

module.exports = {
  docs: [
  'introduction',
  area('Use Context Gateway', 'Step-by-step guides for everyone who uses the console: spaces, questions, sharing, skills and assistants.', '/use', [
    'use/find-your-way', 'use/spaces-and-documents', 'use/search-in-the-playground', 'use/share-a-space',
    'use/publish-a-skill', 'use/connect-an-assistant', 'use/see-what-was-asked', 'use/profile-and-organizations',
    'use/limits-and-plans',
  ]),
  area('Get started', 'Run the gateway, create a space and connect your first agent.', '/get-started', [
    'get-started/quickstart', 'get-started/first-space', 'get-started/connect-an-agent',
  ]),
  area('Core concepts', 'Spaces, skills, organizations and how the gateway decides what each caller sees.', '/concepts', [
    'core-concepts/concepts', 'core-concepts/architecture', 'core-concepts/identity-and-access',
    'core-concepts/retrieval', 'core-concepts/guardrails', 'key-features/features',
  ]),
  area('User guide', 'Fill spaces, search them, publish skills and connect clients.', '/guides', [
    group('Knowledge', ['userguide/spaces', 'userguide/connectors', 'userguide/documents', 'userguide/tables', 'userguide/versions']),
    group('Retrieval', ['userguide/search', 'userguide/playground', 'userguide/augment', 'userguide/memory']),
    'userguide/skills',
    group('Connect', ['userguide/mcp', 'userguide/rest', 'userguide/a2a', 'userguide/ai-gateways']),
  ]),
  area('Cloud', 'Organizations, plans, billing, groups and guardrails on Context Gateway Cloud.', '/cloud', [
    'cloud/organizations-and-plans', 'cloud/billing', 'cloud/plan-and-usage', 'cloud/groups',
    'cloud/organization-guardrails', 'cloud/live-updates',
  ]),
  area('Administrator', 'Run the gateway for your organization.', '/operate', [
    'administrator/console', 'administrator/tokens', 'administrator/identity-provider', 'administrator/policy',
    'administrator/guardrails', 'administrator/skill-security', 'administrator/limits', 'administrator/storage',
    'administrator/intelligence', 'administrator/organizations', 'administrator/control-plane', 'administrator/observability',
  ]),
  area('Installation', 'Self-host with Docker Compose or Kubernetes, or run from source.', '/install', [
    'installation/overview', 'installation/from-source', 'installation/docker-compose',
    'installation/kubernetes', 'installation/kubernetes-traefik', 'installation/optional-modules',
  ]),
  area('Developers', 'Write plugins and modules, or implement the standard.', '/build', [
    'developers/contributing', 'developers/development', 'developers/plugins', 'developers/modules', 'developers/conformance',
  ]),
  area('Reference', 'Every option, command and endpoint.', '/reference', [
    'reference/configuration', 'reference/cli', 'reference/rest-api', 'reference/environment',
    'reference/flags-and-errors', 'reference/specification',
  ]),
  area('Tutorials', 'End-to-end walk-throughs for common setups.', '/tutorials', [
    'tutorials/guard-llm-traffic', 'tutorials/delegated-access', 'tutorials/agent-memory',
  ]),
  'faq',
  'troubleshooting',
  'releases',
  ],
};
