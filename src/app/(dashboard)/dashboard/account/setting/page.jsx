"use client";

import DataSourceSection from "@/components/dashboard/account/setting/data-source-section";
import NotificationPreferencesSection from "@/components/dashboard/account/setting/notification-preferences-section";
import ProfileSection from "@/components/dashboard/account/setting/profile-section";
import SecuritySection from "@/components/dashboard/account/setting/security-section";
import DangerZoneSection from "@/components/dashboard/account/setting/danger-zone-section";

export default function AccountSettings() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="w-full mx-auto">
        {/* Header */}
        <div className="mt-10 md:mt-0">
          <h1 className="text-2xl sm:text-3xl font-semibold text-black mb-2">
            Account Settings
          </h1>
          <p className="text-gray-700">
            Manage your profile, data connections, and preferences.
          </p>
        </div>
        <hr className="w-full h-[2px] bg-gray-200 my-6 sm:my-10"/>
        {/* Sections */}
        <div className="space-y-6 sm:space-y-8">
          <ProfileSection />
          <DataSourceSection />
          <NotificationPreferencesSection />
          <SecuritySection />
          <DangerZoneSection />
        </div>
      </div>
    </div>
  );
}
