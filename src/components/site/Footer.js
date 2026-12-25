import React from 'react';
import Link from '@docusaurus/Link';
import Logo from './Logo';
import { CONSOLE, CONTROL, GITHUB } from './links';
import styles from './Footer.module.css';

const COLUMNS = [
  ['Product', [
    ['Overview', '/products'], ['Skills registry', '/products#skills'], ['Hosted', '/products#hosted'], ['Self-hosted', '/products#self-hosted'],
    ['Pricing', '/pricing'], ['Security', '/security'], ['Changelog', '/changelog'],
  ]],
  ['Solutions', [
    ['For teams', '/#teams'], ['For admins', '/#admins'], ['For developers', '/developers'], ['Use cases', '/use-cases'], ['Marketplace', '/marketplace'],
  ]],
  ['Developers', [
    ['Documentation', '/docs/'], ['Quickstart', '/docs/get-started/quickstart'], ['API reference', '/docs/reference/rest-api'],
    ['CXI specification', '/docs/reference/specification'], ['Full changelog', '/docs/releases'], ['GitHub', GITHUB],
  ]],
  ['Company', [
    ['About', '/company'], ['Contact', '/contact'], ['Sign in', CONSOLE], ['Account and billing', CONTROL],
    ['Terms of Service', '/terms'], ['Privacy Policy', '/privacy'], ['Report a vulnerability', '/security#report'],
  ]],
];

function Item([label, to]) {
  return <li key={label}>{to.startsWith('http') ? <a href={to}>{label}</a> : <Link to={to}>{label}</Link>}</li>;
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <nav className={styles.columns} aria-label="Footer">
          {COLUMNS.map(([title, items]) => (
            <div key={title} className={styles.column}>
              <h2>{title}</h2>
              <ul>{items.map(Item)}</ul>
            </div>
          ))}
        </nav>
        <div className={styles.bottom}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo} aria-label="CXT2 home"><Logo /></Link>
            <p>Your company's knowledge, for people and their agents.</p>
          </div>
          <p className={styles.legal}>Copyright © {new Date().getFullYear()} CXT2.</p>
        </div>
      </div>
    </footer>
  );
}
