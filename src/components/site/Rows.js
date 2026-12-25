import React from 'react';
import Link from '@docusaurus/Link';
import { ArrowRight } from './icons';
import styles from './Rows.module.css';

// Stacked rows on the four-column grid: a title in the first column, its sentence across the next two (or three), an optional link in the last
export default function Rows({ items, numbered }) {
  return (
    <ol className={`${styles.rows} ${numbered ? styles.numbered : ''}`}>
      {items.map(({ title, text, to, more }, i) => (
        <li key={title} className={`${styles.row} ${to ? styles.linked : ''}`}>
          <h3 className={styles.title}>{numbered && <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>}{title}</h3>
          <p className={styles.text}>{text}</p>
          {to && <Link to={to} className={styles.link}>{more} <ArrowRight size={16} /></Link>}
        </li>
      ))}
    </ol>
  );
}
