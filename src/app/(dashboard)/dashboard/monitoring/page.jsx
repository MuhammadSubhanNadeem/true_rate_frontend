"use client"
import { useState } from "react"
import ControlsBar from "@/components/dashboard/monitoring/controls-bar"
import HeaderSection from "@/components/dashboard/monitoring/header-section"
import MetricsGrid from "@/components/dashboard/monitoring/metrics-grid"
import ReportSection from "@/components/dashboard/monitoring/report-section"
import SavingsCategory from "@/components/dashboard/monitoring/savings-category"
import TrendChart from "@/components/dashboard/monitoring/trend-chart"
import UploadSection from "@/components/dashboard/monitoring/upload-section"

export default function MonitoringDashboard() {
  const [selectedMonth, setSelectedMonth] = useState("Oct 2025")

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="max-w-7xl mx-auto">
        <HeaderSection />
        <ControlsBar selectedMonth={selectedMonth} setSelectedMonth={setSelectedMonth} />
        <MetricsGrid />
        <SavingsCategory />
        <TrendChart />
        <ReportSection />
        <UploadSection />
      </div>
    </div>
  )
}
