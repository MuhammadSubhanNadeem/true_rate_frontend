"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ControlsBar from "@/components/dashboard/monitoring/controls-bar";
import HeaderSection from "@/components/dashboard/monitoring/header-section";
import MetricsGrid from "@/components/dashboard/monitoring/metrics-grid";
import ReportSection from "@/components/dashboard/monitoring/report-section";
import SavingsCategory from "@/components/dashboard/monitoring/savings-category";

import UploadSection from "@/components/dashboard/monitoring/upload-section";
import { useStore } from "@/hooks/useStore";
import toast from "react-hot-toast";

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});
const dueFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});
const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const percentFormatter = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
});
const dayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});
const MONTH_MAP = {
  Jan: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  May: "05",
  Jun: "06",
  Jul: "07",
  Aug: "08",
  Sep: "09",
  Oct: "10",
  Nov: "11",
  Dec: "12",
};
const CATEGORY_ICON_MAP = {
  level_2_3_data: "/dashboard/monitoring/graph.svg",
  capture_timing: "/dashboard/monitoring/clock.svg",
  avs_zip: "/dashboard/monitoring/location.svg",
  default: "/dashboard/monitoring/graph.svg",
};
const formatMonthLabel = (date) => monthFormatter.format(date);
const createDefaultMonitoringMonth = () => {
  const date = new Date();
  date.setDate(1);
  date.setMonth(date.getMonth() - 1);
  return formatMonthLabel(date);
};
const parseMonthLabel = (label) => {
  if (!label) return null;
  const tokens = label.trim().split(/\s+/);
  if (tokens.length < 2) return null;
  const monthKey = tokens[0].slice(0, 3);
  const normalized =
    monthKey.charAt(0).toUpperCase() + monthKey.slice(1).toLowerCase();
  const month = MONTH_MAP[normalized];
  const year = Number(tokens[tokens.length - 1]);
  if (!month || Number.isNaN(year)) return null;
  return new Date(year, Number(month) - 1, 1);
};
const toMonthParam = (label) => {
  const parsed = parseMonthLabel(label);
  return parsed
    ? `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(
        2,
        "0"
      )}`
    : null;
};
const getPreviousMonthLabel = (label) => {
  const parsed = parseMonthLabel(label);
  if (!parsed) return null;
  parsed.setMonth(parsed.getMonth() - 1);
  return formatMonthLabel(parsed);
};
const isFutureMonthLabel = (label) => {
  const parsed = parseMonthLabel(label);
  if (!parsed) return false;
  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  return parsed > currentMonthStart;
};
const toPercent = (value) => {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.endsWith("%")) return trimmed;
    const numeric = Number(trimmed);
    if (!Number.isNaN(numeric)) {
      value = numeric;
    } else {
      return trimmed;
    }
  }
  if (typeof value === "number") {
    const normalized = value < 1 ? value * 100 : value;
    return `${normalized.toFixed(2)}%`;
  }
  return null;
};
const toCurrency = (value) => {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "string") return value;
  return currencyFormatter.format(value);
};
const toBpsBadge = (value) => {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "string") return value;
  const numeric = Number(value);
  if (Number.isNaN(numeric)) return undefined;
  return `${Math.abs(numeric)}bps`;
};
const toScoreBadge = (value) => {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "string") return value;
  const numeric = Number(value);
  if (Number.isNaN(numeric) || numeric === 0) return `${numeric}`;
  return `${numeric > 0 ? "+" : ""}${numeric}`;
};
const toNumeric = (value) => {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const cleaned = value.replace(/[^0-9.\-]/g, "");
    const numeric = Number(cleaned);
    return Number.isNaN(numeric) ? null : numeric;
  }
  return null;
};
const toPercentChangeBadge = (value) => {
  if (value === null || value === undefined) return undefined;
  if (typeof value !== "number" || Number.isNaN(value)) return undefined;
  const formatted = percentFormatter.format(Math.abs(value) / 100);
  return `${value >= 0 ? "+" : "-"}${formatted}`;
};
const toMetrics = (report) => {
  if (!report) return undefined;

  const kpis = report.kpis || {};
  const compliance = report.compliance || {};
  const metrics = [];

  // 1. Previous Rate
  // console.log("kpis.baseline_rate_bps:", kpis.baseline_rate_bps);
  metrics.push({
    label: "Previous Rate",
    value:
      kpis.baseline_rate_bps != null
        ? `${(kpis.baseline_rate_bps / 100).toFixed(2)}%`
        : "-",
  });

  // 2. Current Rate
  // Improvement delta (↓22bps) = kpis.realized_savings_bps
  const savingsBps = kpis.realized_savings_bps;
  let rateBadge = null;
  let rateIsLoss = false;

  if (savingsBps != null) {
    // If savings > 0, rate went down, so arrow down.
    // Usually "savings" means good.
    // Design: "↓22bps". If savings is positive, it means rate reduced?
    // "Realized Savings BPS" - likely positive number means savings.
    // If rate dropped from 2.14 to 1.92, drop is 22bps. Savings = 22bps.
    // So if savingsBps > 0, show ↓ and it's good (not loss).
    rateBadge = `↓${savingsBps}bps`;
    rateIsLoss = false; // Green
  }

  metrics.push({
    label: "Improved vs. base",
    value:
      kpis.processing_rate_bps != null
        ? `${(kpis.processing_rate_bps / 100).toFixed(2)}%`
        : "-",
    badge: rateBadge,
    isLoss: rateIsLoss,
  });

  // 3. Verified Savings
  metrics.push({
    label: "Verified Savings",
    value:
      kpis.realized_savings_usd != null
        ? toCurrency(kpis.realized_savings_usd)
        : "-",
  });

  // 4. Performance Score
  // Score delta
  const currentScore = compliance.health_score;
  const prevScore = compliance.previous_health_score;
  let scoreBadge = null;
  let scoreIsLoss = false;

  if (currentScore != null && prevScore != null) {
    const delta = currentScore - prevScore;
    if (delta > 0) {
      scoreBadge = `↑${delta}`;
      scoreIsLoss = false; // Green
    } else if (delta < 0) {
      scoreBadge = `↓${Math.abs(delta)}`;
      scoreIsLoss = true; // Red
    } else {
      scoreBadge = "0";
    }
  }

  metrics.push({
    label: "Performance Score",
    value: currentScore != null ? `${currentScore}` : "-",
    badge: scoreBadge,
    isLoss: scoreIsLoss,
  });

  return metrics;
};

const toCategories = (report) => {
  if (!report?.by_category) return undefined;

  return report.by_category.map((cat) => {
    // Each item has: label, savings_usd, bps, trend_pct
    // Map to { name, amount, icon, width, height } for SavingsCategory component
    // Need to check what SavingsCategory uses. Assuming it uses name/amount/icon.
    const slug = (cat.label || "default").toLowerCase().replace(/\s+/g, "_");
    return {
      name: cat.label || "Unknown",
      amount: toCurrency(cat.savings_usd),
      icon: CATEGORY_ICON_MAP[slug] || CATEGORY_ICON_MAP.default,
      width: 15,
      height: 15,
    };
  });
};

const toSummary = (report, fallbackLabel) => {
  const windowInfo = report?.window;
  const monthLabel = windowInfo?.month
    ? formatMonthLabel(new Date(`${windowInfo.month}-01T00:00:00`))
    : fallbackLabel;

  return {
    title: monthLabel
      ? `Monitoring Window – ${monthLabel}`
      : "Monitoring Window",
    description:
      windowInfo?.start_date && windowInfo?.end_date
        ? `Covering ${new Date(windowInfo.start_date).toLocaleDateString(
            "en-US"
          )} to ${new Date(windowInfo.end_date).toLocaleDateString("en-US")}`
        : "Monthly monitoring insights",
    buttonLabel: "View Detailed Report",
    href: null,
  };
};
const formatDueText = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return `Due: ${dueFormatter.format(date)}`;
};
function getMonthName(dateStr) {
  const date = new Date(dateStr);
  let extractedMonth = date.toLocaleDateString("en-US", {
    month: "long", // Use 'short' if you want "Nov", 'long' for "November"
    timeZone: "UTC", // Prevents date shifting to previous day
  });
  return extractedMonth == "Invalid Date" ? "" : extractedMonth;
}

const toNextUpload = (report) => {
  const upcoming = report?.window ?? null;
  if (!upcoming) return undefined;

  return {
    dueText: formatDueText(upcoming.end_date) ?? null,
    description: upcoming.description ?? null,
    ctaLabel:
      `Upload ${getMonthName(upcoming.start_date)} Data` ?? "Upload Data",
    href: upcoming.action_url ?? null,
  };
};

export default function MonitoringDashboard() {
  const router = useRouter();
  const { apiCall, user } = useStore();
  const lastRequestedMonthRef = useRef(null);
  const lastErrorToastRef = useRef(null);
  const [selectedMonth, setSelectedMonth] = useState(() =>
    createDefaultMonitoringMonth()
  );
  const [isMonitoringLoading, setIsMonitoringLoading] = useState(false);
  const monitoringReport = apiCall?.monitoring?.monitoring_report;
  const monitoringError = apiCall?.monitoring?.error;
  const fetchMonitoringReport = apiCall?.monitoring?.fetchMonitoringReport;

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Dashboard | Monitoring";
  }, []);

  useEffect(() => {
    if (monitoringError && monitoringError !== lastErrorToastRef.current) {
      toast.error(monitoringError);
      lastErrorToastRef.current = monitoringError;
    } else if (!monitoringError) {
      lastErrorToastRef.current = null;
    }
  }, [monitoringError]);

  useEffect(() => {
    if (!user?.merchant_id || typeof fetchMonitoringReport !== "function") {
      return;
    }

    const monthParam = toMonthParam(selectedMonth);
    if (!monthParam) {
      return;
    }

    if (monitoringReport?.window?.month === monthParam) {
      lastRequestedMonthRef.current = monthParam;
      return;
    }

    if (lastRequestedMonthRef.current === monthParam) {
      return;
    }

    let isActive = true;
    setIsMonitoringLoading(true);
    lastRequestedMonthRef.current = monthParam;

    (async () => {
      try {
        await fetchMonitoringReport(monthParam);
      } catch (error) {
        console.error("fetchMonitoringReport error:", error);
        // On error, turn off loading
        if (isActive) {
          setIsMonitoringLoading(false);
        }
      }
    })();

    return () => {
      isActive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.merchant_id, selectedMonth]);

  // Separate effect to turn off loading when data actually arrives
  useEffect(() => {
    if (monitoringReport && Object.keys(monitoringReport).length > 0) {
      setIsMonitoringLoading(false);
    }
  }, [monitoringReport]);

  // Also turn off loading if there's an error
  useEffect(() => {
    if (monitoringError) {
      setIsMonitoringLoading(false);
    }
  }, [monitoringError]);

  const metrics = useMemo(
    () => toMetrics(monitoringReport),
    [monitoringReport]
  );
  const categories = useMemo(
    () => toCategories(monitoringReport),
    [monitoringReport]
  );
  const summary = useMemo(
    () => toSummary(monitoringReport, selectedMonth),
    [monitoringReport, selectedMonth]
  );
  const nextUpload = useMemo(
    () => toNextUpload(monitoringReport),
    [monitoringReport]
  );
  const noData =
    !isMonitoringLoading &&
    (!monitoringReport || Object.keys(monitoringReport).length === 0);

  const handleReportClick = () => {
    const destination = summary?.href || "/dashboard/reports";
    router.push(destination);
  };

  const handleUploadClick = () => {
    const destination = nextUpload?.href || "/dashboard/upload-new-scan";
    router.push(destination);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="w-full mx-auto">
        <HeaderSection />
        <ControlsBar
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
        />
        {noData && (
          <div className="mb-6 rounded-md border border-dashed border-gray-300 bg-white p-6 text-center text-sm text-gray-700">
            {monitoringError ||
              "No monitoring data is available for the selected month."}
          </div>
        )}
        <MetricsGrid metrics={metrics} isLoading={isMonitoringLoading} />
        <SavingsCategory categories={categories} />
        <ReportSection
          title={summary?.title}
          description={summary?.description}
          buttonLabel={summary?.buttonLabel}
          href={summary?.href}
          onAction={handleReportClick}
        />
        <UploadSection
          dueText={nextUpload?.dueText}
          description={nextUpload?.description}
          ctaLabel={nextUpload?.ctaLabel}
          onCta={handleUploadClick}
        />
      </div>
    </div>
  );
}
