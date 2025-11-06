"use client";

import { BaselineMetrics } from "@/components/dashboard/report/baseline-metrics";
import { ComplianceSummary } from "@/components/dashboard/report/compliance-summary";
import { DownloadsActions } from "@/components/dashboard/report/downloads-actions";
import { HeaderMetrics } from "@/components/dashboard/report/header-metrics";
import { IssuesDetected } from "@/components/dashboard/report/issues-detected";
import { MonitoringOffer } from "@/components/dashboard/report/monitoring-offer";

export default function ViewReport() {
  const issues = [
    {
      category: "Missing AVG Data",
      issueCode: "R1",
      affectedTests: "1,247",
      percentage: "15%",
      annualImpact: "$42,000",
      ns: "8",
      severity: "High",
    },
    {
      category: "Invalid Format",
      issueCode: "R2",
      affectedTests: "892",
      percentage: "10%",
      annualImpact: "$28,500",
      ns: "5",
      severity: "Medium",
    },
    {
      category: "Duplicate Records",
      issueCode: "R3",
      affectedTests: "345",
      percentage: "4%",
      annualImpact: "$12,000",
      ns: "2",
      severity: "Low",
    },
  ];

  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8 w-full mt-10 md:mt-0">
      {/* Header Section */}
      <HeaderMetrics />
      <hr className="w-full h-[2px] bg-gray-200 my-5"/>
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Issues Detected */}
        <div className="lg:col-span-2">
          <IssuesDetected issues={issues} />
        </div>

        {/* Right Column - Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <ComplianceSummary />
          <BaselineMetrics />
          <MonitoringOffer />
          <DownloadsActions />
        </div>
      </div>
    </div>
  );
}
