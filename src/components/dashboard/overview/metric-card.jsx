import Image from "next/image";
export function MetricCard({
  icon,
  label,
  value,
  trend,
  trendType,
  boxColor,
  width,
  height,
}) {
  const trendColor =
    trendType === "neutral" ? "text-gray-500" : trendType === "positive" ? "text-green-500" : "text-red-500";

  return (
    <div className="bg-card rounded-lg p-4 border border-border">
      <div className="flex items-start justify-between mb-4">
        {/* <span className="text-2xl">{icon}</span> */}
        <div
          className={`w-10 h-10 relative ${boxColor} rounded-md flex items-center justify-center`}
        >
          <Image src={icon} width={width} height={height} alt={label} />
        </div>
        <span className={`text-sm font-semibold ${trendColor}`}>
          {trendType === "neutral" ? "" : trendType === "positive" ? "↑" : "↓"}{" "}
          {trend}
        </span>
      </div>
      <div className="space-y-1">
        <p className="text-3xl md:text-4xl font-bold text-black">{value}</p>
        <p className="text-sm text-gray-700">{label}</p>
      </div>
    </div>
  );
}
