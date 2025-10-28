export default function ComparisonTable() {
  const features = [
    { name: "Optimization score", free: true, full: true, monthly: true },
    { name: "Issue count", free: true, full: true, monthly: true },
    { name: "Estimated impact", free: true, full: true, monthly: true },
    { name: "Transaction breakdown", free: false, full: true, monthly: true },
    { name: "Field-level analysis", free: false, full: true, monthly: true },
    { name: "Cost per issue", free: false, full: true, monthly: true },
    { name: "PDF/CSV exports", free: false, full: true, monthly: true },
    { name: "Monthly re-analysis", free: false, full: false, monthly: true },
    { name: "Trend tracking", free: false, full: false, monthly: true },
    { name: "Alerts", free: false, full: false, monthly: true },
    { name: "Dashboard", free: false, full: false, monthly: true },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-black">
        What Each Level Gets You
      </h2>

      <table className="w-full border-collapse border-2 border-gray-300">
        <thead>
          <tr className="bg-white">
            <th className="border-2 border-gray-300 p-2 md:p-2 text-center font-bold text-sm md:text-base text-gray-900">
              Feature
            </th>
            <th className="border-2 border-gray-300 p-2 md:p-2 text-center font-bold text-sm md:text-base text-gray-900">
              Free Preview
            </th>
            <th className="border-2 border-gray-300 p-2 md:p-2 text-center font-bold text-sm md:text-base text-gray-900">
              Full Report
            </th>
            <th className="border-2 border-gray-300 p-2 md:p-2 text-center font-bold text-sm md:text-base text-gray-900">
              + Monthly Monitoring
            </th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature, idx) => (
            <tr key={idx} className="bg-white">
              <td className="border-2 border-gray-300 p-2 md:p-2 text-sm md:text-base text-gray-700">
                {feature.name}
              </td>
              <td className="border-2 border-gray-300 p-2 md:p-2 text-left">
                {feature.free ? (
                  <svg className="w-5 h-5 fill-green-400" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                ) : (
                  <span className="text-red-600 font-black mt-0.5">✕</span>
                )}
              </td>
              <td className="border-2 border-gray-300 p-2 md:p-2 text-left">
                {feature.full ? (
                  <svg className="w-5 h-5 fill-green-400" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                ) : (
                  <span className="text-red-600 font-black mt-0.5">✕</span>
                )}
              </td>
              <td className="border-2 border-gray-300 p-2 md:p-2 text-left">
                {feature.monthly ? (
                  <svg className="w-5 h-5 fill-green-400" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                ) : (
                  <span className="text-red-600 font-black mt-0.5">✕</span>
                )}
              </td>
            </tr>
          ))}
          <tr className="bg-white font-bold">
            <td className="border-2 border-gray-300 p-2 md:p-2 text-sm md:text-base text-gray-700 font-normal">
              Price
            </td>
            <td className="border-2 border-gray-300 text-gray-900 p-2 md:p-2 text-center text-sm md:text-base">
              Free
            </td>
            <td className="border-2 border-gray-300 text-gray-900 p-2 md:p-2 text-center text-sm md:text-base">
              $500-$2,500
            </td>
            <td className="border-2 border-gray-300 text-gray-900 p-2 md:p-2 text-center text-sm md:text-base">
              +$500-$7K/mo
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
