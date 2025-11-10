import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../DashboardLayout";
import Sidebar from "../../components/Sidebar";
import { X, AlertTriangle } from "lucide-react";

const outOfStockProducts = [
  {
    id: "P-001",
    name: "Wireless Headphones Pro",
    price: 89.99,
    category: "Electronics",
  },
  {
    id: "P-002",
    name: "Smart Watch Series 5",
    price: 199.99,
    category: "Electronics",
  },
  {
    id: "P-003",
    name: "Leather Wallet",
    price: 45.99,
    category: "Accessories",
  },
  {
    id: "P-004",
    name: "Bluetooth Speaker Mini",
    price: 59.99,
    category: "Electronics",
  },
  {
    id: "P-005",
    name: "Running Shoes Pro",
    price: 129.99,
    category: "Fashion",
  },
  {
    id: "P-006",
    name: "Gaming Mouse",
    price: 79.99,
    category: "Electronics",
  },
  {
    id: "P-007",
    name: "Sunglasses Classic",
    price: 35.99,
    category: "Accessories",
  },
  {
    id: "P-008",
    name: "Portable Power Bank",
    price: 49.99,
    category: "Electronics",
  },
];

const OutOfStock = () => {
  const [selected, setSelected] = useState("dashboard");
  const navigate = useNavigate();

  return (
    <DashboardLayout
      sidebar={<Sidebar selected={selected} onSelect={setSelected} />}
    >
      <div className="p-2 md:p-6">
        {/* Main Title Card */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            {/* Left section: Button + Title + Subtitle */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 font-sm"
              >
                ← Back to Dashboard
              </button>
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-1">
                  Out of Stock Products
                </h2>
                <p className="text-gray-600 text-sm">
                  Review all products that are currently out of stock.
                </p>
              </div>
            </div>

            {/* Right section: Total Out of Stock card */}
            <div className="bg-amber-50 border-2 border-amber-200 rounded-lg px-4 py-2 text-center">
              <div className="text-sm text-amber-600">Total Out of Stock</div>
              <div className="text-lg font-bold text-orange-600">
                {outOfStockProducts.length}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {outOfStockProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              {/* Product Image Placeholder */}
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-400"
                >
                  <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path>
                  <path d="M12 22V12"></path>
                  <polyline points="3.29 7 12 12 20.71 7"></polyline>
                  <path d="m7.5 4.27 9 5.15"></path>
                </svg>
              </div>

              {/* Product Details */}
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-800 mb-2">
                  {product.name}
                </h3>
                <div className="text-sm text-gray-500 mb-1">
                  {product.id}
                </div>
                <div className="text-sm text-gray-600 flex items-center gap-22 mb-1 bg-white rounded-lg py-1.5 px-3 mb-2">
                  <span className="font-medium">$ Price:</span> ${product.price}
                </div>
                <div className="text-sm text-gray-600 flex items-center gap-14 mb-4 bg-white rounded-lg py-1.5 px-3">
                  <span className="font-medium">Category:</span>{" "}
                  {product.category}
                </div>

                {/* Out of Stock Button */}
                <button className="w-full py-2 px-4 text-amber-600 bg-amber-50 border border-amber-200 text-amber-600 font-medium rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <AlertTriangle className="w-5 h-5" />Out of Stock
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OutOfStock;
