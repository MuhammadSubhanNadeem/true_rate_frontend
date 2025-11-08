import apiClient from "../client";

export async function getIngestList() {
  return apiClient("/ingest");
}

export async function getIngestById(id) {
  return apiClient(`/ingest/${id}`);
}

export async function createIngest(data) {
  return apiClient(`/ingest`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
