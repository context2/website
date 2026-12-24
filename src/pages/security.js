import React from 'react';
import Link from '@docusaurus/Link';
import { Audit, Database, Guardrails, Orgs, Skills, Spaces, Token } from '@site/src/components/site/icons';
import Layout from '@site/src/components/site/Layout';
import { Actions, Button, Card, Head, PageHero, Section, useAnchor } from '@site/src/components/site/ui';
import { ADVISORY } from '@site/src/components/site/links';
import styles from './security.module.css';

const AREAS = [
  {
    id: 'identity', icon: Token, title: 'Identity',
    lead: 'Every call carries a token, and the gateway checks it itself.',
    points: [
      'Every request needs a bearer token, even behind another gateway. Identity comes only from the token, never from headers.',
      'Agents get short opaque tokens or signed JWTs issued by the gateway. Signed tokens use asymmetric algorithms only.',
      'People sign in with single sign-on over OpenID Connect. Their role comes from the identity provider at every sign-in.',
      'A revoked token is refused on its next request, and a person disabled at the provider loses their sessions at once.',
    ],
    doc: ['Identity and access', '/docs/core-concepts/identity-and-access'],
  },
  {
    id: 'permissions', icon: Spaces, title: 'Permissions',
    lead: 'Access is decided before anything is searched or ranked.',
    points: [
      'Each space has its own read and write grants, by agent, person, group or role. Groups can hold users, agents and other groups, up to five levels deep.',
      'Documents keep the permissions they have at the source: Confluence restrictions, SharePoint, OneDrive and Google Drive sharing, Zendesk segments. A file whose permissions cannot be mapped is skipped.',
      'When an agent acts for a person, it sees only what both of them may read.',
      'The filter runs inside every query, so a document a caller may not read never changes results, order, scores or counts.',
      'An optional Open Policy Agent can only narrow access, and it fails closed: an error or a timeout denies.',
      'A forbidden space and an unknown one get the same answer, so a caller cannot probe for what exists.',
    ],
    doc: ['Groups', '/docs/cloud/groups'],
  },
  {
    id: 'isolation', icon: Orgs, title: 'Tenant isolation',
    lead: 'Each organization is kept apart from every other on the same gateway.',
    points: [
      'An organization holds its own spaces, documents, tokens, agents, memories and audit records.',
      'A token belongs to one organization. An admin reaches their organization and the ones inside it; nothing reaches a parent or a sibling.',
      'Anything in another organization is invisible: not found, not listed and not counted.',
      'On the managed service, the organization is enforced on every call, and a token without one never gains wider access.',
      'A suspended organization refuses every call and keeps its data.',
      'On the managed service, a space\'s read and write lists offer the organization\'s own groups, users and registered agents, and Everyone. There is no free text and no role grants.',
    ],
    doc: ['Organizations', '/docs/administrator/organizations'],
  },
  {
    id: 'guardrails', icon: Guardrails, title: 'Guardrails',
    lead: 'Retrieved content is treated as untrusted data, never as instructions.',
    points: [
      'By default, secrets are redacted and prompt injection, invisible text, unsafe markup and data exfiltration links are flagged before content is returned.',
      'Redaction happens on the way out; the stored source text is not changed.',
      'Spaces from outside sources get stricter checks, and flagged content from them never enters an augmented prompt.',
      'Content flagged at ingest can be quarantined so it is never indexed.',
      'On the managed service, each organization\'s admin sets request limits at or below the plan and orders the checks that run on answers. Secret masking, space and document access and the boundary between organizations always run.',
    ],
    note: 'Detectors flag or redact what they recognise. They reduce risk but are not a security boundary on their own, so design agents to treat retrieved text as untrusted.',
    doc: ['Organization guardrails', '/docs/cloud/organization-guardrails'],
  },
  {
    id: 'audit', icon: Audit, title: 'Audit',
    lead: 'One record for every operation, denials included.',
    points: [
      'A record names who asked, the operation, the spaces and documents involved and the policy decision.',
      'Records never hold content, queries, tokens or error messages.',
      'The log is a hash chain: a changed, removed or reordered line is detected when the chain is verified.',
      'When an admin reaches content only because of their role, the record says so.',
      'On a self-hosted gateway, audit lines are kept for 7 days by default, and you choose the retention.',
    ],
    doc: ['Observability', '/docs/administrator/observability'],
  },
  {
    id: 'skills', icon: Skills, title: 'Skills are scanned',
    lead: 'Every skill version is checked before an agent can load it.',
    points: [
      'Skills from public sources can contain risky instructions, and agents tend to follow what a skill says.',
      'Each version is scanned on publish, import, upload and update for secrets, prompt-injection text, hidden characters, exfiltration patterns, destructive commands, obfuscation, path tricks, wider tool access than the last version, hooks, borrowed names and look-alike names.',
      'Each version gets a pass, warn or block result, with the file, the line and a plain reason. A blocked version is quarantined and never served.',
      'Each organization sets its own policy: the levels that block and warn, trusted hosts, rules on or off, and audited suppressions. Some rules are locked on. The gateway serves a skill\'s text and never runs its scripts.',
    ],
    note: 'No findings is not proof of safety. The scan catches known patterns; review skills from sources you do not know.',
    doc: ['Skills', '/docs/cloud/skills'],
  },
  {
    id: 'data', icon: Database, title: 'Data handling',
    lead: 'What is kept, where it is kept, and what is never recorded.',
    points: [
      'Documents, their access lists and their search index live together in PostgreSQL, so a document and its index entries are written and deleted together.',
      'Usage is metered as counts only, such as searches and requests, never content or queries.',
      'A memory belongs to one agent and person. Nobody else sees it, and it can be forgotten on request.',
      'Optional intelligence features only add evidence. Access is still decided by tokens, grants and policy, and each decision is recorded without its content.',
      'Self-hosted, content is stored in your own database, and the default search models run inside the gateway with no external service.',
    ],
    doc: ['Storage', '/docs/administrator/storage'],
  },
];

function Area({ id, icon: Icon, title, lead, points, note, doc }) {
  useAnchor(id);
  return (
    <article id={id} className={styles.area} aria-labelledby={`${id}-title`}>
      <div className={styles.side}>
        <span className={styles.icon}><Icon size={20} /></span>
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{lead}</p>
        <Link to={doc[1]} className={styles.more}>Read: {doc[0]}</Link>
      </div>
      <div>
        <ul className={styles.points}>{points.map((p) => <li key={p}>{p}</li>)}</ul>
        {note && <p className={styles.caveat}>{note}</p>}
      </div>
    </article>
  );
}

export default function Security() {
  return (
    <Layout title="Security" description="How Context Gateway decides who may read what: identity, permissions, tenant isolation, guardrails, audit and data handling, in plain language." image="img/og/security.jpg">
      <PageHero eyebrow="Security" title="Security that starts with who may read what."
        lead="Context Gateway sits between your agents and your knowledge, so permissions are part of every query. This page explains how it works, from the product's documentation." />

      <Section labelledBy="areas-title">
        <h2 id="areas-title" className="sr-only">How the gateway protects your content</h2>
        <nav className={styles.toc} aria-label="On this page">
          {AREAS.map((a) => <a key={a.id} href={`#${a.id}`}>{a.title}</a>)}
          <a href="#report">Report a vulnerability</a>
        </nav>
        <div className={styles.areas}>
          {AREAS.map((a) => <Area key={a.id} {...a} />)}
        </div>
      </Section>

      <Section id="report" tone="subtle" labelledBy="report-title">
        <div className={styles.report}>
          <Head id="report-title" eyebrow="Disclosure" title="Report a vulnerability."
            lead="Please do not open a public issue. Report it privately on GitHub, which sends it to the maintainers only." />
          <Card>
            <ol className={styles.steps}>
              <li>Open a private report on the Context Gateway repository.</li>
              <li>Include the version from <code>/cx/v1/health</code>, the steps to reproduce and the impact.</li>
              <li>Remove real tokens and secrets before you send it.</li>
            </ol>
            <Actions><Button href={ADVISORY}>Report privately on GitHub</Button></Actions>
            <p className={styles.fine}>Security fixes go into the latest release. This page describes how the software behaves; it is not a certification or an audit report.</p>
          </Card>
        </div>
      </Section>
    </Layout>
  );
}
