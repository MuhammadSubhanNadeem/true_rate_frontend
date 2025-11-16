import { apiFetch } from './config';

// Get transactions list
export const getTransactions = async (filters = {}) => {
  const params = new URLSearchParams({
    merchant_id: filters.merchantId || '',
    brand: filters.brand?.toLowerCase() || '',
    start: filters.start || '',
    end: filters.end || '',
    limit: (filters.limit || 50).toString(),
    offset: (filters.offset || 0).toString(),
  });
  return apiFetch(`/transactions?${params.toString()}`);
};

// Get single transaction
export const getTransaction = async (transactionId) => {
  return apiFetch(`/transactions/${transactionId}`);
};
