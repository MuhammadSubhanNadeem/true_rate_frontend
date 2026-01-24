import { Button } from "@/components/ui/button";

export function HeaderMetrics({ data, reportId, onDownload }) {
  const { score, savingsUSD, savingsBps, transactions, dateRange } = data || {};

  const formatCurrency = (val) => {
    if (val == null || typeof val !== "number") return "--";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="mb-6">
      <h1 className="text-2xl md:text-3xl font-bold text-black mb-8">
        View Report
      </h1>

      {/* Key Metrics - Grid responsive */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-4">
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">Score</p>
          <p className="text-xl md:text-2xl font-bold text-black">{score ?? "--"}</p>
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">
            Est. Annual Savings
          </p>
          <p className="text-xl md:text-2xl font-bold text-black">{formatCurrency(savingsUSD)}</p>
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">
            Savings (bps)
          </p>
          <p className="text-xl md:text-2xl font-bold text-black">{savingsBps ?? "--"}</p>
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">Transactions</p>
          <p className="text-xl md:text-2xl font-bold text-black">{transactions ? transactions.toLocaleString() : "--"}</p>
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-700 mb-1">Date Range</p>
          <p className="text-xl md:text-2xl font-bold text-black">{dateRange ?? "--"}</p>
        </div>
        <div className="gap-2 flex flex-col items-start justify-start">
          <button
            onClick={() => onDownload && onDownload("pdf")}
            className="w-full py-1 text-white border cursor-pointer border-border flex items-center justify-center gap-1 rounded-sm bg-accent hover:bg-accent/90"
            type="button"
          >
            <svg className="w-5 h-5 fill-white" viewBox="0 -960 960 960">
              <path d="M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z" />
            </svg>
            <span className="text-[14px]">PDF</span>
          </button>
          <button
            onClick={() => onDownload && onDownload("csv")}
            className="w-full py-1 cursor-pointer border border-border flex items-center justify-center gap-1 rounded-sm hover:bg-gray-100"
            type="button"
          >
            <svg className="w-5 h-5 fill-gray-700" viewBox="0 -960 960 960">
              <path d="M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z" />
            </svg>
            <span className="text-[14px] text-gray-700">CSV All</span>
          </button>
        </div>
      </div>
    </div>
  );
}
