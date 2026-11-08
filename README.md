# Lumière Jewelry

A static, responsive jewelry storefront built with HTML5, CSS3, and Vanilla
JavaScript ES modules. The root `index.html` remains the site entry point for
local preview and GitHub Pages.

## Architecture

```text
Lumi-re-Jewelry/
├── index.html
├── assets/
│   ├── Design/
│   │   ├── Desktop - Landing Page.png
│   │   └── Mobile - Landing Page.png
│   ├── fonts/
│   │   └── README.md
│   ├── icons/
│   │   ├── Star.svg
│   │   ├── WhatsApp.svg
│   │   ├── arrow-left-white.svg
│   │   ├── arrow-right-white.svg
│   │   ├── external-link.svg
│   │   ├── logo-w.svg
│   │   ├── logo.svg
│   │   ├── menu.svg
│   │   ├── more-arrow.svg
│   │   ├── search.svg
│   │   ├── shopping-bag-white.svg
│   │   ├── shopping-bag.svg
│   │   ├── telegram.svg
│   │   └── youtube.svg
│   └── images/
│       ├── bracelet-category.png
│       ├── bracelet.png
│       ├── brooch-category.png
│       ├── brooch.png
│       ├── butterfly-diamond-pendant.png
│       ├── butterfly-diamond-ring.png
│       ├── butterfly-diamond-stud-earrings.png
│       ├── butterfly-stud-earrings.png
│       ├── collection-desktop.png
│       ├── collection-mobile.png
│       ├── earrings-category.png
│       ├── heart-necklace.png
│       ├── hero-accent.png
│       ├── hero-jewelry-desktop.png
│       ├── hero-jewelry-mobile.png
│       ├── jewelry-product-01.png
│       ├── jewelry-product-02.png
│       ├── jewelry-product-03.png
│       ├── necklaces-category.png
│       ├── profile-avatar.png
│       ├── ring-category.png
│       ├── ruby-ring.png
│       └── sun-jewelry.png
├── src/
│   ├── vanilla/
│   │   ├── README.md
│   │   ├── css/
│   │   │   ├── base/
│   │   │   │   └── base.css
│   │   │   ├── components/
│   │   │   │   └── README.md
│   │   │   ├── layout/
│   │   │   │   └── README.md
│   │   │   ├── sections/
│   │   │   │   └── storefront.css
│   │   │   ├── tokens/
│   │   │   │   └── tokens.css
│   │   │   ├── utilities/
│   │   │   │   └── responsive.css
│   │   │   └── main.css
│   │   └── js/
│   │       ├── components/
│   │       │   └── README.md
│   │       ├── constants/
│   │       │   └── README.md
│   │       ├── core/
│   │       │   └── README.md
│   │       ├── features/
│   │       │   ├── featured-carousel.js
│   │       │   └── mobile-navigation.js
│   │       ├── services/
│   │       │   └── README.md
│   │       ├── utils/
│   │       │   └── README.md
│   │       └── app.js
│   └── react/                 # future structure; not imported or implemented
│       ├── README.md
│       ├── app/
│       │   ├── App.jsx        # comment-only placeholder
│       │   ├── README.md
│       │   ├── main.jsx       # comment-only placeholder
│       │   └── router.jsx     # comment-only placeholder
│       ├── components/
│       │   ├── README.md
│       │   ├── common/README.md
│       │   └── ui/README.md
│       ├── context/
│       │   └── README.md
│       ├── constants/
│       │   └── README.md
│       ├── features/
│       │   ├── README.md
│       │   ├── cart/README.md
│       │   ├── navigation/README.md
│       │   ├── products/README.md
│       │   └── wishlist/README.md
│       ├── hooks/
│       │   └── README.md
│       ├── layouts/
│       │   └── README.md
│       ├── pages/
│       │   └── README.md
│       ├── services/
│       │   └── README.md
│       ├── styles/
│       │   └── README.md
│       └── utils/
│           └── README.md
├── docs/
│   ├── architecture/
│   │   └── overview.md
│   ├── design-system/
│   │   └── README.md
│   └── react-migration/
│       └── ROADMAP.md
├── tests/
│   └── README.md
├── .gitignore
├── README.md
├── package-lock.json
├── package.json
└── vite.config.js
```

The Vanilla page loads `src/vanilla/css/main.css` and
`src/vanilla/js/app.js`. Assets stay at the root so all existing HTML image and
icon paths remain relative to `index.html`. CSS imports are relative to the
Vanilla stylesheet. React placeholders are not referenced by the current page.

## Run locally

Install the development dependency and start Vite:

```bash
npm install
npm run dev
```

Requires Node.js 20.19+ or 22.12+.

Open the local URL printed by Vite. The root `index.html` remains the entry
point; Vite processes its Vanilla ES module and CSS imports without changing
the current application architecture.

Create and locally inspect the production build:

```bash
npm run build
npm run preview
```

The static output is written to `dist/`. Vite uses the GitHub Pages base path
`/Lumi-re-Jewelry/`; publish the contents of `dist/` as the Pages artifact.
The development script overrides the base to `/` for the standard local URL.

## Current behavior

- Responsive navigation menu
- Featured-products carousel on mobile/tablet
- CSS-driven benefits marquee
- Static product, category, newsletter, and social sections

The product bag, search, newsletter, and social items are presentation
affordances; no cart, search, subscription, or social integrations are
implemented.

## Design and migration documentation

- [Architecture overview](docs/architecture/overview.md)
- [Shared design system](docs/design-system/README.md)
- [React migration roadmap](docs/react-migration/ROADMAP.md)
- [Validation notes](tests/README.md)

React is deliberately not installed or implemented. Do not switch the current
entry point or remove Vanilla files until a separately approved migration has
passed visual, accessibility, and behavior parity checks.

## Links

- Live site: https://00mohammad.github.io/Lumi-re-Jewelry/
- Source: https://github.com/00mohammad/Lumi-re-Jewelry
- Figma: https://www.figma.com/design/MXs9G08T5IzsMjQsxu5yo7/Jewelry-Shop---Landing-Page--Community-?node-id=5-2381

---

<p align="center">
Made with ❤️ by <strong>Mohammad Honarmande</strong>
</p>
