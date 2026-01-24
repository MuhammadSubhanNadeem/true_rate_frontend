import Link from "next/link";

export default function RunPaymentScan() {
  return (
    <div className="w-full mt-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-black">
        Run Your Free Payment Optimization Scan
      </h1>
      <p className="text-center text-gray-600 text-sm md:text-base mb-12">
        Upload a CSV or connect your Stripe account to get your free preview
        diagnosis. No credit card required.
      </p>

      {/* Buttons Section */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
        <Link
          href="/dashboard"
          className="common_button_style_to_r px-8 cursor-pointer"
        >
          Connect Stripe
        </Link>
        <Link
          href="/dashboard/upload-new-scan"
          className="border border-accent text-accent hover:bg-accent/10 font-semibold py-2 px-6 rounded-sm transition-colors cursor-pointer"
        >
          Upload CSV
        </Link>
      </div>

      {/* Free Preview Section */}
      <div className="border border-gray-200 rounded-lg p-6 md:p-8 bg-white shadow-md">
        <h2 className="text-xl md:text-2xl font-bold text-center mb-2 text-black">
          Free Preview (No Credit Card)
        </h2>
        <p className="text-center text-gray-600 text-md mb-6">
          Description text for Step 1.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Preview Includes */}
          <div>
            <h3 className="font-bold text-base mb-2 text-gray-900">
              Preview Includes:
            </h3>
            <ul className="text-sm">
              <li className="flex items-center gap-1 text-gray-700">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span>Optimization Score (0-100)</span>
              </li>
              <li className="flex items-center gap-1 text-gray-700">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span>Top 3 issues (with estimated savings detected)</span>
              </li>
              <li className="flex items-center gap-1 text-gray-700">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span>Estimated Impact (5 or 3 range)</span>
              </li>
              <li className="flex items-center gap-1 text-gray-700">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span>Top 3 Issue Categories</span>
              </li>
            </ul>
          </div>

          {/* Preview Does NOT Include */}
          <div>
            <h3 className="font-bold text-base text-gray-900 mb-2">
              Preview Does NOT Include:
            </h3>
            <ul className="text-sm">
              <li className="flex items-center gap-1 text-gray-700">
                <span className="text-red-600 font-black mt-0.5">✕</span>
                <span>Specific transactions or fields</span>
              </li>
              <li className="flex items-center gap-1 text-gray-700">
                <span className="text-red-600 font-black mt-0.5">✕</span>
                <span>Detailed breakdown or export</span>
              </li>
              <li className="flex items-center gap-1 text-gray-700">
                <span className="text-red-600 font-black mt-0.5">✕</span>
                <span>Full breakdown or export</span>
              </li>
            </ul>
          </div>

          {/* Delivery Time */}
          <div>
            <h3 className="font-bold text-base text-gray-900 mb-2">
              Delivery Time:
            </h3>
            <ul className="text-sm">
              <li className="text-gray-700">Stripe = 60s</li>
              <li className="text-gray-700">CSV = 2-5 min</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
