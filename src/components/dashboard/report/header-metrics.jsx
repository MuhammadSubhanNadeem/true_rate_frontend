import { Button } from "@/components/ui/button";

export function HeaderMetrics() {
  return (
    <div className="mb-6">
      <h1 className="text-2xl md:text-3xl font-bold text-black mb-8">
        View Report
      </h1>

      {/* Key Metrics - Grid responsive */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-4">
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">Score</p>
          <p className="text-xl md:text-2xl font-bold text-black">73</p>
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">
            Est. Annual Savings
          </p>
          <p className="text-xl md:text-2xl font-bold text-black">$112,000</p>
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">
            Savings (Rows)
          </p>
          <p className="text-xl md:text-2xl font-bold text-black">22</p>
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">Transactions</p>
          <p className="text-xl md:text-2xl font-bold text-black">8,472</p>
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">Date Range</p>
          <p className="text-xl md:text-2xl font-bold text-black">Sept 1-30</p>
        </div>
        <div className="flex flex-col justify-end gap-2">
          <Button className="w-30 xl:w-40 bg-accent hover:bg-accent/90 cursor-pointer rounded-md text-white text-xs md:text-smpy-1 md:px-3 md:py-2">
            <svg className="w-3 h-3 fill-white" viewBox="0 0 16 16">
              <path
                d="M9 3.41484V10.9992C9 11.5523 8.55313 11.9992 8 11.9992C7.44688 11.9992 7 11.5523 7 10.9992V3.41484L4.70625 5.70859C4.31563 6.09922 3.68125 6.09922 3.29063 5.70859C2.9 5.31797 2.9 4.68359 3.29063 4.29297L7.29063 0.292969C7.68125 -0.0976562 8.31563 -0.0976562 8.70625 0.292969L12.7063 4.29297C13.0969 4.68359 13.0969 5.31797 12.7063 5.70859C12.3156 6.09922 11.6812 6.09922 11.2906 5.70859L9 3.41484ZM2 10.9992H6C6 12.1023 6.89687 12.9992 8 12.9992C9.10312 12.9992 10 12.1023 10 10.9992H14C15.1031 10.9992 16 11.8961 16 12.9992V13.9992C16 15.1023 15.1031 15.9992 14 15.9992H2C0.896875 15.9992 0 15.1023 0 13.9992V12.9992C0 11.8961 0.896875 10.9992 2 10.9992ZM13.5 14.2492C13.6989 14.2492 13.8897 14.1702 14.0303 14.0295C14.171 13.8889 14.25 13.6981 14.25 13.4992C14.25 13.3003 14.171 13.1095 14.0303 12.9689C13.8897 12.8282 13.6989 12.7492 13.5 12.7492C13.3011 12.7492 13.1103 12.8282 12.9697 12.9689C12.829 13.1095 12.75 13.3003 12.75 13.4992C12.75 13.6981 12.829 13.8889 12.9697 14.0295C13.1103 14.1702 13.3011 14.2492 13.5 14.2492Z"
                fill="currentColor"
              />
            </svg>
            <span>PDF</span>
          </Button>
          <Button className="w-30 xl:w-40 text-xs md:text-smpy-1 md:px-3 md:py-2 border-2 border-border bg-white text-gray-800 rounded-md cursor-pointer hover:bg-gray-50">
            <svg className="w-3 h-3 fill-white" viewBox="0 0 16 16">
              <path
                d="M9 3.41484V10.9992C9 11.5523 8.55313 11.9992 8 11.9992C7.44688 11.9992 7 11.5523 7 10.9992V3.41484L4.70625 5.70859C4.31563 6.09922 3.68125 6.09922 3.29063 5.70859C2.9 5.31797 2.9 4.68359 3.29063 4.29297L7.29063 0.292969C7.68125 -0.0976562 8.31563 -0.0976562 8.70625 0.292969L12.7063 4.29297C13.0969 4.68359 13.0969 5.31797 12.7063 5.70859C12.3156 6.09922 11.6812 6.09922 11.2906 5.70859L9 3.41484ZM2 10.9992H6C6 12.1023 6.89687 12.9992 8 12.9992C9.10312 12.9992 10 12.1023 10 10.9992H14C15.1031 10.9992 16 11.8961 16 12.9992V13.9992C16 15.1023 15.1031 15.9992 14 15.9992H2C0.896875 15.9992 0 15.1023 0 13.9992V12.9992C0 11.8961 0.896875 10.9992 2 10.9992ZM13.5 14.2492C13.6989 14.2492 13.8897 14.1702 14.0303 14.0295C14.171 13.8889 14.25 13.6981 14.25 13.4992C14.25 13.3003 14.171 13.1095 14.0303 12.9689C13.8897 12.8282 13.6989 12.7492 13.5 12.7492C13.3011 12.7492 13.1103 12.8282 12.9697 12.9689C12.829 13.1095 12.75 13.3003 12.75 13.4992C12.75 13.6981 12.829 13.8889 12.9697 14.0295C13.1103 14.1702 13.3011 14.2492 13.5 14.2492Z"
                fill="currentColor"
              />
            </svg>
            <span>CSV All</span>
          </Button>
        </div>
      </div>

      {/* CSV Link */}
      <div className="flex items-center justify-end text-xs md:text-sm px-8">
        <p className="text-gray-700">Expires Jan 4, 2025</p>
      </div>
    </div>
  );
}
