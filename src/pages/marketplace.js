import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@site/src/components/site/Layout';
import { BoxLink, Container, PageHero } from '@site/src/components/site/ui';
import PluginIcon from '@site/src/components/PluginIcon';
import { categories, plugins } from '@site/src/data/plugins';
import styles from './marketplace.module.css';

const SOURCES = [['core', 'Built in'], ['module', 'Optional add-on']];

export default function Hub() {
  const [query, setQuery] = useState('');
  // Filters start open on wide screens and folded on phones
  const [wide, setWide] = useState(true);
  useEffect(() => { setWide(window.matchMedia('(min-width: 801px)').matches); }, []);
  const [picked, setPicked] = useState([]);
  const [source, setSource] = useState([]);
  const flip = (list, set, value) => set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  const text = query.trim().toLowerCase();
  const shown = plugins.filter((p) => (!picked.length || picked.includes(p.category))
    && (!source.length || source.includes(p.module ? 'module' : 'core'))
    && `${p.title} ${p.name} ${p.kind} ${p.description}`.toLowerCase().includes(text));
  const box = (label, checked, onChange, count) => (
    <label key={label}><input type="checkbox" checked={checked} onChange={onChange} /><span>{label}</span><small>{count}</small></label>
  );
  return (
    <Layout title="Marketplace" description="Every store, connector, parser, guardrail and model Context Gateway can run.">
      <PageHero eyebrow="Marketplace" title="Connectors, parsers and guardrails."
        lead={`${plugins.length} plugins a self-hosted gateway can run: stores, connectors, parsers, guardrails and more. On the hosted service we choose and run them for you.`}
        aside={<dl className={styles.counts}>{categories.map((c) => <div key={c}><dt>{c}</dt><dd>{plugins.filter((p) => p.category === c).length}</dd></div>)}</dl>}
        boxes={<><BoxLink to="/docs/installation/optional-modules" strong sub="Add them to your own gateway">Optional add-ons</BoxLink><BoxLink to="/docs/developers/plugins" sub="Connectors, parsers, guardrails">Write your own plugin</BoxLink></>} />
      <Container>
      <div className={styles.page}>
        <aside className={styles.filters} aria-label="Filters">
          <details className={styles.details} open={wide}>
            <summary>Filters</summary>
          <h2>Functionality</h2>
          {categories.map((c) => box(c, picked.includes(c), () => flip(picked, setPicked, c), plugins.filter((p) => p.category === c).length))}
          <h2>Availability</h2>
          {SOURCES.map(([id, label]) => box(label, source.includes(id), () => flip(source, setSource, id), plugins.filter((p) => (p.module ? 'module' : 'core') === id).length))}
          </details>
        </aside>
        <section>
          <input className={styles.search} type="search" placeholder="Filter results" aria-label="Filter results" value={query} onChange={(e) => setQuery(e.target.value)} />
          <ul className={styles.grid}>
            {shown.map((p) => (
              <li key={p.slug} className="cx-card">
                <PluginIcon name={p.name} kind={p.kind} size={36} />
                <h3><Link to={`/marketplace/${p.slug}`}>{p.title}</Link></h3>
                <p>{p.description}</p>
                <span>{p.module ? 'Optional add-on' : 'Built in'}</span>
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p>Nothing matches those filters.</p>}
        </section>
      </div>
      </Container>
    </Layout>
  );
}
