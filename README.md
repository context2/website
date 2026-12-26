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

## Commands

| Command | What it does |
|---|---|
| `npm start` | Sync, then start the development server |
| `npm run build` | Sync, then build the static site into `build/` |
| `npm run serve` | Serve `build/`; search works only here |

Pages live in `docs/` and `src/pages/`; add every new docs page to `sidebars.js`. A broken link fails the build. The specification and releases pages are generated, so edit `CXI.md` or `CHANGELOG.md` in contextgw instead.

Console screenshots in `static/img/shots/` come from the console's demo build (`VITE_DEMO=1`); retake them when the console changes and update `src/data/shots.json`.

## Deploy

Vercel builds this repository with `npm run build` and publishes `build/`. Pushes to `main` deploy to
[contextgw.cxt2.xyz](https://contextgw.cxt2.xyz).

## License

Proprietary: all rights reserved by CXT2.
