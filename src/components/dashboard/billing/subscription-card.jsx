import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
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

export function SubscriptionCard({ subscription }) {
  const router = useRouter();

  const handleManageClick = () => {
    if (!subscription?.subscription_id) {
      toast.error("No Subscription Found");
      return;
    }
    router.push("/dashboard/billing/subscription");
  };

  const status = subscription?.status || "inactive";
  const planName = subscription?.plan?.name || "No Plan";
  const nextBilling = subscription?.next_billing_at; // Assuming this field might exist or we use activated_at as placeholder if needed, but usually subscription object has current_period_end or similar. The user response example didn't show next_billing, but let's use what we have or N/A.
  // The user example response:
  // { "subscription_id": null, "status": "inactive", "plan": null, "data_source": null, "dashboard_url": null, "activated_at": null, "paused_at": null, "cancelled_at": null, "contact_name": null, "contact_email": null }
  // It doesn't have next_billing_at. I will use "N/A" for now or check if there's another field.
  // Actually, let's just display "N/A" if not present.

  const isActive = status.toLowerCase() === "active";
  const statusColor = isActive ? "bg-emerald-500" : "bg-gray-400";
  const statusText = isActive ? "text-emerald-500" : "text-gray-500";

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
            <p className="text-base font-semibold text-black">{planName}</p>
          </div>

          <div className="flex flex-col min-w-[100px]">
            <p className="text-sm text-gray-700">Status</p>
            <span className="text-sm flex items-center gap-2">
              <span
                className={`inline-block h-2 w-2 rounded-full ${statusColor}`}
              ></span>
              <span className={`${statusText} font-medium capitalize`}>
                {status}
              </span>
            </span>
          </div>

          <div className="flex flex-col min-w-[120px]">
            <p className="text-sm text-gray-700">Next billing</p>
            <span className="text-base font-semibold text-black">
              {formatDate(nextBilling)}
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-auto">
          <Button
            onClick={handleManageClick}
            className="bg-accent font-normal hover:bg-accent/90 cursor-pointer rounded-md px-5 py-3 sm:px-7 sm:py-4 md:px-8 md:py-5 text-sm sm:text-base md:text-md w-full md:w-auto"
          >
            Manage Subscription
          </Button>
        </div>
      </div>
    </Card>
  );
}
