import Image from "next/image";
import Link from "next/link";

export default function GovTechPlatforms() {
  return (
    <section className="w-full bg-background py-16 px-4 sm:px-6 lg:px-8">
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

            <div className="mb-3.5">
              <h3 className="text-lg font-bold text-black mb-1">We provide:</h3>
              <ul>
                <li className="flex items-center gap-1">
                  <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span className="text-gray-700">Advanced analytics</span>
                </li>
                <li className="flex items-center gap-1">
                  <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span className="text-gray-700">Real-time reporting</span>
                </li>
                <li className="flex items-center gap-1">
                  <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span className="text-gray-700">Customizable dashboards</span>
                </li>
                <li className="flex items-center gap-1">
                  <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span className="text-gray-700">API integrations</span>
                </li>
                <li className="flex items-center gap-1">
                  <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span className="text-gray-700">24/7 support</span>
                </li>
              </ul>
            </div>

            <div className="mb-3.5">
              <h3 className="text-lg font-bold text-black mb-1">You handle:</h3>
              <ul>
                <li className="flex items-center gap-1">
                  <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span className="text-gray-700">Data entry</span>
                </li>
                <li className="flex items-center gap-1">
                  <svg className="w-5 h-5 fill-gray-700" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span className="text-gray-700">Client management</span>
                </li>
              </ul>
            </div>

            <p className="text-gray-700 mb-4">
              <span className="font-bold">Why it matters:</span> Effective
              margin optimization leads to increased revenue.
            </p>

            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-md">
              <h4 className="text-lg font-bold text-black">Pricing Details</h4>
              <p className="text-gray-700">$5K–$15K/month (flat)</p>
              <p className="text-gray-700">Integration method: CSV/SFTP</p>
              <p className="text-gray-700">Trial offer: Free sample analysis</p>
              <div className="w-full h-fit flex items-center justify-center">
                <Link
                  href="/contact"
                  className="common_button_style_to_r px-7 cursor-pointer mt-5"
                >
                  Contact Platform Team
                </Link>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex justify-center items-center">
            <Image
              src="/true_rate_assets/Assets/govTech.png"
              width={500}
              height={500}
              alt="GovTech Platforms"
              className="w-full max-w-lg h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
