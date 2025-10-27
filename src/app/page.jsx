import Navbar from "../components/landing/navbar"
import HeroSection from "../components/landing/hero-section"
import PaymentProcessors from "../components/landing/payment-processors"
import HowItWorks from "../components/landing/how-it-works"
import WhatYouGet from "../components/landing/what-you-get"
import TypicalFindings from "../components/landing/typical-findings"
import PricingSection from "../components/landing/pricing-section"
import MissingLayer from "../components/landing/missing-layer"
import WhoUsesTrueRate from "../components/landing/who-uses-truerate"
import WhyChooseTrueRate from "../components/landing/why-choose-truerate"
import FAQ from "../components/landing/faq"
import Footer from "../components/landing/footer"

export default function Home() {
  return (
    <main className="w-full bg-background">
      <Navbar />
      <HeroSection />
      <PaymentProcessors />
      <HowItWorks />
      <WhatYouGet />
      <TypicalFindings />
      <PricingSection />
      <MissingLayer />
      <WhoUsesTrueRate />
      <WhyChooseTrueRate />
      <FAQ />
      <Footer />
    </main>
  )
}
