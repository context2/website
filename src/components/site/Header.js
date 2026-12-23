import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useColorMode } from '@docusaurus/theme-common';
import * as Nav from '@radix-ui/react-navigation-menu';
import * as Dialog from '@radix-ui/react-dialog';
import * as Icons from './icons';
import { ChevronDown, Cloud, Marketplace, Menu, Moon, Server, Sun, X } from './icons';
import { useCases } from '@site/src/data/useCases';
import Logo from './Logo';
import { CONSOLE } from './links';
import styles from './Header.module.css';

const PRODUCTS = [
  [Cloud, 'Context Gateway Cloud', 'Managed for you. Sign up and connect an agent.', '/products#cloud'],
  [Server, 'Context Gateway self-hosted', 'Run it on your own infrastructure.', '/products#self-hosted'],
  [Marketplace, 'Marketplace', 'Connectors, parsers and guardrails.', '/marketplace'],
];
const CASES = useCases.map((u) => [Icons[u.icon], u.name, u.short, `/use-cases/${u.slug}`]);
const MENUS = [['Products', '/products', PRODUCTS], ['Use cases', '/use-cases', CASES]];
const LINKS = [['Pricing', '/pricing'], ['Security', '/security'], ['Docs', '/docs/'], ['Company', '/company']];

function ThemeToggle() {
  const { colorMode, setColorMode } = useColorMode();
  const next = colorMode === 'dark' ? 'light' : 'dark';
  return (
    <button type="button" className={styles.icon} onClick={() => setColorMode(next)} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      <Sun className={styles.sun} size={18} />
      <Moon className={styles.moon} size={18} />
    </button>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const current = (to) => (pathname === to.replace(/\/$/, '') || pathname.startsWith(to.replace(/\/$/, '') + '/') ? 'page' : undefined);
  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="CXT2 home"><Logo /></Link>

        <Nav.Root className={styles.nav} aria-label="Main">
          <Nav.List className={styles.list}>
            {MENUS.map(([label, base, items]) => (
              <Nav.Item key={label} className={styles.item}>
                <Nav.Trigger className={styles.link} aria-current={current(base)}>
                  {label} <ChevronDown size={12} className={styles.caret} />
                </Nav.Trigger>
                <Nav.Content className={`${styles.dropdown} ${items.length > 3 ? styles.wide : ''}`}>
                  <ul>
                    {items.map(([Icon, title, text, to]) => (
                      <li key={to}>
                        <Nav.Link asChild>
                          <Link to={to} className={styles.option}>
                            <span className={styles.optionIcon}><Icon size={18} /></span>
                            <span><b>{title}</b><small>{text}</small></span>
                          </Link>
                        </Nav.Link>
                      </li>
                    ))}
                  </ul>
                  {items.length > 3 && <Link to={base} className={styles.all}>All use cases</Link>}
                </Nav.Content>
              </Nav.Item>
            ))}
            {LINKS.map(([label, to]) => (
              <Nav.Item key={to} className={styles.item}>
                <Nav.Link asChild active={Boolean(current(to))}>
                  <Link to={to} className={styles.link} aria-current={current(to)}>{label}</Link>
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav.List>
        </Nav.Root>

        <div className={styles.end}>
          <ThemeToggle />
          <a className={styles.signin} href={CONSOLE}>Sign in</a>
          <a className={styles.cta} href={CONSOLE}>Start free</a>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className={`${styles.icon} ${styles.menuButton}`} aria-label="Open menu">
              <Menu size={20} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className={styles.overlay} />
              <Dialog.Content className={styles.drawer} aria-describedby={undefined}>
                <div className={styles.drawerTop}>
                  <Dialog.Title className={styles.drawerTitle}><Logo /></Dialog.Title>
                  <Dialog.Close className={styles.icon} aria-label="Close menu"><X size={20} /></Dialog.Close>
                </div>
                <nav aria-label="Mobile">
                  {MENUS.map(([label, , items]) => (
                    <div key={label}>
                      <p className={styles.group}>{label}</p>
                      <ul className={styles.drawerList}>
                        {items.map(([Icon, title, , to]) => (
                          <li key={to}><Link to={to} onClick={() => setOpen(false)}><Icon size={18} />{title}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <ul className={styles.drawerList}>
                    {LINKS.map(([label, to]) => (
                      <li key={to}><Link to={to} aria-current={current(to)} onClick={() => setOpen(false)}>{label}</Link></li>
                    ))}
                  </ul>
                </nav>
                <div className={styles.drawerActions}>
                  <a className={styles.cta} href={CONSOLE}>Start free</a>
                  <a className={styles.signinBlock} href={CONSOLE}>Sign in</a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
