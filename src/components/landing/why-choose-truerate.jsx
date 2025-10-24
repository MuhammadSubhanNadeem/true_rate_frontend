export default function WhyChooseTrueRate() {
  const comparison = [
    {
      category: "Without TrueRate",
      items: ["One-time audits", "Limited visibility", "Manual spreadsheets", "Reactive cost management"],
    },
    {
      category: "With TrueRate",
      items: [
        "Continuous monthly analysis",
        "Clear breakdown by issue type",
        "Automated dashboards & reports",
        "Proactive optimization tracking",
      ],
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">Why Teams Choose TrueRate</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-4 px-4 font-bold text-orange-600 text-lg">Without TrueRate</th>
                <th className="text-left py-4 px-4 font-bold text-orange-600 text-lg">With TrueRate</th>
              </tr>
            </thead>
            <tbody>
              {comparison[0].items.map((item, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="py-4 px-4 text-gray-700">{item}</td>
                  <td className="py-4 px-4 text-gray-700">{comparison[1].items[index]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
