import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import sizes from '@site/src/data/shots.json';
import styles from './Shot.module.css';

// A screenshot of the console (demo data), in the theme the reader is using: both pictures are in the page and CSS shows one.
export default function Shot({ name, alt, eager, className, frame = true, style }) {
  const [width, height] = sizes[name];
  const dark = useBaseUrl(`/img/shots/${name}-dark.webp`);
  const light = useBaseUrl(`/img/shots/${name}-light.webp`);
  const common = { width, height, decoding: 'async', draggable: false };
  return (
    <figure className={`${styles.shot} ${frame ? styles.frame : ''} ${className || ''}`} style={style}>
      <img {...common} src={dark} alt={alt} className={styles.dark} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
      <img {...common} src={light} alt={alt} className={styles.light} loading="lazy" />
    </figure>
  );
}
