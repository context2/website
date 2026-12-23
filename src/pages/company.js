import React from 'react';
import { PiEye, PiHandshake, PiLockKey, PiQuotes, PiTextAa } from 'react-icons/pi';
import Layout from '@site/src/components/site/Layout';
import { Actions, Button, Card, Head, PageHero, Section } from '@site/src/components/site/ui';
import { GITHUB } from '@site/src/components/site/links';
import styles from './inner.module.css';

const VALUES = [
  [PiLockKey, 'Permission first', 'An agent should never see a document its person could not open. We build access control into every query, not around it.'],
  [PiQuotes, 'Show the source', 'An answer is only as good as the evidence behind it. Every passage the gateway returns says where it came from.'],
  [PiEye, 'Say what it does', 'We describe how the software behaves, including its limits, so you can decide whether it fits.'],
  [PiTextAa, 'Plain language', 'Product text, documentation and terms are written to be read, not to impress.'],
  [PiHandshake, 'Open interfaces', 'The gateway implements CXI, a vendor-neutral specification for serving context, published under the Apache 2.0 license.'],
];

export default function Company() {
  return (
    <Layout title="Company" description="CXT2 builds Context Gateway, so AI agents can use an organization's knowledge without seeing more than they should." image="img/og/company.jpg">
      <PageHero eyebrow="Company" title="We make knowledge safe for agents to use."
        lead="CXT2 builds Context Gateway, the layer between AI agents and an organization's documents that decides what each agent may read, and proves it afterwards." />

      <Section labelledBy="mission">
        <div className={styles.split}>
          <Head id="mission" eyebrow="Mission" title="The right context, for the right agent, for the right person." />
          <div className={styles.prose}>
            <p className={styles.lede}>Agents are only useful when they can read what a team knows. They are only safe when they read nothing more than the person they work for could.</p>
            <p className={styles.lede}>Most teams solve this again for every agent they build. We think it belongs in one place: a gateway that every agent asks, that applies the same permissions every time, cites its sources and keeps a record. That is what we build.</p>
          </div>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="values">
        <Head id="values" eyebrow="Values" title="How we work." />
        <ul className={styles.cards}>
          {VALUES.map(([Icon, title, text]) => (
            <li key={title}>
              <Card>
                <span className={styles.icon}><Icon size={20} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Card>
            </li>
          ))}
        </ul>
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
