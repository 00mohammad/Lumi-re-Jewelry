import ProductCard from "../../features/products/ProductCard.jsx";
import { collectionProducts } from "../../features/products/products.data.js";
import { asset } from "../../utils/asset.js";

export default function Collection() {
  return (
    <section className="collections" id="collections" aria-labelledby="collections-title">
      <div className="collections-header">
        <h2 className="section-title" id="collections-title">Collections</h2>

        <a className="collections-more" href="#new-products">
          <span>More</span>
          <img className="collections-more-icon" src={asset("icons/more-arrow.svg")} alt="" />
        </a>
      </div>

      <div className="collections-products">
        <div className="collection-image">
          <img
            className="collection-desktop-image"
            src={asset("images/collection-desktop.png")}
            alt="A curated collection of fine jewelry"
            width="596"
            height="752"
            loading="lazy"
            decoding="async"
          />
        </div>

        {collectionProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
