import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@site/src/components/site/Layout';
import Feature from '@site/src/components/site/Feature';
import List from '@site/src/components/site/List';
import CodeTabs from '@site/src/components/site/CodeTabs';
import { Actions, BoxLink, Button, CommandBox, Head, PageHero, Section } from '@site/src/components/site/ui';
import { Code, Docs, Network, Server, Skills, Terminal } from '@site/src/components/site/icons';
import { CONSOLE } from '@site/src/components/site/links';
import { softwareLd } from '@site/src/components/site/structured';
import inner from './inner.module.css';
import styles from './developers.module.css';

const ENDPOINTS = [
  ['/mcp', 'Streamable HTTP with tools, resources and prompts: search, fetch_document, remember, recall, the skill tools and a cited answer prompt.'],
  ['/cx/v1', 'REST with an OpenAPI 3.1 description: search, augment, documents, memories, skills and administration.'],
  ['/a2a', 'JSON-RPC message/send with an agent card, so another agent can ask in plain language.'],
];

const TOOLS = [
  ['list_skills, search_skills', 'Find the skills the caller may load.'],
  ['get_skill, read_skill_file', 'Read a skill and the files it refers to.'],
  ['use_skill prompt, skill:// resources', 'Load a skill straight into a conversation.'],
];

const CODE = [
  {
    label: 'MCP', file: 'mcp.json', language: 'json',
    code: `{
  "mcpServers": {
    "context-gateway": {
      "type": "http",
      "url": "https://gateway.example.com/mcp",
      "headers": { "Authorization": "Bearer <your key>" }
    }
  }
}`,
    note: 'Every client sends its key in an Authorization header. A client that cannot send a header cannot connect.',
  },
  {
    label: 'Search', file: 'POST /cx/v1/search', language: 'bash',
    code: `curl -s https://gateway.example.com/cx/v1/search \\
  -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \\
  -d '{"query": "how do I roll back a deployment?",
       "spaces": ["engineering"], "top_k": 5, "token_budget": 2000}'`,
    note: 'Results are filtered to what the caller may read before they are ranked.',
  },
  {
    label: 'Memory', file: 'POST /cx/v1/memories', language: 'bash',
    code: `curl -s https://gateway.example.com/cx/v1/memories -H "Authorization: Bearer $KEY" \\
  -H 'content-type: application/json' -d '{"messages": "I deploy with canary releases"}'

curl -s "https://gateway.example.com/cx/v1/memories?query=deploy&top_k=5" \\
  -H "Authorization: Bearer $KEY"`,
    note: 'A memory belongs to the exact agent and person in the key. Nobody else sees it.',
  },
  {
    label: 'Skills', file: 'MCP tools', language: 'text',
    code: `# Connect once over MCP. The greeting lists the skills this caller may load:
#   pdf-forms: Fill PDF forms from structured data.
#   release-notes: Write release notes from merged changes.
# Before a task a skill covers, the agent loads it:
get_skill       name="pdf-forms"          # the instructions and file list
read_skill_file name="pdf-forms" path="scripts/fill.py"`,
    note: 'No install and no files on the computer. Clients that ignore the greeting can call list_skills or search_skills; a skill published later appears after the next reconnect.',
  },
];

const DOCS = [
  [Docs, 'Quickstart', 'Run the gateway, create a space and connect an agent.', '/docs/get-started/quickstart'],
  [Code, 'REST API', 'Every endpoint, with requests and responses.', '/docs/reference/rest-api'],
  [Terminal, 'Command line', 'The cx tool for self-hosted operators: serve, check, reindex and more.', '/docs/reference/cli'],
  [Network, 'CXI specification', 'The open specification the gateway implements, under Apache 2.0.', '/docs/reference/specification'],
  [Server, 'Install', 'Docker, Docker Compose, Kubernetes or from source.', '/docs/installation/overview'],
  [Skills, 'Plugins', 'Write a connector, parser or guardrail of your own.', '/docs/developers/plugins'],
];

export default function Developers() {
  return (
    <Layout title="Developers" description="Connect agents to Context Gateway over MCP, REST and A2A, load shared skills, keep memory per person, and self-host the gateway." image="img/og/default.jpg" jsonLd={softwareLd}>
      <PageHero eyebrow="Developers" title="Give your agents the same knowledge your people use."
        lead="One gateway, three protocols, one set of permissions. Your agents search the same spaces people search in the console, load the skills your organization publishes, and every call is in the audit log."
        visual="audit" visualAlt="The audit log: requests over the last day as a chart, and a table of who asked what."
        overlay="connect" overlayAlt="The Connect page: name the agent and choose its access."
        boxes={<><CommandBox command="docker run -p 8080:8080 ghcr.io/context2/cxt2/gateway:latest" label="Copy the docker command" /><BoxLink to="/docs/get-started/connect-an-agent" strong sub="Key, client, first answer">Connect an agent</BoxLink><BoxLink href={CONSOLE} sub="Hosted. Basic is $0 a month.">Start free</BoxLink></>} />

      <Section labelledBy="endpoints-title" flush>
        <div className={styles.endpoints}>
          <div>
            <Head id="endpoints-title" eyebrow="Protocols" title="MCP, REST and A2A, with the same key and the same rules." />
            <ul className={styles.list}>
              {ENDPOINTS.map(([path, text]) => <li key={path}><code>{path}</code><span>{text}</span></li>)}
            </ul>
          </div>
          <CodeTabs tabs={CODE} />
        </div>
      </Section>

      <Feature id="connect" eyebrow="Connect" title="Three steps from key to first answer."
        shot="connect" alt="The Connect page, step one: name the agent and choose its access, from read only to everything short of admin."
        lead="In the console, create a key and choose its access, pick a client, then copy a setup with the key filled in. Check the connection and try a prompt without leaving the page.">
        <List items={[
          ['Access presets.', 'Read only, read and write, builder or everything short of admin, with groups, expiry and limits under More options.'],
          ['Acting for a person.', 'Pick the user an agent acts for; it then sees only what both may read.'],
          ['Keys in a header.', 'Every client sends its key in an Authorization: Bearer header. Clients that cannot send a header, such as the Claude.ai and Claude Desktop custom connectors, cannot connect.'],
        ]} />
      </Feature>

      <Section id="skills" labelledBy="skills-title">
        <div className={styles.endpoints}>
          <div>
            <Head id="skills-title" eyebrow="Skills registry" title="Load your organization's skills over the connection you already have."
              lead="Skills follow the Agent Skills format: a folder with a SKILL.md, published once in the console. Agents find and load them over the MCP connection they already use, with nothing to install and no files on the computer." />
            <Actions><Button to="/products#skills" variant="secondary">How the registry works</Button></Actions>
          </div>
          <ul className={styles.tools}>
            {TOOLS.map(([name, text]) => <li key={name}><code>{name}</code><span>{text}</span></li>)}
          </ul>
        </div>
      </Section>

      <Feature id="agents" reverse eyebrow="Observe" title="See what your agents did."
        shot="traces-row" alt="A trace with a timeline of its steps, from the access check to the guardrail check."
        lead="Every call is in the audit log without its content, and each request opens as a trace with a timeline of its steps.">
        <List items={[
          ['Agents page.', 'Each agent with its permissions, requests today and what it remembers.'],
          ['Audit log.', 'Filter by who, operation, space and document, and export.'],
          ['OpenTelemetry.', 'Self-hosted, send traces to your own collector.'],
        ]} />
      </Feature>

      <Section labelledBy="docs-title">
        <Head id="docs-title" eyebrow="Documentation" title="Where to go next." />
        <div className={styles.docs}>{DOCS.map(([, title, text, to]) => <BoxLink key={title} to={to} sub={text}>{title}</BoxLink>)}</div>
      </Section>
    </Layout>
  );
}
