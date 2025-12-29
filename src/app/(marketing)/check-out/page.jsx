import Navbar from "@/components/landing/navbar";
import CheckoutPage from "@/components/check-out/checkout-page";
import FullReportCard from "@/components/check-out/full-report-card";
import MonthlyMonitoringCard from "@/components/check-out/monthly-monitoring-card";
import PricingTable from "@/components/check-out/pricing-table";
import Footer from "@/components/landing/footer";
import CheckoutFaq from "@/components/check-out/faq";
import SecurityDataHandling from "@/components/check-out/security-data-handling";

export const metadata = {
  title: "TrueRate | Checkout",
};

export default function Checkout() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="w-full h-full px-5 md:px-6 lg:px-7 xl:px-0">
        <CheckoutPage />
        <FullReportCard />
        <MonthlyMonitoringCard />
        <PricingTable />
        <CheckoutFaq />
        <SecurityDataHandling />
      </div>
      <Footer />
    </div>
  );
}
