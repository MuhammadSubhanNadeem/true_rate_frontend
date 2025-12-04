"use client";

import { useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function CancelMonitoringDialog({ open, onOpenChange, onConfirm }) {
  const [selectedReason, setSelectedReason] = useState(null);
  const [otherReason, setOtherReason] = useState("");

  const reasons = [
    "Too expensive",
    "Not seeing enough value",
    "Already optimized",
    "Other",
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="[&>button.absolute.right-4.top-4]:hidden">
        {/* Header with icon */}
        <DialogHeader className="flex flex-row items-center gap-3 space-y-0 text-black">
          <Image
            src="/dashboard/billing/cancel_subscription/cancel.svg"
            alt="Cancel Monitoring"
            width={22}
            height={22}
          />
          <DialogTitle className="text-lg font-bold">
            Cancel Monitoring
          </DialogTitle>
          <DialogClose asChild>
            <button
              className="absolute right-4 top-4 text-accent hover:text-accent/80 transition border-none bg-transparent"
              aria-label="Close"
            >
              <X className="h-6 w-6 cursor-pointer text-gray-700 hover:text-black" />
            </button>
          </DialogClose>
        </DialogHeader>
        <hr className="my-1.5 w-full h-[2px] bg-gray-200" />

        {/* Main content */}
        <div className="space-y-6">
          {/* We're sorry section */}
          <div className="space-y-2">
            <h2 className="font-semibold text-base text-black">
              We're sorry to see you go!
            </h2>
            <p className="text-gray-700 text-sm">
              Your monitoring will remain active until:{" "}
              <span className="font-medium">Nov 1, 2025</span>
            </p>
          </div>

          {/* After cancellation section */}
          <div className="space-y-3 bg-gray-100 p-4 rounded-lg">
            <h3 className="text-black font-semibold text-sm">
              After cancellation:
            </h3>
            <ul className="space-y-2">
              {[
                "No more automatic analysis",
                "No monthly reports",
                "Historical data remains accessible",
                "You can reactivate anytime",
              ].map((item) => (
                <li
                  key={item}
                  className="text-gray-700 text-sm flex items-start gap-2"
                >
                  <span className="text-gray-700 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Why are you canceling section */}
          <div className="space-y-3">
            <h3 className="text-black font-semibold text-sm">
              Why are you canceling?
            </h3>
            <div className="space-y-3">
              {reasons.map((reason) => (
                <div key={reason} className="flex items-center gap-3">
                  <Checkbox
                    id={reason}
                    checked={selectedReason === reason}
                    onCheckedChange={() =>
                      setSelectedReason(
                        selectedReason === reason ? null : reason
                      )
                    }
                    className="data-[state=checked]:bg-accent data-[state=checked]:border-accent text-white"
                  />
                  <label
                    htmlFor={reason}
                    className="text-gray-700 text-sm cursor-pointer"
                  >
                    {reason}
                  </label>
                </div>
              ))}
            </div>

            {/* Text input for "Other" reason */}
            {selectedReason === "Other" && (
              <Input
                placeholder="Please specify..."
                value={otherReason}
                onChange={(e) => setOtherReason(e.target.value)}
                className="h-11 rounded-md border border-gray-300 !outline-none !ring-0 !focus:ring-0 !focus:outline-none !focus-visible:border-accent transition-colors duration-200 text-black"
              />
            )}
          </div>

          {/* Action buttons */}
          <Button
            variant="destructive"
            onClick={() => {
              if (onConfirm) {
                onConfirm({
                  reason: selectedReason,
                  details: selectedReason === "Other" ? otherReason : null,
                });
              }
              onOpenChange(false);
            }}
            className="w-full cursor-pointer rounded-sm"
            disabled={
              !selectedReason || (selectedReason === "Other" && !otherReason)
            }
          >
            Cancel Monitoring
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
