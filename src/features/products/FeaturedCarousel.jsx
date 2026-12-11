import { useRef } from "react";
import { asset } from "../../utils/asset.js";
import { useCart } from "../cart/CartContext.jsx";

// Title + prev/next buttons + scrollable product list
export default function FeaturedCarousel({ products }) {
  const listRef = useRef(null);
  const { addItem } = useCart();

  const handleAdd = (product) =>
    addItem({
      id: product.id,
      name: product.title,
      price: Number(String(product.price).replace(/[^0-9.]/g, "")),
      image: product.image,
    });

  // Scroll the list by one item (dir: -1 = previous, 1 = next)
  const scrollByItem = (dir) => {
    const list = listRef.current;
    if (!list) return;
    const item = list.firstElementChild;
    const step = item ? item.getBoundingClientRect().width : list.clientWidth;
    list.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <>
      <div className="featured-header">
        <div className="featured-title">
          <h2 id="featured-title">New Products</h2>
          <p>Brilliant design and unique elegance</p>
        </div>

        <div className="featured-navigation">
          <button
            type="button"
            aria-label="Previous product"
            onClick={() => scrollByItem(-1)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 12H4M10 6L4 12L10 18"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next product"
            onClick={() => scrollByItem(1)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 12H20M14 6L20 12L14 18"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="featured-list"
        aria-label="Featured jewelry products"
        role="region"
        ref={listRef}
      >
        {products.map((product) => (
          <article className="featured-item" key={product.id}>
            <div className="featured-image">
              <img
                className="featured-product-image"
                src={asset(product.image)}
                alt={product.title}
                width="298"
                height="298"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="featured-details">
              <div className="featured-content">
                <h3>{product.title}</h3>
                <p>{product.price}</p>
              </div>

              <button
                type="button"
                className="featured-bag"
                aria-label={`Add ${product.title} to bag`}
                onClick={() => handleAdd(product)}
              >
                <img
                  className="featured-bag-icon"
                  src={asset("icons/shopping-bag-white.svg")}
                  alt=""
                />
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
