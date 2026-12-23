import React from 'react';
import Link from '@docusaurus/Link';
import PluginIcon from '@site/src/components/PluginIcon';
import { plugins } from '@site/src/data/plugins';
import styles from './Marquee.module.css';

const connectors = plugins.filter((p) => p.kind === 'connector');
const half = Math.ceil(connectors.length / 2);
const ROWS = [connectors.slice(0, half), connectors.slice(half)];

// Every connector in the marketplace, in two rows that drift in opposite directions and stop under the pointer or focus.
export default function Marquee() {
  return (
    <div className={styles.wrap}>
      {ROWS.map((row, r) => (
        <div key={r} className={styles.row} data-reverse={r === 1 || undefined}>
          {[0, 1].map((copy) => (
            <ul key={copy} className={styles.track} aria-hidden={copy === 1 || undefined}>
              {row.map((p) => (
                <li key={p.slug}>
                  <Link to={`/marketplace/${p.slug}`} tabIndex={copy === 1 ? -1 : undefined}>
                    <PluginIcon name={p.name} kind={p.kind} size={20} />{p.title}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}

export const connectorCount = connectors.length;
