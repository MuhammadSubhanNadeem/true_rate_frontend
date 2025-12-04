"use client";
import { useEffect, useRef } from "react";
import { BillingHeader } from "@/components/dashboard/billing/billing-header";
import { BillingHistoryCard } from "@/components/dashboard/billing/billing-history-card";
import { CurrentPlanCard } from "@/components/dashboard/billing/current-plan-card";
import { PaymentMethodCard } from "@/components/dashboard/billing/payment-method-card";
import { SubscriptionCard } from "@/components/dashboard/billing/subscription-card";
import { useStore } from "@/hooks/useStore";

export default function BillingPage() {
  const { apiCall } = useStore();
  const billingApi = apiCall?.billing;
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!billingApi || hasFetchedRef.current) return;

    hasFetchedRef.current = true;
    Promise.all([
      billingApi.fetchOverview?.(),
      billingApi.fetchPaymentMethods?.(),
      billingApi.fetchInvoices?.(),
      billingApi.fetchSubscription?.(),
    ]).catch((error) => console.error("Billing initialization failed:", error));
  }, [billingApi]);

  const overview = billingApi?.overview;
  const subscription = billingApi?.subscription ?? overview?.subscription;
  const paymentMethods = billingApi?.paymentMethods ?? [];
  const invoices = billingApi?.invoices ?? [];

  const handleAddPaymentMethod = async (payload) => {
    return billingApi?.addPaymentMethod?.(payload);
  };

  const handleCancelMonitoring = async () => {
    await billingApi?.cancelSubscription?.();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="mx-auto w-full">
        <BillingHeader />
        <hr className="w-full h-[2px] bg-gray-300 my-8" />
        <CurrentPlanCard
          overview={overview}
          subscription={subscription}
          onCancelMonitoring={handleCancelMonitoring}
        />
        <PaymentMethodCard
          paymentMethods={paymentMethods}
          onAddPaymentMethod={handleAddPaymentMethod}
        />
        <BillingHistoryCard invoices={invoices} />
        <SubscriptionCard subscription={subscription} />
      </div>
    </div>
  );
}
