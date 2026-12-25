import React from 'react';
import { Head, Section } from './ui';
import Shot from './Shot';
import Streaks from './Streaks';
import styles from './Feature.module.css';

// A section with text at one side and a large product picture at the other, alternating down a page
export default function Feature({ id, eyebrow, title, lead, children, shot, alt, overlay, overlayAlt, reverse, tone }) {
  return (
    <Section id={id} labelledBy={`${id}-title`} tone={tone} className={styles.section}>
      <div className={`${styles.wrap} ${reverse ? styles.reverse : ''}`}>
        <div className={styles.copy}>
          <Head id={`${id}-title`} eyebrow={eyebrow} title={title} lead={lead} />
          {children}
        </div>
        <div className={styles.stage}>
          <div className={`${styles.backdrop} cx-hatch`} aria-hidden="true" />
          <Streaks variant="section" />
          <div className={styles.picture}>
            <Shot name={shot} alt={alt} />
            {overlay && <Shot name={overlay} alt={overlayAlt} className={styles.overlay} />}
          </div>
        </div>
      </div>
    </Section>
  );
}
