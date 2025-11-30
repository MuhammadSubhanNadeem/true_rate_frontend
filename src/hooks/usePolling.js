import { useEffect, useRef, useCallback } from "react";

/**
 * Custom hook for polling an API endpoint at regular intervals
 *
 * WHY: Many backend operations (report generation, file processing) are async.
 * The backend returns immediately with a job_id/session_id, and we must poll
 * the status endpoint to track progress without blocking the UI.
 *
 * WHAT: This hook manages:
 * - Automatic polling at specified intervals (default: 2 seconds)
 * - Stop conditions based on status values
 * - Cleanup on unmount to prevent memory leaks
 * - Error handling and retry logic
 *
 * @param {Function} pollFn - Async function to call on each poll
 * @param {Object} options - Configuration options
 * @param {number} options.interval - Polling interval in ms (default: 2000)
 * @param {boolean} options.enabled - Whether polling is active
 * @param {Array<string>} options.stopStatuses - Status values that stop polling
 * @param {Function} options.onSuccess - Callback when polling completes successfully
 * @param {Function} options.onError - Callback when polling encounters an error
 */
export function usePolling(pollFn, options = {}) {
  const {
    interval = 2000, // Poll every 2 seconds (recommended by backend team)
    enabled = false,
    stopStatuses = ["completed", "failed", "cancelled", "ready"],
    onSuccess = null,
    onError = null,
  } = options;

  const intervalRef = useRef(null);
  const isPollingRef = useRef(false);

  const stopPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      isPollingRef.current = false;
    }
  }, []);

  const poll = useCallback(async () => {
    // Prevent concurrent polls
    if (isPollingRef.current) return;

    isPollingRef.current = true;

    try {
      // Call the polling function
      const result = await pollFn();

      // Check if we should stop polling based on the result
      // The result should have a 'status' field according to API docs
      if (
        result?.status &&
        stopStatuses.includes(result.status.toLowerCase())
      ) {
        stopPolling();

        // Call success callback if status is 'completed' or 'ready'
        if (
          ["completed", "ready"].includes(result.status.toLowerCase()) &&
          onSuccess
        ) {
          onSuccess(result);
        }

        // Call error callback if status is 'failed' or 'cancelled'
        if (
          ["failed", "cancelled"].includes(result.status.toLowerCase()) &&
          onError
        ) {
          onError(result);
        }
      }
    } catch (error) {
      console.error("Polling error:", error);

      // Don't stop polling on network errors - retry
      // Only stop on explicit API errors (4xx/5xx with proper error response)
      if (error?.status >= 400 && onError) {
        stopPolling();
        onError(error);
      }
    } finally {
      isPollingRef.current = false;
    }
  }, [pollFn, stopStatuses, stopPolling, onSuccess, onError]);

  useEffect(() => {
    if (enabled && !intervalRef.current) {
      // Start polling immediately
      poll();

      // Then poll at regular intervals
      intervalRef.current = setInterval(poll, interval);
    } else if (!enabled && intervalRef.current) {
      stopPolling();
    }

    // Cleanup on unmount
    return () => {
      stopPolling();
    };
  }, [enabled, interval, poll, stopPolling]);

  return { stopPolling };
}
