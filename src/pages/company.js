import React from 'react';
import { Docs, Globe, Lock, Quote, Verified } from '@site/src/components/site/icons';
import Layout from '@site/src/components/site/Layout';
import { Actions, BoxLink, Button, Head, PageHero, Section } from '@site/src/components/site/ui';
import { GITHUB } from '@site/src/components/site/links';
import Rows from '@site/src/components/site/Rows';
import styles from './inner.module.css';

const VALUES = [
  [Lock, 'Permission first', 'Nobody, person or agent, should see a document they could not open. We build access control into every query, not around it.'],
  [Quote, 'Show the source', 'An answer is only as good as the evidence behind it. Every passage the gateway returns says where it came from.'],
  [Verified, 'Say what it does', 'We describe how the software behaves, including its limits, so you can decide whether it fits.'],
  [Docs, 'Plain language', 'Product text, documentation and terms are written to be read, not to impress.'],
  [Globe, 'Open interfaces', 'The gateway implements CXI, a vendor-neutral specification for serving context, published under the Apache 2.0 license.'],
];

export default function Company() {
  return (
    <Layout title="Company" description="CXT2 builds Context Gateway: one place for what a company knows, used by its people and their agents, with the same permissions for both." image="img/og/company.jpg">
      <PageHero eyebrow="Company" title="We keep company knowledge in one place, safely."
        lead="CXT2 builds Context Gateway: one place for what a company knows, where people ask their own documents and their agents use the same spaces, with the same permissions and one record of what was asked."
        visual="space" visualAlt="A space in the console: its documents, their sources and who may read each one."
        boxes={<><BoxLink to="/contact" strong sub="Plans, rollouts and licensing">Talk to us</BoxLink><BoxLink to="/products" sub="What Context Gateway does">See the product</BoxLink></>} />

      <Section labelledBy="mission">
        <div className={styles.split}>
          <Head id="mission" eyebrow="Mission" title="The right answer, for the right person, and for the agents working for them." />
          <div className={styles.prose}>
            <p className={styles.lede}>What a company knows is spread over drives, wikis and people's heads. People need to find it and ask about it; more and more, their assistants and agents need it too.</p>
            <p className={styles.lede}>Most teams solve this twice: once for people, and again for every agent they build, each copy deciding access a little differently. We think it belongs in one place that people and agents both ask, that applies the same permissions every time, shows its sources and keeps a record. That is what we build.</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="values">
        <Head id="values" eyebrow="Values" title="How we work." />
        <Rows numbered items={VALUES.map(([, title, text]) => ({ title, text }))} />
      </Section>

      <Section labelledBy="next">
        <Head id="next" title="Get in touch, or look around."
          lead="Read how the gateway works, try it on the Basic plan, or tell us what you need.">
          <Actions>
            <Button to="/contact">Contact</Button>
            <Button to="/products" variant="secondary">Products</Button>
            <Button to="/docs/reference/specification" variant="ghost">Read the CXI specification</Button>
          </Actions>
        </Head>
        <p className={styles.small}>The gateway's repository and issue tracker are on <a href={GITHUB}>GitHub</a>.</p>
      </Section>
    </Layout>
  );
}
