"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MdMarkEmailRead } from "react-icons/md";
import { MdDrafts } from "react-icons/md";

export function NotificationsDropdown({
  onClose,
  notifications = [],
  unreadCount = 0,
  onMarkRead,
  onMarkAllRead,
  onRefresh,
  isLoading,
}) {
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [expandedBodyId, setExpandedBodyId] = useState(null); // Track which notification body is expanded
  const router = useRouter();

  const handleToggle = (checked) => {
    setUnreadOnly(checked);
    // Call parent handler to refetch with new filter
    if (onRefresh) {
      onRefresh(checked);
    }
  };

  const handleBodyClick = (notificationId) => {
    setExpandedBodyId((prev) =>
      prev === notificationId ? null : notificationId
    );
  };

  const formatTime = (timestamp) => {
    try {
      return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
    } catch (e) {
      return timestamp || "";
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40" onClick={onClose} />

      {/* Dropdown */}
      <div className="absolute right-0 top-12 z-50 w-96 rounded-lg border border-border bg-popover shadow-lg">
        <div className="flex items-center justify-between border-b border-border p-4">
          <h3 className="text-lg font-semibold text-popover-foreground">
            Notifications
            {unreadCount > 0 && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({unreadCount} unread)
              </span>
            )}
          </h3>
          <div className="w-fit h-fit flex items-center justify-center gap-2">
            <Switch
              id="airplane-mode"
              className={"cursor-pointer accent-accent"}
              checked={unreadOnly}
              onCheckedChange={handleToggle}
            />
            <Label
              htmlFor="airplane-mode"
              className={"cursor-pointer text-gray-700"}
            >
              Unread Only
            </Label>
          </div>
        </div>

        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-[1px] rounded-b-lg">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          )}
          <ScrollArea className="h-[400px]">
            <div className="p-2 flex flex-col gap-2">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  No notifications
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => {
                      if (notification.link === "/settings") {
                        router.push(`/dashboard/account/setting`);
                      } else {
                        router.push(`/dashboard${notification.link}`);
                      }
                      return (
                        !notification.read_at && onMarkRead(notification.id)
                      );
                    }}
                    className={cn(
                      "relative rounded-md p-3 hover:bg-gray-150 transition-colors cursor-pointer",
                      !notification.read_at && "bg-gray-100"
                    )}
                  >
                    {!notification.read_at && (
                      <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
                    )}

                    <div className="pr-4">
                      <p className="text-sm font-medium text-popover-foreground mb-1">
                        {notification.title}
                      </p>
                      <div className="flex items-center justify-between gap-0">
                        <p
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBodyClick(notification.id);
                          }}
                          className={cn(
                            "text-gray-600 text-sm w-fit max-w-[200px] h-fit hover:text-gray-800 cursor-pointer",
                            expandedBodyId === notification.id
                              ? "whitespace-normal overflow-visible"
                              : "text-nowrap overflow-hidden text-ellipsis"
                          )}
                        >
                          {notification.body}
                        </p>
                        <div
                          role="button"
                          title="Mark As Read"
                          onClick={(e) => {
                            e.stopPropagation();
                            !notification.read_at &&
                              onMarkRead(notification.id);
                          }}
                          className="text-xs text-primary cursor-pointer p-1.5 bg-gray-200 rounded-sm hover:bg-gray-300 group transition-colors"
                        >
                          {!notification.read_at ? (
                            <MdMarkEmailRead
                              size={17}
                              className="text-gray-700 group-hover:text-gray-800"
                            />
                          ) : (
                            <MdDrafts
                              size={17}
                              className="text-gray-700 group-hover:text-gray-800"
                            />
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {notification.message || notification.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatTime(
                          notification.created_at || notification.time
                        )}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        {/* <div className="border-t border-border p-3 text-center">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-sm text-primary hover:text-primary"
            onClick={() => {}} // Placeholder for "view all" page
          >
            View all notifications
          </Button>
        </div> */}
      </div>
    </>
  );
}
