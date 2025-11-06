import Image from "next/image";
import { FileUploadArea } from "./file-upload-area";

export function MonthlyUploadSection() {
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
              Monthly Upload - October 2025
            </h3>
            <span className="inline-block bg-orange-500/15 text-orange-800 text-xs sm:text-sm font-medium px-2.5 py-0.5 rounded">
              Due Soon
            </span>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-black font-medium text-sm sm:text-base mb-1">
          Upload Due: Nov 1, 2025
        </p>
        <p className="text-gray-700 text-xs sm:text-sm">
          Upload your October transaction CSV to calculate this month's verified
          savings.
        </p>
      </div>

      <FileUploadArea
        title="Drag & Drop October CSV"
        subtitle="Choose File or drag & drop"
      />

      <div className="mt-6 text-center">
        <a
          href="#"
          className="text-orange-500 hover:text-orange-600 font-medium text-sm sm:text-base transition-colors duration-200"
        >
          View Export Guide for Your Processor
        </a>
      </div>
    </div>
  );
}
