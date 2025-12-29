"use client";

import Image from "next/image";
import { useStore } from "@/hooks/useStore";

export function ConnectionStatus() {
  const { apiCall } = useStore();

  // Check if Stripe is connected
  const isStripeConnected = apiCall?.account?.stripe_connection?.connected;
  const stripeAccountId = apiCall?.account?.stripe_connection?.account_id;

  // Only show this section if Stripe is connected
  if (!isStripeConnected) {
    return null;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <h3 className="text-lg sm:text-xl font-semibold text-black mb-4">
        Previous Connection
      </h3>
      <div className="flex items-center justify-between flex-col sm:flex-row gap-6">
        <div className="flex flex-col items-start justify-between">
          <div className="text-black font-medium text-sm sm:text-base flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-transparent flex items-center justify-center shrink-0 mt-0.5">
              <Image
                src={"/dashboard/upload/tick.svg"}
                width={18}
                height={18}
                alt="Connected Icon"
              />
            </div>
            <p>
              Stripe connected (account:{" "}
              {stripeAccountId?.substring(0, 12) || "acct_..."}...)
            </p>
          </div>
          <p className="text-gray-700 text-xs sm:text-sm mt-1">
            Last analyzed 90 days of data.
          </p>
        </div>

        <button
          onClick={() => {
            // TODO: Implement analyze latest 90 days functionality
            // console.log("Analyze latest 90 days clicked");
          }}
          className="bg-accent hover:bg-accent/90 text-white font-medium py-2 px-4 sm:py-3 sm:px-6 rounded-md cursor-pointer transition-colors duration-200 text-sm sm:text-base"
        >
          Analyze Latest 90 Days
        </button>
      </div>
    </div>
  );
}
