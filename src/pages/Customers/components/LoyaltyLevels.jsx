import React from "react";
import { Trophy, Award, Medal } from "lucide-react";

const LoyaltyLevels = () => {
  const loyaltyLevels = [
    {
      name: "Platinum",
      icon: <Trophy size={16} />,
      personIcon: "🏆",
      color: "purple",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      borderColor: "border border-purple-200",
      description: "$3,000+ in purchases",
    },
    {
      name: "Gold",
      icon: <Award size={16} />,
      personIcon: "🏆",
      color: "amber",
      bgColor: "bg-amber-50",
      textColor: "text-amber-600",
      borderColor: "border border-amber-200",
      description: "$1,500 - $2,999 in purchases",
    },
    {
      name: "Silver",
      icon: <Medal size={16} />,
      personIcon: "🏆",
      color: "slate",
      bgColor: "bg-slate-50",
      textColor: "text-slate-600",
      borderColor: "border border-slate-200",
      description: "Under $1,500 in purchases",
    },
  ];

  return (
    <div className="rounded-xl bg-white/70 shadow p-6 mb-5">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">
        Loyalty Levels
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {loyaltyLevels.map((level, index) => (
          <div
            key={index}
            className={`rounded-lg ${level.bgColor} ${level.borderColor} p-4 border border-gray-200`}
          >
            <div className="flex items-center mb-2">
              <span className={`mr-2 text-lg ${level.textColor}`}>{level.icon}</span>
              <span className="mr-2 text-sm">{level.personIcon}</span>
              <span className={`font-semibold ${level.textColor}`}>
                {level.name}
              </span>
            </div>
            <div className={`text-sm ${level.textColor}`}>
              {level.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoyaltyLevels;


