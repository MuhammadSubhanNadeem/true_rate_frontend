"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"; // ✅ Use shadcn/ui accordion components

export default function FAQPlatforms() {
  const items = [
    { id: "item-1", question: "How is pricing different for platforms?" },
    { id: "item-2", question: "How does revenue share work for distribution partners?" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-6 py-8">
      <h2 className="text-xl md:text-2xl font-bold text-black mb-6">
        Platforms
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
