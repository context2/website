import React from 'react';
import Link from '@docusaurus/Link';
import { Audit, Database, Guardrails, Lock, Orgs, SkillScan, Spaces, Token } from '@site/src/components/site/icons';
import Layout from '@site/src/components/site/Layout';
import { Actions, BoxLink, Button, Head, PageHero, Section, useAnchor } from '@site/src/components/site/ui';
import Rows from '@site/src/components/site/Rows';
import { ADVISORY } from '@site/src/components/site/links';
import styles from './security.module.css';

const GLANCE = [
  [Lock, 'Encrypted in transit', 'The console, the API and client connections to the hosted service use HTTPS.'],
  [Orgs, 'Organization boundary', 'Always enforced. Nothing in one organization is visible to another.'],
  [Spaces, 'Read and write grants', 'Each space names who may read and who may write, by group, person or agent.'],
  [Guardrails, 'Secret masking, always on', 'Keys, tokens and passwords are masked in answers and cannot be turned off.'],
  [SkillScan, 'Skills scanned first', 'Every skill version is checked before an agent can load it. The gateway never runs one.'],
  [Audit, 'An audit log', 'One line for every request, denials included, without its content.'],
];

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
    id: 'isolation', icon: Orgs, title: 'Organization boundary',
    lead: 'Each organization is kept apart from every other on the same gateway.',
    points: [
      'An organization holds its own spaces, documents, tokens, agents, memories and audit records.',
      'A token belongs to one organization. An admin reaches their organization and the ones inside it; nothing reaches a parent or a sibling.',
      'Anything in another organization is invisible: not found, not listed and not counted.',
      'On the managed service, the organization is enforced on every call, and a token without one never gains wider access.',
      'A suspended organization refuses every call and keeps its data.',
      'On the managed service, an access list offers only the organization\'s own groups, users and registered agents. There is no free text, no wildcard and no roles.',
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
    id: 'skills', icon: SkillScan, title: 'Skills',
    lead: 'Skills are checked before any agent can load them, and the gateway never runs them.',
    points: [
      'Every skill version is read by 33 checks before it is served: secrets, hidden text, orders to agents, risky commands, encoded payloads, programs, look-alike names, tool access and more. No outside service is used.',
      'A version that reaches the block level is quarantined and never served. Skills are checked again when the checks change, once a day, and after a policy change.',
      'Each organization sets its block and warn levels and trusted sites, and can silence a finding only with a recorded reason. Platform checks stay on.',
      'Reading a skill needs a grant, publishing needs the developer or admin role and a write grant, and another organization never sees a skill. Every load is audited.',
      'The gateway only serves text: instructions and files. It never runs a skill, a script or a command.',
    ],
    doc: ['Skill security', '/docs/administrator/skill-security'],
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
    id: 'data', icon: Database, title: 'Data handling',
    lead: 'What is kept, where it is kept, and what is never recorded.',
    points: [
      'Documents, their access lists and their search index live together in PostgreSQL, so a document and its index entries are written and deleted together.',
      'Usage is metered as counts only, such as searches and requests, never content or queries.',
      'A memory belongs to one agent and person. Nobody else sees it, and it can be forgotten on request.',
      'Optional intelligence features only add evidence. Access is still decided by tokens, grants and policy, and each decision is recorded without its content.',
      'Content travels over HTTPS. At rest it is kept apart by organization and access rules; whether the disks underneath are encrypted depends on the host.',
      'Self-hosted, content is stored in your own database, and the default search runs inside the gateway with no external service.',
    ],
    doc: ['Storage', '/docs/administrator/storage'],
  },
];

function Area({ id, title, lead, points, note, doc }) {
  useAnchor(id);
  return (
    <article id={id} className={styles.area} aria-labelledby={`${id}-title`}>
      <div className={styles.side}>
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
    <Layout title="Security" description="How Context Gateway decides who may read what: identity, permissions, organization boundaries, guardrails, skill checks, audit and data handling, in plain language." image="img/og/security.jpg">
      <PageHero eyebrow="Security" title="Security that starts with who may read what."
        lead="People and agents reach your knowledge through one gateway, so permissions are part of every query. This page says what the software does, from its documentation, and nothing more."
        visual="audit" visualAlt="The audit log: requests over the last day and a table of who asked what, with succeeded and denied requests."
        overlay="guardrails-always" overlayAlt="Guardrails that are always on: space access, document access, organization boundary and secret masking."
        boxes={<><BoxLink href="#identity" strong sub="Identity, permissions, guardrails, skills, audit">Read how it works</BoxLink><BoxLink href={ADVISORY} sub="Privately, on GitHub">Report a vulnerability</BoxLink></>} />

      <Section labelledBy="glance-title" flush>
        <h2 id="glance-title" className="sr-only">At a glance</h2>
        <Rows items={GLANCE.map(([, title, text]) => ({ title, text }))} />
      </Section>

      <Section labelledBy="areas-title">
        <Head id="areas-title" eyebrow="In detail" title="How Context Gateway protects your content." />
        <nav className={styles.toc} aria-label="On this page">
          {AREAS.map((a) => <a key={a.id} href={`#${a.id}`}>{a.title}</a>)}
          <a href="#report">Report a vulnerability</a>
        </nav>
        <div className={styles.areas}>
          {AREAS.map((a) => <Area key={a.id} {...a} />)}
        </div>
      </Section>

      <Section id="report" labelledBy="report-title">
        <div className={styles.report}>
          <Head id="report-title" eyebrow="Disclosure" title="Report a vulnerability."
            lead="Please do not open a public issue. Report it privately on GitHub, which sends it to the maintainers only." />
          <div className={styles.reportBox}>
            <ol className={styles.steps}>
              <li>Open a private report on the Context Gateway repository.</li>
              <li>Include the version from <code>/cx/v1/health</code>, the steps to reproduce and the impact.</li>
              <li>Remove real tokens and secrets before you send it.</li>
            </ol>
            <Actions><Button href={ADVISORY}>Report privately on GitHub</Button></Actions>
            <p className={styles.fine}>Security fixes go into the latest release. This page describes how the software behaves. It is not a certification or an audit report, and we hold no certifications today.</p>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
