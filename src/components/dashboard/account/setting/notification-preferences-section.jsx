"use client";

import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Checkbox } from "../../../../components/ui/checkbox";

export default function NotificationPreferencesSection() {
  const [preferences, setPreferences] = useState({
    emailReportReady: true,
    emailUploadDue: true,
    monthlyReports: true,
    slackNotifications: false,
  });

  const handleCheckedChange = (key, value) => {
    // Normalize to boolean
    setPreferences((prev) => ({ ...prev, [key]: value === true }));
  };

  const handleSavePreferences = () => {
    console.log("Preferences saved:", preferences);
  };

  const items = [
    { key: "emailReportReady", label: "Email when report is ready" },
    { key: "emailUploadDue", label: "Email when upload is due" },
    { key: "monthlyReports", label: "Monthly monitoring reports" },
    { key: "slackNotifications", label: "Slack notifications" },
  ];

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <h2 className="text-lg sm:text-xl font-semibold text-black mb-6">
        Notification Preferences
      </h2>

      <div className="space-y-4 mb-6">
        {items.map(({ key, label }) => {
          const id = `pref-${key}`;
          return (
            <div key={key} className="flex items-center gap-3">
              {/* Checkbox handles clicks on both box and icon */}
              <Checkbox
                id={id}
                checked={preferences[key]}
                onCheckedChange={(val) => handleCheckedChange(key, val)}
                className="cursor-pointer data-[state=checked]:bg-accent data-[state=checked]:border-accent"
              />
              <label
                htmlFor={id}
                className="text-sm text-gray-700 cursor-pointer select-none"
              >
                {label}
              </label>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <Button
          onClick={handleSavePreferences}
          className="bg-accent hover:bg-accent/90 cursor-pointer rounded-md py-5 px-8 text-md"
        >
          Save Preferences
        </Button>
      </div>
    </section>
  );
}
