import { asset } from "../../utils/asset.js";

// Card used in the "Collections" section
export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        className="product-image"
        src={asset(product.image)}
        alt={product.alt}
        width={product.width}
        height={product.height}
        loading="lazy"
        decoding="async"
      />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-price">{product.price}</p>
      <img className="shopping-bag-icon" src={asset("icons/shopping-bag.svg")} alt="" aria-hidden="true" />
    </div>
  );
}
