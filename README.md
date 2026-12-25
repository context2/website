<h1 align="center">
  <img src="static/img/logo-light.svg?v=3#gh-light-mode-only" width="40" height="40" align="absmiddle" alt="">
  <img src="static/img/logo-dark.svg?v=3#gh-dark-mode-only" width="40" height="40" align="absmiddle" alt="">
  CXT2 Website
</h1>

<p align="center">The CXT2 company site and the Context Gateway documentation.</p>

## Run

```bash
npm ci
npm start    # copies the generated pages, then serves with live reload
```

The site's pages are in this repository. The specification, changelog, plugin descriptions and marketplace catalogue come from
[context2/contextgw](https://github.com/context2/contextgw): `npm run sync` reads them from GitHub, or from a local checkout when
`CONTEXTGW_DIR` is set (`CONTEXTGW_DIR=../contextgw npm start`). To serve on another port and to other devices on your
network, pass the options through: `npm start -- --port 3001 --host 0.0.0.0`.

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
| `src/pages/` | The company pages and the Marketplace |
| `src/components/site/` | The company pages' layout, header, footer and shared pieces |
| `src/data/plans.js` | The Cloud plans; keep it in step with `src/cp/catalog.py` in contextgw-cp |
| `src/css/tokens.css` | Design tokens (colour, type, space, radius), shared with the documentation; dark is the default theme |
| `src/components/site/Shot.js` | Console screenshots in the reader's theme; the pictures are in `static/img/shots/` and their sizes in `src/data/shots.json` |
| `src/components/site/Streaks.js` | The diagonal light behind product pictures; it stays still for reduced motion |
| `src/components/`, `src/plugins/` | Page components, and the plugins that build the Marketplace pages and the home page's topic list |
| `src/data/` | The Marketplace catalog; `catalog.json` is written by `scripts/catalog.py`, `plugin-info.json` by sync |
| `src/css/custom.css` | The documentation's styles |
| `static/` | Files copied as they are: logos, icons, Open Graph images, console screenshots, `robots.txt` |
| `scripts/brand-assets.mjs` | Regenerates the icons and Open Graph images (PNG and JPEG need macOS `sips`) |
| `scripts/sync.mjs` | Generates the specification and releases pages |

## Generated pages

`docs/reference/specification.md`, `docs/releases.md` and `src/data/plugin-info.json` are generated and ignored by Git. Edit `CXI.md` or
`CHANGELOG.md` at the repository root instead.

## Console screenshots

The pictures in `static/img/shots/` are the console's demo build (`VITE_DEMO=1`, customer persona, demo data only) at 1440
pixels wide and twice the pixel density, in dark and light, cropped and saved as WebP. Retake them from a clean checkout of a
release tag when the console changes, keep the names, and update the sizes in `src/data/shots.json`.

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
