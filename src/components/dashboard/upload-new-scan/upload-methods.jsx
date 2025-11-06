import { UploadOptionCard } from "./upload-option-card";
import { FileUploadArea } from "./file-upload-area";
import Image from "next/image";

export function UploadMethods() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Connect Stripe */}
      <UploadOptionCard
        icon="/dashboard/upload/chain.svg"
        title="Connect Stripe (Recommended)"
        description="Automatic analysis in 60 seconds"
        actionLabel="Connect Stripe Account"
        action={() => console.log("Connect Stripe")}
      />

      {/* Upload CSV */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="w-11 h-11 flex items-center justify-center mb-5 bg-blue-500/15 rounded-md">
              <Image
                src={"/dashboard/upload/csv.svg"}
                width={18}
                height={18}
                alt="Upload Icon"
              />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">
              Upload CSV File
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-6">
              Works with any processor
            </p>
          </div>
        </div>

        <FileUploadArea title="Choose File or drag & drop" subtitle="" />

        <p className="text-xs sm:text-sm text-gray-700 mt-4">
          Supports .csv, max size 10MB
        </p>
      </div>
    </div>
  );
}
