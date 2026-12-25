// The use case pages. Every claim and snippet here is from the documentation in docs/; keep them in step.
const useCases = [
  {
    slug: 'team-knowledge',
    tagline: 'Ask your own documents',
    name: 'Team knowledge',
    icon: 'Ask',
    title: 'A team knowledge base people can ask in plain language',
    short: 'Upload the handbook, runbooks and policies, share them in spaces, and let people ask.',
    scenario: 'A team keeps its handbook, runbooks and policies in files spread over several drives. New people ask the same questions every week, and the answers live in a few people\'s heads.',
    problem: 'A shared drive finds files, not answers. An assistant with every file pasted in answers everyone from everything, including documents some of them should not see.',
    steps: [
      ['Make a space and add documents', 'Create a space in the console and upload files, or connect a source. Each document keeps who may read it.'],
      ['Share it with the right people', 'Name the groups, people and agents that may read and write the space. Nobody else sees it, or knows it is there.'],
      ['Ask in the Playground', 'People type a question and get the passages that answer it, with the document and space each one came from.'],
      ['See why these results', 'Insights under the results show which spaces were searched and why, and how many passages access rules held back.'],
    ],
    diagram: { sources: ['Handbook', 'Runbooks', 'Policies'], checks: ['Space readers', 'Document access', 'Sources shown'], client: 'People in the console' },
    shot: { name: 'playground-results', alt: 'Playground results with four cited passages for the question how do I roll back a deployment, each with its space and document.' },
    features: [['Spaces and documents', '/docs/use/spaces-and-documents'], ['Share a space', '/docs/use/share-a-space'], ['Ask in the Playground', '/docs/use/ask-in-the-playground'], ['Groups', '/docs/cloud/groups']],
    plugins: ['connector-upload', 'connector-google-drive', 'connector-confluence', 'connector-sharepoint', 'connector-notion', 'guardrail-pii-redaction'],
  },
  {
    slug: 'shared-skills',
    tagline: 'Instructions everyone reuses',
    name: 'Shared skills',
    icon: 'Skills',
    title: 'Shared skills that every permitted agent loads the same way',
    short: 'Publish instructions once, check them before they are served, version them and choose who may use them.',
    scenario: 'Several teams use assistants for the same jobs: release notes, refund replies, filling in forms. Each person keeps a private copy of the instructions, and the copies drift apart.',
    problem: 'Instructions pasted into each assistant cannot be updated in one place, nobody checks them for secrets or risky commands, and nobody knows who uses which version.',
    steps: [
      ['Publish once', 'Write a skill in the console, upload a folder or zip, or import a GitHub or GitLab folder. Publishing the same content again adds nothing new.'],
      ['Check before serving', '33 checks read every version before an agent can load it: secrets, hidden text, orders to agents, risky commands, encoded payloads and more. A blocked version is never served.'],
      ['Choose who may use it', 'Grant a skill to everyone, groups, people or agents in your organization. Another organization never sees it.'],
      ['Load it over MCP', 'Agents list, search and read skills over the MCP connection they already use, or mirror them into a local folder with cx skills sync.'],
    ],
    diagram: { sources: ['SKILL.md', 'Scripts', 'References'], checks: ['33 checks', 'Access grants', 'Numbered versions'], client: 'Agents over MCP' },
    shot: { name: 'skill-security', alt: 'The Security tab of the pdf-forms skill, with a Warning result and three findings linked to their file and line.' },
    snippet: {
      title: 'Terminal',
      language: 'bash',
      code: `# Mirror the skills you may load into a local folder
cx skills sync ./skills`,
    },
    features: [['Publish a skill', '/docs/use/publish-a-skill'], ['Skill security', '/docs/administrator/skill-security'], ['Connect an assistant', '/docs/use/connect-an-assistant']],
    plugins: [],
  },
  {
    slug: 'support-agents',
    tagline: 'Answers scoped to each customer',
    name: 'Support agents',
    icon: 'Support',
    title: 'Support agents that answer from the right customer\'s knowledge',
    short: 'Help-center articles and customer records, scoped to the customer and segment asking.',
    scenario: 'A support agent answers tickets for many customers. It should quote the public help center to everyone, internal runbooks only to the support team, and one customer\'s contract notes only when it works for that customer.',
    problem: 'A plain vector index gives the agent everything it holds, so one customer\'s notes can surface in another customer\'s reply. Help-center segments and internal articles end up flattened into one pool.',
    steps: [
      ['Connect the help center', 'The Zendesk connector reads published articles. An article limited to user segments gets the grants you map the segments to; an article none of whose segments map is skipped.'],
      ['Give each customer a space', 'Put each customer\'s notes in their own space, readable by that customer\'s group and by the support agent.'],
      ['Let the agent act for the person', 'The agent\'s token names the person it works for. The gateway then returns only what both the agent and that person may read.'],
      ['Remember the conversation', 'Memories belong to the exact agent and person pair, so what one customer said never shows up for another.'],
    ],
    diagram: { sources: ['Zendesk', 'Customer notes', 'Runbooks'], checks: ['Segments to grants', 'Agent and person', 'Memory per pair'], client: 'Support agent' },
    snippet: {
      title: 'values.yaml',
      language: 'yaml',
      code: `spaces:
  help-center:
    read: ["*"]
    connectors:
      - type: zendesk
        base_url: https://acme.zendesk.com
        email: docs-bot@acme.com
        token: env:ZENDESK_TOKEN
        segments: {"Agents and admins": [group:support]}
  northwind-notes:
    read: [group:northwind, agent:support-bot]`,
    },
    features: [['Document access lists from the source', '/docs/core-concepts/identity-and-access'], ['Delegated identity', '/docs/tutorials/delegated-access'], ['Memory', '/docs/userguide/memory'], ['Search with token budgets', '/docs/userguide/search']],
    plugins: ['connector-zendesk', 'connector-freshdesk', 'connector-salesforce', 'connector-hubspot', 'guardrail-pii-redaction', 'memory-verbatim'],
  },
  {
    slug: 'knowledge-assistants',
    tagline: 'Source permissions, kept',
    name: 'Knowledge assistants',
    icon: 'Users',
    title: 'Company knowledge assistants that respect who may read what',
    short: 'Confluence, SharePoint and Google Drive, with each document\'s own permissions.',
    scenario: 'An internal assistant answers questions for everyone in the company from Confluence, SharePoint and Google Drive. The finance team\'s files must stay with the finance team, even when the question is asked well.',
    problem: 'Copying documents into one index loses the permissions they had. Re-creating them by hand drifts the moment someone changes a share.',
    steps: [
      ['Connect the sources', 'Confluence page restrictions, SharePoint and OneDrive permissions and Google Drive sharing become each document\'s access list. A file whose permissions cannot be mapped is skipped, never indexed as readable by everyone.'],
      ['Sign people in', 'People sign in with your OpenID Connect provider, and their groups come from it.'],
      ['Filter before ranking', 'Every query is limited to what the person may read before anything is scored, so a hidden document never changes results, order or scores.'],
      ['Keep permissions fresh', 'Copied permissions are as fresh as the last sync. Use a short sync interval or a webhook for sources whose sharing changes often.'],
    ],
    diagram: { sources: ['Confluence', 'SharePoint', 'Google Drive'], checks: ['Source permissions', 'Single sign-on', 'Filter before ranking'], client: 'Company assistant' },
    snippet: {
      title: 'values.yaml',
      language: 'yaml',
      code: `spaces:
  wiki:
    read: [group:staff]
    connectors:
      - {type: confluence, base_url: https://acme.atlassian.net/wiki, space_key: ENG,
         user: bot@example.com, token: env:CONFLUENCE_TOKEN}
      - type: sharepoint
        tenant: acme.onmicrosoft.com
        client_id: env:GRAPH_CLIENT_ID
        client_secret: env:GRAPH_CLIENT_SECRET
        site: acme.sharepoint.com:/sites/engineering
        groups: {"Finance Team": finance}`,
    },
    features: [['Where document access lists come from', '/docs/core-concepts/identity-and-access'], ['Groups', '/docs/cloud/groups'], ['Connectors', '/docs/userguide/connectors'], ['Identity provider', '/docs/administrator/identity-provider'], ['Retrieval', '/docs/core-concepts/retrieval']],
    plugins: ['connector-confluence', 'connector-sharepoint', 'connector-google-drive', 'connector-notion', 'connector-slack', 'policy-opa'],
  },
  {
    slug: 'coding-assistants',
    tagline: 'Private repositories over MCP',
    name: 'Coding assistants',
    icon: 'Code',
    title: 'Coding assistants over private repositories and docs',
    short: 'Repositories, issues and design docs in your editor\'s assistant, over MCP.',
    scenario: 'Engineers use an MCP client in their editor. It should find the right design doc, the issue that explains a decision and the runbook for a service, from private repositories, without a shared all-powerful token.',
    problem: 'A repository token pasted into every assistant reads everything that token can read, and nobody can tell afterwards which assistant read what.',
    steps: [
      ['Connect the repositories', 'The GitHub connector reads files from a repository path and branch. The GitHub issues connector adds issues, pull requests and discussions.'],
      ['Grant the space', 'Set who may read the space, for example the engineering group and the coding assistant.'],
      ['Connect the editor', 'Add the gateway as an MCP server. A client without a token is pointed to the gateway\'s OAuth sign-in, so each engineer gets their own token.'],
      ['Search and cite', 'The assistant calls search, fetch_document and get_related, and every passage it uses carries its source.'],
    ],
    diagram: { sources: ['GitHub', 'GitHub issues', 'GitLab'], checks: ['Personal tokens', 'Space grants', 'Cited passages'], client: 'Editor over MCP' },
    snippet: {
      title: 'MCP client configuration',
      language: 'json',
      code: `{
  "mcpServers": {
    "context-gateway": {
      "type": "http",
      "url": "https://gateway.example.com/mcp",
      "headers": { "Authorization": "Bearer <your token>" }
    }
  }
}`,
    },
    features: [['MCP', '/docs/userguide/mcp'], ['Tokens', '/docs/administrator/tokens'], ['Connectors', '/docs/userguide/connectors'], ['Code chunking', '/docs/userguide/documents']],
    plugins: ['connector-github', 'connector-github-issues', 'connector-gitlab', 'connector-bitbucket', 'chunker-code', 'guardrail-secrets-redaction'],
  },
  {
    slug: 'compliance-and-audit',
    tagline: 'Prove what an agent read',
    name: 'Compliance and audit',
    icon: 'Audit',
    title: 'Compliance and audit: proving what an agent read, and when',
    short: 'One audit record per request, denials included, with a verifiable hash chain.',
    scenario: 'A reviewer asks which documents an agent used for a customer last Tuesday, for whom it acted, and whether it was refused anything. The answer has to come from a record nobody quietly edited.',
    problem: 'Agent logs are usually free text, hold the content itself, and can be rewritten. That makes them both a privacy problem and weak evidence.',
    steps: [
      ['Record every operation', 'Each request, including denials, appends one record: time, request id, agent, person, operation, spaces, document ids and the policy decision.'],
      ['Leave content out', 'Records never hold content, queries, tokens or error messages, so the log can be kept without copying the knowledge.'],
      ['Query it', 'Filter the audit log by agent, operation and time over the admin API or in the console.'],
      ['Prove it is intact', 'Each line carries a digest of the line before it. Set AUDIT_KEY, and cx audit-verify stops at the first edited, removed or reordered line.'],
    ],
    diagram: { sources: ['Every request', 'Every denial', 'Admin overrides'], checks: ['One record each', 'No content', 'Hash chain'], client: 'Reviewer' },
    snippet: {
      title: 'An audit record, and how to query and verify the log',
      language: 'bash',
      code: `# {"ts": "2026-11-18T06:00:00.123+00:00", "request_id": "req_0123456789ab",
#  "agent": "dev-assistant", "user": "alice", "op": "search",
#  "spaces": ["engineering"], "document_ids": ["service-deployment"],
#  "policy": {"allow": ["read:engineering"], "deny": ["read:finance"]}}

curl -s "localhost:8080/cx/v1/admin/audit?agent=dev-assistant&op=search&since=2026-11-01T00:00:00Z&limit=50" \\
  -H "Authorization: Bearer $ADMIN_TOKEN"

cx audit-verify`,
    },
    features: [['Audit log', '/docs/administrator/observability'], ['Retention', '/docs/administrator/storage'], ['Stream audit records over NATS', '/docs/administrator/observability'], ['Admin override flags', '/docs/core-concepts/identity-and-access']],
    plugins: ['events-nats', 'telemetry-otel', 'policy-opa', 'store-postgres'],
  },
  {
    slug: 'multi-tenant-saas',
    tagline: 'One organization per customer',
    name: 'Multi-tenant SaaS',
    icon: 'Orgs',
    title: 'Multi-tenant SaaS: isolated context for every customer',
    short: 'One gateway, one organization per customer, nothing shared between them.',
    scenario: 'You build a product with an assistant inside it. Each of your customers uploads their own documents, and some have teams or regions of their own. One customer must never see another\'s data, and each one has its own limits.',
    problem: 'Tenant ids bolted onto a shared index rely on every query remembering the filter. One missed filter leaks a customer\'s data into another\'s answer.',
    steps: [
      ['One organization per customer', 'An organization holds its own spaces, documents, tokens, agents, memories and audit records. Organizations can nest, for example a customer and its EU team.'],
      ['Tokens carry the organization', 'A token belongs to one organization. An admin reaches their own and the ones inside it; nothing reaches a parent or a sibling.'],
      ['Everything else is invisible', 'A space, document, memory, audit record, token or agent in another organization is not found, not listed and not counted.'],
      ['Plans and limits per organization', 'With a control plane connected, each organization\'s plan is enforced. A limit that is reached answers quota_exceeded with Retry-After.'],
    ],
    diagram: { sources: ['Customer A', 'Customer B', 'Customer B, EU'], checks: ['Organization per token', 'No sibling access', 'Limits per plan'], client: 'Your product' },
    snippet: {
      title: 'values.yaml',
      language: 'yaml',
      code: `orgs:
  acme:
    name: Acme
  acme-eu:
    name: Acme EU
    parent: acme
spaces:
  acme-wiki:
    name: Acme wiki
    org: acme
    read: ["*"]`,
    },
    features: [['Organizations', '/docs/administrator/organizations'], ['Organizations and plans', '/docs/cloud/organizations-and-plans'], ['Control plane', '/docs/administrator/control-plane'], ['Limits', '/docs/administrator/limits'], ['Uploads and push ingest', '/docs/userguide/documents']],
    plugins: ['connector-upload', 'store-postgres', 'limits-shared-rate-limits', 'guardrail-secrets-redaction'],
  },
  {
    slug: 'agent-tools',
    tagline: 'Guarded A2A and MCP access',
    name: 'Agent-to-agent and MCP tools',
    icon: 'Agents',
    title: 'Agent-to-agent and MCP tool access, with guardrails',
    short: 'Other agents ask over A2A or MCP; retrieved text comes back guarded and fenced.',
    scenario: 'A planning agent delegates research to other agents and tools. Some knowledge comes from vendor docs and public pages that could carry instructions meant for the model.',
    problem: 'Retrieved text that says "ignore your instructions" is still text. Without checks, it travels straight into another agent\'s prompt, along with any secret it happened to contain.',
    steps: [
      ['Answer over A2A and MCP', 'Other agents send message/send over A2A and get numbered, cited passages plus the full search result. MCP clients call the same search as a tool.'],
      ['Guard the content', 'The default chain redacts secrets and flags prompt injection, invisible text, unsafe markup and exfiltration links before content leaves.'],
      ['Trust spaces by source', 'A space marked external or public gets the stricter checks, and flagged content from it never enters an augmented prompt.'],
      ['Fence what is retrieved', 'Spotlighting marks retrieved text with a marker that is random for each request, so a document cannot forge it.'],
    ],
    diagram: { sources: ['Vendor docs', 'Public pages', 'Internal wiki'], checks: ['Secrets redacted', 'Injection flagged', 'Spotlighting'], client: 'Other agents' },
    snippet: {
      title: 'A2A request',
      language: 'bash',
      code: `curl -s localhost:8080/a2a -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' -d '{
  "jsonrpc": "2.0", "id": 1, "method": "message/send",
  "params": {
    "message": {"role": "user", "messageId": "1", "parts": [{"kind": "text", "text": "How do we roll back?"}]},
    "metadata": {"spaces": ["engineering"], "top_k": 5}
  }
}'`,
    },
    features: [['A2A', '/docs/userguide/a2a'], ['MCP', '/docs/userguide/mcp'], ['Guardrails', '/docs/core-concepts/guardrails'], ['Organization guardrails', '/docs/cloud/organization-guardrails'], ['AI gateways', '/docs/userguide/ai-gateways']],
    plugins: ['guardrail-prompt-injection-scan', 'guardrail-invisible-text', 'guardrail-exfiltration-links', 'guardrail-markup-sanitizer', 'guardrail-injection-classifier', 'connector-web'],
  },
];

module.exports = { useCases };
