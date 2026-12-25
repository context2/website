import React from 'react';
import Head from '@docusaurus/Head';
import ErrorBoundary from '@docusaurus/ErrorBoundary';
import { PageMetadata, SkipToContentFallbackId } from '@docusaurus/theme-common';
import LayoutProvider from '@theme/Layout/Provider';
import SkipToContent from '@theme/SkipToContent';
import ErrorPageContent from '@theme/ErrorPageContent';
import Header from './Header';
import MotionProvider from './Motion';
import './site.css';
import Footer from './Footer';
import styles from './Layout.module.css';

// The company pages' frame: its own header and footer around the page, with the page's title, description, image and structured data.
export default function SiteLayout({ title, description, image = 'img/og/default.jpg', jsonLd, children }) {
  return (
    <LayoutProvider>
      <PageMetadata title={title} description={description} image={image} />
      <Head>
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="CXT2" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
      </Head>
      <SkipToContent />
      <MotionProvider>
        <div className={`cx-site ${styles.site}`}>
          <div className="cx-grid" aria-hidden="true" />
          <Header />
          <main id={SkipToContentFallbackId} className={`${styles.main} cx-page`} tabIndex={-1}>
            <ErrorBoundary fallback={(params) => <ErrorPageContent {...params} />}>{children}</ErrorBoundary>
          </main>
          <Footer />
        </div>
      </MotionProvider>
    </LayoutProvider>
  );
}
