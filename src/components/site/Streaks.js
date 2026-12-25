import React from 'react';
import styles from './Streaks.module.css';

// Soft diagonal light in the brand's blue and mint behind product pictures, under a fine dither. Purely decorative.
export default function Streaks({ className, variant = 'hero' }) {
  return (
    <div className={`${styles.streaks} ${styles[variant] || ''} ${className || ''}`} aria-hidden="true">
      <span className={`${styles.band} ${styles.a}`} />
      <span className={`${styles.band} ${styles.b}`} />
      <span className={`${styles.band} ${styles.c}`} />
      <span className={`${styles.band} ${styles.d}`} />
      <span className={styles.dither} />
    </div>
  );
}
