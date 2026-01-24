"use client";

/**
 * Upload Page - Restored Original UI
 *
 * Integration logic runs in background:
 * - Wizard session created automatically when needed
 * - Polling happens behind the scenes
 * - User sees original simple UI
 */

import { ConnectionStatus } from "@/components/dashboard/upload-new-scan/connection-status";
import { HeaderSection } from "@/components/dashboard/upload-new-scan/header-section";
import { MonthlyUploadSection } from "@/components/dashboard/upload-new-scan/monthly-upload-section";
import { UploadMethods } from "@/components/dashboard/upload-new-scan/upload-methods";
import { useStore } from "@/hooks/useStore";
import { useEffect, useRef } from "react";

export default function Page() {
  const { apiCall, user } = useStore();
  const monitoringReport = apiCall?.monitoring?.monitoring_report;
  const fetchMonitoringReport = apiCall?.monitoring?.fetchMonitoringReport;
  const hasFetchedRef = useRef(false);

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Dashboard | Upload New Scan";
  }, []);

  // Fetch monitoring data if not available
  useEffect(() => {
    // Check if we have monitoring data or if fetch is already in progress
    if (hasFetchedRef.current) return;
    if (!user?.merchant_id || typeof fetchMonitoringReport !== "function")
      return;

    // If monitoring data doesn't exist, fetch it
    if (!monitoringReport || Object.keys(monitoringReport).length === 0) {
      hasFetchedRef.current = true;
      fetchMonitoringReport(); // Call without month param to get current/default month
    }
  }, [user?.merchant_id, monitoringReport, fetchMonitoringReport]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="w-full mx-auto">
        <HeaderSection />

        {/* Top Row: Upload CSV File + Monthly Upload */}
        <section className="mb-8 sm:mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload CSV File */}
            <UploadMethods />

            {/* Monthly Upload */}
            <MonthlyUploadSection monitoringReport={monitoringReport} />
          </div>
        </section>

        {/* Bottom: Connect Stripe */}
        <section>
          <ConnectionStatus />
        </section>
      </div>
    </div>
  );
}
