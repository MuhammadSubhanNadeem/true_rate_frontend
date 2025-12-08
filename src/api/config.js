import toast from "react-hot-toast";
import { loader } from "@/lib/loader";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const API_PREFIX = "/api/v1";

// Helper function for API calls with automatic error toast
export const apiFetch = async (endpoint, options = {}) => {
  if (!options.suppressLoader) {
    loader.show();
  }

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

  try {
    const response = await fetch(
      `${API_BASE_URL}${API_PREFIX}${endpoint}`,
      config
    );

    // Handle blob responses
    if (options?.responseType === "blob") {
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        const traceId =
          error?.meta?.trace_id || response.headers.get("X-Trace-Id") || "N/A";
        const errorMessage =
          error?.detail ||
          error?.message ||
          `Request failed with status ${response.status}`;

        // Show error toast
        // for now we will not throw error on it
        // toast.error(`${errorMessage} (Ref: ${traceId})`);
        // throw new Error(errorMessage);
      }
      return response.blob();
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return null;
    }

    // Parse JSON response
    let data;
    try {
      data = await response.json();
    } catch (error) {
      // If response body is empty or invalid JSON
      if (!response.ok) {
        const traceId = response.headers.get("X-Trace-Id") || "N/A";
        // toast.error(
        //   `Request failed with status ${response.status} (Ref: ${traceId})`
        // );
        // throw new Error(`Request failed with status ${response.status}`);
      }
      return null;
    }

    // Check if response is not OK (4xx, 5xx)
    if (!response.ok) {
      // Extract trace_id from response
      const traceId =
        data?.meta?.trace_id || response.headers.get("X-Trace-Id") || "N/A";
      const errorMessage =
        data?.detail ||
        data?.message ||
        data?.error ||
        `Request failed with status ${response.status}`;

      // Show error toast with trace_id unless suppressed
      if (!options.suppressToast) {
        // toast.error(`${errorMessage} (Ref: ${traceId})`);
      }

      // Throw error with trace_id for further handling
      const error = new Error(errorMessage);
      error.status = response.status;
      error.trace_id = traceId;
      error.data = data;
      // throw error;
    }

    // Check for success: false in response envelope
    if (data?.success === false) {
      const traceId = data?.meta?.trace_id || "N/A";
      const errorMessage =
        data?.detail || data?.message || data?.error || "Request failed";

      // Show error toast unless suppressed
      if (!options.suppressToast) {
        // toast.error(`${errorMessage} (Ref: ${traceId})`);
      }

      // Throw error
      const error = new Error(errorMessage);
      error.trace_id = traceId;
      error.data = data;
      // throw error;
    }

    return data;
  } catch (error) {
    // Network errors or other fetch failures
    if (error.name === "TypeError" && error.message.includes("fetch")) {
      if (!options.suppressToast) {
        toast.error("Network error: Unable to connect to server");
      }
      // throw new Error("Network error: Unable to connect to server");
    }

    // Re-throw if already handled
    if (error.trace_id || error.status) {
      throw error;
    }

    // Unknown error
    console.error("API Error:", error);
    if (!options.suppressToast) {
      // toast.error(`An unexpected error occurred: ${error.message}`);
    }
    // throw error;
  } finally {
    if (!options.suppressLoader) {
      loader.hide();
    }
  }
};

export { API_BASE_URL, API_PREFIX };
