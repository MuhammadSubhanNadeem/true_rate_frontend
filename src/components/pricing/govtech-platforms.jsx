import Link from "next/link";

export default function GovTechPlatforms() {
  return (
    <section className="w-full bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-2">
              GovTech Platforms
            </h2>
            <p className="text-gray-600 mb-8">
              Optimize your platform margin — not per-agency operations.
            </p>

            <div className="mb-8">
              <h3 className="text-lg font-bold text-black mb-4">We provide:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Advanced analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Real-time reporting</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Customizable dashboards</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">API integrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">24/7 support</span>
                </li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold text-black mb-4">You handle:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Data entry</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">Client management</span>
                </li>
              </ul>
            </div>

            <p className="text-gray-700 mb-8">
              <span className="font-bold">Why it matters:</span> Effective
              margin optimization leads to increased revenue.
            </p>

            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h4 className="text-lg font-bold text-black mb-4">
                Pricing Details
              </h4>
              <p className="text-gray-700 mb-2">$5K–$15K/month (flat)</p>
              <p className="text-gray-700 mb-2">Integration method: CSV/SFTP</p>
              <p className="text-gray-700 mb-6">
                Trial offer: Free sample analysis
              </p>
              <Link
                href="/contact"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded transition-colors"
              >
                Contact Platform Team
              </Link>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex justify-center items-center">
            <img
              src="/govtech-platform-illustration-with-people-and-mobi.jpg"
              alt="GovTech Platform Illustration"
              className="w-full max-w-md h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
