"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { BillingHeader } from "@/components/dashboard/billing/billing-header";
import { BillingHistoryCard } from "@/components/dashboard/billing/billing-history-card";
import { CurrentPlanCard } from "@/components/dashboard/billing/current-plan-card";
import { PaymentMethodCard } from "@/components/dashboard/billing/payment-method-card";
import { SubscriptionCard } from "@/components/dashboard/billing/subscription-card";
import { useStore } from "@/hooks/useStore";
import { getPortalPlans } from "@/api/billing";
import { Suspense } from "react";

export default function BillingPage() {
  return (
    <Suspense fallback={null}>
      <BillingClient />
    </Suspense>
  );
}
function BillingClient () {
  const { apiCall } = useStore();
  const billingApi = apiCall?.billing;
  const hasFetchedRef = useRef(false);
  const [plans, setPlans] = useState([]);
  const searchParams = useSearchParams();
  const router = useRouter();

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Dashboard | Billing";
  }, []);

  useEffect(() => {
    const paymentSuccess = searchParams.get("payment_success");
    const error = searchParams.get("error");
    const refresh = async () => {
      await billingApi?.fetchPaymentMethods?.(false);
    };

    if (paymentSuccess === "true") {
      toast.success("Payment method added successfully");
      refresh();
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.delete("payment_success");
      newParams.delete("success");
      router.replace(`/dashboard/billing?${newParams.toString()}`, {
        scroll: false,
      });
    } else if (error === "payment_failed") {
      toast.error("Failed to add payment method");
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.delete("error");
      newParams.delete("success");
      router.replace(`/dashboard/billing?${newParams.toString()}`, {
        scroll: false,
      });
    }
  }, [searchParams, router, billingApi]);

  useEffect(() => {
    if (!billingApi || hasFetchedRef.current) return;

    hasFetchedRef.current = true;
    Promise.all([
      billingApi.fetchOverview?.(),
      billingApi.fetchPaymentMethods?.(),
      billingApi.fetchInvoices?.(),
      billingApi.fetchSubscription?.(),
    ]).catch((error) => console.error("Billing initialization failed:", error));

    // Fetch plans independently since it's not in the store yet
    const fetchPlans = async () => {
      try {
        const tokenData = localStorage.getItem("tokens");
        const access_token = tokenData
          ? JSON.parse(tokenData)?.access_token?.trim()
          : null;
        if (access_token) {
          const res = await getPortalPlans(access_token);
          if (res) {
            if (Array.isArray(res)) setPlans(res);
            else if (Array.isArray(res.plans))
              setPlans(res.plans); // Added this check
            else if (Array.isArray(res.data)) setPlans(res.data);
          }
        }
      } catch (error) {
        console.error("Failed to fetch plans:", error);
      }
    };
    fetchPlans();
  }, [billingApi]);

  const overview = billingApi?.overview;
  const rawSubscription = billingApi?.subscription ?? overview?.subscription;
  const subscription =
    rawSubscription?.status === "cancel_requested" ? null : rawSubscription;
  const paymentMethods = billingApi?.paymentMethods ?? [];
  const invoices = billingApi?.invoices ?? [];

  const handleAddPaymentMethod = async (payload) => {
    return billingApi?.addPaymentMethod?.(payload);
  };

  const handleCancelMonitoring = async () => {
    await billingApi?.cancelSubscription?.();
  };

  const handleGetSubscription = async () => {
    // Defaulting to growth plan as per requirements
    await billingApi?.createSubscription?.({
      plan: "growth",
      data_source: "stripe",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="mx-auto w-full">
        <BillingHeader />
        <hr className="w-full h-[2px] bg-gray-300 my-8" />
        <CurrentPlanCard
          overview={overview}
          subscription={subscription}
          plans={plans}
          onCancelMonitoring={handleCancelMonitoring}
          onGetSubscription={handleGetSubscription}
        />
        <PaymentMethodCard
          paymentMethods={paymentMethods}
          onAddPaymentMethod={handleAddPaymentMethod}
        />
        <BillingHistoryCard invoices={invoices} />
        <SubscriptionCard
          subscription={subscription}
          isPlanSubscribed={rawSubscription?.subscription_id ? true : false}
        />
      </div>
    </div>
  );
}
