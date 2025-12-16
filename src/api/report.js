import { apiFetch } from "./config";

// Get reports list
export const getReports = async (accessToken, filters = {}) => {
  const params = new URLSearchParams();

  const merchantId = filters.merchant_id ?? filters.merchantId ?? null;
  if (!merchantId) {
    throw new Error("merchant_id is required");
  }
  params.append("merchant_id", merchantId);

  // Optional parameters
  if (filters.type) params.append("type", filters.type);
  if (filters.status) params.append("status", filters.status);
  params.append("limit", (filters.limit || 50).toString());
  params.append("offset", (filters.offset || 0).toString());

  console.log(params.toString(), "params");

  return apiFetch(`/portal/reports?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
};

// Get portal report details
export const getPortalReport = async (reportId, accessToken) => {
  return apiFetch(`/portal/reports/${reportId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
};

// Get full report
export const getReportFull = async (reportId, XIOGuardToken = "") => {
  return apiFetch(`/reports/${reportId}/full`, {
    headers: {
      "X-IOGuard-Token": XIOGuardToken,
    },
  });
};

// Get report status
export const getReportStatus = async (reportId, XIOGuardToken = "") => {
  return apiFetch(`/reports/${reportId}/status`, {
    headers: {
      "X-IOGuard-Token": XIOGuardToken,
    },
  });
};

// Purchase report
export const purchaseReport = async (purchaseData, XIOGuardToken = "") => {
  return apiFetch("/reports/purchase", {
    method: "POST",
    body: JSON.stringify({
      wizard_session_id: purchaseData.wizardSessionId,
      email: purchaseData.email,
      payment_method_id: purchaseData.paymentMethodId,
      license_accepted: purchaseData.licenseAccepted,
      trace_id: purchaseData.traceId,
    }),
    headers: {
      "X-IOGuard-Token": XIOGuardToken,
    },
  });
};

// Export report PDF
export const exportReportPdf = async (reportId, accessToken) => {
  return apiFetch(`/portal/reports/${reportId}/export.pdf`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    responseType: "blob",
  });
};

// Export report CSV
export const exportReportCsv = async (reportId, accessToken) => {
  return apiFetch(`/portal/reports/${reportId}/export.csv`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    responseType: "blob",
  });
};

// Export flagged CSV
export const exportFlaggedCsv = async (reportId, accessToken) => {
  return apiFetch(`/portal/reports/${reportId}/export_flagged.csv`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    responseType: "blob",
  });
};
