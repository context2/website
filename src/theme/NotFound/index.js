import React from 'react';
import Layout from '@site/src/components/site/Layout';
import NotFoundContent from './Content';

// The page for an address that does not exist, in the company frame.
export default function NotFound() {
  return (
    <Layout title="Page not found" description="This page does not exist.">
      <NotFoundContent />
    </Layout>
  );
}
