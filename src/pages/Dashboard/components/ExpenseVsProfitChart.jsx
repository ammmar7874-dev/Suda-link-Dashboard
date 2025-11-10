import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const data = [
  { month: "Dec", expense: 25, profit: 30 },
  { month: "Jan", expense: 28, profit: 32 },
  { month: "Feb", expense: 22, profit: 29 },
  { month: "Mar", expense: 29, profit: 35 },
  { month: "Apr", expense: 25, profit: 33 },
  { month: "May", expense: 30, profit: 38 },
  { month: "Jun", expense: 27, profit: 40 },
];

const ExpenseVsProfitChart = () => (
  <div
    className="rounded-xl bg-white/60 shadow p-5 mb-6 w-full"
    style={{ minHeight: 200 }}
  >
    <div className="flex justify-between mb-2">
      <span className="font-medium text-sm text-gray-700">
        Expense vs Profit
      </span>
      <span className="text-xs text-gray-400">Last 6 months</span>
    </div>
    <ResponsiveContainer width="100%" height={220}>
      <LineChart
        data={data}
        margin={{ top: 12, right: 30, left: 0, bottom: 8 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#daeafe"
        />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 13 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[0, 50]}
          tickCount={6}
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 13 }}
        />
        <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
        <Legend
          verticalAlign="bottom"
          align="center"
          iconType="circle"
          wrapperStyle={{ fontSize: 13, paddingTop: 10 }}
        />
        <Line
          type="monotone"
          dataKey="expense"
          stroke="#fb897e"
          strokeWidth={2}
          dot={{ r: 5, stroke: "#fff", strokeWidth: 2, fill: "#fb897e" }}
          name="Expense"
        />
        <Line
          type="monotone"
          dataKey="profit"
          stroke="#3cbfbf"
          strokeWidth={2}
          dot={{ r: 5, stroke: "#fff", strokeWidth: 2, fill: "#3cbfbf" }}
          name="Profit"
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default ExpenseVsProfitChart;


