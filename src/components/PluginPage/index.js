import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@site/src/components/site/Layout';
import { Container } from '@site/src/components/site/ui';
import CodeBlock from '@theme/CodeBlock';
import PluginIcon from '@site/src/components/PluginIcon';
import connectors from '@site/src/data/connectors';
import styles from './styles.module.css';

// Text with env:NAME secrets set as code
const rich = (t) => (typeof t === 'string' ? t.split(/(env:[A-Z0-9_]+)/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part)) : t);

// A connector's settings as the Add connector form asks for them: required ones first, then the optional ones, commented out
function formYaml({ name, form }) {
  const line = (f) => `    ${f.key}: ${f.kind === 'secret' ? `env:${f.key.toUpperCase()}` : f.placeholder || (f.kind === 'flag' ? 'true' : f.kind === 'list' ? '[]' : '...')}`;
  const required = form.fields.filter((f) => !f.optional).map(line);
  const optional = form.fields.filter((f) => f.optional).map((f) => `#${line(f).slice(1)}`);
  return ['connectors:', `  - type: ${name}`, ...required, ...optional].join('\n');
}

export default function PluginPage({ plugin }) {
  const connector = plugin.kind === 'connector' ? connectors.find((c) => c.icon === plugin.name) : null;
  const setup = plugin.plain ? null : connector ? connector.yaml : plugin.form ? formYaml(plugin) : plugin.setup;
  const tabs = ['Overview', ...(setup ? ['Configuration'] : []), ...(plugin.module ? ['Install'] : [])];
  const [tab, setTab] = useState('Overview');
  const facts = [
    ['Type', plugin.kindTitle], ['Category', plugin.category], ['Availability', plugin.module ? 'Optional add-on' : 'Built in'],
    ...(connector?.permissions ? [['Permissions', connector.permissions]] : []),
  ];
  return (
    <Layout title={plugin.title} description={plugin.description}>
      <Container>
      <div className={styles.page}>
        <div>
          <nav className={styles.crumbs} aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/marketplace">Marketplace</Link></nav>
          <div className={styles.head}><PluginIcon name={plugin.name} kind={plugin.kind} size={48} /><h1>{plugin.title}</h1></div>
          <div className={styles.tabs} role="tablist">
            {tabs.map((t) => <button key={t} type="button" role="tab" aria-selected={t === tab} onClick={() => setTab(t)}>{t}</button>)}
          </div>
          {tab === 'Overview' && (
            <>
              <p className={styles.lead}>{rich(plugin.summary || plugin.description)}</p>
              {plugin.about && <><h2>What it does</h2><p>{rich(plugin.about)}</p></>}
              {connector && <><h2>What it reads</h2><p>{rich(connector.reads)}</p></>}
              {!connector && plugin.form && <><h2>What it reads</h2><p>{rich(plugin.form.description)}</p></>}
              {plugin.bestFor && <><h2>Best for</h2><p>{rich(plugin.bestFor)}</p></>}
            </>
          )}
          {tab === 'Configuration' && <><p>Set it in <code>values.yaml</code>:</p><CodeBlock language="yaml">{setup}</CodeBlock></>}
          {tab === 'Install' && (
            <>
              <p>This plugin is an optional add-on for self-hosted gateways. On the hosted service we choose and run plugins for you.</p>
              <p>See <Link to="/docs/installation/optional-modules">optional add-ons</Link> for how to add it to your gateway.</p>
            </>
          )}
        </div>
        <aside className={styles.side}>
          <h3>Related documentation</h3>
          <Link className={styles.tag} to={plugin.docs[1]}>{plugin.docs[0]}</Link>
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </aside>
      </div>
      </Container>
    </Layout>
  );
}
