import React from 'react';
import { useLocation } from '@docusaurus/router';
import { TitleFormatterProvider } from '@docusaurus/theme-common/internal';

// One rule for every tab: `CXT2 | Page`, with the page part capitalised; the home page is `CXT2`, the docs landing `CXT2 | Docs`.
const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export default function ThemeProviderTitleFormatter({ children }) {
  const { pathname } = useLocation();
  const formatter = ({ title, siteTitle }) => {
    const page = pathname.replace(/\/$/, '') === '/docs' ? 'Docs' : title?.trim();
    return page && page !== siteTitle ? `${siteTitle} | ${cap(page)}` : siteTitle;
  };
  return <TitleFormatterProvider formatter={formatter}>{children}</TitleFormatterProvider>;
}
