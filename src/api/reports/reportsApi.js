import apiClient from "../client";

export async function getReportsList() {
  return apiClient("/reports");
}

export async function getReportsById(id) {
  return apiClient(`/reports/${id}`);
}

export async function createReports(data) {
  return apiClient(`/reports`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
