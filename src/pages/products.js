import React from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import { Cloud, Server } from '@site/src/components/site/icons';
import Layout from '@site/src/components/site/Layout';
import { Actions, Button, Card, Check, Head, PageHero, Section, Soon } from '@site/src/components/site/ui';
import { CONSOLE, CONTROL } from '@site/src/components/site/links';
import { softwareLd } from '@site/src/components/site/structured';
import styles from './inner.module.css';

const CLOUD = [
  ['Up to 3 organizations, each with its own plan', '/docs/cloud/organizations-and-plans'],
  ['Groups of users, agents and sub-groups for space access', '/docs/cloud/groups'],
  ['Request limits that save by themselves, and a content chain, per organization', '/docs/cloud/organization-guardrails'],
  ['Plan and usage for each organization, as plain figures', '/docs/cloud/plan-and-usage'],
  ['Console pages that update by themselves', '/docs/cloud/live-updates'],
  ['Invite members; only the account owner manages billing', '/docs/cloud/organizations-and-plans'],
  ['Registered agents appear in your account\'s directory', null],
  ['We run, update and scale the gateway', null],
  ['A skills registry on Standard and Ultimate', '/docs/cloud/skills', true],
];
const SELF = [
  'One container image, with Docker, Docker Compose or Kubernetes',
  'PostgreSQL with pgvector as the store: Neon, RDS, Cloud SQL or your own',
  'Single sign-on with your OpenID Connect provider',
  'Every connector, parser and guardrail in the marketplace',
  'Optional Open Policy Agent, NATS events and OpenTelemetry traces',
  'Configured in values.yaml or in the console',
];
const ROWS = [
  ['Who runs the gateway', 'CXT2', 'You'],
  ['Where content is stored', 'The managed service', 'Your PostgreSQL database'],
  ['How people sign in', 'A CXT2 account', 'Your OpenID Connect provider'],
  ['Connectors', 'File uploads on Basic and Standard; every connector on Ultimate', 'Every connector'],
  ['Organizations', 'Up to 3, each with its own plan', 'As many as you configure, nested'],
  ['Groups on space access', 'Your organization\'s groups, users and agents, or Everyone, picked from lists', 'Picked from lists, or typed as grants'],
  ['Guardrails', 'Request limits and a content chain per organization, within the plan; secret masking always on', 'One gateway-wide chain you configure'],
  ['Skills registry', 'Standard and Ultimate; Ultimate adds intelligent features. Not on Basic', 'On by default', true],
  ['Modules and plugins', 'Chosen and installed by us', 'Installed by you, from the console or the image'],
  ['Intelligence features', 'Included on Ultimate', 'Optional, configured by you'],
  ['Limits', 'Set by your plan', 'Set by you'],
  ['Updates', 'Applied by us', 'Applied by you, from the release notes'],
  ['MCP, REST and A2A', 'Yes', 'Yes'],
  ['Permissions, guardrails, memory and audit', 'Yes', 'Yes'],
  ['Price', 'From $0 a month', 'Contact us'],
];
const RUN = `docker run -d --name contextgw -p 8080:8080 \\
  -e DB_DSN='postgresql://contextgw:***@db.example.com:5432/contextgw' \\
  -v data:/data \\
  ghcr.io/context2/cxt2/gateway:latest`;

export default function Products() {
  return (
    <Layout title="Products" description="Context Gateway Cloud, managed by CXT2, and Context Gateway self-hosted, on your own infrastructure. Compare what each includes." image="img/og/products.jpg" jsonLd={softwareLd}>
      <PageHero eyebrow="Products" title="Context Gateway, run the way you need it."
        lead="One gateway between your agents and your knowledge. Use it as a managed service, or run the same software yourself." />

      <Section id="cloud" labelledBy="cloud-title">
        <div className={styles.split}>
          <div>
            <span className={styles.badge}><Cloud size={16} /> Managed</span>
            <Head id="cloud-title" title="Context Gateway Cloud"
              lead="The quickest way to give agents permission-aware context. Nothing to install: sign up, add documents and connect an agent over MCP or REST." />
            <Actions>
              <Button href={CONSOLE}>Start free</Button>
              <Button to="/pricing" variant="secondary">See plans</Button>
            </Actions>
            <p className={styles.small}>The console is at <a href={CONSOLE}>console.cxt2.xyz</a>; billing and your account are at <a href={CONTROL}>control.cxt2.xyz</a>.</p>
          </div>
          <Card>
            <h3 className={styles.cardTitle}>What you get</h3>
            <ul className={styles.checks}>{CLOUD.map(([c, to, soon]) => <Check key={c}>{to ? <Link to={to}>{c}</Link> : c}{soon && <> <Soon /></>}</Check>)}</ul>
          </Card>
        </div>
      </Section>

      <Section id="self-hosted" tone="subtle" labelledBy="self-title">
        <div className={styles.split}>
          <div>
            <span className={styles.badge}><Server size={16} /> Your infrastructure</span>
            <Head id="self-title" title="Context Gateway self-hosted"
              lead="Run the gateway next to your data, behind your own sign-in, with every setting in your hands. The same API and the same documentation as the cloud." />
            <Actions>
              <Button to="/docs/installation/overview">Install guide</Button>
              <Button to="/contact" variant="secondary">Talk to us about licensing</Button>
            </Actions>
          </div>
          <Card>
            <h3 className={styles.cardTitle}>What you run</h3>
            <ul className={styles.checks}>{SELF.map((c) => <Check key={c}>{c}</Check>)}</ul>
          </Card>
        </div>
        <div className={styles.code}>
          <CodeBlock language="bash" title="Run the gateway">{RUN}</CodeBlock>
          <p className={styles.small}>Then open <code>http://localhost:8080/console</code>. See the <Link to="/docs/get-started/quickstart">quickstart</Link> for the full steps.</p>
        </div>
      </Section>

      <Section labelledBy="compare">
        <Head id="compare" eyebrow="Compare" title="Cloud or self-hosted?"
          lead="Both run the same gateway. The difference is who operates it and where your content lives." />
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className="sr-only">Context Gateway Cloud compared with self-hosted</caption>
            <thead><tr><th scope="col"><span className="sr-only">Feature</span></th><th scope="col">Cloud</th><th scope="col">Self-hosted</th></tr></thead>
            <tbody>
              {ROWS.map(([label, cloud, self, soon]) => (
                <tr key={label}><th scope="row">{label}{soon && <> <Soon /></>}</th><td>{cloud}</td><td>{self}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </Layout>
  );
}
