import { Outlet } from "react-router-dom";
import Footer from "./Footer.jsx";
import CartDrawer from "../features/cart/CartDrawer.jsx";

export default function MainLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Outlet />
      <Footer />
      <CartDrawer />
    </>
  );
}
