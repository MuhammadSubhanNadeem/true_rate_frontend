import PaymentCheckoutPage from "@/components/check-out/payment/checkout-page";
import FAQSection from "@/components/check-out/payment/faq-section";

export const metadata = {
  title: "TrueRate | Checkout | Payment",
};

export default function Home() {
  return (
    <main>
      <PaymentCheckoutPage />
      <FAQSection />
    </main>
  );
}
