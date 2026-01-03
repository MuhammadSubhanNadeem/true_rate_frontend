"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Trash2, X, Check, ChevronDown } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { loader } from "@/lib/loader";
import { toast } from "react-hot-toast";

const CARD_ICONS = {
  visa: "/dashboard/billing/visa.svg",
  mastercard: "/dashboard/billing/master.svg",
  // amex: "/dashboard/billing/amex.svg",
  // "american express": "/dashboard/billing/amex.svg",
  "apple pay": "/dashboard/billing/apple.svg",
  apple: "/dashboard/billing/apple.svg",
  "google pay": "/dashboard/billing/google.svg",
  google: "/dashboard/billing/google.svg",
  default: "/dashboard/billing/visa.svg",
};

export function PaymentMethodCard({ paymentMethods = [] }) {
  const { apiCall, user } = useStore();
  const billingApi = apiCall?.billing;

  const defaultMethod =
    paymentMethods.find((m) => m.is_default || m.default) || paymentMethods[0];
  const [selectedId, setSelectedId] = useState(defaultMethod?.id || "");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Update selectedId when paymentMethods changes or when a new default is set
  useEffect(() => {
    const newDefault = paymentMethods.find((m) => m.is_default || m.default);
    if (newDefault && newDefault.id !== selectedId) {
      setSelectedId(newDefault.id);
    }
  }, [paymentMethods]);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  const handleSetupSession = async () => {
    try {
      loader.show();
      const merchant_id = user?.merchant_id;
      if (!merchant_id) {
        toast.error("Merchant ID not found");
        loader.hide();
        return;
      }

      const API_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const tokenData = localStorage.getItem("tokens");
      const access_token = tokenData
        ? JSON.parse(tokenData)?.access_token?.trim()
        : null;

      const res = await fetch(
        `${API_URL}/api/v1/portal/billing/setup-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${access_token}`,
          },
          body: JSON.stringify({
            success_url: `${window.location.origin}/dashboard/billing?success=true`,
            cancel_url: `${window.location.origin}/dashboard/billing?success=false`,
          }),
        }
      );

      const data = await res.json();

      if (data?.session_url && data?.session_id) {
        // Save session_id in cookie
        document.cookie = `session_id=${data.session_id}; path=/; max-age=3600`;
        // Ensure access_token is also in cookie for middleware to use
        if (access_token) {
          document.cookie = `access_token=${access_token}; path=/; max-age=3600`;
        }

        // Redirect
        window.location.href = data.session_url;
      } else {
        toast.error("Failed to initiate payment session");
        loader.hide();
      }
    } catch (error) {
      console.error("Setup session error:", error);
      toast.error("Something went wrong");
      loader.hide();
    }
  };

  const handleDelete = async (e, methodId) => {
    e.stopPropagation();
    if (
      window.confirm("Are you sure you want to delete this payment method?")
    ) {
      try {
        loader.show();
        const merchant_id = user?.merchant_id;
        if (!merchant_id) {
          toast.error("Merchant ID not found");
          loader.hide();
          return;
        }

        const API_URL =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
        const tokenData = localStorage.getItem("tokens");
        const access_token = tokenData
          ? JSON.parse(tokenData)?.access_token?.trim()
          : null;

        const res = await fetch(
          `${API_URL}/api/v1/billing/payment-methods/${methodId}?merchant_id=${merchant_id}`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${access_token}`,
              "x-ioguard-token": "dev-token",
            },
          }
        );

        if (res.ok) {
          toast.success("Payment method deleted");
          // Refresh payment methods
          if (billingApi?.fetchPaymentMethods) {
            await billingApi.fetchPaymentMethods(false);
          }
        } else {
          const data = await res.json();
          toast.error(data.detail || "Failed to delete payment method");
        }
      } catch (error) {
        console.error("Delete payment method error:", error);
        toast.error("Something went wrong");
      } finally {
        loader.hide();
      }
    }
  };

  const handleSetDefault = async (methodId) => {
    await billingApi?.setDefaultPaymentMethod?.(methodId);
  };

  const handleValueChange = async (value) => {
    try {
      loader.show();
      const success = await billingApi?.setDefaultPaymentMethod?.(value);
      if (success) {
        setSelectedId(value);
        setIsOpen(false); // Close dropdown after setting default
      }
    } catch (error) {
      console.error("Error setting default payment method:", error);
    } finally {
      loader.hide();
    }
  };

  return (
    <Card className="mb-8 border border-gray-200 bg-white p-4 sm:p-6 md:p-8 shadow-none">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-base sm:text-lg md:text-xl font-bold text-black">
          Payment Method
        </h2>
        <Button
          className="bg-accent font-normal hover:bg-accent/90 text-white"
          onClick={handleSetupSession}
        >
          Add Payment Method
        </Button>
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
        <div
          className="w-full md:max-w-xl border border-gray-300 rounded-md py-2 relative"
          ref={dropdownRef}
        >
          <div
            className="w-full border-none shadow-none flex items-center justify-between px-3 text-sm cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {defaultMethod ? (
              <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
                <Image
                  src={
                    CARD_ICONS[(defaultMethod.brand || "visa").toLowerCase()] ||
                    CARD_ICONS.default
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
                  {defaultMethod.is_default && (
                    <Badge
                      variant="secondary"
                      className="text-xs px-1.5 py-0 h-7 text-green-500 flex-shrink-0"
                    >
                      Default
                    </Badge>
                  )}
                </div>
              </div>
            ) : (
              <span>Select payment method...</span>
            )}
            <ChevronDown className="h-4 w-4 opacity-50 flex-shrink-0" />
          </div>

          {isOpen && (
            <div className="absolute top-[calc(100%+4px)] max-h-[300px] overflow-y-scroll left-0 w-full z-50 min-w-[8rem] overflow-hidden rounded-md border border-slate-200 bg-white shadow-md animate-in fade-in-80">
              <div className="p-1">
                {[...paymentMethods, ...paymentMethods].map((method) => {
                  const brand = (method.brand || "VISA").toUpperCase();
                  const isDefault = method.is_default || method.default;
                  const icon =
                    CARD_ICONS[brand.toLowerCase()] || CARD_ICONS.default;

                  return (
                    <div
                      key={method.id}
                      className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-2 text-sm outline-none hover:bg-gray-100"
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
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                variant="ghost"
                                title="Set this Payment Method as Default"
                                className="bg-gray-200 hover:bg-gray-300 cursor-pointer h-8 text-xs px-2"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleValueChange(method.id);
                                }}
                              >
                                Set Default
                              </Button>
                              <Button
                                variant="ghost"
                                title="Delete This Payment Method"
                                size="icon"
                                className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-100 cursor-pointer shrink-0 z-50"
                                onClick={(e) => handleDelete(e, method.id)}
                              >
                                <Trash2 className="h-4 w-4 cursor-pointer" />
                              </Button>
                            </div>
                          )}
                          <Check
                            className={`h-4 w-4 text-black shrink-0 ${
                              selectedId === method.id
                                ? "inline-block"
                                : "hidden"
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
