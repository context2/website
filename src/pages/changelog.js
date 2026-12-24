import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import Layout from '@site/src/components/site/Layout';
import { Button, PageHero, Section } from '@site/src/components/site/ui';
import styles from './changelog.module.css';

const KINDS = ['Added', 'Changed', 'Fixed', 'Removed', 'Deprecated', 'Security'];
const STEP = 20;
const day = (iso) => (iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '');

export default function Changelog() {
  const { releases } = usePluginData('changelog');
  const [shown, setShown] = useState(STEP);
  return (
    <Layout title="Changelog" description="Every Context Gateway release, newest first, with what was added, changed and fixed." image="img/og/default.jpg">
      <PageHero eyebrow="Changelog" title="What is new in Context Gateway."
        lead="Every release, newest first. The full notes, with every endpoint and setting, are in the documentation.">
        {releases[0] && (
          <dl className={styles.latest}>
            <div><dt>Latest version</dt><dd>{releases[0].version}</dd></div>
            <div><dt>Released</dt><dd><time dateTime={releases[0].date}>{day(releases[0].date)}</time></dd></div>
            <div><dt>Releases</dt><dd>{releases.length}</dd></div>
          </dl>
        )}
        <div className={styles.actions}><Button to="/docs/releases" variant="secondary">Full release notes</Button></div>
      </PageHero>
      <Section labelledBy="releases">
        <h2 id="releases" className="sr-only">Releases</h2>
        {releases.length === 0 ? (
          <p>The release notes are in the <Link to="/docs/releases">documentation</Link>.</p>
        ) : (
          <>
            <ol className={styles.list}>
              {releases.slice(0, shown).map((r) => (
                <li key={r.version} className={styles.release}>
                  <div className={styles.meta}>
                    <time dateTime={r.date}>{day(r.date)}</time>
                  </div>
                  <div className={styles.body}>
                    <h3><Link to={r.link || `/docs/releases#${r.anchor}`}>Version {r.version}</Link></h3>
                    <ul className={styles.kinds}>
                      {KINDS.filter((k) => r.counts[k]).map((k) => <li key={k} data-kind={k}>{r.counts[k]} {k.toLowerCase()}</li>)}
                    </ul>
                    {r.highlights.length > 0 && <ul className={styles.highlights}>{r.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
                  </div>
                </li>
              ))}
            </ol>
            {shown < releases.length && (
              <div className={styles.more}>
                <button type="button" onClick={() => setShown(shown + STEP)}>Show older releases</button>
              </div>
            )}
          </>
        )}
      </Section>
    </Layout>
  );
}
