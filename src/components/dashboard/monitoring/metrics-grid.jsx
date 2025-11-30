import MetricCard from "./metric-card";

// const DEFAULT_METRICS = [
//   { label: "Previous Rate", value: "2.14%" },
//   { label: "Improved vs. base", value: "1.92%", badge: "22bps", isLoss: true },
//   { label: "Verified Savings", value: "$46.2K" },
//   { label: "Performance Score", value: "86", badge: "13", isLoss: false },
// ];
const DEFAULT_METRICS = [
  { label: "Previous Rate", value: "--" },
  { label: "Improved vs. base", value: "--", badge: "--", isLoss: true },
  { label: "Verified Savings", value: "--" },
  { label: "Performance Score", value: "--", badge: "--", isLoss: false },
];

export default function MetricsGrid({ metrics, isLoading }) {
  const resolvedMetrics =
    Array.isArray(metrics) && metrics.length ? metrics : DEFAULT_METRICS;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {resolvedMetrics.map((metric, index) => (
        <MetricCard
          key={`${metric?.label ?? "metric"}-${index}`}
          {...metric}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}
