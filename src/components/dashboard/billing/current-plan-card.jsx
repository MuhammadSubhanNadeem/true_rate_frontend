import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const formatMoney = (amount) => {
  if (amount === null || amount === undefined) return null;
  const cents =
    typeof amount === "number" && amount > 0 && amount < 1 ? amount * 100 : amount;
  const value =
    typeof cents === "number"
      ? cents / (cents > 1000 ? 100 : 1)
      : parseFloat(cents);
  return Number.isFinite(value)
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(value)
    : null;
};

const formatDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export function CurrentPlanCard({
  overview,
  subscription,
  onChangePlan,
  onCancelMonitoring,
}) {
  const plan = subscription?.plan ?? overview?.plan ?? {};
  const status = (subscription?.status ?? "active").toLowerCase();
  const isActive = status === "active";
  const planLabel =
    plan?.label ??
    plan?.name ??
    (isActive ? "Monitoring (Active)" : "Monitoring");
  const baseFee =
    plan?.base_fee ??
    overview?.pricing?.base_fee ??
    subscription?.pricing?.base_fee ??
    1000;
  const performancePercent =
    plan?.performance_fee_percent ??
    overview?.pricing?.performance_fee_percent ??
    subscription?.pricing?.performance_fee_percent ??
    10;
  const performanceCap =
    plan?.performance_fee_cap ??
    overview?.pricing?.performance_fee_cap ??
    subscription?.pricing?.performance_fee_cap ??
    5000;
  const nextBilling =
    subscription?.next_billing_at ?? overview?.next_billing_at ?? null;

  const pricingText = `${formatMoney(baseFee) ?? "$1,000"}/mo base${
    performancePercent ? ` + ${performancePercent}% performance fee` : ""
  }`;

  const capText = performanceCap
    ? `Performance fee capped at ${formatMoney(performanceCap) ?? "$5,000"}/month.`
    : "Performance fee capped at $5,000/month.";

  const handleChangePlan = () => {
    if (typeof onChangePlan === "function") {
      onChangePlan();
    }
  };

  const handleCancel = () => {
    if (typeof onCancelMonitoring === "function") {
      onCancelMonitoring();
    }
  };

  const badgeClasses = isActive
    ? "bg-emerald-100 text-emerald-700"
    : "bg-amber-100 text-amber-700";

  return (
    <Card className="mb-8 border border-gray-200 bg-white p-4 sm:p-6 md:p-8 shadow-none">
      <div className="mb-3 sm:mb-4">
        <h2 className="text-base sm:text-lg md:text-xl font-bold text-black">
          Current Plan
        </h2>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
        <div className="flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2 sm:gap-3">
            <h3 className="font-bold text-black text-base sm:text-lg md:text-xl text-nowrap">
              {planLabel}
            </h3>
            <Badge className={`${badgeClasses} text-xs sm:text-sm px-2 sm:px-3 py-0.5`}>
              {plan?.status_label ?? plan?.status ?? status ?? "Active"}
            </Badge>
          </div>
          <p className="text-black text-sm sm:text-base">{pricingText}</p>
          <p className="mt-1 text-gray-700 text-xs sm:text-sm">
            Next billing: {formatDate(nextBilling) ?? "Nov 1, 2025"}
          </p>
          <p className="mt-3 text-xs sm:text-sm text-gray-700">{capText}</p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 sm:mt-0 w-full sm:w-auto">
          <Button
            variant="outline"
            onClick={handleChangePlan}
            className="text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 w-full sm:w-auto"
          >
            Change Plan
          </Button>
          <Button
            variant="outline"
            onClick={handleCancel}
            className="text-red-500 border border-red-500 rounded-md cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-red-200/50 w-full sm:w-auto"
          >
            Cancel Monitoring
          </Button>
        </div>
      </div>
    </Card>
  );
}
