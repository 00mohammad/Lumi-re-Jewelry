import { asset } from "../../utils/asset.js";
import { useCart } from "../cart/CartContext.jsx";

// Card used in the "Collections" section
export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleAdd = () =>
    addItem({
      id: product.id,
      name: product.title,
      price: Number(String(product.price).replace(/[^0-9.]/g, "")),
      image: product.image,
    });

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
      <img
        className="shopping-bag-icon"
        src={asset("icons/shopping-bag.svg")}
        alt=""
        role="button"
        tabIndex={0}
        aria-label={`Add ${product.title} to cart`}
        onClick={handleAdd}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleAdd();
          }
        }}
      />
    </div>
  );
}
