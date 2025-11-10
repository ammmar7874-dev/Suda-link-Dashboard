import React from "react";

const CustomerManagement = ({ totalCustomers }) => {
  return (
    <div className="rounded-xl bg-white/70 shadow flex flex-col md:flex-row justify-between items-start md:items-center px-6 py-5 mb-5 gap-4 min-h-[75px]">
      <div>
        <div className="font-semibold text-base text-slate-800 mb-0.5">
          Customer Management
        </div>
        <div className="text-sm text-gray-500">
          Most frequent buyers with loyalty levels
        </div>
      </div>
      <div className="flex items-center gap-4">
        {/* Total Customers Card */}
        <div className="bg-white rounded-lg px-4 py-3 text-center">
          <div className="text-xs font-medium">Total Customers</div>
          <div className="text-xl font-bold">{totalCustomers}</div>
        </div>
      </div>
    </div>
  );
};

export default CustomerManagement;


