import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"; // ✅ Use shadcn/ui accordion components

export default function FAQPlatforms() {
const items = [
  {
    id: "item-1",
    question: "How is pricing different for platforms?",
    ans: "GovTech (PayFac): Flat $5K–$15K/month; MoR (Merchant of Record): Base $2.5K–$5K + 10% capped performance; Distribution (Referral): 20–30% revenue share.",
  },
  {
    id: "item-2",
    question: "How does revenue share work for distribution partners?",
    ans: "In the referral model, merchants pay TrueRate directly and the platform earns 20–30% of merchant fees. In the white-label model, the platform pays a wholesale rate and resells at its own price.",
  },
];


  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8">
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
              <p>{item.ans}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
