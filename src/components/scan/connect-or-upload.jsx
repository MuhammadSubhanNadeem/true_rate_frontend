import Link from "next/link";

export default function ConnectOrUpload() {
  return (
    <div className="w-full">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-black">
        Connect or Upload
      </h2>

      {/* Options Section */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Option A */}
        <div className="border border-gray-200 rounded-lg p-6 bg-white">
          <h3 className="font-bold text-lg mb-2 text-gray-900">
            Option A — Connect Stripe (Automated)
          </h3>
          <ul className="text-sm md:text-base mb-4 text-gray-700">
            <li>
              • Click <b className="text-black">Connect Stripe</b> (OAuth,
              real-time)
            </li>
            <li>• We pull your transaction data securely</li>
            <li>• Preview ready in 60 seconds</li>
          </ul>
        </div>

        {/* Option B */}
        <div className="border border-gray-200 rounded-lg p-6 bg-white">
          <h3 className="font-bold text-lg mb-2 text-gray-900">
            Option B — Upload CSV (Any Processor)
          </h3>
          <ul className="text-sm md:text-base mb-4 text-gray-700">
            <li>• Export your transaction CSV from your processor</li>
            <li>• Upload the file (drag-and-drop or file selector)</li>
            <li>• Preview ready within 4 hours</li>
          </ul>
        </div>
      </div>

      {/* Minimum Requirements */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h3 className="font-bold text-lg mb-2 text-gray-900">
          Minimum requirements:
        </h3>
        <ul className="text-sm md:text-base text-gray-700">
          <li>• 30+ days of data</li>
          <li>• Transaction dates, amounts, card types</li>
          <li>
            Need help exporting?{" "}
            <Link
              href="#"
              className="text-sm md:text-base cursor-pointer hover:underline text-blue-600"
            >
              See CSV Export Guides
            </Link>
          </li>
        </ul>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
        <button className="common_button_style_to_r px-8 cursor-pointer">
          Connect
        </button>
        <button className="border border-accent text-accent hover:bg-accent/10 font-semibold py-2 px-6 rounded-sm transition-colors cursor-pointer">
          Upload CSV
        </button>
      </div>

      {/* Sample Preview */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-black">
        Sample Free Preview
      </h2>
      <div className="bg-gray-100 rounded-lg p-6 md:p-8">
        <div className="rounded p-4 font-mono text-xs md:text-sm space-y-3 overflow-x-auto text-gray-700">
          <div className="border-b-2 border-t-2 py-4 border-gray-700 w-full max-w-[320px]">
            Trueflow: Preview Report
          </div>
          <div className="space-y-1">
            <div>Optimization Score: 71/100 <span className="text-yellow-400">▲</span></div>
            <div>Transactions Analyzed: 8,471</div>
            <div>Period: Sept 1-30, 2025</div>
          </div>
          <div className="border-b-2 border-t-2 py-4 border-gray-700 w-full max-w-[320px]">
            ISSUES DETECTED
          </div>
          <div className="space-y-1">
            <div>7 optimization opportunities</div>
            <div>Found Top Issue Categories: -</div>
            <div>Missing AVS data - Late</div>
            <div>settlement timing - CVV</div>
            <div>compliance gaps</div>
          </div>
          <div className="border-b-2 border-t-2 py-4 border-gray-700 w-full max-w-[320px]">
            ESTIMATED IMPACT
          </div>
          <div className="space-y-1">
            <div>$1-2% of card processing fees</div>
            <div>For Your Volume ($2M/month):</div>
            <div>($1,900-$1,900/month)</div>
            <div className="border-t-2 border-gray-700 pt-4 mt-4 w-full max-w-[320px]">
              [Purchase Full Report -
            </div>
            <div>$1,500]</div>
          </div>
        </div>
      </div>
    </div>
  );
}
