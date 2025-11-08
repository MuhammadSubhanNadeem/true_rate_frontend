import apiClient from "../client";

export async function getParseList() {
  return apiClient("/parse");
}

export async function getParseById(id) {
  return apiClient(`/parse/${id}`);
}

export async function createParse(data) {
  return apiClient(`/parse`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
