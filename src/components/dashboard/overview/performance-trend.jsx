"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";

export function PerformanceTrend() {
  const data = [
    { month: "Jan", value: 65 },
    { month: "Feb", value: 72 },
    { month: "Mar", value: 68 },
    { month: "Apr", value: 78 },
    { month: "May", value: 85 },
    { month: "Jun", value: 73 },
  ];
  let [showChart, setShowChart] = useState(false);
  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <h2 className="text-xl font-bold text-black">Performance Trend</h2>
        <select
          name=""
          className="text-sm bg-transparent border rounded-md p-1.5 text-gray-900 cursor-pointer outline-none"
        >
          <option value="">Last 6 Months</option>
          <option value="">Last 3 Months</option>
          <option value="">Last Month</option>
        </select>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5 pb-5 items-center justify-center">
        <div className="flex flex-col items-center justify-center">
          <p className="text-3xl font-bold text-orange-500">+$185K</p>
          <p className="text-xs text-muted-foreground mb-1">
            Total Savings (6mo)
          </p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <p className="text-3xl font-bold text-green-500">73 → 86</p>
          <p className="text-xs text-muted-foreground mb-1">
            Score Improvement
          </p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <p className="text-3xl font-bold text-red-500">-0.34%</p>
          <p className="text-xs text-muted-foreground mb-1">Rate Reduction</p>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="w-full h-[280px] flex items-center justify-center rounded-lg bg-gray-100 pr-5">
        {showChart ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#374151" />
              <YAxis stroke="#374151" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#ff741d"
                strokeWidth={2}
                dot={{ fill: "#00000", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <div
              className={`w-10 h-10 relative bg-transparent rounded-md flex items-center justify-center`}
            >
              <Image
                src={"/dashboard/overview/graph.svg"}
                width={22}
                height={22}
                alt="Graph Icon"
              />
            </div>
            <div className="text-gray-500">
              Performance trend chart would appear here
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
