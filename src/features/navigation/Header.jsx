import Logo from "../../components/common/Logo.jsx";
import MobileMenu from "./MobileMenu.jsx";
import useMobileMenu from "./useMobileMenu.js";
import { useCart } from "../cart/CartContext.jsx";
import { asset } from "../../utils/asset.js";

// The hero section is passed as children because it lives inside the header
export default function Header({ children }) {
  const { isOpen, toggle, close } = useMobileMenu();
  const { count, openCart } = useCart();

  return (
    <header className="site-header" id="top">
      <div className="header-content">
        <div className="header-container">
          <button
            className="menu-toggle"
            type="button"
            aria-label="Open navigation"
            aria-controls="primary-navigation"
            aria-expanded={isOpen}
            onClick={toggle}
          >
            <img className="menu-icon" src={asset("icons/menu.svg")} alt="" />
          </button>

          <Logo />

          <MobileMenu isOpen={isOpen} onNavigate={close} />

          <div className="header-actions">
            <img className="search-icon" src={asset("icons/search.svg")} alt="" />
            <button
              className="cart-toggle"
              type="button"
              aria-label={`Open cart, ${count} items`}
              onClick={openCart}
            >
              <img className="shopping-icon" src={asset("icons/shopping-bag.svg")} alt="" />
              {count > 0 && <span className="cart-badge">{count}</span>}
            </button>
            <img className="profile-icon" src={asset("images/profile-avatar.png")} alt="" width="40" height="40" />
          </div>
        </div>

        {children}
      </div>
    </header>
  );
}



