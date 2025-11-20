"use client";

import { useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Checkbox } from "../../../../components/ui/checkbox";
import { updateProfile } from "@/api/account";
import { loader } from "@/lib/loader";

export default function NotificationPreferencesSection({
  notifications,
  profile,
  onUpdate,
}) {
  const [preferences, setPreferences] = useState({
    report_ready: true,
    upload_due: true,
    monitoring_report: true,
    billing_alerts: false,
  });

  useEffect(() => {
    if (notifications) {
      setPreferences({
        report_ready: notifications.report_ready ?? true,
        upload_due: notifications.upload_due ?? true,
        monitoring_report: notifications.monitoring_report ?? true,
        billing_alerts: notifications.billing_alerts ?? false,
      });
    }
  }, [notifications]);

  const handleCheckedChange = (key, value) => {
    // Normalize to boolean
    setPreferences((prev) => ({ ...prev, [key]: value === true }));
  };

  const handleSavePreferences = async () => {
    try {
      loader.show();
      const tokenData = localStorage.getItem("tokens");
      const access_token = tokenData
        ? JSON.parse(tokenData).access_token
        : null;

      if (!access_token) {
        loader.hide();
        console.error("No access token found");
        return;
      }

      const payload = {
        profile: {
          first_name: profile?.first_name || "",
          last_name: profile?.last_name || "",
          company: profile?.company || "",
          phone: profile?.phone || "",
        },
        notifications: preferences,
      };

      await updateProfile(access_token, payload);
      loader.hide();
      console.log("Notification preferences saved successfully");

      // Notify parent to refresh data
      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      loader.hide();
      console.error("Error saving notification preferences:", error);
    }
  };

  const items = [
    { key: "report_ready", label: "Email when report is ready" },
    { key: "upload_due", label: "Email when upload is due" },
    { key: "monitoring_report", label: "Monthly monitoring reports" },
    { key: "billing_alerts", label: "Billing alerts" },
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
