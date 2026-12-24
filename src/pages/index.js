import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@site/src/components/site/Layout';
import { Actions, Button, Container, Head, Section } from '@site/src/components/site/ui';
import HeroDemo from '@site/src/components/site/HeroDemo';
import Marquee, { connectorCount } from '@site/src/components/site/Marquee';
import Bento from '@site/src/components/site/Bento';
import HowItWorks from '@site/src/components/site/HowItWorks';
import CodeTabs from '@site/src/components/site/CodeTabs';
import UseCaseList from '@site/src/components/site/UseCaseList';
import WhatsNew from '@site/src/components/site/WhatsNew';
import Guardrails from '@site/src/components/site/Guardrails';
import { Cloud, Server } from '@site/src/components/site/icons';
import { CONSOLE } from '@site/src/components/site/links';
import { softwareLd } from '@site/src/components/site/structured';
import styles from './home.module.css';

const CODE = [
  {
    label: 'MCP', file: 'mcp.json', language: 'json',
    code: `{
  "mcpServers": {
    "context-gateway": {
      "type": "http",
      "url": "https://gateway.example.com/mcp",
      "headers": { "Authorization": "Bearer <your token>" }
    }
  }
}`,
    note: 'Tools include search, fetch_document, get_related, remember and recall. A client without a token is sent to the gateway\'s OAuth sign-in.',
  },
  {
    label: 'REST', file: 'POST /cx/v1/search', language: 'bash',
    code: `curl -s https://gateway.example.com/cx/v1/search \\
  -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \\
  -d '{"query": "how do I roll back a deployment?", "spaces": ["engineering"],
       "top_k": 5, "token_budget": 2000}'`,
    note: 'Each result has its chunk, document and space ids, the content, a score, the source metadata, highlights and guardrail flags.',
  },
  {
    label: 'A2A', file: 'POST /a2a', language: 'bash',
    code: `curl -s https://gateway.example.com/a2a -H "Authorization: Bearer $TOKEN" \\
  -H 'content-type: application/json' -d '{
  "jsonrpc": "2.0", "id": 1, "method": "message/send",
  "params": {"message": {"role": "user", "messageId": "1",
    "parts": [{"kind": "text", "text": "How do we roll back?"}]}}
}'`,
    note: 'The reply has two parts: numbered, cited passages as text, and the full search result as data.',
  },
  {
    label: 'Memory', file: 'POST /cx/v1/memories', language: 'bash',
    code: `curl -s https://gateway.example.com/cx/v1/memories -H "Authorization: Bearer $TOKEN" \\
  -H 'content-type: application/json' -d '{"messages": "I deploy with canary releases"}'

curl -s "https://gateway.example.com/cx/v1/memories?query=deploy&top_k=5" \\
  -H "Authorization: Bearer $TOKEN"`,
    note: 'A memory belongs to the exact agent and person in the token. Another person, or another agent, sees nothing.',
  },
];

export default function Home() {
  return (
    <Layout description="CXT2 makes Context Gateway: cited, guardrailed answers and security-scanned skills for AI agents, filtered to what each person and agent may read. Managed cloud or self-hosted." image="img/og/home.jpg" jsonLd={softwareLd}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Container className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Link to="/changelog" className={styles.pill}><span>New in 0.15</span> Skills registry with built-in security scanning <i aria-hidden="true">→</i></Link>
            <h1 id="hero-title" className={styles.title}>Context for AI agents that <em className={styles.grad}>respects who is asking.</em></h1>
            <p className={styles.sub}>
              Context Gateway sits between your agents and your knowledge. It answers with cited passages and serves your
              organization's scanned skills, filtered to what each agent and the person it works for may read, with an audit line for every request.
            </p>
            <Actions center>
              <Button href={CONSOLE} size="lg">Start free</Button>
              <Button to="/docs/get-started/quickstart" variant="secondary" size="lg">Quickstart</Button>
            </Actions>
            <dl className={styles.facts}>
              <div><dt>Protocols</dt><dd>MCP, REST, A2A</dd></div>
              <div><dt>Connectors</dt><dd>{connectorCount} and uploads</dd></div>
              <div><dt>Runs</dt><dd>Cloud or self-hosted</dd></div>
            </dl>
          </div>
          <div className={styles.demo}><HeroDemo /></div>
        </Container>
      </section>

      <section className={styles.stats} aria-label="At a glance">
        <Container>
          <dl>
            <div><dt>{connectorCount}+</dt><dd>connectors for the sources you already use</dd></div>
            <div><dt>3</dt><dd>protocols on one gateway: MCP, REST and A2A</dd></div>
            <div><dt>0</dt><dd>unreadable documents that can change a result</dd></div>
            <div><dt>1</dt><dd>hash-chained audit line for every request</dd></div>
          </dl>
        </Container>
      </section>

      <section className={styles.marquee} aria-labelledby="sources">
        <Container>
          <h2 id="sources" className={styles.marqueeTitle}>
            <b>Bring the sources you already have.</b> Confluence, SharePoint, Google Drive and Zendesk keep their own permissions.
          </h2>
        </Container>
        <Marquee />
      </section>

      <Section labelledBy="new">
        <WhatsNew />
      </Section>

      <Section labelledBy="what">
        <div className={styles.split}>
          <Head id="what" eyebrow="What it does" title="One gateway for permissions, citations, guardrails and audit." />
          <p className={styles.aside}>Without it, every agent team rebuilds the same pieces, and each copy decides access a little differently. The gateway does it once, the same way for every agent and protocol.</p>
        </div>
        <Bento />
      </Section>

      <Section tone="dark" labelledBy="rails">
        <Head id="rails" eyebrow="Guardrails" title="What a document says never becomes an order to your agent."
          lead="Documents are untrusted input. Every passage is checked on the way out, so a leaked key, a planted instruction or a data-stealing link stops at the gateway." />
        <Guardrails />
      </Section>

      <Section tone="subtle" labelledBy="how">
        <Head id="how" eyebrow="How a request works" title="Six checks between a question and an answer." />
        <HowItWorks />
      </Section>

      <Section labelledBy="code">
        <div className={styles.codeSplit}>
          <div>
            <Head id="code" eyebrow="For developers" title="Connect an agent in a few lines."
              lead="Point an MCP client at /mcp, call REST at /cx/v1 with OpenAPI 3.1, or let other agents ask over A2A. Same token, same rules." />
            <ul className={styles.endpoints}>
              <li><code>/mcp</code><span>Streamable HTTP, tools, resources and a cited_answer prompt</span></li>
              <li><code>/cx/v1</code><span>Search, augment, documents, memories, admin</span></li>
              <li><code>/a2a</code><span>JSON-RPC message/send, with an agent card</span></li>
            </ul>
            <Actions><Button to="/docs/reference/rest-api" variant="secondary">API reference</Button></Actions>
          </div>
          <CodeTabs tabs={CODE} />
        </div>
      </Section>

      <Section tone="subtle" labelledBy="cases">
        <div className={styles.split}>
          <Head id="cases" eyebrow="Use cases" title="Built for agents that read private knowledge." />
          <p className={styles.aside}><Link to="/use-cases">All use cases</Link>, each with the configuration it needs.</p>
        </div>
        <UseCaseList />
      </Section>

      <Section labelledBy="deploy">
        <Head id="deploy" eyebrow="Deploy" title="Run it our way or yours." />
        <div className={styles.deploy}>
          <div className={styles.option}>
            <span className={styles.badge}><Cloud size={14} /> Context Gateway Cloud</span>
            <h3>Sign up, add documents, connect an agent.</h3>
            <p>We run, update and scale the gateway. You manage spaces, people and tokens in the console. Basic is $0; Standard is $49 and Ultimate $399 a month per organization.</p>
            <Actions><Button href={CONSOLE}>Start free</Button><Button to="/pricing" variant="ghost">Pricing</Button></Actions>
          </div>
          <div className={styles.option}>
            <span className={styles.badge}><Server size={14} /> Self-hosted</span>
            <h3>One container next to your PostgreSQL.</h3>
            <pre className={styles.terminal}><code><span>$</span> docker run -d -p 8080:8080 \{'\n'}    -e DB_DSN=postgresql://… \{'\n'}    ghcr.io/context2/cxt2/gateway:latest</code></pre>
            <Actions><Button to="/docs/installation/overview" variant="secondary">Install guide</Button><Button to="/products#self-hosted" variant="ghost">Compare</Button></Actions>
          </div>
        </div>
      </Section>

      <section className={styles.closing} aria-labelledby="closing">
        <Container className={styles.closingInner}>
          <div>
            <h2 id="closing">Give your agents the right context.</h2>
            <p>Start on Basic at no cost, or read the quickstart and run it yourself.</p>
          </div>
          <Actions>
            <Button href={CONSOLE} size="lg">Start free</Button>
            <Button to="/docs/" variant="secondary" size="lg">Read the docs</Button>
          </Actions>
        </Container>
      </section>
    </Layout>
  );
}
