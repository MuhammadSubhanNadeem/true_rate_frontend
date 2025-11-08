import apiClient from "../client";

export async function getMerchantsList() {
  return apiClient("/merchants");
}

export async function getMerchantsById(id) {
  return apiClient(`/merchants/${id}`);
}

export async function createMerchants(data) {
  return apiClient(`/merchants`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
