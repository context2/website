// Writes the favicons, app icons and Open Graph images into static/img from SVG, then converts them to PNG, JPEG and ICO with
// macOS `sips` when it is there. Run it after changing the brand: node scripts/brand-assets.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const img = join(dirname(fileURLToPath(import.meta.url)), '..', 'static', 'img');
mkdirSync(join(img, 'og'), { recursive: true });

const mark = (lens) => `<circle cx="12.4" cy="16" r="9" fill="#0044f4"/><circle cx="19.6" cy="16" r="9" fill="#00fabe"/><path d="M16 7.751A9 9 0 0 1 16 24.249A9 9 0 0 1 16 7.751Z" fill="${lens}"/>`;
const font = "font-family=\"Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif\"";
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function convert(from, to, format, extra = []) {
  try {
    execFileSync('sips', ['-s', 'format', format, ...extra, from, '--out', to], { stdio: 'ignore' });
  } catch {
    console.warn(`sips is not available: ${to} was not written`);
  }
}
const png = (from, to, size) => convert(from, to, 'png', size ? ['-z', String(size), String(size)] : []);

// The favicon follows the browser's colour scheme; the app icons sit on a dark tile
writeFileSync(join(img, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 3 26 26"><style>.l{fill:#18181b}@media (prefers-color-scheme:dark){.l{fill:#fafafa}}</style><circle cx="12.4" cy="16" r="9" fill="#0044f4"/><circle cx="19.6" cy="16" r="9" fill="#00fabe"/><path class="l" d="M16 7.751A9 9 0 0 1 16 24.249A9 9 0 0 1 16 7.751Z"/></svg>\n`);
const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#0a0a0b"/><g transform="translate(56 56) scale(15.385) translate(-3 -3)">${mark('#fafafa')}</g></svg>\n`;
writeFileSync(join(img, 'icon.svg'), tile);
for (const [name, size] of [['icon-512.png', 512], ['icon-192.png', 192], ['apple-touch-icon.png', 180], ['favicon-32.png', 32]]) png(join(img, 'icon.svg'), join(img, name), size);
convert(join(img, 'favicon-32.png'), join(img, 'favicon.ico'), 'ico');

const PAGES = {
  default: ['Permission-aware context', 'for AI agents.', 'Cited, guardrailed answers from your own documents.'],
  home: ['Context for AI agents that', 'respects who is asking.', 'Context Gateway: managed cloud or self-hosted.'],
  products: ['Context Gateway,', 'run the way you need it.', 'Managed cloud, or self-hosted on your infrastructure.'],
  pricing: ['Simple plans that grow', 'with your agents.', 'Basic $0, Standard $49, Ultimate $399 a month.'],
  security: ['Security that starts with', 'who may read what.', 'Permissions, tenant isolation, guardrails and audit.'],
  company: ['We make knowledge', 'safe for agents to use.', 'CXT2 builds Context Gateway.'],
};
for (const [name, [a, b, sub]] of Object.entries(PAGES)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<pattern id="g" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke="#ffffff" stroke-opacity="0.06"/></pattern>
<linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#2f55ff"/><stop offset="0.55" stop-color="#2fb7e8"/><stop offset="1" stop-color="#5ff2b0"/></linearGradient>
<radialGradient id="r" cx="0.85" cy="0" r="0.9"><stop offset="0" stop-color="#2f55ff" stop-opacity="0.35"/><stop offset="1" stop-color="#2f55ff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="#0a0a0b"/><rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#r)"/>
<g transform="translate(80 72) scale(2) translate(-3 -3)">${mark('#fafafa')}</g>
<text x="146" y="114" ${font} font-size="34" font-weight="600" fill="#ffffff" letter-spacing="-0.6">CXT2</text>
<text x="80" y="330" ${font} font-size="68" font-weight="500" fill="#ffffff" letter-spacing="-2.4">${esc(a)}</text>
<text x="80" y="410" ${font} font-size="68" font-weight="500" fill="#ffffff" letter-spacing="-2.4">${esc(b)}</text>
<text x="80" y="490" ${font} font-size="28" fill="#a1a1aa" letter-spacing="-0.3">${esc(sub)}</text>
<rect x="80" y="550" width="160" height="4" rx="2" fill="url(#b)"/>
<text x="1120" y="556" ${font} font-size="22" fill="#8b8b93" text-anchor="end">contextgw.cxt2.xyz</text>
</svg>\n`;
  const file = join(img, 'og', `${name}.svg`);
  writeFileSync(file, svg);
  convert(file, join(img, 'og', `${name}.jpg`), 'jpeg', ['-s', 'formatOptions', '86']);
}
