import apiClient from "../client";

export async function getTransactionsList() {
  return apiClient("/transactions");
}

export async function getTransactionsById(id) {
  return apiClient(`/transactions/${id}`);
}

export async function createTransactions(data) {
  return apiClient(`/transactions`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
