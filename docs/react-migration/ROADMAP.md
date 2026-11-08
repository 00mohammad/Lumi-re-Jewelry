# React migration roadmap

React remains unimplemented. This roadmap is a future plan, not an instruction
to change the current static deployment. Do not add a package manifest,
dependencies, JSX behavior, or a new entry point until the migration is
approved.

## 1. Map page markup into components

The current `index.html` sections can become:

| Current markup | Future React composition |
| --- | --- |
| Header, logo, navigation, actions | `SiteHeader` and `PrimaryNavigation` |
| Hero | `HeroSection` |
| Benefits marquee | `BenefitsMarquee` |
| Collections and product cards | `CollectionsSection`, `CollectionImage`, `ProductCard` |
| New products | `FeaturedProducts` and `FeaturedProductCard` |
| Categories | `CategoryGrid` and `CategoryCard` |
| Newsletter/footer content | `NewsletterSection` and `SiteFooter` |

Start with a `StorefrontPage` composed inside the future app shell.

## 2. Map current JavaScript behavior

- `src/vanilla/js/features/mobile-navigation.js` maps to navigation component
  state and a focused hook only if behavior is shared.
- `src/vanilla/js/features/featured-carousel.js` maps to a featured-products
  component plus carousel state/measurement logic in a hook.
- `src/vanilla/js/app.js` maps to the future React mount in `src/react/app/main.jsx`;
  it is not copied into React.
- The CSS marquee is presentation-only and should remain CSS-driven unless
  future behavior requires application state.

Do not port the existing modules as imperative DOM code inside React.

## 3. Reuse shared UI and design

Create shared components for genuinely repeated patterns (buttons, product
cards, navigation, and headings). Keep product/cart/wishlist rules in their
respective feature modules. Treat
`docs/design-system/README.md` and the existing CSS tokens as the single design
reference; avoid redesigning the store during migration.

## 4. Reuse assets

Keep images, SVGs, and any later self-hosted fonts in the existing root
`assets/` tree. React components should import assets from there using
tool-supported relative paths. Do not copy assets into `src/react`.

## 5. Introduce routing and state when needed

The landing page can initially remain a single route. If product detail or
other pages are introduced, define route configuration in the planned
`src/react/app/router.jsx` and add a router dependency only with explicit
approval. Start with component/feature-local state; add shared context or a
state library only when several features need the same state.

## 6. Replace the Vanilla entry only after parity

Build and validate React as a separate development target first. Compare
content, keyboard access, responsive behavior, carousel interaction, and visual
output against the static page at its supported viewports. Only after parity
and deployment configuration are approved should the HTML script/style entry
be switched.

The eventual replacement set is the storefront body markup in `index.html`,
its Vanilla script and stylesheet links, and the implementation under
`src/vanilla/`. Preserve the document metadata and root static deployment entry
as appropriate. Keep the Vanilla source until parity is accepted; remove it
only as a separate, reviewed migration change.
