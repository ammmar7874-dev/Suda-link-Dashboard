import React from "react";
import headphoneImg from "../../../assets/images/headphone.jpeg";

const ProductCard = ({
  title,
  category,
  stock,
  price,
  oldPrice,
  discountText,
  isLowStock,
  onEdit,
}) => (
  <div className="rounded-2xl bg-white/60 shadow p-4 flex flex-col transition hover:shadow-lg min-w-[230px] max-w-xs w-full">
    <div className="rounded-xl bg-slate-100 overflow-hidden mb-4 min-h-[180px] flex items-center justify-center">
      <img
        src={headphoneImg}
        alt={title}
        className="object-cover w-full h-[180px]"
      />
    </div>
    <div className="flex-1">
      <div className="font-medium text-slate-700 text-md mb-1 truncate">
        {title}
      </div>
      <div className="text-sm text-gray-400">
        Category: <span className="text-gray-600">{category}</span>
      </div>
      <div className="text-sm text-gray-400">
        Stock:
        <span
          className={isLowStock ? "text-red-400 ml-1" : "text-teal-600 ml-1"}
        >
          {stock} units
        </span>
      </div>
    </div>
    <div className="mt-3 flex items-center justify-between">
      <div className="flex flex-col gap-1">
        {oldPrice && (
          <span className="text-xs text-gray-400 line-through">
            ${oldPrice}
          </span>
        )}
        <span className="text-lg font-bold">${price}</span>
        {!!discountText && (
          <span className="text-sm text-green-500">{discountText}</span>
        )}
      </div>
      <div>
        <button
          onClick={onEdit}
          className="mt-3 self-end p-2 bg-transparent text-slate-400 hover:text-blue-500 transition rounded-full"
        >
          {/* Pencil Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-pen w-4 h-4 text-slate-600"
            aria-hidden="true"
          >
            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
);
export default ProductCard;


