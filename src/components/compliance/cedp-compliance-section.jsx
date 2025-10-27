export default function CEDPComplianceSection() {
  return (
    <section className="w-full bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Visa CEDP Compliance Made Simple
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            For B2B merchants processing commercial cards Visa's CEDP validates
            transaction data quality and classifies merchants as verified or
            non-verified monthly. Non-verified merchants immediately pay 15—30
            basis points more.
          </p>
        </div>

        {/* Main Content Box */}
        <div className="bg-[#f9fafb] rounded-lg border-2 border-gray-200 p-8 md:p-12 mb-12">
          {/* The Problem */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">
              The Problem
            </h3>
            <p className="text-gray-600 text-center max-w-2xl mx-auto">
              CEDP-related costs are embedded within network assessment
              categories and difficult to isolate. TrueRate identifies patterns
              that statistically correlate with penalty structures.
            </p>
          </div>

          {/* TrueRate's Solution */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
              TrueRate's Solution
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 fill-green-500 mt-1"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <p className="text-gray-700">
                    Automated CEDP compliance checks on every commercial card
                    transaction
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 fill-green-500 mt-1"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <p className="text-gray-700">
                    Monthly verification score tracking (85+ required)
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 fill-green-500 mt-1"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <p className="text-gray-700">
                    Real-time alerts when score drops below threshold
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 fill-green-500 mt-1"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <p className="text-gray-700">
                    Transaction-level failure analysis
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 fill-green-500 mt-1"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <p className="text-gray-700">
                    Historical compliance tracking for audit purposes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Example Monthly Report */}
          <div className="bg-[#f9fafb] rounded-lg border-2 border-gray-200 p-8">
            <h4 className="text-xl font-bold text-gray-900 mb-6">
              Example Monthly Report
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">CEDP Verification Score:</span>
                <span className="text-green-500 flex items-center justify-center gap-1">
                  92/100{" "}
                  <svg
                    className="w-4 h-4 fill-green-500 mt-1"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>{" "}
                  Verified
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">30-Day Trend:</span>
                <span className="text-green-500">↑ +3 points</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="text-green-500">Verified (no penalty)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Transactions Analyzed:</span>
                <span className="text-green-500">3,897 commercial cards</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pass Rate:</span>
                <span className="text-green-500">94.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Alert Status:</span>
                <span className="text-green-500">No action required</span>
              </div>
            </div>
          </div>

          {/* Why Monthly Monitoring Matters */}
          <div className="bg-[#f9fafb] rounded-lg border-2 border-gray-200 p-8">
            <h4 className="text-xl font-bold text-gray-900 mb-6">
              Why Monthly Monitoring Matters
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 fill-green-500 mt-1"
                  viewBox="0 0 16 16"
                >
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <p className="text-gray-700">
                  New product launch missing line-item data
                </p>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 fill-green-500 mt-1"
                  viewBox="0 0 16 16"
                >
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <p className="text-gray-700">
                  ERP integration that breaks data mappin
                </p>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 fill-green-500 mt-1"
                  viewBox="0 0 16 16"
                >
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <p className="text-gray-700">
                  Real-time alerts when score drops below threshold
                </p>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 fill-green-500 mt-1"
                  viewBox="0 0 16 16"
                >
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <p className="text-gray-700">
                  Developer removes an "optional" required field
                </p>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 fill-green-500 mt-1"
                  viewBox="0 0 16 16"
                >
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                </svg>
                <p className="text-gray-700">
                  Integration update stops sending Level 3 data
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
