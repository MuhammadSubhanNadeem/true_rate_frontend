import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DEFAULT_CHART_DATA = [
  { month: "May", baseRate: 2.2, currentRate: 2.0 },
  { month: "Jun", baseRate: 2.05, currentRate: 1.7 },
  { month: "Jul", baseRate: 1.95, currentRate: 1.5 },
  { month: "Aug", baseRate: 1.85, currentRate: 1.3 },
  { month: "Sep", baseRate: 1.75, currentRate: 1.15 },
  { month: "Oct", baseRate: 1.7, currentRate: 1.05 },
];

export default function TrendChart({ data }) {
  const chartData =
    Array.isArray(data) && data.length ? data : DEFAULT_CHART_DATA;

  return (
    <div className="border border-gray-200 rounded-lg p-6 mb-8 bg-white">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-lg font-bold text-black">Trend (Last 6 Months)</h2>
        <div className="flex gap-4 mt-3 sm:mt-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <span className="text-gray-700 text-sm">Base Rate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-gray-700 text-sm">Current Rate</span>
          </div>
        </div>
      </div>
      <div className="relative w-full h-80 flex items-center justify-center">
        <div className="absolute w-fit -rotate-90 text-gray-500 font-semibold text-xs text-center content-center text-nowrap top-1/2 left-0 -translate-y-1/2 -translate-x-2">
          Rate (%)
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="0" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              stroke="#E5E7EB"
              tick={{ fill: "#71717A" }}
            />
            <YAxis stroke="#E5E7EB" tick={{ fill: "#71717A" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#000" }}
            />
            <Line
              type="monotone"
              dataKey="baseRate"
              stroke="#9ca3af"
              dot={{ fill: "#9ca3af", r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="currentRate"
              stroke="#3b82f6"
              dot={{ fill: "#3b82f6", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
