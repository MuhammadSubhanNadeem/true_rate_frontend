"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ControlsBar from "@/components/dashboard/monitoring/controls-bar";
import HeaderSection from "@/components/dashboard/monitoring/header-section";
import MetricsGrid from "@/components/dashboard/monitoring/metrics-grid";
import ReportSection from "@/components/dashboard/monitoring/report-section";
import SavingsCategory from "@/components/dashboard/monitoring/savings-category";
import TrendChart from "@/components/dashboard/monitoring/trend-chart";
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
    ? `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, "0")}`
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

  const summary = report.summary ?? {};
  const comparison = report.comparison_to_previous ?? {};
  const metrics = [];

  if (summary.total_volume_usd != null) {
    metrics.push({
      label: "Total Volume",
      value: toCurrency(summary.total_volume_usd),
      badge: toPercentChangeBadge(comparison.volume_change_pct),
      isLoss: comparison.volume_change_pct != null ? comparison.volume_change_pct < 0 : false,
    });
  }

  if (summary.potential_savings_usd != null) {
    metrics.push({
      label: "Potential Savings",
      value: toCurrency(summary.potential_savings_usd),
      badge: toPercentChangeBadge(comparison.savings_change_pct),
      isLoss: comparison.savings_change_pct != null ? comparison.savings_change_pct < 0 : false,
    });
  }

  if (summary.flagged_transactions != null) {
    metrics.push({
      label: "Flagged Transactions",
      value: summary.flagged_transactions.toLocaleString(),
    });
  }

  if (summary.optimization_score != null) {
    metrics.push({
      label: "Optimization Score",
      value: `${summary.optimization_score}`,
    });
  }

  return metrics.length ? metrics : undefined;
};
const toCategories = (report) => {
  if (!report?.issues_by_category) return undefined;

  return Object.entries(report.issues_by_category).map(([key, count]) => {
    const slug = key.toLowerCase().replace(/\s+/g, "_");
    return {
      name: key.replace(/_/g, " "),
      amount: `${count.toLocaleString()} issues`,
      icon: CATEGORY_ICON_MAP[slug] || CATEGORY_ICON_MAP.default,
      width: 15,
      height: 15,
    };
  });
};

const toTrend = (report) => {
  const volumes = report?.trends?.daily_volumes ?? [];
  const flagged = report?.trends?.flagged_by_day ?? [];
  if (!volumes.length && !flagged.length) return undefined;

  const flaggedMap = new Map(
    flagged.map((item) => [item.date ?? item.day, item.count ?? item.value ?? 0])
  );

  const data = volumes.map((item) => {
    const dateKey = item.date ?? item.day;
    const volume = item.amount ?? item.value ?? 0;
    const flaggedCount = flaggedMap.get(dateKey) ?? 0;
    return {
      month: dateKey ? dayFormatter.format(new Date(dateKey)) : "",
      baseRate: Number((volume / 1000).toFixed(2)),
      currentRate: Number(flaggedCount.toFixed(2)),
    };
  });

  return data.length ? data : undefined;
};

const toSummary = (report, fallbackLabel) => {
  const windowInfo = report?.window;
  const monthLabel =
    windowInfo?.month
      ? formatMonthLabel(new Date(`${windowInfo.month}-01T00:00:00`))
      : fallbackLabel;

  return {
    title: monthLabel ? `Monitoring Window – ${monthLabel}` : "Monitoring Window",
    description:
      windowInfo?.start_date && windowInfo?.end_date
        ? `Covering ${new Date(windowInfo.start_date).toLocaleDateString("en-US")} to ${new Date(windowInfo.end_date).toLocaleDateString("en-US")}`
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
const toNextUpload = (report) => {
  const upcoming = report?.next_upload ?? null;
  if (!upcoming) return undefined;

  return {
    dueText: upcoming.due_text ?? null,
    description: upcoming.description ?? null,
    ctaLabel: upcoming.action_label ?? "Upload Data",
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
  const fetchMonitoringReport =
    apiCall?.monitoring?.fetchMonitoringReport;

  useEffect(() => {
    if (monitoringError && monitoringError !== lastErrorToastRef.current) {
      toast.error(monitoringError);
      lastErrorToastRef.current = monitoringError;
    } else if (!monitoringError) {
      lastErrorToastRef.current = null;
    }
  }, [monitoringError]);

  useEffect(() => {
    if (
      !user?.merchant_id ||
      typeof fetchMonitoringReport !== "function"
    ) {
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
      } finally {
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

  const metrics = useMemo(
    () => toMetrics(monitoringReport),
    [monitoringReport]
  );
  const categories = useMemo(
    () => toCategories(monitoringReport),
    [monitoringReport]
  );
  const trend = useMemo(() => toTrend(monitoringReport), [monitoringReport]);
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
        <TrendChart data={trend} />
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
