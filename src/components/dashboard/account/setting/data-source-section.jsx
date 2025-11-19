"use client";

import { useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";
import Image from "next/image";

export default function DataSourceSection({ stripeConnection }) {
  const [stripeConnectionDetails, setStripeConnectionDetails] = useState({
    account_id: "",
    isConnected: true,
    last_synced_at: "",
    status: "",
  });
  useEffect(() => {
    if (stripeConnection && Object.keys(stripeConnection).length > 0) {
      setStripeConnectionDetails(stripeConnection);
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
              <Image
                src={"/dashboard/account/tick.svg"}
                width={15}
                height={15}
                alt="Upload Icon"
              />
            </div>
            <p>Stripe connected (account: acct_1234)</p>
          </div>
          <p className="text-sm text-gray-700">Last sync: Oct 20, 2025</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            className={
              "text-gray-700 rounded-md border border-gray-300 cursor-pointer px-8 py-5 hover:bg-gray-200"
            }
          >
            Reconnect
          </Button>
          <Button
            variant="danger-outline"
            className={
              "text-red-500 border border-red-500 rounded-md cursor-pointer px-8 py-5 hover:bg-red-200/50"
            }
          >
            Disconnect
          </Button>
        </div>
      </div>
    </section>
  );
}
