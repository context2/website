import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { Code, Guardrails, Plans, Refresh, Skills, Users } from './icons';
import { Soon } from './ui';
import styles from './WhatsNew.module.css';

const ITEMS = [
  [Plans, '0.14.8', 'Request Limits saves itself', 'Set each limit at or below the plan and it is saved; the Usage tab shows today\'s use against each one.', '/docs/cloud/organization-guardrails'],
  [Guardrails, '0.14.5', 'A Controls group', 'Guardrails and Request Limits sit together in the console, with the content chain and what always runs.', '/docs/cloud/organization-guardrails'],
  [Users, '0.14.12', 'Everyone for spaces', 'A hosted organization can let Everyone read or write a space, beside its own groups, people and agents.', '/docs/cloud/groups'],
  [Code, '0.14.11', 'Safer MCP tools', 'Space and source tools run under the tool deadline, refuse folders and environment variables of the gateway, and explain plan limits plainly.', '/docs/userguide/mcp'],
  [Refresh, '0.14.0', 'Groups and live updates', 'Nested groups of users and agents for space access, and console pages that refresh by themselves.', '/docs/cloud/groups'],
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
          <h2 id="new" className={styles.title}>Controls for every organization, and safer MCP tools.</h2>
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
      <Link to="/use-cases/skills-registry" className={`${styles.next} cx-reveal`}>
        <span className={styles.nextIcon}><Skills size={20} /></span>
        <span className={styles.nextText}><b>Coming next: Skills registry <Soon /></b><small>Publish agent skills once, scan every version before it is served, and let permitted agents load them over MCP.</small></span>
        <span className={styles.nextMore}>Read the plan</span>
      </Link>
    </div>
  );
}
