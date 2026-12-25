import React, { Children, isValidElement } from 'react';
import Layout from './Layout';
import { Container, PageHero } from './ui';
import styles from './Legal.module.css';

const text = (node) => (typeof node === 'string' ? node : Array.isArray(node) ? node.map(text).join('') : isValidElement(node) ? text(node.props.children) : '');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// The page's children cut at every h2: an introduction, then one section per heading
function sections(children) {
  const out = [{ head: null, body: [] }];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === 'h2') out.push({ head: child, body: [] });
    else out[out.length - 1].body.push(child);
  });
  return out;
}

// A legal page: the title across the frame with the date beside it, then each section as a row, its heading at the left and its text at the right
export default function Legal({ title, description, updated, children }) {
  const [intro, ...rest] = sections(children);
  return (
    <Layout title={title} description={description}>
      <PageHero eyebrow="Legal" title={title}
        aside={<dl className={styles.meta}><dt>Last updated</dt><dd>{updated}</dd></dl>} />
      <Container>
        <div className={styles.rows}>
          <section className={styles.row} aria-label="Introduction">
            <div className={styles.side}><p className={styles.kicker}>Overview</p></div>
            <div className={styles.text}>
              {intro.body}
            </div>
          </section>
          {rest.map(({ head, body }) => {
            const label = text(head.props.children);
            const id = slug(label);
            return (
              <section key={id} id={id} className={styles.row} aria-labelledby={`${id}-h`}>
                <div className={styles.side}><h2 id={`${id}-h`}>{head.props.children}</h2></div>
                <div className={styles.text}>{body}</div>
              </section>
            );
          })}
        </div>
      </Container>
    </Layout>
  );
}
