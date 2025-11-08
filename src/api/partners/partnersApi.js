import apiClient from "../client";

export async function getPartnersList() {
  return apiClient("/partners");
}

export async function getPartnersById(id) {
  return apiClient(`/partners/${id}`);
}

export async function createPartners(data) {
  return apiClient(`/partners`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
