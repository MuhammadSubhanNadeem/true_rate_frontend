import { useRef, useState } from "react";
import Image from "next/image";

export function FileUploadArea({ title, subtitle }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleDragEnter = e => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragOver = e => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = e => {
    e.preventDefault();
    setIsDragging(false);
  };
  const handleDrop = e => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length) {
      inputRef.current.files = files; // optional: set input’s files
      console.log("Dropped files:", files);
      // then call your change/upload handler
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = e => {
    console.log("Selected via input:", e.target.files);
  };

  return (
    <div
      onClick={handleClick}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border-2 border-dotted rounded-lg p-8 sm:p-12 text-center transition-colors duration-200 cursor-pointer ${
        isDragging
          ? "border-orange-500 bg-orange-50"
          : "border-gray-300 bg-gray-50"
      }`}
    >
      <div className="flex justify-center mb-4">
        <Image
          src={"/dashboard/upload/upload.svg"}
          width={40}
          height={40}
          alt="Upload Icon"
        />
      </div>
      <p className="text-black font-medium text-sm sm:text-base mb-1">{title}</p>
      {subtitle && (
        <p className="text-gray-700 text-xs sm:text-sm">{subtitle}</p>
      )}
      <input
        ref={inputRef}
        type="file"
        onChange={handleChange}
        className="hidden"
        accept=".csv"
      />
    </div>
  );
}
