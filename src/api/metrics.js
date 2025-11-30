import { apiFetch } from "./config";

// Get metrics
export const getMetrics = async (XIOGuardToken, options = {}) => {
  const params = new URLSearchParams();

  // Required parameters
  if (!options.merchantId) {
    throw new Error("merchant_id is required");
  }
  params.append("merchant_id", options.merchantId);

  // Optional parameters with defaults
  if (options.window) params.append("window", options.window);
  else params.append("window", "rolling_30"); // default

  if (options.dateFrom) params.append("date_from", options.dateFrom);
  if (options.dateTo) params.append("date_to", options.dateTo);

  params.append("include_deltas", (options.includeDeltas !== false).toString());

  if (options.segments) params.append("segments", options.segments);
  else params.append("segments", "brand,funding"); // default

  return apiFetch(`/metrics?${params.toString()}`, {
    headers: {
      "X-IOGuard-Token": XIOGuardToken,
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
