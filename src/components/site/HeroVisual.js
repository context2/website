import React from 'react';
import { PiCheckBold, PiFileText, PiLockSimple, PiRobot, PiShieldCheck } from 'react-icons/pi';
import styles from './HeroVisual.module.css';

const CHECKS = [
  ['Token', 'dev-assistant, for alice'],
  ['Grants', 'engineering, company'],
  ['Guardrails', 'passed, nothing redacted'],
  ['Audit', 'one record, no content'],
];
const SPACES = [['engineering', true], ['company', true], ['finance', false]];

// One request through the gateway, drawn from the product's own behaviour: grants decide the spaces, the answer carries its sources.
export default function HeroVisual() {
  return (
    <div className={styles.frame} role="img" aria-label="An agent acting for a person asks how to roll back a deployment. The gateway checks its token, grants and guardrails, searches only the engineering and company spaces, leaves finance out, records the request, and answers with two cited sources.">
      <div className={styles.top} aria-hidden="true">
        <span className={styles.tag}>MCP</span>
        <span className={styles.path}>search</span>
        <span className={styles.ms}>200 OK</span>
      </div>
      <div className={styles.flow} aria-hidden="true">
        <div className={`${styles.col} ${styles.ask}`}>
          <p className={styles.label}>Agent</p>
          <div className={styles.who}>
            <span className={styles.avatar}><PiRobot size={16} /></span>
            <span><b>dev-assistant</b><small>acting for alice</small></span>
          </div>
          <p className={styles.question}>How do we roll back a deployment?</p>
        </div>
        <span className={styles.beam} />
        <div className={`${styles.col} ${styles.gate}`}>
          <p className={styles.label}>Context Gateway</p>
          <ul className={styles.checks}>
            {CHECKS.map(([name, text], i) => (
              <li key={name} style={{ '--i': i }}>
                <span className={styles.tick}><PiCheckBold size={10} /></span>
                <b>{name}</b><small>{text}</small>
              </li>
            ))}
          </ul>
        </div>
        <span className={styles.beam} />
        <div className={`${styles.col} ${styles.spaces}`}>
          <p className={styles.label}>Spaces</p>
          <ul>
            {SPACES.map(([name, ok]) => (
              <li key={name} data-ok={ok || undefined}>
                {ok ? <PiFileText size={14} /> : <PiLockSimple size={14} />}
                <span>{name}</span>
                <small>{ok ? 'searched' : 'not searched'}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.answer} aria-hidden="true">
        <p>Run the rollback job for the release, then confirm health on the status page.<sup>1</sup> Page the on-call lead if the job fails twice.<sup>2</sup></p>
        <ol>
          <li><b>1</b>engineering / service-deployment</li>
          <li><b>2</b>company / on-call-policy</li>
        </ol>
        <p className={styles.passed}><PiShieldCheck size={15} /> Finance was never searched, so it never shaped the answer.</p>
      </div>
    </div>
  );
}
