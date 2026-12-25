import React, { useEffect, useId, useRef, useState } from 'react';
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

// Below this frame width the three columns would shrink text under 12px, so the diagram stacks
const STACK_BELOW = 860;

// Three columns, drawn at 960 units wide and scaled to the frame
function wideLayout(nSources, nChecks, nClients) {
  const H = 48; const GAP = 16; const TOP = 36; const W = 960; const nodeW = 256;
  const cols = [0, (W - nodeW) / 2, W - nodeW];
  const block = (nChecks + 1) * H + nChecks * GAP + 2 * GAP;
  const height = TOP + Math.max(block, nSources * H + (nSources - 1) * GAP, nClients * H + (nClients - 1) * GAP);
  const mid = TOP + (height - TOP) / 2;
  const stack = (n) => Array.from({ length: n }, (_, i) => mid - (n * H + (n - 1) * GAP) / 2 + i * (H + GAP));
  const bTop = mid - block / 2;
  return {
    W, height, H, narrow: false, icon: 20, font: 14, label: 12,
    labels: [[cols[0], 14, 'Sources'], [cols[1], 14, 'Context Gateway'], [cols[2], 14, 'Who asks']],
    sources: stack(nSources).map((y) => ({ x: cols[0], y, w: nodeW })),
    block: { x: cols[1], y: bTop, w: nodeW, h: block },
    title: { x: cols[1] + GAP, y: bTop + GAP, h: H },
    checks: Array.from({ length: nChecks }, (_, i) => ({ x: cols[1] + GAP, y: bTop + GAP + (i + 1) * (H + GAP), w: nodeW - 2 * GAP })),
    clients: stack(nClients).map((y) => ({ x: cols[2], y, w: nodeW })),
  };
}

// Stacked, at the frame's own width so text stays at its real size: a spine at the left joins every row
function stackLayout(nSources, nChecks, nClients, W) {
  const H = 44; const GAP = 8; const IN = 28; const LABEL = 24; const LINK = 28; const PAD = 12; const TITLE = 28;
  let y = LABEL;
  const sources = Array.from({ length: nSources }, () => { const n = { x: IN, y, w: W - IN }; y += H + GAP; return n; });
  const block = { x: 0, y: y - GAP + LINK + LABEL, w: W };
  const title = { x: block.x + PAD, y: block.y + PAD, h: TITLE };
  const checks = Array.from({ length: nChecks }, (_, i) => ({ x: block.x + PAD, y: block.y + PAD + TITLE + i * (H + GAP), w: block.w - 2 * PAD }));
  block.h = PAD + TITLE + nChecks * H + (nChecks - 1) * GAP + PAD;
  y = block.y + block.h + LINK + LABEL;
  const clients = Array.from({ length: nClients }, () => { const n = { x: IN, y, w: W - IN }; y += H + GAP; return n; });
  return {
    W, height: y - GAP, H, narrow: true, icon: 16, font: 14, label: 11, spine: 8,
    labels: [[IN, LABEL - 10, 'Sources'], [IN, block.y - 10, 'Context Gateway'], [IN, clients[0].y - 10, 'Who asks']],
    sources, block, title, checks, clients,
  };
}

// Paths: every source into the gateway's entry, the gateway's exit out to every client
function paths(L) {
  const { block, H } = L;
  if (!L.narrow) {
    const inX = block.x; const inY = block.y + block.h / 2; const outX = block.x + block.w;
    const step = (x1, y1, x2, y2) => { const m = (x1 + x2) / 2; return `M${x1} ${y1} C${m} ${y1}, ${m} ${y2}, ${x2} ${y2}`; };
    return {
      ins: L.sources.map((s) => step(s.x + s.w, s.y + H / 2, inX - 2, inY)),
      outs: L.clients.map((c) => step(outX, inY, c.x - 2, c.y + H / 2)),
    };
  }
  const x = L.spine;
  return {
    ins: [...L.sources.map((n) => `M${n.x} ${n.y + H / 2} H${x}`), `M${x} ${L.sources[0].y + H / 2} V${block.y - 2}`],
    outs: L.clients.map((c) => `M${x} ${block.y + block.h} V${c.y + H / 2} H${c.x - 2}`),
  };
}

function Node({ x, y, w, h, icon: Icon, text, active, size, font }) {
  return (
    <g className={`${styles.node} ${active ? styles.active : ''}`}>
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx="6" />
      <Icon x={x + 12} y={y + (h - size) / 2} width={size} height={size} className={styles.icon} aria-hidden="true" />
      <text x={x + 12 + size + 12} y={y + h / 2} dominantBaseline="central" style={{ fontSize: font }}>{text}</text>
    </g>
  );
}

function Figure({ L, sources, checks, icons, clients, active, id }) {
  const P = paths(L);
  const last = P.ins.length - 1;
  return (
    <svg viewBox={`-1 -1 ${L.W + 2} ${L.height + 2}`} className={styles.svg} aria-hidden="true" focusable="false">
      <defs>
        <marker id={`${id}-a`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0.5L7.5 4L0 7.5z" className={styles.head} /></marker>
        <marker id={`${id}-b`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0.5L7.5 4L0 7.5z" className={styles.headOn} /></marker>
      </defs>
      {L.labels.map(([x, y, t]) => <text key={t} x={x} y={y} className={styles.label} style={{ fontSize: L.label }}>{t.toUpperCase()}</text>)}
      {P.ins.map((p, i) => <path key={`i${i}`} d={p} className={`${styles.link} ${styles.on}`} markerEnd={!L.narrow || i === last ? `url(#${id}-b)` : undefined} />)}
      {P.outs.map((p, i) => <path key={`o${i}`} d={p} className={`${styles.link} ${i === active ? styles.on : ''}`} markerEnd={`url(#${id}-${i === active ? 'b' : 'a'})`} />)}
      {L.sources.map((s, i) => <Node key={sources[i]} {...s} h={L.H} size={L.icon} font={L.font} icon={PiFileText} text={sources[i]} />)}
      <rect x={L.block.x + 0.5} y={L.block.y + 0.5} width={L.block.w - 1} height={L.block.h - 1} rx="8" className={styles.block} />
      <text x={L.title.x + 2} y={L.title.y + L.title.h / 2} dominantBaseline="central" className={styles.title} style={{ fontSize: L.narrow ? 12 : 12.5 }}>Checks on every request</text>
      {L.checks.map((c, i) => <Node key={checks[i]} {...c} h={L.H} size={L.icon} font={L.font} icon={icons[i]} text={checks[i]} />)}
      {L.clients.map((c, i) => <Node key={clients[i][1]} {...c} h={L.H} size={L.icon} font={L.font} icon={clients[i][0]} text={clients[i][1]} active={i === active} />)}
    </svg>
  );
}

// Sources flow into the gateway's checks and out to both people and agents; a toggle lights one path.
// One drawing at a time: three columns in a wide frame, stacked at real size in a narrow one.
export default function FlowDiagram({ diagram }) {
  const id = useId().replace(/:/g, '');
  const frame = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = frame.current;
    if (!el) return undefined;
    const measure = () => setWidth(Math.floor(el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const agentLabel = /people/i.test(diagram.client) ? 'Agents over MCP or REST' : diagram.client;
  const clients = [[PiUsers, 'People in the console'], [/MCP|agent/i.test(agentLabel) ? PiRobot : PiPlugsConnected, agentLabel]];
  const [active, setActive] = useState(/people/i.test(diagram.client) ? 0 : 1);
  const icons = iconsFor(diagram.checks);
  const n = [diagram.sources.length, diagram.checks.length, clients.length];
  const stacked = width > 0 && width < STACK_BELOW;
  const L = stacked ? stackLayout(...n, width) : wideLayout(...n);
  const summary = `${diagram.sources.join(', ')} flow into Context Gateway, which applies ${diagram.checks.join(', ')} on every request, and answers both people in the console and ${agentLabel.toLowerCase()}, with the same permissions.`;
  return (
    <figure className={styles.frame}>
      <div className={styles.toggle} role="group" aria-label="Show the path for">
        {clients.map(([, label], i) => (
          <button key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{i === 0 ? 'People' : 'Agents'}</button>
        ))}
      </div>
      <div ref={frame} role="img" aria-label={summary} className={styles.canvas}>
        <Figure L={L} sources={diagram.sources} checks={diagram.checks} icons={icons} clients={clients} active={active} id={id} />
      </div>
    </figure>
  );
}
