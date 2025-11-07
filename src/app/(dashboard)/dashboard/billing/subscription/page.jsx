"use client";
import { CancelMonitoringDialog } from "@/components/dashboard/billing/subscription/cancel-monitoring-dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ManageSubscription() {
    let [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <CancelMonitoringDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}/>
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
                    Monitoring (Growth)
                  </p>
                </div>
                <div className="w-full flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-700 font-medium">Status:</p>
                  <div className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1">
                    <span className="text-sm font-medium text-green-800">
                      Active
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="w-full flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-700 font-medium">Started:</p>
                  <p className="text-base text-black">Sep 15, 2025</p>
                </div>
                <div className="w-full flex items-center justify-between gap-2">
                  <p className="text-sm text-gray-700 font-medium">
                    Next Billing:
                  </p>
                  <p className="text-base text-black">Nov 1, 2025</p>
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
                    <p className="text-gray-700">$1,000/month</p>
                  </div>
                  <div className="w-full flex items-center justify-start gap-2">
                    <p className="text-sm text-gray-700">Performance Fee:</p>
                    <p className="text-gray-700">10% of verified savings</p>
                  </div>
                  <div className="w-full flex items-center justify-start gap-2">
                    <p className="text-sm text-gray-700">Cap:</p>
                    <p className="text-gray-700">$5,000/month</p>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full sm:w-fit h-10 sm:px-8 rounded-sm cursor-pointer border border-accent text-accent hover:text-accent hover:bg-accent/15 bg-transparent ml-auto"
              >
                Change Plan
              </Button>
            </div>
          </div>
        </div>

        {/* Recent Charges Section */}
        <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-black mb-6">
            Recent Charges
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-4 text-left font-semibold text-black">
                    Month
                  </th>
                  <th className="pb-4 font-semibold text-black text-center">
                    Amount
                  </th>
                  <th className="pb-4 font-semibold text-black text-end">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-black">Oct 2025</td>
                  <td className="py-4 text-accent font-medium text-center">
                    $5,000
                  </td>
                  <td className="py-4 text-gray-700 text-end">(at cap)</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-black">Sep 2025</td>
                  <td className="py-4 text-accent font-medium text-center">
                    $4,780
                  </td>
                  <td className="py-4 text-gray-700 text-end">—</td>
                </tr>
              </tbody>
            </table>
          </div>

          <button className="mt-6 text-accent font-medium hover:underline">
            View All Billing History
          </button>
        </div>

        {/* Actions Section */}
        <div className="rounded-lg border border-gray-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-black mb-6">Actions</h2>

          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <Button
              variant="outline"
              className="text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 hover:text-gray-700 w-full sm:w-auto"
            >
              Pause Monitoring
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(true)}
              className="text-red-500 border border-red-500 rounded-md cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-red-200/50 hover:text-red-500 w-full sm:w-auto"
            >
              Cancel Subscription
            </Button>
          </div>

          <p className="text-sm text-gray-700">
            You can reactivate monitoring anytime after cancellation.
          </p>
        </div>
      </div>
    </main>
  );
}
