import { apiFetch } from './config';

// Get billing overview
export const getBillingOverview = async () => {
  return apiFetch('/account/billing');
};

// Get invoices list
export const getInvoices = async (limit = 50, status = null) => {
  const params = new URLSearchParams({ limit: limit.toString() });
  if (status) params.append('status', status);
  return apiFetch(`/account/invoices?${params.toString()}`);
};

// Get single invoice
export const getInvoice = async (invoiceId) => {
  return apiFetch(`/account/invoices/${invoiceId}`);
};

// Download invoice PDF
export const downloadInvoicePdf = async (invoiceId) => {
  return apiFetch(`/account/invoices/${invoiceId}/pdf`, { responseType: 'blob' });
};

// Get subscription
export const getSubscription = async () => {
  return apiFetch('/account/subscription');
};

// Manage subscription
export const manageSubscription = async (action, planData = null) => {
  return apiFetch(`/account/subscription/${action}`, {
    method: 'POST',
    body: planData ? JSON.stringify(planData) : null,
  });
};
