import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

export default function FAQGeneral() {
  const items = [
    {
      id: "item-1",
      question: "What does TrueRate do?",
      ans: "TrueRate is a payment analytics platform that analyzes transaction data monthly to identify hidden interchange inefficiencies, compliance gaps, and timing issues that increase processing costs.",
    },
    {
      id: "item-2",
      question: "Who is TrueRate for?",
      ans: "Stripe merchants wanting automated monthly optimization reports, enterprise merchants using processors like Worldpay/Fiserv/Global Payments, and platforms (GovTech, MoR, or Distribution) that process or facilitate payments for others.",
    },
    {
      id: "item-3",
      question: "What do I get each month?",
      ans: "Monthly optimization report (PDF + CSV), dashboard with trends and issue tracking, alerts for new inefficiencies or compliance risks, and CEDP compliance score (for B2B merchants).",
    },
    {
      id: "item-4",
      question: "Do you provide implementation help?",
      ans: "No. TrueRate is an analytics platform, not a consulting service. They identify issues and quantify their cost. Implementation is handled by your processor, dev team, or a third-party consultant.",
    },
    {
      id: "item-5",
      question: "What if my analysis shows nothing wrong?",
      ans: "That's good news — you're optimized. You can cancel during the trial at no cost. Many customers keep TrueRate active for ongoing monitoring to ensure savings hold over time.",
    },
    {
      id: "item-6",
      question: "Which processors do you support?",
      ans: "Automated: Stripe; CSV Uploads: Fiserv, Worldpay, Global Payments, Chase Paymentech, and others; Coming 2026: Automated integrations for Adyen and Braintree.",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-black">General</h2>
      <Accordion
        type="single"
        collapsible
        className="border border-border rounded-lg overflow-hidden bg-background px-5"
        defaultValue="item-1"
      >
        {items.map((item, index) => (
          <AccordionItem
            value={item.id}
            key={item.id}
            className={
              index !== items.length - 1
                ? "border-b border-border text-black"
                : "text-black"
            }
          >
            <AccordionTrigger className="cursor-pointer">
              <span>{item.question}</span>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>{item.ans}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
