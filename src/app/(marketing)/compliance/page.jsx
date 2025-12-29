import HeroSection from "@/components/compliance/hero-section";
import CEDPComplianceSection from "@/components/compliance/cedp-compliance-section";
import FeaturesSection from "@/components/compliance/features-section";
import WhoNeedsSection from "@/components/compliance/who-needs-section";
import Navbar from "@/components/landing/navbar";
import Footer from "@/components/landing/footer";

export const metadata = {
  title: "TrueRate | Compliance",
};

export default function Compliance() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <CEDPComplianceSection />
      <FeaturesSection />
      <WhoNeedsSection />
      <Footer />
    </div>
  );
}
