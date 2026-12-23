import React from 'react';
import Link from '@docusaurus/Link';
import Layout from './Layout';
import { Container, PageHero, Prose } from './ui';
import styles from './Legal.module.css';

// A legal page: the title, the date it was last changed, a notice while it is a draft, and the text.
export default function Legal({ title, description, updated, children }) {
  return (
    <Layout title={title} description={description}>
      <PageHero eyebrow="Legal" title={title} lead={`Last updated ${updated}`} />
      <Container>
        <div className={styles.body}>
          <p className={styles.notice} role="note">Fields in brackets are still to be completed. Until they are, contact us through the details on the <Link to="/contact">contact page</Link>.</p>
          <Prose>{children}</Prose>
        </div>
      </Container>
    </Layout>
  );
}
