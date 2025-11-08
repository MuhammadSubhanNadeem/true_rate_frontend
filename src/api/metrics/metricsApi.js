import apiClient from "../client";

export async function getMetricsList() {
  return apiClient("/metrics");
}

export async function getMetricsById(id) {
  return apiClient(`/metrics/${id}`);
}

export async function createMetrics(data) {
  return apiClient(`/metrics`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
