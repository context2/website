import React from 'react';
import Layout from '@site/src/components/site/Layout';
import { PageHero, Section } from '@site/src/components/site/ui';
import UseCaseList from '@site/src/components/site/UseCaseList';
import { useCases } from '@site/src/data/useCases';

const url = 'https://contextgw.cxt2.xyz';
const ld = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Context Gateway use cases',
  itemListElement: useCases.map((u, i) => ({ '@type': 'ListItem', position: i + 1, name: u.name, url: `${url}/use-cases/${u.slug}` })),
};

export default function UseCases() {
  return (
    <Layout title="Use cases" description="How teams use Context Gateway: support agents, company knowledge assistants, coding assistants, compliance and audit, multi-tenant SaaS and agent-to-agent tools." jsonLd={ld}>
      <PageHero eyebrow="Use cases" title="Where agents need private knowledge, and limits on it."
        lead="Each use case shows the problem, how the gateway handles it step by step, and the configuration from the documentation." />
      <Section labelledBy="list">
        <h2 id="list" className="sr-only">Use cases</h2>
        <UseCaseList />
      </Section>
    </Layout>
  );
}
