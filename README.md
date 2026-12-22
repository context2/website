<h1 align="center">
  <img src="https://raw.githubusercontent.com/context2/contextgw/main/docs/img/logo-light.svg?v=3#gh-light-mode-only" width="40" height="40" align="absmiddle" alt="">
  <img src="https://raw.githubusercontent.com/context2/contextgw/main/docs/img/logo-dark.svg?v=3#gh-dark-mode-only" width="40" height="40" align="absmiddle" alt="">
  Context Gateway Documentation
</h1>

<p align="center">The source of <a href="https://contextgw.cxt2.xyz">contextgw.cxt2.xyz</a>, built with Docusaurus.</p>

## Run

```bash
npm ci
npm start    # copies the generated pages, then serves with live reload
```

The site's pages are in this repository. The specification, changelog, plugin descriptions and marketplace catalogue come from
[context2/contextgw](https://github.com/context2/contextgw): `npm run sync` reads them from GitHub, or from a local checkout when
`CONTEXTGW_DIR` is set (`CONTEXTGW_DIR=../contextgw npm start`).

## Requirements

- Node.js 20 or newer
- npm

Search is built from the production output, so test it with `npm run build && npm run serve`.

## Commands

| Command | What it does |
|---|---|
| `npm run sync` | Copy `CXI.md` and `CHANGELOG.md` from the contextgw repository into the docs, and the console's plugin descriptions and the marketplace catalogue into `src/data` |
| `npm start` | Sync, then start the development server |
| `npm run build` | Sync, then build the static site into `build/` |
| `npm run serve` | Serve the contents of `build/` |
| `npm run clear` | Remove the Docusaurus caches |

A broken link or broken Markdown link fails the build. A broken anchor only warns.

## Layout

| Path | Contents |
|---|---|
| `docs/` | Documentation pages |
| `sidebars.js` | The sidebar; add every new page here |
| `docusaurus.config.js` | Site settings, navbar and footer |
| `src/pages/` | The landing page and the Marketplace |
| `src/components/`, `src/plugins/` | Page components, and the plugins that build the Marketplace pages and the home page's topic list |
| `src/data/` | The Marketplace catalog; `catalog.json` is written by `scripts/catalog.py`, `plugin-info.json` by sync |
| `src/css/custom.css` | Theme colours and global styles |
| `static/` | Files copied as they are, such as the logo |
| `scripts/sync.mjs` | Generates the specification and releases pages |

## Generated pages

`docs/reference/specification.md`, `docs/releases.md` and `src/data/plugin-info.json` are generated and ignored by Git. Edit `CXI.md` or
`CHANGELOG.md` at the repository root instead.

## Writing pages

- Pages are CommonMark with Docusaurus admonitions. Do not use JSX in `.md` files.
- Give every page a `title` in its front matter.
- Link between pages with relative `.md` paths.
- Put placeholders such as `<name>` inside backticks, or they are read as HTML.

## Deploy

Vercel builds this repository with `npm run build` and publishes `build/`. Pushes to `main` deploy to
[contextgw.cxt2.xyz](https://contextgw.cxt2.xyz).

## License

Proprietary: all rights reserved by CXT2.
