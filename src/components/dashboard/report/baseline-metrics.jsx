import { Card } from "@/components/ui/card";

export function BaselineMetrics({ data }) {
  const {
    effective_rate_bps,
    monthly_volume_usd,
    by_card_type,
    calculation_period,
  } = data || {};
  const formatCurrency = (val) => {
    if (val == null) return "--";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);
  };
  const formatDateRange = (param) => {
    if (!param?.from || !param?.to) return "--";

    const { from, to } = param;
    const fromDate = new Date(from);
    const toDate = new Date(to);

    const formatDayMonth = (date) => {
      return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
      });
    };

    const formatFull = (date) => {
      return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    };

    if (fromDate.getFullYear() === toDate.getFullYear()) {
      return `${formatDayMonth(fromDate)} - ${formatFull(toDate)}`;
    } else {
      return `${formatFull(fromDate)} - ${formatFull(toDate)}`;
    }
  };

  return (
    <Card className="bg-gray-100 border-none p-4 md:p-6">
      <h3 className="text-base md:text-lg font-bold text-black mb-4">
        Baseline Metrics
      </h3>

      <div className="space-y-2 text-xs md:text-sm">
        <div className="flex items-center justify-between gap-2">
          <p className="text-gray-700 mb-1">Effective Rate (Bps):</p>
          <p className="text-black font-semibold">
            {effective_rate_bps || "--"}
          </p>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-gray-700 mb-1">Monthly Volume (USD):</p>
          <p className="text-black font-semibold">
            {formatCurrency(monthly_volume_usd)}
          </p>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-gray-700 mb-1">Calculation Period:</p>
          <p className="text-black font-semibold">
            {formatDateRange(calculation_period)}
          </p>
        </div>

        <div className="pt-3 border-t border-gray-200">
          <p className="text-gray-900 font-semibold mb-3">By Card Type</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between px-3 py-2 bg-white rounded-md">
              <span className="text-black">Visa Credit</span>
              <span className="text-black font-semibold">187</span>
            </div>
            <div className="flex items-center justify-between px-3 py-2 bg-white rounded-md">
              <span className="text-black">Visa Commercial</span>
              <span className="text-black font-semibold">245</span>
            </div>
            <div className="flex items-center justify-between px-3 py-2 bg-white rounded-md">
              <span className="text-black">MC Credit</span>
              <span className="text-black font-semibold">192</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
