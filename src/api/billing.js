import { apiFetch } from "./config";

const MONITORING_HEADERS = {
  "x-ioguard-token": "dev-token",
};
// Get billing overview
export const getAccountBilling = async () => {
  return apiFetch("/account/billing");
};

// Get invoices list
export const getInvoices = async (limit = 50, status = null) => {
  const params = new URLSearchParams({ limit: limit.toString() });
  if (status) params.append("status", status);
  return apiFetch(`/account/invoices?${params.toString()}`);
};

// Get single invoice
export const getInvoice = async (invoiceId) => {
  return apiFetch(`/account/invoices/${invoiceId}`);
};

// Download invoice PDF
export const downloadInvoicePdf = async (invoiceId) => {
  return apiFetch(`/account/invoices/${invoiceId}/pdf`, {
    responseType: "blob",
  });
};

// Get subscription
export const getSubscription = async () => {
  return apiFetch("/account/subscription");
};

// Manage subscription
export const manageSubscription = async (action, planData = null) => {
  return apiFetch(`/account/subscription/${action}`, {
    method: "POST",
    body: planData ? JSON.stringify(planData) : null,
  });
};

// Billing APIs
export const getBillingOverview = async (accessToken) => {
  return apiFetch(`/portal/billing/overview`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const getBillingInvoices = async (accessToken, params = {}) => {
  const searchParams = new URLSearchParams(params);
  const suffix = `?${searchParams.toString()}`;
  return apiFetch(`/portal/billing/invoices${suffix}`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const getBillingInvoiceById = async (access_token, invoiceId) => {
  return apiFetch(`/portal/billing/invoices/${invoiceId}`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${access_token}`,
    },
  });
};

export const getBillingPaymentMethods = async (accessToken) => {
  return apiFetch(`/portal/billing/payment-methods`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const addBillingPaymentMethod = async (accessToken, payload) => {
  return apiFetch(`/portal/billing/payment-methods`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload ?? {}),
  });
};

export const deleteBillingPaymentMethod = async (accessToken, methodId) => {
  return apiFetch(`/portal/billing/payment-methods/${methodId}`, {
    method: "DELETE",
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const setDefaultBillingPaymentMethod = async (accessToken, methodId) => {
  return apiFetch(`/portal/billing/payment-methods/${methodId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ make_default: true }),
  });
};

export const getPortalSubscription = async (accessToken) => {
  return apiFetch("/portal/subscription", {
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const pauseMonitoringSubscription = async (access_token) => {
  return apiFetch("/portal/subscription/pause", {
    method: "POST",
    headers: {
      authorization: `Bearer ${access_token}`,
    },
  });
};

export const resumeMonitoringSubscription = async (access_token) => {
  return apiFetch("/portal/subscription/resume", {
    method: "POST",
    headers: {
      authorization: `Bearer ${access_token}`,
    },
  });
};

export const cancelMonitoringSubscription = async (access_token) => {
  return apiFetch("/portal/subscription/cancel", {
    method: "POST",
    headers: {
      authorization: `Bearer ${access_token}`,
    },
  });
};

export const changeSubscriptionPlan = async (access_token, newPlan) => {
  return apiFetch("/portal/subscription/change-plan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${access_token}`,
    },
    body: JSON.stringify({ new_plan: newPlan }),
  });
};

export const createPortalSubscription = async (accessToken, payload) => {
  return apiFetch("/portal/subscription", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload),
  });
};

export const getPortalPlans = async (accessToken) => {
  return apiFetch("/portal/plans", {
    method: "GET",
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  });
};
