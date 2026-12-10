import FeaturedCarousel from "../../features/products/FeaturedCarousel.jsx";
import { featuredProducts } from "../../features/products/products.data.js";

export default function Featured() {
  return (
    <section className="featured-products" id="new-products" aria-labelledby="featured-title">
      <FeaturedCarousel products={featuredProducts} />
    </section>
  );
}
