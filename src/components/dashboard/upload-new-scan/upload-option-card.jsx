"use client";

import Image from "next/image";

export function UploadOptionCard({
  icon,
  title,
  description,
  action,
  actionLabel,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 h-full flex flex-col">
      <div className="w-11 h-11 flex items-center justify-center mb-5 bg-purple-500/15 rounded-md">
        <Image
          src={icon}
          width={20}
          height={20}
          alt="Upload Icon"
        />
      </div>
      <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-gray-700 mb-6">
        {description}
      </p>
      {action && (
        <button
          onClick={action}
          className="w-full bg-accent hover:bg-accent/90 text-white font-medium py-3 px-4 rounded-md cursor-pointer transition-colors duration-200"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
