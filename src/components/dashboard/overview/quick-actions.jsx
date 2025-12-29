"use client";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export function QuickActions({totalAvailableReports}) {
  const router = useRouter();
  const actions = [
    {
      icon: "/dashboard/overview/action/upload.svg",
      width: 13,
      height: 13,
      title: "Upload New Scan",
      redirect: "/dashboard/upload-new-scan",
      description: "Analyze latest data",
    },
    {
      icon: "/dashboard/overview/action/docs.svg",
      width: 12,
      height: 12,
      title: "View All Reports",
      redirect: "/dashboard/reports",
      description: `${totalAvailableReports} reports available`,
    },
    {
      icon: "/dashboard/overview/action/question.svg",
      width: 13,
      height: 13,
      title: "Monitoring Dashboard",
      redirect: "/dashboard/monitoring",
      description: "Track progress",
    },
  ];

  return (
    <div className="w-full bg-card rounded-lg p-6 border border-border">
      <h2 className="text-xl font-bold mb-4 text-black">Quick Actions</h2>

      <div className="space-y-3">
        {actions.map((action, index) => (
          <button
            onClick={() => router.push(action.redirect)}
            key={index}
            className="w-full flex items-center justify-center gap-3 p-3 cursor-pointer rounded-lg hover:bg-muted transition-colors text-left group border"
          >
            {/* <span className="text-xl flex-shrink-0 text-black">{action.icon}</span> */}
            <div
              className={`w-9 h-9 relative bg-blue-100 rounded-sm flex items-center justify-center`}
            >
              <Image
                src={action.icon}
                width={action.width}
                height={action.height}
                alt={action.title}
              />
            </div>
            <div className="flex-grow">
              <p className="font-semibold text-gray-700 text-sm">
                {action.title}
              </p>
              <p className="text-xs text-muted-foreground">
                {action.description}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-gray-700 transition-colors mt-1 flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
