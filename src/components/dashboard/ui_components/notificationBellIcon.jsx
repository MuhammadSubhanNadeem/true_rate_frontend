"use client";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NotificationsDropdown } from "./notificationBox";
import { useState } from "react";
import { useStore } from "@/hooks/useStore";

export function NotificationBell({ className }) {
  const { apiCall } = useStore();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = apiCall?.notifications?.items || [];
  const unreadCount = apiCall?.notifications?.unreadCount || 0;
  const handlers = {
    markRead: apiCall?.notifications?.markRead,
    getNotifications: apiCall?.notifications?.fetchNotifications,
    // markAllRead: apiCall?.notifications?.markAllRead,
  };

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        className="relative cursor-pointer"
        onClick={() => setShowNotifications(!showNotifications)}
      >
        <Bell className="h-5 w-5 text-gray-700" />
        {unreadCount > 0 && (
          <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </Button>

      {showNotifications && (
        <NotificationsDropdown
          onClose={() => setShowNotifications(false)}
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkRead={handlers.markRead}
          isLoading={apiCall?.notifications?.isLoading}
          onRefresh={handlers.getNotifications}
        />
      )}
    </div>
  );
}
