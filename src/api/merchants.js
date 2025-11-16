import { apiFetch } from './config';

// Create merchant
export const createMerchant = async (merchantData) => {
  return apiFetch('/merchants', {
    method: 'POST',
    body: JSON.stringify(merchantData),
  });
};

// Get merchant
export const getMerchant = async (merchantId) => {
  return apiFetch(`/merchants/${merchantId}`);
};

