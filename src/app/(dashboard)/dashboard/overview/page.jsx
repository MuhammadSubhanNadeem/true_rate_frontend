"use client";
import { getMetrics } from "@/api/metrics";
import { getReportFull } from "@/api/report";
import { LatestReport } from "@/components/dashboard/overview/latest-report";
import { MetricCard } from "@/components/dashboard/overview/metric-card";
import { NextUpload } from "@/components/dashboard/overview/next-upload";
import { PerformanceTrend } from "@/components/dashboard/overview/performance-trend";
import { QuickActions } from "@/components/dashboard/overview/quick-actions";
import { RecentActivity } from "@/components/dashboard/overview/recent-activity";
import { useEffect } from "react";
import { useStore } from "@/hooks/useStore";

export default function OverviewPage() {
  const { apiCall, setApiCall } = useStore();
  useEffect(() => {
    const fetchAll = async () => {
      const XIOGuardToken = "482374982374093274";
      const reportId = "482374982374093274";
      try {
        const [metricsData, reportData] = await Promise.all([
          getMetrics(XIOGuardToken),
          getReportFull(reportId),
        ]);
        console.log("Fetched metrics:", metricsData);
        console.log("Fetched report:", reportData);
        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            metrics: metricsData,
            latestReport: reportData,
          },
        }));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchAll();
  }, []);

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
            icon="/dashboard/overview/star.svg"
            label="TrustRate Score"
            value="86"
            trend="+13"
            trendType="positive"
            boxColor="bg-blue-50"
            width={20}
            height={20}
          />
          <MetricCard
            icon="/dashboard/overview/dollar.svg"
            label="Monthly Savings"
            value="$46.2K"
            trend="+122bps"
            trendType="positive"
            boxColor="bg-gray-50"
            width={15}
            height={15}
          />
          <MetricCard
            icon="/dashboard/overview/percent.svg"
            label="Processing Rate"
            value="1.92%"
            trend="+13"
            trendType="positive"
            boxColor="bg-blue-50"
            width={16}
            height={16}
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
            <LatestReport />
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
        <PerformanceTrend />
      </div>
    </main>
  );
}
