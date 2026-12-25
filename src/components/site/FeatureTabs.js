import React, { useId, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import Shot from './Shot';
import Streaks from './Streaks';
import { ArrowRight, ChevronDown } from './icons';
import styles from './FeatureTabs.module.css';

// A list of features at one side and a large product picture at the other; choosing a feature opens its text and shows its picture.
export default function FeatureTabs({ items, reverse, label }) {
  const [current, setCurrent] = useState(0);
  const id = useId();
  const refs = useRef([]);
  const move = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (current + step + items.length) % items.length;
    setCurrent(next);
    refs.current[next]?.focus();
  };
  const item = items[current];
  return (
    <div className={`${styles.wrap} ${reverse ? styles.reverse : ''}`}>
      <div className={styles.list} role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={move}>
        {items.map((it, i) => {
          const open = i === current;
          return (
            <div key={it.title} className={`${styles.item} ${open ? styles.open : ''}`}>
              <button ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`} aria-selected={open}
                aria-controls={`${id}-p`} tabIndex={open ? 0 : -1} className={styles.trigger} onClick={() => setCurrent(i)}>
                {it.icon && <it.icon size={20} className={styles.icon} />}
                <span>{it.title}</span>
                <ChevronDown size={16} className={styles.caret} />
              </button>
              <div className={styles.body} hidden={!open}>
                <p>{it.text}</p>
                {it.link && <Link to={it.link[1]} className={styles.link}>{it.link[0]} <ArrowRight size={16} /></Link>}
              </div>
            </div>
          );
        })}
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${current}`} className={styles.stage}>
        <div className={`${styles.backdrop} cx-hatch`} aria-hidden="true" />
        <Streaks variant="section" />
        <div className={styles.picture}>
          {items.map((it, i) => (
            <div key={it.shot} className={styles.slide} hidden={i !== current}>
              <Shot name={it.shot} alt={it.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
