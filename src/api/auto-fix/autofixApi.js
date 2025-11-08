import apiClient from "../client";

export async function getAutoFixList() {
  return apiClient("/auto-fix");
}

export async function getAutoFixById(id) {
  return apiClient(`/auto-fix/${id}`);
}

export async function createAutoFix(data) {
  return apiClient(`/auto-fix`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
