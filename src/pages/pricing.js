import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@site/src/components/site/Layout';
import { BoxLink, Button, Check, Head, PageHero, Section } from '@site/src/components/site/ui';
import Faq from '@site/src/components/site/Faq';
import { CONSOLE, CONTROL } from '@site/src/components/site/links';
import { softwareLd } from '@site/src/components/site/structured';
import { limitNames, limitOrder, plans } from '@site/src/data/plans';
import styles from './pricing.module.css';
import inner from './inner.module.css';

const n = (v) => v.toLocaleString('en-US');
const cents = (c) => `$${(c / 100).toFixed(2)}`;
const bytes = (b) => (b >= 1e9 ? `${n(b / 1e9)}\u00a0GB` : `${n(b / 1e6)}\u00a0MB`);
const value = (k, v) => (k === 'skill_bytes' ? bytes(v) : n(v));
const connectors = (p) => (p.features.connectors === 'all' ? 'Every connector' : 'File uploads');

function included(p) {
  const l = p.limits;
  return [
    `${n(l.spaces)} ${l.spaces === 1 ? 'space' : 'spaces'}, ${n(l.documents)} documents`,
    `${n(l.searches_per_day)} searches a day`,
    `${n(l.context_tokens_per_day)} context tokens a day`,
    `${n(l.tokens)} access tokens for agents`,
    connectors(p),
    'Playground with insights',
    p.features.skills ? `Skills registry, ${n(l.skills)} skills and ${bytes(l.skill_bytes)}` : null,
    'Groups, guardrails, memory and audit log',
    'Skill suggestions, health check and description helper',
    ...(p.features.intelligence ? [`Intelligence, ${n(l.intelligence_calls_per_day)} calls a day`] : []),
    ...(p.id === 'pro' ? ['Skill security review'] : []),
  ].filter(Boolean);
}

const FAQ = [
  ['Is it for people or for agents?', <>Both. People in your organization sign in to the console, open the spaces they may read, search them and publish skills. Agents use the same spaces with keys or by signing in, over MCP, REST and A2A. Plans are priced per organization, not per person or per agent.</>],
  ['How do I start?', <>Sign up in the <a href={CONSOLE}>console</a> and create your first organization. It starts on Basic, which costs $0, so you can add documents, invite people and connect an agent before you choose a paid plan.</>],
  ['Is the price per account or per organization?', <>Per organization. Your account can hold up to three organizations, and each one has its own plan. You choose and change each one's plan in your account at <a href={CONTROL}>control.cxt2.xyz</a>.</>],
  ['Who pays, and what about invited members?', <>Only the account owner manages billing and pays, for each organization separately. People you invite join as members, developers or admins and never pay. They see the organization's plan and usage read-only. See <Link to="/docs/cloud/organizations-and-plans">Organizations and plans</Link>.</>],
  ['Which plans have the skills registry?', <>All of them. Basic holds up to {n(plans[0].limits.skills)} skills and {bytes(plans[0].limits.skill_bytes)}, Standard up to {n(plans[1].limits.skills)} skills and {bytes(plans[1].limits.skill_bytes)}, and Ultimate up to {n(plans[2].limits.skills)} skills and {bytes(plans[2].limits.skill_bytes)}. Every plan scans each skill version the same way and has skill suggestions, the health check and the description helper. The security review is on Ultimate.</>],
  ['Are Playground insights extra?', <>No. Insights under the Playground results are on every plan, with no daily cap.</>],
  ['Where do I see what an organization has used?', <>Request limits in the console shows what is used today against every limit, as plain figures, with a Near limit or Limit reached badge beside the label. See <Link to="/docs/cloud/plan-and-usage">Plan and usage</Link>.</>],
  ['How does Ultimate charge for searches?', <>Ultimate is $399 a month, plus {cents(plans[2].per1k)} for every 1,000 searches made in that month, added to the month's invoice. Basic and Standard have no usage charges.</>],
  ['What happens when I reach a limit?', <>The request is refused with a message that says which limit was reached and when to try again. Nothing is added to your bill. Daily limits are counted per organization and day, and your admins can set lower limits of their own.</>],
  ['What is a space, and what are context tokens?', <>A space is a collection of documents with its own readers and writers. Context tokens measure the text the gateway returns, so the daily allowance caps how much text answers and agents receive. See <Link to="/docs/core-concepts/concepts">Concepts</Link>.</>],
  ['What are the intelligence features?', <>On Standard and Ultimate, the gateway can route a question to the right space, classify documents as they arrive, score how relevant each passage is, rewrite queries and curate memories. They only add evidence; who may read what is still decided by your permissions.</>],
  ['How am I billed?', <>Paid plans are billed monthly in US dollars, through a secure checkout. Invoices are in your account at <a href={CONTROL}>control.cxt2.xyz</a>. Moving an organization back to Basic ends its paid plan.</>],
  ['Can I run Context Gateway myself instead?', <>Yes. The self-hosted gateway runs on your own infrastructure with your own PostgreSQL, and has no plans or plan limits. <Link to="/contact">Contact us</Link> about licensing, and read the <Link to="/docs/installation/overview">install guide</Link>.</>],
];

export default function Pricing() {
  return (
    <Layout title="Pricing" description="Context Gateway plans: Basic at $0, Standard at $49 and Ultimate at $399 a month per organization, for the people and agents in it. Compare limits and features." image="img/og/pricing.jpg" jsonLd={softwareLd}>
      <PageHero eyebrow="Pricing" title="One price per organization, for its people and agents."
        lead="Start on Basic at no cost, invite your team and connect your agents. Move up when you need more spaces, documents, searches or the skills registry. Prices are per organization, per month, in US dollars."
        visual="skills" visualAlt="The Skills page: 6 of 50 skills and 4.2 of 200 MB used, and each skill with its scan result." overlay="limits" overlayAlt="Request limits in the console: each limit in force beside the plan value, with an Upgrade plan link."
        boxes={<><BoxLink href={CONSOLE} strong sub="Create an organization on Basic">Start free</BoxLink><BoxLink to="/contact" sub="Self-hosting and licensing">Talk to us</BoxLink></>} />

      <Section labelledBy="plans-title" flush>
        <h2 id="plans-title" className="sr-only">Plans</h2>
        <ul className={styles.plans}>
          {plans.map((p, i) => (
            <li key={p.id} className={`${styles.plan} cx-reveal`} style={{ '--i': i }}>
              <h3>{p.name}</h3>
              <p className={styles.desc}>{p.description}</p>
              <p className={styles.price}>
                <span className={styles.amount}>${p.price}</span>
                <span className={styles.per}>per organization<br />a month</span>
              </p>
              <p className={styles.extra}>{p.per1k ? `plus ${cents(p.per1k)} per 1,000 searches` : 'No usage charges'}</p>
              <Button href={CONSOLE} variant={p.price ? 'secondary' : 'primary'} className={styles.cta}>
                {p.price ? `Choose ${p.name}` : 'Start free'}
              </Button>
              <ul className={styles.list}>{included(p).map((c) => <Check key={c}>{c}</Check>)}</ul>
            </li>
          ))}
          <li className={styles.self}>
            <h3>Self-hosted</h3>
            <p className={styles.desc}>On your own servers.</p>
            <p className={styles.selfText}>The same gateway with your single sign-on and every connector. No plans and no plan limits.</p>
            <Button to="/contact" variant="secondary" className={styles.cta}>Talk to us</Button>
            <Link to="/products#compare" className={styles.selfLink}>Compare hosted and self-hosted</Link>
          </li>
        </ul>
      </Section>

      <Section labelledBy="compare">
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
                <tr key={k}><th scope="row">{limitNames[k]}</th>{plans.map((p) => <td key={p.id}>{p.limits[k] ? value(k, p.limits[k]) : <span className={styles.off}>Not included</span>}</td>)}</tr>
              ))}
              <tr><th scope="row">Sources</th>{plans.map((p) => <td key={p.id}>{connectors(p)}</td>)}</tr>
              <tr><th scope="row">Skills registry</th>{plans.map((p) => <td key={p.id}>{p.features.skills ? 'Included' : <span className={styles.off}>Not included</span>}</td>)}</tr>
              <tr><th scope="row">Skill suggestions, health check and description helper</th>{plans.map((p) => <td key={p.id}>Included</td>)}</tr>
              <tr><th scope="row">Skill security review</th>{plans.map((p) => <td key={p.id}>{p.id === 'pro' ? 'Included' : <span className={styles.off}>Not included</span>}</td>)}</tr>
              <tr><th scope="row">Playground insights</th>{plans.map((p) => <td key={p.id}>Included</td>)}</tr>
              <tr><th scope="row">Intelligence</th>{plans.map((p) => <td key={p.id}>{p.features.intelligence ? 'Included' : <span className={styles.off}>Not included</span>}</td>)}</tr>
              <tr><th scope="row">Memory</th>{plans.map((p) => <td key={p.id}>{p.features.memory ? 'Included' : <span className={styles.off}>Not included</span>}</td>)}</tr>
              <tr><th scope="row">Groups, guardrails, request limits and audit log</th>{plans.map((p) => <td key={p.id}>Included</td>)}</tr>
              <tr><th scope="row">MCP, REST and A2A</th>{plans.map((p) => <td key={p.id}>Included</td>)}</tr>
            </tbody>
          </table>
        </div>
        <p className={styles.note}>Intelligence on Ultimate means better-routed questions, documents sorted as they arrive, more relevant results and more useful memories. It only adds evidence: who may read what is still decided by your permissions. Every plan allows up to 3 organizations per account, each with its own plan.</p>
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
