import { useEffect } from "react";
import { useCart } from "./CartContext.jsx";
import { asset } from "../../utils/asset.js";
import "./cart.css";

const formatPrice = (n) =>
  `${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} $`;

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, increase, decrease, remove, clear } = useCart();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeCart]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div className={`cart-overlay ${isOpen ? "is-open" : ""}`} onClick={closeCart} />
      <aside
        className={`cart-drawer ${isOpen ? "is-open" : ""}`}
        inert={!isOpen}
        aria-label="Shopping cart"
      >
        <header className="cart-drawer__header">
          <h2>Your Cart</h2>
          <button onClick={closeCart} aria-label="Close cart">Close</button>
        </header>

        {items.length === 0 ? (
          <p className="cart-drawer__empty">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-drawer__list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={asset(item.image)} alt={item.name} />
                  <div className="cart-item__info">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.price)}</p>
                    <div className="cart-item__qty">
                      <button onClick={() => decrease(item.id)} aria-label="Decrease">-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => increase(item.id)} aria-label="Increase">+</button>
                    </div>
                  </div>
                  <button className="cart-item__remove" onClick={() => remove(item.id)} aria-label="Remove">
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <footer className="cart-drawer__footer">
              <div className="cart-drawer__total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button className="cart-drawer__checkout">Checkout</button>
              <button className="cart-drawer__clear" onClick={clear}>Clear cart</button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}

