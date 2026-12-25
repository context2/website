import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { ArrowRight, Ask, Guardrails, Monitor, SignIn, Skills, Traces } from './icons';
import styles from './WhatsNew.module.css';

// What the recent releases brought, written from the changelog; the latest version and date come from the synced notes
const ITEMS = [
  [Monitor, '0.16', 'A redesigned console', 'A top bar and a sidebar grouped into Resources, Applications, Access control, Configure, Monitor and System, with invitations you accept in one place.', '/changelog'],
  [Skills, '0.15', 'Skills registry', 'Publish skills once with versions, rollback, access grants and a scan of 33 checks. Agents load them over MCP.', '/products#skills'],
  [Ask, '0.15', 'Playground insights', 'Which spaces a question went to and why, how confident each step was, and how many passages access rules held back. On every plan.', '/products#ask'],
  [SignIn, '0.15', 'Connect in three steps', 'Create a key, choose a client and copy a ready setup. Desktop assistants that support it sign in instead of using a key.', '/developers'],
  [Traces, '0.15', 'Traces for hosted organizations', 'Open a request and see a timeline of its steps, in plain words. Each organization sees only its own.', '/products#audit'],
  [Guardrails, '0.14', 'Groups and organization guardrails', 'Groups of users, agents and sub-groups for space access, and request limits and a content chain set by each organization.', '/products#access'],
];
const day = (iso) => (iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '');

export default function WhatsNew() {
  const { releases } = usePluginData('changelog');
  const latest = releases[0];
  return (
    <div>
      <div className={styles.head}>
        <div>
          <p className={styles.label}>What is new</p>
          <h2 id="new" className={styles.title}>Skills, insights and a redesigned console.</h2>
        </div>
        {latest && (
          <Link to="/changelog" className={styles.latest}>
            <span>Latest version</span><b>{latest.version}</b><time dateTime={latest.date}>{day(latest.date)}</time>
          </Link>
        )}
      </div>
      <ul className={styles.list}>
        {ITEMS.map(([, version, title, text, to], i) => (
          <li key={title} className="cx-reveal" style={{ '--i': i % 3 }}>
            <Link to={to} className={styles.item}>
              <span className={styles.top}><em>Version {version}</em></span>
              <b>{title}</b>
              <small>{text}</small>
              <ArrowRight size={16} className={styles.arrow} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
