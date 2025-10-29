"use client";
import { useRouter } from "next/navigation";

export default function AddMonthlyMonitoring() {
  const router = useRouter();
  return (
    <div className="w-full border border-gray-200 rounded-lg p-6 md:p-8 bg-white">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 text-black">
        Add Monthly Monitoring (Optional)
      </h2>
      <p className="text-center text-gray-600 text-sm md:text-base mb-6">
        After purchasing your full report, you can activate ongoing monitoring
        to catch and watch new issues automatically.
      </p>

      <div className="grid md:grid-cols-2 gap-5 mb-5">
        {/* Left Column */}
        <div>
          <h3 className="font-bold text-lg mb-2 text-gray-900">
            Monthly Monitoring Includes
          </h3>
          <ul className="text-sm md:text-base">
            <li className="flex items-center gap-1 text-gray-700 pl-4 pl-4">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Continuous monthly analysis</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700 pl-4">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Dashboard with historical trends</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700 pl-4">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Email/Slack alerts when new issues appear</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700 pl-4">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Track progress as fixes take effect</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700 pl-4">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Ongoing CISO compliance tracking (for B2B)</span>
            </li>
          </ul>
        </div>

        {/* Right Column */}
        <div>
          <h3 className="font-bold text-lg mb-2 text-gray-900">Pricing</h3>
          <ul className="text-sm md:text-base">
            <li className="flex items-center gap-1 text-gray-700 pl-4">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Base: $500-$1,500/month (volume-based)</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700 pl-4">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Performance: 10% of verified monthly savings</span>
            </li>
            <li className="flex items-center gap-1 text-gray-700 pl-4">
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
              </svg>
              <span>Cap: $3M, $5M or $7K depending on volume</span>
            </li>
          </ul>
        </div>
        <p className="text-xs md:text-sm text-gray-600">
          Can be added anytime after your first full report
        </p>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => router.push("/check-out")}
          className="common_button_style_to_r px-8 cursor-pointer"
        >
          Add Monthly Monitoring
        </button>
      </div>
    </div>
  );
}
