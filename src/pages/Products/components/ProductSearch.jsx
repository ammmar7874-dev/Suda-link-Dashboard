import React from "react";
const ProductSearch = ({ value, onChange }) => (
  <div className="relative flex items-center w-full">
    <span className="absolute left-3 text-gray-400">
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    </span>
    <input
      type="text"
      className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 bg-white/75 focus:bg-white/90 focus:ring-2 focus:ring-blue-100 text-sm outline-none shadow-sm placeholder-gray-400"
      placeholder="Search products by name..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      autoComplete="off"
    />
  </div>
);
export default ProductSearch;


