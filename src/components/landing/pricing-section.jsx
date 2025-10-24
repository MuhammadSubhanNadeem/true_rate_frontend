export default function PricingSection() {
  const pricingData = [
    { plan: "Self-Serve", dataSource: "Stripe API", monthlyPrice: "$500–$1,500" },
    { plan: "Enterprise", dataSource: "CSV Upload", monthlyPrice: "$2,500–$5,000" },
    { plan: "Platform", dataSource: "Multi-merchant", monthlyPrice: "$5K–$15K (Custom)" },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">Simple, Transparent Pricing</h2>

        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-4 px-4 font-bold text-gray-900">Plan</th>
                <th className="text-left py-4 px-4 font-bold text-gray-900">Data Source</th>
                <th className="text-left py-4 px-4 font-bold text-gray-900">Monthly Price</th>
              </tr>
            </thead>
            <tbody>
              {pricingData.map((row, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-4 px-4 text-gray-900 font-medium">{row.plan}</td>
                  <td className="py-4 px-4 text-gray-600">{row.dataSource}</td>
                  <td className="py-4 px-4 text-gray-900 font-medium">{row.monthlyPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center space-y-3">
          <p className="text-gray-600 text-sm">14-day free trial available • Volume-based tiers</p>
          <a href="#" className="text-orange-600 hover:text-orange-700 font-semibold text-base">
            See detailed pricing breakdown
          </a>
        </div>
      </div>
    </section>
  )
}
