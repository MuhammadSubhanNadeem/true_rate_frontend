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
      <div className="max-w-6xl mx-auto">
        <div className="max-w-4xl mx-auto py-12">
          <h1 className="text-3xl font-bold mb-2 text-black">
            Terms of Service
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            <strong>Effective Date:</strong> October 25, 2025 |{" "}
            <strong>Last Updated:</strong> October 25, 2025
          </p>

          <p className="text-gray-800">
            Welcome to TrueRate, provided by TrueNorth Analytics, LLC
            ("TrueNorth," "we," "us," or "our"), a Wyoming company. These terms
            are straightforward: use our service fairly, we'll provide good
            analytics, and we'll both be reasonable if issues come up.
          </p>

          <hr className="my-8" />

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              The Basics
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              What TrueRate Does
            </h3>
            <p className="text-gray-800">
              We analyze your payment processing data to identify optimization
              opportunities. We show you what's costing you money—you decide
              what to fix.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              What TrueRate Doesn't Do
            </h3>
            <p className="text-gray-800">
              We don't implement changes, negotiate with processors, or provide
              consulting. We're an analytics tool, not a consulting service.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              By Using TrueRate
            </h3>
            <p className="text-gray-800">
              You agree to these terms. If you don't agree, please don't use our
              service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Our Services
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Free Preview
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>See your optimization score (0-100)</li>
              <li>View issue count and estimated impact</li>
              <li>No credit card required</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Full Report ($500-$2,500 one-time)
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Complete transaction analysis</li>
              <li>Field-level breakdown</li>
              <li>Exportable PDF and CSV</li>
              <li>
                <strong>Refund guarantee:</strong> If your score is 95+ with no
                actionable issues, request a refund within 7 days
              </li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Monthly Monitoring ($500-$1,500/month + 10% of verified savings)
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Automated monthly analysis</li>
              <li>Historical trends and alerts</li>
              <li>Capped at $3,000-$5,000/month</li>
              <li>
                <strong>14-day free trial</strong>
              </li>
              <li>Cancel anytime</li>
            </ul>

            <p className="text-sm text-gray-800">
              Pricing based on your annual payment volume. See{" "}
              <a
                href="https://trueratesolutions.com/pricing"
                className="text-primary hover:underline"
              >
                trueratesolutions.com/pricing
              </a>{" "}
              for details.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Your Account
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Your Responsibilities
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Provide accurate information</li>
              <li>Keep your login secure</li>
              <li>You're responsible for activity on your account</li>
              <li>You must be 18+ to use TrueRate</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Stripe Connection
            </h3>
            <p className="text-gray-800">
              If you connect Stripe, you authorize read-only access to
              transaction data. You can disconnect anytime through your Stripe
              dashboard.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Data & Privacy
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              What We Analyze
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Transaction amounts, dates, and timing</li>
              <li>Card types and interchange categories</li>
              <li>AVS results and MCC codes</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              What We NEVER See
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Full card numbers</li>
              <li>CVV codes</li>
              <li>Cardholder names or addresses</li>
              <li>Any personally identifiable payment information</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Data Security
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Encrypted in transit and at rest</li>
              <li>24-month retention for trend analysis</li>
              <li>You can request deletion anytime</li>
            </ul>

            <p className="text-sm text-gray-800">
              See our{" "}
              <a href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </a>{" "}
              for complete details.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Payment Terms
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Full Report
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>One-time payment before accessing full analysis</li>
              <li>
                Prices: $500 (&lt;$10M volume), $1,500 ($10M-$50M), $2,500
                ($50M-$200M)
              </li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Monthly Monitoring
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>14-day free trial (no charge if you cancel)</li>
              <li>
                Base fee + 10% of verified savings, never exceeding the monthly
                cap
              </li>
              <li>
                Verified savings = (Baseline Rate - Current Rate) × Current
                Volume
              </li>
              <li>If no savings in a month, you only pay the base fee</li>
              <li>Cancel anytime—takes effect at end of billing period</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Payments
            </h3>
            <p className="text-gray-800">
              Processed securely through Stripe. Prices exclude applicable
              taxes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Using TrueRate Responsibly
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              You Agree Not To
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Violate any laws</li>
              <li>Attempt to hack or reverse engineer our service</li>
              <li>Resell or redistribute our service</li>
              <li>Upload data you don't have rights to use</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Implementation Is On You
            </h3>
            <p className="text-gray-800">
              We identify issues. You're responsible for working with your
              processor, dev team, or consultants to implement fixes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Disclaimers
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              No Guarantees
            </h3>
            <p className="text-gray-800">
              We provide analytics "as is" without guaranteeing:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Specific savings amounts</li>
              <li>Uninterrupted service</li>
              <li>Error-free analysis</li>
            </ul>
            <p className="text-gray-800">
              Results are estimates based on transaction metadata. Actual
              savings vary based on your card mix, processor fees, and
              implementation.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Third-Party Services
            </h3>
            <p className="text-gray-800">
              We rely on Stripe, AWS, and other providers. We're not responsible
              for their downtime or issues.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Liability Limits
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Our Maximum Liability
            </h3>
            <p className="text-gray-800">
              Limited to the amount you paid us in the past 12 months, or
              $1,000, whichever is greater.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              We're Not Liable For
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Lost profits or revenue</li>
              <li>Indirect or consequential damages</li>
              <li>Data loss</li>
              <li>Business interruption</li>
            </ul>

            <p className="text-sm text-gray-800">
              This is standard for SaaS services and keeps our pricing
              affordable.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Cancellation
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              You Can Cancel
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Close your account anytime</li>
              <li>
                Cancel Monitoring subscription anytime (effective at end of
                billing period)
              </li>
              <li>Request data export within 30 days</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              We Can Suspend/Cancel If
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>You violate these terms</li>
              <li>Payment fails repeatedly</li>
              <li>We discontinue the service (with 30 days notice)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">Disputes</h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Governing Law
            </h3>
            <p className="text-gray-800">Wyoming law governs these terms.</p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Informal Resolution First
            </h3>
            <p className="text-gray-800">
              Contact us at{" "}
              <a
                href="mailto:legal@trueratesolutions.com"
                className="text-primary hover:underline"
              >
                legal@trueratesolutions.com
              </a>{" "}
              before taking legal action.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Arbitration
            </h3>
            <p className="text-gray-800">
              Disputes are resolved through binding arbitration in Wyoming, not
              courts. No class actions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              General Terms
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Changes to Terms
            </h3>
            <p className="text-gray-800">
              We may update these terms. We'll notify you of material changes
              via email. Continued use means you accept the changes.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Intellectual Property
            </h3>
            <p className="text-gray-800">
              TrueRate, our reports, and algorithms are owned by TrueNorth
              Analytics, LLC. You get a license to use them for your business
              only.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Entire Agreement
            </h3>
            <p className="text-gray-800">
              These terms plus our Privacy Policy are the complete agreement
              between us.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Assignment
            </h3>
            <p className="text-gray-800">
              You can't transfer your account without permission. We can
              transfer our rights and obligations.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Contact Us
            </h2>
            <ul className="list-none pl-0">
              <li className="text-gray-800">
                <strong className="text-black">General Questions:</strong>{" "}
                <a
                  href="mailto:contact@trueratesolutions.com"
                  className="text-primary hover:underline"
                >
                  contact@trueratesolutions.com
                </a>
              </li>
              <li className="text-gray-800">
                <strong className="text-black">Legal Questions:</strong>{" "}
                <a
                  href="mailto:legal@trueratesolutions.com"
                  className="text-primary hover:underline"
                >
                  legal@trueratesolutions.com
                </a>
              </li>
              <li className="text-gray-800">
                <strong className="text-black">Support:</strong>{" "}
                <a
                  href="mailto:support@trueratesolutions.com"
                  className="text-primary hover:underline"
                >
                  support@trueratesolutions.com
                </a>
              </li>
            </ul>
            <p className="mt-4 text-gray-800">
              <strong className="text-black">TrueNorth Analytics, LLC</strong>
              <br />
              Wyoming Limited Liability Company
              <br />
              Website:{" "}
              <a
                href="https://trueratesolutions.com"
                className="text-primary hover:underline"
              >
                trueratesolutions.com
              </a>
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
