import { apiFetch } from './config';

// Get monitoring report
export const getMonitoringReport = async (tenantId, month = null) => {
  const params = month ? `?month=${month}` : '';
  return apiFetch(`/reports/monitoring/${tenantId}${params}`);
};

// Regenerate monitoring report
export const regenerateReport = async (tenantId, month = null, idempotencyKey = null) => {
  const headers = idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {};
  return apiFetch(`/reports/monitoring/${tenantId}/regenerate`, {
    method: 'POST',
    body: JSON.stringify({ month }),
    headers,
  });
};

// Export monitoring PDF
export const exportMonitoringPdf = async (tenantId, month) => {
  return apiFetch(`/reports/monitoring/${tenantId}/export.pdf?month=${month}`);
};

// Export monitoring CSV
export const exportMonitoringCsv = async (tenantId, month) => {
  return apiFetch(`/reports/monitoring/${tenantId}/export.csv?month=${month}`);
};
