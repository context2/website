import React from 'react';
import Layout from '@site/src/components/site/Layout';
import { BoxLink, Head, PageHero, Section } from '@site/src/components/site/ui';
import { ADVISORY, GITHUB, ISSUES } from '@site/src/components/site/links';
import styles from './inner.module.css';


export default function Contact() {
  return (
    <Layout title="Contact" description="How to reach CXT2: GitHub, the issue tracker and private security reports." image="img/og/default.jpg">
      <PageHero eyebrow="Contact" title="Talk to us."
        lead="Questions about Context Gateway, the hosted plans, a rollout for your team or self-hosted licensing are welcome."
        visual="overview" visualAlt="The console Overview with one box to search or ask, recent items and spaces." overlay="groups" overlayAlt="The Groups page in the console, with each group's members and spaces."
        boxes={<><BoxLink href={ISSUES} strong sub="Bugs and feature requests">Open an issue</BoxLink><BoxLink href={ADVISORY} sub="Privately, never in public">Report a vulnerability</BoxLink><BoxLink href={GITHUB} sub="Repositories and releases">GitHub</BoxLink></>} />

      <Section labelledBy="direct" flush>
        <div className={styles.split}>
          <Head id="direct" title="Sales, support and licensing" lead="For a direct conversation about plans, self-hosted licensing or support." />
          <div>
            <dl className={styles.facts}>
              <div><dt>Sales and licensing</dt><dd><a href="mailto:sales@cxt2.xyz">sales@cxt2.xyz</a></dd></div>
              <div><dt>Support</dt><dd><a href="mailto:support@cxt2.xyz">support@cxt2.xyz</a></dd></div>
              <div><dt>Legal and privacy</dt><dd><a href="mailto:legal@cxt2.xyz">legal@cxt2.xyz</a></dd></div>
            </dl>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
