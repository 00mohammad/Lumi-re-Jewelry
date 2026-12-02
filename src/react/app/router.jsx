import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import HomePage from "../pages/HomePage.jsx";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainLayout />,
      children: [{ index: true, element: <HomePage /> }],
    },
  ],
  { basename: `${import.meta.env.BASE_URL}react.html` }
);

export default router;
