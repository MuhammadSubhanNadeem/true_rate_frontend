import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"; // ✅ Use shadcn/ui accordion

export default function FAQPricingBilling() {
const items = [
  {
    id: "item-1",
    question: "How does pricing work?",
    ans: "Hybrid pricing model with a flat base monitoring fee ($500–$1,500/month for Stripe, $2,500–$5,000 for enterprise) plus a 10% performance fee on verified monthly savings, capped at $5,000/month.",
  },
  {
    id: "item-2",
    question: "What counts as 'verified savings'?",
    ans: "Calculated from the difference between your baseline effective rate and the current month's effective rate, adjusted for transaction volume and card mix. Formula: Verified Savings = (Baseline Rate − Current Rate) × Current Volume.",
  },
  {
    id: "item-3",
    question: "Why include a performance fee?",
    ans: "It aligns incentives — TrueRate succeeds when you do. It's a shared-success model with predictable caps.",
  },
  {
    id: "item-4",
    question: "Why is there a cap?",
    ans: "The cap ensures predictability. Even during months of exceptional savings, your total bill will never exceed the published cap.",
  },
  {
    id: "item-5",
    question: "What if there are no savings in a given month?",
    ans: "You only pay your base monitoring fee. Performance fees are only billed when savings are verified.",
  },
  {
    id: "item-6",
    question: "Are there contracts or setup fees?",
    ans: "No. All plans are month-to-month with a 14-day free trial and no setup or hidden fees. You can cancel anytime before your next billing cycle.",
  },
  {
    id: "item-7",
    question: "Do you charge extra for CEDP compliance monitoring?",
    ans: "No. CEDP compliance tracking is included in all plans at no additional cost.",
  },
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
              <p>{item.ans}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
