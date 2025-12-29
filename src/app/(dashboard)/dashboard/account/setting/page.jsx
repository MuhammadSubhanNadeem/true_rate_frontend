"use client";

import DataSourceSection from "@/components/dashboard/account/setting/data-source-section";
import NotificationPreferencesSection from "@/components/dashboard/account/setting/notification-preferences-section";
import ProfileSection from "@/components/dashboard/account/setting/profile-section";
import SecuritySection from "@/components/dashboard/account/setting/security-section";
import DangerZoneSection from "@/components/dashboard/account/setting/danger-zone-section";
import { useStore } from "@/hooks/useStore";
import { useCallback, useEffect } from "react";

export default function AccountSettings() {
  const { apiCall } = useStore();

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Dashboard | Account Settings";
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="w-full mx-auto">
        <div className="mt-10 md:mt-0">
          <h1 className="mb-2 text-3xl font-bold text-black sm:text-4xl">
            Account Settings
          </h1>
          <p className="text-gray-700">
            Manage your profile, data connections, and preferences.
          </p>
        </div>

        <hr className="w-full h-[2px] bg-gray-200 my-6 sm:my-10" />

        <div className="space-y-6 sm:space-y-8">
          <ProfileSection
            profile={apiCall?.account?.profile}
            notifications={apiCall?.account?.notifications}
            onUpdate={() =>
              apiCall?.account?.fetchProfile && apiCall.account.fetchProfile()
            }
          />
          <DataSourceSection
            stripeConnection={apiCall?.account?.stripe_connection}
            onConnect={() =>
              apiCall?.account?.connectStripeHandler &&
              apiCall.account.connectStripeHandler()
            }
            onDisconnect={() =>
              apiCall?.account?.disconnectStripeHandler &&
              apiCall.account.disconnectStripeHandler()
            }
          />
          <NotificationPreferencesSection
            notifications={apiCall?.account?.notifications}
            profile={apiCall?.account?.profile}
            onUpdate={() =>
              apiCall?.account?.fetchProfile && apiCall.account.fetchProfile()
            }
          />
          <SecuritySection
            security={apiCall?.account?.security}
            sessions={apiCall?.account?.sessions}
          />
          <DangerZoneSection
            stripeConnection={apiCall?.account?.stripe_connection}
          />
        </div>
      </div>
    </div>
  );
}
