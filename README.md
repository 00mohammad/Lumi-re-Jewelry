# Lumière Jewelry

A responsive jewelry storefront built with **React, JavaScript, and Vite**, featuring a modern design, responsive navigation, product collections, and a functional shopping cart.

## Features

- Responsive layout for desktop, tablet, and mobile
- Responsive navigation and mobile menu
- Featured products carousel
- Product collections and categories
- Shopping cart with add, remove, and quantity controls
- Automatic cart total calculation
- Cart data persistence using LocalStorage
- CSS-driven benefits marquee
- Reusable React components and organized project structure

## Screenshots

| Desktop | Mobile |
| ------- | ------ |
| <img src="assets/Design/Desktop%20-%20Landing%20Page.png" alt="Desktop landing page" width="600"> | <img src="assets/Design/Mobile%20-%20Landing%20Page.png" alt="Mobile landing page" width="200"> |

## Project Structure

```text
Lumi-re-Jewelry/
├── index.html
├── react.html
├── assets/
│   ├── Design/
│   ├── fonts/
│   ├── icons/
│   └── images/
├── src/
│   ├── components/
│   │   └── common/
│   ├── constants/
│   ├── features/
│   │   ├── cart/
│   │   ├── navigation/
│   │   └── products/
│   ├── layouts/
│   ├── pages/
│   │   └── home/
│   ├── styles/
│   ├── utils/
│   └── vanilla/
│       └── css/
├── .github/
│   └── workflows/
├── package.json
├── package-lock.json
└── vite.config.js
```

## Technologies

- React
- JavaScript (ES Modules)
- Vite
- React Router
- CSS3
- Swiper
- LocalStorage
- Git & GitHub

## Run Locally

Make sure you have Node.js 20.19+ or 22.12+ installed.

```bash
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The production files are generated in the `dist/` directory.

## Shopping Cart

The shopping cart includes:

- Adding products to the cart
- Increasing and decreasing product quantities
- Removing individual products
- Clearing the cart
- Calculating the total price
- Saving cart data in LocalStorage

**Note:** Online payment and checkout integration are not implemented yet.

## Links

- **Live Demo:** https://00mohammad.github.io/Lumi-re-Jewelry/
- **GitHub Repository:** https://github.com/00mohammad/Lumi-re-Jewelry
- **Figma Design:** https://www.figma.com/design/MXs9G08T5IzsMjQsxu5yo7/Jewelry-Shop---Landing-Page--Community-?node-id=5-2381

---

<p align="center">
  Made with ❤️ by <strong>Mohammad Honarmande</strong>
</p>