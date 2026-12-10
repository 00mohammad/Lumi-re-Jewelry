import {
  collectionProducts,
  featuredProducts,
  formatPrice,
} from "../data/products.js";

// Icons are bundled by Vite the same way as the product images
const bagIcon = new URL(
  "../../../../assets/icons/shopping-bag.svg",
  import.meta.url,
).href;
const bagIconWhite = new URL(
  "../../../../assets/icons/shopping-bag-white.svg",
  import.meta.url,
).href;

// Builds one card for the "Collections" section
function createProductCard(product) {
  return `
    <div class="product-card" data-product-id="${product.id}">

      <img
        class="product-image"
        src="${product.image}"
        alt="${product.alt}"
        width="${product.width}"
        height="${product.height}"
        loading="lazy"
        decoding="async">

      <h3 class="product-title">${product.name}</h3>

      <p class="product-price">${formatPrice(product.price)}</p>

      <img
        class="shopping-bag-icon"
        src="${bagIcon}"
        alt=""
        aria-hidden="true">

    </div>
  `;
}

// Builds one card for the "New Products" section
function createFeaturedItem(product) {
  return `
    <article class="featured-item" data-product-id="${product.id}">

      <div class="featured-image">
        <img
          class="featured-product-image"
          src="${product.image}"
          alt="${product.alt}"
          width="${product.width}"
          height="${product.height}"
          loading="lazy"
          decoding="async">
      </div>

      <div class="featured-details">

        <div class="featured-content">
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)}</p>
        </div>

        <button
          type="button"
          class="featured-bag"
          aria-label="Add ${product.name} to bag">
          <img class="featured-bag-icon" src="${bagIconWhite}" alt="">
        </button>

      </div>

    </article>
  `;
}

// Fills both product sections (must run before the carousel starts)
export function renderProducts() {
  // Collections: cards go AFTER the big collection image already in the HTML
  const collectionContainer = document.getElementById("collection-products");
  if (collectionContainer) {
    collectionContainer.insertAdjacentHTML(
      "beforeend",
      collectionProducts.map(createProductCard).join(""),
    );
  }

  // New Products: the container is empty in the HTML, so we fill it
  const featuredContainer = document.getElementById("featured-list");
  if (featuredContainer) {
    featuredContainer.innerHTML = featuredProducts
      .map(createFeaturedItem)
      .join("");
  }
}
