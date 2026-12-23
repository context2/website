import React from 'react';
import Link from '@docusaurus/Link';
import {
  PiArrowsSplit, PiBrain, PiBuildings, PiCloud, PiFingerprint, PiHardDrives, PiListChecks, PiPlugsConnected, PiQuotes, PiShieldCheck,
} from 'react-icons/pi';
import Layout from '@site/src/components/site/Layout';
import { Actions, Button, Card, Check, Container, Head, Section } from '@site/src/components/site/ui';
import HeroVisual from '@site/src/components/site/HeroVisual';
import { AsciiField } from '@site/src/components/Ascii';
import { CONSOLE } from '@site/src/components/site/links';
import { softwareLd } from '@site/src/components/site/structured';
import { plugins } from '@site/src/data/plugins';
import styles from './home.module.css';

const STEPS = [
  ['Put your knowledge in spaces', 'Upload files or connect a source. Each space says who may read it, and documents keep the permissions they had at the source.'],
  ['Give every agent its own token', 'An agent gets a token of its own, and can act for a signed-in person. When it does, it sees only what both of them may read.'],
  ['Ask over MCP, REST or A2A', 'The gateway searches only what the caller may read, checks the result, cites each passage and records the request.'],
];
const CAPABILITIES = [
  [PiFingerprint, 'Permission-aware retrieval', 'Every query is limited to what the caller may read before anything is ranked, so a hidden document never changes a result.', '/docs/core-concepts/identity-and-access'],
  [PiQuotes, 'Cited answers', 'Each passage carries its source, so an agent can quote it and a person can check it.', '/docs/core-concepts/retrieval'],
  [PiShieldCheck, 'Guardrails', 'Secrets are redacted and prompt injection, hidden text and exfiltration links are flagged before content leaves.', '/docs/core-concepts/guardrails'],
  [PiBrain, 'Memory', 'Agents remember what a person tells them, kept for that exact agent and person, and forgotten on request.', '/docs/userguide/memory'],
  [PiListChecks, 'Audit log', 'One record per request, denials included, without content, queries or tokens. The log is hash-chained.', '/docs/administrator/observability'],
  [PiPlugsConnected, 'MCP, REST and A2A', 'One gateway behind every protocol your agents speak, with or without an AI gateway in front.', '/docs/userguide/mcp'],
  [PiArrowsSplit, `${plugins.filter((p) => p.kind === 'connector').length} connectors`, 'Confluence, SharePoint, Google Drive, GitHub, Notion, Slack, Jira and more, plus uploads.', '/marketplace'],
  [PiBuildings, 'Organizations', 'Each team or customer gets its own spaces, tokens, agents, memories and audit records, invisible to the others.', '/docs/administrator/organizations'],
];
const TRUST = [
  ['Access is filtered before ranking', 'Documents a caller may not read are excluded inside the query.'],
  ['Denials look like not found', 'A forbidden space and an unknown one get the same answer.'],
  ['Policy fails closed', 'With a policy engine, an error or a timeout denies.'],
  ['Audit records hold no content', 'They name who asked, what and where, never what was read.'],
];

export default function Home() {
  return (
    <Layout
      title="CXT2: permission-aware context for AI agents"
      description="CXT2 makes Context Gateway: cited, guardrailed answers for AI agents from your own documents, filtered to what each person and agent may read. Managed cloud or self-hosted."
      image="img/og/home.jpg"
      jsonLd={softwareLd}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.backdrop} aria-hidden="true">
          <AsciiField className={styles.field} variant="wave" cols={220} rows={34} fps={10} />
        </div>
        <Container className={styles.heroInner}>
          <Link to="/products" className={styles.pill}>
            <span>Context Gateway</span> Managed cloud or self-hosted
          </Link>
          <h1 id="hero-title" className={styles.title}>Context for AI agents that respects who is asking.</h1>
          <p className={styles.sub}>
            Context Gateway gives your agents cited answers from your own documents, filtered to what each person and agent may read,
            with memory, guardrails and an audit trail built in.
          </p>
          <Actions center>
            <Button href={CONSOLE} size="lg">Start free</Button>
            <Button to="/docs/" variant="secondary" size="lg">Read the docs</Button>
          </Actions>
          <p className={styles.note}>The Basic plan is $0 a month. <Link to="/pricing">See pricing</Link></p>
          <div className={styles.visual}><HeroVisual /></div>
        </Container>
      </section>

      <div className={styles.protocols}>
        <Container>
          <p>Speaks the protocols agents already use</p>
          <ul>
            <li>MCP</li><li>REST + OpenAPI</li><li>A2A</li><li>OAuth for MCP clients</li><li>OpenID Connect</li><li>Open Policy Agent</li>
          </ul>
        </Container>
      </div>

      <Section labelledBy="how">
        <Head id="how" eyebrow="How it works" title="Three steps from your documents to an agent's answer." />
        <ol className={styles.steps}>
          {STEPS.map(([title, text], i) => (
            <li key={title}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="subtle" labelledBy="capabilities">
        <Head id="capabilities" eyebrow="Capabilities" title="Everything an agent needs. Nothing it should not have."
          lead="One gateway between your agents and your knowledge, so every team does not have to rebuild access control, citations and audit." />
        <ul className={styles.grid}>
          {CAPABILITIES.map(([Icon, title, text, to]) => (
            <li key={title}>
              <Card className={styles.tile}>
                <span className={styles.icon}><Icon size={20} aria-hidden="true" /></span>
                <h3><Link to={to} className={styles.cover}>{title}</Link></h3>
                <p>{text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="trust">
        <div className={styles.trust}>
          <Head id="trust" eyebrow="Security" title="Built around who may read what."
            lead="Permissions are part of every query, not a filter applied afterwards. These are the rules the gateway follows.">
            <Actions><Button to="/security" variant="secondary">How security works</Button></Actions>
          </Head>
          <ul className={styles.trustList}>
            {TRUST.map(([title, text]) => (
              <li key={title}><b>{title}</b><span>{text}</span></li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="products">
        <Head id="products" eyebrow="Products" title="Run it our way or yours." center
          lead="The same Context Gateway, as a managed service or on your own infrastructure." />
        <div className={styles.products}>
          <Card className={styles.product}>
            <span className={styles.icon}><PiCloud size={20} aria-hidden="true" /></span>
            <h3>Context Gateway Cloud</h3>
            <p>Sign up, upload documents and connect an agent. We run, update and scale the gateway; you manage spaces, people and tokens in the console.</p>
            <ul className={styles.checks}>
              <Check>Start on the Basic plan at $0</Check>
              <Check>Plans from $49 a month as you grow</Check>
              <Check>Nothing to install</Check>
            </ul>
            <Actions>
              <Button href={CONSOLE}>Start free</Button>
              <Button to="/pricing" variant="ghost">Compare plans</Button>
            </Actions>
          </Card>
          <Card className={styles.product}>
            <span className={styles.icon}><PiHardDrives size={20} aria-hidden="true" /></span>
            <h3>Context Gateway self-hosted</h3>
            <p>Run the gateway with Docker or Kubernetes next to your own PostgreSQL, behind your own single sign-on, with every setting in your hands.</p>
            <ul className={styles.checks}>
              <Check>Your database, your network</Check>
              <Check>Every connector and module</Check>
              <Check>Configured in YAML or the console</Check>
            </ul>
            <Actions>
              <Button to="/docs/installation/overview" variant="secondary">Install guide</Button>
              <Button to="/products#self-hosted" variant="ghost">Learn more</Button>
            </Actions>
          </Card>
        </div>
      </Section>

      <section className={styles.closing} aria-labelledby="closing">
        <Container>
          <h2 id="closing">Give your agents the right context today.</h2>
          <p>Start on the Basic plan, or read how the gateway works first.</p>
          <Actions center>
            <Button href={CONSOLE} size="lg">Start free</Button>
            <Button to="/docs/get-started/quickstart" variant="secondary" size="lg">Quickstart</Button>
          </Actions>
        </Container>
      </section>
    </Layout>
  );
}
