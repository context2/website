const { themes } = require('prism-react-renderer');

const url = 'https://contextgw.cxt2.xyz';
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CXT2',
  url,
  logo: `${url}/img/icon-512.png`,
  sameAs: ['https://github.com/context2'],
};

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: 'CXT2',
  titleDelimiter: '|',
  tagline: 'One place for what your company knows, for people and their agents',
  favicon: 'img/favicon.ico?v=4',
  url,
  baseUrl: '/',
  organizationName: 'context2',
  projectName: 'contextgw',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',
  markdown: { format: 'detect', mermaid: true, hooks: { onBrokenMarkdownLinks: 'throw' } },
  headTags: [
    { tagName: 'link', attributes: { rel: 'icon', type: 'image/svg+xml', href: '/img/favicon.svg?v=4' } },
    { tagName: 'link', attributes: { rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png?v=4' } },
    { tagName: 'link', attributes: { rel: 'manifest', href: '/site.webmanifest?v=4' } },
    { tagName: 'meta', attributes: { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' } },
    { tagName: 'meta', attributes: { name: 'theme-color', content: '#050607', media: '(prefers-color-scheme: dark)' } },
    { tagName: 'script', attributes: { type: 'application/ld+json' }, innerHTML: JSON.stringify(organization) },
  ],
  plugins: [require.resolve('./src/plugins/plugin-pages.js'), require.resolve('./src/plugins/docs-index.js'), require.resolve('./src/plugins/changelog.js')],
  themes: [
    '@docusaurus/theme-mermaid',
    ['@easyops-cn/docusaurus-search-local', { hashed: true, indexBlog: false, docsRouteBasePath: '/docs', searchBarPosition: 'right' }],
  ],
  presets: [['classic', {
    docs: { sidebarPath: require.resolve('./sidebars.js'), editUrl: 'https://github.com/context2/website/edit/main/' },
    blog: false,
    theme: { customCss: require.resolve('./src/css/custom.css') },
    sitemap: { lastmod: 'date', changefreq: null, priority: null, ignorePatterns: ['/search', '/404'] },
  }]],
  themeConfig: {
    colorMode: { defaultMode: 'dark', respectPrefersColorScheme: false },
    docs: { sidebar: { autoCollapseCategories: true, hideable: true } },
    image: 'img/og/default.jpg',
    metadata: [{ name: 'twitter:card', content: 'summary_large_image' }],
    navbar: {
      title: 'CXT2',
      logo: { alt: 'CXT2', src: 'img/logo-light.svg', srcDark: 'img/logo-dark.svg', href: '/', width: 24, height: 24 },
      items: [
        { to: '/docs/', label: 'Docs', position: 'left', activeBaseRegex: '^/docs(?!/reference|/releases)' },
        { to: '/docs/reference', label: 'Reference', position: 'left', activeBaseRegex: '^/docs/reference' },
        { to: '/docs/releases', label: 'Changelog', position: 'left' },
        { to: '/products', label: 'Product', position: 'right' },
        { to: '/developers', label: 'Developers', position: 'right' },
        { to: '/pricing', label: 'Pricing', position: 'right' },
        { href: 'https://console.cxt2.xyz', label: 'Sign in', position: 'right', className: 'navbar-signin' },
        { href: 'https://console.cxt2.xyz', label: 'Start free', position: 'right', className: 'navbar-cta' },
      ],
    },
    prism: { theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['bash', 'json', 'yaml', 'python', 'rego', 'toml'] },
  },
};
