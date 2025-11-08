import apiClient from "../client";

export async function getExceptionsList() {
  return apiClient("/exceptions");
}

export async function getExceptionsById(id) {
  return apiClient(`/exceptions/${id}`);
}

export async function createExceptions(data) {
  return apiClient(`/exceptions`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
