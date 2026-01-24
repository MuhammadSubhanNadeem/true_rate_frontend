export default function PricingSection() {
  const pricingData = [
    {
      plan: "Self-Serve",
      dataSource: "Stripe API",
      monthlyPrice: "$500–$1,500",
    },
    {
      plan: "Enterprise",
      dataSource: "CSV Upload",
      monthlyPrice: "$2,500–$5,000",
    },
    {
      plan: "Platform",
      dataSource: "Multi-merchant",
      monthlyPrice: "$5K–$15K (Custom)",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-3 sm:px-5 lg:px-7 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">
          Simple, Transparent Pricing
        </h2>

        <div className="overflow-x-auto mb-8 rounded-md border border-gray-200">
          <table className="w-full border-separate border-spacing-0 rounded-2xl overflow-hidden">
            <thead className="bg-[#f9fafb]">
              <tr>
                <th className="text-left py-4 px-4 font-bold text-gray-900 border-b border-gray-200">
                  Plan
                </th>
                <th className="text-left py-4 px-4 font-bold text-gray-900 border-b border-gray-200">
                  Data Source
                </th>
                <th className="text-left py-4 px-4 font-bold text-gray-900 border-b border-gray-200">
                  Monthly Price
                </th>
              </tr>
            </thead>

            <tbody>
              {pricingData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="py-4 px-4 text-gray-900 font-medium border-b border-gray-200">
                    {row.plan}
                  </td>
                  <td className="py-4 px-4 text-gray-600 border-b border-gray-200">
                    {row.dataSource}
                  </td>
                  <td className="py-4 px-4 text-gray-600 border-b border-gray-200">
                    {row.monthlyPrice}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center space-y-3">
          <p className="text-gray-600 text-sm">
            14-day free trial available • Volume-based tiers
          </p>
          <a
            href="/pricing"
            className="text-accent hover:text-accent/80 font-semibold text-base"
          >
            See detailed pricing breakdown
          </a>
        </div>
      </div>
    </section>
  );
}
