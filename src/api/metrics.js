import { apiFetch } from "./config";

// Get metrics
export const getMetrics = async (XIOGuardToken,options = {}) => {
  const params = new URLSearchParams({
    window: options.window || "rolling_30",
    merchant_id: options.merchantId || "",
    date_from: options.dateFrom || "",
    date_to: options.dateTo || "",
    include_deltas: (options.includeDeltas !== false).toString(),
    segments: options.segments || "brand,funding",
  });
  return apiFetch(`/metrics?${params.toString()}`, {
    headers: {
      "X-IOGuard-Token": XIOGuardToken,
      // "X-IOGuard-Token": "",
    },
  });
};

// Get exception prompts
export const getExceptionPrompts = async (
  tenantId,
  status = "open",
  cursor = 0,
  limit = 50
) => {
  const params = new URLSearchParams({
    tenant_id: tenantId,
    status,
    cursor: cursor.toString(),
    limit: limit.toString(),
  });
  return apiFetch(`/exceptions/prompts?${params.toString()}`);
};
