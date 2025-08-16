import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import SignUp from "./components/Sign Up/SignUp.jsx";
import Login from "./components/Sign In/Login.jsx";
import Home from "./components/Home/Home.jsx";
import ContactPage from "./components/ContactPage/ContactPage.jsx";
import CategoryGrid from "./components/CategoryGrid/CatagoryGrid.jsx";
import AddProduct from "./components/AdminPandel/AddProduct.jsx";
import Orders from "./components/AdminPandel/Orders.jsx";
import Smartphones from "./components/CategoryPage/Category/Smartphones.jsx";
import Laptops from "./components/CategoryPage/Category/Laptops.jsx";
import Headphones from "./components/CategoryPage/Category/Headphones.jsx";
import SmartWatches from "./components/CategoryPage/Category/SmartWatches.jsx";
import Gaming from "./components/CategoryPage/Category/Gaming.jsx";
import Tshirt from "./components/CategoryPage/Category/Tshirt.jsx";
import Jackets from "./components/CategoryPage/Category/Jackets.jsx";
import Sneakers from "./components/CategoryPage/Category/Sneakers.jsx";
import Hoddie from "./components/CategoryPage/Category/Hoodie.jsx";
import Accessories from "./components/CategoryPage/Category/Accessories.jsx";
import PrivateRouter2 from "./components/PrivateRouter/PrivateRouter2.jsx";
import ProductDetailsPage from "./components/ProductDetailsPage/ProductDetailsPage.jsx";
import PrivateRouter from "./components/PrivateRouter/PrivateRouter.jsx";
import CheckoutPage from "./components/CheckoutPage/CheckoutPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <h2>Page Not Found!</h2>,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/register",
        element: <SignUp />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
      {
        path: "/addproduct",
        element: (
          <PrivateRouter2>
            <AddProduct />
          </PrivateRouter2>
        ),
      },
      {
        path: "/orders",
        element: (
          <PrivateRouter2>
            <Orders />
          </PrivateRouter2>
        ),
        loader: () => fetch("http://localhost:3000/corders"),
      },
      {
        path: "/category",
        element: <CategoryGrid />,
      },
      {
        path: "/category/smartphones",
        element: <Smartphones />,
        loader: () => fetch("http://localhost:3000/products/smartphones"),
      },
      {
        path: "/category/laptops",
        element: <Laptops></Laptops>,
        loader: () => fetch("http://localhost:3000/products/laptops"),
      },
      {
        path: "/category/headphones",
        element: <Headphones></Headphones>,
        loader: () => fetch("http://localhost:3000/products/headphones"),
      },
      {
        path: "/category/smartwatches",
        element: <SmartWatches></SmartWatches>,
        loader: () => fetch("http://localhost:3000/products/smartwatches"),
      },
      {
        path: "/category/gaming",
        element: <Gaming></Gaming>,
        loader: () => fetch("http://localhost:3000/products/gaming"),
      },
      {
        path: "/category/tshirts",
        element: <Tshirt></Tshirt>,
        loader: () => fetch("http://localhost:3000/products/tshirts"),
      },
      {
        path: "/category/jackets",
        element: <Jackets></Jackets>,
        loader: () => fetch("http://localhost:3000/products/jackets"),
      },
      {
        path: "/category/sneakers",
        element: <Sneakers></Sneakers>,
        loader: () => fetch("http://localhost:3000/products/sneakers"),
      },
      {
        path: "/category/hoddies",
        element: <Hoddie></Hoddie>,
        loader: () => fetch("http://localhost:3000/products/hoddies"),
      },
      {
        path: "/category/accessories",
        element: <Accessories></Accessories>,
        loader: () => fetch("http://localhost:3000/products/accessories"),
      },
      {
        path: "/product/:id",
        element: <ProductDetailsPage />,
        loader: ({ params }) =>
          fetch(`http://localhost:3000/product/${params.id}`),
      },
      {
        path: "/product/checkout",
        element: (
          <PrivateRouter>
            <CheckoutPage />
          </PrivateRouter>
        ),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
