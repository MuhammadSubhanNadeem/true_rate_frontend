"use client";

import Image from "next/image";
import { useStore } from "@/hooks/useStore";

export function ConnectionStatus() {
  const { apiCall } = useStore();

  // Check if Stripe is connected
  const isStripeConnected = apiCall?.account?.stripe_connection?.connected;
  const stripeAccountId = apiCall?.account?.stripe_connection?.account_id;
  const lastSyncedAt = apiCall?.account?.stripe_connection?.last_synced_at;

  // If Stripe is NOT connected, show Connect Stripe option
  if (!isStripeConnected) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="w-11 h-11 flex items-center justify-center mb-5 bg-accent/15 rounded-md">
              <Image
                src={"/dashboard/upload/chain.svg"}
                width={18}
                height={18}
                alt="Stripe Icon"
              />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">
              Connect Stripe (Recommended)
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-6">
              Automatic analysis in 60 seconds
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            if (apiCall?.account?.connectStripeHandler) {
              apiCall.account.connectStripeHandler();
            }
          }}
          className="w-full h-12 bg-accent hover:bg-accent/90 text-white font-bold rounded-md transition-colors duration-150 cursor-pointer"
        >
          Connect Stripe Account
        </button>
      </div>
    );
  }

  // If Stripe IS connected, show connection status with disconnect option
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="w-11 h-11 flex items-center justify-center mb-5 bg-green-500/15 rounded-md">
            <Image
              src={"/dashboard/upload/chain.svg"}
              width={18}
              height={18}
              alt="Stripe Icon"
            />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">
            Stripe Connected
          </h3>
          <p className="text-sm sm:text-base text-gray-700 mb-2">
            ✓ Account: {stripeAccountId?.substring(0, 15)}...
          </p>
          <p className="text-xs text-gray-500 mb-6">
            Last synced:{" "}
            {lastSyncedAt
              ? new Date(lastSyncedAt).toLocaleDateString()
              : "Recently"}
          </p>
        </div>
      </div>
      <button
        onClick={() => {
          if (apiCall?.account?.disconnectStripeHandler) {
            apiCall.account.disconnectStripeHandler();
          }
        }}
        className="w-full h-12 text-red-500 font-bold border-2 border-red-500 rounded-md hover:bg-red-500/10 transition-colors duration-150 cursor-pointer"
      >
        Disconnect Stripe
      </button>
    </div>
  );
}
