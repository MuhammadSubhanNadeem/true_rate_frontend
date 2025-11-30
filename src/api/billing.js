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
export const getBillingOverview = async (merchantId, accessToken) => {
  if (!merchantId) {
    throw new Error("merchant_id is required for billing overview");
  }
  const query = `?merchant_id=${encodeURIComponent(merchantId)}`;
  return apiFetch(`/billing/overview${query}`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const getBillingInvoices = async (merchantId, accessToken, params = {}) => {
  if (!merchantId) {
    throw new Error("merchant_id is required for billing invoices");
  }
  const searchParams = new URLSearchParams({
    merchant_id: merchantId,
    ...params,
  });
  const suffix = `?${searchParams.toString()}`;
  return apiFetch(`/billing/invoices${suffix}`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const getBillingInvoiceById = async (access_token, invoiceId) => {
  return apiFetch(`/billing/invoices/${invoiceId}`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${access_token}`,
    },
  });
};

export const getBillingPaymentMethods = async (merchantId, accessToken) => {
  if (!merchantId) {
    throw new Error("merchant_id is required for billing payment methods");
  }
  const query = `?merchant_id=${encodeURIComponent(merchantId)}`;
  return apiFetch(`/billing/payment-methods${query}`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const addBillingPaymentMethod = async (
  merchantId,
  accessToken,
  payload
) => {
  return apiFetch(`/billing/payment-methods`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      ...(payload ?? {}),
      merchant_id: merchantId,
    }),
  });
};

export const deleteBillingPaymentMethod = async (
  merchantId,
  accessToken,
  methodId
) => {
  const query = merchantId
    ? `?merchant_id=${encodeURIComponent(merchantId)}`
    : "";
  return apiFetch(`/billing/payment-methods/${methodId}${query}`, {
    method: "DELETE",
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const setDefaultBillingPaymentMethod = async (
  merchantId,
  accessToken,
  methodId
) => {
  const query = merchantId
    ? `?merchant_id=${encodeURIComponent(merchantId)}`
    : "";
  return apiFetch(`/billing/payment-methods/${methodId}/default${query}`, {
    method: "PUT",
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  });
};

export const pauseMonitoringSubscription = async (access_token) => {
  return apiFetch("/billing/subscription/pause", {
    method: "PUT",
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${access_token}`,
    },
  });
};

export const resumeMonitoringSubscription = async (access_token) => {
  return apiFetch("/billing/subscription/resume", {
    method: "PUT",
    headers: {
      authorization: `Bearer ${access_token}`,
    },
  });
};

export const cancelMonitoringSubscription = async (
  access_token,
  payload = {}
) => {
  return apiFetch("/billing/subscription/cancel", {
    method: "DELETE",
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${access_token}`,
    },
    body: JSON.stringify(payload),
  });
};
