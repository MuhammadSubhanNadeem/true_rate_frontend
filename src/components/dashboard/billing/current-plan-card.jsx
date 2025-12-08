import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { addMonths } from "date-fns";
import { useRouter } from "next/navigation";

const formatMoney = (amount) => {
  if (amount === null || amount === undefined) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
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
  plans,
  onChangePlan,
  onCancelMonitoring,
  onGetSubscription,
}) {
  const router = useRouter();
  const hasSubscription = subscription && subscription.subscription_id;
  const plan = subscription?.plan ?? overview?.plan ?? {};
  const status = (subscription?.status ?? "active").toLowerCase();
  const isActive = status === "active";
  const planName = typeof plan === "string" ? plan : plan?.label ?? plan?.name;
  const formattedPlanName = planName
    ? planName.charAt(0).toUpperCase() + planName.slice(1).toLowerCase()
    : null;

  // Find dynamic plan details
  const matchedPlan =
    Array.isArray(plans) && plans.length > 0 && typeof planName === "string"
      ? plans.find((p) => {
          const planId = (subscription?.plan || "").toString().toLowerCase();
          const pId = (p.id || "").toString().toLowerCase();
          const pName = (p.name || "").toString().toLowerCase();
          return pId === planId || pName === planId;
        })
      : null;

  const planLabel = hasSubscription
    ? formattedPlanName
      ? `Monitoring (${formattedPlanName})`
      : isActive
      ? "Monitoring (Active)"
      : "Monitoring"
    : "Monitoring";

  const baseFee = hasSubscription ? matchedPlan?.base_fee_usd ?? 0 : 0;

  // Convert fractional (0.1) to integer percentage (10) if needed
  const rawPerfPercent = hasSubscription
    ? matchedPlan?.performance_fee_pct ?? 0
    : 0;

  const performancePercent =
    rawPerfPercent < 1 ? rawPerfPercent * 100 : rawPerfPercent;

  const performanceCap = hasSubscription ? matchedPlan?.cap_usd ?? 0 : 0;

  const activatedAt = subscription?.activated_at ?? overview?.activated_at;

  let nextBillingDate = null;
  if (activatedAt) {
    const activationDate = new Date(activatedAt);
    if (!isNaN(activationDate.getTime())) {
      nextBillingDate = addMonths(activationDate, 1);
    }
  }

  const nextBilling =
    nextBillingDate ||
    (hasSubscription
      ? subscription?.next_billing_at ?? overview?.next_billing_at ?? null
      : null);

  const pricingText = hasSubscription
    ? `${formatMoney(baseFee)}/mo base + ${Math.round(
        performancePercent
      )}% performance fee`
    : "$0/mo base";

  const capText = hasSubscription
    ? performanceCap
      ? `Performance fee capped at ${
          formatMoney(performanceCap) ?? "$0"
        }/month.`
      : "Performance fee capped at $0/month."
    : "Performance fee capped at $0/month.";

  const handleChangePlan = () => {
    router.push("/pricing");
  };

  const handleCancel = () => {
    if (typeof onCancelMonitoring === "function") {
      onCancelMonitoring();
    }
  };

  const handleGetSubscription = () => {
    router.push("/pricing");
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
