import { Check } from "lucide-react";

export default function MonthlyMonitoringCard() {
  const features = [
    "Automatic monthly re-analysis",
    "Dashboard with historical trends",
    "Email/Slack alerts when new issues appear",
    "Progress tracking as fixes take effect",
    "Ongoing CEDP compliance tracking (B2B)",
  ];

  return (
    <div className="w-full max-w-6xl mx-auto bg-white mt-20">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 flex-wrap">
        {/* Left Section */}
        <div className="w-full flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <h3 className="text-xl md:text-2xl font-bold text-black">
            Option 2: Monthly Monitoring
          </h3>
          <span className="bg-orange-100 text-accent text-xs md:text-sm font-semibold px-3 py-1 rounded-full w-fit">
            Activate after Full Report
          </span>
        </div>
        <div className="flex-1">
          <div className="mb-8">
            <h4 className="font-semibold text-gray-900 mb-5">What you get:</h4>
            <ul className="space-y-2">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm md:text-base">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col">
          {/* Pricing Box */}
          <div className="rounded-lg p-8 flex-1 flex flex-col">
            <div className="bg-purple-50 mb-8 p-3 rounded-md">
              <div className="flex justify-between items-center">
                <h4 className="text-gray-600 text-sm md:text-base">
                  Base fee:
                </h4>
                <div className="font-semibold text-gray-900 text-sm md:text-base">
                  $49/month
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm md:text-base">
                    Performance fee:
                  </span>
                  <span className="font-semibold text-gray-900 text-sm md:text-base">
                    2% of savings
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm md:text-base">
                    Monthly cap:
                  </span>
                  <span className="font-semibold text-gray-900 text-sm md:text-base">
                    $199
                  </span>
                </div>
              </div>
            </div>

            <button className="common_button_style_to_b_reverse w-full cursor-pointer">
              Enable Monitoring
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
