import Image from "next/image";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function RecentActivity({ activities = [] }) {
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  // Helper to format time relative to now
  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffHrs = diffMs / (1000 * 60 * 60);

    if (diffHrs < 24) {
      const hours = Math.floor(diffHrs);
      return `${hours} hour${hours !== 1 ? "s" : ""} ago`;
    }

    const diffDays = diffHrs / 24;
    if (diffDays < 7) {
      const days = Math.floor(diffDays);
      return `${days} day${days !== 1 ? "s" : ""} ago`;
    }

    const diffWeeks = diffDays / 7;
    if (diffWeeks < 52) {
      const weeks = Math.floor(diffWeeks);
      return `${weeks} week${weeks !== 1 ? "s" : ""} ago`;
    }

    const diffYears = diffWeeks / 52;
    const years = Math.floor(diffYears);
    return `${years} year${years !== 1 ? "s" : ""} ago`;
  };

  // Icon mapping based on category/type
  const getIcon = (item) => {
    const category = item.metadata?.category || "system";
    switch (category) {
      case "report":
        return "/dashboard/overview/activity/check.svg";
      case "billing":
        return "/dashboard/overview/activity/card.svg";
      case "compliance":
        return "/dashboard/overview/activity/upload.svg"; // Fallback/reuse existing
      case "system":
      default:
        return "/dashboard/overview/activity/upload.svg";
    }
  };

  const handleView = (activity) => {
    setSelectedActivity(activity);
    setIsOpen(true);
  };

  // Use passed activities or fallback (only if passed array is empty)
  const displayActivities =
    activities.length > 0
      ? activities
      : [
          // {
          //   id: "mock1",
          //   title: "October monitoring report generated",
          //   timestamp: new Date(Date.now() - 7200000).toISOString(),
          //   description: "Your monthly report is ready.",
          //   metadata: { category: "report" },
          // },
          // {
          //   id: "mock2",
          //   title: "September CSV uploaded successfully",
          //   timestamp: new Date(Date.now() - 259200000).toISOString(),
          //   description: "Upload completed successfully.",
          //   metadata: { category: "system" },
          // },
          // {
          //   id: "mock3",
          //   title: "Monthly monitoring fee processed",
          //   timestamp: new Date(Date.now() - 604800000).toISOString(),
          //   description: "Payment processed for $100.",
          //   metadata: { category: "billing" },
          // },
        ];

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <h2 className="text-xl font-bold mb-4 text-black">Recent Activity</h2>

      <div className="space-y-3">
        {displayActivities.slice(0, 3).map((activity, index) => (
          <div
            key={activity.id || index}
            className="flex items-center border gap-3 p-3 rounded-lg"
          >
            <div
              className={`w-8 h-8 relative bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0`}
            >
              <Image
                src={getIcon(activity)}
                width={12}
                height={12}
                alt={activity.title || "Activity"}
              />
            </div>
            <div className="flex-grow min-w-0">
              <p className="text-sm font-medium text-black truncate">
                {activity.title}
              </p>
              <p className="text-[10px] text-gray-500 mt-0.5">
                {formatTime(activity.timestamp)}
              </p>
            </div>
            <button
              onClick={() => handleView(activity)}
              className="text-xs font-semibold text-accent hover:text-accent/80 transition-colors flex-shrink-0 cursor-pointer"
            >
              View
            </button>
          </div>
        ))}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent showClose={false}>
          <DialogHeader>
            <DialogTitle className="text-black flex items-center gap-3">
              {selectedActivity && (
                <div className="w-8 h-8 relative bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <Image
                    src={getIcon(selectedActivity)}
                    width={16}
                    height={16}
                    alt=""
                  />
                </div>
              )}
              <span>{selectedActivity?.title}</span>
            </DialogTitle>
            <DialogDescription>
              {selectedActivity?.timestamp && (
                <span className="block text-xs text-gray-500 mb-2">
                  {new Date(selectedActivity.timestamp).toLocaleString()}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2">
            <p className="text-gray-700">{selectedActivity?.description}</p>
          </div>

          <div className="mt-4 flex justify-end">
            <Button
              onClick={() => setIsOpen(false)}
              className="bg-accent cursor-pointer hover:bg-accent/90"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
