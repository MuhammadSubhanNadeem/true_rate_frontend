import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const formatMoney = (amount) => {
  if (amount === null || amount === undefined) return null;
  const cents =
    typeof amount === "number" && amount > 0 && amount < 1
      ? amount * 100
      : amount;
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
  const hasSubscription = subscription && subscription.subscription_id;
  const plan = subscription?.plan ?? overview?.plan ?? {};
  const status = (subscription?.status ?? "active").toLowerCase();
  const isActive = status === "active";
  const planLabel = hasSubscription
    ? plan?.label ??
      plan?.name ??
      (isActive ? "Monitoring (Active)" : "Monitoring")
    : "Monitoring";

  const baseFee = hasSubscription
    ? plan?.base_fee ??
      overview?.pricing?.base_fee ??
      subscription?.pricing?.base_fee ??
      1000
    : 0;

  const performancePercent = hasSubscription
    ? plan?.performance_fee_percent ??
      overview?.pricing?.performance_fee_percent ??
      subscription?.pricing?.performance_fee_percent ??
      10
    : 0;

  const performanceCap = hasSubscription
    ? plan?.performance_fee_cap ??
      overview?.pricing?.performance_fee_cap ??
      subscription?.pricing?.performance_fee_cap ??
      5000
    : 0;

  const nextBilling = hasSubscription
    ? subscription?.next_billing_at ?? overview?.next_billing_at ?? null
    : null;

  const pricingText = hasSubscription
    ? `${formatMoney(baseFee) ?? "$1,000"}/mo base${
        performancePercent ? ` + ${performancePercent}% performance fee` : ""
      }`
    : "$0/mo base";

  const capText = hasSubscription
    ? performanceCap
      ? `Performance fee capped at ${
          formatMoney(performanceCap) ?? "$5,000"
        }/month.`
      : "Performance fee capped at $5,000/month."
    : "Performance fee capped at $0/month.";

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

  const handleGetSubscription = () => {
    // Logic to get subscription, maybe redirect to pricing or open a dialog
    // For now, let's assume it redirects to the same manage page or a new flow
    // The user said "Get Subscriptionb with other style like MAngae subscription button have in this page"
    // The "Manage Subscription" button in SubscriptionCard has bg-accent.
    // I'll use similar styling.
    // Since I don't have a specific "Get Subscription" handler passed in, I might need to use a default or assume it goes to subscription page
    // But wait, if there is no subscription, the subscription page might be empty or show "No subscription".
    // Let's assume for now it goes to /dashboard/billing/subscription where we can implement a "Create Subscription" flow or similar.
    // Or maybe just trigger the same flow as "Change Plan" which might be "Upgrade".
    // I'll use a placeholder or reuse handleChangePlan if appropriate, but better to have a distinct action if possible.
    // Given the props, I'll use handleChangePlan as a fallback or just a console log if no prop.
    // Actually, the user didn't specify what "Get Subscription" does, just that it should be there.
    // I'll assume it triggers the same "Change Plan" flow (which likely opens a plan selector).
    handleChangePlan();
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
            {hasSubscription && (
              <Badge
                className={`${badgeClasses} text-xs sm:text-sm px-2 sm:px-3 py-0.5`}
              >
                {plan?.status_label ?? plan?.status ?? status ?? "Active"}
              </Badge>
            )}
          </div>
          <p className="text-black text-sm sm:text-base">{pricingText}</p>
          <p className="mt-1 text-gray-700 text-xs sm:text-sm">
            Next billing:{" "}
            {hasSubscription ? formatDate(nextBilling) ?? "Nov 1, 2025" : "N/A"}
          </p>
          <p className="mt-3 text-xs sm:text-sm text-gray-700">{capText}</p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 sm:mt-0 w-full sm:w-auto">
          {hasSubscription ? (
            <>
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
            </>
          ) : (
            <Button
              onClick={handleGetSubscription}
              className="bg-accent hover:bg-accent/90 cursor-pointer rounded-md px-5 py-3 sm:px-6 sm:py-4 text-white w-full sm:w-auto"
            >
              Get Subscription
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
