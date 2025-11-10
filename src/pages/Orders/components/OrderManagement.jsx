import React from "react";

const OrderManagement = ({ totalOrders }) => {
  return (
    <div className="rounded-xl bg-white/70 shadow flex flex-col md:flex-row justify-between items-start md:items-center px-6 py-5 mb-5 gap-4 min-h-[75px]">
      <div>
        <div className="font-semibold text-base text-slate-800 mb-0.5">
          Orders Management
        </div>
        <div className="text-sm text-gray-500">
          View and manage customer orders
        </div>
      </div>
      <div className="flex items-center gap-4">
        {/* Total Orders Card */}
        <div className="bg-white rounded-lg px-4 py-3 text-center">
          <div className="text-xs font-medium">Total Orders</div>
          <div className="text-xl">{totalOrders}</div>
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;
