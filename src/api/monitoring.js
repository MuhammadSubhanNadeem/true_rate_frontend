import { apiFetch } from "./config";

const MONITORING_HEADERS = {
  "x-ioguard-token": "dev-token",
};

// Get monitoring report
export const getMonitoringReport = async (accessToken, month = null) => {
  const query = month ? `?month=${encodeURIComponent(month)}` : "";
  return apiFetch(`/portal/monitoring${query}`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${accessToken}`,
    },
  });
};

// Regenerate monitoring report
export const regenerateReport = async (
  tenantId,
  month = null,
  idempotencyKey = null
) => {
  const headers = {
    ...MONITORING_HEADERS,
    ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
  };
  return apiFetch(`/reports/monitoring/${tenantId}/regenerate`, {
    method: "POST",
    body: JSON.stringify({ month }),
    headers,
  });
};

// Export monitoring PDF
export const exportMonitoringPdf = async (accessToken, month) => {
  if (!month) throw new Error("month is required for PDF export");
  return apiFetch(
    `/portal/monitoring/export.pdf?month=${encodeURIComponent(month)}`,
    {
      headers: {
        ...MONITORING_HEADERS,
        authorization: `Bearer ${accessToken}`,
      },
    }
  );
};

// Export monitoring CSV
export const exportMonitoringCsv = async (accessToken, month) => {
  if (!month) throw new Error("month is required for CSV export");
  return apiFetch(
    `/portal/monitoring/export.csv?month=${encodeURIComponent(month)}`,
    {
      headers: {
        ...MONITORING_HEADERS,
        authorization: `Bearer ${accessToken}`,
      },
    }
  );
};

// Get recent activity
export const getRecentActivity = async (accessToken) => {
  return apiFetch(`/portal/activity`, {
    headers: {
      ...MONITORING_HEADERS,
      authorization: `Bearer ${accessToken}`,
    },
  });
};
