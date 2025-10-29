import { Check, AlertCircle } from "lucide-react";

export default function FullReportCard() {
  const features = [
    "Transaction-level breakdown",
    "Cost impact by category",
    "CEDP scoring (if applicable)",
    "Export to PDF/CSV",
  ];

  return (
    <div className="w-full max-w-6xl mx-auto bg-white mt-20">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 flex-wrap">
        {/* Left Section */}
        <h3 className="w-full text-xl md:text-2xl font-bold text-black">
          Option 1: Full Report
        </h3>
        <div className="flex-1">
          <div className="mb-10">
            <h4 className="font-semibold text-gray-700 mb-5">What you get:</h4>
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

          {/* Guarantee Section */}
          <div className="bg-blue-100/60 p-4 rounded-md border border-blue-200">
            <div className="flex gap-3 items-center justify-center">
              <svg className="w-5 h-5 fill-accent" viewBox="0 0 16 16">
                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286m1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94" />
              </svg>
              <div>
                <h5 className="font-semibold text-accent mb-1">Guarantee</h5>
                <p className="text-sm text-gray-700">
                  If your full report shows{" "}
                  <span className="text-accent">Optimization Score ≥ 85</span>{" "}
                  with no actionable issues, request a{" "}
                  <span className="text-accent">full refund within 7 days</span>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col">
          {/* Pricing Box */}
          <div className="rounded-lg p-6 md:p-8 flex-1 flex flex-col">
            <div className="mb-6 bg-red-200/35 rounded-md p-2.5">
              <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                $299
              </div>
              <p className="text-gray-600 text-sm md:text-base">
                One-time payment
              </p>
            </div>

            <div className="space-y-2 mb-8 flex-1">
              <div className="flex items-center gap-5">
                <span className="text-white text-xs common_button_style_to_b py-0 w-5 h-5 rounded-full flex items-center justify-center">1</span>
                <span className="text-sm md:text-base text-gray-700">
                  Complete payment via secure checkout.
                </span>
              </div>
              <div className="flex items-center gap-5">
                <span className="text-white text-xs common_button_style_to_b py-0 w-5 h-5 rounded-full flex items-center justify-center">2</span>
                <span className="text-sm md:text-base text-gray-700">
                  We finalize your analysis and unlock the full report.
                </span>
              </div>
              <div className="flex items-center gap-5">
                <span className="text-white text-xs common_button_style_to_b py-0 w-5 h-5 rounded-full flex items-center justify-center">3</span>
                <span className="text-sm md:text-base text-gray-700">
                  Download CSV/PDF and share with your team.
                </span>
              </div>
            </div>

            <button className="common_button_style_to_b_reverse w-full cursor-pointer">
              Buy Full Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
