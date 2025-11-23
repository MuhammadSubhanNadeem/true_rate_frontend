"use client";

import { useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";
import Image from "next/image";

export default function DataSourceSection({
  stripeConnection,
  onConnect,
  onDisconnect,
}) {
  const [stripeConnectionDetails, setStripeConnectionDetails] = useState({
    connected: false,
    account_id: null,
    status: "disconnected",
    last_synced_at: null,
  });

  useEffect(() => {
    if (stripeConnection && Object.keys(stripeConnection).length > 0) {
      setStripeConnectionDetails(stripeConnection);
    } else {
      setStripeConnectionDetails({
        connected: false,
        account_id: null,
        status: "disconnected",
        last_synced_at: null,
      });
    }
  }, [stripeConnection]);

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <h2 className="text-lg sm:text-xl font-semibold text-black mb-6">
        Data Source
      </h2>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <div className="text-black font-medium text-sm sm:text-base flex items-center gap-2 mb-1">
            <div className="w-5 h-5 rounded-full bg-transparent flex items-center justify-center flex-shrink-0 mt-0.5">
              {stripeConnectionDetails?.connected ? (
                <Image
                  src={"/dashboard/account/tick.svg"}
                  width={15}
                  height={15}
                  alt="Connected"
                />
              ) : (
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-50">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    className="text-red-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </span>
              )}
            </div>
            <p>
              {stripeConnectionDetails?.connected
                ? `Stripe connected (account: ${
                    stripeConnectionDetails.account_id || "-"
                  })`
                : "Stripe not connected"}
            </p>
          </div>

          {stripeConnectionDetails?.connected && (
            <p className="text-sm text-gray-700">
              Last sync:{" "}
              {stripeConnectionDetails.last_synced_at
                ? new Date(
                    stripeConnectionDetails.last_synced_at
                  ).toLocaleString()
                : "Never"}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            disabled={stripeConnectionDetails?.connected}
            onClick={onConnect}
            className={`text-gray-700 rounded-md border border-gray-300 px-8 py-5 hover:bg-gray-200 ${
              stripeConnectionDetails?.connected
                ? "cursor-not-allowed"
                : "cursor-pointer"
            }`}
          >
            {stripeConnectionDetails?.connected ? "Reconnect" : "Connect"}
          </Button>
          <Button
            variant="danger-outline"
            disabled={!stripeConnectionDetails?.connected}
            onClick={onDisconnect}
            className={`text-red-500 border border-red-500 rounded-md px-8 py-5 ${
              !stripeConnectionDetails?.connected
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-red-200/50 cursor-pointer"
            }`}
          >
            Disconnect
          </Button>
        </div>
      </div>
    </section>
  );
}
