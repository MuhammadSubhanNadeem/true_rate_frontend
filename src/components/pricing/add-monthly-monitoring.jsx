"use client";
import { useRouter } from "next/navigation";

export default function AddMonthlyMonitoring() {
  const router = useRouter();
  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto border border-gray-200 rounded-lg shadow-lg">
        <div className="rounded-lg p-8 md:p-12 bg-white">
          <h3 className="text-2xl font-bold mb-2 text-center text-black">
            Add Monthly Monitoring (Optional)
          </h3>
          <p className="text-center text-gray-600 mb-8">
            After purchasing your Full Report, activate ongoing analytics.
          </p>

          <div className="mb-5">
            <h4 className="font-bold mb-2 text-black">Monitoring Includes</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <ul>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Automatic re-analysis every month</span>
                </li>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Dashboard with historical trends</span>
                </li>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Track progress as fixes take effect</span>
                </li>
              </ul>
              <ul>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Email/Slack alerts when new issues appear</span>
                </li>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>CEDP compliance tracking (for B2B)</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mb-5 overflow-x-auto">
            <table className="w-full border-collapse text-black">
              <thead>
                <tr className="border-gray-300">
                  <th className="border-2 border-gray-200 text-center py-3 px-4 font-bold">
                    Annual Volume
                  </th>
                  <th className="border-2 border-gray-200 text-center py-3 px-4 font-bold">
                    Base
                  </th>
                  <th className="border-2 border-gray-200 text-center py-3 px-4 font-bold">
                    + Performance Fee
                  </th>
                  <th className="border-2 border-gray-200 text-center py-3 px-4 font-bold">
                    Cap
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-gray-200 text-gray-600">
                  <td className="border-2 border-gray-200 py-3 px-4">
                    {"< $10M"}
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">
                    $500/mo
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">
                    +10% verified savings
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">$3K</td>
                </tr>
                <tr className="border-gray-200 text-gray-600">
                  <td className="border-2 border-gray-200 py-3 px-4">
                    $10M–$50M
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">
                    $1,000/mo
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">
                    +10% verified savings
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">$5K</td>
                </tr>
                <tr className="border-gray-200 text-gray-600">
                  <td className="border-2 border-gray-200 py-3 px-4">
                    $50M–$200M
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">
                    $1,500/mo
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">
                    +10% verified savings
                  </td>
                  <td className="border-2 border-gray-200 py-3 px-4">$7K</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mb-5 space-y-1 text-sm">
            <p>
              <span className="font-bold text-black">Fair & aligned:</span>
              <span className="text-gray-700">
                {" "}
                Base covers analysis costs. We only earn more when you save
                more.
              </span>
            </p>
            <p>
              <span className="font-bold text-black">Predictable:</span>
              <span className="text-gray-700">
                {" "}
                Never pay more than the monthly cap.
              </span>
            </p>
            <p>
              <span className="font-bold text-black">Flexible:</span>
              <span className="text-gray-700"> Cancel anytime.</span>
            </p>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => router.push("/check-out")}
              className="common_button_style_to_r px-12 cursor-pointer"
            >
              Enable Monitoring
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
