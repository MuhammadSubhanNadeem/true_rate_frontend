import apiClient from "../client";

export async function getWizardList() {
  return apiClient("/wizard");
}

export async function getWizardById(id) {
  return apiClient(`/wizard/${id}`);
}

export async function createWizard(data) {
  return apiClient(`/wizard`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
