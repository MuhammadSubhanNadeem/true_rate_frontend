export default function SummaryTable() {
  const tableData = [
    {
      tier: "Distribution",
      type: "Referral",
      model: "20–30% commission",
      entryPrice: "—",
      ongoingCost: "Revenue-share",
      notes: "Platforms like Shopify, Lightspeed",
    },
    {
      tier: "MoR",
      type: "Hybrid",
      model: "$2.5K–$5K + 10% perf",
      entryPrice: "$2.5K–$5K",
      ongoingCost: "10% verified savings",
      notes: "Paddle, Kajabi",
    },
    {
      tier: "GovTech",
      type: "Flat",
      model: "Fixed monthly",
      entryPrice: "$5K–$15K",
      ongoingCost: "—",
      notes: "PayFac model",
    },
    {
      tier: "Direct Merchants",
      type: "Hybrid",
      model: "Base + Perf",
      entryPrice: "$0 (Free Preview)",
      ongoingCost: "$500–$5K/mo",
      notes: "Small-mid merchants",
    },
  ];

  return (
    <div className="w-full bg-white py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Table Section */}
        <div className="mb-12 md:mb-16 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-accent">
                <th className="px-4 py-3 md:px-6 md:py-4 text-left font-bold text-white text-sm md:text-base">
                  Tier
                </th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-left font-bold text-white text-sm md:text-base">
                  Type
                </th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-left font-bold text-white text-sm md:text-base">
                  Model
                </th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-left font-bold text-white text-sm md:text-base">
                  Entry Price
                </th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-left font-bold text-white text-sm md:text-base">
                  Ongoing Cost
                </th>
                <th className="px-4 py-3 md:px-6 md:py-4 text-left font-bold text-white text-sm md:text-base">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr
                  key={index}
                  className={`border-b-2 border-accent ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-4 py-3 md:px-6 md:py-4 text-gray-900 font-semibold text-sm md:text-base">
                    {row.tier}
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-gray-700 text-sm md:text-base">
                    {row.type}
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-gray-700 text-sm md:text-base">
                    {row.model}
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-gray-700 text-sm md:text-base">
                    {row.entryPrice}
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-gray-700 text-sm md:text-base">
                    {row.ongoingCost}
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-gray-700 text-sm md:text-base">
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black mb-6">
            Ready to see your optimization score?
          </h2>
          <button className="px-6 md:px-8 py-3 md:py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors text-sm md:text-base">
            Start Free Preview →
          </button>
        </div>
      </div>
    </div>
  );
}
