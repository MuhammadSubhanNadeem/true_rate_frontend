import { Check, Minus } from "lucide-react"

export default function PricingTable() {
  const features = [
    { name: "Optimization score & issue count", free: true, report: true, monitoring: true },
    { name: "Estimated impact", free: true, report: true, monitoring: true },
    { name: "Transaction-level detail", free: false, report: true, monitoring: true },
    { name: "Field-level analysis", free: false, report: true, monitoring: true },
    { name: "CSV/PDF exports", free: false, report: true, monitoring: true },
    { name: "Automatic re-analysis", free: false, report: false, monitoring: true },
    { name: "Trends & alerts", free: false, report: false, monitoring: true },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto bg-white mt-20">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8 text-black">What You're Paying For</h2>

      <div className="overflow-x-auto">
        <table className="w-full table-fixed border-collapse border border-gray-200 rounded-md">
          <thead>
            <tr className="border border-gray-200 text-gray-900">
              <th className="border border-gray-200 bg-gray-100/70 text-left py-4 px-3 md:px-6 font-semibold text-sm md:text-base">Features</th>
              <th className="border border-gray-200 bg-gray-100/70 text-center py-4 px-3 md:px-6 font-semibold text-sm md:text-base">Preview (Free)</th>
              <th className="border border-gray-200 bg-accent/12 text-center py-4 px-3 md:px-6 font-semibold text-sm md:text-base">
                <span className="text-accent">Full Report</span>
              </th>
              <th className="border border-gray-200 bg-gray-100/70 text-center py-4 px-3 md:px-6 font-semibold text-sm md:text-base">Monitoring</th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="border border-gray-200 py-4 px-3 md:px-6 text-sm md:text-base text-gray-700 max-w-[180px]">{feature.name}</td>
                <td className="border border-gray-200 py-4 px-3 md:px-6 text-center">
                  {feature.free ? (
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-green-500 mx-auto" />
                  ) : (
                    <Minus className="w-5 h-5 md:w-6 md:h-6 text-gray-300 mx-auto" />
                  )}
                </td>
                <td className="border border-gray-200 bg-accent/12 py-4 px-3 md:px-6 text-center">
                  {feature.report ? (
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-green-500 mx-auto" />
                  ) : (
                    <Minus className="w-5 h-5 md:w-6 md:h-6 text-gray-300 mx-auto" />
                  )}
                </td>
                <td className="border border-gray-200 py-4 px-3 md:px-6 text-center">
                  {feature.monitoring ? (
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-green-500 mx-auto" />
                  ) : (
                    <Minus className="w-5 h-5 md:w-6 md:h-6 text-gray-300 mx-auto" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
