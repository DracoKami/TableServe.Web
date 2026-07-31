// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import CategoryDetailPage from "./categories/CategoryDetailPage";
import CategoriesPage from "./categories/CategoriesPage";
import CategoryCreatePage from "./categories/CategoryCreatePage";
import CategoryEditPage from "./categories/CategoryEditPage";
import MenuItemsPage from "./menuItems/MenuItemsPage";
import MenuItemCreatePage from "./menuItems/MenuItemCreatePage";
import MenuItemEditPage from "./menuItems/MenuItemEditPage";
import MenuItemDetailPage from "./menuItems/MenuItemDetailPage";
import OrdersPage from "./orders/OrdersPage";
import OrderDetailPage from "./orders/OrderDetailPage";
import OrderItemCreatePage from "./orders/OrderItemCreatePage";
import OrderItemEditPage from "./orders/OrderItemEditPage";
import StaffPage from "./staff/StaffPage";
import StaffCreatePage from "./staff/StaffCreatePage";
import StaffEditPage from "./staff/StaffEditPage";
import Layout from "./Layout";
import ErrorPage from "./ErrorPage";

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "categories/detail/:id", element: <CategoryDetailPage /> },
      { path: "menuitems/detail/:id", element: <MenuItemDetailPage /> },
      { path: "menuitems/create", element: <MenuItemCreatePage /> },
      { path: "categories/create", element: <CategoryCreatePage /> },
      { path: "categories/edit/:id", element: <CategoryEditPage /> },
      { path: "menuitems", element: <MenuItemsPage /> },
      { path: "menuitems/edit/:id", element: <MenuItemEditPage /> },
      { path: "orders/detail/:id", element: <OrderDetailPage /> },
      { path: "orders/detail/:id/orderitem/create", element: <OrderItemCreatePage /> },
      { path: "orders/detail/:id/orderitem/edit/:itemId", element: <OrderItemEditPage /> },
      { path: "orders", element: <OrdersPage /> },
      { path: "staff", element: <StaffPage /> },
      { path: "staff/create", element: <StaffCreatePage /> },
      { path: "staff/edit/:id", element: <StaffEditPage /> },
      { path: "categories", element: <CategoriesPage /> },
    ],
  },
]);

// Find the container element
const rootElement = document.getElementById("root")!;

// Mount once
createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);