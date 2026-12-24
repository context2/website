import React from 'react';
import Link from '@docusaurus/Link';
import * as Icons from './icons';
import { Soon } from './ui';
import { useCases } from '@site/src/data/useCases';
import styles from './UseCaseList.module.css';

// The use cases as a list of rows: an icon, the title, one line, and an arrow that moves on hover
export default function UseCaseList({ exclude }) {
  return (
    <ul className={styles.list}>
      {useCases.filter((u) => u.slug !== exclude).map((u, i) => {
        const Icon = Icons[u.icon];
        return (
          <li key={u.slug} className="cx-reveal" style={{ '--i': i }}>
            <Link to={`/use-cases/${u.slug}`} className={styles.row}>
              <span className={styles.icon}><Icon size={20} /></span>
              <span className={styles.text}><b>{u.title}{u.coming && <> <Soon version={u.coming} /></>}</b><small>{u.short}</small></span>
              <Icons.ArrowRight size={16} className={styles.arrow} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
