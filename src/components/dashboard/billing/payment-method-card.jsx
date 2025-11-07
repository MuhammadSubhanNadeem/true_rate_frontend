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
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { X } from "lucide-react";

export function PaymentMethodCard() {
  const [showVisaInput, setShowVisaInput] = useState(false);

  const [cardData, setCardData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: "",
  });

  return (
    <>
      <Card className="mb-8 border border-gray-200 bg-white p-4 sm:p-6 md:p-8 shadow-none">
        <div className="mb-3 sm:mb-4">
          <h2 className="text-base sm:text-lg md:text-xl font-bold text-black">
            Payment Method
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 sm:gap-6">
          {/* Card Info Section */}
          <div className="flex items-center gap-3 sm:gap-4 flex-1">
            <Image
              src="/dashboard/billing/visa.svg"
              width={36}
              height={36}
              alt="Visa"
              className="cursor-pointer hover:scale-110 transition-transform duration-150"
            />
            <div className="min-w-0">
              <p className="font-medium text-black text-sm sm:text-base md:text-lg truncate">
                Visa •••• 4242
              </p>
              <p className="text-gray-700 text-xs sm:text-sm md:text-base">
                Expires 12/2028
              </p>
            </div>
          </div>

          {/* Buttons Section */}
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 w-full sm:w-auto">
            <Dialog open={showVisaInput} onOpenChange={setShowVisaInput} >
              <Button
                variant="outline"
                onClick={() => setShowVisaInput(true)}
                className="text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-3 sm:px-7 sm:py-4 md:px-8 md:py-5 hover:bg-gray-200 w-full sm:w-auto"
              >
                Update Card
              </Button>
              <DialogContent className="[&>button.absolute.right-4.top-4]:hidden">
                <DialogHeader>
                  <DialogTitle className={"text-black mb-5"}>
                    Update Your Payment Method
                  </DialogTitle>
                  <DialogClose asChild>
                    <button
                      className="absolute right-4 top-4 text-accent hover:text-accent/80 transition border-none bg-transparent"
                      aria-label="Close"
                    >
                      <X className="h-6 w-6 cursor-pointer text-gray-700 hover:text-black" />
                    </button>
                  </DialogClose>
                  <VisaCardInput
                    cardData={cardData}
                    setCardData={setCardData}
                    onClose={() => setShowVisaInput(false)}
                  />
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <Button className="bg-accent font-normal hover:bg-accent/90 cursor-pointer rounded-md px-5 py-3 sm:px-7 sm:py-4 md:px-8 md:py-5 text-sm sm:text-base md:text-md w-full sm:w-auto">
              Add Payment Method
            </Button>
          </div>
        </div>
      </Card>
    </>
  );
}
