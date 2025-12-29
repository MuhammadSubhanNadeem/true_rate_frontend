import HeroSection from "../../../components/solutions/hero-section";
import GovTechPlatforms from "../../../components/solutions/govtech-platforms";
import MoRPlatforms from "../../../components/solutions/mor-platforms";
import DistributionPlatforms from "../../../components/solutions/distribution-platforms";
import EnterpriseMerchants from "../../../components/solutions/enterprise-merchants";
import DirectMerchants from "../../../components/solutions/direct-merchants";
import ComparisonTables from "../../../components/solutions/comparison-tables";
import GetStarted from "../../../components/solutions/get-started";
import Footer from "@/components/landing/footer";
import Navbar from "@/components/landing/navbar";

export const metadata = {
  title: "TrueRate | Solutions",
};

export default function Solutions() {
  return (
    <main className="w-full">
      <Navbar />
      <HeroSection />
      <GovTechPlatforms />
      <MoRPlatforms />
      <DistributionPlatforms />
      <EnterpriseMerchants />
      <DirectMerchants />
      <ComparisonTables />
      <GetStarted />
      <Footer />
    </main>
  );
}
