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
    // State definitions
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState("");
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isSimulating, setIsSimulating] = useState(false);
    const [isReady, setIsReady] = useState(false);
    const [isRealUploading, setIsRealUploading] = useState(false);
    const [currentFile, setCurrentFile] = useState(null); // Store the actual file object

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
      setCurrentFile(file); // Store the file object
      setIsSimulating(true);
      setUploadProgress(0);
      setIsReady(false);
      if (setFile) setFile(file);

      // Simulated progress for "reading" the file
      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        setUploadProgress(progress);

        if (progress >= 100) {
          clearInterval(interval);
          setIsSimulating(false);
          setIsReady(true);
        }
      }, 50);
    };

    const hideDefaultText = isSimulating || fileName;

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
                style={{ width: `${uploadProgress}%` }}
              />
            </div>

            <p className="text-xs text-gray-600 mt-1">{uploadProgress}%</p>
            {isReady && typeof uploadCsvApiHandler === "function" && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsRealUploading(true);
                  setUploadProgress(0);

                  uploadCsvApiHandler(currentFile, (progress) => {
                    setUploadProgress(progress);
                  })
                    .then((result) => {
                      if (result !== false) {
                        setFileName("");
                        setCurrentFile(null);
                        setIsReady(false);
                        setUploadProgress(0);
                        if (setFile) {
                          setFile(null);
                        }
                      }
                    })
                    .finally(() => {
                      setIsRealUploading(false);
                    });
                }}
                disabled={isRealUploading}
                className="max-w-46 w-46 min-w-32 h-12 text-accent font-bold border-2 border-accent rounded-md hover:bg-accent/10 transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isRealUploading ? "Sending..." : "Send CSV"}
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
