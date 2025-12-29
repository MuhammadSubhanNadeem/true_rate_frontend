import Footer from "@/components/landing/footer";
import Navbar from "@/components/landing/navbar";
import React from "react";

export const metadata = {
  title: "TrueRate | Privacy Policy",
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-6xl mx-auto">
        <div className="max-w-4xl mx-auto py-12">
          <h1 className="text-3xl font-bold mb-2 text-black">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">
            <strong>Effective Date:</strong> October 25, 2025 |{" "}
            <strong>Last Updated:</strong> October 25, 2025
          </p>

          <p className="text-gray-800">
            TrueNorth Analytics, LLC ("TrueNorth," "we," or "us") operates
            TrueRate. This policy explains what information we collect, how we
            use it, and your rights. We believe in transparency and keeping
            things simple.
          </p>

          <div className="bg-accent/15 border border-accent/40 rounded-lg p-4 my-6">
            <h2 className="text-lg font-bold text-accent mt-0 mb-1">
              The Most Important Thing
            </h2>
            <p className="text-accent/85 m-0">
              <strong>
                We only analyze transaction metadata—never full card numbers,
                CVV codes, cardholder names, or billing addresses.
              </strong>
            </p>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Information We Collect
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Account Information
            </h3>
            <p className="text-gray-800">When you sign up:</p>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Name and email</li>
              <li>Company name</li>
              <li>Password (encrypted)</li>
              <li>
                Payment info (processed by Stripe—we don't store card numbers)
              </li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Transaction Metadata
            </h3>
            <h4 className="font-semibold text-base mt-3 mb-2 text-gray-800">
              What We See:
            </h4>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Transaction amounts and dates</li>
              <li>Card types (Visa, Mastercard, etc.)</li>
              <li>Authorization and settlement timing</li>
              <li>Interchange categories</li>
              <li>AVS response codes</li>
              <li>Merchant category codes</li>
            </ul>

            <h4 className="font-semibold text-base mt-3 mb-2 text-black">
              What We NEVER See:
            </h4>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Full card numbers</li>
              <li>CVV codes</li>
              <li>Cardholder names</li>
              <li>Billing addresses</li>
              <li>Email addresses or phone numbers</li>
              <li>Any personally identifiable information</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Usage Information
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>How you use the dashboard</li>
              <li>Pages you visit</li>
              <li>IP address and browser type</li>
              <li>Cookies for login and preferences</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              How We Use Your Information
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              To Provide the Service
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Analyze your payment data</li>
              <li>Generate reports and alerts</li>
              <li>Track trends over time</li>
              <li>Process payments</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              To Improve TrueRate
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Fix bugs and add features</li>
              <li>Understand how people use the service</li>
              <li>Make the analytics more accurate</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              To Communicate
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Send receipts and important updates</li>
              <li>Provide customer support</li>
              <li>Send product updates (you can opt out)</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              For Security
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Prevent fraud</li>
              <li>Protect against unauthorized access</li>
              <li>Monitor for security threats</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              How We Share Information
            </h2>

            <p className="font-semibold text-lg text-black">
              We don't sell your data. Period.
            </p>

            <p className="text-gray-800">We only share information with:</p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Service Providers
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Stripe (payment processing)</li>
              <li>AWS (hosting)</li>
              <li>SendGrid (email delivery)</li>
              <li>Analytics tools (anonymized data)</li>
            </ul>
            <p className="text-gray-800">
              All providers sign agreements to protect your data.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Legal Requirements
            </h3>
            <p className="text-gray-800">
              We may disclose information if required by law, subpoena, or court
              order. We'll notify you unless prohibited.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Business Transfers
            </h3>
            <p className="text-gray-800">
              If we're acquired, your information may transfer to the new owner.
              We'll notify you first.
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              With Your Permission
            </h3>
            <p className="text-gray-800">
              We'll ask before sharing for any other reason.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Data Security
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              How We Protect Your Data
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>TLS encryption for data in transit</li>
              <li>AES-256 encryption for data at rest</li>
              <li>SOC 2-aligned security controls</li>
              <li>Regular security audits</li>
              <li>Multi-factor authentication for our team</li>
              <li>24/7 monitoring</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Your Responsibility
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Use a strong password</li>
              <li>Keep your login secure</li>
              <li>Enable two-factor auth if available</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              If There's a Breach
            </h3>
            <p className="text-gray-800">
              We'll notify you within 72 hours and explain what happened and
              what we're doing about it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Data Retention
            </h2>

            <div className="space-y-2 mb-4">
              <p className="text-gray-800">
                <strong className="text-black">Transaction Metadata:</strong> 24
                months
                <br />
                <span className="text-muted-foreground">
                  (Needed for year-over-year trends)
                </span>
              </p>
              <p className="text-gray-800">
                <strong className="text-black">Account Info:</strong> Duration
                of your account + 90 days
              </p>
              <p className="text-gray-800">
                <strong className="text-black">Payment Records:</strong> 7 years
                (tax compliance)
              </p>
            </div>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Want to Delete Your Data?
            </h3>
            <p className="text-gray-800">
              Email{" "}
              <a
                href="mailto:support@trueratesolutions.com"
                className="text-primary hover:underline"
              >
                support@trueratesolutions.com
              </a>{" "}
              anytime. We'll process deletions within 30 days.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Your Rights
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Everyone Gets These Rights:
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li className="text-gray-800">
                <strong className="text-black">Access:</strong> See what data we
                have about you
              </li>
              <li className="text-gray-800">
                <strong className="text-black">Correction:</strong> Fix
                inaccurate information
              </li>
              <li className="text-gray-800">
                <strong className="text-black">Deletion:</strong> Request we
                delete your data
              </li>
              <li className="text-gray-800">
                <strong className="text-black">Export:</strong> Download your
                data in CSV format
              </li>
              <li className="text-gray-800">
                <strong className="text-black">Opt-out:</strong> Unsubscribe
                from marketing emails
              </li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              California Residents (CCPA)
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li className="text-gray-800">
                Right to know what data we collect
              </li>
              <li className="text-gray-800">Right to delete your data</li>
              <li className="text-gray-800">
                Right to opt-out of data sales (we don't sell data)
              </li>
              <li className="text-gray-800">Right to non-discrimination</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              EU/UK Residents (GDPR)
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li className="text-gray-800">All the above rights</li>
              <li className="text-gray-800">Right to restrict processing</li>
              <li className="text-gray-800">Right to object to processing</li>
              <li className="text-gray-800">
                Right to lodge a complaint with your data protection authority
              </li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              To Exercise Your Rights
            </h3>
            <p className="text-gray-800">
              Email{" "}
              <a
                href="mailto:privacy@trueratesolutions.com"
                className="text-primary hover:underline"
              >
                privacy@trueratesolutions.com
              </a>{" "}
              with your request. We'll respond within 30 days.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">Cookies</h2>

            <p className="text-gray-800">We use cookies for:</p>
            <ul className="list-disc pl-6 mb-4">
              <li className="text-gray-800">Keeping you logged in</li>
              <li className="text-gray-800">Remembering your preferences</li>
              <li className="text-gray-800">
                Understanding how people use TrueRate
              </li>
            </ul>

            <p className="text-gray-800">
              You can disable cookies in your browser, but some features may not
              work.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              International Data
            </h2>

            <p className="text-gray-800">
              Your data may be processed in the United States. For EU/UK
              transfers, we use Standard Contractual Clauses approved by the
              European Commission.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Children's Privacy
            </h2>

            <p className="text-gray-800">
              TrueRate is not for anyone under 18. We don't knowingly collect
              information from children. If we discover we have, we'll delete it
              immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Third-Party Services
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Stripe
            </h3>
            <p className="text-gray-800">
              When you connect Stripe, their privacy policy applies too. Review
              it at{" "}
              <a
                href="https://stripe.com/privacy"
                className="text-primary hover:underline"
              >
                stripe.com/privacy
              </a>
              .
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Links
            </h3>
            <p className="text-gray-800">
              Our site may link to other websites. We're not responsible for
              their privacy practices.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Changes to This Policy
            </h2>

            <p className="text-gray-800">
              We'll update this policy occasionally. When we do:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li className="text-gray-800">
                We'll email you about material changes
              </li>
              <li className="text-gray-800">
                We'll update the "Last Updated" date above
              </li>
              <li className="text-gray-800">
                Continued use means you accept the changes
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              Contact Us
            </h2>
            <ul className="list-none pl-0">
              <li className="text-gray-800">
                <strong className="text-black">Privacy Questions:</strong>{" "}
                <a
                  href="mailto:privacy@trueratesolutions.com"
                  className="text-primary hover:underline"
                >
                  privacy@trueratesolutions.com
                </a>
              </li>
              <li className="text-gray-800">
                <strong className="text-black">General Support:</strong>{" "}
                <a
                  href="mailto:support@trueratesolutions.com"
                  className="text-primary hover:underline"
                >
                  support@trueratesolutions.com
                </a>
              </li>
              <li className="text-gray-800">
                <strong className="text-black">Website:</strong>{" "}
                <a
                  href="https://trueratesolutions.com"
                  className="text-primary hover:underline"
                >
                  trueratesolutions.com
                </a>
              </li>
            </ul>
            <p className="mt-4 text-gray-800">
              <strong className="text-black">TrueNorth Analytics, LLC</strong>
              <br />
              Wyoming Limited Liability Company
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-black">
              For Regulators
            </h2>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              EU/UK Data Protection Authorities
            </h3>
            <p className="text-gray-800">
              Find your local authority at{" "}
              <a
                href="https://edpb.europa.eu"
                className="text-primary hover:underline"
              >
                edpb.europa.eu
              </a>
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              California Attorney General
            </h3>
            <p className="text-gray-800">
              For CCPA inquiries:{" "}
              <a
                href="https://oag.ca.gov"
                className="text-primary hover:underline"
              >
                oag.ca.gov
              </a>
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2 text-black">
              Legal Basis for Processing (GDPR)
            </h3>
            <ul className="list-disc pl-6 mb-4 text-gray-800">
              <li>Contract performance (providing the service)</li>
              <li>
                Legitimate interests (improving service, preventing fraud)
              </li>
              <li>Legal compliance</li>
              <li>Consent (marketing communications)</li>
            </ul>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
