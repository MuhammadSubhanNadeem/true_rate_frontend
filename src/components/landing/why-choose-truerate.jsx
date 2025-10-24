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
    <section className="py-16 md:py-24 px-3 sm:px-5 lg:px-7 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">Why Teams Choose TrueRate</h2>

        <div className="overflow-x-auto mb-8 rounded-md border border-gray-200">
  <table className="w-full border-separate border-spacing-0 rounded-2xl overflow-hidden">
    <thead className="bg-[#f9fafb]">
      <tr>
        <th className="text-left py-4 px-4 font-bold text-accent border-b border-gray-200">
          Without TrueRate
        </th>
        <th className="text-left py-4 px-4 font-bold text-accent border-b border-gray-200">
          With TrueRate
        </th>
      </tr>
    </thead>

    <tbody>
      {comparison[0].items.map((item, index) => (
        <tr key={index} className="hover:bg-gray-50">
          <td className="py-4 px-4 text-gray-900 font-medium border-b border-gray-200">
            {item}
          </td>
          <td className="py-4 px-4 text-gray-600 border-b border-gray-200">
            {comparison[1].items[index]}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      </div>
    </section>
  )
}
