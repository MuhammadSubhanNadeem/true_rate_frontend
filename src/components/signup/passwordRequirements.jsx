"use client";

import { Check, X } from "lucide-react";

export default function PasswordRequirements({ password = "" }) {
  const checks = {
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const requirementItem = (label, isValid) => {
    return (
      <div className="flex items-center gap-2 text-sm">
        {isValid ? (
          <Check className="text-green-500 h-4 w-4" />
        ) : (
          <X className="text-red-500 h-4 w-4" />
        )}
        <span className={isValid ? "text-green-600" : "text-gray-500"}>
          {label}
        </span>
      </div>
    );
  };

  return (
    <div className="mt-2 space-y-1">
      {requirementItem("At least 12 characters", checks.length)}
      {requirementItem("At least one uppercase letter", checks.uppercase)}
      {requirementItem("At least one lower letter", checks.lowercase)}
      {requirementItem("At least one number", checks.number)}
      {requirementItem("At least one special character", checks.special)}
    </div>
  );
}
