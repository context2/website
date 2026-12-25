// Writes the favicons, app icons and Open Graph images into static/img from SVG, then converts them to PNG, JPEG and ICO with
// macOS `sips` when it is there. Run it after changing the brand: node scripts/brand-assets.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const img = join(dirname(fileURLToPath(import.meta.url)), '..', 'static', 'img');
mkdirSync(join(img, 'og'), { recursive: true });

const mark = (lens) => `<circle cx="12.4" cy="16" r="9" fill="#0044f4"/><circle cx="19.6" cy="16" r="9" fill="#00fabe"/><path d="M16 7.751A9 9 0 0 1 16 24.249A9 9 0 0 1 16 7.751Z" fill="${lens}"/>`;
const font = "font-family=\"Geist, 'Helvetica Neue', Helvetica, Arial, sans-serif\"";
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
writeFileSync(join(img, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3.4 3.4 25.2 25.2"><circle cx="12.4" cy="16" r="9" fill="#0044f4"/><circle cx="19.6" cy="16" r="9" fill="#00fabe"/><path d="M16 7.751A9 9 0 0 1 16 24.249A9 9 0 0 1 16 7.751Z" fill="#fafafa"/></svg>\n`);
// Favicons fill the canvas; app icons leave a tenth of space, the apple icon about a fifth. The app icons are the mark alone on a transparent ground; the lens is always light, as in the site's logo.
// The apple touch icon sits on white, since phones fill transparent corners with black.
const inner = (lens) => `<g transform="translate(56 56) scale(15.385) translate(-3 -3)">${mark(lens)}</g>`;
writeFileSync(join(img, 'icon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${inner('#fafafa')}</svg>\n`);
const flat = join(tmpdir(), 'cxt2-icon-flat.svg');
const apple = join(tmpdir(), 'cxt2-icon-apple.svg');
writeFileSync(flat, `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${inner('#fafafa')}</svg>\n`);
writeFileSync(apple, `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" fill="#ffffff"/>${inner('#fafafa')}</svg>\n`);
for (const [name, size] of [['icon-512.png', 512], ['icon-192.png', 192], ['favicon-32.png', 32]]) png(flat, join(img, name), size);
png(apple, join(img, 'apple-touch-icon.png'), 180);
convert(join(img, 'favicon-32.png'), join(img, 'favicon.ico'), 'ico');

const PAGES = {
  default: ['Company knowledge, for', 'people and their agents.', 'Context Gateway: answers with sources, the same rules for both.'],
  home: ['Company knowledge, for', 'people and their agents.', 'Context Gateway: hosted by us, or on your own servers.'],
  products: ['One place for knowledge,', 'shared by people and agents.', 'Spaces, answers with sources, skills, guardrails and audit.'],
  pricing: ['One price per organization,', 'for its people and agents.', 'Basic $0, Standard $49, Ultimate $399 a month.'],
  security: ['Security that starts with', 'who may read what.', 'Access, organization boundaries, guardrails, skill checks, audit.'],
  company: ['We keep company knowledge', 'in one place, safely.', 'CXT2 builds Context Gateway.'],
};
for (const [name, [a, b, sub]] of Object.entries(PAGES)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<pattern id="g" width="260" height="630" patternUnits="userSpaceOnUse" x="80"><path d="M0.5 0V630" fill="none" stroke="#ffffff" stroke-opacity="0.08"/></pattern>
<linearGradient id="s1" x1="0" x2="1"><stop offset="0" stop-color="#3d6bff" stop-opacity="0"/><stop offset="0.5" stop-color="#3d6bff" stop-opacity="0.3"/><stop offset="1" stop-color="#3d6bff" stop-opacity="0"/></linearGradient>
<linearGradient id="s2" x1="0" x2="1"><stop offset="0" stop-color="#2ff5c4" stop-opacity="0"/><stop offset="0.5" stop-color="#2ff5c4" stop-opacity="0.18"/><stop offset="1" stop-color="#2ff5c4" stop-opacity="0"/></linearGradient>
<linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#2f55ff"/><stop offset="0.55" stop-color="#2fb7e8"/><stop offset="1" stop-color="#5ff2b0"/></linearGradient>
<radialGradient id="r" cx="0.85" cy="0" r="0.9"><stop offset="0" stop-color="#2f55ff" stop-opacity="0.35"/><stop offset="1" stop-color="#2f55ff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="#050607"/><g transform="rotate(34 900 315)"><rect x="820" y="-400" width="300" height="1400" fill="url(#s1)"/><rect x="1010" y="-400" width="140" height="1400" fill="url(#s2)"/><rect x="1150" y="-400" width="380" height="1400" fill="url(#s1)" opacity="0.7"/></g><rect width="1200" height="630" fill="url(#g)"/>
<g transform="translate(80 72) scale(2) translate(-3 -3)">${mark('#fafafa')}</g>
<text x="146" y="114" ${font} font-size="34" font-weight="600" fill="#ffffff" letter-spacing="-0.6">CXT2</text>
<text x="80" y="330" ${font} font-size="64" font-weight="600" fill="#ffffff" letter-spacing="-2.6">${esc(a)}</text>
<text x="80" y="410" ${font} font-size="64" font-weight="600" fill="#ffffff" letter-spacing="-2.6">${esc(b)}</text>
<text x="80" y="490" ${font} font-size="28" fill="#a1a1aa" letter-spacing="-0.3">${esc(sub)}</text>
<rect x="80" y="550" width="160" height="4" rx="2" fill="url(#b)"/>
<text x="1120" y="556" ${font} font-size="22" fill="#8b8b93" text-anchor="end">contextgw.cxt2.xyz</text>
</svg>\n`;
  const file = join(img, 'og', `${name}.svg`);
  writeFileSync(file, svg);
  convert(file, join(img, 'og', `${name}.jpg`), 'jpeg', ['-s', 'formatOptions', '86']);
}
