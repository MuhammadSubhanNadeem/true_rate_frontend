import Footer from "@/components/landing/footer";
import Navbar from "@/components/landing/navbar";
import React from "react";

export const metadata = {
  title: "TrueRate | Terms of Service",
};

export default function Terms() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-4xl mx-auto py-16">
        <h1 className="text-4xl font-bold mb-4 text-black">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mb-8">
          <strong>Effective Date:</strong> October 25, 2025
          <br />
          <strong>Last Updated:</strong> October 25, 2025
        </p>

        <p className="mb-8 text-gray-800">
          Welcome to TrueRate, provided by TrueNorth Analytics, LLC
          ("TrueNorth," "we," "us," or "our"), a Wyoming company. These terms
          are straightforward: use our service fairly, we'll provide good
          analytics, and we'll both be reasonable if issues come up.
        </p>

        <hr className="my-8 border-border" />

        <h2 className="text-2xl font-bold mb-4 text-black">The Basics</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          What TrueRate Does
        </h3>
        <p className="mb-6 text-gray-800">
          We analyze your payment processing data to identify optimization
          opportunities. We show you what's costing you money—you decide what to
          fix.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          What TrueRate Doesn't Do
        </h3>
        <p className="mb-6 text-gray-800">
          We don't implement changes, negotiate with processors, or provide
          consulting. We're an analytics tool, not a consulting service.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          By Using TrueRate
        </h3>
        <p className="mb-8 text-gray-800">
          You agree to these terms. If you don't agree, please don't use our
          service.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Our Services</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Free Preview
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>See your optimization score (0-100)</li>
          <li>View issue count and estimated impact</li>
          <li>No credit card required</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Full Report ($500-$2,500 one-time)
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Complete transaction analysis</li>
          <li>Field-level breakdown</li>
          <li>Exportable PDF and CSV</li>
          <li>
            <strong>Refund guarantee:</strong> If your score is 95+ with no
            actionable issues, request a refund within 7 days
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Monthly Monitoring ($500-$1,500/month + 10% of verified savings)
        </h3>
        <ul className="list-disc list-inside mb-8 space-y-2 text-gray-700">
          <li>Automated monthly analysis</li>
          <li>Historical trends and alerts</li>
          <li>Capped at $3,000-$5,000/month</li>
          <li>
            <strong>14-day free trial</strong>
          </li>
          <li>Cancel anytime</li>
        </ul>

        <p className="mb-8 text-gray-800">
          Pricing based on your annual payment volume. See
          trueratesolutions.com/pricing for details.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Your Account</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Your Responsibilities
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Provide accurate information</li>
          <li>Keep your login secure</li>
          <li>You're responsible for activity on your account</li>
          <li>You must be 18+ to use TrueRate</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Stripe Connection
        </h3>
        <p className="mb-8 text-gray-800">
          If you connect Stripe, you authorize read-only access to transaction
          data. You can disconnect anytime through your Stripe dashboard.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Data & Privacy</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          What We Analyze
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Transaction amounts, dates, and timing</li>
          <li>Card types and interchange categories</li>
          <li>AVS results and MCC codes</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          What We NEVER See
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Full card numbers</li>
          <li>CVV codes</li>
          <li>Cardholder names or addresses</li>
          <li>Any personally identifiable payment information</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Data Security
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Encrypted in transit and at rest</li>
          <li>24-month retention for trend analysis</li>
          <li>You can request deletion anytime</li>
        </ul>

        <p className="mb-8 text-gray-800">
          See our Privacy Policy for complete details.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Payment Terms</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Full Report
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>One-time payment before accessing full analysis</li>
          <li>
            Prices: $500 (&lt;$10M volume), $1,500 ($10M-$50M), $2,500
            ($50M-$200M)
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Monthly Monitoring
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>14-day free trial (no charge if you cancel)</li>
          <li>
            Base fee + 10% of verified savings, never exceeding the monthly cap
          </li>
          <li>
            Verified savings = (Baseline Rate - Current Rate) × Current Volume
          </li>
          <li>If no savings in a month, you only pay the base fee</li>
          <li>Cancel anytime—takes effect at end of billing period</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">Payments</h3>
        <p className="mb-8 text-gray-800">
          Processed securely through Stripe. Prices exclude applicable taxes.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">
          Using TrueRate Responsibly
        </h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          You Agree Not To
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Violate any laws</li>
          <li>Attempt to hack or reverse engineer our service</li>
          <li>Resell or redistribute our service</li>
          <li>Upload data you don't have rights to use</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Implementation Is On You
        </h3>
        <p className="mb-8 text-gray-800">
          We identify issues. You're responsible for working with your
          processor, dev team, or consultants to implement fixes.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Disclaimers</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          No Guarantees
        </h3>
        <p className="mb-6 text-gray-800">
          We provide analytics "as is" without guaranteeing:
        </p>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Specific savings amounts</li>
          <li>Uninterrupted service</li>
          <li>Error-free analysis</li>
        </ul>

        <p className="mb-8 text-gray-800">
          Results are estimates based on transaction metadata. Actual savings
          vary based on your card mix, processor fees, and implementation.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Third-Party Services
        </h3>
        <p className="mb-8 text-gray-800">
          We rely on Stripe, AWS, and other providers. We're not responsible for
          their downtime or issues.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Liability Limits</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Our Maximum Liability
        </h3>
        <p className="mb-6 text-gray-800">
          Limited to the amount you paid us in the past 12 months, or $1,000,
          whichever is greater.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          We're Not Liable For
        </h3>
        <ul className="list-disc list-inside mb-8 space-y-2 text-gray-700">
          <li>Lost profits or revenue</li>
          <li>Indirect or consequential damages</li>
          <li>Data loss</li>
          <li>Business interruption</li>
        </ul>

        <p className="mb-8 text-gray-800">
          This is standard for SaaS services and keeps our pricing affordable.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Cancellation</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          You Can Cancel
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Close your account anytime</li>
          <li>
            Cancel Monitoring subscription anytime (effective at end of billing
            period)
          </li>
          <li>Request data export within 30 days</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          We Can Suspend/Cancel If
        </h3>
        <ul className="list-disc list-inside mb-8 space-y-2 text-gray-700">
          <li>You violate these terms</li>
          <li>Payment fails repeatedly</li>
          <li>We discontinue the service (with 30 days notice)</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4 text-black">Disputes</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Governing Law
        </h3>
        <p className="mb-6 text-gray-800">Wyoming law governs these terms.</p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Informal Resolution First
        </h3>
        <p className="mb-6 text-gray-800">
          Contact us at legal@trueratesolutions.com before taking legal action.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Arbitration
        </h3>
        <p className="mb-8 text-gray-800">
          Disputes are resolved through binding arbitration in Wyoming, not
          courts. No class actions.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">General Terms</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Changes to Terms
        </h3>
        <p className="mb-6 text-gray-800">
          We may update these terms. We'll notify you of material changes via
          email. Continued use means you accept the changes.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Intellectual Property
        </h3>
        <p className="mb-6 text-gray-800">
          TrueRate, our reports, and algorithms are owned by TrueNorth
          Analytics, LLC. You get a license to use them for your business only.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Entire Agreement
        </h3>
        <p className="mb-6 text-gray-800">
          These terms plus our Privacy Policy are the complete agreement between
          us.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">Assignment</h3>
        <p className="mb-8 text-gray-800">
          You can't transfer your account without permission. We can transfer
          our rights and obligations.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Contact Us</h2>

        <p className="mb-12 text-gray-800">
          <strong>General Questions:</strong> contact@trueratesolutions.com
          <br />
          <strong>Legal Questions:</strong> legal@trueratesolutions.com
          <br />
          <strong>Support:</strong> support@trueratesolutions.com
          <br />
          <br />
          <strong>TrueNorth Analytics, LLC</strong>
          <br />
          Wyoming Limited Liability Company
          <br />
          Website: trueratesolutions.com
        </p>

        <p className="text-sm border-t border-border pt-8 text-gray-800">
          <strong>
            By using TrueRate, you agree to these Terms of Service.
          </strong>
        </p>
      </div>
      <Footer />
    </main>
  );
}
