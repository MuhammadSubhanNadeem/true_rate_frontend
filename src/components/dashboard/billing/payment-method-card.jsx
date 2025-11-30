"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import VisaCardInput from "./visaCardInputs";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { X } from "lucide-react";

const CARD_ICONS = {
  visa: "/dashboard/billing/visa.svg",
  mastercard: "/dashboard/billing/visa.svg",
  amex: "/dashboard/billing/visa.svg",
  default: "/dashboard/billing/visa.svg",
};

const formatExpiry = (month, year) => {
  if (!month && !year) return "12/2028";
  const mm = String(month ?? "").padStart(2, "0");
  const yy = String(year ?? "").slice(-2) || "28";
  return `${mm}/${yy}`;
};

export function PaymentMethodCard({ paymentMethods = [], onAddPaymentMethod }) {
  const [showVisaInput, setShowVisaInput] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const primaryMethod =
    paymentMethods.find((method) => method.default || method.is_default) ||
    paymentMethods[0] ||
    null;

  const brand = (primaryMethod?.brand ?? "visa").toLowerCase();
  const cardIcon = CARD_ICONS[brand] ?? CARD_ICONS.default;
  const last4 = primaryMethod?.last4 ?? "4242";
  const expiryLabel = formatExpiry(
    primaryMethod?.exp_month,
    primaryMethod?.exp_year
  );

  const handleCardSubmit = async (card) => {
    if (typeof onAddPaymentMethod !== "function") {
      setShowVisaInput(false);
      return true;
    }
    setIsSubmitting(true);
    try {
      const success = await onAddPaymentMethod(card);
      if (success !== false) {
        setShowVisaInput(false);
      }
      return success;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Card className="mb-8 border border-gray-200 bg-white p-4 sm:p-6 md:p-8 shadow-none">
        <div className="mb-3 sm:mb-4">
          <h2 className="text-base sm:text-lg md:text-xl font-bold text-black">
            Payment Method
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 sm:gap-6">
          <div className="flex items-center gap-3 sm:gap-4 flex-1">
            <Image
              src={cardIcon}
              width={36}
              height={36}
              alt={(brand || "Visa").toUpperCase()}
              className="cursor-pointer hover:scale-110 transition-transform duration-150"
            />
            <div className="min-w-0">
              <p className="font-medium text-black text-sm sm:text-base md:text-lg truncate">
                {primaryMethod
                  ? `${(brand || "visa").toUpperCase()} •••• ${last4}`
                  : "No payment method on file"}
              </p>
              <p className="text-gray-700 text-xs sm:text-sm md:text-base">
                {primaryMethod
                  ? `Expires ${expiryLabel}`
                  : "Add a card to continue monitoring"}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 w-full sm:w-auto">
            <Dialog open={showVisaInput} onOpenChange={setShowVisaInput}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  onClick={() => setShowVisaInput(true)}
                  className="text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-3 sm:px-7 sm:py-4 md:px-8 md:py-5 hover:bg-gray-200 w-full sm:w-auto"
                >
                  {primaryMethod ? "Update Card" : "Add Card"}
                </Button>
              </DialogTrigger>
              <DialogContent className="[&>button.absolute.right-4.top-4]:hidden">
                <DialogHeader>
                  <DialogTitle className="text-black mb-5">
                    {primaryMethod
                      ? "Update Your Payment Method"
                      : "Add a Payment Method"}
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
                <VisaCardInput
                  onSubmit={handleCardSubmit}
                  isSubmitting={isSubmitting}
                />
              </DialogContent>
            </Dialog>
            <Button
              onClick={() => setShowVisaInput(true)}
              className="bg-accent font-normal hover:bg-accent/90 cursor-pointer rounded-md px-5 py-3 sm:px-7 sm:py-4 md:px-8 md:py-5 text-sm sm:text-base md:text-md w-full sm:w-auto"
            >
              Add Payment Method
            </Button>
          </div>
        </div>
      </Card>
    </>
  );
}
