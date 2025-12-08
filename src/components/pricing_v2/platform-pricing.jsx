"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  createPortalSubscription,
  getPortalSubscription,
  changeSubscriptionPlan,
} from "@/api/billing";
import { refreshToken } from "@/api/account";

export default function PlatformPricing() {
  const router = useRouter();
  const [currentSubscription, setCurrentSubscription] = useState(null);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const tokenData = localStorage.getItem("tokens");
        const access_token = tokenData
          ? JSON.parse(tokenData)?.access_token?.trim()
          : null;

        if (access_token) {
          let res = await getPortalSubscription(access_token);
          if (res?.detail === "Invalid authentication token") {
            const refreshTokenData = JSON.parse(tokenData)?.refresh_token;
            if (refreshTokenData) {
              try {
                const refreshRes = await refreshToken(refreshTokenData);
                if (refreshRes?.tokens?.access_token) {
                  localStorage.setItem(
                    "tokens",
                    JSON.stringify(refreshRes.tokens)
                  );
                  res = await getPortalSubscription(
                    refreshRes.tokens.access_token
                  );
                }
              } catch (e) {
                console.error(e);
              }
            }
          }
          if (res && res.subscription_id) {
            setCurrentSubscription(res);
          }
        }
      } catch (error) {
        console.error("Failed to fetch subscription", error);
      }
    };
    fetchSubscription();
  }, []);

  const CheckIcon = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
      <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
    </svg>
  );

  const plans = [
    {
      id: "growth",
      name: "Growth",
      description:
        "Perfect for growing businesses looking to optimize payment processing costs.",
      base_fee_usd: 1000,
      performance_fee_pct: 0.1,
      cap_usd: 5000,
      features: [
        { name: "Monthly monitoring reports", included: true },
        { name: "Rate optimization insights", included: true },
        { name: "Email alerts", included: true },
        { name: "Priority support", included: false },
        { name: "Custom integrations", included: false },
      ],
      recommended: true,
      buttonText: "Discuss Partnership",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description:
        "For larger organizations requiring advanced features and dedicated support.",
      base_fee_usd: 2500,
      performance_fee_pct: 0.1,
      cap_usd: 10000,
      features: [
        { name: "Monthly monitoring reports", included: true },
        { name: "Rate optimization insights", included: true },
        { name: "Email alerts", included: true },
        { name: "Priority support", included: true },
        { name: "Custom integrations", included: true },
      ],
      recommended: false,
      buttonText: "Request Demo",
    },
    {
      id: "govtech",
      name: "GovTech",
      description:
        "Specialized plan for government and public sector organizations.",
      base_fee_usd: 0,
      performance_fee_pct: 0.0,
      cap_usd: 0,
      features: [
        { name: "Monthly monitoring reports", included: true },
        { name: "Rate optimization insights", included: true },
        { name: "Email alerts", included: true },
        { name: "Priority support", included: true },
        { name: "Custom integrations", included: true },
        { name: "Tiered pricing structure", included: true },
      ],
      recommended: false,
      buttonText: "Contact Platform Team",
    },
  ];

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubscribe = async (planId) => {
    try {
      const tokenData = localStorage.getItem("tokens");
      let access_token = tokenData
        ? JSON.parse(tokenData)?.access_token?.trim()
        : null;

      if (!access_token) {
        toast.error("Please login to subscribe to a plan.");
        router.push("/signin");
        return;
      }

      const isChangePlan =
        currentSubscription && currentSubscription.status === "active";

      let res;
      if (isChangePlan) {
        // Implement changing plan if needed, user prompt implied simple subscription triggers but specifically asked for "Change Plan"
        // Assuming we use changeSubscriptionPlan for "Change Plan" button logic or just new subscription if logic allows
        res = await changeSubscriptionPlan(access_token, planId);
      } else {
        res = await createPortalSubscription(access_token, {
          plan: planId,
          data_source: "stripe",
        });
      }

      // Handle 401 / Invalid Token
      if (res?.detail === "Invalid authentication token") {
        const refreshTokenData = JSON.parse(tokenData)?.refresh_token;
        if (!refreshTokenData) {
          toast.error("Session expired. Please login again.");
          router.push("/signin");
          return;
        }

        try {
          const refreshRes = await refreshToken(refreshTokenData);
          if (refreshRes?.tokens?.access_token) {
            localStorage.setItem("tokens", JSON.stringify(refreshRes.tokens));
            access_token = refreshRes.tokens.access_token;

            if (isChangePlan) {
              res = await changeSubscriptionPlan(access_token, planId);
            } else {
              res = await createPortalSubscription(access_token, {
                plan: planId,
                data_source: "stripe",
              });
            }
          } else {
            toast.error("Session expired. Please login again.");
            router.push("/signin");
            return;
          }
        } catch (refreshErr) {
          console.error("Token refresh failed", refreshErr);
          toast.error("Session expired. Please login again.");
          router.push("/signin");
          return;
        }
      }

      // Handle results
      if (
        res &&
        (res.subscription_id ||
          res.status === "success" ||
          res.status === "active")
      ) {
        // Adjust based on change Plan response too
        toast.success(
          isChangePlan
            ? "Plan changed successfully"
            : "Plan subscribed successfully"
        );
        router.push("/dashboard/billing");
      } else if (res?.detail) {
        toast.error(res.detail || "Failed to process request.");
      } else {
        toast.error("Failed to process request.");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      toast.error("An error occurred while processing your request.");
    }
  };

  return (
    <div className="w-full bg-white py-6 md:py-8 lg:py-10 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4">
            Platform Pricing Breakdown
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => {
            const isActive = currentSubscription?.status === "active";
            const isCurrentPlan =
              isActive &&
              (currentSubscription?.plan === plan.id ||
                currentSubscription?.plan?.name?.toLowerCase() === plan.id);
            const isCancelled =
              currentSubscription?.status === "cancel_requested" ||
              currentSubscription?.status === "cancelled";

            let btnText = `Buy ${plan.name}`;
            let btnDisabled = false;
            let btnAction = () => handleSubscribe(plan.id);

            if (isActive && !isCancelled) {
              if (isCurrentPlan) {
                btnText = "Current Plan";
                btnDisabled = true;
              } else {
                btnText = "Change Plan";
              }
            }

            return (
              <div
                key={index}
                className={`rounded-lg p-6 md:p-8 flex flex-col shadow-lg border-2 ${
                  plan.recommended
                    ? "border-accent ring-1 ring-accent/20"
                    : "border-gray-200"
                } bg-white relative`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-sm">
                    RECOMMENDED
                  </div>
                )}

                {/* Platform Title */}
                <h2 className="text-xl md:text-2xl font-bold text-black mb-1">
                  {plan.name}
                </h2>
                <p className="text-gray-900 text-sm md:text-base mb-6 min-h-[48px]">
                  {plan.description}
                </p>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="text-3xl font-bold text-black">
                    {plan.base_fee_usd > 0
                      ? formatMoney(plan.base_fee_usd)
                      : "$0"}
                    <span className="text-base font-normal text-gray-500">
                      /mo base
                    </span>
                  </div>
                  <div className="text-sm font-medium text-gray-700 mt-1">
                    + {Math.round(plan.performance_fee_pct * 100)}% performance
                    fee
                  </div>
                  {plan.cap_usd > 0 && (
                    <div className="text-xs text-gray-500 mt-1">
                      Capped at {formatMoney(plan.cap_usd)}/mo
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-grow space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 rounded-full p-1 bg-white shrink-0`}
                      >
                        <CheckIcon
                          className={`h-5 w-5 ${
                            feature.included
                              ? "text-green-500"
                              : "text-gray-700"
                          }`}
                        />
                      </div>
                      <span
                        className={`text-sm ${
                          feature.included ? "text-gray-900" : "text-gray-700"
                        }`}
                      >
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <button
                  onClick={btnAction}
                  disabled={btnDisabled}
                  className={`w-full py-3 px-4 rounded-md font-bold transition-colors ${
                    btnDisabled
                      ? "bg-gray-100 text-gray-400 border-2 border-gray-200 cursor-not-allowed"
                      : "text-accent border-2 border-accent hover:bg-accent/10 cursor-pointer"
                  }`}
                  title={plan.buttonText}
                >
                  {btnText}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
