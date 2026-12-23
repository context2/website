// Fails the build when a page's <title> is not `CXT2` or `CXT2 | Page`, with the page part starting in a capital or a digit.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const RULE = /^CXT2( \| [A-Z0-9].+)?$/;
const root = new URL('../build', import.meta.url).pathname;
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function* pages(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* pages(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

const bad = [];
let count = 0;
for (const file of pages(root)) {
  count += 1;
  const titles = [...readFileSync(file, 'utf8').matchAll(/<title[^>]*>([^<]*)<\/title>/g)].map((m) => decode(m[1]));
  const title = titles.at(-1);
  if (titles.length !== 1 || !RULE.test(title) || /Context Gateway \|/.test(title) || title.split('CXT2').length > 2) bad.push(`${file.slice(root.length)}: ${titles.join(' + ') || '(none)'}`);
}
if (bad.length) {
  console.error(`${bad.length} of ${count} pages have a title that is not "CXT2 | Page":\n${bad.join('\n')}`);
  process.exit(1);
}
console.log(`titles: ${count} pages match "CXT2 | Page"`);
