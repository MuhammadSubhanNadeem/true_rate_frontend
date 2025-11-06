"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, ChevronLeft, ChevronRight } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import Image from "next/image";
import CustomPagination from "@/components/dashboard/reports/customPagination";
import { useRouter } from "next/navigation";

export default function MyReports() {
  const [activeTab, setActiveTab] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [currentPage, setCurrentPage] = useState(1);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateToggle, setDateToggle] = useState("from"); // Toggle between "from" and "to"
  const calendarRef = useRef(null);
  const router = useRouter();
  const formatDate = (date) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US");
  };

  const handleDateSelect = (date) => {
    if (dateToggle === "from") {
      setFromDate(date);
      setDateToggle("to");
    } else if (dateToggle === "to") {
      setToDate(date);
      setDateToggle("from");
    }
    setShowCalendar(false); // Auto-close calendar after date selection
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
    };

    if (showCalendar) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showCalendar]);

  const reports = [
    {
      id: 1,
      month: "September 2024",
      score: 73,
      savings: "$80K–$140K/year",
      status: "$1,500 paid",
      statusColor: "bg-yellow-100 text-yellow-700",
      actions: ["View Report", "Download PDF"],
    },
    {
      id: 2,
      month: "August 2024",
      score: 68,
      savings: "$95K–$160K/year",
      status: "Preview Only",
      statusColor: "bg-yellow-100 text-yellow-700",
      actions: ["Purchase Report - $1,500"],
    },
    {
      id: 3,
      month: "July 2024",
      score: 85,
      savings: "$45K–$75K/year",
      status: "$1,500 paid",
      statusColor: "bg-yellow-100 text-yellow-700",
      badge: "Already Optimized",
      actions: ["View Report", "Download PDF"],
    },
  ];

  const tabs = [
    { id: "all", label: "All Reports" },
    { id: "full", label: "Full Reports Only" },
    { id: "preview", label: "Preview Only" },
    { id: "monitoring", label: "Monitoring Reports" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full mt-0">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            My Reports
          </h1>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="relative flex items-center gap-2" ref={calendarRef}>
              <button
                onClick={() => setShowCalendar(!showCalendar)}
                className="px-3 py-2 cursor-pointer border border-gray-300 rounded-lg text-sm text-gray-600 bg-white hover:border-gray-400 w-full sm:w-auto"
              >
                Sort by Date
              </button>

              {/* Calendar Dropdown */}
              {showCalendar && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-50 p-4">
                  <div className="mb-3 text-sm font-medium text-gray-700">
                    {dateToggle === "from"
                      ? "Select From Date"
                      : "Select To Date"}
                  </div>
                  <Calendar
                    mode="single"
                    selected={dateToggle === "from" ? fromDate : toDate}
                    onSelect={handleDateSelect}
                    className="rounded-md border-0 text-gray-700"
                  />
                </div>
              )}
            </div>
            <button className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-md cursor-pointer flex items-center gap-2 text-sm w-full sm:w-auto justify-center">
              <svg className="w-3 h-3 fill-white" viewBox="0 0 16 16">
                <path
                  d="M9 3.41484V10.9992C9 11.5523 8.55313 11.9992 8 11.9992C7.44688 11.9992 7 11.5523 7 10.9992V3.41484L4.70625 5.70859C4.31563 6.09922 3.68125 6.09922 3.29063 5.70859C2.9 5.31797 2.9 4.68359 3.29063 4.29297L7.29063 0.292969C7.68125 -0.0976562 8.31563 -0.0976562 8.70625 0.292969L12.7063 4.29297C13.0969 4.68359 13.0969 5.31797 12.7063 5.70859C12.3156 6.09922 11.6812 6.09922 11.2906 5.70859L9 3.41484ZM2 10.9992H6C6 12.1023 6.89687 12.9992 8 12.9992C9.10312 12.9992 10 12.1023 10 10.9992H14C15.1031 10.9992 16 11.8961 16 12.9992V13.9992C16 15.1023 15.1031 15.9992 14 15.9992H2C0.896875 15.9992 0 15.1023 0 13.9992V12.9992C0 11.8961 0.896875 10.9992 2 10.9992ZM13.5 14.2492C13.6989 14.2492 13.8897 14.1702 14.0303 14.0295C14.171 13.8889 14.25 13.6981 14.25 13.4992C14.25 13.3003 14.171 13.1095 14.0303 12.9689C13.8897 12.8282 13.6989 12.7492 13.5 12.7492C13.3011 12.7492 13.1103 12.8282 12.9697 12.9689C12.829 13.1095 12.75 13.3003 12.75 13.4992C12.75 13.6981 12.829 13.8889 12.9697 14.0295C13.1103 14.1702 13.3011 14.2492 13.5 14.2492Z"
                  fill="currentColor"
                />
              </svg>
              Upload New Scan
            </button>
          </div>
        </div>

        {/* Tabs and Filters Section */}
        <div className="flex flex-row items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? "bg-accent text-white"
                    : "text-gray-600 hover:text-gray-900 bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Date Range Filter */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-end">
            <div className="flex gap-2 flex-col sm:flex-row sm:items-center">
              <input
                type="text"
                placeholder="mm/dd/yyyy"
                value={formatDate(fromDate)}
                readOnly
                className="text-center px-3 py-2 text-gray-700 font-medium border border-gray-300 rounded-lg text-sm placeholder-gray-400 bg-gray-50 w-[120px]"
              />
              <span className="text-gray-600 text-sm hidden sm:inline">to</span>
              <input
                type="text"
                placeholder="mm/dd/yyyy"
                value={formatDate(toDate)}
                readOnly
                className="text-center px-3 py-2 text-gray-700 font-medium border border-gray-300 rounded-lg text-sm placeholder-gray-400 bg-gray-50 w-[120px]"
              />
            </div>
          </div>
        </div>

        {/* Reports Cards */}
        <div className="space-y-6 mb-8">
          {reports.map((report) => (
            <div
              key={report.id}
              className="border border-gray-200 rounded-lg p-4 sm:p-6 bg-white hover:shadow-md transition-all duration-150"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {report.month}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-8 mb-3">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        Score
                      </p>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900">
                        {report.score}
                        <span>/100</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        Savings
                      </p>
                      <p className="text-xl sm:text-2xl font-bold text-accent">
                        {report.savings}
                      </p>
                    </div>
                    {report.badge && (
                      <div className="text-sm text-gray-500 sm:ml-4 sm:mt-2">
                        {report.badge}
                      </div>
                    )}
                  </div>
                </div>

                {/* Status Badge */}
                <div
                  className={`px-3 py-1 rounded-full text-xs font-medium ${report.statusColor} w-fit`}
                >
                  {report.status}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
                {report.actions.map((action, idx) => (
                  <button
                    key={idx}
                    className={`px-5 py-2.5 rounded-md cursor-pointer font-medium text-sm transition-colors ${
                      action.includes("Purchase")
                        ? "bg-accent hover:bg-accent/90 text-white"
                        : action.includes("View")
                        ? "bg-accent hover:bg-accent/90 text-white"
                        : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                    onClick={() => {
                      if (action === "View Report") {
                        router.push(`/dashboard/report/${report.id}`);
                      } else if (action === "Download PDF") {
                        // Trigger PDF download
                      }
                    }}
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination
        <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 text-sm">
            <ChevronLeft size={18} />
          </button>
          <button className="px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 text-sm">
            Prev
          </button>
          <div className="flex gap-1">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-md text-sm transition-colors ${
                  currentPage === page
                    ? "bg-accent text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          <span className="text-gray-600 text-sm">of 3</span>
          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 text-sm">
            Next
          </button>
          <button className="px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 text-sm">
            <ChevronRight size={18} />
          </button>
        </div> */}
        <CustomPagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}
