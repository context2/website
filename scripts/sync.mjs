// Copies the specification, changelog, plugin descriptions and marketplace catalogue from the contextgw repository,
// so the site never drifts from them. Set CONTEXTGW_DIR to a local checkout; otherwise they are read from GitHub.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = 'https://github.com/context2/contextgw/blob/main/';
const raw = 'https://raw.githubusercontent.com/context2/contextgw/main/';
const local = process.env.CONTEXTGW_DIR;

async function read(source) {
  if (local) {
    if (!existsSync(join(local, source))) throw new Error(`CONTEXTGW_DIR has no ${source}`);
    return readFileSync(join(local, source), 'utf8');
  }
  const reply = await fetch(raw + source);
  if (!reply.ok) throw new Error(`could not read ${source} from GitHub (${reply.status})`);
  return reply.text();
}

function write(target, text) {
  mkdirSync(dirname(join(site, target)), { recursive: true });
  writeFileSync(join(site, target), text);
}

async function copy(source, target, frontMatter) {
  const text = (await read(source)).replace(/\]\((?!https?:|#|mailto:)([^)]+)\)/g, (_, path) => `](${repo}${path})`);
  write(target, `---\n${frontMatter}\n---\n\n${text}`);
}

// The console's plugin descriptions, so the plugin pages say what the console says.
const info = await read('console/src/pages/pluginInfo.ts');
const literal = info.slice(info.indexOf('= {', info.indexOf('export const PLUGIN_INFO')) + 2);
const { default: plugins } = await import(`data:text/javascript,${encodeURIComponent(`export default ${literal}`)}`);
write('src/data/plugin-info.json', `${JSON.stringify(plugins, null, 2)}\n`);

// The marketplace catalogue, written by the contextgw repository's scripts/catalog.py
write('src/data/catalog.json', await read('docs/catalog.json'));

await copy('CXI.md', 'docs/reference/specification.md', 'title: CXI specification');
await copy('CHANGELOG.md', 'docs/releases.md', 'title: Releases');
