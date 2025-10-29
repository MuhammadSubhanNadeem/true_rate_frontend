"use client";
import { useRouter } from "next/navigation";

export default function PurchaseFullReport() {
  const router = useRouter();
  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto bg-white border border-gray-200 rounded-lg p-8 md:p-12 shadow-md">
        <div className="bg-white border border-gray-200 rounded-lg p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-2 text-center text-black">
            Purchase Full Report (One-Time)
          </h3>
          <p className="text-center text-gray-600 mb-8">
            Unlock your complete diagnostic and detailed cost breakdown.
          </p>

          <div className="mb-8">
            <h4 className="font-bold mb-4 text-black">Full Report Includes</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-2">
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Transaction-level breakdown</span>
                </li>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Field-level analysis</span>
                </li>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Cost per issue and severity ranking</span>
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Exportable CSV + PDF</span>
                </li>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Recommendations for remediation</span>
                </li>
                <li className="flex items-center gap-1 text-gray-600">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>
                    Refund guarantee if score ≥95 and no actionable issues
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mb-3.5 overflow-x-auto">
            <table className="w-full border-collapse text-black">
              <thead>
                <tr className="border-gray-300">
                  <th className="border-2 border-gray-200 text-center py-3 px-4 font-bold">
                    Annual Volume
                  </th>
                  <th className="border-2 border-gray-200 text-center py-3 px-4 font-bold">
                    One-Time Price
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-gray-200 text-gray-600">
                  <td className=" border-2 border-gray-200 py-3 px-4">
                    {"< $10M"}
                  </td>
                  <td className=" border-2 border-gray-200 py-3 px-4">$500</td>
                </tr>
                <tr className="border-gray-200 text-gray-600">
                  <td className=" border-2 border-gray-200 py-3 px-4">
                    $10M–$50M
                  </td>
                  <td className=" border-2 border-gray-200 py-3 px-4">
                    $1,500
                  </td>
                </tr>
                <tr className="border-gray-200 text-gray-600">
                  <td className=" border-2 border-gray-200 py-3 px-4">
                    $50M–$200M
                  </td>
                  <td className=" border-2 border-gray-200 py-3 px-4">
                    $2,500
                  </td>
                </tr>
                <tr className="text-gray-600">
                  <td className=" border-2 border-gray-200 py-3 px-4">
                    $200M+
                  </td>
                  <td className=" border-2 border-gray-200 py-3 px-4">
                    Custom
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 mb-8 text-left">
            One-time purchase. No subscription required.
          </p>

          <div className="flex justify-center">
            <button
              onClick={() => router.push("/check-out")}
              className="common_button_style_to_r px-12 cursor-pointer"
            >
              Purchase Full Report
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
