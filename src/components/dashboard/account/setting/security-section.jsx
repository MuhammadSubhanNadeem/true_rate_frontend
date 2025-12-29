"use client";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";
import { useEffect, useState } from "react";
import ChangePasswordDialog from "./change-password-dialog";
import TwoFactorDialog from "./two-factor-dialog";
import DisableTwoFactorDialog from "./disable-two-factor-dialog";
import * as speakeasy from "speakeasy";
export default function SecuritySection({ security, sessions }) {
  const [secret, setSecret] = useState(null);
  const [isChangeOpen, setIsChangeOpen] = useState(false);
  const [is2FAOpen, setIs2FAOpen] = useState(false);
  const [isDisable2FAOpen, setIsDisable2FAOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    // console.log(security, sessions);
  }, [security]);
  function enable2FAHandler() {
    const secret = speakeasy.generateSecret({ length: 20 }).base32;
    setSecret(secret);
    setIs2FAOpen(true);
  }
  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <h2 className="text-lg sm:text-xl font-semibold text-black mb-6">
        Security
      </h2>

      {/* Password */}
      <div className="mb-8 pb-5 border-b border-gray-200 flex items-center justify-between gap-5">
        <div className="flex flex-col items-start justify-center gap-1">
          <h3 className="text-base font-medium text-black">Password</h3>
          <p className="text-sm text-gray-700">
            Last changed:{" "}
            {security?.last_password_change
              ? new Date(security.last_password_change).toLocaleDateString(
                  "en-US",
                  {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  }
                )
              : "Not Changed Yet"}
          </p>
        </div>
        <Button
          variant="outline"
          className={
            "text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-5 hover:bg-gray-200"
          }
          onClick={() => setIsChangeOpen(true)}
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
            <span className="text-gray-700">
              Status: {security?.two_factor_enabled ? "Enabled" : "Disabled"}
            </span>
          </div>
          {security?.two_factor_enabled ? (
            <Button
              onClick={() => setIsDisable2FAOpen(true)}
              className={
                "text-red-500 border border-red-500 bg-transparent hover:bg-red-200/50 rounded-md px-8 py-5 cursor-pointer"
              }
            >
              Disable 2FA
            </Button>
          ) : (
            <Button
              onClick={enable2FAHandler}
              className={
                "bg-accent hover:bg-accent/90 cursor-pointer rounded-md py-5 px-8 text-md"
              }
            >
              Enable 2FA
            </Button>
          )}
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
        <div
          className="space-y-2 mb-4"
          style={{
            maxHeight: expanded ? 200 : "auto",
            overflowY: expanded ? "auto" : "visible",
          }}
        >
          {Array.isArray(sessions) && sessions.length > 0 ? (
            (() => {
              const displayed = expanded ? sessions : sessions.slice(0, 3);

              const formatLastSeen = (iso) => {
                if (!iso) return "";
                try {
                  const then = new Date(iso);
                  const now = new Date();
                  const diff = Math.floor((now - then) / 1000); // seconds
                  if (diff < 60) return `${diff} sec ago`;
                  const mins = Math.floor(diff / 60);
                  if (mins < 60) return `${mins} min${mins > 1 ? "s" : ""} ago`;
                  const hrs = Math.floor(mins / 60);
                  if (hrs < 24) return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
                  const days = Math.floor(hrs / 24);
                  if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;
                  return then.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  });
                } catch (e) {
                  return "";
                }
              };

              return (
                <>
                  {displayed.map((s) => {
                    const isCurrent = !!s.current;
                    const dotClass = isCurrent ? "bg-green-500" : "bg-gray-300";

                    const maxLen = 20;
                    const deviceName = s.device || "Unknown device";
                    const shortDevice =
                      deviceName.length > maxLen
                        ? deviceName.slice(0, maxLen - 3) + "..."
                        : deviceName;

                    return (
                      <div className="flex items-center gap-2" key={s.id}>
                        <span
                          className={`inline-block w-2 h-2 ${dotClass} rounded-full`}
                        ></span>
                        <span className="text-sm text-black" title={deviceName}>
                          {shortDevice}
                          {isCurrent
                            ? " (current)"
                            : ` (${formatLastSeen(s.last_seen_at)})`}
                        </span>
                      </div>
                    );
                  })}
                </>
              );
            })()
          ) : (
            <div className="text-sm text-gray-700">No active sessions</div>
          )}
        </div>
        {sessions.length > 3 && (
          <div className="mt-2">
            <Button
              className="text-xs font-normal bg-transparent cursor-pointer text-gray-500 p-0 hover:bg-transparent hover:text-gray-900"
              onClick={() => setExpanded((p) => !p)}
            >
              {expanded
                ? "Show less"
                : `Show more (${sessions.length - 3} more)`}
            </Button>
          </div>
        )}
      </div>

      {/* API Keys */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-base font-medium text-black mb-1">API Keys</h3>
            <p className="text-sm text-gray-700">No API keys created</p>
          </div>
          <Button
            className={
              "bg-accent hover:bg-accent/90 cursor-pointer rounded-md py-5 px-8 text-md"
            }
          >
            Generate API Key
          </Button>
        </div>
      </div>

      <ChangePasswordDialog
        open={isChangeOpen}
        onOpenChange={setIsChangeOpen}
      />
      <TwoFactorDialog
        open={is2FAOpen}
        onOpenChange={setIs2FAOpen}
        secret={secret}
      />
      <DisableTwoFactorDialog
        open={isDisable2FAOpen}
        onOpenChange={setIsDisable2FAOpen}
      />
    </section>
  );
}
