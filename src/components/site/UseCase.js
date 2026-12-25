import React from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Layout from './Layout';
import { BoxLink, Container, Head, PageHero, Section } from './ui';
import { caseShots } from './UseCaseGrid';
import UseCaseGrid from './UseCaseGrid';
import Shot from './Shot';
import FlowDiagram from './FlowDiagram';
import Streaks from './Streaks';
import PluginIcon from '@site/src/components/PluginIcon';
import { ArrowRight } from './icons';
import { CONSOLE } from './links';
import { useCases } from '@site/src/data/useCases';
import { plugins } from '@site/src/data/plugins';
import styles from './UseCase.module.css';

const url = 'https://contextgw.cxt2.xyz';
const BACK = {"space": "The console showing a space with its documents and who may read each one.", "skills": "The Skills page: skills in use against the plan, and each skill with its scan result and version.", "playground-window": "The Playground with results for a question.", "traces-window": "Traces: requests with a timeline of their steps.", "audit": "The audit log with a chart of requests and a table of who asked what.", "overview": "The console Overview with one box to search or ask, recent items and spaces."};

// One use case: the scenario, the problem, the steps with a diagram, the configuration, what it uses, and the way in.
export default function UseCase({ slug }) {
  const u = useCases.find((c) => c.slug === slug);
  const hero = caseShots[u.slug] || ['space', ''];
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
      <PageHero eyebrow={`Use case: ${u.name}`} title={u.title} lead={u.scenario}
        visual={hero[2] === hero[0] ? 'overview' : hero[2]} visualAlt={BACK[hero[2]] || ''} overlay={hero[0]} overlayAlt={hero[1]}
        boxes={<><BoxLink href={CONSOLE} strong sub="Hosted. Basic is $0 a month.">Start free</BoxLink><BoxLink to={u.features[0][1]} sub={u.features[0][0]}>Read the docs</BoxLink></>} />

      <Section labelledBy="problem">
        <div className={styles.problem}>
          <p className={styles.kicker} id="problem">The problem</p>
          <p className={styles.problemText}>{u.problem}</p>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="how">
        <Head id="how" eyebrow="How Context Gateway solves it" title="Step by step." />
        <div className={styles.flow}><FlowDiagram diagram={u.diagram} /></div>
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
            {u.shot && <Shot name={u.shot.name} alt={u.shot.alt} />}
            {u.snippet && <div className={styles.code}><CodeBlock language={u.snippet.language} title={u.snippet.title}>{u.snippet.code}</CodeBlock></div>}
          </div>
        </div>
      </Section>

      <Section labelledBy="uses">
        <div className={styles.uses}>
          <div>
            <Head id="uses" eyebrow="What it uses" title="Features" />
            <ul className={styles.features}>
              {u.features.map(([label, to]) => (
                <li key={label}><Link to={to}>{label}<ArrowRight size={16} /></Link></li>
              ))}
            </ul>
          </div>
          {used.length === 0 && <Shot name={hero[2]} alt={BACK[hero[2]] || ''} />}
          {used.length > 0 && <div>
            <Head id="plugins" eyebrow="For self-hosted gateways" title="Plugins" />
            <ul className={styles.plugins}>
              {used.map((p) => (
                <li key={p.slug}><Link to={`/marketplace/${p.slug}`}><PluginIcon name={p.name} kind={p.kind} size={20} /><span><b>{p.title}</b><small>{p.kindTitle}</small></span></Link></li>
              ))}
            </ul>
          </div>}
        </div>
      </Section>

      <section className={styles.cta} aria-labelledby="cta">
        <Streaks variant="closing" />
        <Container className={styles.ctaInner}>
          <div><h2 id="cta">Try it with your own documents.</h2><p>Basic is $0 a month. Create a space, upload files, invite your team and connect an agent.</p></div>
          <div className={styles.ctaBoxes}>
            <BoxLink href={CONSOLE} strong sub="Hosted by us">Start free</BoxLink>
            <BoxLink to="/docs/get-started/quickstart" sub="Run it yourself">Quickstart</BoxLink>
          </div>
        </Container>
      </section>

      <Section labelledBy="more">
        <Head id="more" title="More use cases" />
        <UseCaseGrid exclude={u.slug} />
      </Section>
    </Layout>
  );
}
