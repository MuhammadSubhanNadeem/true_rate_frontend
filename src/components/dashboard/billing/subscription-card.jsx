import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { addMonths } from "date-fns";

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

export function SubscriptionCard({ subscription, isPlanSubscribed }) {
  const router = useRouter();

  const handleManageClick = () => {
    if (!isPlanSubscribed) {
      toast.error("No Subscription Found");
      return;
    }
    router.push("/dashboard/billing/subscription");
  };

  const status = subscription?.status || "inactive";
  const rawPlanName = subscription?.plan?.name || subscription?.plan || "";

  // Format Plan Name: Monitoring (PascalCase)
  const formattedPlanName = rawPlanName
    ? rawPlanName.charAt(0).toUpperCase() + rawPlanName.slice(1).toLowerCase()
    : "Active";

  const displayPlanName = rawPlanName
    ? `Monitoring (${formattedPlanName})`
    : "Monitoring (Inactive)";

  // Status Logic
  let statusColor = "bg-gray-400";
  let statusTextClass = "text-gray-500";

  switch (status.toLowerCase()) {
    case "active":
      statusColor = "bg-emerald-500";
      statusTextClass = "text-emerald-500";
      break;
    case "paused":
      statusColor = "bg-yellow-500";
      statusTextClass = "text-yellow-500";
      break;
    case "cancelled":
    case "canceled":
      statusColor = "bg-red-500";
      statusTextClass = "text-red-500";
      break;
    default:
      statusColor = "bg-gray-400";
      statusTextClass = "text-gray-500";
      break;
  }

  // Next Billing Logic: activated_at + 1 month
  const activatedAt = subscription?.activated_at;
  let nextBillingDate = null;
  if (activatedAt) {
    const activationDate = new Date(activatedAt);
    if (!isNaN(activationDate.getTime())) {
      nextBillingDate = addMonths(activationDate, 1);
    }
  }

  function getNextBillingDate(nextBillingDate) {
    const today = new Date();
    console.log(nextBillingDate ,"donasdasdsad", new Date(activatedAt),"asdsad", activatedAt, today);
    
    let date = nextBillingDate ? new Date(nextBillingDate) : null;

    if (date && date > today) {
      return date;
    }

    // set next month 1st date
    const nextMonthFirst = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      1,
    );
    return nextMonthFirst;
  }
  const nextBilling = getNextBillingDate(nextBillingDate);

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
              {displayPlanName}
            </p>
          </div>

          <div className="flex flex-col min-w-[100px]">
            <p className="text-sm text-gray-700">Status</p>
            <span className="text-sm flex items-center gap-2">
              <span
                className={`inline-block h-2 w-2 rounded-full ${statusColor}`}
              ></span>
              <span className={`${statusTextClass} font-medium capitalize`}>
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
