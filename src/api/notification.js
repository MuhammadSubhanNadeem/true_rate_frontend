import { apiFetch } from "./config";

// Get notifications
export const getNotifications = async (
  accessToken,
  unreadOnly = false,
  suppressLoader = true
) => {
  const query = `?unread_only=${unreadOnly}`;
  return apiFetch(`/portal/notifications${query}`, {
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
    // Generate new trace ID for background polling requests to avoid caching issues
    suppressLoader: suppressLoader, // Don't show global loader for background polling
    suppressToast: true, // Don't show error toasts for background polling failure
  });
};

// Mark notification as read
// Mark notification as read
export const markNotificationRead = async (accessToken, notificationId) => {
  return apiFetch(`/portal/notifications/${notificationId}`, {
    method: "PATCH",
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ read: true }),
    suppressLoader: true,
  });
};
