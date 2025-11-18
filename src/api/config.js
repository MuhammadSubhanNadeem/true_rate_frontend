const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const API_PREFIX = "/api/v1";

// Helper function to get auth token
const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("authToken");
  }
  return null;
};

// Helper function for API calls
export const apiFetch = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const isFormData = options.body instanceof FormData;
  const config = {
    ...options,
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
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

  return response?.json();
};

export { API_BASE_URL, API_PREFIX };
