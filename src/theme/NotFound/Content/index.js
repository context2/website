import React from 'react';
import { Actions, Button, Container } from '@site/src/components/site/ui';
import styles from '../styles.module.css';

// The not-found message, shared by the company 404 and the one inside the documentation.
export default function NotFoundContent({ className }) {
  return (
    <Container className={`${styles.page} ${className || ''}`}>
      <p className={styles.code}>404</p>
      <h1>This page does not exist.</h1>
      <p className={styles.lead}>The address may be mistyped, or the page may have moved.</p>
      <Actions center>
        <Button to="/">Home</Button>
        <Button to="/docs/" variant="secondary">Documentation</Button>
      </Actions>
    </Container>
  );
}
