"use client";
import { getMetrics } from "@/api/metrics";
import { getReports, getPortalReport } from "@/api/report";
import { LatestReport } from "@/components/dashboard/overview/latest-report";
import { MetricCard } from "@/components/dashboard/overview/metric-card";
import { NextUpload } from "@/components/dashboard/overview/next-upload";
import { PerformanceTrend } from "@/components/dashboard/overview/performance-trend";
import { QuickActions } from "@/components/dashboard/overview/quick-actions";
import { RecentActivity } from "@/components/dashboard/overview/recent-activity";
import { useEffect, useState } from "react";
import { useStore } from "@/hooks/useStore";
import { loader } from "@/lib/loader";
import toast from "react-hot-toast";

export default function OverviewPage() {
  const { user, apiCall, setApiCall } = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOverviewData = async () => {
      // Wait for user data to be available
      if (!user?.merchant_id) {
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        loader.show();

        const XIOGuardToken = "dev-token";

        // Get access token from localStorage
        let accessToken = null;
        try {
          const tokenData = localStorage.getItem("tokens");
          if (tokenData) {
            const parsed = JSON.parse(tokenData);
            accessToken = parsed.access_token;
          }
        } catch (e) {
          console.error("Error parsing tokens", e);
        }

        console.log("🔑 Access Token:", accessToken ? "Available" : "Missing");
        console.log("🏪 Merchant ID:", user.merchant_id);

        // Fetch metrics and recent reports in parallel
        const [metricsData, reportsData] = await Promise.all([
          getMetrics(XIOGuardToken, {
            window: "rolling_30",
            merchantId: user.merchant_id,
            includeDeltas: true,
          }),
          getReports(accessToken, {
            merchantId: user.merchant_id,
            limit: 1,
            type: "full",
          }),
        ]);

        console.log("📊 Reports Response:", reportsData);

        // Get full details for the latest report if available
        let latestReportMerged = null;
        const reportsList = reportsData?.items || [];

        console.log("📋 Reports List Length:", reportsList.length);
        console.log("📋 First Report:", reportsList[0]);

        if (reportsList.length > 0) {
          const listItem = reportsList[0];
          const latestId = listItem.report_id || listItem.id;

          console.log("🔍 Fetching full report for ID:", latestId);

          // Set initial state with loading flag
          setApiCall((prev) => ({
            ...prev,
            monitoring: {
              ...prev.monitoring,
              metrics: metricsData,
              recentReports: reportsList,
              latestReport: listItem,
              fullReportLoading: true,
            },
          }));

          try {
            const detailRes = await getPortalReport(latestId, accessToken);
            const fullReport = detailRes?.data || detailRes;

            console.log("✅ Full Report Response:", fullReport);

            // Merge: Use score from list item, summary_metrics from full report
            latestReportMerged = {
              ...fullReport,
              score: listItem.score,
              created_at: listItem.created_at || fullReport.created_at,
              month_label: listItem.month_label || fullReport.month_label,
            };

            console.log("🔀 Merged Report:", latestReportMerged);
          } catch (err) {
            console.error("❌ Failed to fetch full report details:", err);
            latestReportMerged = listItem;
            console.log("⚠️ Using list item as fallback:", latestReportMerged);
          }
        } else {
          console.log("⚠️ No reports found in list");
        }

        console.log("📊 Final Metrics:", metricsData);
        console.log("📋 Final Reports List:", reportsList);
        console.log("📄 Final Latest Report:", latestReportMerged);

        // Update global state with final merged data
        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            metrics: metricsData,
            recentReports: reportsList,
            latestReport: latestReportMerged,
            fullReportLoading: false,
          },
        }));
      } catch (error) {
        console.error("Error fetching overview data:", error);
        setError(error.message || "Failed to load dashboard data");
        toast.error("Failed to load dashboard data. Please try again.");
      } finally {
        setIsLoading(false);
        loader.hide();
      }
    };

    fetchOverviewData();
  }, [user?.merchant_id, setApiCall]);

  // Show loading state
  if (isLoading && !apiCall?.monitoring?.metrics) {
    return (
      <main className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="space-y-1 mt-10 md:mt-0">
            <h1 className="text-2xl md:text-3xl font-bold text-black">
              Dashboard Overview
            </h1>
            <p className="text-gray-700">Loading your dashboard...</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-6 shadow-sm animate-pulse"
              >
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // Show error state with retry
  if (error && !apiCall?.monitoring?.metrics) {
    return (
      <main className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="space-y-1 mt-10 md:mt-0">
            <h1 className="text-2xl md:text-3xl font-bold text-black">
              Dashboard Overview
            </h1>
          </div>
          <div className="bg-white rounded-lg p-8 shadow-sm text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </main>
    );
  }

  const metrics = apiCall?.monitoring?.metrics?.data?.metrics || {};
  const recentReports = apiCall?.monitoring?.recentReports || [];
  const latestReport = apiCall?.monitoring?.latestReport || null;
  const fullReportLoading = apiCall?.monitoring?.fullReportLoading || false;

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-1 mt-10 md:mt-0">
          <h1 className="text-2xl md:text-3xl font-bold text-black">
            Dashboard Overview
          </h1>
          <p className="text-gray-700">
            Welcome back! Here's what's happening with your payment processing.
          </p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            icon="/dashboard/overview/dollar.svg"
            label="Total Volume"
            value={
              metrics.total_volume
                ? `$${(metrics.total_volume.amount_usd / 1000).toFixed(1)}K`
                : "$0"
            }
            trend={
              metrics.total_volume?.delta_prev_period
                ? `${metrics.total_volume.delta_prev_period > 0 ? "+" : ""
                }${metrics.total_volume.delta_prev_period.toFixed(1)}%`
                : "N/A"
            }
            trendType={
              metrics.total_volume?.delta_prev_period > 0
                ? "positive"
                : "negative"
            }
            boxColor="bg-gray-50"
            width={15}
            height={15}
          />
          <MetricCard
            icon="/dashboard/overview/percent.svg"
            label="Processing Rate"
            value={
              metrics.effective_rate
                ? `${metrics.effective_rate.rate_percent.toFixed(2)}%`
                : "0%"
            }
            trend={
              metrics.effective_rate?.delta_prev_period
                ? `${metrics.effective_rate.delta_prev_period > 0 ? "+" : ""
                }${metrics.effective_rate.delta_prev_period.toFixed(0)}bps`
                : "N/A"
            }
            trendType={
              metrics.effective_rate?.delta_prev_period < 0
                ? "positive"
                : "negative"
            }
            boxColor="bg-blue-50"
            width={16}
            height={16}
          />
          <MetricCard
            icon="/dashboard/overview/star.svg"
            label="Transaction Count"
            value={
              metrics.transaction_count
                ? metrics.transaction_count.count.toLocaleString()
                : "0"
            }
            trend={
              metrics.transaction_count?.delta_prev_period
                ? `${metrics.transaction_count.delta_prev_period > 0 ? "+" : ""
                }${metrics.transaction_count.delta_prev_period.toFixed(1)}%`
                : "N/A"
            }
            trendType={
              metrics.transaction_count?.delta_prev_period > 0
                ? "positive"
                : "negative"
            }
            boxColor="bg-blue-50"
            width={20}
            height={20}
          />
          <MetricCard
            icon="/dashboard/overview/heart.svg"
            label="Health Score"
            value="86"
            trend="+13"
            trendType="positive"
            boxColor="bg-accent/10"
            width={18}
            height={18}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="xl:col-span-3 space-y-6">
            <LatestReport report={latestReport} isLoading={fullReportLoading} />
          </div>

          {/* Middle Column (QuickActions + NextUpload side by side) */}
          <div className="xl:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <QuickActions />
              <NextUpload />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <RecentActivity />
          </div>
        </div>

        {/* Performance Trend */}
        <PerformanceTrend metricsData={metrics} />
      </div>
    </main>
  );
}
