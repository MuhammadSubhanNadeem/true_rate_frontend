export default function DistributionPlatforms() {
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-2">
            Distribution Platforms
          </h2>
          <p className="text-gray-600">
            Add new revenue by helping merchants optimize their fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
            <h3 className="text-lg font-bold text-black mb-4">We Provide:</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-1">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span className="text-gray-700">
                  Embedded dashboard components
                </span>
              </li>
              <li className="flex items-center gap-1">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span className="text-gray-700">
                  Monthly issue detection per merchant
                </span>
              </li>
              <li className="flex items-center gap-1">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span className="text-gray-700">
                  Revenue-share or wholesale programs
                </span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
            <h3 className="text-lg font-bold text-black mb-4">You Handle:</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-1">
                <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span className="text-gray-700">
                  Partner onboarding and merchant promotion
                </span>
              </li>
              <li className="flex items-center gap-1">
                <svg className="w-6 h-6 fill-gray-700" viewBox="0 0 16 16">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <span className="text-gray-700">
                  Managing integration via referral API or app store listing
                </span>
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
            <h3 className="text-lg font-bold text-black mb-4">Pricing:</h3>
            <ul className="space-y-3">
              <li className="text-gray-700">
                <span className="font-semibold text-gray-900">Option A:</span> Referral
                (20–30%)
              </li>
              <li className="text-gray-700">
                <span className="font-semibold text-gray-900">Option B:</span> White Label
                ($2K–$5K/month for 100 merchants)
              </li>
              <li className="text-gray-700">
                <span >Merchant pricing:</span>{" "}
                $500–$1,500 base + 10% performance fee
              </li>
              <li className="text-gray-700">
                <span >Platform revenue:</span>{" "}
                $100–$500/month per merchant
              </li>
            </ul>
          </div>
        </div>

        <div className="flex justify-center">
          <button className="common_button_style_to_r px-6 cursor-pointer">
            Discuss Partnership
          </button>
        </div>
      </div>
    </section>
  );
}
