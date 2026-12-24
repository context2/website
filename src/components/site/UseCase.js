import React from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Layout from './Layout';
import { Actions, Button, Container, Head, Section, Soon } from './ui';
import UseCaseList from './UseCaseList';
import PluginIcon from '@site/src/components/PluginIcon';
import { Agents, ArrowRight, Docs, Guardrails } from './icons';
import * as Icons from './icons';
import { CONSOLE } from './links';
import { useCases } from '@site/src/data/useCases';
import { plugins } from '@site/src/data/plugins';
import styles from './UseCase.module.css';

const url = 'https://contextgw.cxt2.xyz';

function Diagram({ diagram }) {
  return (
    <div className={styles.diagram} role="img" aria-label={`${diagram.sources.join(', ')} flow into Context Gateway, which applies ${diagram.checks.join(', ')}, and answers ${diagram.client}.`}>
      <div className={styles.col}>
        <p className={styles.colLabel}>Sources</p>
        {diagram.sources.map((s, i) => <span key={s} className={`${styles.box} cx-reveal`} style={{ '--i': i }}><Docs size={14} />{s}</span>)}
      </div>
      <span className={styles.beam} aria-hidden="true" />
      <div className={`${styles.col} ${styles.gate}`}>
        <p className={styles.colLabel}>Context Gateway</p>
        {diagram.checks.map((c, i) => <span key={c} className={`${styles.check} cx-reveal`} style={{ '--i': i + 1 }}><Guardrails size={14} />{c}</span>)}
      </div>
      <span className={styles.beam} aria-hidden="true" />
      <div className={styles.col}>
        <p className={styles.colLabel}>Client</p>
        <span className={`${styles.box} ${styles.client} cx-reveal`} style={{ '--i': 4 }}><Agents size={14} />{diagram.client}</span>
      </div>
    </div>
  );
}

// One use case: the scenario, the problem, the steps with a diagram, the configuration, what it uses, and the way in.
export default function UseCase({ slug }) {
  const u = useCases.find((c) => c.slug === slug);
  const Icon = Icons[u.icon];
  const used = u.plugins.map((s) => plugins.find((p) => p.slug === s)).filter(Boolean);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'TechArticle', headline: u.title, description: u.short, url: `${url}/use-cases/${u.slug}`, publisher: { '@type': 'Organization', name: 'CXT2', url }, about: { '@type': 'SoftwareApplication', name: 'Context Gateway' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Use cases', item: `${url}/use-cases` },
        { '@type': 'ListItem', position: 2, name: u.title, item: `${url}/use-cases/${u.slug}` },
      ] },
    ],
  };
  return (
    <Layout title={u.name} description={`${u.short} ${u.problem}`} jsonLd={ld}>
      <header className={styles.hero}>
        <Container>
          <nav className={styles.crumbs} aria-label="Breadcrumb"><Link to="/use-cases">Use cases</Link><span aria-hidden="true">/</span></nav>
          <span className={styles.icon}><Icon size={22} /></span>
          {u.coming && <p className={styles.soonLine}><Soon version={u.coming} /> Planned for Context Gateway {u.coming}. Not available yet.</p>}
          <h1 className={styles.title}>{u.title}</h1>
          <p className={styles.scenario}>{u.scenario}</p>
          <Actions>
            <Button href={CONSOLE}>Start free</Button>
            <Button to={u.features[0][1]} variant="secondary">Read the docs</Button>
          </Actions>
        </Container>
      </header>

      <Section labelledBy="problem">
        <div className={styles.problem}>
          <p className={styles.kicker} id="problem">The problem</p>
          <p className={styles.problemText}>{u.problem}</p>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="how">
        <Head id="how" eyebrow="How Context Gateway solves it" title="Step by step." />
        <div className={styles.solve}>
          <ol className={styles.steps}>
            {u.steps.map(([title, text], i) => (
              <li key={title} className="cx-reveal" style={{ '--i': i }}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
          <div className={styles.side}>
            <Diagram diagram={u.diagram} />
            <div className={styles.code}><CodeBlock language={u.snippet.language} title={u.snippet.title}>{u.snippet.code}</CodeBlock></div>
          </div>
        </div>
      </Section>

      <Section labelledBy="uses">
        <div className={styles.uses}>
          <div>
            <Head id="uses" eyebrow="What it uses" title="Features" />
            <ul className={styles.features}>
              {u.features.map(([label, to]) => (
                <li key={label}><Link to={to}>{label}<ArrowRight size={14} /></Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.pluginsTitle}>Plugins</h3>
            <ul className={styles.plugins}>
              {used.map((p) => (
                <li key={p.slug}><Link to={`/marketplace/${p.slug}`}><PluginIcon name={p.name} kind={p.kind} size={20} /><span><b>{p.title}</b><small>{p.kindTitle}</small></span></Link></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <section className={styles.cta} aria-labelledby="cta">
        <Container className={styles.ctaInner}>
          <div><h2 id="cta">{u.coming ? 'Start with Context Gateway today.' : 'Try it with your own documents.'}</h2><p>{u.coming ? `Skills arrive in ${u.coming} on Standard and Ultimate. Spaces, groups and MCP work now.` : 'Basic is $0. Upload files, issue a token and connect an agent.'}</p></div>
          <Actions><Button href={CONSOLE} size="lg">Start free</Button><Button to="/docs/get-started/quickstart" variant="secondary" size="lg">Quickstart</Button></Actions>
        </Container>
      </section>

      <Section labelledBy="more">
        <Head id="more" title="More use cases" />
        <UseCaseList exclude={u.slug} />
      </Section>
    </Layout>
  );
}
