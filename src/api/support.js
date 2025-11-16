import { apiFetch } from "./config";

// Get FAQs (placeholder)
export const getFaqs = async () => {
  return {
    success: true,
    data: {
      faqs: [
        {
          id: 1,
          question: "How do I upload transaction data?",
          answer:
            "Navigate to Upload New Scan and either connect Stripe or upload a CSV file.",
          category: "Getting Started",
        },
        {
          id: 2,
          question: "What is the monitoring service?",
          answer:
            "Our monitoring service tracks your payment processing performance monthly.",
          category: "Features",
        },
      ],
    },
  };
};

// Create support ticket (placeholder)
export const createTicket = async (ticketData) => {
  return apiFetch("/support/tickets", {
    method: "POST",
    body: JSON.stringify(ticketData),
  });
};
