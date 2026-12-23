import React from 'react';
import Layout from '@site/src/components/site/Layout';
import { Actions, Button, Container } from '@site/src/components/site/ui';
import styles from './styles.module.css';

// The page for an address that does not exist, in the company frame.
export default function NotFound() {
  return (
    <Layout title="Page not found" description="This page does not exist.">
      <Container className={styles.page}>
        <p className={styles.code}>404</p>
        <h1>This page does not exist.</h1>
        <p className={styles.lead}>The address may be mistyped, or the page may have moved.</p>
        <Actions center>
          <Button to="/">Home</Button>
          <Button to="/docs/" variant="secondary">Documentation</Button>
        </Actions>
      </Container>
    </Layout>
  );
}
