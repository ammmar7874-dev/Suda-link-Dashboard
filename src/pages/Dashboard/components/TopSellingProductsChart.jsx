import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Gateway str", value: 95 },
  { name: "The Rustic Fox", value: 76 },
  { name: "Velvet Vine", value: 65 },
  { name: "Blue Harbor", value: 63 },
  { name: "Nebula Novelties", value: 48 },
  { name: "Crimson Crafters", value: 38 },
  { name: "Tidal Treasures", value: 28 },
  { name: "Whimsy Well", value: 18 },
  { name: "Mercantile", value: 15 },
  { name: "Emporium", value: 13 },
];

const TopSellingProductsChart = () => (
  <div
    className="rounded-xl bg-white/60 shadow p-5 mb-6 w-full"
    style={{ minHeight: 300 }}
  >
    <div className="font-medium text-sm text-gray-700 mb-2">
      Top 10 Selling Products
    </div>
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        layout="vertical"
        data={data}
        margin={{ top: 5, right: 30, left: 0, bottom: 0 }}
        barCategoryGap={10}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#daeafe"
        />
        <XAxis
          type="number"
          domain={[0, 100]}
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 13 }}
        />
        <YAxis
          type="category"
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 13 }}
          width={130}
        />
        <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
        <Bar
          dataKey="value"
          fill="#648199"
          barSize={19}
          radius={[8, 8, 8, 8]}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default TopSellingProductsChart;


