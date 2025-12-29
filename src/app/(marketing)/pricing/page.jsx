import Navbar from "@/components/landing/navbar";
import HeroSection from "../../../components/pricing/hero-section";
import PurchaseFullReport from "@/components/pricing/purchase-full-report";
import AddMonthlyMonitoring from "@/components/pricing/add-monthly-monitoring";
import PlatformPricingBreakdown from "@/components/pricing/platform-pricing-breakdown";
import SummaryTable from "@/components/pricing/summary-table";
import AllPlansInclude from "@/components/pricing/all-plans-include";
import Footer from "@/components/landing/footer";
import PlatformPricing from "@/components/pricing_v2/platform-pricing";
import PricingPlans from "@/components/pricing_v2/pricing-plans";

export const metadata = {
  title: "TrueRate | Pricing",
};

export default function Page() {
  return (
    <main className="w-full">
      <Navbar />
      {/* <HeroSection />
      <PurchaseFullReport />
      <AddMonthlyMonitoring />
      <PlatformPricingBreakdown />
      <SummaryTable />
      <AllPlansInclude /> */}
      <PricingPlans />
      <PlatformPricing />
      <SummaryTable />
      <Footer />
    </main>
  );
}
