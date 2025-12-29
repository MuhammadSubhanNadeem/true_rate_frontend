import { apiFetch, API_BASE_URL, API_PREFIX } from "./config";

// Upload CSV directly
// Upload CSV directly
export const uploadCsv = async (
  file,
  merchantId,
  format = "auto",
  onProgress
) => {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("merchant_id", merchantId);
    formData.append("format", format);
    // console.log(file, merchantId, format);

    const xhr = new XMLHttpRequest();
    const url = `${API_BASE_URL}${API_PREFIX}/ingest/csv`;

    xhr.open("POST", url);

    // Add headers from config logic (except Content-Type for FormData)
    xhr.setRequestHeader(
      "X-Trace-Id",
      `trace-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    );
    // Add auth token if available (assuming it's stored in localStorage like in mainStore)
    try {
      const tokens = localStorage.getItem("tokens");
      if (tokens) {
        const parsed = JSON.parse(tokens);
        if (parsed?.access_token) {
          xhr.setRequestHeader(
            "Authorization",
            `Bearer ${parsed.access_token}`
          );
        }
      }
    } catch (e) {
      console.error("Error getting token for upload", e);
    }

    if (onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentComplete = Math.round(
            (event.loaded / event.total) * 100
          );
          onProgress(percentComplete);
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status === 204) {
        resolve(null);
        return;
      }
      try {
        const response = JSON.parse(xhr.responseText);
        resolve(response);
      } catch (e) {
        // If response is not JSON or empty
        resolve(null);
      }
    };

    xhr.onerror = () => {
      reject(new Error("Network error during upload"));
    };

    xhr.send(formData);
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
export const getWizardHistory = async (merchantId, limit = 3, offset = 0) => {
  return apiFetch(
    `/wizard/history?merchant_id=${merchantId}&limit=${limit}&offset=${offset}`
  );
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
