import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Sold units", value: 32 },
  { name: "Total units", value: 68 },
];

const COLORS = ["#64B5F6", "#0F4C75"];

const InventoryValuesCard = () => (
  <div className="bg-linear-to-br from-[#EAF6FF] to-[#DFF1FF] rounded-xl shadow-md p-5 flex flex-col items-center justify-between min-h-[120px] w-full">
    {/* Title */}
    <div className="text-base font-semibold mb-3">
      Inventory Values
    </div>

    {/* Chart */}
    <div className="flex justify-center items-center mt-2 mb-2">
      <ResponsiveContainer width={100} height={100}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={30}
            outerRadius={45}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>

    {/* Legend */}
    <div className="flex flex-col items-start text-xs text-gray-600 space-y-1 mt-3">
      <div className="flex items-center">
        <span className="w-3 h-3 rounded bg-[#64B5F6] mr-2"></span> Sold units
      </div>
      <div className="flex items-center">
        <span className="w-3 h-3 rounded bg-[#0F4C75] mr-2"></span> Total units
      </div>
      <div className="text-gray-500 mt-1 text-sm font-semibold">32%</div>
    </div>
  </div>
);

export default InventoryValuesCard;
