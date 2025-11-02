export default function SummaryTable() {
  const tableData = [
    {
      tier: "Distribution",
      type: "Referral",
      model: "20–30% commission",
      entryPrice: "—",
      range: "Revenue-share",
      notes: "Platforms like Shopify, Lightspeed",
    },
    {
      tier: "MoR",
      type: "Hybrid",
      model: "$2.5K–$5K + 10% perf",
      entryPrice: "$2.5K–$5K",
      range: "10% verified savings",
      notes: "Paddle, Kajabi",
    },
    {
      tier: "GovTech",
      type: "Flat",
      model: "Fixed monthly",
      entryPrice: "$5K–$15K",
      range: "—",
      notes: "PayFac model",
    },
    {
      tier: "Direct Merchants",
      type: "Hybrid",
      model: "Base + Perf",
      entryPrice: "$0 (Free Preview)",
      range: "$500–$5K/mo",
      notes: "Small–mid merchants",
    },
  ];

  return (
    <section className="w-full bg-white py-6 md:py-8 lg:py-10 px-4 md:px-6 lg:px-8">
      <div className="text-center mb-12 md:mb-16">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4">
          Summary Table
        </h1>
      </div>

      <div className="max-w-7xl w-full mx-auto rounded-lg shadow-lg overflow-x-auto">
        <table className="min-w-full border-collapse text-black">
          <thead>
            <tr className="bg-accent">
              <th className="border-r-2 text-center text-white py-3 px-4 font-bold whitespace-nowrap">
                Tier
              </th>
              <th className="border-r-2 text-center text-white py-3 px-4 font-bold whitespace-nowrap">
                Type
              </th>
              <th className="border-r-2 text-center text-white py-3 px-4 font-bold whitespace-nowrap">
                Model
              </th>
              <th className="border-r-2 text-center text-white py-3 px-4 font-bold whitespace-nowrap">
                Entry Price
              </th>
              <th className="border-r-2 text-center text-white py-3 px-4 font-bold whitespace-nowrap">
                Ongoing Cost
              </th>
              <th className="border-l-2 text-center text-white py-3 px-4 font-bold whitespace-nowrap">
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, idx) => (
              <tr
                key={idx}
                className="text-gray-600 hover:bg-gray-50 transition"
              >
                <td className="border-2 border-accent text-center py-3 px-4 whitespace-nowrap">
                  {row.tier}
                </td>
                <td className="border-2 border-accent text-center py-3 px-4 whitespace-nowrap">
                  {row.type}
                </td>
                <td className="border-2 border-accent text-center py-3 px-4 whitespace-nowrap">
                  {row.model}
                </td>
                <td className="border-2 border-accent text-center py-3 px-4 whitespace-nowrap">
                  {row.entryPrice}
                </td>
                <td className="border-2 border-accent text-center py-3 px-4 whitespace-nowrap">
                  {row.range}
                </td>
                <td className="border-2 border-accent text-center py-3 px-4 whitespace-nowrap">
                  {row.notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
