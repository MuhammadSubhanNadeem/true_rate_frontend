import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export function SubscriptionCard() {
  const router = useRouter();
  return (
    <Card className="border border-gray-200 bg-white p-6 sm:p-8">
      <div
        className="
          flex flex-col md:flex-col lg:flex-row
          lg:items-center lg:justify-between
          gap-6
        "
      >
        {/* Left Section */}
        <div className="flex flex-wrap md:flex-nowrap items-center  gap-6 lg:gap-10">
          <div className="flex flex-col min-w-[120px]">
            <p className="text-sm text-gray-700">Subscription</p>
            <p className="text-base font-semibold text-black">
              Monitoring (Growth)
            </p>
          </div>

          <div className="flex flex-col min-w-[100px]">
            <p className="text-sm text-gray-700">Status</p>
            <span className="text-sm flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
              <span className="text-emerald-500 font-medium">Active</span>
            </span>
          </div>

          <div className="flex flex-col min-w-[120px]">
            <p className="text-sm text-gray-700">Next billing</p>
            <span className="text-base font-semibold text-black">
              Nov 1, 2025
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-auto">
          <Button
            onClick={() => {
              router.push("/dashboard/billing/subscription");
            }}
            className="bg-accent font-normal hover:bg-accent/90 cursor-pointer rounded-md px-5 py-3 sm:px-7 sm:py-4 md:px-8 md:py-5 text-sm sm:text-base md:text-md w-full md:w-auto"
          >
            Manage Subscription
          </Button>
        </div>
      </div>
    </Card>
  );
}
