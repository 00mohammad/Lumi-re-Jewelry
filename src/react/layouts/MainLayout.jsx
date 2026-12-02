import { Outlet } from "react-router-dom";
import Header from "../features/navigation/Header.jsx";
import Footer from "./Footer.jsx";

export default function MainLayout() {
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
