// Fails the build when the middle dot is used anywhere: in the built pages or in the sources under src/.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const site = new URL('..', import.meta.url).pathname;
const BANNED = /·|&middot;|&#183;|&#xb7;/i;

function* files(dir, test) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path, test);
    else if (test(path)) yield path;
  }
}

const bad = [];
for (const file of files(join(site, 'build'), (p) => p.endsWith('.html'))) {
  if (BANNED.test(readFileSync(file, 'utf8'))) bad.push(file.slice(site.length));
}
for (const file of files(join(site, 'src'), (p) => /\.(js|jsx|ts|tsx|css|md|mdx|json)$/.test(p))) {
  if (BANNED.test(readFileSync(file, 'utf8'))) bad.push(file.slice(site.length));
}
if (bad.length) {
  console.error(`The middle dot is not used on this site. Found in:\n${bad.join('\n')}`);
  process.exit(1);
}
console.log('text: no middle dots in the built pages or src/');
