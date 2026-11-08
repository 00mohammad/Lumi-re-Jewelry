# Frontend architecture

## Runtime boundaries

- The root `index.html` is the production and GitHub Pages entry point.
- `src/vanilla/js/app.js` is the only application script loaded by that page.
- `src/vanilla/css/main.css` imports the current token, base, storefront, and
  responsive styles in cascade order.
- Vite serves the existing root entry during development and writes the
  production site to `dist/`.
- The production base URL is `/Lumi-re-Jewelry/`; the `dev` script overrides it
  to `/` for local development.
- Artwork remains under `assets/` so existing relative URLs and static hosting
  continue to work.
- `src/react/` is a documented, unimplemented future architecture. Nothing
  under it is imported or executed by the current site.

## Vanilla module boundaries

- `js/app.js` initializes independent page features.
- `js/features/` owns user-facing interactions and their DOM selectors.
- Other JS folders are reserved until shared responsibilities exist; see their
  local READMEs before adding abstractions.

## Development and static deployment

Use `npm run dev` for local development, `npm run build` to generate the static
site, and `npm run preview` to serve the production output locally. Publish
`dist/` to GitHub Pages. Keep HTML asset URLs relative to the root document and
CSS imports relative to `src/vanilla/css/main.css`.
