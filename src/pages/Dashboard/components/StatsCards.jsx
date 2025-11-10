import React from "react";
import { useNavigate } from "react-router-dom";
import { Package, ShoppingCart, TrendingUp, TriangleAlert } from "lucide-react";

const cards = [
  {
    label: "Total Sales",
    count: "$24,560",
    backgroundColor: "bg-emerald-100",
    icon: <Package className="w-6 h-6 text-emerald-600" />,
    route: "/products-management",
  },
  {
    label: "Total Orders",
    count: "1,245",
    backgroundColor: "bg-sky-100",
    icon: <ShoppingCart className="w-6 h-6 text-sky-600" />,
    route: null,
  },
  {
    label: "Total Customers",
    count: "890",
    backgroundColor: "bg-blue-100",
    icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
    route: null,
  },
  {
    label: "Total Products",
    count: "320",
    backgroundColor: "bg-orange-100",
    icon: <TriangleAlert className="w-6 h-6 text-orange-600" />,
    route: "/out-of-stock",
  },
];

const StatsCards = () => {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
      {cards.map((card) => (
        <div
          key={card.label}
          onClick={() => card.route && navigate(card.route)}
          className={`rounded-lg bg-white/60 p-4 shadow flex items-center justify-between w-full ${
            card.route
              ? "cursor-pointer hover:bg-white/80 transition-colors"
              : ""
          }`}
        >
          {/* Left side: label + count */}
          <div className="flex flex-col">
            <div className="text-sm text-gray-600">{card.label}</div>
            <div className="text-lg font-semibold text-slate-800">
              {card.count}
            </div>
          </div>

          {/* Right side: icon */}
          <div
            className={`${card.backgroundColor} ${card.textColor} p-3 rounded-lg`}
          >
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
