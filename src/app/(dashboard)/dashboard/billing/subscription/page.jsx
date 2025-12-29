"use client";
import { CancelMonitoringDialog } from "@/components/dashboard/billing/subscription/cancel-monitoring-dialog";
import { Button } from "@/components/ui/button";
import { useStore } from "@/hooks/useStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { addMonths } from "date-fns";
import toast from "react-hot-toast";
const formatDate = (value) => {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatMoney = (amount) => {
  if (amount === null || amount === undefined) return "N/A";
  const value = typeof amount === "string" ? parseFloat(amount) : amount;

  return Number.isFinite(value)
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
        minimumFractionDigits: 0,
      }).format(value)
    : "N/A";
};

export default function ManageSubscription() {
  const { apiCall } = useStore();
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const billingApi = apiCall?.billing;
  const plans = billingApi?.plans || [];
  const subscription = billingApi?.subscription;

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Dashboard | Subscription";
  }, []);

  useEffect(() => {
    if (billingApi && !subscription) {
      billingApi.fetchSubscription?.();
    }
    if (billingApi && (!plans || plans.length === 0)) {
      billingApi.fetchPlans?.();
    }
  }, [billingApi, subscription, plans]);

  const handlePause = async () => {
    setLoading(true);
    await billingApi.pauseSubscription();
    setLoading(false);
  };

  const handleResume = async () => {
    setLoading(true);
    await billingApi.resumeSubscription();
    setLoading(false);
  };

  const handleCancel = async (reasonData) => {
    setLoading(true);
    await billingApi.cancelSubscription(reasonData);
    setLoading(false);
  };

  const handleChangePlan = async () => {
    const newPlan = window.prompt(
      "Enter new plan (growth, enterprise, govtech):"
    );
    if (newPlan) {
      setLoading(true);
      await billingApi.changePlan(newPlan.toLowerCase());
      setLoading(false);
    }
  };

  if (!billingApi) {
    return (
      <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
        <p>Loading subscription details...</p>
      </div>
    );
  }

  const status = subscription?.status || "inactive";
  const planName = subscription?.plan
    ? subscription?.plan[0].toUpperCase() + subscription?.plan.slice(1)
    : "No Plan";
  const isActive = status.toLowerCase() === "active";
  const isPaused = status.toLowerCase() === "paused";
  const isCancelRequested = status.toLowerCase() === "cancel_requested";
  const showGetSubscription = !subscription || isCancelRequested;

  const statusColor = isActive
    ? "bg-emerald-100 text-emerald-800"
    : isPaused
    ? "bg-amber-100 text-amber-800"
    : "bg-gray-100 text-gray-800";

  const activatedAt = subscription?.activated_at;
  const billingAt = new Date(subscription?.activated_at);
  const nextBilling = addMonths(billingAt, 1);

  // Find the matching plan details
  const currentPlanId = subscription?.plan?.toLowerCase();
  const matchedPlan =
    plans.find(
      (p) => p.id === currentPlanId || p.name.toLowerCase() === currentPlanId
    ) || {};

  const baseFee =
    matchedPlan.base_fee_usd !== undefined
      ? matchedPlan.base_fee_usd
      : subscription?.plan?.base_fee || 0;
  const performanceFee =
    matchedPlan.performance_fee_pct !== undefined
      ? matchedPlan.performance_fee_pct * 100
      : 10;
  const cap = matchedPlan.cap_usd !== undefined ? matchedPlan.cap_usd : 5000;

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <CancelMonitoringDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onConfirm={handleCancel}
      />
      {/* Header Section */}
      <div className="mt-10 md:mt-0">
        <div className="w-full mx-auto">
          <h1 className="text-3xl font-bold text-black">Manage Subscription</h1>
          <p className="mt-2 text-gray-700">
            View your current plan details, billing history, and manage or
            cancel your monitoring subscription.
          </p>
        </div>
      </div>
      <hr className="my-8 w-full h-[2px] bg-gray-300" />
      {/* Main Content */}
      <div className="mx-auto w-full space-y-8">
        {/* Current Plan Section */}
        <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-black mb-8">
            Current Plan
          </h2>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Plan Details */}
            <div className="lg:col-span-2 space-y-2">
              <div className="flex flex-col gap-2">
                <div className="w-full flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-700 font-medium">
                    Current Plan:
                  </p>
                  <p className="text-base text-black font-semibold">
                    {planName}
                  </p>
                </div>
                <div className="w-full flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-700 font-medium">Status:</p>
                  <div
                    className={`mt-1 inline-block rounded-full px-3 py-1 ${statusColor}`}
                  >
                    <span className="text-sm font-medium capitalize">
                      {status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="w-full flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-700 font-medium">Started:</p>
                  <p className="text-base text-black">
                    {formatDate(activatedAt)}
                  </p>
                </div>
                <div className="w-full flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-700 font-medium">
                    Next Billing:
                  </p>
                  <p className="text-base text-black">
                    {formatDate(nextBilling)}
                  </p>
                </div>
              </div>
            </div>

            {/* Plan Summary */}
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="w-full h-fit rounded-lg bg-gray-100 p-2 sm:p-4">
                <h3 className="font-semibold text-black mb-4">Plan Summary</h3>
                <div className="space-y-2">
                  <div className="w-full flex items-center justify-start gap-2">
                    <p className="text-sm text-gray-700">Base:</p>
                    <p className="text-gray-700">
                      {formatMoney(baseFee)}/month
                    </p>
                  </div>
                  <div className="w-full flex items-center justify-start gap-2">
                    <p className="text-sm text-gray-700">Performance Fee:</p>
                    <p className="text-gray-700">
                      {performanceFee}% of verified savings
                    </p>
                  </div>
                  <div className="w-full flex items-center justify-start gap-2">
                    <p className="text-sm text-gray-700">Cap:</p>
                    <p className="text-gray-700">{formatMoney(cap)}/month</p>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={handleChangePlan}
                disabled={loading}
                className="w-full sm:w-fit h-10 sm:px-8 rounded-sm cursor-pointer border border-accent text-accent hover:text-accent hover:bg-accent/15 bg-transparent ml-auto"
              >
                Change Plan
              </Button>
            </div>
          </div>
        </div>

        {/* Actions Section */}
        <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-black mb-6">Actions</h2>

          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            {showGetSubscription ? (
              <Button
                variant="default"
                onClick={() => router.push("/pricing")}
                disabled={loading}
                className="bg-accent text-white rounded-md cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-accent/90 w-full sm:w-auto"
              >
                Get Subscription
              </Button>
            ) : (
              <>
                {isActive && (
                  <Button
                    variant="outline"
                    onClick={handlePause}
                    disabled={loading}
                    className="text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 hover:text-gray-700 w-full sm:w-auto"
                  >
                    Pause Monitoring
                  </Button>
                )}
                {isPaused && (
                  <Button
                    variant="outline"
                    onClick={handleResume}
                    disabled={loading}
                    className="text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 hover:text-gray-700 w-full sm:w-auto"
                  >
                    Resume Monitoring
                  </Button>
                )}

                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(true)}
                  disabled={loading}
                  className="text-red-500 border border-red-500 rounded-md cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-red-200/50 hover:text-red-500 w-full sm:w-auto"
                >
                  Cancel Subscription
                </Button>
              </>
            )}
          </div>

          <p className="text-sm text-gray-700">
            {showGetSubscription
              ? "Subscribe to a plan to start monitoring."
              : "You can reactivate monitoring anytime after cancellation."}
          </p>
        </div>
      </div>
    </main>
  );
}
