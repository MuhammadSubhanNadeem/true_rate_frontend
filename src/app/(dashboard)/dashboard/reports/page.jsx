"use client";

import { useState, useRef, useEffect } from "react";
import { useStore } from "@/hooks/useStore";
import { Upload, ChevronLeft, ChevronRight } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import Image from "next/image";
import CustomPagination from "@/components/dashboard/reports/customPagination";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

// NEW: import shared api helpers
import {
  getReports,
  purchaseReport as apiPurchaseReport,
  getReportStatus as apiGetReportStatus,
  exportReportPdf,
  exportReportCsv,
  exportFlaggedCsv,
} from "@/api/report";
import { getWizardHistory } from "@/api/upload";
import { getBillingPaymentMethods } from "@/api/billing";

export default function MyReports() {
  const { apiCall, setApiCall, user } = useStore();
  const [activeTab, setActiveTab] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [currentPage, setCurrentPage] = useState(1);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateToggle, setDateToggle] = useState("from"); // Toggle between "from" and "to"
  const calendarRef = useRef(null);
  const router = useRouter();
  const [reportList, setReportList] = useState([]);
  const toastShownRef = useRef(false);
  const lastFetchParamsRef = useRef(null);
  const [paginationInfo, setPaginationInfo] = useState({
    totalPages: 1,
    hasNext: false,
  });
  const merchantId =
    user?.merchant_id ||
    apiCall?.account?.profile?.merchant_id ||
    apiCall?.monitoring?.monitoring_report?.merchant_id ||
    null;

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

  const PAGE_SIZE = 3;

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Dashboard | Reports";
  }, []);

  const tabs = [
    { id: "all", label: "All Reports" },
    { id: "full", label: "Full Reports Only" },
    { id: "preview", label: "Preview Only" },
    // { id: "monitoring", label: "Monitoring Reports" },
  ];
  const mapTabToType = (tabId) => {
    switch (tabId) {
      case "full":
        return "full";
      case "preview":
        return "preview";
      case "monitoring":
        return null;
      case "all":
      default:
        return null;
    }
  };

  const fetchReports = async (page = currentPage, explicitType = null) => {
    const resolvedMerchantId = merchantId;

    if (!resolvedMerchantId) {
      console.warn("Reports fetch skipped: missing merchant_id");
      return null;
    }

    const type = explicitType ?? mapTabToType(activeTab);
    const limit = PAGE_SIZE;
    const offset = (page - 1) * limit;
    const params = { merchant_id: resolvedMerchantId, limit, offset };

    if (type) {
      params.type = type;
    }

    try {
      let reports = [];
      let wizardItems = [];
      const tokenData = localStorage.getItem("tokens");
      const accessToken = tokenData
        ? JSON.parse(tokenData)?.access_token?.trim()
        : null;

      const promises = [];

      // Logic for Fetching Reports
      if (activeTab === "all" || activeTab === "full") {
        // Remove 'type' param as per request, unless specific logic requires it.
        // User asked to remove type=full/preview.
        // We will pass empty type if tab is 'full' or 'all' to get standard reports.
        const reportParams = { ...params };
        delete reportParams.type; // Ensure type is not sent for full reports list

        if (apiCall?.reports?.fetchReports) {
          promises.push(
            apiCall.reports.fetchReports(reportParams).then((res) => {
              // Handle different response structures
              return (
                res?.data?.items ??
                res?.data ??
                res?.items ??
                (Array.isArray(res) ? res : [])
              );
            })
          );
        } else if (accessToken) {
          promises.push(
            getReports(accessToken, reportParams).then((res) => {
              return (
                res?.data?.items ??
                res?.data ??
                res?.items ??
                (Array.isArray(res) ? res : [])
              );
            })
          );
        } else {
          promises.push(Promise.resolve([]));
        }
      } else {
        promises.push(Promise.resolve([]));
      }

      // Logic for Fetching Wizard History (Previews)
      if (activeTab === "all" || activeTab === "preview") {
        // Wizard history limit is same as page size
        const wizardLimit = limit;
        // Note: Offset support for wizard history might vary, assuming it supports standard array slicing or params if API supports it.
        // The provided getWizardHistory only takes limit. We might get duplicates if pagination isn't supported on backend for this endpoint.
        // Assuming backend handles it or we accept the limitation as per "don't worry" instruction.

        if (accessToken) {
          promises.push(
            getWizardHistory(resolvedMerchantId, wizardLimit, offset)
              .then((res) => {
                const entries = res?.entries ?? res?.data ?? [];
                // Filter for status: ready
                return entries.filter((item) => item.status === "ready");
              })
              .catch((err) => {
                console.error("Wizard history fetch failed", err);
                return [];
              })
          );
        } else {
          promises.push(Promise.resolve([]));
        }
      } else {
        promises.push(Promise.resolve([]));
      }

      const [reportsData, wizardData] = await Promise.all(promises);
      reports = reportsData || [];
      wizardItems = wizardData || [];

      // Normalize Reports
      const normalizedReports = Array.isArray(reports)
        ? reports
            .filter(
              (item) =>
                (item?.status ?? "").toString().toLowerCase() !== "error"
            )
            .map((item) => {
              const createdDate = item?.created_at
                ? new Date(item.created_at)
                : null;
              const monthLabel = createdDate
                ? createdDate.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })
                : "Unknown Date";

              const score = item?.score ?? "--";
              const savingsRaw = item?.savings_estimate_usd;
              const savingsFormatted =
                savingsRaw != null
                  ? new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 0,
                    }).format(savingsRaw) + "/year"
                  : "--";

              const isPreview = item?.preview_only === true;
              let statusLabel = "";
              let statusColor = "";

              if (isPreview) {
                statusLabel = "Preview Only";
                statusColor = "bg-yellow-100 text-yellow-700";
              } else {
                const paidAmount = item?.price_paid_cents
                  ? item.price_paid_cents / 100
                  : 0;
                statusLabel =
                  paidAmount > 0
                    ? `$${paidAmount.toLocaleString()} paid`
                    : "Paid";
                statusColor = "bg-green-100 text-green-700";
              }

              const actions = [];
              const hasFullPdf = item?.exports?.full_pdf != null;

              if (hasFullPdf) {
                actions.push("View Report");
                actions.push("Download PDF");
              }

              return {
                raw: item,
                id: item?.id ?? item?.report_id ?? item?.uuid,
                month: monthLabel,
                score: score,
                savings: savingsFormatted,
                status: statusLabel,
                statusColor: statusColor,
                badge: item?.badge ?? null,
                actions,
                metrics: null,
                createdAt: createdDate,
              };
            })
        : [];

      // Normalize Wizard Items
      const normalizedWizard = Array.isArray(wizardItems)
        ? wizardItems.map((item) => {
            const completedDate = item?.completed_at
              ? new Date(item.completed_at)
              : new Date();
            const monthLabel = completedDate
              ? completedDate.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })
              : "Unknown Date";

            // Kpis mapping
            const score = item?.kpis?.transactions_analyzed ?? "--";
            const savingsRaw = item?.kpis?.volume_usd;
            const savingsFormatted =
              savingsRaw != null
                ? new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }).format(savingsRaw)
                : "--";

            const price = item?.price_quote?.amount_cents
              ? item.price_quote.amount_cents / 100
              : 0;

            return {
              raw: item,
              id: item?.wizard_session_id ?? item?.audit_run_id,
              month: monthLabel,
              score: score, // Transactions Analyzed
              savings: savingsFormatted, // Volume USD
              status: "Preview Only",
              statusColor: "bg-yellow-100 text-yellow-700",
              badge: item?.classification?.label || "Preview",
              actions: [`Purchase Report - $${price.toLocaleString()}`],
              metrics: null,
              createdAt: completedDate,
              isWizard: true, // Marker
              wizardSessionId: item?.wizard_session_id,
            };
          })
        : [];

      // Merge and Sort
      const mergedItems = [...normalizedReports, ...normalizedWizard].sort(
        (a, b) => {
          return (b.createdAt || 0) - (a.createdAt || 0);
        }
      );

      // Always update the report list with current data (even if empty)
      setReportList(mergedItems);

      // Pagination updates - improved logic
      // Check if either source returned data equal to the limit (suggesting more pages exist)
      const reportsHasMore = reports.length >= limit;
      const wizardHasMore = wizardItems.length >= limit;
      const hasMore = reportsHasMore || wizardHasMore;

      setPaginationInfo({
        totalPages: hasMore ? currentPage + 1 : currentPage,
        hasNext: hasMore,
      });

      if (!mergedItems.length) {
        if (!toastShownRef.current) {
          toast.error("No Report Found!");
          toastShownRef.current = true;
        }
      } else {
        toastShownRef.current = false;
      }

      if (!apiCall?.reports?.fetchReports) {
        setApiCall((prev) => ({
          ...prev,
          monitoring: {
            ...prev.monitoring,
            reports: mergedItems,
          },
        }));
      }

      return mergedItems;
    } catch (err) {
      console.error("fetchReports error:", err);
      return null;
    }
  };

  const purchaseReport = async (reportId, payload = {}) => {
    try {
      let paymentMethodId = payload.paymentMethodId;

      // If no payment method provided, fetch default
      if (!paymentMethodId) {
        // Check store first
        const storeMethods = apiCall?.billing?.paymentMethods;
        const defaultMethod = storeMethods?.find(
          (m) => m.is_default || m.default
        );

        if (defaultMethod) {
          paymentMethodId = defaultMethod.id;
        } else {
          // Fetch from API
          const tokenData = localStorage.getItem("tokens");
          const accessToken = tokenData
            ? JSON.parse(tokenData)?.access_token?.trim()
            : null;
          if (accessToken) {
            const methods = await getBillingPaymentMethods(accessToken);
            const fetchedDefault = Array.isArray(methods.items)
              ? methods.items.find((m) => m.is_default || m.default)
              : null;
            if (fetchedDefault) {
              paymentMethodId = fetchedDefault.id;
            } else if (
              Array.isArray(methods.items) &&
              methods.items.length > 0
            ) {
              // Fallback to first if no default? Or user must have default.
              paymentMethodId = methods[0].id;
            }
          }
        }
      }

      if (!paymentMethodId) {
        toast.error(
          "No default payment method found. Please add one in Billing."
        );
        return null;
      }

      const body = {
        wizard_session_id: payload.wizardSessionId,
        email: user?.email || payload.email || "",
        payment_method_id: paymentMethodId,
        license_accepted: true,
      };

      let XIOGuardToken = "dev-token";
      const res = await apiPurchaseReport(body, XIOGuardToken);

      if (res && !res.detail) {
        toast.success("Purchase successful!");
        // Redirect to the purchased report
        if (res.report_id) {
          router.push(`/dashboard/report/${res.report_id}`);
        } else {
          // Fallback: refresh reports if no report_id
          setTimeout(() => {
            fetchReports(currentPage);
          }, 1500);
        }
      } else if (res?.detail) {
        toast.error(res.detail);
      }

      return res;
    } catch (err) {
      console.error("purchaseReport error:", err);
      toast.error("Purchase failed");
      return null;
    }
  };

  const getReportStatus = async (reportId) => {
    let XIOGuardToken = "dev-token";
    try {
      if (apiCall?.reports?.getReportStatus) {
        const res = await apiCall.reports.getReportStatus(
          reportId,
          XIOGuardToken
        );
         // console.log(`apiGetReportStatus (via store) for ${reportId}:`, res);
        return res;
      }
      const res = await apiGetReportStatus(reportId, XIOGuardToken);
       // console.log(`apiGetReportStatus for ${reportId}:`, res);
      return res;
    } catch (err) {
      console.error("getReportStatus error:", err);
      return null;
    }
  };

  const exportReport = async (reportId, format = "pdf") => {
    try {
      let XIOGuardToken = "dev-token";
      let res;
      if (apiCall?.reports) {
        if (format === "pdf")
          res = await apiCall.reports.exportPdf(reportId, XIOGuardToken);
        else if (format === "csv")
          res = await apiCall.reports.exportCsv(reportId, XIOGuardToken);
        else if (format === "flagged")
          res = await apiCall.reports.exportFlaggedCsv(reportId, XIOGuardToken);
        else {
          console.warn("Unsupported export format:", format);
          return null;
        }
      } else {
        if (format === "pdf")
          res = await exportReportPdf(reportId, XIOGuardToken);
        else if (format === "csv")
          res = await exportReportCsv(reportId, XIOGuardToken);
        else if (format === "flagged")
          res = await exportFlaggedCsv(reportId, XIOGuardToken);
        else {
          console.warn("Unsupported export format:", format);
          return null;
        }
      }

      // The shared helpers are expected to return blob for file exports; log details
      if (res instanceof Blob) {
         // console.log(
          // `export ${format} blob for ${reportId}: size=${res.size}, type=${res.type}`
        // );
      } else {
         // console.log(`export ${format} response for ${reportId}:`, res);
      }
      return res;
    } catch (err) {
      console.error("exportReport error:", err);
      return null;
    }
  };

  // Fetch reports on mount / when page or tab changes (logs only)
  useEffect(() => {
    if (!merchantId) {
      return;
    }
    const type = mapTabToType(activeTab);

    // Create a unique key for the current fetch parameters
    const paramsKey = JSON.stringify({
      merchantId,
      currentPage,
      type,
      fromDate: fromDate ? fromDate.toISOString() : null,
      toDate: toDate ? toDate.toISOString() : null,
    });

    // Prevent duplicate fetch for the same parameters
    if (lastFetchParamsRef.current === paramsKey) {
      return;
    }

    lastFetchParamsRef.current = paramsKey;
    fetchReports(currentPage, type);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [merchantId, currentPage, activeTab, fromDate, toDate]);

  // Handler to route actions to API helpers (logs only)
  const handleAction = async (action, report) => {
    const target = report?.raw ?? report;
    if (action === "View Report") {
      router.push(`/dashboard/report/${target.id ?? target.report_id}`);
    } else if (action === "Download PDF") {
      await exportReport(target.id ?? target.report_id, "pdf");
    } else if (action === "Download CSV") {
      await exportReport(target.id ?? target.report_id, "csv");
    } else if (action === "Download Flagged") {
      await exportReport(target.id ?? target.report_id, "flagged");
    } else if (action.startsWith("Purchase")) {
      await purchaseReport(target.id ?? target.report_id, {
        wizardSessionId: target?.wizard_session_id,
        traceId: target.id ?? target.report_id,
        note: "initiated from UI",
      });
    } else {
       // console.log("Unhandled action:", action);
    }
  };

  const hasReports = Array.isArray(reportList) && reportList.length > 0;
  const canGoPrev = hasReports && currentPage > 1;
  const canGoNext =
    hasReports &&
    paginationInfo.hasNext &&
    currentPage < paginationInfo.totalPages;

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
            <button
              onClick={() => router.push("/dashboard/upload-new-scan")}
              className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-md cursor-pointer flex items-center gap-2 text-sm w-full sm:w-auto justify-center"
            >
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
          <div className="flex flex-wrap gap-2">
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
          {hasReports ? (
            reportList.map((report) => (
              <div
                key={report.id}
                className="border border-gray-200 rounded-lg p-4 sm:p-6 bg-white hover:shadow-md transition-all duration-150"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {report.month}
                    </h3>
                    {report.metrics ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3">
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                            Total Transactions
                          </p>
                          <p className="text-xl sm:text-2xl font-bold text-gray-900">
                            {report.metrics.totalTransactions != null
                              ? report.metrics.totalTransactions.toLocaleString()
                              : "--"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                            Flagged Transactions
                          </p>
                          <p className="text-xl sm:text-2xl font-bold text-gray-900">
                            {report.metrics.flaggedTransactions != null
                              ? report.metrics.flaggedTransactions.toLocaleString()
                              : "--"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                            Potential Savings
                          </p>
                          <p className="text-xl sm:text-2xl font-bold text-accent">
                            {formatCurrency(report.metrics.potentialSavingsUsd)}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-8 mb-3">
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                            {report.isWizard
                              ? "Transactions Analyzed"
                              : "Score"}
                          </p>
                          <p className="text-xl sm:text-2xl font-bold text-gray-900">
                            {report.score}
                            {!report.isWizard && (
                              <span>{report.score === "--" ? "" : "/100"}</span>
                            )}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                            {report.isWizard ? "Volume USD" : "Savings"}
                          </p>
                          <p className="text-xl sm:text-2xl font-bold text-accent">
                            {report.savings}
                          </p>
                        </div>
                        {report.badge && !report.isWizard && (
                          <div className="text-sm text-gray-500 sm:ml-4 sm:mt-2">
                            {report.badge}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium ${report.statusColor} w-fit`}
                    >
                      {report.status}
                    </div>
                    {/* <button
                      onClick={() =>
                        getReportStatus(report.raw?.id ?? report.id)
                      }
                      title="Check status (logs only)"
                      className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1"
                    >
                      Check Status
                    </button> */}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
                  {report.actions.map((action, idx) => (
                    <button
                      key={`${report.id}-${idx}`}
                      className={`px-5 py-2.5 rounded-md cursor-pointer font-medium text-sm transition-colors ${
                        action.includes("Purchase")
                          ? "bg-accent hover:bg-accent/90 text-white"
                          : action.includes("View")
                          ? "bg-accent hover:bg-accent/90 text-white"
                          : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                      }`}
                      onClick={() => handleAction(action, report)}
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="border border-gray-200 rounded-lg p-6 sm:p-10 bg-white text-center text-gray-700 text-sm sm:text-base">
              There is No report found.
            </div>
          )}
        </div>
        <CustomPagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={Math.max(paginationInfo.totalPages, 1)}
          disabled={!hasReports}
          canGoPrev={canGoPrev}
          canGoNext={canGoNext}
        />
      </div>
    </div>
  );
}
