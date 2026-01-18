"use client";
import { authMe, refreshToken } from "@/api/account";
import {
  getProfile,
  updateProfile as apiUpdateProfile,
  changePassword as apiChangePassword,
  stripeOnboard,
  connectStripe,
  disconnectStripe,
  toggle2FA,
} from "@/api/account";
import { getNotifications, markNotificationRead } from "@/api/notification";
import {
  getMonitoringReport,
  regenerateReport,
  exportMonitoringPdf,
  exportMonitoringCsv,
} from "@/api/monitoring";
import {
  getReports,
  getReportFull,
  getReportStatus,
  exportReportPdf,
  exportReportCsv,
  exportFlaggedCsv,
} from "@/api/report";
import {
  uploadCsv,
  getAuditRunStatus,
  getAuditRun,
  createWizardSession,
  uploadWizardCsv,
  getWizardIngestStatus,
  getWizardHistory,
} from "@/api/upload";
import {
  getBillingOverview,
  getBillingInvoices,
  getBillingPaymentMethods,
  addBillingPaymentMethod,
  deleteBillingPaymentMethod,
  setDefaultBillingPaymentMethod,
  getPortalSubscription,
  pauseMonitoringSubscription,
  resumeMonitoringSubscription,
  cancelMonitoringSubscription,
  changeSubscriptionPlan,
  createPortalSubscription,
  getPortalPlans,
  getBillingInvoiceById,
} from "@/api/billing";
import { loader } from "@/lib/loader";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

export const STORE = createContext();

const INITIAL_USER_STATE = {
  id: "",
  first_name: "",
  last_name: "",
  email: "",
  merchant_id: "",
  role: "",
  phone_number: "",
};

export function MainStore({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(INITIAL_USER_STATE);
  const [isLoading, setIsLoading] = useState(true);
  const INITIAL_API_CALL = {
    account: {
      profile: {},
      notifications: {},
      stripe_connection: {},
      security: {},
      sessions: [],
    },
    notifications: {
      items: [],
      unreadCount: 0,
    },
    monitoring: {
      // monitoring related state placeholder
      reports: null,
      monitoring_report: null,
      error: null,
    },
    upload: {
      // Upload/Wizard state
      currentSession: null, // Current wizard session_id
      currentJobId: null, // Current audit run job_id
      uploadHistory: [], // List of past uploads
      currentStatus: null, // Current upload/processing status
    },
    billing: {
      overview: null,
      invoices: [],
      paymentMethods: [],
      subscription: null,
      currentInvoice: null,
    },
  };

  const [apiCall, setApiCall] = useState(INITIAL_API_CALL);

  // API methods that operate on apiCall state
  const fetchProfile = async (shouldRetry = true) => {
    try {
      setTimeout(() => loader.show(), 0);
      const tokenData = localStorage.getItem("tokens");
      const access_token = tokenData
        ? JSON.parse(tokenData)?.access_token?.trim()
        : null;
      if (!access_token) {
        loader.hide();
        return null;
      }

      const res = await getProfile(access_token);
      loader.hide();

      if (res?.detail === "Invalid authentication token") {
        if (shouldRetry) {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? fetchProfile(false) : null;
        }
        return null;
      }

      if (res?.profile) {
        setApiCall((prev) => ({
          ...prev,
          account: {
            profile: res.profile,
            notifications: res.notifications,
            stripe_connection: res.stripe_connection,
            security: res.security,
            sessions: res.sessions,
          },
        }));
      }
      return res;
    } catch (err) {
      loader.hide();
      const detail =
        err?.detail ||
        err?.response?.data?.detail ||
        err?.data?.detail ||
        err?.message;

      if (shouldRetry && detail === "Invalid authentication token") {
        const refreshed = await refreshTokenHandler(
          router,
          setUser,
          setIsLoading
        );
        return refreshed ? fetchProfile(false) : null;
      }

      setApiCall((prev) => ({
        ...prev,
        account: {
          profile: {},
          notifications: {},
          stripe_connection: {},
          security: {},
          sessions: {},
        },
      }));
      console.error("fetchProfile error:", err);
      return null;
    }
  };

  const updateProfile = async (payload, shouldRetry = true) => {
    try {
      setTimeout(() => loader.show(), 0);
      const tokenData = localStorage.getItem("tokens");
      const access_token = tokenData
        ? JSON.parse(tokenData)?.access_token?.trim()
        : null;
      if (!access_token) {
        loader.hide();
        return null;
      }
      const res = await apiUpdateProfile(access_token, payload);

      if (res?.detail === "Invalid authentication token") {
        if (shouldRetry) {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? updateProfile(payload, false) : null;
        }
        return null;
      }

      loader.hide();
      // refresh profile on success
      await fetchProfile();
      return res;
    } catch (err) {
      loader.hide();
      const detail =
        err?.detail ||
        err?.response?.data?.detail ||
        err?.data?.detail ||
        err?.message;

      if (shouldRetry && detail === "Invalid authentication token") {
        const refreshed = await refreshTokenHandler(
          router,
          setUser,
          setIsLoading
        );
        return refreshed ? updateProfile(payload, false) : null;
      }

      console.error("updateProfile error:", err);
      return null;
    }
  };

  const changePassword = async (
    currentPassword,
    newPassword,
    shouldRetry = true
  ) => {
    try {
      setTimeout(() => loader.show(), 0);
      const tokens = getTokens();
      if (!tokens?.access_token) {
        loader.hide();
        return null;
      }

      const res = await apiChangePassword(
        tokens.access_token,
        currentPassword,
        newPassword
      );

      if (res?.detail === "Invalid authentication token") {
        if (shouldRetry) {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed
            ? changePassword(currentPassword, newPassword, false)
            : null;
        }
        return null;
      }

      loader.hide();
      toast.success("Password changed successfully");
      return res;
    } catch (err) {
      loader.hide();
      const detail =
        err?.detail ||
        err?.response?.data?.detail ||
        err?.data?.detail ||
        err?.message;

      if (shouldRetry && detail === "Invalid authentication token") {
        const refreshed = await refreshTokenHandler(
          router,
          setUser,
          setIsLoading
        );
        return refreshed
          ? changePassword(currentPassword, newPassword, false)
          : null;
      }

      console.error("changePassword error:", err);
      toast.error(detail || "Failed to change password");
      return null;
    }
  };

  const connectStripeHandler = async (shouldRetry = true) => {
    try {
      setTimeout(() => loader.show(), 0);
      const tokens = getTokens();
      if (!tokens?.access_token) {
        loader.hide();
        return;
      }

      let return_url = `${process.env?.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000"
        }/stripe/callback`;
      let refresh_url = `${process.env?.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000"
        }/stripe/refresh`;

      let response = await stripeOnboard(
        tokens.access_token,
        return_url,
        refresh_url
      );

      if (response?.detail === "Invalid authentication token") {
        if (shouldRetry) {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? connectStripeHandler(false) : null;
        }
        return null;
      }

      const account_id = response?.account_id;
      const onboarding_url = response?.onboarding_url;

      if (account_id && onboarding_url) {
        // Set cookies for middleware
        // Set stripe_account_id
        document.cookie = `stripe_account_id=${account_id}; path=/; max-age=3600`;
        // Set access_token so middleware can use it
        document.cookie = `access_token=${tokens.access_token}; path=/; max-age=3600`;

        loader.hide();
        // Redirect user to Stripe onboarding
        window.location.href = onboarding_url;
        return;
      }
      loader.hide();
      toast.error("Failed to initiate Stripe onboarding");
      return;
    } catch (err) {
      loader.hide();
      const detail =
        err?.detail ||
        err?.response?.data?.detail ||
        err?.data?.detail ||
        err?.message;

      if (shouldRetry && detail === "Invalid authentication token") {
        const refreshed = await refreshTokenHandler(
          router,
          setUser,
          setIsLoading
        );
        return refreshed ? connectStripeHandler(false) : null;
      }

      console.error("connectStripeHandler error:", err);
      toast.error("Stripe connection failed");
    }
  };

  const completeStripeConnection = async () => {
    try {
      // Check if there's a pending account_id from Stripe onboarding
      const pendingAccountId = localStorage.getItem(
        "stripe_pending_account_id"
      );

      // Check for authorization code in URL
      const searchParams = new URLSearchParams(window.location.search);
      const authorizationCode = searchParams.get("code");

      if (!pendingAccountId || !authorizationCode) {
        return; // No pending connection to complete
      }

      setTimeout(() => loader.show(), 0);
      const tokens = getTokens();
      if (!tokens?.access_token) {
        loader.hide();
        localStorage.removeItem("stripe_pending_account_id");
        return;
      }

      // Call connectStripe with the authorization code
      let connectResponse = await connectStripe(
        tokens.access_token,
        authorizationCode
      );
      // console.log("Stripe connection completed:", connectResponse);

      // Update the state with successful connection
      setApiCall((prev) => ({
        ...prev,
        account: {
          ...prev.account,
          stripe_connection: {
            connected: true,
            account_id: pendingAccountId,
            status: "connected",
            last_synced_at: new Date().toISOString(),
          },
        },
      }));

      // Clear the temporary storage
      localStorage.removeItem("stripe_pending_account_id");

      // Clean URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);

      loader.hide();
      toast.success("Stripe connected successfully");
    } catch (err) {
      loader.hide();
      console.error("completeStripeConnection error:", err);
      toast.error("Failed to complete Stripe connection");
      // Clear the temporary storage even on error
      localStorage.removeItem("stripe_pending_account_id");
    }
  };

  const disconnectStripeHandler = async (shouldRetry = true) => {
    try {
      setTimeout(() => loader.show(), 0);
      const tokens = getTokens();
      if (!tokens?.access_token) {
        loader.hide();
        return;
      }

      const account_id = apiCall.account.stripe_connection?.account_id;
      if (!account_id) {
        setTimeout(() => loader.hide(), 0);
        console.error("No account_id to disconnect");
        toast.error("No account_id to disconnect");
        return;
      }

      const res = await disconnectStripe(tokens.access_token, account_id);

      if (res?.detail === "Invalid authentication token") {
        if (shouldRetry) {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? disconnectStripeHandler(false) : null;
        }
        return null;
      }

      setApiCall((prev) => ({
        ...prev,
        account: {
          ...prev.account,
          stripe_connection: {
            connected: false,
            account_id: null,
            status: "disconnected",
            last_synced_at: null,
          },
        },
      }));
      loader.hide();
      toast.success("Stripe disconnected successfully");
    } catch (err) {
      loader.hide();
      const detail =
        err?.detail ||
        err?.response?.data?.detail ||
        err?.data?.detail ||
        err?.message;

      if (shouldRetry && detail === "Invalid authentication token") {
        const refreshed = await refreshTokenHandler(
          router,
          setUser,
          setIsLoading
        );
        return refreshed ? disconnectStripeHandler(false) : null;
      }

      console.error("disconnectStripeHandler error:", err);
      toast.error("Stripe disconnection failed");
    }
  };

  const toggle2FAHandler = async (
    enabled,
    otpCode = null,
    secret = null,
    shouldRetry = true
  ) => {
    try {
      setTimeout(() => loader.show(), 0);
      const tokens = getTokens();
      if (!tokens?.access_token) {
        loader.hide();
        return false;
      }

      const res = await toggle2FA(
        tokens.access_token,
        enabled,
        otpCode,
        secret
      );

      if (res?.detail === "Invalid authentication token") {
        if (shouldRetry) {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed
            ? toggle2FAHandler(enabled, otpCode, secret, false)
            : false;
        }
        return false;
      }

      if (res?.detail && res?.status) {
        loader.hide();
        toast.error(res.detail || "Verification failed");
        return false;
      }

      // Assuming successful response means 2FA is enabled/disabled
      // Update local state
      setApiCall((prev) => ({
        ...prev,
        account: {
          ...prev.account,
          security: {
            ...prev.account.security,
            two_factor_enabled: enabled,
            last_password_change: new Date().toISOString(), // As requested, update this too
          },
        },
      }));

      loader.hide();
      toast.success(
        enabled
          ? "Two-factor authentication enabled successfully"
          : "Two-factor authentication disabled"
      );
      return true;
    } catch (err) {
      loader.hide();
      const detail =
        err?.detail ||
        err?.response?.data?.detail ||
        err?.data?.detail ||
        err?.message;

      if (shouldRetry && detail === "Invalid authentication token") {
        const refreshed = await refreshTokenHandler(
          router,
          setUser,
          setIsLoading
        );
        return refreshed
          ? toggle2FAHandler(enabled, otpCode, secret, false)
          : false;
      }

      console.error("toggle2FAHandler error:", err);
      toast.error("Failed to update 2FA settings");
      return false;
    }
  };

  const monitoring = {
    fetchMonitoringReport: async (month = null, shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            error: null,
          },
        }));

        const res = await getMonitoringReport(tokens.access_token, month);

        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed
              ? monitoring.fetchMonitoringReport(month, false)
              : null;
          }
          return null;
        }

        if (res?.detail) {
          setApiCall((prev) => ({
            ...prev,
            monitoring: {
              ...prev.monitoring,
              monitoring_report: null,
              error: res.detail,
            },
          }));
          return null;
        }

        if (res?.data) {
          setApiCall((prev) => ({
            ...prev,
            monitoring: {
              ...prev.monitoring,
              monitoring_report: res.data,
              error: null,
            },
          }));
          return res.data;
        }

        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            monitoring_report: null,
            error: "Monitoring data is unavailable.",
          },
        }));
        return null;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed
            ? monitoring.fetchMonitoringReport(month, false)
            : null;
        }

        const fallback =
          detail ||
          (err?.status === 404
            ? "Monitoring data is not ready yet."
            : "Unable to load monitoring data.");

        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            monitoring_report: null,
            error: fallback,
          },
        }));
        return null;
      }
    },
    regenerateReport: async (tenantId, month = null, idempotencyKey = null) => {
      try {
        const res = await regenerateReport(tenantId, month, idempotencyKey);
        return res;
      } catch (err) {
        console.error("regenerateReport error:", err);
        return null;
      }
    },
    exportPdf: async (month, shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await exportMonitoringPdf(tokens.access_token, month);

        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? monitoring.exportPdf(month, false) : null;
          }
          return null;
        }

        if (res?.detail) {
          toast.error(res.detail);
          return null;
        }
        return res;
      } catch (err) {
        console.error("exportMonitoringPdf error:", err);
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? monitoring.exportPdf(month, false) : null;
        }

        toast.error(detail || "Failed to generate PDF export");
        return null;
      }
    },
    exportCsv: async (month, shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await exportMonitoringCsv(tokens.access_token, month);

        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? monitoring.exportCsv(month, false) : null;
          }
          return null;
        }

        if (typeof res?.detail === "string") {
          toast.error(res.detail);
          return null;
        }
        return res;
      } catch (err) {
        console.error("exportMonitoringCsv error:", err);
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? monitoring.exportCsv(month, false) : null;
        }

        toast.error(detail || "Failed to generate CSV export");
        return null;
      }
    },
  };

  // State for unreadOnly filter to be used in polling
  const [unreadOnlyFilter, setUnreadOnlyFilter] = useState(false);

  const notificationsApi = {
    fetchNotifications: async (
      unreadOnly = false,
      background = false,
      shouldRetry = true
    ) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return;

        // Update state logic so polling picks up the latest filter
        setUnreadOnlyFilter(unreadOnly);

        if (!background) {
          setApiCall((prev) => ({
            ...prev,
            notifications: {
              ...prev.notifications,
              filterUnreadOnly: unreadOnly,
              isLoading: true,
            },
          }));
        } else {
          // For background, just update filter ref if needed, but we already set state
          setApiCall((prev) => ({
            ...prev,
            notifications: {
              ...prev.notifications,
              filterUnreadOnly: unreadOnly,
            },
          }));
        }

        // Determine if we should suppress the global loader
        // Show global loader ONLY on the very first fetch when store is empty
        // For ALL other cases (toggle, polling, mark as read refresh), suppress it
        const hasExistingData =
          apiCall.notifications?.items &&
          apiCall.notifications.items.length > 0;

        // CRITICAL: If this is a foreground call (toggle) and we have data, ALWAYS suppress global loader
        // Also suppress if it's background (polling)
        // Only show global loader if: not background AND no existing data (first load only)
        const suppressGlobalLoader = background || hasExistingData;

        const res = await getNotifications(
          tokens.access_token,
          unreadOnly,
          suppressGlobalLoader
        );

        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed
              ? notificationsApi.fetchNotifications(
                unreadOnly,
                background,
                false
              )
              : null;
          }
          return;
        }

        const sortedItems = (res?.items || []).sort((a, b) => {
          // 1. Sort by Read Status (Unread on top)
          // Assuming read_at is null/undefined for unread, and a date string for read.
          const aRead = !!a.read_at;
          const bRead = !!b.read_at;

          if (aRead !== bRead) {
            return aRead ? 1 : -1; // If a is read (true), it goes after b (false/unread)
          }

          // 2. Sort by Date (Most recent on top)
          // Using created_at or time field.
          const dateA = new Date(a.created_at || a.time);
          const dateB = new Date(b.created_at || b.time);
          return dateB - dateA;
        });

        const newState = {
          isLoading: false,
          items: sortedItems,
          unreadCount:
            res?.unread_count !== undefined
              ? res.unread_count
              : sortedItems.filter((n) => !n.read_at).length,
        };

        if (res?.items) {
          setApiCall((prev) => ({
            ...prev,
            notifications: {
              ...prev.notifications,
              items: newState.items,
              unreadCount: newState.unreadCount,
              filterUnreadOnly: unreadOnly,
              isLoading: false,
            },
          }));
        } else {
          // Ensure loading is turned off even if no items returned (e.g. empty)
          setApiCall((prev) => ({
            ...prev,
            notifications: {
              ...prev.notifications,
              isLoading: false,
            },
          }));
        }
      } catch (error) {
        console.error("Fetch notifications error", error);
        setApiCall((prev) => ({
          ...prev,
          notifications: {
            ...prev.notifications,
            isLoading: false,
          },
        }));
      }
    },
    markRead: async (id) => {
      // Optimistic update + show local loader
      setApiCall((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          items: prev.notifications.items.map((n) =>
            n.id === id
              ? { ...n, read: true, read_at: new Date().toISOString() }
              : n
          ),
          unreadCount: Math.max(0, prev.notifications.unreadCount - 1),
          isLoading: true, // Show loader inside dropdown
        },
      }));
      try {
        const tokens = getTokens();
        if (tokens?.access_token) {
          await markNotificationRead(tokens.access_token, id);
          // After successful PATCH, refresh notifications to get latest data from server
          // Use background=true to avoid showing loaders during this refresh
          await notificationsApi.fetchNotifications(unreadOnlyFilter, true);
        }
      } catch (e) {
        console.error(e);
        // Hide loader on error
        setApiCall((prev) => ({
          ...prev,
          notifications: {
            ...prev.notifications,
            isLoading: false,
          },
        }));
      }
    },
    markAllRead: async () => {
      // Optimistic update
      setApiCall((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          items: prev.notifications.items.map((n) => ({
            ...n,
            read: true,
            read_at: new Date().toISOString(),
          })),
          unreadCount: 0,
        },
      }));
      try {
        const tokens = getTokens();
        if (tokens?.access_token)
          await markAllNotificationsRead(tokens.access_token);
      } catch (e) {
        console.error(e);
      }
    },
  };

  const reportsApi = {
    fetchReports: async (filters = {}, shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await getReports(tokens.access_token, filters);

        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? reportsApi.fetchReports(filters, false) : null;
          }
          return null;
        }

        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            reports: res,
          },
        }));
        return res;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? reportsApi.fetchReports(filters, false) : null;
        }

        console.error("fetchReports error:", err);
        return null;
      }
    },
    getReportFull: async (reportId, XIOGuardToken = "") => {
      try {
        const res = await getReportFull(reportId, XIOGuardToken);
        return res;
      } catch (err) {
        console.error("getReportFull error:", err);
        return null;
      }
    },
    getReportStatus: async (reportId, XIOGuardToken = "") => {
      try {
        const res = await getReportStatus(reportId, XIOGuardToken);
        return res;
      } catch (err) {
        console.error("getReportStatus error:", err);
        return null;
      }
    },
    exportPdf: async (reportId, XIOGuardToken = "") => {
      try {
        return await exportReportPdf(reportId, XIOGuardToken);
      } catch (err) {
        console.error("exportReportPdf error:", err);
        return null;
      }
    },
    exportCsv: async (reportId, XIOGuardToken = "") => {
      try {
        return await exportReportCsv(reportId, XIOGuardToken);
      } catch (err) {
        console.error("exportReportCsv error:", err);
        return null;
      }
    },
    exportFlaggedCsv: async (reportId, XIOGuardToken = "") => {
      try {
        return await exportFlaggedCsv(reportId, XIOGuardToken);
      } catch (err) {
        console.error("exportFlaggedCsv error:", err);
        return null;
      }
    },
  };

  /**
   * Upload/Wizard API Methods
   *
   * WHY: This is the entry point of the app. We need to capture job_id or session_id
   * to track data processing. The backend processes files asynchronously, so we must
   * poll for status updates.
   *
   * TWO PATHS:
   * Path A (Quick Upload): POST /ingest/csv → get job_id → poll /audit-runs/{job_id}/status
   * Path B (Wizard): POST /wizard/session → POST /wizard/ingest/csv → poll /wizard/ingest/status/{session_id}
   */
  const uploadApi = {
    /**
     * PATH A: Quick Upload
     * Endpoint: POST /api/v1/ingest/csv
     *
     * WHY: For simple CSV drops, this provides the fastest path to analysis.
     * The backend immediately starts processing and returns an AuditRun object with job_id.
     *
     * WHAT: We extract the job_id and store it for polling.
     * We check for success: true in the response envelope.
     * On error, we capture trace_id for support debugging.
     */
    quickUpload: async (
      file,
      merchantId,
      format = "auto",
      onProgress = null,
      shouldRetry = true
    ) => {
      try {
        setTimeout(() => loader.show(), 0);

        const response = await uploadCsv(file, merchantId, format, onProgress);

        if (response?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed
              ? uploadApi.quickUpload(
                file,
                merchantId,
                format,
                onProgress,
                false
              )
              : null;
          }
          return null;
        }

        loader.hide();

        // CHECK: Response envelope - looking for success: true
        if (response?.success === true && response?.data) {
          const jobId = response.data.job_id || response.data.id;

          if (!jobId) {
            console.error("No job_id in response:", response);
            toast.error("Upload failed: No job ID returned");
            return null;
          }

          // Store job_id in state for polling
          setApiCall((prev) => ({
            ...prev,
            upload: {
              ...prev.upload,
              currentJobId: jobId,
              currentStatus: response.data.status || "processing",
            },
          }));

          toast.success("File uploaded successfully. Processing...");
          return { jobId, data: response.data };
        }

        // Handle error response with trace_id
        const traceId = response?.meta?.trace_id || response?.trace_id;
        const errorMessage =
          response?.detail || response?.error?.message || "Upload failed";
        toast.error(
          traceId ? `${errorMessage} (Ref: ${traceId})` : errorMessage
        );
        return null;
      } catch (error) {
        loader.hide();
        const traceId = error?.meta?.trace_id || error?.trace_id;
        const errorMessage =
          error?.detail || error?.message || "Network error during upload";

        if (shouldRetry && errorMessage === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed
            ? uploadApi.quickUpload(file, merchantId, format, onProgress, false)
            : null;
        }

        toast.error(
          traceId ? `${errorMessage} (Ref: ${traceId})` : errorMessage
        );
        return null;
      }
    },

    /**
     * Get Audit Run Status
     * Endpoint: GET /api/v1/audit-runs/{job_id}/status
     *
     * WHY: This is a lightweight heartbeat endpoint designed for UI progress bars.
     * It returns only status info without the full payload, reducing network overhead.
     *
     * WHAT: We poll this every 2 seconds until status is 'completed', 'failed', or 'cancelled'
     */
    getAuditStatus: async (jobId) => {
      try {
        const response = await getAuditRunStatus(jobId);

        // CHECK: Unwrap response envelope
        if (response?.success === true && response?.data) {
          const status = response.data.status;

          // Update state with current status
          setApiCall((prev) => ({
            ...prev,
            upload: {
              ...prev.upload,
              currentStatus: status,
            },
          }));

          return response.data;
        }

        return response;
      } catch (error) {
        console.error("getAuditStatus error:", error);
        return null;
      }
    },

    /**
     * PATH B: Wizard Flow - Step 1
     * Endpoint: POST /api/v1/wizard/session
     *
     * WHY: For complex ingestion requiring step-by-step guidance.
     * The session tracks the user's progress through the wizard.
     *
     * WHAT: Returns a session_id that we must store and use for all subsequent wizard calls.
     */
    createWizardSession: async (
      merchantId,
      entitlement = "preview",
      shouldRetry = true
    ) => {
      try {
        setTimeout(() => loader.show(), 0);

        const response = await createWizardSession(merchantId, entitlement);

        if (response?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed
              ? uploadApi.createWizardSession(merchantId, entitlement, false)
              : null;
          }
          return null;
        }

        loader.hide();

        // CHECK: Response envelope OR flat response
        let sessionId = null;
        let responseData = null;

        if (response?.success === true && response?.data) {
          // Case 1: Standard envelope
          sessionId = response.data.session_id || response.data.id;
          responseData = response.data;
        } else if (response?.wizard_session_id) {
          // Case 2: Flat response (as reported by user)
          sessionId = response.wizard_session_id;
          responseData = response;
        }

        if (sessionId) {
          // Store session_id in state
          setApiCall((prev) => ({
            ...prev,
            upload: {
              ...prev.upload,
              currentSession: sessionId,
            },
          }));

          return { sessionId, data: responseData };
        }

        // Handle error with trace_id
        const traceId = response?.meta?.trace_id || response?.trace_id;
        const errorMessage = response?.detail || "Failed to create session";
        toast.error(
          traceId ? `${errorMessage} (Ref: ${traceId})` : errorMessage
        );
        return null;
      } catch (error) {
        loader.hide();
        const traceId = error?.meta?.trace_id;
        const errorMessage =
          error?.detail || error?.message || "Session creation failed";

        if (shouldRetry && errorMessage === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed
            ? uploadApi.createWizardSession(merchantId, entitlement, false)
            : null;
        }

        toast.error(
          traceId ? `${errorMessage} (Ref: ${traceId})` : errorMessage
        );
        return null;
      }
    },

    /**
     * PATH B: Wizard Flow - Step 2
     * Endpoint: POST /api/v1/wizard/ingest/csv
     *
     * WHY: Uploads the file within the wizard session context.
     * The backend associates this upload with the session for tracking.
     *
     * WHAT: Uses the stored session_id and returns a job reference for polling.
     */
    uploadWizardCsv: async (
      sessionId,
      merchantId,
      file,
      processorHint = null,
      shouldRetry = true
    ) => {
      try {
        setTimeout(() => loader.show(), 0);

        const response = await uploadWizardCsv(
          sessionId,
          merchantId,
          file,
          processorHint
        );

        if (response?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed
              ? uploadApi.uploadWizardCsv(
                sessionId,
                merchantId,
                file,
                processorHint,
                false
              )
              : null;
          }
          return null;
        }

        loader.hide();

        // CHECK: Response envelope
        // CHECK: Response envelope OR flat response
        if (
          (response?.success === true && response?.data) ||
          response?.status ||
          response?.upload_id
        ) {
          toast.success("File uploaded to wizard. Processing...");
          return response.data || response;
        }

        // Handle error with trace_id
        const traceId = response?.meta?.trace_id || response?.trace_id;
        const errorMessage = response?.detail || "Wizard upload failed";
        toast.error(
          traceId ? `${errorMessage} (Ref: ${traceId})` : errorMessage
        );
        return null;
      } catch (error) {
        loader.hide();
        const traceId = error?.meta?.trace_id;
        const errorMessage = error?.detail || error?.message || "Upload failed";

        if (shouldRetry && errorMessage === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed
            ? uploadApi.uploadWizardCsv(
              sessionId,
              merchantId,
              file,
              processorHint,
              false
            )
            : null;
        }

        toast.error(
          traceId ? `${errorMessage} (Ref: ${traceId})` : errorMessage
        );
        return null;
      }
    },

    /**
     * PATH B: Wizard Flow - Step 3
     * Endpoint: GET /api/v1/wizard/ingest/status/{session_id}
     *
     * WHY: Polls the wizard processing status to update the UI progress bar.
     * Returns percentage completion (0-100%) and current step.
     *
     * WHAT: We poll this every 2 seconds until status is 'completed' or 'failed'
     * HOW: The usePolling hook manages the interval and stop conditions
     */
    getWizardStatus: async (sessionId, merchantId, shouldRetry = true) => {
      try {
        const response = await getWizardIngestStatus(sessionId, merchantId);

        if (response?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed
              ? uploadApi.getWizardStatus(sessionId, merchantId, false)
              : null;
          }
          return null;
        }

        // CHECK: Unwrap response envelope OR handle flat response
        let statusData = null;

        if (response?.success === true && response?.data) {
          statusData = response.data;
        } else if (response?.status) {
          statusData = response;
        }

        if (statusData) {
          const status = statusData.status;
          const progress = statusData.progress || 0;

          // Update state with current status and progress
          setApiCall((prev) => ({
            ...prev,
            upload: {
              ...prev.upload,
              currentStatus: { status, progress },
            },
          }));

          return statusData;
        }

        return response;
      } catch (error) {
        const errorMessage =
          error?.detail || error?.message || "Status check failed";

        if (shouldRetry && errorMessage === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed
            ? uploadApi.getWizardStatus(sessionId, merchantId, false)
            : null;
        }

        console.error("getWizardStatus error:", error);
        return null;
      }
    },

    /**
     * Get Upload History
     * Endpoint: GET /api/v1/wizard/history
     *
     * WHY: Shows past uploads with their status (Processing vs. Completed)
     * Helps users track all their data ingestion jobs.
     */
    getHistory: async (merchantId, limit = 20, shouldRetry = true) => {
      try {
        const response = await getWizardHistory(merchantId, limit);

        if (response?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed
              ? uploadApi.getHistory(merchantId, limit, false)
              : null;
          }
          return null;
        }

        // CHECK: Unwrap response envelope
        if (response?.success === true && response?.data) {
          setApiCall((prev) => ({
            ...prev,
            upload: {
              ...prev.upload,
              uploadHistory: response.data.items || response.data,
            },
          }));

          return response.data;
        }

        return response;
      } catch (error) {
        const errorMessage =
          error?.detail || error?.message || "History fetch failed";

        if (shouldRetry && errorMessage === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed
            ? uploadApi.getHistory(merchantId, limit, false)
            : null;
        }

        console.error("getHistory error:", error);
        return null;
      }
    },
  };

  const billing = {
    fetchOverview: async (shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await getBillingOverview(tokens.access_token);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.fetchOverview(false) : null;
          }
          return null;
        }

        const overviewData = res?.overview ?? res?.data ?? res ?? null;
        const subscriptionData =
          res?.subscription ??
          overviewData?.subscription ??
          overviewData?.plan?.subscription ??
          null;

        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            overview: overviewData,
            subscription: subscriptionData ?? prev.billing.subscription,
          },
        }));
        return overviewData;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.fetchOverview(false) : null;
        }

        console.error("fetchOverview error:", err);
        return null;
      }
    },
    fetchInvoices: async (params = {}, shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await getBillingInvoices(tokens.access_token, params);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.fetchInvoices(params, false) : null;
          }
          return null;
        }

        const invoices = res?.data ?? res?.items ?? res?.invoices ?? res ?? [];
        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            invoices: Array.isArray(invoices) ? invoices : [],
          },
        }));
        return invoices;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.fetchInvoices(params, false) : null;
        }

        console.error("fetchInvoices error:", err);
        return null;
      }
    },
    fetchInvoiceById: async (invoiceId, shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await getBillingInvoiceById(tokens.access_token, invoiceId);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.fetchInvoiceById(invoiceId, false) : null;
          }
          return null;
        }

        if (res?.detail) {
          setApiCall((prev) => ({
            ...prev,
            billing: {
              ...prev.billing,
              currentInvoice: null,
            },
          }));
          return null;
        }

        const invoice = res?.data ?? res ?? null;
        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            currentInvoice: invoice,
          },
        }));
        return invoice;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.fetchInvoiceById(invoiceId, false) : null;
        }

        console.error("fetchInvoiceById error:", err);
        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            currentInvoice: null,
          },
        }));
        return null;
      }
    },
    fetchPaymentMethods: async (shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await getBillingPaymentMethods(tokens.access_token);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.fetchPaymentMethods(false) : null;
          }
          return null;
        }

        const methods =
          res?.items ?? res?.payment_methods ?? res?.data ?? res ?? [];
        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            paymentMethods: Array.isArray(methods) ? methods : [],
          },
        }));
        return methods;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.fetchPaymentMethods(false) : null;
        }

        console.error("fetchPaymentMethods error:", err);
        return null;
      }
    },
    fetchPlans: async (shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await getPortalPlans(tokens.access_token);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.fetchPlans(false) : null;
          }
          return null;
        }

        const plans = res?.plans ?? res?.data ?? res ?? [];
        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            plans: Array.isArray(plans) ? plans : [],
          },
        }));
        return plans;
      } catch (err) {
        console.error("fetchPlans error:", err);
        return null;
      }
    },
    addPaymentMethod: async (payload) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return false;

        const res = await addBillingPaymentMethod(tokens.access_token, payload);
        if (res?.detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.addPaymentMethod(payload) : false;
        }

        await billing.fetchPaymentMethods(false);
        toast.success("Payment method saved");
        return true;
      } catch (err) {
        console.error("addPaymentMethod error:", err);
        toast.error("Failed to save payment method");
        return false;
      }
    },
    setDefaultPaymentMethod: async (methodId) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token || !methodId) return false;

        const res = await setDefaultBillingPaymentMethod(
          tokens.access_token,
          methodId
        );
        if (res?.detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.setDefaultPaymentMethod(methodId) : false;
        }

        await billing.fetchPaymentMethods(false);
        toast.success("Default payment method updated");
        return true;
      } catch (err) {
        console.error("setDefaultPaymentMethod error:", err);
        toast.error("Failed to update default payment method");
        return false;
      }
    },
    removePaymentMethod: async (methodId) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token || !methodId) return false;

        const res = await deleteBillingPaymentMethod(
          tokens.access_token,
          methodId
        );
        if (res?.detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.removePaymentMethod(methodId) : false;
        }

        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            paymentMethods: prev.billing.paymentMethods.filter(
              (method) => method.id !== methodId
            ),
          },
        }));
        toast.success("Payment method removed");
        return true;
      } catch (err) {
        console.error("removePaymentMethod error:", err);
        toast.error("Failed to remove payment method");
        return false;
      }
    },
    fetchSubscription: async (shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return null;

        const res = await getPortalSubscription(tokens.access_token);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.fetchSubscription(false) : null;
          }
          return null;
        }

        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            subscription: res,
          },
        }));
        return res;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.fetchSubscription(false) : null;
        }

        console.error("fetchSubscription error:", err);
        return null;
      }
    },
    pauseSubscription: async (shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return false;

        const res = await pauseMonitoringSubscription(tokens.access_token);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.pauseSubscription(false) : false;
          }
          return false;
        }

        await billing.fetchSubscription(false);
        toast.success("Subscription paused");
        return true;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.pauseSubscription(false) : false;
        }

        console.error("pauseSubscription error:", err);
        toast.error("Failed to pause subscription");
        return false;
      }
    },
    resumeSubscription: async (shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return false;

        const res = await resumeMonitoringSubscription(tokens.access_token);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.resumeSubscription(false) : false;
          }
          return false;
        }

        if (res?.detail) {
          toast.error(res.detail);
          return false;
        }

        await billing.fetchSubscription(false);
        toast.success("Subscription resumed");
        return true;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.resumeSubscription(false) : false;
        }

        console.error("resumeSubscription error:", err);
        toast.error(detail || "Failed to resume subscription");
        return false;
      }
    },
    cancelSubscription: async (shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return false;

        const res = await cancelMonitoringSubscription(tokens.access_token);

        // Handle 204 No Content (success) or empty response which might be parsed as null/undefined depending on apiFetch
        // If res is null/undefined but no error thrown, it might be 204.
        // However, apiFetch usually returns response.json(). If 204, it might return null or throw SyntaxError if not handled.
        // Assuming apiFetch handles 204 gracefully or returns null.

        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.cancelSubscription(false) : false;
          }
          return false;
        }

        // Handle specific 404 error structure
        if (res?.status === 404 && res?.detail === "No subscription found") {
          toast.error(res.detail);
          return false;
        }

        await billing.fetchSubscription(false);
        toast.success("Subscription cancelled");
        return true;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.cancelSubscription(false) : false;
        }

        // Handle 404 if it comes as an error object
        if (err?.status === 404 && detail === "No subscription found") {
          toast.error(detail);
          return false;
        }

        console.error("cancelSubscription error:", err);
        toast.error("Failed to cancel subscription");
        return false;
      }
    },
    changePlan: async (newPlan, shouldRetry = true) => {
      try {
        const tokens = getTokens();
        if (!tokens?.access_token) return false;

        const res = await changeSubscriptionPlan(tokens.access_token, newPlan);
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed ? billing.changePlan(newPlan, false) : false;
          }
          return false;
        }

        if (res?.detail) {
          toast.error(res.detail);
          return false;
        }

        await billing.fetchSubscription(false);
        toast.success("Plan changed successfully");
        return true;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.changePlan(newPlan, false) : false;
        }

        console.error("changePlan error:", err);
        toast.error(detail || "Failed to change plan");
        return false;
      }
    },
    createSubscription: async (payload, shouldRetry = true) => {
      try {
        const tokens = getTokens();
        // default payload if none provided
        const finalPayload = payload || {
          plan: "growth",
          data_source: "stripe",
        };
        if (!tokens?.access_token) return null;

        const res = await createPortalSubscription(
          tokens.access_token,
          finalPayload
        );
        if (res?.detail === "Invalid authentication token") {
          if (shouldRetry) {
            const refreshed = await refreshTokenHandler(
              router,
              setUser,
              setIsLoading
            );
            return refreshed
              ? billing.createSubscription(payload, false)
              : null;
          }
          return null;
        }

        // Check for error response
        if (
          res?.detail ||
          (res?.status && res.status >= 400 && res.status !== 201)
        ) {
          toast.error(res.detail || "Failed to create subscription");
          return null;
        }

        // On success (201), update store with new subscription data
        // API returns the subscription object
        setApiCall((prev) => ({
          ...prev,
          billing: {
            ...prev.billing,
            subscription: res,
          },
        }));

        toast.success("Subscription created successfully");
        return res;
      } catch (err) {
        const detail =
          err?.detail ||
          err?.response?.data?.detail ||
          err?.data?.detail ||
          err?.message;

        if (shouldRetry && detail === "Invalid authentication token") {
          const refreshed = await refreshTokenHandler(
            router,
            setUser,
            setIsLoading
          );
          return refreshed ? billing.createSubscription(payload, false) : null;
        }

        console.error("createSubscription error:", err);
        toast.error(detail || "Failed to create subscription");
        return null;
      }
    },
  };

  useEffect(() => {
    let pollingInterval;

    const initializeDashboard = async () => {
      if (pathname.startsWith("/dashboard")) {
        try {
          await authMeHandler(setUser, router, setIsLoading);

          // Fetch profile if it's empty
          if (Object.keys(apiCall.account.profile).length === 0) {
            await fetchProfile();
          }

          // Initial Notification Fetch if needed, but since we have polling and dependency on unreadOnlyFilter,
          // simply calling it here might duplicate if we are not careful about dependency triggers.
          // However, on mount (pathname change), we likely want to fetch.
          // Note: fetchNotifications sets unreadOnlyFilter state, which might trigger re-render if value changes.
          // If we want to strictly follow current filter state:
          // Initial Notification Fetch (Background -> NO loader on init as per request)
          notificationsApi.fetchNotifications(unreadOnlyFilter, true);

          // Start Polling (every 15 seconds)
          pollingInterval = setInterval(() => {
            // Poll using the latest filter value stored in state, Background -> NO loader
            notificationsApi.fetchNotifications(unreadOnlyFilter, true);
          }, 15000);

          // Complete Stripe connection if user is returning from onboarding
          completeStripeConnection();
        } catch (error) {
          console.error("Auth initialization failed:", error);
          loader.hide(); // Ensure loader is hidden on error
          setIsLoading(false);
        }
      }
    };

    initializeDashboard();

    return () => {
      if (pollingInterval) clearInterval(pollingInterval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, unreadOnlyFilter]);

  const combinedApiCall = {
    ...apiCall,
    account: {
      ...apiCall.account,
      fetchProfile,
      updateProfile,
      changePassword,
      connectStripeHandler,
      disconnectStripeHandler,
      toggle2FAHandler,
    },
    notifications: {
      ...apiCall.notifications,
      ...notificationsApi,
    },
    monitoring: {
      ...apiCall.monitoring,
      ...monitoring,
    },
    reports: {
      ...reportsApi,
    },
    upload: {
      ...uploadApi,
    },
    billing: {
      ...apiCall.billing,
      ...billing,
    },
  };

  const storeObj = {
    user,
    setUser,
    isLoading,
    // combined object available as `apiCall` for read+methods
    apiCall: combinedApiCall,
    // Provide direct access as requested by UI
    invoiceById: combinedApiCall.billing.currentInvoice,
    // raw setter if needed
    setApiCall,
  };

  return <STORE.Provider value={storeObj}>{children}</STORE.Provider>;
}

// Helper function to safely get tokens from localStorage
function getTokens() {
  try {
    const tokens = localStorage.getItem("tokens");
    if (!tokens) return null;
    const parsed = JSON.parse(tokens);
    return {
      access_token: parsed?.access_token?.trim(),
      refresh_token: parsed?.refresh_token?.trim(),
    };
  } catch (error) {
    console.error("Failed to parse tokens:", error);
    return null;
  }
}

// Helper function to clear authentication
function clearAuth(router) {
  // Reset loader to prevent it from persisting on signin page
  // Using reset() instead of hide() to ensure complete cleanup even if multiple show() were called
  loader.reset();
  localStorage.removeItem("tokens");
  localStorage.removeItem("user");
  document.cookie = "isSignin=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  router.push("/signin");
}

async function authMeHandler(
  setUser,
  router,
  setIsLoading,
  shouldRetry = true
) {
  try {
    const tokens = getTokens();

    if (!tokens?.access_token) {
      clearAuth(router);
      toast.error("Please sign in to continue");
      setIsLoading(false);
      return;
    }

    const authMeResponse = await authMe(tokens.access_token);

    if (
      shouldRetry &&
      authMeResponse?.detail === "Invalid authentication token"
    ) {
      const refreshed = await refreshTokenHandler(
        router,
        setUser,
        setIsLoading
      );
      if (refreshed) {
        await authMeHandler(setUser, router, setIsLoading, false);
      }
      return;
    }

    if (
      authMeResponse?.status === 401 &&
      authMeResponse?.type === "/errors/auth/session_expired"
    ) {
      clearAuth(router);
      toast.error("Session expired. Please sign in again.");
      setIsLoading(false);
      return;
    }

    if (authMeResponse?.user) {
      setUser({
        id: authMeResponse.user.id || "",
        first_name: authMeResponse.user.first_name || "",
        last_name: authMeResponse.user.last_name || "",
        email: authMeResponse.user.email || "",
        merchant_id: authMeResponse.user.merchant_id || "",
        role: authMeResponse.user.role || "",
        phone_number: authMeResponse.user.phone_number || "",
      });
    } else {
      console.error("Unexpected authMe response:", authMeResponse);
    }
  } catch (error) {
    const detail =
      error?.detail ||
      error?.response?.data?.detail ||
      error?.data?.detail ||
      error?.message;

    if (shouldRetry && detail === "Invalid authentication token") {
      const refreshed = await refreshTokenHandler(
        router,
        setUser,
        setIsLoading
      );
      if (refreshed) {
        await authMeHandler(setUser, router, setIsLoading, false);
      }
      return;
    }

    console.error("Authentication error:", error);
    setUser(INITIAL_USER_STATE);
  } finally {
    setIsLoading(false);
  }
}

let refreshPromise = null;

async function refreshTokenHandler(router, setUser, setIsLoading) {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    try {
      const tokens = getTokens();

      if (!tokens?.refresh_token) {
        clearAuth(router);
        toast.error("Session expired. Please sign in again.");
        setIsLoading?.(false);
        return false;
      }

      const refreshedData = await refreshToken(tokens.refresh_token);

      if (refreshedData?.tokens && refreshedData?.user) {
        localStorage.setItem("tokens", JSON.stringify(refreshedData.tokens));
        setUser({
          id: refreshedData.user.id || "",
          first_name: refreshedData.user.first_name || "",
          last_name: refreshedData.user.last_name || "",
          email: refreshedData.user.email || "",
          merchant_id: refreshedData.user.merchant_id || "",
          role: refreshedData.user.role || "",
          phone_number: refreshedData.user.phone_number || "",
        });
        return true;
      }

      clearAuth(router);
      toast.error("Session expired. Please sign in again.");
      setIsLoading?.(false);
      return false;
    } catch (error) {
      console.error("Token refresh failed:", error);
      clearAuth(router);
      toast.error("Session expired. Please sign in again.");
      setIsLoading?.(false);
      return false;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}
