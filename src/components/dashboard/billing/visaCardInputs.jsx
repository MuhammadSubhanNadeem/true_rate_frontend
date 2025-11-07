import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function VisaCardInput({ onChange, onValid, initial }) {
  const [name, setName] = useState(initial?.name || "");
  const [number, setNumber] = useState(formatCardNumber(initial?.number || ""));
  const [expiry, setExpiry] = useState(formatExpiry(initial?.expiry || ""));
  const [cvc, setCvc] = useState(initial?.cvc || "");

  const plainNumber = number.replace(/\s+/g, "");

  useEffect(() => {
    const data = { name, number: plainNumber, expiry, cvc };
    if (onChange) onChange(data);
    const valid =
      isCardNumberValid(plainNumber) &&
      isExpiryValid(expiry) &&
      isCvcValid(cvc) &&
      name.trim().length > 1;
    if (onValid) onValid(valid, data);
  }, [name, number, expiry, cvc]);

  return (
    <Card className="p-0 space-y-0 border-none shadow-none bg-transparent">
      <div className="space-y-2">
        <Label htmlFor="card-number" className="text-sm text-gray-600">
          Card Number
        </Label>
        <Input
          id="card-number"
          inputMode="numeric"
          autoComplete="cc-number"
          value={number}
          onChange={(e) => setNumber(formatCardNumber(e.target.value))}
          placeholder="1234 5678 9012 3456"
          maxLength={19}
          className="h-11 rounded-md border border-gray-300 !outline-none !ring-0 !focus:ring-0 !focus:outline-none !focus-visible:border-accent transition-colors duration-200"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="expiry" className="text-sm text-gray-600">
            Expiry (MM/YY)
          </Label>
          <Input
            id="expiry"
            inputMode="numeric"
            autoComplete="cc-exp"
            value={expiry}
            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
            placeholder="MM/YY"
            maxLength={5}
            className="h-11 rounded-md border border-gray-300 !outline-none !ring-0 !focus:ring-0 !focus:outline-none !focus-visible:border-accent transition-colors duration-200"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cvc" className="text-sm text-gray-600">
            CVC
          </Label>
          <Input
            id="cvc"
            inputMode="numeric"
            autoComplete="cc-csc"
            value={cvc}
            onChange={(e) =>
              setCvc(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))
            }
            placeholder="123"
            maxLength={4}
            className="h-11 rounded-md border border-gray-300 !outline-none !ring-0 !focus:ring-0 !focus:outline-none !focus-visible:border-accent transition-colors duration-200"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="card-name" className="text-sm text-gray-600">
          Name on Card
        </Label>
        <Input
          id="card-name"
          autoComplete="cc-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className="h-11 rounded-md border border-gray-300 !outline-none !ring-0 !focus:ring-0 !focus:outline-none !focus-visible:border-accent transition-colors duration-200"
        />
      </div>

      <Button
        className="w-full h-11 rounded-md text-base font-medium bg-accent hover:bg-accent/90 cursor-pointer"
        onClick={() => {
          const data = { name, number: plainNumber, expiry, cvc };
          if (
            isCardNumberValid(plainNumber) &&
            isExpiryValid(expiry) &&
            isCvcValid(cvc) &&
            name.trim().length > 1
          ) {
            alert("Card looks valid — send to gateway");
          } else {
            alert("Please fill valid card details");
          }
        }}
      >
        Update Card Details
      </Button>
    </Card>
  );
}

// Utility Functions
function formatCardNumber(value) {
  const digits = value.replace(/[^0-9]/g, "");
  return digits
    .replace(/(.{4})/g, "$1 ")
    .trim()
    .slice(0, 19);
}

function formatExpiry(value) {
  const digits = value.replace(/[^0-9]/g, "").slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
  if (digits.length >= 1 && digits.length <= 2) return digits;
  return "";
}

function isExpiryValid(expiry) {
  if (!/^[0-9]{2}\/[0-9]{2}$/.test(expiry)) return false;
  const [mStr, yStr] = expiry.split("/");
  const month = parseInt(mStr, 10);
  const year = parseInt(yStr, 10) + 2000;
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const exp = new Date(year, month);
  return exp > now;
}

function isCvcValid(cvc) {
  return /^[0-9]{3,4}$/.test(cvc);
}

function isCardNumberValid(cardNumber) {
  if (!/^[0-9]{12,19}$/.test(cardNumber)) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = cardNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cardNumber.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}
