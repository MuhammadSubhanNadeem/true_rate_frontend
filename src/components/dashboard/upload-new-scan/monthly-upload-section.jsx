import Image from "next/image";
import { FileUploadArea } from "./file-upload-area";
import { useStore } from "@/hooks/useStore";
import { uploadCsv } from "@/api/upload";
import toast from "react-hot-toast";
import { useRef } from "react";
import { getNextValidDateFormatted } from "@/helper/getNextValidDateFormated";

function getMonthName(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const extractedMonth = date.toLocaleDateString("en-US", {
    month: "long",
    timeZone: "UTC",
  });
  return extractedMonth === "Invalid Date" ? "" : extractedMonth;
}

function getMonthYear(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const formatted = date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return formatted === "Invalid Date" ? "" : formatted;
}

function formatDueDate(dateStr) {
  if (!dateStr) return "--";
  const date = new Date(dateStr);
  const formatted = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return formatted === "Invalid Date" ? "--" : formatted;
}

export function MonthlyUploadSection({ monitoringReport }) {
  const { user } = useStore();
  const fileInputRef = useRef(null);

  const windowInfo = monitoringReport?.window;
  const monthName = getMonthName(windowInfo?.start_date) || new Date().toLocaleString('en-US', { month: 'long' });
  const monthYear = getNextValidDateFormatted(windowInfo?.start_date) || new Date().toLocaleString('en-US', { month: 'long' }) + " " + new Date().getFullYear();
  const dueDate = getNextValidDateFormatted(windowInfo?.end_date);

  // Upload handler for monthly monitoring CSV
  const handleMonthlyUpload = async (file, onProgress) => {
    try {
      const merchantId = user?.merchant_id;

      if (!merchantId) {
        toast.error("Merchant ID not found. Please log in again.");
        return false;
      }

      // Call the upload API
      await uploadCsv(file, merchantId, "auto", onProgress);

      // Show success message
      toast.success("File uploaded successfully!");

      return true;
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(error.message || "Failed to upload file. Please try again.");
      return false;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-11 h-11 flex items-center justify-center bg-orange-500/15 rounded-md">
            <Image
              src={"/dashboard/upload/timer.svg"}
              width={18}
              height={18}
              alt="Upload Icon"
            />
          </div>
          <div className="flex flex-col items-start justify-center gap-1">
            <h3 className="text-lg sm:text-xl font-semibold text-black">
              Monthly Upload - {monthYear}
            </h3>
            <span className="inline-block bg-orange-500/15 text-orange-800 text-xs sm:text-sm font-medium px-2.5 py-0.5 rounded">
              Due Soon
            </span>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-black font-medium text-sm sm:text-base mb-1">
          Upload Due: {dueDate}
        </p>
        <p className="text-gray-700 text-xs sm:text-sm">
          Upload your {monthName} transaction CSV to calculate this month's
          verified savings.
        </p>
      </div>

      <FileUploadArea
        ref={fileInputRef}
        title={`Drag & Drop ${monthName} CSV`}
        subtitle="Choose File or drag & drop"
        uploadCsvApiHandler={handleMonthlyUpload}
      />

      {/* <div className="mt-6 text-center">
        <a
          href="/dashboard/upload-new-scan"
          className="text-orange-500 hover:text-orange-600 font-medium text-sm sm:text-base transition-colors duration-200"
        >
          View Export Guide for Your Processor
        </a>
      </div> */}
    </div>
  );
}
