import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import { Agents, Audit, Chat, Database, Guardrails, Lock, Spaces, Token } from './icons';
import styles from './HowItWorks.module.css';

const STEPS = [
  ['An agent asks', 'The agent calls search over MCP, REST or A2A with its bearer token. Behind an AI gateway or not, the gateway checks the token itself.', '/docs/get-started/connect-an-agent'],
  ['The token says who is asking', 'Identity comes only from the token: the agent, the person it acts for, their groups and roles. Never from headers.', '/docs/core-concepts/identity-and-access'],
  ['Grants and policy pick the spaces', 'Space grants decide where the caller may read. With a person in the token, both the agent and the person must pass. Open Policy Agent can only narrow this, and fails closed.', '/docs/administrator/policy'],
  ['Search runs inside what is allowed', 'Keyword and vector search run in one PostgreSQL query, already limited by the access lists. Then reranking, de-duplication and the token budget.', '/docs/core-concepts/retrieval'],
  ['Guardrails check what leaves', 'Secrets are redacted and risky content is flagged. Each passage goes back with its source, ready to cite.', '/docs/core-concepts/guardrails'],
  ['One audit line is written', 'Who asked, for whom, which spaces and documents, and what was denied. Never the content or the query.', '/docs/administrator/observability'],
];
const NODES = [
  [Agents, 'dev-assistant', 'MCP search'],
  [Token, 'Token', 'agent + alice'],
  [Lock, 'Grants and policy', 'engineering, company'],
  [Database, 'Search', 'filtered, then ranked'],
  [Guardrails, 'Guardrails', '1 secret redacted'],
  [Audit, 'Audit', 'req_7c1e04a9b2d3'],
];

// A diagram that stays in view while the steps scroll past it; each step lights the part of the request it explains.
export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.step)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className={styles.wrap}>
      <ol className={styles.steps}>
        {STEPS.map(([title, text, to], i) => (
          <li key={title} ref={(el) => { refs.current[i] = el; }} data-step={i} data-on={active === i || undefined}>
            <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <Link to={to} className={styles.more}>Read more</Link>
          </li>
        ))}
      </ol>
      <div className={styles.sticky}>
        <div className={styles.diagram} role="img" aria-label="A request goes from the agent through token, grants and policy, search, and guardrails, and every request writes one audit line.">
          {NODES.map(([Icon, title, detail], i) => (
            <div key={title} className={styles.node} data-state={i < active ? 'past' : i === active ? 'now' : 'next'} style={{ '--i': i }}>
              <span className={styles.nodeIcon}><Icon size={16} /></span>
              <b>{title}</b>
              <small>{detail}</small>
              {i === 3 && (
                <span className={styles.spaces}>
                  <em data-ok>engineering</em><em data-ok>company</em><em><Lock size={10} />finance</em>
                </span>
              )}
            </div>
          ))}
          <div className={styles.answer} data-on={active >= 4 || undefined}>
            <Chat size={14} /> Answer with 2 cited passages
          </div>
          <div className={styles.space}><Spaces size={14} /> Step {active + 1} of {STEPS.length}</div>
        </div>
      </div>
    </div>
  );
}
