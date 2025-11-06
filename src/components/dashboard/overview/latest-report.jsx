import { Button } from "@/components/ui/button";

export function LatestReport() {
  return (
    <div className="w-full bg-card rounded-lg p-6 border border-border h-fit">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
        <h2 className="text-lg sm:text-xl font-bold text-black">
          Latest Report
        </h2>
        <span className="text-xs sm:text-sm text-gray-700">October 2025</span>
      </div>

      {/* Responsive Wrapper */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Section */}
        <div className="flex flex-col w-full gap-5">
          {/* Report Item */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-gray-700 text-sm sm:text-base">
              TrustRate Score
            </p>
            <p className="text-lg sm:text-xl font-bold text-black flex items-center gap-4">
              <span className="relative w-20 h-2 rounded-2xl bg-accent/20 inline-block overflow-hidden">
                <span className="absolute left-0 bg-accent w-10/12 h-full rounded-2xl"></span>
              </span>
              <span>86/100</span>
            </p>
          </div>

          {/* Savings Item */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-gray-700 text-sm sm:text-base">
              Estimated Annual Savings
            </p>
            <p className="text-lg sm:text-xl font-bold text-black">
              $554k - $870K
            </p>
          </div>

          {/* Monthly Verified Savings */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-gray-700 text-sm sm:text-base">
              Monthly Verified Savings
            </p>
            <p className="text-lg sm:text-xl font-bold text-accent">$46,200</p>
          </div>

          {/* Buttons */}
          <div className="w-full flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 mt-2">
            <Button className="flex-1 min-w-[200px] h-10 bg-accent hover:bg-accent/95 text-white font-semibold">
              View Full Report
            </Button>

            <button
              className="w-10 h-10 border border-border flex items-center justify-center rounded-sm hover:bg-gray-100"
              type="button"
            >
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 -960 960 960">
                <path d="M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm sm:text-base font-medium text-black">
              Top Optimization Opportunities
            </span>
          </div>

          {/* Items */}
          <div className="space-y-2.5">
            <div className="py-2 px-4 bg-gray-100 flex items-center justify-between rounded-md">
              <p className="flex gap-3 items-center text-sm text-gray-700">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span>Level 2/3 Data</span>
              </p>
              <p className="text-black font-semibold">$21,000/mo</p>
            </div>

            <div className="py-2 px-4 bg-gray-100 flex items-center justify-between rounded-md">
              <p className="flex gap-3 items-center text-sm text-gray-700">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>Capture Timing</span>
              </p>
              <p className="text-black font-semibold">$13,000/mo</p>
            </div>

            <div className="py-2 px-4 bg-gray-100 flex items-center justify-between rounded-md">
              <p className="flex gap-3 items-center text-sm text-gray-700">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span>API/COP Validation</span>
              </p>
              <p className="text-black font-semibold">$10,000/mo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
