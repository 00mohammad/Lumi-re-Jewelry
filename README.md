# Lumière Jewelry

A responsive jewelry storefront with two implementations of the same landing
page: a Vanilla JavaScript version and a React version, both built with Vite.

## Pages

| Version | Entry point | Source |
| ------- | ----------- | ------ |
| Vanilla (HTML, CSS, JS ES modules) | `index.html` | `src/vanilla/` |
| React | `react.html` | `src/react/` |

## Screenshots

| Desktop | Mobile |
| ------- | ------ |
| <img src="assets/Design/Desktop%20-%20Landing%20Page.png" alt="Desktop landing page" width="600"> | <img src="assets/Design/Mobile%20-%20Landing%20Page.png" alt="Mobile landing page" width="200"> |

## Project structure

```text
Lumi-re-Jewelry/
├── index.html              # Vanilla entry point
├── react.html              # React entry point
├── assets/
│   ├── Design/             # Desktop and mobile design previews
│   ├── fonts/
│   ├── icons/
│   └── images/
├── src/
│   ├── vanilla/
│   │   ├── css/            # base, tokens, sections, utilities, main.css
│   │   └── js/             # app.js, features/ (carousel, mobile navigation)
│   └── react/
│       ├── app/            # App, main, router
│       ├── components/     # shared components (Logo)
│       ├── constants/      # categories, features, navigation, socials
│       ├── features/       # navigation, products
│       ├── layouts/        # MainLayout, Footer
│       ├── pages/          # HomePage and home sections
│       ├── styles/
│       └── utils/
├── .gitignore
├── package.json
├── package-lock.json
└── vite.config.js
```

## Run locally

```bash
npm install
npm run dev
```

Requires Node.js 20.19+ or 22.12+.

Open the local URL printed by Vite:

- Vanilla version: `/`
- React version: `/react.html`

## Build

```bash
npm run build
npm run preview
```

The static output is written to `dist/`. Vite uses the GitHub Pages base path
`/Lumi-re-Jewelry/`, and the development script overrides it to `/`.

## Current behavior

- Responsive navigation menu
- Featured-products carousel on mobile and tablet
- CSS-driven benefits marquee
- Static product, category, newsletter, and social sections

The product bag, search, newsletter, and social items are visual only. No cart,
search, subscription, or social integrations are implemented.

## Links

- Live site: https://00mohammad.github.io/Lumi-re-Jewelry/
- Source: https://github.com/00mohammad/Lumi-re-Jewelry
- Figma: https://www.figma.com/design/MXs9G08T5IzsMjQsxu5yo7/Jewelry-Shop---Landing-Page--Community-?node-id=5-2381

---

<p align="center">
Made with ❤️ by <strong>Mohammad Honarmande</strong>
</p>