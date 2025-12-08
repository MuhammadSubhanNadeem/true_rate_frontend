"use client";

import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "react-hot-toast";

// Initialize Stripe with your publishable key environment variable
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

// Style options to match Shadcn/Tailwind aesthetics
const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: "#32325d",
      fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: "antialiased",
      fontSize: "16px",
      "::placeholder": {
        color: "#aab7c4",
      },
    },
    invalid: {
      color: "#fa755a",
      iconColor: "#fa755a",
    },
  },
};

function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // reset state
    setLoading(true);
    setError(null);

    // Stripe.js has not loaded yet. Make sure to disable form submission until Stripe.js has loaded.
    if (!stripe || !elements) {
      setLoading(false);
      return;
    }

    // Get a reference to a mounted CardElement. Elements knows how
    // to find your CardElement because there can only ever be one of
    // each type of element.
    const cardElement = elements.getElement(CardElement);

    try {
      // 1. Create a token using the card element
      // This converts the sensitive card data into a safe token
      const { token, error: stripeError } = await stripe.createToken(
        cardElement
      );

      if (stripeError) {
        // Show error from Stripe (e.g. invalid card number)
        throw new Error(stripeError.message);
      }

      // 2. Send the token.id to your backend API
      // You should replace this with your actual API endpoint
      const response = await fetch("/api/add-payment-method", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token: token.id }),
      });

      if (!response.ok) {
        // Handle server errors
        const data = await response.json();
        throw new Error(data.message || "Failed to add payment method");
      }

      // Success!
      toast.success("Payment method added successfully!");
      cardElement.clear();
    } catch (err) {
      console.error(err);
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-md">
      <CardHeader>
        <CardTitle className="text-xl">Payment Details</CardTitle>
        <CardDescription>
          Enter your credit card information to add a new payment method.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="card-element">Card Information</Label>

            {/* 
                Wrapper div to simulate ShadCN Input styling. 
                We use standard tailwind classes that ShadCN components use.
            */}
            <div className="flex h-12 w-full items-center rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
              <CardElement
                id="card-element"
                options={CARD_ELEMENT_OPTIONS}
                className="w-full"
                onChange={(e) => setError(e.error ? e.error.message : null)}
              />
            </div>

            {error && (
              <div className="text-sm font-medium text-destructive animate-in fade-in slide-in-from-top-1">
                {error}
              </div>
            )}
          </div>

          <Button
            type="submit"
            className="w-full transition-all"
            disabled={!stripe || loading}
          >
            {loading ? <>Processing...</> : <>Add Payment Method</>}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// 3. Export the component wrapped in the Elements provider
export default function AddPaymentMethodForm() {
  return (
    <Elements stripe={stripePromise}>
      <PaymentForm />
    </Elements>
  );
}
