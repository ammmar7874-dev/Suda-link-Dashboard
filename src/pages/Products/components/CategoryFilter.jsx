import React from "react";

const categories = [
  "All Products",
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Sports",
  "Books",
  "Toys",
];
const CategoryFilter = ({ current, onChange }) => (
  <div className="flex flex-wrap gap-2 pb-1 overflow-x-auto">
    {categories.map((cat) => (
      <button
        key={cat}
        className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition min-w-[85px] whitespace-nowrap shadow-sm ${
          current === cat
            ? "bg-slate-600 text-white"
            : "bg-white/80 text-gray-700 border-gray-200 hover:bg-slate-100"
        }`}
        style={{ boxShadow: current === cat ? "0 2px 8px #0001" : undefined }}
        onClick={() => onChange(cat)}
      >
        {cat}
      </button>
    ))}
  </div>
);
export default CategoryFilter;


