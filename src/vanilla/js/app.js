import { renderProducts } from "./features/render-products.js";
import "./features/mobile-navigation.js";
import { initFeaturedCarousel } from "./features/featured-carousel.js";

// 1) Create the product cards first
renderProducts();

// 2) Then start the carousel, because it needs the cards to exist
initFeaturedCarousel();