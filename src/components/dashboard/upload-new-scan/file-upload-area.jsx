import { forwardRef, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FileSpreadsheet } from "lucide-react";

export const FileUploadArea = forwardRef(
  (
    {
      title,
      subtitle,
      className,
      isDraggingFile,
      setFile,
      uploadCsvApiHandler,
    },
    ref
  ) => {
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState("");
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
      if (isDraggingFile !== undefined) {
        setIsDragging(isDraggingFile);
      }
    }, [isDraggingFile]);

    const handleDragEnter = (e) => {
      e.preventDefault();
      setIsDragging(true);
    };
    const handleDragOver = (e) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = (e) => {
      e.preventDefault();
      setIsDragging(false);
    };

    const handleDrop = async (e) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        startUpload(file);
      }
    };

    const handleClick = () => {
      ref.current?.click();
    };

    const handleChange = (e) => {
      const file = e.target.files[0];
      if (file) startUpload(file);
    };

    const startUpload = async (file) => {
      setFileName(file.name);
      setIsUploading(true);
      setUploadProgress(0);
      if (setFile) setFile(file);
      // =============================
      // SIMULATED UPLOAD PROGRESS BAR
      // Replace this with your actual API call below
      // =============================

      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        setUploadProgress(progress);

        if (progress >= 100) {
          clearInterval(interval);
          setIsUploading(false);
        }
      }, 100);

      // =============================
      // REAL API UPLOAD (replace above block)
      // For example using axios:
      //
      // const formData = new FormData();
      // formData.append("file", file);
      //
      // await axios.post('/api/upload', formData, {
      //   onUploadProgress: (e) => {
      //     const percent = Math.round((e.loaded / e.total) * 100);
      //     setUploadProgress(percent);
      //   }
      // })
      // .finally(() => setIsUploading(false));
      // =============================
    };

    const hideDefaultText = isUploading || fileName;

    return (
      <div
        onClick={handleClick}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dotted rounded-lg p-8 sm:p-12 text-center cursor-pointer transition-all duration-200 
        ${
          isDragging
            ? "border-orange-500 bg-orange-50"
            : "border-gray-300 bg-gray-50"
        }
        ${className}
      `}
      >
        {/* Default Text (Hidden When Uploading / Uploaded) */}
        {!hideDefaultText && (
          <>
            {/* Upload Icon */}
            <div className="flex justify-center mb-4">
              <Image
                src={"/dashboard/upload/upload.svg"}
                width={40}
                height={40}
                alt="Upload Icon"
              />
            </div>

            <p className="text-black font-medium text-sm sm:text-base mb-1">
              {title}
            </p>
            {subtitle && (
              <p className="text-gray-700 text-xs sm:text-sm">{subtitle}</p>
            )}
          </>
        )}

        {/* File Name & Progress Bar */}
        {fileName && (
          <div className="flex flex-col items-center justify-center gap-1">
            <FileSpreadsheet
              size={32}
              className="text-gray-600"
              aria-label="CSV file"
            />
            <p className="text-sm font-medium text-gray-800">{fileName}</p>

            {/* Progress Bar */}
            <div className="mt-3 w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-500 transition-all duration-200"
                style={{ width: `${uploadProgress * 2}%` }}
              />
            </div>

            <p className="text-xs text-gray-600 mt-1">{uploadProgress}%</p>
            {typeof uploadCsvApiHandler === "function" && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation(); // IMPORTANT FIX
                  uploadCsvApiHandler();
                }}
                className="max-w-46 w-46 min-w-32 h-12 text-accent font-bold border-2 border-accent rounded-md hover:bg-accent/10 transition-colors duration-150 cursor-pointer"
              >
                Send CSV
              </button>
            )}
          </div>
        )}

        {/* Hidden Input */}
        <input
          ref={ref}
          type="file"
          onChange={handleChange}
          accept=".csv"
          className="hidden"
        />
      </div>
    );
  }
);
