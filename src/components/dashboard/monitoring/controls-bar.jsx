import { useCallback, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { CalendarIcon } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { Calendar } from "../../ui/calendar";

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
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

const toMonthParam = (label) => {
  if (!label) return null;
  const tokens = label.trim().split(/\s+/);
  if (tokens.length < 2) return null;
  const monthKey = tokens[0].slice(0, 3);
  const normalized =
    monthKey.charAt(0).toUpperCase() + monthKey.slice(1).toLowerCase();
  const month = MONTH_MAP[normalized];
  const year = tokens[tokens.length - 1];
  if (!month || Number.isNaN(Number(year))) return null;
  return `${year}-${month}`;
};
const toLabelFromParam = (value) => {
  if (!value) return null;
  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);
  if (Number.isNaN(date.getTime())) return null;
  return monthFormatter.format(date);
};
const normalizeMonthDate = (date) =>
  date ? new Date(date.getFullYear(), date.getMonth(), 1) : null;
const formatMonthLabel = (date) => monthFormatter.format(date);

export default function ControlsBar({ selectedMonth, setSelectedMonth }) {
  const { apiCall } = useStore();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const selectedDate = useMemo(() => {
    const labelDate = toLabelFromParam(toMonthParam(selectedMonth));
    return labelDate ? new Date(labelDate) : normalizeMonthDate(new Date());
  }, [selectedMonth]);
  const minSelectableDate = null;
  const maxSelectableDate = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 0);
  }, []);

  const handleMonthSelect = (date) => {
    if (!date) return;
    const normalized = normalizeMonthDate(date);
    if (!normalized) return;
    if (maxSelectableDate && normalized > maxSelectableDate) {
      toast.error("Selected month is out of range");
      return;
    }
    setSelectedMonth(formatMonthLabel(normalized));
    setIsCalendarOpen(false);
  };

  const handleExport = useCallback(
    async (type) => {
      const monthParam = toMonthParam(selectedMonth);
      if (!monthParam) {
        toast.error("Select a month before exporting");
        return;
      }

      const exporter =
        type === "pdf"
          ? apiCall?.monitoring?.exportPdf
          : apiCall?.monitoring?.exportCsv;

      if (!exporter) {
        toast.error("Export is unavailable");
        return;
      }

      try {
        const result = await exporter(monthParam);
        if (result?.detail) {
          toast.error(result.detail);
          return;
        }
        if (result?.url) {
          window.open(result.url, "_blank", "noopener,noreferrer");
          return;
        }
        toast.error("No export link received");
      } catch (error) {
        console.error("Export failed:", error);
        const detail =
          error?.detail ||
          error?.response?.data?.detail ||
          error?.data?.detail ||
          error?.message;
        toast.error(detail || "Export failed");
      }
    },
    [apiCall?.monitoring, selectedMonth]
  );

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
      <div className="flex items-center gap-2">
        <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              onClick={() => setIsCalendarOpen((open) => !open)}
              className="flex w-48 items-center justify-between rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-black hover:bg-gray-50 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              <span>{selectedMonth}</span>
              <CalendarIcon className="h-4 w-4 text-gray-500" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto rounded-md border border-gray-200 bg-white p-0" align="start">
            <Calendar
              mode="single"
              selected={selectedDate ?? normalizeMonthDate(new Date())}
              defaultMonth={selectedDate ?? normalizeMonthDate(new Date())}
              onSelect={handleMonthSelect}
              captionLayout="dropdown"
              toDate={maxSelectableDate ?? undefined}
              disabled={(date) =>
                maxSelectableDate && date > maxSelectableDate
              }
            />
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleExport("csv")}
          className="cursor-pointer px-4 py-2 border border-gray-300 rounded-md text-gray-700 text-sm font-medium hover:bg-gray-50"
        >
          CSV
        </button>
        <button
          onClick={() => handleExport("pdf")}
          className="cursor-pointer px-4 py-2 border border-gray-300 rounded-md text-gray-700 text-sm font-medium hover:bg-gray-50"
        >
          PDF
        </button>
        <button className="cursor-pointer px-4 py-2 border border-gray-300 rounded-md text-gray-700 text-sm font-medium hover:bg-gray-50">
          Settings
        </button>
      </div>
    </div>
  );
}
