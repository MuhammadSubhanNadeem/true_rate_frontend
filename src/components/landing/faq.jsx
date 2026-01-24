"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

export default function FAQ() {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "I’m not on Stripe. Can I still use TrueRate?",
      answer:
        "Yes! TrueRate works with most major payment platforms. Even if you’re not on Stripe, you can upload your data manually or via CSV for analysis.",
    },
    {
      question: "How often do I need to upload CSVs?",
      answer:
        "You can upload CSVs as often as you like — weekly, monthly, or quarterly. Regular uploads help keep your insights up to date.",
    },
    {
      question: "Do you provide implementation help?",
      answer:
        "Yes, our team assists with setup and integration to make sure you get accurate results from day one.",
    },
    {
      question: "What if my analysis shows nothing wrong?",
      answer:
        "That’s great news! It means your payment setup is already optimized. We’ll still provide insights to ensure it stays that way.",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">
          Common Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition"
              >
                <span className="text-left font-semibold text-gray-900">
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 transition-transform cursor-pointer ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600 text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => router.push("/faq")}
          className="w-full text-center text-accent hover:text-accent/80 font-semibold text-base cursor-pointer mt-7"
        >
          See All FAQ'S
        </button>
      </div>
    </section>
  );
}
