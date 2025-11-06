import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function NotificationBell({ count = 0, className }) {
  return (
    <div className={`relative inline-block`}>
      <Button
        size="icon"
        className={`relative bg-transparent hover:bg-transparent cursor-pointer ${className}`}
      >
        <Bell className="h-12 w-12" />
        {count > 0 && (
          <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 flex items-center justify-center rounded-full bg-red-500 text-[10px] text-white font-semibold">
            {count > 99 ? "99+" : count}
          </Badge>
        )}
      </Button>
    </div>
  );
}
