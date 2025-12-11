"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Elements } from "@stripe/react-stripe-js";
import { getStripe } from "@/lib/stripe";
import StripePaymentForm from "./stripe-payment-form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2, X, Check } from "lucide-react";
import { useStore } from "@/hooks/useStore";

const CARD_ICONS = {
  visa: "/dashboard/billing/visa.svg",
  mastercard: "/dashboard/billing/master.svg",
  amex: "/dashboard/billing/amex.svg",
  "american express": "/dashboard/billing/amex.svg",
  "apple pay": "/dashboard/billing/apple.svg",
  apple: "/dashboard/billing/apple.svg",
  "google pay": "/dashboard/billing/google.svg",
  google: "/dashboard/billing/google.svg",
  default: "/dashboard/billing/visa.svg",
};

export function PaymentMethodCard({ paymentMethods = [], onAddPaymentMethod }) {
  const [showDialog, setShowDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { apiCall } = useStore();
  const billingApi = apiCall?.billing;

  const defaultMethod =
    paymentMethods.find((m) => m.is_default || m.default) || paymentMethods[0];
  const [selectedId, setSelectedId] = useState(defaultMethod?.id || "");

  // Update selectedId when paymentMethods changes or when a new default is set
  useEffect(() => {
    const newDefault = paymentMethods.find((m) => m.is_default || m.default);
    if (newDefault && newDefault.id !== selectedId) {
      setSelectedId(newDefault.id);
    }
  }, [paymentMethods]);

  const handleCardSubmit = async (payload) => {
    if (typeof onAddPaymentMethod !== "function") {
      setShowDialog(false);
      return true;
    }
    setIsSubmitting(true);
    try {
      const success = await onAddPaymentMethod(payload);
      if (success !== false) {
        setShowDialog(false);
      }
      return success;
    } catch (error) {
      console.error("Payment method submit error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (e, methodId) => {
    e.stopPropagation();
    if (
      window.confirm("Are you sure you want to delete this payment method?")
    ) {
      await billingApi?.removePaymentMethod?.(methodId);
    }
  };

  const handleSetDefault = async (e, methodId) => {
    e.stopPropagation();
    await billingApi?.setDefaultPaymentMethod?.(methodId);
  };

  const handleValueChange = async (value) => {
    setSelectedId(value);
    await billingApi?.setDefaultPaymentMethod?.(value);
  };

  return (
    <Card className="mb-8 border border-gray-200 bg-white p-4 sm:p-6 md:p-8 shadow-none">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-base sm:text-lg md:text-xl font-bold text-black">
          Payment Method
        </h2>
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogTrigger asChild>
            <Button className="bg-accent font-normal hover:bg-accent/90 text-white">
              Add Payment Method
            </Button>
          </DialogTrigger>
          <DialogContent className="[&>button.absolute.right-4.top-4]:hidden sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="text-black mb-5">
                Add a Payment Method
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
            <Elements stripe={getStripe()}>
              <StripePaymentForm
                onSubmit={handleCardSubmit}
                isSubmitting={isSubmitting}
              />
            </Elements>
          </DialogContent>
        </Dialog>
      </div>

      {paymentMethods.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="font-semibold text-black text-lg mb-1">
            No payment method on file
          </p>
          <p className="text-gray-500 text-sm">
            Add a card to continue monitoring
          </p>
        </div>
      ) : (
        <div className="w-full md:max-w-xl border border-gray-300 rounded-md py-2">
          <Select value={selectedId} onValueChange={handleValueChange}>
            <SelectTrigger className="w-full border-none shadow-none">
              {defaultMethod ? (
                <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
                  <Image
                    src={
                      CARD_ICONS[
                        (defaultMethod.brand || "visa").toLowerCase()
                      ] || CARD_ICONS.default
                    }
                    width={32}
                    height={20}
                    alt={defaultMethod.brand || "Card"}
                    className="w-8 h-auto shrink-0"
                  />
                  <div className="flex flex-col items-start gap-0.5 min-w-0 flex-1">
                    {defaultMethod.cardholder_name && (
                      <span className="text-md font-medium text-black truncate w-full text-start max-w-32 overflow-ellipsis">
                        {defaultMethod.cardholder_name}
                      </span>
                    )}
                    <span className="font-medium text-sm truncate w-full text-start">
                      {(defaultMethod.brand || "VISA").toUpperCase()} ••••{" "}
                      {defaultMethod.last4}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {defaultMethod.is_default ? (
                      <Badge
                        variant="secondary"
                        className="text-xs px-1.5 py-0 h-7 text-green-500 flex-shrink-0"
                      >
                        Default
                      </Badge>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs h-7 px-2 text-gray-700 hover:bg-gray-100 cursor-pointer flex-shrink-0 whitespace-nowrap"
                        onClick={(e) => handleSetDefault(e, method.id)}
                      >
                        Set as Default
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer flex-shrink-0"
                      onClick={(e) => handleDelete(e, method.id)}
                    >
                      <Trash2 className="h-4 w-4 cursor-pointer" />
                    </Button>
                  </div>
                </div>
              ) : (
                <span>Select payment method...</span>
              )}
            </SelectTrigger>
            <SelectContent className="w-[var(--radix-select-trigger-width)]">
              {paymentMethods.map((method) => {
                const brand = (method.brand || "VISA").toUpperCase();
                const isDefault = method.is_default || method.default;
                const icon =
                  CARD_ICONS[brand.toLowerCase()] || CARD_ICONS.default;

                return (
                  <SelectItem
                    key={method.id}
                    value={method.id}
                    className="hover:bg-gray-200 focus:bg-gray-200 w-full [&>span]:w-full pr-2 [&>span:first-child]:hidden"
                  >
                    <div className="flex items-center justify-between gap-3 w-full pr-2">
                      <div className="flex items-center gap-3 flex-1 min-w-0 overflow-hidden">
                        <Image
                          src={icon}
                          width={32}
                          height={20}
                          alt={brand}
                          className="w-8 h-auto shrink-0"
                        />
                        <div className="flex flex-col items-start gap-0.5 min-w-0 flex-1">
                          {method.cardholder_name && (
                            <span className="text-md font-medium text-black truncate text-left max-w-32 overflow-ellipsis">
                              {method.cardholder_name}
                            </span>
                          )}
                          <span className="font-medium text-sm truncate text-left overflow-ellipsis">
                            {brand} •••• {method.last4}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {isDefault ? (
                          <Badge
                            variant="secondary"
                            className="text-xs px-1.5 py-0 h-7 text-green-500 shrink-0"
                          >
                            Default
                          </Badge>
                        ) : (
                          <></>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                          onClick={(e) => handleDelete(e, method.id)}
                        >
                          <Trash2 className="h-4 w-4 cursor-pointer" />
                        </Button>
                        <Check
                          className={`h-4 w-4 text-black shrink-0 ${
                            selectedId === method.id ? "visible" : "invisible"
                          }`}
                        />
                      </div>
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      )}
    </Card>
  );
}
