import FAQGeneral from "@/components/faq/faq-general";
import FAQPricingBilling from "@/components/faq/faq-pricing-billing";
import FAQPlatforms from "@/components/faq/faq-platforms";
import FAQDataSecurity from "@/components/faq/faq-data-security";
import FAQTrialsDemo from "@/components/faq/faq-trials-demos";
import Navbar from "@/components/landing/navbar";
import Footer from "@/components/landing/footer";

export const metadata = {
  title: "TrueRate | FAQ",
};

export default function Faq() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="space-y-6">
        <FAQGeneral />
        <FAQPricingBilling />
        <FAQPlatforms />
        <FAQDataSecurity />
        <FAQTrialsDemo />
      </div>
      <Footer />
    </main>
  );
}
