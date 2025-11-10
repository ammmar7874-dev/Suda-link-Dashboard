import React from "react";
import { Gift, Medal, Trophy, Award } from "lucide-react";

const CustomerDetails = ({ customer, onAssign }) => {
  if (!customer) {
    return (
      <div className="rounded-xl bg-white shadow-lg p-6">
        <div className="text-center text-gray-500">
          Select a customer to view details
        </div>
      </div>
    );
  }

  const getLoyaltyBadge = (level) => {
    const badges = {
      Platinum: {
        bgColor: "bg-purple-50",
        borderColor: "border border-purple-200",
        textColor: "text-purple-800",
        icon: "🏆",
        Icon1: <Trophy size={16} />,
      },
      Gold: {
        bgColor: "bg-amber-50",
        borderColor: "border border-amber-200",
        textColor: "text-amber-600",
        icon: "🥇",
        Icon1: <Award size={16} />,
      },
      Silver: {
        bgColor: "bg-slate-50",
        borderColor: "border border-slate-200",
        textColor: "text-slate-600",
        icon: "🥈",
        Icon1: <Medal size={16} />,
      },
    };

    const badge = badges[level] || badges.Silver;

    return (
      <span
        className={`px-3 py-1 flex items-center rounded-lg text-xs font-medium ${badge.bgColor} ${badge.textColor} ${badge.borderColor}`}
      >
        <span className="mr-1">{badge.Icon1}</span>
        <span className="mr-1">{badge.icon}</span>
        {level}
      </span>
    );
  };

  return (
    <div className="rounded-xl bg-white/70 shadow-lg p-6">
      <div className="flex justify-between items-start mb-6">
        {/* Left Side - Customer Info */}
        <div className="flex items-start gap-4">
          {/* Rank Badge */}
          <div className="bg-linear-to-r from-cyan-400 to-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
            #{customer.rank}
          </div>

          {/* Customer Details */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-gray-800">
                {customer.name}
              </h3>
              <div>{getLoyaltyBadge(customer.loyaltyLevel)}</div>
            </div>

            <div className="space-y-1 mb-3">
              <div className="text-gray-600">{customer.email}</div>
              <div className="text-gray-600">{customer.phone}</div>
              <div className="text-sm text-gray-500">
                Member since: {customer.memberSince}
              </div>
            </div>

            <button
              onClick={onAssign}
              className="bg-emerald-700 cursor-pointer text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-md"
            >
              <span>
                <Gift size={16} />
              </span>
              Assign Discount Coupon
            </button>
          </div>
        </div>

        {/* Right Side - Purchase Statistics */}
        <div className="text-right">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-70 bg-white py-2 px-4 rounded-lg">
              <div className="text-sm text-gray-500">Total Purchases:</div>
              <div className="text-lg text-gray-800">
                ${customer.totalPurchases}
              </div>
            </div>
            <div className="flex items-center justify-between gap-70 bg-white py-2 px-4 rounded-lg">
              <div className="text-sm text-gray-500">Total Orders:</div>
              <div className="text-lg text-gray-800">
                {customer.totalOrders}
              </div>
            </div>
            <div className="flex items-center justify-between gap-70 bg-white py-2 px-4 rounded-lg">
              <div className="text-sm text-gray-500">Active Coupons:</div>
              <div className="text-lg text-gray-800">
                {customer.activeCoupons}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
