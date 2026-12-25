import React, { useId, useState } from 'react';
import { PiBookOpenText, PiFileText, PiFunnel, PiKey, PiPlugsConnected, PiRobot, PiShieldCheck, PiStack, PiUsers, PiUserCheck } from 'react-icons/pi';
import styles from './FlowDiagram.module.css';

// An icon for each check, chosen by what its words say; no two rows share one
const CHECK_ICONS = [
  [/reader|people|person|group|single sign-on|segment/i, PiUsers],
  [/document|access|permission|grant/i, PiKey],
  [/source|cite|shown/i, PiBookOpenText],
  [/guardrail|scan|check/i, PiShieldCheck],
  [/agent and person|delegat|acting/i, PiUserCheck],
  [/version|memory|pair/i, PiStack],
  [/filter|ranking/i, PiFunnel],
];
const FALLBACK = [PiUsers, PiKey, PiShieldCheck, PiBookOpenText, PiStack, PiFunnel];
function iconsFor(checks) {
  const used = new Set();
  return checks.map((c) => {
    const hit = CHECK_ICONS.find(([re, I]) => re.test(c) && !used.has(I));
    const I = hit ? hit[1] : FALLBACK.find((f) => !used.has(f));
    used.add(I);
    return I;
  });
}

const H = 48; // every node
const GAP = 16; // between rows
const TOP = 36; // room for the column labels

// Where every node sits, for a wide (three columns) or narrow (stacked) frame
function layout(nSources, nChecks, nClients, narrow) {
  if (!narrow) {
    const W = 960; const nodeW = 256; const cols = [0, (W - nodeW) / 2, W - nodeW];
    const block = (nChecks + 1) * H + nChecks * GAP + 2 * GAP; // a title row and the checks, inside a padded frame
    const height = TOP + Math.max(block, nSources * H + (nSources - 1) * GAP, nClients * H + (nClients - 1) * GAP);
    const mid = TOP + (height - TOP) / 2;
    const stack = (n) => Array.from({ length: n }, (_, i) => mid - (n * H + (n - 1) * GAP) / 2 + i * (H + GAP));
    const bTop = mid - block / 2;
    return {
      W, height, nodeW, narrow,
      labels: [[cols[0], 'Sources'], [cols[1], 'Context Gateway'], [cols[2], 'Who asks']],
      sources: stack(nSources).map((y) => ({ x: cols[0], y })),
      block: { x: cols[1], y: bTop, w: nodeW, h: block },
      checks: Array.from({ length: nChecks }, (_, i) => ({ x: cols[1] + GAP, y: bTop + GAP + (i + 1) * (H + GAP), w: nodeW - 2 * GAP })),
      title: { x: cols[1] + GAP, y: bTop + GAP },
      clients: stack(nClients).map((y) => ({ x: cols[2], y })),
    };
  }
  // Stacked: a spine at the left joins the sources to the gateway and the gateway to each client
  const W = 360; const IN = 32; const step = H + GAP;
  let y = TOP;
  const sources = Array.from({ length: nSources }, () => { const n = { x: IN, y, w: W - IN }; y += step; return n; });
  const block = { x: 0, y: y + 28, w: W, h: (nChecks + 1) * H + nChecks * GAP + 2 * GAP };
  const title = { x: GAP, y: block.y + GAP };
  const checks = Array.from({ length: nChecks }, (_, i) => ({ x: GAP, y: block.y + GAP + (i + 1) * step, w: W - 2 * GAP }));
  y = block.y + block.h + 28 + TOP - 8;
  const clients = Array.from({ length: nClients }, () => { const n = { x: IN, y, w: W - IN }; y += step; return n; });
  return {
    W, height: y - GAP, nodeW: W - IN, narrow,
    labels: [[IN, 'Sources', 14], [IN, 'Context Gateway', block.y - 14], [IN, 'Who asks', clients[0].y - 14]],
    sources, block, title, checks, clients,
  };
}

// Paths: every source into the gateway's entry, the gateway's exit out to every client
function paths(L) {
  const { block } = L;
  if (!L.narrow) {
    const inX = block.x; const inY = block.y + block.h / 2; const outX = block.x + block.w;
    const step = (x1, y1, x2, y2) => { const m = (x1 + x2) / 2; return `M${x1} ${y1} C${m} ${y1}, ${m} ${y2}, ${x2} ${y2}`; };
    return {
      ins: L.sources.map((s) => step(s.x + L.nodeW, s.y + H / 2, inX - 2, inY)),
      outs: L.clients.map((c) => step(outX, inY, c.x - 2, c.y + H / 2)),
    };
  }
  const spine = 12;
  return {
    ins: L.sources.map((n) => `M${n.x} ${n.y + H / 2} L${spine} ${n.y + H / 2} L${spine} ${block.y - 2}`),
    outs: L.clients.map((c) => `M${spine} ${block.y + block.h} L${spine} ${c.y + H / 2} L${c.x - 2} ${c.y + H / 2}`),
  };
}

function Node({ x, y, w, icon: Icon, text, active, tone }) {
  return (
    <g className={`${styles.node} ${active ? styles.active : ''} ${tone ? styles[tone] : ''}`}>
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={H - 1} rx="6" />
      <Icon x={x + 14} y={y + (H - 20) / 2} width="20" height="20" className={styles.icon} aria-hidden="true" />
      <text x={x + 46} y={y + H / 2} dominantBaseline="central">{text}</text>
    </g>
  );
}

function Figure({ L, d, sources, checks, icons, clients, active, id }) {
  const P = paths(L);
  return (
    <svg viewBox={`-1 -1 ${L.W + 2} ${L.height + 2}`} className={`${styles.svg} ${L.narrow ? styles.narrow : styles.wide}`} aria-hidden="true" focusable="false">
      <defs>
        <marker id={`${id}-a`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0.5L7.5 4L0 7.5z" className={styles.head} /></marker>
        <marker id={`${id}-b`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0.5L7.5 4L0 7.5z" className={styles.headOn} /></marker>
      </defs>
      {L.labels.map(([x, t, y]) => <text key={t} x={x} y={y ?? 14} className={styles.label}>{t.toUpperCase()}</text>)}
      {P.ins.map((p, i) => <path key={`i${i}`} d={p} className={`${styles.link} ${styles.on}`} markerEnd={`url(#${id}-b)`} />)}
      {P.outs.map((p, i) => <path key={`o${i}`} d={p} className={`${styles.link} ${i === active ? styles.on : ''}`} markerEnd={`url(#${id}-${i === active ? 'b' : 'a'})`} />)}
      {L.sources.map((s, i) => <Node key={sources[i]} x={s.x} y={s.y} w={s.w || L.nodeW} icon={PiFileText} text={sources[i]} />)}
      <rect x={L.block.x + 0.5} y={L.block.y + 0.5} width={L.block.w - 1} height={L.block.h - 1} rx="8" className={styles.block} />
      <text x={L.title.x + 2} y={L.title.y + H / 2} dominantBaseline="central" className={styles.title}>Checks on every request</text>
      {L.checks.map((c, i) => <Node key={checks[i]} x={c.x} y={c.y} w={c.w} icon={icons[i]} text={checks[i]} />)}
      {L.clients.map((c, i) => <Node key={clients[i][1]} x={c.x} y={c.y} w={c.w || L.nodeW} icon={clients[i][0]} text={clients[i][1]} active={i === active} />)}
    </svg>
  );
}

// Sources flow into the gateway's checks and out to both people and agents; a toggle lights one path
export default function FlowDiagram({ diagram }) {
  const id = useId().replace(/:/g, '');
  const agentLabel = /people/i.test(diagram.client) ? 'Agents over MCP or REST' : diagram.client;
  const clients = [[PiUsers, 'People in the console'], [/MCP|agent/i.test(agentLabel) ? PiRobot : PiPlugsConnected, agentLabel]];
  const [active, setActive] = useState(/people/i.test(diagram.client) ? 0 : 1);
  const icons = iconsFor(diagram.checks);
  const props = { sources: diagram.sources, checks: diagram.checks, icons, clients, active, id };
  const wide = layout(diagram.sources.length, diagram.checks.length, clients.length, false);
  const narrow = layout(diagram.sources.length, diagram.checks.length, clients.length, true);
  const summary = `${diagram.sources.join(', ')} flow into Context Gateway, which applies ${diagram.checks.join(', ')} on every request, and answers both people in the console and ${agentLabel.toLowerCase()}, with the same permissions.`;
  return (
    <figure className={styles.frame}>
      <div className={styles.toggle} role="group" aria-label="Show the path for">
        {clients.map(([, label], i) => (
          <button key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{i === 0 ? 'People' : 'Agents'}</button>
        ))}
      </div>
      <div role="img" aria-label={summary} className={styles.canvas}>
        <Figure L={wide} {...props} id={`${id}w`} />
        <Figure L={narrow} {...props} id={`${id}n`} />
      </div>
      <figcaption className="sr-only">{summary}</figcaption>
    </figure>
  );
}
