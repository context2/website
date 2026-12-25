import React from 'react';
import styles from './List.module.css';

// Short facts as rows: a bold lead-in and its sentence, separated by hairlines
export default function List({ items }) {
  return (
    <ul className={styles.list}>
      {items.map(([b, t]) => <li key={b}><b>{b}</b> {t}</li>)}
    </ul>
  );
}
