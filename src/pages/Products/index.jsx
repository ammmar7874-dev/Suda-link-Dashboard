import React, { useState } from "react";
import DashboardLayout from "../DashboardLayout";
import Sidebar from "../../components/Sidebar";
import ProductHeader from "./components/ProductHeader";
import ProductSearch from "./components/ProductSearch";
import CategoryFilter from "./components/CategoryFilter";
import ProductCard from "./components/ProductCard";

const initialProducts = [
  {
    id: 1,
    title: "Premium Wireless Headphones",
    category: "Electronics",
    stock: 45,
    price: 71.99,
    oldPrice: 79.99,
    discountText: "10% OFF",
    isLowStock: false,
  },
  {
    id: 2,
    title: "Smart Watch Pro",
    category: "Electronics",
    stock: 23,
    price: 249.99,
    oldPrice: null,
    discountText: null,
    isLowStock: true,
  },
  {
    id: 3,
    title: "Cotton T-Shirt Pack",
    category: "Fashion",
    stock: 120,
    price: 29.99,
    oldPrice: null,
    discountText: null,
    isLowStock: false,
  },
  {
    id: 4,
    title: "Running Shoes",
    category: "Fashion",
    stock: 67,
    price: 76.49,
    oldPrice: 89.99,
    discountText: "15% OFF",
    isLowStock: false,
  },
  {
    id: 5,
    title: "Scented Candle Set",
    category: "Home & Garden",
    stock: 50,
    price: 19.99,
    oldPrice: 24.99,
    discountText: "20% OFF",
    isLowStock: false,
  },
  {
    id: 6,
    title: "Garden Tool Kit",
    category: "Home & Garden",
    stock: 15,
    price: 34.99,
    oldPrice: 39.99,
    discountText: "12% OFF",
    isLowStock: true,
  },
  {
    id: 7,
    title: "Yoga Mat",
    category: "Sports",
    stock: 32,
    price: 22.49,
    oldPrice: 25.99,
    discountText: null,
    isLowStock: false,
  },
  {
    id: 8,
    title: "Football",
    category: "Sports",
    stock: 14,
    price: 14.99,
    oldPrice: 18.99,
    discountText: "20% OFF",
    isLowStock: true,
  },
  {
    id: 9,
    title: "Adventure Novel",
    category: "Books",
    stock: 93,
    price: 12.99,
    oldPrice: 15.99,
    discountText: "18% OFF",
    isLowStock: false,
  },
  {
    id: 10,
    title: "Children's Story Book",
    category: "Books",
    stock: 41,
    price: 7.99,
    oldPrice: null,
    discountText: null,
    isLowStock: false,
  },
  {
    id: 11,
    title: "Remote Control Car",
    category: "Toys",
    stock: 24,
    price: 34.99,
    oldPrice: 44.99,
    discountText: "22% OFF",
    isLowStock: true,
  },
  {
    id: 12,
    title: "Building Blocks Set",
    category: "Toys",
    stock: 110,
    price: 29.99,
    oldPrice: null,
    discountText: null,
    isLowStock: false,
  },
  {
    id: 13,
    title: "Bluetooth Speaker Mini",
    category: "Electronics",
    stock: 36,
    price: 24.99,
    oldPrice: 29.99,
    discountText: "17% OFF",
    isLowStock: false,
  },
  {
    id: 14,
    title: "Classic Jeans",
    category: "Fashion",
    stock: 5,
    price: 37.99,
    oldPrice: 49.99,
    discountText: "25% OFF",
    isLowStock: true,
  },
  {
    id: 15,
    title: "Cookware Pan Set",
    category: "Home & Garden",
    stock: 18,
    price: 79.99,
    oldPrice: 99.99,
    discountText: "20% OFF",
    isLowStock: true,
  },
];
const allCategories = [
  "All Products",
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Sports",
  "Books",
  "Toys",
];
const Products = () => {
  const [selected, setSelected] = useState("products");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Products");

  const filtered = initialProducts.filter((product) => {
    const matchesCategory =
      category === "All Products" || product.category === category;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <DashboardLayout
      sidebar={<Sidebar selected={selected} onSelect={setSelected} />}
    >
      <div className="p-2 md:p-6 ">
        <ProductHeader onManageDiscounts={() => {}} />
        {/* Search Bar */}
        <div className="mb-5 rounded-xl bg-white/60 shadow px-4 py-3">
          <ProductSearch value={search} onChange={setSearch} />
        </div>
        {/* Category Filter */}
        <div className="mb-5 rounded-xl bg-white/60 shadow px-4 py-3">
          <div className="text-sm text-gray-600 mb-1 font-medium">
            Categories
          </div>
          <CategoryFilter current={category} onChange={setCategory} />
        </div>
        {/* Product List */}
        <div className="text-[15px] font-semibold text-slate-700 mb-3">
          All Products ({filtered.length})
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};
export default Products;
