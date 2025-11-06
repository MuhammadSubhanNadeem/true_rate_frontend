import MetricCard from "./metric-card"

export default function MetricsGrid() {
  const metrics = [
    { label: "Previous Rate", value: "2.14%" },
    { label: "Improved vs. base", value: "1.92%", badge: "22bps", isLoss: true },
    { label: "Verified Savings", value: "$46.2K" },
    { label: "Performance Score", value: "86", badge: "13", isLoss: false },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  )
}
