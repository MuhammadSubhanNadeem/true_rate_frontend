export default function ComparisonTables() {
  return (
    <section className="w-full bg-foreground py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* First Table */}
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-8 text-center">
            Why Teams Choose TrueRate
          </h2>

          <div className="overflow-x-auto shadow-md">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white">
                  <th className="border-b border-gray-300 px-4 py-3 text-left font-bold text-black">
                    Category
                  </th>
                  <th className="border-b border-gray-300 px-4 py-3 text-left font-bold text-black">
                    Without TrueRate
                  </th>
                  <th className="border-b border-gray-300 px-4 py-3 text-left font-bold text-black">
                    With TrueRate
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border-b border-gray-300 px-4 py-3 font-semibold text-black">
                    Visibility
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Limited insight into processor data
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Full transparency by issue type
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border-b border-gray-300 px-4 py-3 font-semibold text-black">
                    Optimization
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Manual one-time audits
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Automated monthly detection
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border-b border-gray-300 px-4 py-3 font-semibold text-black">
                    Scalability
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Fragmented reporting
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Unified dashboards and exports
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border-b border-gray-300 px-4 py-3 font-semibold text-black">
                    ROI
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Unclear or anecdotal
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Quantified savings and verified impact
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Second Table */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-8 text-center">
            Platform Pricing Summary
          </h2>

          <div className="overflow-x-auto shadow-md">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white">
                  <th className="border-b border-gray-300 px-4 py-3 text-left font-bold text-black">
                    Platform Type
                  </th>
                  <th className="border-b border-gray-300 px-4 py-3 text-left font-bold text-black">
                    They Process?
                  </th>
                  <th className="border-b border-gray-300 px-4 py-3 text-left font-bold text-black">
                    Model
                  </th>
                  <th className="border-b border-gray-300 px-4 py-3 text-left font-bold text-black">
                    Range
                  </th>
                  <th className="border-b border-gray-300 px-4 py-3 text-left font-bold text-black">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border-b border-gray-300 px-4 py-3 font-semibold text-black">
                    GovTech
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Yes (PayFac)
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Flat
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    $5K–$15K/mo
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    100% savings = your margin
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border-b border-gray-300 px-4 py-3 font-semibold text-black">
                    MoR
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Yes (Merchant)
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Hybrid
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    $2.5K–$5K + 10%
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Direct margin gain
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border-b border-gray-300 px-4 py-3 font-semibold text-black">
                    Distribution
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    No (Referral)
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Rev-share / White Label
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    Varies
                  </td>
                  <td className="border-b border-gray-300 px-4 py-3 text-gray-700">
                    20–30% commission
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
