import { apiFetch } from "./config";

// Upload CSV directly
export const uploadCsv = async (file, merchantId, format = "auto") => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("merchant_id", merchantId);
  formData.append("format", format);
  console.log(file, merchantId, format);

  return apiFetch("/ingest/csv", {
    method: "POST",
    body: formData,
    headers: {}, // Let browser set Content-Type for FormData
    // headers: { "Content-Type": "multipart/form-data" }, // Let browser set Content-Type for FormData
  });
};

// Get audit run status
export const getAuditRunStatus = async (jobId) => {
  return apiFetch(`/audit-runs/${jobId}/status`);
};

// Get audit run details
export const getAuditRun = async (jobId) => {
  return apiFetch(`/audit-runs/${jobId}`);
};

// Create wizard session
export const createWizardSession = async (
  merchantId,
  entitlement = "preview"
) => {
  return apiFetch("/wizard/session", {
    method: "POST",
    body: JSON.stringify({ merchant_id: merchantId, entitlement }),
  });
};

// Upload wizard CSV
export const uploadWizardCsv = async (
  sessionId,
  merchantId,
  file,
  processorHint = null
) => {
  const formData = new FormData();
  formData.append("session_id", sessionId);
  formData.append("merchant_id", merchantId);
  formData.append("file", file);
  if (processorHint) formData.append("processor_hint", processorHint);

  return apiFetch("/wizard/ingest/csv", {
    method: "POST",
    body: formData,
    headers: {},
  });
};

// Get wizard ingest status
export const getWizardIngestStatus = async (sessionId, merchantId) => {
  return apiFetch(
    `/wizard/ingest/status/${sessionId}?merchant_id=${merchantId}`
  );
};

// Get wizard history
export const getWizardHistory = async (merchantId, limit = 20) => {
  return apiFetch(`/wizard/history?merchant_id=${merchantId}&limit=${limit}`);
};

// Get wizard history detail
export const getWizardHistoryDetail = async (auditRunId, merchantId) => {
  return apiFetch(`/wizard/history/${auditRunId}?merchant_id=${merchantId}`);
};

// Download wizard artifact
export const downloadWizardArtifact = async (
  auditRunId,
  artifactType,
  merchantId
) => {
  return apiFetch(
    `/wizard/history/${auditRunId}/artifacts/${artifactType}?merchant_id=${merchantId}`,
    { responseType: "blob" }
  );
};
