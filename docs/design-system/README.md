# Shared design system

The existing Vanilla tokens in
[`src/vanilla/css/tokens/tokens.css`](../../src/vanilla/css/tokens/tokens.css)
are the source of truth. Future React styles should consume these values rather
than introduce parallel values.

## Foundations

| Area | Current source |
| --- | --- |
| Brand colors | `--black`, `--white`, `--gold`, `--light-gold`, `--charcoal`, `--dark-gray`, `--gray`, `--light-gray`, `--panel-dark`, and `--panel-muted` |
| Typography | Poppins for sans-serif UI, Bodoni Moda for collection headings, Cormorant Garamond for featured display text, and the existing Times New Roman serif hero stack |
| Spacing | Existing page and component spacing in `src/vanilla/css/sections/storefront.css` and `src/vanilla/css/utilities/responsive.css`; no separate spacing scale is currently established |
| Breakpoints | 1440px, 1280px, 1200px, 1024px, 768px, 425px, and 375px as currently defined in the responsive stylesheet |
| Shadows | `--shadow-soft` |
| Radii | `--radius-lg` and `--radius-pill` |

## Shared patterns

- Buttons: retain the existing restrained, high-contrast luxury treatment.
- Product cards: preserve image proportions, clear product name/price hierarchy,
  and existing bag affordances.
- Navigation: use the same responsive header and accessible expanded state.
- Motion: respect the reduced-motion rule in the base stylesheet.

These descriptions document the current system; they do not add React styles or
change the current page presentation.
