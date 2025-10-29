"use client";
import { useRouter } from "next/navigation";
export default function DirectMerchants() {
  const router = useRouter();
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-2">
            Direct Merchants
          </h2>
          <p className="text-gray-600">
            Understand your true processing costs — fast.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Card 1 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-black mb-4">We provide:</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-1">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span className="text-gray-700">
                  Instant optimization preview (score, issue count, estimated
                  impact)
                </span>
              </li>
              <li className="flex items-center gap-1">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span className="text-gray-700">
                  Full Report with transaction-level breakdown and exports
                </span>
              </li>
              <li className="flex items-center gap-1">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span className="text-gray-700">
                  Optional Monitoring for automated monthly updates
                </span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-black mb-4">Pricing:</h3>
            <ul className="space-y-3">
              <li className="text-gray-700">
                <span className="font-semibold">Free Preview</span>
              </li>
              <li className="text-gray-700">
                <span className="font-semibold">Full Report:</span> $500–$2,500
                (one-time)
              </li>
              <li className="text-gray-700">
                <span className="font-semibold">Monitoring:</span>{" "}
                $500–$1,500/month + 10% of verified savings (cap $5K)
              </li>
            </ul>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => router.push("/scan")}
            className="common_button_style_to_r px-6 cursor-pointer"
          >
            Run Free Preview
          </button>
        </div>
      </div>
    </section>
  );
}
