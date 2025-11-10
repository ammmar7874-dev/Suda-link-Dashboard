import React from "react";

const NoOfUsersCard = () => (
  <div className="bg-white/60 rounded-lg p-5 shadow flex flex-col items-start min-h-[140px] w-full">
    {/* Title */}
    <div className="text-base font-semibold mb-1">Users Overview</div>

    {/* Icon + Data Row */}
    <div className="flex items-center mt-6">
      <div className="bg-cyan-100 p-3 mr-4 rounded-xl">
        {/* User Icon */}
        <svg
          className="w-7 h-7 text-cyan-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20v-2a6 6 0 0 1 12 0v2" />
        </svg>
      </div>
      <div>
        <div className="text-lg font-semibold text-slate-700">583 K</div>
        <div className="text-xs text-gray-500">Total Customers</div>
      </div>
    </div>
  </div>
);

export default NoOfUsersCard;
