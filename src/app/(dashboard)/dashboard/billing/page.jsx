"use client";

import { BillingHeader } from "@/components/dashboard/billing/billing-header";
import { BillingHistoryCard } from "@/components/dashboard/billing/billing-history-card";
import { CurrentPlanCard } from "@/components/dashboard/billing/current-plan-card";
import { PaymentMethodCard } from "@/components/dashboard/billing/payment-method-card";
import { SubscriptionCard } from "@/components/dashboard/billing/subscription-card";

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="mx-auto w-full">
        <BillingHeader />
        <hr className="w-full h-[2px] bg-gray-300 my-8"/>
        <CurrentPlanCard />
        <PaymentMethodCard />
        <BillingHistoryCard />
        <SubscriptionCard />
      </div>
    </div>
  );
}
