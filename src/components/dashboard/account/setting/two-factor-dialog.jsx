"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check } from "lucide-react";
import QRCode from "qrcode";
import { useStore } from "@/hooks/useStore";
import toast from "react-hot-toast";

export default function TwoFactorDialog({ open, onOpenChange, secret }) {
  const { apiCall } = useStore();
  const [step, setStep] = useState(1);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open && secret) {
      setStep(1);
      setOtpCode("");
      setCopied(false);
      generateQRCode(secret);
    }
  }, [open, secret]);

  const generateQRCode = async (secretKey) => {
    try {
      const otpauthUrl = `otpauth://totp/TrueRate:${apiCall?.account?.profile?.email}?secret=${secretKey}&issuer=TrueRate`;
      const url = await QRCode.toDataURL(otpauthUrl);
      setQrCodeUrl(url);
    } catch (err) {
      console.error("Error generating QR code:", err);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(secret);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Secret copied to clipboard");
  };

  const handleVerify = async () => {
    if (otpCode.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }

    setIsSubmitting(true);
    try {
      if (apiCall?.account?.toggle2FAHandler) {
        const success = await apiCall.account.toggle2FAHandler(
          true,
          otpCode,
          secret
        );
        if (success) {
          onOpenChange(false);
        }
        // If success is false, the handler already showed the error toast,
        // and we keep the dialog open so the user can try again.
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
          <DialogTitle className={"text-black"}>
            Enable Two-Factor Authentication
          </DialogTitle>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-6 py-4">
            <div className="space-y-2 text-center">
              <p className="text-sm text-muted-foreground">
                Scan this QR code with your authenticator app (like Google
                Authenticator or Authy).
              </p>
              {qrCodeUrl && (
                <div className="flex justify-center my-4">
                  <img
                    src={qrCodeUrl}
                    alt="2FA QR Code"
                    className="w-48 h-48"
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-700">Or enter code manually:</p>
              <div className="flex gap-2">
                <Input
                  value={secret || ""}
                  readOnly
                  className="!focus:border-transparent !focus:ring-2 !focus:ring-accent !selection:accent text-black selection:bg-accent"
                />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleCopy}
                  className="shrink-0 hover:bg-gray-200 cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-black" />
                  )}
                </Button>
              </div>
            </div>

            <Button
              className="w-full bg-accent cursor-pointer hover:bg-accent/90"
              onClick={() => setStep(2)}
            >
              Next
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <p className="text-sm text-gray-700">
                Enter the 6-digit code from your authenticator app to verify and
                enable 2FA.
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
                onClick={() => setStep(1)}
                disabled={isSubmitting}
              >
                Back
              </Button>
              <Button
                className="flex-1 rounded-md px-8 py-4 bg-accent hover:bg-accent/90 cursor-pointer text-md border-none text-white"
                onClick={handleVerify}
                disabled={otpCode.length !== 6 || isSubmitting}
              >
                {isSubmitting ? "Verifying..." : "Verify & Enable"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
