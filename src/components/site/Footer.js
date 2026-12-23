import React from 'react';
import Link from '@docusaurus/Link';
import Logo from './Logo';
import { CONSOLE, GITHUB } from './links';
import styles from './Footer.module.css';

const COLUMNS = [
  ['Product', [
    ['Context Gateway Cloud', '/products#cloud'], ['Self-hosted', '/products#self-hosted'], ['Use cases', '/use-cases'], ['Pricing', '/pricing'],
    ['Security', '/security'], ['Sign in', CONSOLE],
  ]],
  ['Developers', [
    ['Documentation', '/docs/'], ['Quickstart', '/docs/get-started/quickstart'], ['Reference', '/docs/reference'],
    ['Marketplace', '/marketplace'], ['Changelog', '/changelog'], ['GitHub', GITHUB],
  ]],
  ['Company', [['About', '/company'], ['Contact', '/contact']]],
  ['Legal', [['Terms of Service', '/terms'], ['Privacy Policy', '/privacy'], ['Report a vulnerability', '/security#report']]],
];

function Item([label, to]) {
  const external = to.startsWith('http');
  return (
    <li key={label}>
      {external ? <a href={to}>{label}</a> : <Link to={to}>{label}</Link>}
    </li>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo} aria-label="CXT2 home"><Logo /></Link>
          <p>Permission-aware context for AI agents.</p>
        </div>
        <nav className={styles.columns} aria-label="Footer">
          {COLUMNS.map(([title, items]) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>{items.map(Item)}</ul>
            </div>
          ))}
        </nav>
        <p className={styles.legal}>Copyright © {new Date().getFullYear()} CXT2.</p>
      </div>
    </footer>
  );
}
