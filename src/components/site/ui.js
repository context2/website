import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import { ArrowUpRight, Check as CheckIcon, Copy, Minus } from './icons';
import Streaks from './Streaks';
import Shot from './Shot';
import styles from './ui.module.css';

const cx = (...names) => names.filter(Boolean).join(' ');

export function Container({ children, className, narrow }) {
  return <div className={cx(styles.container, narrow && styles.narrow, 'cx-above', className)}>{children}</div>;
}

// Registers an id as a link target, so the build's anchor check knows it
export function useAnchor(id) {
  const links = useBrokenLinks();
  if (id) links.collectAnchor(id);
}

// A band of the page: a hairline on top, generous padding, and the container
export function Section({ children, id, tone, className, labelledBy, flush, tight }) {
  useAnchor(id);
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx(styles.section, tone && styles[tone], flush && styles.flush, tight && styles.tight, className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }) {
  return <p className={cx(styles.eyebrow, className)}>{children}</p>;
}

export function Head({ eyebrow, title, lead, id, center, as: Tag = 'h2', children, wide }) {
  return (
    <div className={cx(styles.head, center && styles.center, wide && styles.wide)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag id={id} className={Tag === 'h1' ? styles.h1 : styles.h2}>{title}</Tag>
      {lead && <p className={styles.lead}>{lead}</p>}
      {children}
    </div>
  );
}

// `primary` is the solid button (white on dark, ink on light), `secondary` a hairline, `ghost` plain text with an arrow
export function Button({ to, href, variant = 'primary', size, children, className, ...rest }) {
  const classes = cx(styles.button, styles[variant], size === 'lg' && styles.lg, className);
  if (href) return <a className={classes} href={href} {...rest}>{children}</a>;
  return <Link className={classes} to={to} {...rest}>{children}</Link>;
}

export function Actions({ children, center, className }) {
  return <div className={cx(styles.actions, center && styles.center, className)}>{children}</div>;
}

// A bordered box that is one big link, with an arrow at the right, stacked under a hero or at the end of a page
export function BoxLink({ to, href, children, sub, strong, className }) {
  const inner = (
    <>
      <span className={styles.boxText}><b>{children}</b>{sub && <small>{sub}</small>}</span>
      <ArrowUpRight size={20} className={styles.boxArrow} />
    </>
  );
  const classes = cx(styles.box, strong && styles.boxStrong, className);
  if (href) return <a className={classes} href={href}>{inner}</a>;
  return <Link className={classes} to={to}>{inner}</Link>;
}

// A command in a bordered box with a copy button
export function CommandBox({ command, label = 'Copy command', className }) {
  const [copied, setCopied] = useState(false);
  const [more, setMore] = useState(false);
  const code = useRef(null);
  // A fade at the right edge only while part of the command is out of view
  useEffect(() => {
    const el = code.current;
    if (!el) return undefined;
    const check = () => setMore(el.scrollWidth - el.scrollLeft - el.clientWidth > 1);
    check();
    el.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => { el.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard blocked: nothing to do */ }
  };
  return (
    <div className={cx(styles.box, styles.command, className)}>
      <code ref={code} tabIndex={0} className={more ? styles.more : undefined} aria-label={`Command: ${command}`}><span aria-hidden="true">$ </span>{command}</code>
      <button type="button" onClick={copy} className={styles.copy} aria-label={copied ? 'Copied' : label} title={copied ? 'Copied' : label}>
        {copied ? <CheckIcon size={16} /> : <Copy size={16} />}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? 'Copied to the clipboard' : ''}</span>
    </div>
  );
}

export function Card({ children, className, as: Tag = 'div', ...rest }) {
  return <Tag className={cx(styles.card, className)} {...rest}>{children}</Tag>;
}

export function Check({ children, off }) {
  return (
    <li className={cx(styles.check, off && styles.off)}>
      {off ? <Minus size={16} /> : <CheckIcon size={16} />}
      <span>{children}</span>
    </li>
  );
}

export { cx };

// The top of an inner page: the eyebrow, a big title, a lead, stacked boxes for the main actions, and a product picture bleeding to the right
export function PageHero({ eyebrow, title, lead, children, center, aside, boxes, visual, visualAlt, overlay, overlayAlt }) {
  const wide = Boolean(visual);
  return (
    <header className={cx(styles.pageHero, aside && styles.pageHeroAside, wide && styles.pageHeroVisual)}>
      <div className={styles.pageHeroGlow} aria-hidden="true"><Streaks variant={wide ? 'hero' : 'page'} /></div>
      <div className={cx('cx-lines', wide && 'cx-lines-hero')} aria-hidden="true" />
      <Container className={styles.pageHeroInner}>
        <div className={styles.pageHeroCopy}>
          <Head as="h1" eyebrow={eyebrow} title={title} lead={lead} center={center}>{children}</Head>
          {boxes && <div className={styles.pageHeroBoxes}>{boxes}</div>}
        </div>
        {aside && <div className={styles.pageHeroSide}>{aside}</div>}
        {wide && (
          <div className={styles.pageHeroPicture}>
            <Shot name={visual} alt={visualAlt} eager className={styles.pageHeroBack} />
            {overlay && <Shot name={overlay} alt={overlayAlt} eager className={styles.pageHeroFront} />}
          </div>
        )}
      </Container>
    </header>
  );
}

export function Prose({ children, className }) {
  return <div className={cx(styles.prose, className)}>{children}</div>;
}
