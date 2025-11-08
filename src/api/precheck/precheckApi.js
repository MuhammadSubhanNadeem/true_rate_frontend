import apiClient from "../client";

export async function getPrecheckList() {
  return apiClient("/precheck");
}

export async function getPrecheckById(id) {
  return apiClient(`/precheck/${id}`);
}

export async function createPrecheck(data) {
  return apiClient(`/precheck`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
