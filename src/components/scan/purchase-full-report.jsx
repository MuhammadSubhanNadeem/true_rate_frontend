"use client";
import { useRouter } from "next/navigation";

export default function PurchaseFullReport() {
  const router = useRouter();
  const pricingTiers = [
    { volume: "< $10M", price: "$500" },
    { volume: "$10M-$50M", price: "$1,500" },
    { volume: "$50M-$200M", price: "$2,500" },
    { volume: "$200M+", price: "Custom" },
  ];
  return (
    <div className="w-full border border-gray-200 rounded-lg p-6 md:p-8 bg-white shadow-md">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-black">
        Purchase Full Report ($500-$2,500)
      </h2>
      <p className="text-center text-gray-600 text-md md:text-base mb-8">
        Once you've seen your preview, unlock the complete analysis.
      </p>

      <div className="flex flex-col gap-5 mb-5">
        {/* Left Column */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-gray-900">
            Full Report Includes
          </h3>
          <ul className="space-y-2 text-sm md:text-base">
            <li className="flex items-center gap-1 text-gray-700">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>
                Transaction-level breakdown (which transactions failed
                validation)
              </span>
            </li>
            <li className="flex items-center gap-1 text-gray-700">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Field-level analysis (which fields are missing)</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Cost impact per issue type</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Issue severity ranking</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Exportable CSV + PDF report</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Recommendations for remediation</span>
            </li>
          </ul>
        </div>

        {/* Right Column - Pricing Table */}
        <div>
          <h3 className="font-bold text-lg mb-2 text-gray-900">Pricing</h3>
          {/* <table className="w-full border-collapse border border-gray-300"> */}
          <table className="w-full border-collapse border-2 border-gray-300">
            <thead>
              <tr className="bg-white text-gray-900">
                <th className="border-2 border-gray-300 p-3 text-center font-bold text-md">
                  Annual Volume
                </th>
                <th className="border-2 border-gray-300 p-3 text-center font-bold text-md">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {pricingTiers.map((tier, idx) => (
                <tr key={idx} className="bg-white text-gray-700">
                  <td className="border-2 border-gray-300 p-3 text-sm xl:text-md">
                    {tier.volume}
                  </td>
                  <td className="border-2 border-gray-300 p-3 text-left text-sm xl:text-md">
                    {tier.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs md:text-sm text-gray-600 mt-4">
            One-time purchase. No subscription required.
          </p>
        </div>
      </div>

      <div className="flex justify-center">
        <button onClick={() => router.push("/check-out")} className="common_button_style_to_r px-8 cursor-pointer">
          Purchase Full Report
        </button>
      </div>
    </div>
  );
}
