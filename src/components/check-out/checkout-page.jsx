"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const router = useRouter();
  return (
    <div className="w-full h-fit bg-white py-4 md:py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 mt-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-black">
            Checkout
          </h1>
          <p className="text-gray-600 text-base md:text-lg">
            Choose your next step.
          </p>
        </div>

        {/* Options Grid */}
        <div className="w-full grid md:grid-cols-2 gap-6 mb-8">
          {/* Full Report Option */}
          <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="w-full h-12 flex items-start gap-3 mb-4">
              <Image
                src="/true_rate_assets/Assets/full_report.png"
                alt="Full Report Icon"
                width={48}
                height={48}
              />
              <div>
                <h3 className="font-bold text-lg text-gray-900">
                  Full Report (One-Time)
                </h3>
                <p className="text-sm text-gray-700">
                  Unlock complete analysis now
                </p>
              </div>
            </div>
            <button className="common_button_style_to_r w-full cursor-pointer">
              Buy Full Report
            </button>
          </div>

          {/* Monthly Monitoring Option */}
          <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 rounded-md flex items-center justify-center border">
                <svg viewBox="0 -960 960 960" className="w-6 h-6 fill-gray-700">
                  <path d="M482-160q-134 0-228-93t-94-227v-7l-64 64-56-56 160-160 160 160-56 56-64-64v7q0 100 70.5 170T482-240q26 0 51-6t49-18l60 60q-38 22-78 33t-82 11Zm278-161L600-481l56-56 64 64v-7q0-100-70.5-170T478-720q-26 0-51 6t-49 18l-60-60q38-22 78-33t82-11q134 0 228 93t94 227v7l64-64 56 56-160 160Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">
                  Monthly Monitoring (Add-On)
                </h3>
                <p className="text-sm text-gray-700">
                  Automate analysis and alerts after purchase
                </p>
              </div>
            </div>
            <button className="w-full border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-2.5 px-4 rounded-md transition-colors cursor-pointer">
              Enable Monitoring
            </button>
          </div>
        </div>

        {/* Stripe Notice */}
        <div className="text-sm text-gray-500 mb-8 flex items-center justify-center gap-2">
          <svg className="w-4 h-4 fill-accent" viewBox="0 0 16 16">
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
            <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286m1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94" />
          </svg>{" "}
          Fully integrated with Stripe
        </div>

        {/* Checkboxes */}
        <div className="space-y-2 mb-5">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="terms-checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 cursor-pointer accent-accent"
            />
            <label
              htmlFor="terms-checkbox"
              className="text-sm md:text-base text-gray-700 ml-3 cursor-pointer select-none"
            >
              I've read and accept{" "}
            </label>
            <span
              onClick={() => {
                router.push("/terms-of-service");
              }}
              className="text-orange-600 font-semibold hover:underline cursor-pointer ml-1"
            >
              terms & conditions
            </span>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="privacy-checkbox"
              checked={privacyAccepted}
              onChange={(e) => setPrivacyAccepted(e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 cursor-pointer accent-accent"
            />
            <label
              htmlFor="privacy-checkbox"
              className="text-sm md:text-base text-gray-700 ml-3 cursor-pointer select-none"
            >
              I've read and agree to the website{" "}
            </label>
            <span
              onClick={() => {
                router.push("/privacy-policy");
              }}
              className="text-orange-600 font-semibold hover:underline ml-1 cursor-pointer"
            >
              privacy policy
            </span>
          </div>
        </div>

        {/* Purchase Button */}
        <div className="flex justify-center">
          <button
            disabled={!termsAccepted || !privacyAccepted}
            className="common_button_style_to_r px-20 cursor-pointer"
          >
            Purchase
          </button>
        </div>
      </div>
    </div>
  );
}
