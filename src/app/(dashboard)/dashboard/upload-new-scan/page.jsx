"use client";

/**
 * Upload Page - Restored Original UI
 *
 * Integration logic runs in background:
 * - Wizard session created automatically when needed
 * - Polling happens behind the scenes
 * - User sees original simple UI
 */

import { ConnectionStatus } from "@/components/dashboard/upload-new-scan/connection-status";
import { HeaderSection } from "@/components/dashboard/upload-new-scan/header-section";
import { MonthlyUploadSection } from "@/components/dashboard/upload-new-scan/monthly-upload-section";
import { UploadMethods } from "@/components/dashboard/upload-new-scan/upload-methods";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="w-full mx-auto">
        <HeaderSection />
        <section className="mb-8 sm:mb-12">
          <UploadMethods />
        </section>
        <section className="mb-8 sm:mb-12">
          <ConnectionStatus />
        </section>
        <section>
          <MonthlyUploadSection />
        </section>
      </div>
    </div>
  );
}
