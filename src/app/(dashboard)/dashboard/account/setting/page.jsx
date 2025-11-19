"use client";

import DataSourceSection from "@/components/dashboard/account/setting/data-source-section";
import NotificationPreferencesSection from "@/components/dashboard/account/setting/notification-preferences-section";
import ProfileSection from "@/components/dashboard/account/setting/profile-section";
import SecuritySection from "@/components/dashboard/account/setting/security-section";
import DangerZoneSection from "@/components/dashboard/account/setting/danger-zone-section";
import { useEffect, useState } from "react";
import { getProfile } from "@/api/account";
import { loader } from "@/lib/loader";

export default function AccountSettings() {
  const [accountDetails, setAccountDetails] = useState({
    profile: {},
    notifications: {},
    stripeConnection: {},
    security: {},
    sessions: {},
  });
  
  useEffect(() => {
    setTimeout(() => loader.show(), 0);
    const tokenData = localStorage.getItem("tokens");
    const access_token = tokenData
      ? JSON.parse(tokenData)?.access_token?.trim()
      : null;

    if (!access_token) {
      loader.hide();
      return;
    }

    getProfile(access_token)
      .then((res) => {
        loader.hide();
        if (res?.profile) {
          setAccountDetails({
            profile: res.profile,
            notifications: res.notifications,
            stripeConnection: res.stripe_connection,
            security: res.security,
            sessions: res.sessions,
          });
        }
      })
      .catch((e) => {
        loader.hide();
        setAccountDetails({
          profile: {},
          notifications: {},
          stripeConnection: {},
          security: {},
          sessions: {},
        });
        console.log("Error fetching profile:", e);
      });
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
          <ProfileSection profile={accountDetails?.profile} />
          <DataSourceSection stripeConnection={accountDetails?.stripeConnection} />
          <NotificationPreferencesSection />
          <SecuritySection />
          <DangerZoneSection />
        </div>
      </div>
    </div>
  );
}
