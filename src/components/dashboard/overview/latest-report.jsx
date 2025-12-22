"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { exportReportPdf } from "@/api/report";
import toast from "react-hot-toast";

export function LatestReport({ report, isLoading }) {
  const router = useRouter();

  // Date Logic
  const monthLabel = report?.month_label
    ? report.month_label
    : report?.created_at
    ? new Date(report.created_at).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "--";

  // Score Logic - Use score from list item (already merged in page.jsx)
  const score = report?.score ?? 0;

  // Savings Logic - Use summary_metrics from full report
  const estSavingsVal = report?.summary_metrics?.estimated_annual_savings_usd;
  const estSavings =
    estSavingsVal != null
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(estSavingsVal)
      : "$0";

  // Verified Savings Logic
  const totalSavingsUsd = report?.summary_metrics?.total_savings_usd;

  let verifiedSavingsVal = 0;
  if (totalSavingsUsd != null) {
    verifiedSavingsVal = Number(totalSavingsUsd) / 12;
    if (verifiedSavingsVal < 0) verifiedSavingsVal = 0;
  }

  const verifiedSavings = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(verifiedSavingsVal);

  const handleDownload = async () => {
    // Determine report ID
    const reportId = report?.report_id || report?.id;
    if (!reportId) {
      toast.error("No report available to download");
      return;
    }

    try {
      // Get access token from localStorage
      let accessToken = null;
      const tokenData = localStorage.getItem("tokens");
      if (tokenData) {
        const parsed = JSON.parse(tokenData);
        accessToken = parsed.access_token;
      }

      if (!accessToken) {
        toast.error("Authentication required");
        return;
      }

      const blob = await exportReportPdf(reportId, accessToken);

      if (!blob) {
        toast.error("Failed to download PDF");
        return;
      }

      // Create download link
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `report-${reportId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);

      // We are not showing toast success here because browser handles download feedback
    } catch (error) {
      console.error("Download failed", error);
      toast.error("Failed to download report");
    }
  };

  return (
    <div className="w-full bg-card rounded-lg p-6 border border-border h-fit">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
        <h2 className="text-lg sm:text-xl font-bold text-black">
          Latest Report
        </h2>
        <span className="text-xs sm:text-sm text-gray-700">{monthLabel}</span>
      </div>

      {/* Responsive Wrapper */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Section */}
        <div className="flex flex-col w-full gap-5">
          {/* Report Item */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-gray-700 text-sm sm:text-base">
              TrustRate Score
            </p>
            <p className="text-lg sm:text-xl font-bold text-black flex items-center gap-4">
              <span className="relative w-20 h-2 rounded-2xl bg-accent/20 inline-block overflow-hidden">
                <span
                  className="absolute left-0 bg-accent h-full rounded-2xl"
                  style={{ width: `${Math.min(score, 100)}%` }}
                ></span>
              </span>
              <span>{score}/100</span>
            </p>
          </div>

          {/* Savings Item */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-gray-700 text-sm sm:text-base">
              Estimated Annual Savings
            </p>
            {isLoading ? (
              <div className="h-7 w-24 bg-gray-200 rounded animate-pulse"></div>
            ) : (
              <p className="text-lg sm:text-xl font-bold text-black">
                {estSavings}
              </p>
            )}
          </div>

          {/* Monthly Verified Savings */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-gray-700 text-sm sm:text-base">
              Monthly Verified Savings
            </p>
            <p className="text-lg sm:text-xl font-bold text-accent">
              {verifiedSavings}
            </p>
          </div>

          {/* Buttons */}
          <div className="w-full flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 mt-2">
            <Button
              onClick={() => {
                if (report?.report_id || report?.id) {
                  router.push(
                    `/dashboard/report/${report?.report_id || report?.id}`
                  );
                } else {
                  toast.error("Report details unavailable");
                }
              }}
              className="flex-1 min-w-[200px] h-10 bg-accent hover:bg-accent/95 text-white font-semibold"
            >
              View Full Report
            </Button>

            <button
              onClick={handleDownload}
              className="w-10 h-10 border border-border flex items-center justify-center rounded-sm hover:bg-gray-100 cursor-pointer"
              type="button"
              aria-label="Download Report PDF"
            >
              <svg className="w-5 h-5 fill-gray-700" viewBox="0 -960 960 960">
                <path d="M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm sm:text-base font-medium text-black">
              Top Optimization Opportunities
            </span>
          </div>

          {/* Items - Static as requested */}
          <div className="space-y-2.5">
            <div className="py-2 px-4 bg-gray-100 flex items-center justify-between rounded-md">
              <p className="flex gap-3 items-center text-sm text-gray-700">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span>Level 2/3 Data</span>
              </p>
              <p className="text-black font-semibold">$21,000/mo</p>
            </div>

            <div className="py-2 px-4 bg-gray-100 flex items-center justify-between rounded-md">
              <p className="flex gap-3 items-center text-sm text-gray-700">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>Capture Timing</span>
              </p>
              <p className="text-black font-semibold">$13,000/mo</p>
            </div>

            <div className="py-2 px-4 bg-gray-100 flex items-center justify-between rounded-md">
              <p className="flex gap-3 items-center text-sm text-gray-700">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span>API/COP Validation</span>
              </p>
              <p className="text-black font-semibold">$10,000/mo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
