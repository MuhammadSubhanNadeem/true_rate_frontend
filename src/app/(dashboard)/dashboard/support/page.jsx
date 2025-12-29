"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function SupportPage() {
  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Dashboard | Support";
  }, []);

  const faqs = [
    {
      id: "item-1",
      question: "How do I upload a CSV file?",
      answer:
        'You can drag and drop your processor export or use the "Upload CSV" option in the Upload tab.',
    },
    {
      id: "item-2",
      question: "What is a Performance Fee?",
      answer:
        "It's a percentage-based fee applied to the savings we help you unlock each month.",
    },
    {
      id: "item-3",
      question: "How can I cancel my Monitoring plan?",
      answer: "Go to Billing → Subscription → Cancel Monitoring.",
    },
    {
      id: "item-4",
      question: "Can I reconnect Stripe?",
      answer: "Yes, visit Account → Data Source → Reconnect.",
    },
  ];

  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8 w-full">
      {/* Header Section */}
      <div className="w-full mt-10 md:mt-0">
        <div className="w-full mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-black">
            Support / Help Center
          </h1>
          <p className="mt-2 text-gray-700 text-sm sm:text-base">
            Find answers to common questions or contact our support team.
          </p>
        </div>
      </div>
      <hr className="my-8 w-full h-[2px] bg-gray-200" />
      {/* Main Content */}
      <div className="w-full bg-white">
        <div className="w-full mx-auto">
          {/* FAQ Section */}
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-black mb-8">
              Frequently Asked Questions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="border border-gray-200 rounded-lg bg-white"
                >
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value={faq.id} className="border-0">
                      <AccordionTrigger className="px-6 py-4 hover:bg-gray-50 text-black font-semibold text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-4 text-gray-700">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              ))}
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-black mb-8">
            Need More Help?
          </h3>
          <div className="border border-gray-200 rounded-lg bg-white p-6 sm:p-8">
            <p className="text-gray-700 mb-6">
              If your question isn't listed, you can reach out to our support
              team directly.
            </p>

            {/* Email Section */}
            <div className="mb-6 flex items-center justify-start gap-2">
              <p className="text-sm font-medium text-gray-700">Email:</p>
              <p className="text-orange-500 font-medium">
                support@trueratesolutions.com
              </p>
            </div>

            <Button
              className="w-full sm:w-fit h-10 sm:px-8 rounded-sm cursor-pointer border border-accent text-accent hover:text-accent hover:bg-accent/15 bg-transparent ml-auto"
              onClick={() =>
                (window.location.href = "mailto:support@trueratesolutions.com")
              }
            >
              Contact Support
            </Button>
          </div>
        </div>
      </div>
      <hr className="my-8 w-full h-[2px] bg-gray-200" />
      {/* Footer */}
      <div className="w-full bg-white">
        <div className="full mx-auto">
          <p className="text-center text-gray-700 text-sm">
            © 2025 TrueRate Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
