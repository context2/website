import { plans } from '@site/src/data/plans';

const url = 'https://contextgw.cxt2.xyz';

// Structured data for search engines: the product and its public plans.
export const softwareLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Context Gateway',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Linux, Docker, Kubernetes; managed cloud',
  description: 'One place for what your company knows: people ask their documents and get answers with sources, and their agents use the same spaces and permissions over MCP, REST and A2A.',
  url: `${url}/products`,
  publisher: { '@type': 'Organization', name: 'CXT2', url },
  offers: plans.map((p) => ({ '@type': 'Offer', name: p.name, price: String(p.price), priceCurrency: 'USD', url: `${url}/pricing` })),
};
