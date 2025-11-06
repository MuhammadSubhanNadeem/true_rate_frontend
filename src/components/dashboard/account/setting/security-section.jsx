"use client";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";

export default function SecuritySection() {
  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <h2 className="text-lg sm:text-xl font-semibold text-black mb-6">
        Security
      </h2>

      {/* Password */}
      <div className="mb-8 pb-5 border-b border-gray-200 flex items-center justify-between gap-5">
        <div className="flex flex-col items-start justify-center gap-1">
          <h3 className="text-base font-medium text-black">Password</h3>
          <p className="text-sm text-gray-700">Last changed: Sep 15, 2025</p>
        </div>
        <Button
          variant="outline"
          className={
            "text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-5 hover:bg-gray-200"
          }
        >
          Change Password
        </Button>
      </div>

      {/* 2FA */}
      <div className="mb-8 pb-5 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-base font-medium text-black mb-2">
              Two-Factor Authentication (2FA)
            </h3>
            <span className="text-gray-700">Status: Disabled</span>
          </div>
          <Button
            className={
              "bg-accent hover:bg-accent/90 cursor-pointer rounded-md py-5 px-8 text-md"
            }
          >
            Enable 2FA
          </Button>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="mb-8 pb-8 border-b border-gray-200">
        <div className="w-full flex items-center justify-between">
          <h3 className="text-base font-medium text-black mb-4">
            Active Sessions
          </h3>
          <Button
            variant="outline"
            className={
              "text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-5 hover:bg-gray-200"
            }
          >
            Sign Out All Other Sessions
          </Button>
        </div>
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="text-sm text-black">Chrome on Mac (current)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-gray-300 rounded-full"></span>
            <span className="text-sm text-black">
              Safari on iPhone (2 hours ago)
            </span>
          </div>
        </div>
      </div>

      {/* API Keys */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-base font-medium text-black mb-1">API Keys</h3>
            <p className="text-sm text-gray-700">No API keys created</p>
          </div>
          <Button className={"bg-accent hover:bg-accent/90 cursor-pointer rounded-md py-5 px-8 text-md"}>Generate API Key</Button>
        </div>
      </div>
    </section>
  );
}
