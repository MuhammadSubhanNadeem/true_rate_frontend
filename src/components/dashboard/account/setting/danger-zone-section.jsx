"use client";

import { Button } from "../../../../components/ui/button";
import { useState } from "react";
import ChangePasswordDialog from "./change-password-dialog";

export default function DangerZoneSection() {
  const [isChangeOpen, setIsChangeOpen] = useState(false);
  return (
    <section className="bg-white border border-red-200 rounded-lg p-6 sm:p-8">
      <h2 className="text-lg sm:text-xl font-semibold text-red-600 mb-2">
        Danger Zone
      </h2>
      <p className="text-sm text-gray-700 mb-6">
        These actions cannot be undone.
      </p>

      <div className="space-y-3">
        <Button
          variant="danger-outline"
          className={
            "w-full text-red-500 border border-red-500 rounded-md cursor-pointer px-8 py-5 hover:bg-red-200/50 flex items-center justify-start"
          }
          onClick={() => setIsChangeOpen(true)}
        >
          Change Password
        </Button>
        <Button
          variant="danger-outline"
          className={
            "w-full text-red-500 border border-red-500 rounded-md cursor-pointer px-8 py-5 hover:bg-red-200/50 flex items-center justify-start"
          }
        >
          Download All Data
        </Button>
        <Button
          variant="danger-outline"
          className={
            "w-full text-red-500 border border-red-500 rounded-md cursor-pointer px-8 py-5 hover:bg-red-200/50 flex items-center justify-start"
          }
        >
          Delete Account
        </Button>
      </div>
      <ChangePasswordDialog
        open={isChangeOpen}
        onOpenChange={setIsChangeOpen}
      />
    </section>
  );
}
