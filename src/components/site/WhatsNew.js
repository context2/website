import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { Guardrails, Plans, Refresh, Users } from './icons';
import styles from './WhatsNew.module.css';

const ITEMS = [
  [Users, '0.14.0', 'Groups', 'Group users, agents and other groups, nest them five levels deep, and pick them for read and write on a space.', '/docs/cloud/groups'],
  [Guardrails, '0.14.1', 'Guardrails per organization', 'Request limits at or below the plan, and a content chain you order and switch on or off. Secret masking and access checks always run.', '/docs/cloud/organization-guardrails'],
  [Plans, '0.14.0', 'Plan and usage', 'Each organization shows what it used against every limit of its plan, as plain figures.', '/docs/cloud/plan-and-usage'],
  [Refresh, '0.14.0', 'Live updates', 'Console pages refresh by themselves when spaces, members, usage or plans change.', '/docs/cloud/live-updates'],
];
const day = (iso) => (iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '');

// The latest release from the synced notes, and the features it brought, in a short list
export default function WhatsNew() {
  const { releases } = usePluginData('changelog');
  const latest = releases[0];
  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <div>
          <p className={styles.label}>What is new</p>
          <h2 id="new" className={styles.title}>Groups, organization guardrails and live consoles.</h2>
        </div>
        {latest && (
          <Link to="/changelog" className={styles.latest}>
            <span>Latest release</span><b>{latest.version}</b><time dateTime={latest.date}>{day(latest.date)}</time>
          </Link>
        )}
      </div>
      <ul className={styles.list}>
        {ITEMS.map(([Icon, version, title, text, to], i) => (
          <li key={title} className="cx-reveal" style={{ '--i': i }}>
            <Link to={to} className={styles.item}>
              <span className={styles.top}><Icon size={18} /><em>{version}</em></span>
              <b>{title}</b>
              <small>{text}</small>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
