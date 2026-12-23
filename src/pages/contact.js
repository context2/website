import React from 'react';
import { PiBug, PiGithubLogo, PiShieldWarning } from 'react-icons/pi';
import Layout from '@site/src/components/site/Layout';
import { Card, Fill, Head, PageHero, Section } from '@site/src/components/site/ui';
import { ADVISORY, GITHUB, ISSUES } from '@site/src/components/site/links';
import styles from './inner.module.css';

const CHANNELS = [
  [PiGithubLogo, 'GitHub', 'Our repositories, releases and the Context Gateway specification.', GITHUB, 'github.com/context2'],
  [PiBug, 'Issues', 'Report a bug or ask for a feature in the public issue tracker.', ISSUES, 'Open an issue'],
  [PiShieldWarning, 'Security', 'Report a vulnerability privately. Please do not open a public issue for it.', ADVISORY, 'Report privately'],
];

export default function Contact() {
  return (
    <Layout title="Contact" description="How to reach CXT2: GitHub, the issue tracker and private security reports." image="img/og/default.jpg">
      <PageHero eyebrow="Contact" title="Talk to us."
        lead="Questions about Context Gateway, the cloud plans or self-hosted licensing are welcome." />

      <Section labelledBy="channels">
        <h2 id="channels" className="sr-only">Ways to reach us</h2>
        <ul className={styles.cards}>
          {CHANNELS.map(([Icon, title, text, href, label]) => (
            <li key={title}>
              <Card>
                <span className={styles.icon}><Icon size={20} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <p className={styles.small}><a href={href}>{label}</a></p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="subtle" labelledBy="direct">
        <div className={styles.split}>
          <Head id="direct" title="Sales, support and licensing" lead="For a direct conversation about plans, self-hosted licensing or support." />
          <Card>
            <dl className={styles.facts}>
              <div><dt>Sales and licensing</dt><dd><Fill>sales email address</Fill></dd></div>
              <div><dt>Support</dt><dd><Fill>support email address or help desk link</Fill></dd></div>
              <div><dt>Legal and privacy</dt><dd><Fill>legal and privacy contact email</Fill></dd></div>
              <div><dt>Company</dt><dd><Fill>registered company name and address</Fill></dd></div>
            </dl>
          </Card>
        </div>
      </Section>
    </Layout>
  );
}
