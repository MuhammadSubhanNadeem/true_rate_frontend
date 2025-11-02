"use client"

import { useState } from "react"
import { Lock, Shield, Award } from "lucide-react"

export default function PaymentCheckoutPage() {
  const [agreed, setAgreed] = useState(false)

  const CheckIcon = () => (
    <svg className="w-5 h-5 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 16 16">
      <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
    </svg>
  )

  const features = [
    "Complete transaction analysis with all data points",
    "Detailed fee breakdown by category and processor",
    "Personalized optimization recommendations",
    "Industry benchmark comparisons",
    "Potential savings identification and roadmap",
    "Downloadable comprehensive PDF report",
  ]

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-black mb-2">Complete Your Purchase</h1>
          <p className="text-gray-700">Review your order details below</p>
        </div>

        {/* Orange Price Banner */}
        <div className="bg-accent text-white rounded-t-lg p-8 text-center">
          <p className="text-sm font-medium mb-2">Your Custom Price</p>
          <p className="text-xs mb-4">Based on your annual processing volume</p>
          <div className="text-5xl font-bold mb-2">$299</div>
          <p className="text-xs font-light">*Pricing calculated from your transaction analysis</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-b-lg shadow-xl p-8">
          {/* Features Section */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-black mb-4">Full TrueRate Analysis Report</h2>
            <p className="text-black font-medium mb-4">What's Included:</p>

            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckIcon />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Breakdown */}
          <div className="border-t border-gray-200 pt-6 mb-6">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-700">Full TrueRate Report</span>
                <span className="text-black font-medium">$299</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Tax</span>
                <span className="text-black font-medium">$0</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between">
              <span className="text-black font-bold">Total</span>
              <span className="text-black font-bold text-lg">$299</span>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 justify-center mb-8 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-orange-500" />
              <span className="text-orange-500 text-sm font-medium">Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-500" />
              <span className="text-orange-500 text-sm font-medium">SSL Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-500" />
              <span className="text-orange-500 text-sm font-medium">Satisfaction Guaranteed</span>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-center gap-3 mb-6">
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 cursor-pointer accent-accent"
            />
            <label htmlFor="terms" className="text-sm cursor-pointer">
              <span className="text-gray-700">I agree to the </span>
              <a href="/terms-of-service" className="text-orange-500 hover:underline">
                Terms and Conditions
              </a>
              <span className="text-gray-700"> and </span>
              <a href="/privacy-policy" className="text-orange-500 hover:underline">
                Privacy Policy
              </a>
            </label>
          </div>

          {/* Checkout Button */}
          <button
            disabled={!agreed}
            className={`w-full py-4 rounded-lg font-medium text-white flex items-center justify-center gap-2 transition-opacity ${
              agreed ? "bg-gray-600 hover:bg-gray-700 cursor-pointer" : "bg-gray-400 cursor-not-allowed opacity-50"
            }`}
          >
            <Lock className="w-4 h-4" />
            Proceed to Secure Checkout - $299
          </button>

          {/* Footer Text */}
          <p className="text-center text-xs text-gray-500 mt-4">Powered by</p>

          {/* Additional Info */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 text-center">
              ℹ️ After your purchase, you'll have the option to add ongoing monitoring to your account.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
