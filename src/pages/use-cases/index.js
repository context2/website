import React from 'react';
import Layout from '@site/src/components/site/Layout';
import { BoxLink, PageHero, Section } from '@site/src/components/site/ui';
import UseCaseGrid from '@site/src/components/site/UseCaseGrid';
import { CONSOLE } from '@site/src/components/site/links';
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
    <Layout title="Use cases" description="How teams use Context Gateway: a knowledge base people can ask, shared skills, support agents, company assistants, coding assistants, compliance and audit, multi-tenant SaaS and agent tools." jsonLd={ld}>
      <PageHero eyebrow="Use cases" title="Private knowledge, for the people and agents allowed to read it."
        lead="Each use case shows the problem, how Context Gateway handles it step by step, and what it uses, from the documentation."
        visual="playground-window" visualAlt="The Playground with results for a question, each with its document and space."
        overlay="space-access" overlayAlt="The Access tab of a space: who may read and who may write it."
        boxes={<><BoxLink href={CONSOLE} strong sub="Hosted. Basic is $0 a month.">Start free</BoxLink><BoxLink to="/contact" sub="Tell us what you need">Talk to us</BoxLink></>} />
      <Section labelledBy="list" flush>
        <h2 id="list" className="sr-only">Use cases</h2>
        <UseCaseGrid />
      </Section>
    </Layout>
  );
}
