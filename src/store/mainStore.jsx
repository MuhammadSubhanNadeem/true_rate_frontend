"use client";
import { authMe, refreshToken } from "@/api/account";
import {
  getProfile,
  updateProfile as apiUpdateProfile,
  stripeOnboard,
  connectStripe,
  disconnectStripe,
  toggle2FA,
} from "@/api/account";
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
import { loader } from "@/lib/loader";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useEffect, useState } from "react";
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
    monitoring: {
      // monitoring related state placeholder
      reports: null,
    },
  };

  const [apiCall, setApiCall] = useState(INITIAL_API_CALL);

  // API methods that operate on apiCall state
  const fetchProfile = async () => {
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

  const updateProfile = async (payload) => {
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
      loader.hide();
      // refresh profile on success
      await fetchProfile();
      return res;
    } catch (err) {
      loader.hide();
      console.error("updateProfile error:", err);
      return null;
    }
  };

  const connectStripeHandler = async () => {
    try {
      setTimeout(() => loader.show(), 0);
      const tokens = getTokens();
      if (!tokens?.access_token) {
        loader.hide();
        return;
      }

      let return_url = `${
        process.env?.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000"
      }/dashboard/`;
      let refresh_url = `${
        process.env?.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000"
      }/dashboard/`;

      let response = await stripeOnboard(
        tokens.access_token,
        return_url,
        refresh_url
      );
      const account_id = response?.account_id;

      if (account_id) {
        let connectResponse = await connectStripe(
          tokens.access_token,
          account_id
        );
        console.log(connectResponse);

        setApiCall((prev) => ({
          ...prev,
          account: {
            ...prev.account,
            stripe_connection: {
              connected: true,
              account_id: account_id,
              status: "connected",
              last_synced_at: new Date().toISOString(),
            },
          },
        }));
        loader.hide();
        toast.success("Stripe connected successfully");
        return;
      }
      loader.hide();
      toast.error("Stripe connection failed");
      return;
    } catch (err) {
      loader.hide();
      console.error("connectStripeHandler error:", err);
      toast.error("Stripe connection failed");
    }
  };

  const disconnectStripeHandler = async () => {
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

      await disconnectStripe(tokens.access_token, account_id);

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
      console.error("disconnectStripeHandler error:", err);
      toast.error("Stripe disconnection failed");
    }
  };

  const toggle2FAHandler = async (enabled, otpCode = null, secret = null) => {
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
      console.error("toggle2FAHandler error:", err);
      toast.error("Failed to update 2FA settings");
      return false;
    }
  };

  const monitoring = {
    fetchMonitoringReport: async (tenantId, month = null) => {
      try {
        const res = await getMonitoringReport(tenantId, month);
        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            monitoring_report: res,
          },
        }));
        return res;
      } catch (err) {
        console.error("fetchMonitoringReport error:", err);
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
    exportPdf: async (tenantId, month) => {
      try {
        return await exportMonitoringPdf(tenantId, month);
      } catch (err) {
        console.error("exportMonitoringPdf error:", err);
        return null;
      }
    },
    exportCsv: async (tenantId, month) => {
      try {
        return await exportMonitoringCsv(tenantId, month);
      } catch (err) {
        console.error("exportMonitoringCsv error:", err);
        return null;
      }
    },
  };

  const reportsApi = {
    fetchReports: async (XIOGuardToken, filters = {}) => {
      try {
        const res = await getReports(XIOGuardToken, filters);
        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            reports: res,
          },
        }));
        return res;
      } catch (err) {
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

  useEffect(() => {
    if (pathname.startsWith("/dashboard")) {
      authMeHandler(setUser, router, setIsLoading, fetchProfile).catch(
        (error) => {
          console.error("Auth initialization failed:", error);
          setIsLoading(false);
        }
      );

      // Fetch profile if it's empty
      if (Object.keys(apiCall.account.profile).length === 0) {
        fetchProfile();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  const combinedApiCall = {
    ...apiCall,
    account: {
      ...apiCall.account,
      fetchProfile,
      updateProfile,
      connectStripeHandler,
      disconnectStripeHandler,
      toggle2FAHandler,
    },
    monitoring: {
      ...apiCall.monitoring,
      ...monitoring,
    },
    reports: {
      ...reportsApi,
    },
  };

  const storeObj = {
    user,
    setUser,
    isLoading,
    // combined object available as `apiCall` for read+methods
    apiCall: combinedApiCall,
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
  localStorage.removeItem("tokens");
  localStorage.removeItem("user");
  document.cookie = "isSignin=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  router.push("/signin");
}

async function authMeHandler(setUser, router, setIsLoading, fetchProfile) {
  try {
    const tokens = getTokens();

    if (!tokens?.access_token) {
      clearAuth(router);
      toast.error("Please sign in to continue");
      setIsLoading(false);
      return;
    }

    const authMeResponse = await authMe(tokens.access_token);

    // Check for invalid token error
    if (authMeResponse?.detail === "Invalid authentication token") {
      if (!tokens.refresh_token) {
        clearAuth(router);
        toast.error("Session expired. Please sign in again.");
        setIsLoading(false);
        return;
      }
      await refreshTokenHandler(router, setUser, setIsLoading, fetchProfile);
      return;
    }

    // Check for session expired error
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
      // If response is not what we expect but not an explicit error we handled
      console.error("Unexpected authMe response:", authMeResponse);
      // Optional: decide if we should clear auth here or just log it
    }
  } catch (error) {
    console.error("Authentication error:", error);
    setUser(INITIAL_USER_STATE);
    // Don't clear auth on generic network errors to allow retry
    // toast.error("Authentication failed. Please try again.");
  } finally {
    setIsLoading(false);
  }
}

async function refreshTokenHandler(
  router,
  setUser,
  setIsLoading,
  fetchProfile = null
) {
  try {
    const tokens = getTokens();

    if (!tokens?.refresh_token) {
      clearAuth(router);
      toast.error("Session expired. Please sign in again.");
      setIsLoading(false);
      return;
    }

    const refreshedData = await refreshToken(tokens.refresh_token);

    // Check for session expired error during refresh
    if (
      refreshedData?.status === 401 &&
      refreshedData?.type === "/errors/auth/session_expired"
    ) {
      clearAuth(router);
      toast.error("Session expired. Please sign in again.");
      setIsLoading(false);
      return;
    }

    if (refreshedData?.tokens && refreshedData?.user) {
      localStorage.setItem("tokens", JSON.stringify(refreshedData.tokens));
      // Optionally update user data from refresh response if provided
      // localStorage.setItem("user", JSON.stringify(refreshedData.user));

      // Retry authMe with new token
      // We pass fetchProfile to ensure it runs after successful re-auth
      await authMeHandler(setUser, router, setIsLoading, fetchProfile);
    } else {
      clearAuth(router);
      toast.error("Session expired. Please sign in again.");
      setIsLoading(false);
    }
  } catch (error) {
    console.error("Token refresh failed:", error);
    clearAuth(router);
    toast.error("Session expired. Please sign in again.");
    setIsLoading(false);
  }
}
