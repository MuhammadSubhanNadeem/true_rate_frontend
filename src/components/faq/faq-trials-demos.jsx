"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"; // ✅ use shadcn/ui components
import Link from "next/link";

export default function FAQTrialsDemo() {
  const items = [
    { id: "item-1", question: "What's included in the free trial?" },
    {
      id: "item-2",
      question: "How do demos work for Enterprise or Platform accounts?",
    },
    { id: "item-3", question: "Can we start with a one-time analysis?" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8">
      <h2 className="text-xl md:text-2xl font-bold text-black mb-6">
        Trials & Demos
      </h2>

      {/* ✅ Replaced custom accordion with shadcn/ui accordion */}
      <Accordion
        type="single"
        collapsible
        className="border border-border rounded-lg overflow-hidden bg-background mb-8 px-5"
      >
        {items.map((item, index) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className={
              index !== items.length - 1
                ? "border-b border-border text-black"
                : "text-black"
            }
          >
            <AccordionTrigger className="cursor-pointer">
              {item.question}
            </AccordionTrigger>

            <AccordionContent className="flex flex-col gap-4 text-balance text-gray-700">
              <p>Answer content goes here</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* ✅ Keeping your "Need Help?" section unchanged */}
      <div className="bg-background rounded-lg py-4 md:py-6">
        <h3 className="text-lg font-bold mb-3 text-black">Need Help?</h3>
        <p className="text-sm text-gray-700 mb-4">
          Email:{" "}
          <Link
            href="mailto:support@trueratesolutions.com"
            className="text-blue-600 hover:underline"
          >
            support@trueratesolutions.com
          </Link>
        </p>
        <p className="text-sm text-gray-700 mb-4">
          Docs:{" "}
          <Link href="#" className="text-blue-600 hover:underline">
            CSV Export Guides
          </Link>{" "}
          |{" "}
          <Link href="#" className="text-blue-600 hover:underline">
            How It Works
          </Link>
        </p>
        <p className="text-sm text-gray-700 mb-4">
          Sales:{" "}
          <Link href="#" className="text-blue-600 hover:underline">
            Contact Us
          </Link>
        </p>
        <p className="text-sm text-gray-700 mt-5 text-center">
          TrueRate is an analytics platform, not a consulting service. We
          identify optimization issues and show you the data. Implementation is
          your responsibility.
        </p>
      </div>
    </div>
  );
}
