import React from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from './ui.module.css';

const cx = (...names) => names.filter(Boolean).join(' ');

export function Container({ children, className, narrow }) {
  return <div className={cx(styles.container, narrow && styles.narrow, className)}>{children}</div>;
}

// Registers an id as a link target, so the build's anchor check knows it
export function useAnchor(id) {
  const links = useBrokenLinks();
  if (id) links.collectAnchor(id);
}

export function Section({ children, id, tone, className, labelledBy }) {
  useAnchor(id);
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx(styles.section, tone && styles[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Head({ eyebrow, title, lead, id, center, as: Tag = 'h2', children }) {
  return (
    <div className={cx(styles.head, center && styles.center)}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <Tag id={id} className={Tag === 'h1' ? styles.h1 : styles.h2}>{title}</Tag>
      {lead && <p className={styles.lead}>{lead}</p>}
      {children}
    </div>
  );
}

// A pill link: `primary` is the ink fill, `secondary` a hairline, `ghost` plain text with an arrow
export function Button({ to, href, variant = 'primary', size, children, className, ...rest }) {
  const classes = cx(styles.button, styles[variant], size === 'lg' && styles.lg, className);
  if (href) return <a className={classes} href={href} {...rest}>{children}</a>;
  return <Link className={classes} to={to} {...rest}>{children}</Link>;
}

export function Actions({ children, center }) {
  return <div className={cx(styles.actions, center && styles.center)}>{children}</div>;
}

export function Card({ children, className, as: Tag = 'div', ...rest }) {
  return <Tag className={cx(styles.card, className)} {...rest}>{children}</Tag>;
}

export function Check({ children, off }) {
  return (
    <li className={cx(styles.check, off && styles.off)}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        {off ? <path d="M4 8h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          : <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <span>{children}</span>
    </li>
  );
}

export { cx };

// The top of an inner page: a grid backdrop, the title and an optional lead and actions
export function PageHero({ eyebrow, title, lead, children, center }) {
  return (
    <header className={cx(styles.pageHero, center && styles.center)}>
      <Container>
        <Head as="h1" eyebrow={eyebrow} title={title} lead={lead} center={center}>{children}</Head>
      </Container>
    </header>
  );
}

export function Prose({ children, className }) {
  return <div className={cx(styles.prose, className)}>{children}</div>;
}

// A field the owner fills in before the page is final, shown highlighted
export function Fill({ children }) {
  return <mark className={styles.fill}>[{children}]</mark>;
}

// Marks something announced but not released yet
export function Soon({ version = '0.15' }) {
  return <span className={styles.soon}>Coming in {version}</span>;
}
