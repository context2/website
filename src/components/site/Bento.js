import React from 'react';
import Link from '@docusaurus/Link';
import { Agents, Audit, Database, FileText, Globe, Guardrails, Lock, Memory, Network, Orgs, Quote, Spaces } from './icons';
import styles from './Bento.module.css';

const DOCS = [
  ['service-deployment', 'engineering', true], ['payments-runbook', 'engineering', true], ['on-call-policy', 'company', true],
  ['q3-forecast', 'finance', false], ['security-incident-review', 'engineering, acl', false],
];

function Tile({ area, i, icon: Icon, title, text, to, children }) {
  return (
    <article className={`${styles.tile} ${styles[`area-${area}`]} cx-reveal`} style={{ '--i': i }}>
      <div className={styles.copy}>
        <h3><Icon size={18} className={styles.icon} /><Link to={to} className={styles.cover}>{title}</Link></h3>
        <p>{text}</p>
      </div>
      <div className={styles.visual} aria-hidden="true">{children}</div>
    </article>
  );
}

// What the gateway does, each with a small picture of it, in a grid of uneven tiles
export default function Bento() {
  return (
    <div className={styles.grid}>
      <Tile area="perm" i={0} icon={Spaces} title="Permissions before ranking" to="/docs/core-concepts/identity-and-access"
        text="Grants and document access lists are applied inside the keyword and vector queries. A document the caller may not read never changes a result, an order, a score or a count.">
        <div className={styles.table}>
          <div className={styles.thead}><span>Document</span><span>Space</span><span>dev-assistant for alice</span></div>
          {DOCS.map(([doc, space, ok]) => (
            <div key={doc} className={styles.tr} data-ok={ok || undefined}>
              <span><FileText size={13} />{doc}</span>
              <span>{space}</span>
              <span className={styles.verdict}>{ok ? 'readable' : <><Lock size={11} /> not searched</>}</span>
            </div>
          ))}
        </div>
      </Tile>

      <Tile area="cite" i={1} icon={Quote} title="Every passage cites its source" to="/docs/core-concepts/retrieval"
        text="Results carry the document, heading path and source URL, sized to a token budget.">
        <div className={styles.cite}>
          <p>Page the on-call lead if the rollback job fails twice.<sup>2</sup></p>
          <span><b>2</b>company / on-call-policy <em>#escalation</em></span>
        </div>
      </Tile>

      <Tile area="guard" i={2} icon={Guardrails} title="Guardrails on the way out" to="/docs/core-concepts/guardrails"
        text="Secrets are redacted. Prompt injection, hidden text and exfiltration links are flagged.">
        <div className={styles.guard}>
          <code><span className={styles.secret}>ghp_8Hq2…xY4</span><span className={styles.redacted}>[REDACTED]</span></code>
          <div className={styles.flags}><span>secret_redacted</span><span>possible_prompt_injection</span></div>
        </div>
      </Tile>

      <Tile area="mem" i={3} icon={Memory} title="Memory per agent and person" to="/docs/userguide/memory"
        text="Agents remember what a person tells them. Nobody else sees it, and forget removes it.">
        <div className={styles.memory}>
          <span className={styles.op}>remember</span><p>I deploy with canary releases</p>
          <span className={styles.owner}><Agents size={13} /> dev-assistant for alice</span>
        </div>
      </Tile>

      <Tile area="audit" i={4} icon={Audit} title="A hash-chained audit log" to="/docs/administrator/observability"
        text="One record per request, denials included. No content, queries or tokens.">
        <ol className={styles.log}>
          <li><time>06:00:00</time><span>search</span><span className={styles.ok}>allow</span></li>
          <li><time>06:00:04</time><span>fetch</span><span className={styles.deny}>deny</span></li>
          <li><time>06:00:09</time><span>recall</span><span className={styles.ok}>allow</span></li>
        </ol>
      </Tile>

      <Tile area="orgs" i={5} icon={Orgs} title="Organizations kept apart" to="/docs/administrator/organizations"
        text="Spaces, tokens, agents, memories and audit records belong to one organization.">
        <div className={styles.tree}>
          <span data-on><Network size={12} /> acme</span>
          <span data-on data-child>acme-eu</span>
          <span><Lock size={11} /> globex, not found</span>
        </div>
      </Tile>

      <Tile area="ways" i={6} icon={Globe} title="MCP, REST and A2A on one gateway" to="/docs/userguide/rest"
        text="The same context, the same permissions and the same audit behind every protocol, with or without an AI gateway in front. Storage is PostgreSQL with pgvector, which you may already run.">
        <div className={styles.ways}>
          <span><b>MCP</b>/mcp</span><span><b>REST</b>/cx/v1</span><span><b>A2A</b>/a2a</span><span><b>OpenAPI</b>3.1</span>
          <span><Database size={13} /><b>PostgreSQL</b>pgvector</span>
        </div>
      </Tile>
    </div>
  );
}
