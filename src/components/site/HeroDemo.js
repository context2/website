import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import Orb from './Orb';
import useInView, { prefersReducedMotion } from './useInView';
import { Audit, CheckBold, Guardrails, Lock, Searching, Spaces, Token } from './icons';
import { Mark } from './Logo';
import styles from './HeroDemo.module.css';

const QUESTION = 'How do we roll back the payments service?';
const PIPELINE = [
  [Token, 'Token', 'dev-assistant, acting for alice'],
  [Spaces, 'Grants', '2 of 3 spaces readable'],
  [Searching, 'Search', 'hybrid, 5 passages, 1,412 tokens'],
  [Guardrails, 'Guardrails', 'secret_redacted on 1 passage'],
  [Audit, 'Audit', 'req_7c1e04a9b2d3 recorded'],
];
const SPACES = [['engineering', true], ['company', true], ['finance', false]];
// How long each stage lasts, in ms: typing, the five checks, the answer, then a hold before the loop starts again
const TIMES = [1500, 650, 750, 800, 650, 1100, 650, 4600];
const FINAL = TIMES.length - 1;

function Status({ state }) {
  return (
    <span className={styles.status} data-state={state}>
      <AnimatePresence initial={false} mode="popLayout">
        {state === 'done' ? (
          <m.span key="done" className={styles.done} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>
            <CheckBold size={10} />
          </m.span>
        ) : (
          <m.span key="wait" className={state === 'run' ? styles.spin : styles.wait} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
        )}
      </AnimatePresence>
    </span>
  );
}

// The product at work, as a loop: an agent asks, the gateway checks the token and grants, searches what may be read,
// guards the passages, answers with sources and writes one audit line. Reduced motion shows the finished request.
export default function HeroDemo() {
  const ref = useRef(null);
  const live = useInView(ref);
  const [stage, setStage] = useState(FINAL);
  const [typed, setTyped] = useState(QUESTION.length);
  const [still, setStill] = useState(true);

  useEffect(() => {
    if (!prefersReducedMotion()) { setStill(false); setStage(0); setTyped(0); }
  }, []);

  useEffect(() => {
    if (still || !live) return undefined;
    if (stage === 0 && typed < QUESTION.length) {
      const id = setTimeout(() => setTyped((n) => n + 1), TIMES[0] / QUESTION.length);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      if (stage === FINAL) { setStage(0); setTyped(0); } else setStage(stage + 1);
    }, stage === 0 ? 260 : TIMES[stage]);
    return () => clearTimeout(id);
  }, [still, live, stage, typed]);

  const step = (i) => (stage > i + 1 || stage === FINAL ? 'done' : stage === i + 1 ? 'run' : 'wait');
  const shown = (n) => stage >= n;

  return (
    <div ref={ref} className={styles.frame} role="img"
      aria-label="An agent acting for a person asks how to roll back the payments service. The gateway checks its token and grants, searches only the engineering and company spaces, redacts a secret from one passage, answers with two cited sources and writes one audit record. The finance space is never searched.">
      <div className={styles.bar} aria-hidden="true">
        <Mark size={16} className={styles.mark} />
        <span className={styles.crumb}>acme <i>/</i> Playground</span>
        <span className={styles.live}><span />Live</span>
      </div>

      <div className={styles.grid} aria-hidden="true">
        <section className={styles.panel}>
          <p className={styles.label}>Request</p>
          <div className={styles.agent}>
            <Orb name="dev-assistant" size={30} />
            <div><b>dev-assistant</b><small>acting for alice</small></div>
            <span className={styles.chip}>MCP</span>
          </div>
          <div className={styles.question}>
            <span>{QUESTION.slice(0, typed)}</span>
            {stage === 0 && <span className={styles.caret} />}
          </div>
          <code className={styles.call}>search(query, top_k=5, token_budget=2000)</code>
        </section>

        <section className={styles.panel}>
          <p className={styles.label}>Context Gateway</p>
          <ol className={styles.pipeline}>
            {PIPELINE.map(([Icon, title, text], i) => (
              <li key={title} data-state={step(i)}>
                <Status state={step(i)} />
                <Icon size={16} className={styles.stepIcon} />
                <b>{title}</b>
                <small>{text}</small>
              </li>
            ))}
          </ol>
          <div className={styles.spaces}>
            {SPACES.map(([name, ok]) => (
              <span key={name} data-ok={ok || undefined} data-on={shown(3) || undefined}>
                {!ok && <Lock size={11} />}{name}
              </span>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <p className={styles.label}>Answer</p>
          <div className={styles.answer} data-on={shown(6) || undefined}>
            <p>Run the rollback job for the release, then check health on the status page.<sup>1</sup> The job reads <code>DEPLOY_TOKEN=[REDACTED]</code> from the vault.<sup>2</sup></p>
            <ol className={styles.sources}>
              <li><b>1</b><span>engineering / payments-runbook</span></li>
              <li><b>2</b><span>engineering / service-deployment</span></li>
            </ol>
          </div>
          <p className={styles.flag} data-on={shown(5) || undefined}><Guardrails size={14} /> 1 secret redacted before it left the gateway</p>
        </section>
      </div>

      <div className={styles.audit} data-on={shown(7) || undefined} aria-hidden="true">
        <span className={styles.auditTag}>audit</span>
        <code>{'{"op":"search","agent":"dev-assistant","user":"alice","spaces":["engineering","company"],"policy":{"deny":["read:finance"]}}'}</code>
      </div>
    </div>
  );
}
