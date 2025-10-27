export default function SummaryTable() {
  const tableData = [
    {
      tier: "Direct Merchants",
      type: "Stripe or CSV",
      model: "Free → One-Time + Optional Monitoring",
      range: "$0 → $500–$2.5K → $500–$5K/mo",
      notes: "Core customer path",
    },
    {
      tier: "GovTech",
      type: "PayFac",
      model: "Flat",
      range: "$5K–$15K/mo",
      notes: "All savings = margin",
    },
    {
      tier: "MoR",
      type: "Merchant",
      model: "Hybrid",
      range: "$2.5K–$5K + 10% perf",
      notes: "Direct savings benefit",
    },
    {
      tier: "Distribution",
      type: "Referral",
      model: "Revenue Share",
      range: "20–30% commission",
      notes: "Platform monetization",
    },
  ]

  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto border border-gray-200 rounded-lg shadow-lg">
        <div className="border border-gray-300 rounded-lg p-8 bg-white overflow-x-auto">
          <h2 className="text-2xl font-bold mb-6 text-black">Summary Table</h2>

          <table className="w-full border-collapse text-black">
            <thead>
              <tr className="">
                <th className="border-2 text-left py-3 px-4 font-bold">Tier</th>
                <th className="border-2 text-left py-3 px-4 font-bold">Type</th>
                <th className="border-2 text-left py-3 px-4 font-bold">Model</th>
                <th className="border-2 text-left py-3 px-4 font-bold">Typical Range</th>
                <th className="border-2 text-left py-3 px-4 font-bold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, idx) => (
                <tr key={idx} className="text-gray-600">
                  <td className="border-2 py-3 px-4">{row.tier}</td>
                  <td className="border-2 py-3 px-4">{row.type}</td>
                  <td className="border-2 py-3 px-4">{row.model}</td>
                  <td className="border-2 py-3 px-4">{row.range}</td>
                  <td className="border-2 py-3 px-4">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
