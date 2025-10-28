export default function CommonQuestions() {
  const faqs = [
    {
      question: "How much will the full report cost?",
      answer: "Pricing is based on your annual card processing volume. See pricing section above.",
    },
    {
      question: "Do I need a credit card for the preview?",
      answer: "No. The credit card is only required for the full report ($500-$2,500) and monthly monitoring.",
    },
    {
      question: "Can I add monitoring later?",
      answer: "Yes. You can purchase the full report first, then add monthly monitoring anytime.",
    },
    {
      question: "What if my preview shows nothing wrong?",
      answer: "Great! You're already optimized. No need to purchase anything.",
    },
    {
      question: "How long does the full report take?",
      answer: "Typically 24-48 hours after purchase. We'll email you when it's ready.",
    },
    {
      question: "What if I need to purchase something?",
      answer: "Yes. If your report shows optimization score >95 with no actionable issues, full refund within 7 days.",
    }
  ]

  return (
    <div className="w-full">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-black">Common Questions</h2>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className={idx===0 ? "pt-4":"border-t border-gray-200 pt-4"}>
            <h3 className="font-bold text-base md:text-lg mb-1 text-gray-900">{faq.question}</h3>
            {faq.answer && <p className="text-sm md:text-base text-gray-700">{faq.answer}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
