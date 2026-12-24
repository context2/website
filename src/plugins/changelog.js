// The releases in docs/releases.md (copied from the contextgw changelog by sync), summarised for the company changelog page.
const fs = require('fs');
const path = require('path');

// Words that would name what runs underneath; a highlight that has one is left out
const HIDDEN = /\b(model|models|provider|embedder|reranker|jev|xenova|bge|minilm)\b/i;

const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*_]/g, '').trim();
const slug = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');

function parse(source) {
  const releases = [];
  let release = null;
  let kind = null;
  for (const line of source.split('\n')) {
    const head = line.match(/^## \[([^\]]+)\](?:\s*-\s*(\S+))?/);
    if (head) {
      release = head[1] === 'Unreleased' ? null : { version: head[1], date: head[2] || '', anchor: slug(`${head[1]} - ${head[2] || ''}`), counts: {}, highlights: [] };
      if (release) releases.push(release);
      kind = null;
      continue;
    }
    if (!release) continue;
    const section = line.match(/^### (\w+)/);
    if (section) { kind = section[1]; continue; }
    if (kind && /^- /.test(line)) {
      release.counts[kind] = (release.counts[kind] || 0) + 1;
      const first = plain(line.slice(2)).split(/(?<=[a-z0-9)])\.\s/)[0].replace(/\.$/, '');
      if (release.highlights.length < 3 && first.length <= 140 && !HIDDEN.test(first)) release.highlights.push(first);
    }
  }
  return releases;
}

module.exports = function changelog(context) {
  const file = path.join(context.siteDir, 'docs/releases.md');
  return {
    name: 'changelog',
    getPathsToWatch: () => [file, path.join(context.siteDir, 'src/data/release-*.md')],
    async contentLoaded({ actions }) {
      const releases = fs.existsSync(file) ? parse(fs.readFileSync(file, 'utf8')) : [];
      // A release announced here before its notes reach the synced changelog leads the list until they do
      for (const extra of fs.readdirSync(path.join(context.siteDir, 'src/data')).filter((f) => /^release-.+\.md$/.test(f))) {
        const [release] = parse(fs.readFileSync(path.join(context.siteDir, 'src/data', extra), 'utf8'));
        if (release && !releases.some((r) => r.version === release.version)) releases.unshift({ ...release, link: '/docs/cloud/skills' });
      }
      actions.setGlobalData({ releases });
    },
  };
};
