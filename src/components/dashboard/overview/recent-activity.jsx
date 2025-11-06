import Image from "next/image";

export function RecentActivity() {
  const activities = [
    {
      icon: "/dashboard/overview/activity/check.svg",
      width: 12,
      height: 12,
      title: "October monitoring report generated",
      time: "2 hours ago",
      action: "View",
    },
    {
      icon: "/dashboard/overview/activity/upload.svg",
      width: 12,
      height: 12,
      title: "September CSV uploaded successfully",
      time: "3 days ago",
      action: "View",
    },
    {
      icon: "/dashboard/overview/activity/card.svg",
      width: 12,
      height: 12,
      title: "Monthly monitoring fee processed",
      time: "1 week ago",
      action: "View Invoice",
    },
  ];

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <h2 className="text-xl font-bold mb-4 text-black">Recent Activity</h2>

      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-center border gap-3 p-3 rounded-lg"
          >
            <div
              className={`w-8 h-8 relative bg-blue-100 rounded-full flex items-center justify-center`}
            >
              <Image
                src={activity.icon}
                width={activity.width}
                height={activity.height}
                alt={activity.title}
              />
            </div>
            <div className="flex-grow">
              <p className="text-sm font-medium text-black">{activity.title}</p>
              <p className="text-xs text-gray-700">{activity.time}</p>
            </div>
            {activity.action && (
              <button className="text-xs font-semibold text-accent hover:text-accent/80 transition-colors flex-shrink-0 cursor-pointer">
                {activity.action}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
