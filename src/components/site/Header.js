import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useColorMode } from '@docusaurus/theme-common';
import * as Nav from '@radix-ui/react-navigation-menu';
import * as Dialog from '@radix-ui/react-dialog';
import {
  Agents, ArrowRight, Ask, Audit, ChevronDown, Cloud, Code, Controls, Developer, Docs, Guardrails, Marketplace, Menu, Moon, Orgs, Person, Search,
  Server, Share, Skills, Spaces, Sun, Support, Terminal, Verified, Versions, X, Searching,
} from './icons';
import { connectorCount } from './Marquee';
import { useCases } from '@site/src/data/useCases';
import Logo from './Logo';
import { CONSOLE } from './links';
import styles from './Header.module.css';

const PRODUCT = [
  [Spaces, 'Spaces and documents', 'Upload, share and keep in sync.', '/products#spaces'],
  [Ask, 'Search with sources', 'Search, and see the sources.', '/products#search'],
  [Skills, 'Skills registry', 'Publish, version and scan.', '/products#skills'],
  [Guardrails, 'Access and guardrails', 'Who may read what, every time.', '/products#access'],
  [Audit, 'Audit log and traces', 'See what was asked, and by whom.', '/products#audit'],
];
const RUN = [
  [Cloud, 'Hosted', 'Sign up and start. We run it.', '/products#hosted'],
  [Server, 'Self-hosted', 'Your servers, your PostgreSQL.', '/products#self-hosted'],
  [Marketplace, 'Marketplace', `${connectorCount} connectors and more.`, '/marketplace'],
  [Versions, 'Changelog', 'What changed in each release.', '/changelog'],
];
const ROLES = [
  [Person, 'For teams', 'Search your documents, share skills.', '/#teams'],
  [Controls, 'For admins', 'Access, guardrails, limits, audit.', '/#admins'],
  [Developer, 'For developers', 'MCP, REST, A2A and self-hosting.', '/developers'],
];
// One icon per use case, none shared with another menu item
const CASE_ICONS = { 'team-knowledge': Docs, 'shared-skills': Share, 'support-agents': Support, 'knowledge-assistants': Searching, 'coding-assistants': Terminal, 'compliance-and-audit': Verified, 'multi-tenant-saas': Orgs, 'agent-tools': Agents };
const CASES = useCases.map((u) => [CASE_ICONS[u.slug] || Code, u.name, u.tagline, `/use-cases/${u.slug}`]);
const LINKS = [['Developers', '/developers'], ['Pricing', '/pricing'], ['Docs', '/docs/']];
const DRAWER = [['Product', [...PRODUCT, ...RUN]], ['Solutions', [...ROLES, ...CASES]]];

// One menu row: an icon tile, a title and one short line
function Option({ icon: Icon, title, text, to, active }) {
  return (
    <li>
      <Nav.Link asChild active={active}>
        <Link to={to} className={styles.option}>
          <span className={styles.optionIcon}><Icon size={20} /></span>
          <span className={styles.optionText}><b>{title}</b><small>{text}</small></span>
        </Link>
      </Nav.Link>
    </li>
  );
}

function Column({ label, items, pathname, two }) {
  return (
    <div>
      <p className={styles.colLabel}>{label}</p>
      <ul className={`${styles.options} ${two ? styles.two : ''}`}>
        {items.map(([Icon, title, text, to]) => <Option key={to} icon={Icon} title={title} text={text} to={to} active={pathname === to} />)}
      </ul>
    </div>
  );
}

export function ThemeToggle({ className }) {
  const { colorMode, setColorMode } = useColorMode();
  const next = colorMode === 'dark' ? 'light' : 'dark';
  return (
    <button type="button" className={`${styles.icon} ${className || ''}`} onClick={() => setColorMode(next)} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <Sun className={styles.sun} size={20} />
      <Moon className={styles.moon} size={20} />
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
  const triggers = { product: useRef(null), solutions: useRef(null) };
  const back = (name) => () => { triggers[name].current?.focus(); setTimeout(() => triggers[name].current?.focus(), 200); };
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  // Transparent over the top of the page; the canvas colour with a blur once the page scrolls under it
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 8);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);
  const current = (to) => {
    const base = to.replace(/\/$/, '');
    return pathname === base || pathname.startsWith(`${base}/`) ? 'page' : undefined;
  };
  return (
    <header className={styles.bar} data-scrolled={scrolled || undefined}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="CXT2 home"><Logo /></Link>

        <Nav.Root className={styles.nav} aria-label="Main" delayDuration={80} skipDelayDuration={400}>
          <Nav.List className={styles.list} onKeyDown={moveAcross}>
            <Nav.Item value="product" className={styles.item}>
              <Nav.Trigger ref={triggers.product} className={styles.link} aria-current={current('/products')}>
                Product <ChevronDown size={16} className={styles.caret} />
              </Nav.Trigger>
              <Nav.Content className={`${styles.content} ${styles.product}`} onKeyDown={moveFocus} onEscapeKeyDown={back('product')}>
                <Column label="Product" items={PRODUCT} pathname={pathname} />
                <Column label="Run it" items={RUN} pathname={pathname} />
              </Nav.Content>
            </Nav.Item>
            <Nav.Item value="solutions" className={styles.item}>
              <Nav.Trigger ref={triggers.solutions} className={styles.link} aria-current={current('/use-cases')}>
                Solutions <ChevronDown size={16} className={styles.caret} />
              </Nav.Trigger>
              <Nav.Content className={`${styles.content} ${styles.solutions}`} onKeyDown={moveFocus} onEscapeKeyDown={back('solutions')}>
                <Column label="By role" items={ROLES} pathname={pathname} />
                <div>
                  <Column label="Use cases" items={CASES} pathname={pathname} two />
                  <Nav.Link asChild><Link to="/use-cases" className={styles.more}>All use cases <ArrowRight size={16} /></Link></Nav.Link>
                </div>
              </Nav.Content>
            </Nav.Item>
            {LINKS.map(([label, to]) => (
              <Nav.Item key={to} className={styles.item}>
                <Nav.Link asChild active={Boolean(current(to))}>
                  <Link to={to} className={styles.link} aria-current={current(to)}>{label}</Link>
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav.List>
          <div className={styles.viewportPos}>
            <Nav.Viewport className={styles.viewport} />
          </div>
        </Nav.Root>

        <div className={styles.end}>
          <a className={styles.signin} href={CONSOLE}>Sign in</a>
          <a className={styles.cta} href={CONSOLE}>Start free</a>
          <Link to="/search" className={styles.icon} aria-label="Search the docs" title="Search the docs"><Search size={20} /></Link>
          <ThemeToggle className={styles.theme} />
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className={`${styles.icon} ${styles.menuButton}`} aria-label="Open menu">
              <Menu size={20} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className={styles.overlay} />
              <Dialog.Content className={styles.drawer} aria-describedby={undefined}>
                <div className={styles.drawerTop}>
                  <Dialog.Title className={styles.drawerTitle}><Logo /></Dialog.Title>
                  <div className={styles.drawerTools}>
                    <ThemeToggle />
                    <Dialog.Close className={styles.icon} aria-label="Close menu"><X size={20} /></Dialog.Close>
                  </div>
                </div>
                <nav aria-label="Mobile" className={styles.drawerNav}>
                  {DRAWER.map(([label, items]) => (
                    <div key={label}>
                      <p className={styles.group}>{label}</p>
                      <ul className={styles.drawerList}>
                        {items.map(([Icon, title, , to]) => (
                          <li key={to}><Link to={to} onClick={() => setOpen(false)}><Icon size={20} />{title}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <ul className={`${styles.drawerList} ${styles.drawerPlain}`}>
                    {[...LINKS, ['Security', '/security'], ['Company', '/company'], ['Contact', '/contact']].map(([label, to]) => (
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
