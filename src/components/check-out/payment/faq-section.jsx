"use client"

import { useState } from "react"
import { ChevronDown, Lock } from "lucide-react"

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "How was my price calculated?",
      answer: "Your price is calculated based on your specific business needs and requirements.",
    },
    {
      question: "When will I receive my full report?",
      answer: "You will receive your full report within 2-3 business days after purchase.",
    },
    {
      question: "What's the difference between the preview and full report?",
      answer:
        "The preview provides a quick overview, while the full report includes detailed analysis and recommendations.",
    },
    {
      question: "Is this a one-time purchase or subscription?",
      answer: "This is a one-time purchase with no recurring charges or subscriptions.",
    },
    {
      question: "What if I'm not satisfied with my report?",
      answer: "We offer a 30-day satisfaction guarantee. If you're not satisfied, we'll provide a full refund.",
    },
  ]

  return (
    <div className="w-full bg-white py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <h2 className="text-2xl font-bold text-black mb-6">Frequently Asked Questions</h2>

        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <h3 className="text-black font-medium text-left">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-gray-700 transition-transform shrink-0 ${
                    openIndex === index ? "transform rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-4 pb-4 border-t border-gray-200">
                  <p className="text-gray-700 pt-4">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-2xl mx-auto mt-8 text-center">
        <p className="text-gray-700 mb-2">Have questions?</p>
        <a href="mailto:support@truerate.com" className="text-accent font-medium hover:underline">
          Contact our support team
        </a>
        <p className="text-gray-500 text-xs mt-2 flex items-center justify-center gap-1">
          <Lock className="w-3 h-3 text-gray-500" />
          Your information is secure and encrypted
        </p>
      </div>
    </div>
  )
}