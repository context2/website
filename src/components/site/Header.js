import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useColorMode } from '@docusaurus/theme-common';
import * as Nav from '@radix-ui/react-navigation-menu';
import * as Dialog from '@radix-ui/react-dialog';
import * as Icons from './icons';
import { ArrowRight, Audit, ChevronDown, Cloud, Guardrails, Marketplace, Memory, Menu, Moon, Plans, Server, Spaces, Sun, X } from './icons';
import { connectorCount } from './Marquee';
import { useCases } from '@site/src/data/useCases';
import Logo from './Logo';
import { CONSOLE } from './links';
import styles from './Header.module.css';

const PRODUCTS = [
  [Cloud, 'Context Gateway Cloud', 'Managed by us. Sign up and connect.', '/products#cloud'],
  [Server, 'Context Gateway self-hosted', 'Your servers, your PostgreSQL.', '/products#self-hosted'],
  [Marketplace, 'Marketplace', `${connectorCount} connectors, parsers, guardrails.`, '/marketplace'],
  [Plans, 'Pricing', 'From $0 a month per organization.', '/pricing'],
];
const CASES = useCases.map((u) => [Icons[u.icon], u.name, u.coming ? `${u.tagline}. Coming in ${u.coming}` : u.tagline, `/use-cases/${u.slug}`]);
const PLATFORM = [
  [Guardrails, 'Guardrails', 'Redact secrets, flag injection.', '/docs/core-concepts/guardrails'],
  [Spaces, 'Permissions', 'Access decided before ranking.', '/docs/core-concepts/identity-and-access'],
  [Audit, 'Audit log', 'Hash-chained, one line a request.', '/docs/administrator/observability'],
  [Memory, 'Memory', 'Per agent and per person.', '/docs/userguide/memory'],
];
const DRAWER = [['Products', PRODUCTS], ['Use cases', CASES]];
const LINKS = [['Security', '/security'], ['Docs', '/docs/'], ['Company', '/company']];

// One menu row: the console's icon tile, a title and one short line
function Option({ icon: Icon, title, text, to, active }) {
  return (
    <li>
      <Nav.Link asChild active={active}>
        <Link to={to} className={styles.option}>
          <span className={styles.optionIcon}><Icon size={18} /></span>
          <span className={styles.optionText}><b>{title}</b><small>{text}</small></span>
        </Link>
      </Nav.Link>
    </li>
  );
}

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

// Up and down arrows move between the links of an open menu, Home and End jump to the first and last
function moveFocus(e) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step && e.key !== 'Home' && e.key !== 'End') return;
  const links = [...e.currentTarget.querySelectorAll('a')];
  const at = links.indexOf(document.activeElement);
  const next = e.key === 'Home' ? 0 : e.key === 'End' ? links.length - 1 : (at + step + links.length) % links.length;
  e.preventDefault();
  links[next]?.focus();
}

// Left and right arrows move between the top-level items
function moveAcross(e) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const items = [...e.currentTarget.querySelectorAll(':scope > li > button, :scope > li > a')];
  const at = items.indexOf(e.target);
  if (at < 0) return;
  e.preventDefault();
  items[(at + step + items.length) % items.length].focus();
}

export default function Header() {
  const { pathname } = useLocation();
  const triggers = { products: useRef(null), 'use-cases': useRef(null) };
  const back = (name) => () => { triggers[name].current?.focus(); setTimeout(() => triggers[name].current?.focus(), 200); };
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const current = (to) => (pathname === to.replace(/\/$/, '') || pathname.startsWith(to.replace(/\/$/, '') + '/') ? 'page' : undefined);
  return (
    <header className={styles.bar}>
      <Link to="/changelog" className={styles.announce}><b>New in 0.14</b> Request Limits and Everyone for spaces <ArrowRight size={13} /></Link>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="CXT2 home"><Logo /></Link>

        <Nav.Root className={styles.nav} aria-label="Main" delayDuration={80} skipDelayDuration={400}>
          <Nav.List className={styles.list} onKeyDown={moveAcross}>
            <Nav.Item value="products" className={styles.item}>
              <Nav.Trigger ref={triggers.products} className={styles.link} aria-current={current('/products')}>
                Products <ChevronDown size={12} className={styles.caret} />
              </Nav.Trigger>
              <Nav.Content className={`${styles.content} ${styles.products}`} onKeyDown={moveFocus} onEscapeKeyDown={back('products')}>
                <div>
                <p className={styles.colLabel}>Products</p>
                <ul className={styles.options}>
                  {PRODUCTS.map(([Icon, title, text, to]) => (
                    <Option key={to} icon={Icon} title={title} text={text} to={to} active={pathname === to.split('#')[0]} />
                  ))}
                </ul>
                </div>
                <div>
                <p className={styles.colLabel}>Platform</p>
                <ul className={styles.options}>
                  {PLATFORM.map(([Icon, title, text, to]) => (
                    <Option key={to} icon={Icon} title={title} text={text} to={to} />
                  ))}
                </ul>
                </div>
                <div className={styles.feature}>
                  <p className={styles.featureLabel}>Get started</p>
                  <p className={styles.featureTitle}>Basic is $0 a month.</p>
                  <p className={styles.featureText}>Upload files, issue a token and connect an agent over MCP.</p>
                  <Nav.Link asChild><a href={CONSOLE} className={styles.featureCta}>Start free <ArrowRight size={14} /></a></Nav.Link>
                  <ul className={styles.quick}>
                    <li><Nav.Link asChild><Link to="/docs/get-started/quickstart">Quickstart</Link></Nav.Link></li>
                    <li><Nav.Link asChild><Link to="/docs/reference/rest-api">API reference</Link></Nav.Link></li>
                  </ul>
                </div>
              </Nav.Content>
            </Nav.Item>
            <Nav.Item value="use-cases" className={styles.item}>
              <Nav.Trigger ref={triggers['use-cases']} className={styles.link} aria-current={current('/use-cases')}>
                Use cases <ChevronDown size={12} className={styles.caret} />
              </Nav.Trigger>
              <Nav.Content className={`${styles.content} ${styles.cases}`} onKeyDown={moveFocus} onEscapeKeyDown={back('use-cases')}>
                <p className={styles.colLabel}>Built for</p>
                <ul className={`${styles.options} ${styles.two}`}>
                  {CASES.map(([Icon, title, text, to]) => (
                    <Option key={to} icon={Icon} title={title} text={text} to={to} active={pathname === to} />
                  ))}
                </ul>
                <div className={styles.foot}>
                  <span>Each with the configuration it needs, from the docs.</span>
                  <Nav.Link asChild><Link to="/use-cases" className={styles.footLink}>All use cases <ArrowRight size={14} /></Link></Nav.Link>
                </div>
              </Nav.Content>
            </Nav.Item>
            <Nav.Item className={styles.item}>
              <Nav.Link asChild active={Boolean(current('/pricing'))}>
                <Link to="/pricing" className={styles.link} aria-current={current('/pricing')}>Pricing</Link>
              </Nav.Link>
            </Nav.Item>
            {LINKS.map(([label, to]) => (
              <Nav.Item key={to} className={styles.item}>
                <Nav.Link asChild active={Boolean(current(to))}>
                  <Link to={to} className={styles.link} aria-current={current(to)}>{label}</Link>
                </Nav.Link>
              </Nav.Item>
            ))}
            <Nav.Indicator className={styles.indicator}><span /></Nav.Indicator>
          </Nav.List>
          <div className={styles.viewportPos}>
            <Nav.Viewport className={styles.viewport} />
          </div>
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
                  {DRAWER.map(([label, items]) => (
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
