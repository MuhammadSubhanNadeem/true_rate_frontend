"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";

import { BaselineMetrics } from "@/components/dashboard/report/baseline-metrics";
import { ComplianceSummary } from "@/components/dashboard/report/compliance-summary";
import { DownloadsActions } from "@/components/dashboard/report/downloads-actions";
import { HeaderMetrics } from "@/components/dashboard/report/header-metrics";
import { IssuesDetected } from "@/components/dashboard/report/issues-detected";
import { MonitoringOffer } from "@/components/dashboard/report/monitoring-offer";
import {
  getPortalReport,
  exportReportPdf,
  exportReportCsv,
  exportFlaggedCsv,
} from "@/api/report";
import { useStore } from "@/hooks/useStore";

export default function ViewReport() {
  const params = useParams();
  const reportId = params.report_id;
  const { user } = useStore();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!reportId) return;

    const fetchReport = async () => {
      try {
        const tokenData = localStorage.getItem("tokens");
        const accessToken = tokenData ? JSON.parse(tokenData)?.access_token?.trim() : null;

        if (!accessToken) {
          toast.error("Not authenticated");
          setLoading(false);
          return;
        }

        const res = await getPortalReport(reportId, accessToken);

        if (res && !res.error) {
          const data = res.data || res;
          setReport(data);
        } else {
          console.error("fetchReport error", res);
          toast.error("Failed to load report");
        }
      } catch (e) {
        console.error(e);
        toast.error("Error loading report");
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [reportId]);

  const handleDownload = async (type) => {
    try {
      // Get access token from localStorage
      const tokenData = localStorage.getItem("tokens");
      const accessToken = tokenData ? JSON.parse(tokenData)?.access_token?.trim() : null;

      if (!accessToken) {
        toast.error("Not authenticated");
        return;
      }

      let res;
      if (type === "pdf") res = await exportReportPdf(reportId, accessToken);
      else if (type === "csv") res = await exportReportCsv(reportId, accessToken);
      else if (type === "flagged") res = await exportFlaggedCsv(reportId, accessToken);

      if (res instanceof Blob) {
        const url = window.URL.createObjectURL(res);
        const a = document.createElement("a");
        a.href = url;
        a.download = `report-${reportId}-${type}.${type === "pdf" ? "pdf" : "csv"}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success("Download started");
      } else {
        toast.error("Download failed");
      }
    } catch (e) {
      console.error(e);
      toast.error("Download error");
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (!report) return <div className="p-8">Report not found</div>;

  // Helper function to format date range
  const formatDateRange = (window) => {
    if (!window?.from || !window?.to) return "--";

    const fromDate = new Date(window.from);
    const toDate = new Date(window.to);

    const fromFormatted = fromDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });

    const toFormatted = toDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });

    return `${fromFormatted} - ${toFormatted}`;
  };

  const headerData = {
    score: report.summary_metrics.optimization_score,
    savingsUSD: report.summary_metrics.total_savings_usd,
    savingsBps: report.summary_metrics.total_savings_bps,
    transactions: report.summary_metrics.transactions_analyzed,
    dateRange: formatDateRange(report.summary_metrics.window),
  };

  const findings = (report.full_payload_json?.findings || []).map(f => ({
    category: f.category,
    issueCode: f.issue_code,
    affectedTests: f.affected_txns,
    percentage: f.percentage,
    annualImpact: f.annual_impact,
    bps: f.bps,
    severity: f.severity
  }));

  const complianceData = report.summary_metrics?.level3_guardrails?.cedp_eligibility;

  const baselineData = {
    effectiveRate: report.summary_metrics?.effective_rate_bps,
    monthlyVolume: report.summary_metrics?.monthly_volume_usd,
    breakdown: report.summary_metrics?.by_card_type || report.summary_metrics?.breakdown,
    calculationPeriod: report.period_label
  };
  const monitoringOfferData = report.monitoring_offer ?? {};

  const downloadsData = {
    fullPdf: report.exports?.full_pdf,
    fullCsv: report.exports?.full_csv,
    flaggedCsv: report.exports?.flagged_csv,
    expiresAt: report.exports?.expires_at
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8 w-full mt-10 md:mt-0">
      <HeaderMetrics data={headerData} reportId={reportId} onDownload={handleDownload} />
      <hr className="w-full h-[2px] bg-gray-200 my-5" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <IssuesDetected issues={findings} />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <ComplianceSummary data={complianceData} />
          <BaselineMetrics data={baselineData} />
          <MonitoringOffer data={monitoringOfferData} />
          <DownloadsActions data={downloadsData} onDownload={handleDownload} />
        </div>
      </div>
    </div>
  );
}
