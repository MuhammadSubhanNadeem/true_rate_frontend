"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"; // ✅ Use shadcn/ui accordion

export default function FAQPricingBilling() {
  const items = [
    { id: "item-1", question: "How does pricing work?" },
    { id: "item-2", question: "What counts as verified savings?" },
    { id: "item-3", question: "Why include a performance fee?" },
    { id: "item-4", question: "Why is there a cap?" },
    { id: "item-5", question: "What if there are no savings in a given month?" },
    { id: "item-6", question: "Are there contracts or setup fees?" },
    { id: "item-7", question: "Do you charge extra for CEDP compliance monitoring?" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8">
      <h2 className="text-xl md:text-2xl font-bold text-black mb-6">
        Pricing & Billing
      </h2>

      <Accordion
        type="single"
        collapsible
        className="border border-border rounded-lg overflow-hidden bg-background px-5"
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
    </div>
  );
}
