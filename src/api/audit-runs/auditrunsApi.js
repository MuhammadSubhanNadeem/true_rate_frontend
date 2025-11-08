import apiClient from "../client";

export async function getAuditRunsList() {
  return apiClient("/audit-runs");
}

export async function getAuditRunsById(id) {
  return apiClient(`/audit-runs/${id}`);
}

export async function createAuditRuns(data) {
  return apiClient(`/audit-runs`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
