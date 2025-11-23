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

export default function MfaLoginDialog({ open, onOpenChange, onSubmit }) {
  const [otpCode, setOtpCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (otpCode.length !== 6) return;

    setIsSubmitting(true);
    try {
      await onSubmit(otpCode);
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
            Two-Factor Authentication
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-2">
            <p className="text-sm text-gray-700">
              Please enter the 6-digit code from your authenticator app to
              access your account.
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
              autoFocus
            />
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1 text-gray-700 rounded-md border border-gray-300 px-8 py-4 hover:bg-gray-200 cursor-pointer text-md"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 rounded-md px-8 py-4 bg-accent hover:bg-accent/90 cursor-pointer text-md border-none text-white"
              disabled={otpCode.length !== 6 || isSubmitting}
            >
              {isSubmitting ? "Verifying..." : "Verify"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
