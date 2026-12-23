import React from 'react';
import Head from '@docusaurus/Head';
import SearchPage from '@theme-original/SearchPage';

// The search page under the site's title rule
export default function SiteSearchPage(props) {
  return (
    <>
      <SearchPage {...props} />
      <Head><title>CXT2 | Search</title><meta property="og:title" content="CXT2 | Search" /></Head>
    </>
  );
}
