import React from "react";
const ProductHeader = ({ onManageDiscounts }) => (
  <div className="rounded-xl bg-white/70 shadow flex flex-col md:flex-row justify-between items-start md:items-center px-6 py-5 mb-5 gap-4 min-h-[75px]">
    <div>
      <div className="font-semibold text-base text-slate-800 mb-0.5">
        Products Management
      </div>
      <div className="text-sm text-gray-500">
        Manage your product inventory and pricing
      </div>
    </div>
    <button
      onClick={onManageDiscounts}
      className="bg-slate-700 hover:bg-slate-900 text-white rounded px-5 py-2 text-xs font-medium transition self-end md:self-auto"
    >
      Manage Discounts
    </button>
  </div>
);
export default ProductHeader;


