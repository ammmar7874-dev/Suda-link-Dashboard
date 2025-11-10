import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import loadable from "@loadable/component";

const Login = loadable(() => import("./pages/Login.jsx"));
const Dashboard = loadable(() => import("./pages/Dashboard/index.jsx"));
const Products = loadable(() => import("./pages/Products/index.jsx"));
const Orders = loadable(() => import("./pages/Orders/index.jsx"));
const Customers = loadable(() => import("./pages/Customers/index.jsx"));
const Support = loadable(() => import("./pages/support/index.jsx"));
const OutOfStock = loadable(() => import("./pages/OutOfStock/index.jsx"));
const ProductsManagement = loadable(() =>
  import("./pages/ProductsManagement/index.jsx")
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/support" element={<Support />} />
        <Route path="/out-of-stock" element={<OutOfStock />} />
        <Route path="/products-management" element={<ProductsManagement />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
