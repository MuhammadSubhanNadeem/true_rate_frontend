"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/hooks/useStore";
import toast from "react-hot-toast";

export default function DisableTwoFactorDialog({ open, onOpenChange }) {
  const { apiCall } = useStore();
  const [otpCode, setOtpCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleVerify = async () => {
    if (otpCode.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }

    setIsSubmitting(true);
    try {
      if (apiCall?.account?.toggle2FAHandler) {
        const success = await apiCall.account.toggle2FAHandler(
          false, // disabled
          otpCode,
          null // no secret needed for disabling
        );
        if (success) {
          onOpenChange(false);
          setOtpCode("");
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-black">
            Disable Two-Factor Authentication
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <p className="text-sm text-gray-700">
              Enter the 6-digit code from your authenticator app to verify and
              disable 2FA.
            </p>
            <Input
              value={otpCode}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                setOtpCode(val);
              }}
              placeholder="000000"
              className="text-center text-2xl tracking-widest text-black"
              maxLength={6}
            />
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 text-gray-700 rounded-md border border-gray-300 px-8 py-4 hover:bg-gray-200 cursor-pointer text-md"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 rounded-md px-8 py-4 bg-red-500 hover:bg-red-600 cursor-pointer text-md border-none text-white"
              onClick={handleVerify}
              disabled={otpCode.length !== 6 || isSubmitting}
            >
              {isSubmitting ? "Verifying..." : "Verify & Disable"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
