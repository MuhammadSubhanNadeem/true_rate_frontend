"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

export default function CheckoutFaq() {
  const items = [
    { id: "item-1", question: "If you purchased Full Report" },
    { id: "item-2", question: "If you enabled Monitoring" },
  ];

  const commonQuestions = [
    { id: "cq-1", question: "Do I need Full Report before Monitoring?" },
    { id: "cq-2", question: "Can I add Monitoring later?" },
    { id: "cq-3", question: "What counts as “verified savings”?" },
    { id: "cq-4", question: "What if a month shows no savings?" },
    { id: "cq-5", question: "Can I cancel Monitoring?" },
    { id: "cq-6", question: "Refunds for Full Report?" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto mt-20 flex flex-col gap-12 mb-20">
      {/* After Checkout */}
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
        After Checkout (What to Expect)
      </h2>
      <Accordion
        type="single"
        collapsible
        className="bg-background flex flex-col gap-4 rounded-md"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="border border-gray-200 text-black rounded-md px-5 !overflow-visible last:border-b border-b"
          >
            <AccordionTrigger className="cursor-pointer">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-gray-700">
              <p>Answer content goes here</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Common Questions */}
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
        Common Questions
      </h2>
      <Accordion
        type="single"
        collapsible
        className="bg-background flex flex-col gap-4 rounded-md"
      >
        {commonQuestions.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="border border-gray-200 text-black rounded-md px-5 !overflow-visible last:border-b border-b"
          >
            <AccordionTrigger className="cursor-pointer">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-gray-700">
              <p>Answer content goes here</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
