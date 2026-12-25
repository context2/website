// Every documentation page, grouped as the sidebars group them, for the home page.
const fs = require('fs');
const path = require('path');
const sidebars = require('../../sidebars.js');

module.exports = function docsIndex(context) {
  const page = (id) => {
    const source = fs.readFileSync(path.join(context.siteDir, 'docs', `${id}.md`), 'utf8');
    const front = source.split('---')[1] || '';
    const title = (front.match(/^title:\s*(.+)$/m) || [])[1] || id;
    const slug = (front.match(/^slug:\s*(.+)$/m) || [])[1];
    return { title: title.replace(/^["']|["']$/g, ''), to: `/docs${slug ? slug.trim() : `/${id}`}` };
  };
  return {
    name: 'docs-index',
    async contentLoaded({ actions }) {
      // Only the areas with a landing page; loose pages and nested groups are flattened into their area
      const flat = (items) => items.flatMap((item) => (typeof item === 'string' ? [item] : item.items ? flat(item.items) : item.id ? [item.id] : []));
      const sections = sidebars.docs.filter((root) => root && root.link && root.link.slug).map((root) => {
        const key = root.link.slug.slice(1);
        const groups = [{ label: null, pages: [] }];
        root.items.forEach((item) => {
          if (typeof item === 'string') groups[0].pages.push(page(item));
          else if (item.items) groups.push({ label: item.label, pages: flat(item.items).map(page) });
        });
        return { key, title: root.label, text: root.link.description, to: `/docs${root.link.slug}`, groups: groups.filter((g) => g.pages.length) };
      });
      actions.setGlobalData({ sections });
    },
  };
};
