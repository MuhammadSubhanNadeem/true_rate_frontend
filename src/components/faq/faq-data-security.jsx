import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"; // ✅ use shadcn accordion instead of custom one

export default function FAQDataSecurity() {
  const items = [
    {
      id: "item-1",
      question: "Is my card data safe?",
      ans: "Yes. TrueRate analyzes transaction metadata only — never full card numbers, CVV codes, or cardholder information.",
    },
    {
      id: "item-2",
      question: "How is data transferred?",
      ans: "Stripe connections use read-only API scopes; CSV uploads and SFTP transfers are encrypted in transit and at rest; all systems are SOC-aligned with 24-month retention limits.",
    },
    {
      id: "item-3",
      question: "Can you automate CSV uploads?",
      ans: "Yes. Enterprise and platform customers can enable secure SFTP automation to remove manual uploads.",
    },
    {
      id: "item-4",
      question: "How long do you retain my data?",
      ans: "Transaction metadata is retained for 24 months to support trend analysis and compliance reporting. You can request deletion at any time.",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8">
      <h2 className="text-xl md:text-2xl font-bold text-black mb-6">
        Data & Security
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
