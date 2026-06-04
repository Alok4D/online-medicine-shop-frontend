"use client";

import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import type { StripeCardElementChangeEvent } from "@stripe/stripe-js";
import { useState } from "react";

export function StripeCardInput() {
  const [cardError, setCardError] = useState<string | null>(null);

  const cardElementOptions = {
    style: {
      base: {
        fontSize: "16px",
        color: "#1f2937",
        fontFamily: "system-ui, sans-serif",
        "::placeholder": {
          color: "#9ca3af",
        },
      },
      invalid: {
        color: "#ef4444",
        iconColor: "#ef4444",
      },
    },
    hidePostalCode: false,
  };

  const handleCardChange = (event: StripeCardElementChangeEvent) => {
    if (event.error) {
      setCardError(event.error.message);
    } else {
      setCardError(null);
    }
  };

  return (
    <div>
      <div className={`border rounded-lg p-4 transition-colors ${
        cardError ? "border-red-500" : "border-gray-300 focus-within:border-[#006CF9] focus-within:ring-1 focus-within:ring-[#006CF9]"
      }`}>
        <CardElement
          options={cardElementOptions}
          onChange={handleCardChange}
        />
      </div>
      {cardError && (
        <p className="text-red-500 text-xs mt-1">{cardError}</p>
      )}
    </div>
  );
}

// Hook to create payment method using Stripe Elements
export function useStripePaymentMethod() {
  const stripe = useStripe();
  const elements = useElements();

  const createPaymentMethod = async (cardholderName: string): Promise<string | null> => {
    if (!stripe || !elements) {
      throw new Error("Stripe has not loaded yet. Please try again.");
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      throw new Error("Card element not found.");
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
      billing_details: {
        name: cardholderName,
      },
    });

    if (error) {
      throw new Error(error.message || "Failed to create payment method");
    }

    return paymentMethod?.id || null;
  };

  return { createPaymentMethod };
}
