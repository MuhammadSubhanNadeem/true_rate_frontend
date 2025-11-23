const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const API_PREFIX = "/api/v1";

// Helper function for API calls
export const apiFetch = async (endpoint, options = {}) => {
  const isFormData = options.body instanceof FormData;
  const config = {
    ...options,
    headers: {
      "X-Trace-Id": `trace-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`,
      ...options.headers,
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
    },
  };

  const response = await fetch(
    `${API_BASE_URL}${API_PREFIX}${endpoint}`,
    config
  );

  // Handle blob responses
  if (options?.responseType === "blob") {
    return response.blob();
  }

  if (response.status === 204) {
    return null;
  }

  try {
    return await response.json();
  } catch (error) {
    // If response body is empty or invalid JSON, return null or handle accordingly
    // For 200 OK with empty body, this prevents the crash
    return null;
  }
};

export { API_BASE_URL, API_PREFIX };
