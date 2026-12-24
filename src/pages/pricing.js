import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@site/src/components/site/Layout';
import { Button, Card, Check, Head, PageHero, Section } from '@site/src/components/site/ui';
import Faq from '@site/src/components/site/Faq';
import { CONSOLE, CONTROL } from '@site/src/components/site/links';
import { softwareLd } from '@site/src/components/site/structured';
import { intelligenceFeatures, limitNames, limitOrder, plans } from '@site/src/data/plans';
import styles from './pricing.module.css';
import inner from './inner.module.css';

const n = (v) => v.toLocaleString('en-US');
const bytes = (b) => (b >= 1e9 ? `${b / 1e9} GB` : `${b / 1e6} MB`);
const cents = (c) => `$${(c / 100).toFixed(2)}`;
const connectors = (p) => (p.features.connectors === 'all' ? 'Every connector' : 'File uploads');

function included(p) {
  const l = p.limits;
  return [
    `${n(l.spaces)} ${l.spaces === 1 ? 'space' : 'spaces'}`,
    `${n(l.documents)} documents`,
    `${n(l.searches_per_day)} searches a day`,
    `${n(l.context_tokens_per_day)} context tokens a day`,
    `${n(l.tokens)} access tokens`,
    'Memory, guardrails and audit log',
    connectors(p),
    ...(l.skills ? [`${n(l.skills)} skills, ${bytes(l.skill_bytes)} of skill storage`] : []),
    ...(p.features.intelligence ? [`Intelligence, ${n(l.intelligence_calls_per_day)} calls a day`] : []),
  ];
}

const FAQ = [
  ['How do I start?', <>Sign up in the <a href={CONSOLE}>console</a>. A new organization starts on the Basic plan, which costs $0, so you can add documents and connect an agent before you choose a paid plan.</>],
  ['Is the price per account or per organization?', <>Per organization. Your account can hold up to three organizations, and each one has its own plan. You choose and change each one's plan in your account at <a href={CONTROL}>control.cxt2.xyz</a>.</>],
  ['Who pays, and what about invited members?', <>Only the account owner manages billing and pays, for each organization separately. People you invite join an organization as members, developers or admins, and never pay. They see the organization's plan and usage read-only. See <Link to="/docs/cloud/organizations-and-plans">Organizations and plans</Link>.</>],
  ['Where do I see what an organization has used?', <>Each organization has a Plan and usage tab in the console, with what is used against every limit, as plain figures. See <Link to="/docs/cloud/plan-and-usage">Plan and usage</Link>.</>],
  ['How does Ultimate charge for searches?', <>Ultimate is $399 a month, plus {cents(plans[2].per1k)} for every 1,000 searches made in that month, added to the month's invoice. Basic and Standard have no usage charges.</>],
  ['What happens when I reach a limit?', <>The gateway refuses the request with a quota error that says which limit was reached and when to try again. Nothing is added to your bill. Daily limits are counted per organization and day.</>],
  ['What is a space, and what are context tokens?', <>A space is a collection of documents with its own read and write permissions. Context tokens measure the content the gateway returns to your agents, so the daily allowance caps how much text agents receive. See <Link to="/docs/core-concepts/concepts">Concepts</Link>.</>],
  ['What are the intelligence features?', <>On Ultimate, the gateway can route a question to the right space, classify documents as they arrive, score how relevant each passage is, rewrite queries and curate memories. They only add evidence; who may read what is still decided by your permissions.</>],
  ['How am I billed?', <>Paid plans are billed monthly in US dollars, through a secure checkout. Invoices are in your account at <a href={CONTROL}>control.cxt2.xyz</a>. Moving an organization back to Basic ends its paid plan.</>],
  ['Can I run Context Gateway myself instead?', <>Yes. The self-hosted gateway runs on your own infrastructure with your own PostgreSQL. <Link to="/contact">Contact us</Link> about licensing, and read the <Link to="/docs/installation/overview">install guide</Link>.</>],
];

export default function Pricing() {
  return (
    <Layout title="Pricing" description="Context Gateway Cloud plans: Basic at $0, Standard at $49 and Ultimate at $399 a month per organization. Compare limits and features." image="img/og/pricing.jpg" jsonLd={softwareLd}>
      <PageHero eyebrow="Pricing" title="Simple plans that grow with your agents."
        lead="Start on Basic at no cost. Move up when you need more spaces, documents and searches. Prices are per organization, per month, in US dollars." />

      <Section labelledBy="plans-title">
        <h2 id="plans-title" className="sr-only">Plans</h2>
        <ul className={styles.plans}>
          {plans.map((p, i) => (
            <li key={p.id} className="cx-reveal" style={{ '--i': i }}>
              <Card className={`${styles.plan} ${p.id === 'basic' ? styles.featured : ''}`}>
                <div className={styles.planHead}>
                  <h3>{p.name}</h3>
                  {p.id === 'basic' && <span className={styles.flag}>For teams</span>}
                </div>
                <p className={styles.desc}>{p.description}</p>
                <p className={styles.price}>
                  <span className={styles.amount}>${p.price}</span>
                  <span className={styles.per}>per organization<br />a month</span>
                </p>
                <p className={styles.extra}>{p.per1k ? `plus ${cents(p.per1k)} per 1,000 searches` : 'No usage charges'}</p>
                <Button href={CONSOLE} variant={p.id === 'basic' ? 'primary' : 'secondary'} className={styles.cta}>
                  {p.price ? `Choose ${p.name}` : 'Start free'}
                </Button>
                <ul className={styles.list}>{included(p).map((c) => <Check key={c}>{c}</Check>)}</ul>
              </Card>
            </li>
          ))}
        </ul>
        <p className={styles.after}>Need to run it on your own infrastructure? <Link to="/products#self-hosted">See self-hosted</Link>.</p>
      </Section>

      <Section tone="subtle" labelledBy="compare">
        <Head id="compare" eyebrow="Compare" title="Every limit, side by side." />
        <div className={inner.tableWrap}>
          <table className={`${inner.table} ${styles.compare}`}>
            <caption className="sr-only">Plan limits and features</caption>
            <thead>
              <tr><th scope="col"><span className="sr-only">Limit</span></th>{plans.map((p) => <th key={p.id} scope="col">{p.name}</th>)}</tr>
            </thead>
            <tbody>
              <tr><th scope="row">Price a month</th>{plans.map((p) => <td key={p.id}>${p.price}</td>)}</tr>
              <tr><th scope="row">Searches</th>{plans.map((p) => <td key={p.id}>{p.per1k ? `${cents(p.per1k)} per 1,000` : 'No usage charge'}</td>)}</tr>
              {limitOrder.map((k) => (
                <tr key={k}><th scope="row">{limitNames[k]}</th>{plans.map((p) => <td key={p.id}>{p.limits[k] ? n(p.limits[k]) : '—'}</td>)}</tr>
              ))}
              <tr><th scope="row">Connectors</th>{plans.map((p) => <td key={p.id}>{connectors(p)}</td>)}</tr>
              <tr><th scope="row">Memory</th>{plans.map((p) => <td key={p.id}>{p.features.memory ? 'Included' : '—'}</td>)}</tr>
              <tr><th scope="row">Skills</th>{plans.map((p) => <td key={p.id}>{p.limits.skills ? n(p.limits.skills) : '—'}</td>)}</tr>
              <tr><th scope="row">Skill storage</th>{plans.map((p) => <td key={p.id}>{p.limits.skill_bytes ? bytes(p.limits.skill_bytes) : '—'}</td>)}</tr>
              <tr><th scope="row">Smart skill reviews</th>{plans.map((p) => <td key={p.id}>{p.id === 'pro' ? 'Included' : '—'}</td>)}</tr>
              <tr><th scope="row">Intelligence</th>{plans.map((p) => <td key={p.id}>{p.features.intelligence ? 'Included' : '—'}</td>)}</tr>
              <tr><th scope="row">Permissions, guardrails and audit log</th>{plans.map((p) => <td key={p.id}>Included</td>)}</tr>
              <tr><th scope="row">MCP, REST and A2A</th>{plans.map((p) => <td key={p.id}>Included</td>)}</tr>
            </tbody>
          </table>
        </div>
        <p className={styles.note}>Intelligence on Ultimate covers {intelligenceFeatures.map((f) => f.toLowerCase()).join(', ')}.</p>
      </Section>

      <Section labelledBy="faq">
        <div className={styles.faq}>
          <Head id="faq" eyebrow="FAQ" title="Questions about plans." />
          <Faq items={FAQ} />
        </div>
      </Section>
    </Layout>
  );
}
