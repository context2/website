import React, { useId, useRef, useState } from 'react';
import { m } from 'motion/react';
import CodeBlock from '@theme/CodeBlock';
import styles from './CodeTabs.module.css';

// Tabs over code samples: arrow keys move between tabs, and the marker under the chosen tab glides to it.
export default function CodeTabs({ tabs }) {
  const [current, setCurrent] = useState(0);
  const id = useId();
  const refs = useRef([]);
  const move = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (current + step + tabs.length) % tabs.length;
    setCurrent(next);
    refs.current[next]?.focus();
  };
  const tab = tabs[current];
  return (
    <div className={styles.frame}>
      <div className={styles.bar}>
        <div role="tablist" aria-label="Code samples" className={styles.list} onKeyDown={move}>
          {tabs.map((t, i) => (
            <button key={t.label} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`}
              aria-selected={i === current} aria-controls={`${id}-p`} tabIndex={i === current ? 0 : -1}
              className={styles.tab} onClick={() => setCurrent(i)}>
              {i === current && <m.span layoutId={`${id}-marker`} className={styles.marker} />}
              <span className={styles.text}>{t.label}</span>
            </button>
          ))}
        </div>
        <span className={styles.file}>{tab.file}</span>
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${current}`} className={styles.panel}>
        <m.div key={current} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
          <CodeBlock language={tab.language}>{tab.code}</CodeBlock>
          {tab.note && <p className={styles.note}>{tab.note}</p>}
        </m.div>
      </div>
    </div>
  );
}
