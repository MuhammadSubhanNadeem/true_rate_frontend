"use client";

/**
 * Upload Methods Component
 *
 * INTEGRATION LOGIC:
 * - Wizard session created automatically in background when user uploads
 * - Polling happens behind the scenes
 * - User sees original simple UI
 * - On completion, redirects to /dashboard/monitoring
 */

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/hooks/useStore";
import { usePolling } from "@/hooks/usePolling";
import toast from "react-hot-toast";
import { UploadOptionCard } from "./upload-option-card";
import { FileUploadArea } from "./file-upload-area";
import Image from "next/image";

export function UploadMethods() {
  const router = useRouter();
  const { user, apiCall } = useStore();
  const fileInputRef = useRef(null); // Add ref for file input
  const uploadLockRef = useRef(false);

  // Upload state
  const [file, setFile] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [jobId, setJobId] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingStatus, setProcessingStatus] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [canPoll, setCanPoll] = useState(false);

  /**
   * Handle CSV Upload
   *
   * WHAT: Automatically creates wizard session in background, then uploads file
   * WHY: User doesn't need to know about wizard - it just works
   * HOW:
   * 1. Create wizard session silently
   * 2. Upload CSV with session_id
   * 3. Start polling for status
   * 4. Redirect to monitoring on completion
   */
  const handleUpload = async (uploadedFile, onProgress) => {
    if (!uploadedFile || !user?.merchant_id) {
      toast.error("Missing file or merchant ID");
      return;
    }

    if (uploadLockRef.current || isUploading) {
      toast.error("Upload already in progress");
      return;
    }

    uploadLockRef.current = true;
    setSessionId(null);
    setProcessingStatus(null);
    setCanPoll(false);
    setFile(uploadedFile);
    setIsUploading(true);
    setUploadProgress(0);

    try {
      // STEP 1: Create wizard session in background (user doesn't see this)
      // ENDPOINT: POST /api/v1/wizard/session
      const sessionResult = await apiCall.upload.createWizardSession(
        user.merchant_id,
        "preview"
      );

      if (!sessionResult?.sessionId) {
        setIsUploading(false);
        setFile(null);
        uploadLockRef.current = false;
        setCanPoll(false);
        return;
      }

      setSessionId(sessionResult.sessionId);

      // STEP 2: Upload file with session
      // ENDPOINT: POST /api/v1/wizard/ingest/csv
      const uploadResult = await apiCall.upload.uploadWizardCsv(
        sessionResult.sessionId,
        user.merchant_id,
        uploadedFile,
        null
      );

      if (uploadResult) {
        setProcessingStatus("processing");
        setCanPoll(true);
      } else {
        setIsUploading(false);
        setFile(null);
        uploadLockRef.current = false;
        setCanPoll(false);
      }
    } catch (error) {
      console.error("Upload error:", error);
      setIsUploading(false);
      setFile(null);
      uploadLockRef.current = false;
      setCanPoll(false);
    }
  };

  /**
   * Background Polling for Upload Status
   *
   * ENDPOINT: GET /api/v1/wizard/ingest/status/{session_id}
   *
   * WHY: Track processing progress without blocking UI
   * HOW: Poll every 2 seconds, update progress bar, redirect on completion
   */
  usePolling(
    async () => {
      if (!sessionId || !user?.merchant_id) return null;

      // ENDPOINT: GET /api/v1/wizard/ingest/status/{session_id}
      const statusData = await apiCall.upload.getWizardStatus(
        sessionId,
        user.merchant_id
      );

      if (statusData) {
        setProcessingStatus(statusData.status);

        // Update progress if available
        if (statusData.progress !== undefined) {
          setUploadProgress(statusData.progress);
        }
      }

      return statusData;
    },
    {
      interval: 2000, // Poll every 2 seconds
      enabled: !!sessionId && isUploading && canPoll,
      stopStatuses: ["completed", "failed", "cancelled", "ready"],
      onSuccess: (result) => {
        // console.log("Upload completed:", result);
        setIsUploading(false);
        uploadLockRef.current = false;
        setSessionId(null);
        setProcessingStatus(null);
        setFile(null);
        setCanPoll(false);
        toast.success("Processing complete! Redirecting to dashboard...");

        // NAVIGATION: Redirect to monitoring dashboard
        setTimeout(() => {
          router.push("/dashboard/reports");
        }, 1500);
      },
      onError: (error) => {
        console.error("Upload failed:", error);
        setIsUploading(false);
        uploadLockRef.current = false;
        setSessionId(null);
        setProcessingStatus(null);
        setFile(null);
        setCanPoll(false);

        // Extract trace_id for support
        const traceId = error?.meta?.trace_id || "N/A";
        toast.error(`Processing failed (Ref: ${traceId})`);
      },
    }
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Connect/Disconnect Stripe - Check connection status */}
      {apiCall?.account?.stripe_connection &&
      apiCall?.account?.stripe_connection?.connected ? (
        // Stripe is connected - show disconnect option
        <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="w-11 h-11 flex items-center justify-center mb-5 bg-green-500/15 rounded-md">
                <Image
                  src={"/dashboard/upload/chain.svg"}
                  width={18}
                  height={18}
                  alt="Stripe Icon"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">
                Stripe Connected
              </h3>
              <p className="text-sm sm:text-base text-gray-700 mb-2">
                ✓ Account:{" "}
                {apiCall.account.stripe_connection.account_id?.substring(0, 15)}
                ...
              </p>
              <p className="text-xs text-gray-500 mb-6">
                Last synced:{" "}
                {apiCall.account.stripe_connection.last_synced_at
                  ? new Date(
                      apiCall.account.stripe_connection.last_synced_at
                    ).toLocaleDateString()
                  : "Recently"}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              if (apiCall?.account?.disconnectStripeHandler) {
                apiCall.account.disconnectStripeHandler();
              }
            }}
            className="w-full h-12 text-red-500 font-bold border-2 border-red-500 rounded-md hover:bg-red-500/10 transition-colors duration-150 cursor-pointer"
          >
            Disconnect Stripe
          </button>
        </div>
      ) : (
        // Stripe not connected - show connect option
        <UploadOptionCard
          icon="/dashboard/upload/chain.svg"
          title="Connect Stripe (Recommended)"
          description="Automatic analysis in 60 seconds"
          actionLabel="Connect Stripe Account"
          action={() => {
            if (apiCall?.account?.connectStripeHandler) {
              apiCall.account.connectStripeHandler();
            } else {
              // console.log("Connect Stripe");
            }
          }}
        />
      )}

      {/* Upload CSV - Original UI with integrated logic */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="w-11 h-11 flex items-center justify-center mb-5 bg-blue-500/15 rounded-md">
              <Image
                src={"/dashboard/upload/csv.svg"}
                width={18}
                height={18}
                alt="Upload Icon"
              />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">
              Upload CSV File
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-6">
              Works with any processor
            </p>
          </div>
        </div>

        <FileUploadArea
          ref={fileInputRef}
          title="Choose File or drag & drop"
          subtitle=""
          setFile={setFile}
          uploadCsvApiHandler={handleUpload}
        />

        <p className="text-xs sm:text-sm text-gray-700 mt-4">
          Supports .csv, max size 10MB
        </p>
      </div>
    </div>
  );
}
