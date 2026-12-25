import React from 'react';
import Link from '@docusaurus/Link';
import * as Icons from './icons';
import Shot from './Shot';
import { useCases } from '@site/src/data/useCases';
import styles from './UseCaseGrid.module.css';

// The picture each use case shows, from the console's demo
export const caseShots = {
  'team-knowledge': ['playground-results', 'Playground results with cited passages from the Engineering and Company spaces.', 'space'],
  'shared-skills': ['skill-security', 'The Security tab of a skill, with findings linked to their file and line.', 'skills'],
  'support-agents': ['space-access', 'The Access tab of a space: who may read and who may write it.', 'space'],
  'knowledge-assistants': ['space', 'A space with documents from several sources and who may read each one.', 'playground-window'],
  'coding-assistants': ['connect', 'The Connect page: name an agent and choose its access.', 'traces-window'],
  'compliance-and-audit': ['audit-content', 'The audit log: requests over time and a table of who asked what.', 'audit'],
  'multi-tenant-saas': ['limits', 'Request limits for an organization, each beside the plan value.', 'overview'],
  'agent-tools': ['agents', 'The Agents page: each agent with its permissions and requests today.', 'traces-window'],
};

// The use cases as a grid of cards, each with a picture from the console
export default function UseCaseGrid({ exclude }) {
  return (
    <ul className={styles.grid}>
      {useCases.filter((u) => u.slug !== exclude).slice(0, exclude ? 4 : undefined).map((u, i) => {
        const Icon = Icons[u.icon];
        const [shot, alt] = caseShots[u.slug] || ['space', ''];
        return (
          <li key={u.slug} className="cx-reveal" style={{ '--i': i % 4 }}>
            <Link to={`/use-cases/${u.slug}`} className={styles.card}>
              <span className={`${styles.picture} cx-hatch`}>
                <Shot name={shot} alt={alt} className={styles.shot} />
              </span>
              <span className={styles.body}>
                <span className={styles.top}><Icon size={20} /><em>{u.tagline}</em></span>
                <b>{u.name}</b>
                <small>{u.short}</small>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
