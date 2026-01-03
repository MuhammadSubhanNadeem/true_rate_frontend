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
      <div className="max-w-4xl mx-auto py-16">
        <h1 className="text-4xl font-bold mb-4 text-black">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">
          <strong>Effective Date:</strong> October 25, 2025
          <br />
          <strong>Last Updated:</strong> October 25, 2025
        </p>

        <p className="mb-6 text-gray-800">
          TrueNorth Analytics, LLC ("TrueNorth," "we," or "us") operates
          TrueRate. This policy explains what information we collect, how we use
          it, and your rights. We believe in transparency and keeping things
          simple.
        </p>

        <hr className="my-8 border-border" />

        <h2 className="text-2xl font-bold mb-4 text-black">
          The Most Important Thing
        </h2>
        <p className="mb-8 p-4 bg-card border border-border rounded text-gray-700">
          <strong>
            We only analyze transaction metadata—never full card numbers, CVV
            codes, cardholder names, or billing addresses.
          </strong>
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">
          Information We Collect
        </h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Account Information
        </h3>
        <p className="mb-4 text-gray-800">When you sign up:</p>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Name and email</li>
          <li>Company name</li>
          <li>Password (encrypted)</li>
          <li>
            Payment info (processed by Stripe—we don't store card numbers)
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Transaction Metadata
        </h3>
        <p className="mb-3 text-gray-800">
          <strong>What We See:</strong>
        </p>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Transaction amounts and dates</li>
          <li>Card types (Visa, Mastercard, etc.)</li>
          <li>Authorization and settlement timing</li>
          <li>Interchange categories</li>
          <li>AVS response codes</li>
          <li>Merchant category codes</li>
        </ul>

        <p className="mb-3 text-gray-800">
          <strong>What We NEVER See:</strong>
        </p>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Full card numbers</li>
          <li>CVV codes</li>
          <li>Cardholder names</li>
          <li>Billing addresses</li>
          <li>Email addresses or phone numbers</li>
          <li>Any personally identifiable information</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Usage Information
        </h3>
        <ul className="list-disc list-inside mb-8 space-y-2 text-gray-700">
          <li>How you use the dashboard</li>
          <li>Pages you visit</li>
          <li>IP address and browser type</li>
          <li>Cookies for login and preferences</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4 text-black">
          How We Use Your Information
        </h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          To Provide the Service
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Analyze your payment data</li>
          <li>Generate reports and alerts</li>
          <li>Track trends over time</li>
          <li>Process payments</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          To Improve TrueRate
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Fix bugs and add features</li>
          <li>Understand how people use the service</li>
          <li>Make the analytics more accurate</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          To Communicate
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Send receipts and important updates</li>
          <li>Provide customer support</li>
          <li>Send product updates (you can opt out)</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          For Security
        </h3>
        <ul className="list-disc list-inside mb-8 space-y-2 text-gray-700">
          <li>Prevent fraud</li>
          <li>Protect against unauthorized access</li>
          <li>Monitor for security threats</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4 text-black">
          How We Share Information
        </h2>

        <p className="font-semibold mb-4 text-gray-800">
          <strong>We don't sell your data. Period.</strong>
        </p>

        <p className="mb-4 text-gray-800">We only share information with:</p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Service Providers
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Stripe (payment processing)</li>
          <li>AWS (hosting)</li>
          <li>SendGrid (email delivery)</li>
          <li>Analytics tools (anonymized data)</li>
        </ul>

        <p className="mb-8 text-gray-800">
          All providers sign agreements to protect your data.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Legal Requirements
        </h3>
        <p className="mb-6 text-gray-800">
          We may disclose information if required by law, subpoena, or court
          order. We'll notify you unless prohibited.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Business Transfers
        </h3>
        <p className="mb-6 text-gray-800">
          If we're acquired, your information may transfer to the new owner.
          We'll notify you first.
        </p>

        <h3 className="text-xl font-semibold mb-8 text-gray-800">
          With Your Permission
        </h3>
        <p className="mb-8 text-gray-800">
          We'll ask before sharing for any other reason.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Data Security</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          How We Protect Your Data
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>TLS encryption for data in transit</li>
          <li>AES-256 encryption for data at rest</li>
          <li>SOC 2-aligned security controls</li>
          <li>Regular security audits</li>
          <li>Multi-factor authentication for our team</li>
          <li>24/7 monitoring</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Your Responsibility
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Use a strong password</li>
          <li>Keep your login secure</li>
          <li>Enable two-factor auth if available</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          If There's a Breach
        </h3>
        <p className="mb-8 text-gray-800">
          We'll notify you within 72 hours and explain what happened and what
          we're doing about it.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Data Retention</h2>

        <p className="mb-8 text-gray-800">
          <strong>Transaction Metadata:</strong> 24 months
          <br />
          (Needed for year-over-year trends)
          <br />
          <br />
          <strong>Account Info:</strong> Duration of your account + 90 days
          <br />
          <br />
          <strong>Payment Records:</strong> 7 years (tax compliance)
          <br />
          <br />
          <strong>Want to Delete Your Data?</strong>
          <br />
          Email support@trueratesolutions.com anytime. We'll process deletions
          within 30 days.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Your Rights</h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Everyone Gets These Rights:
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>
            <strong>Access:</strong> See what data we have about you
          </li>
          <li>
            <strong>Correction:</strong> Fix inaccurate information
          </li>
          <li>
            <strong>Deletion:</strong> Request we delete your data
          </li>
          <li>
            <strong>Export:</strong> Download your data in CSV format
          </li>
          <li>
            <strong>Opt-out:</strong> Unsubscribe from marketing emails
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          California Residents (CCPA)
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>Right to know what data we collect</li>
          <li>Right to delete your data</li>
          <li>Right to opt-out of data sales (we don't sell data)</li>
          <li>Right to non-discrimination</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          EU/UK Residents (GDPR)
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2 text-gray-700">
          <li>All the above rights</li>
          <li>Right to restrict processing</li>
          <li>Right to object to processing</li>
          <li>
            Right to lodge a complaint with your data protection authority
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          To Exercise Your Rights
        </h3>
        <p className="mb-8 text-gray-800">
          Email privacy@trueratesolutions.com with your request. We'll respond
          within 30 days.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">Cookies</h2>

        <p className="mb-8 text-gray-800">We use cookies for:</p>
        <ul className="list-disc list-inside mb-8 space-y-2 text-gray-700">
          <li>Keeping you logged in</li>
          <li>Remembering your preferences</li>
          <li>Understanding how people use TrueRate</li>
        </ul>

        <p className="mb-8 text-gray-800">
          You can disable cookies in your browser, but some features may not
          work.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">
          International Data
        </h2>

        <p className="mb-8 text-gray-800">
          Your data may be processed in the United States. For EU/UK transfers,
          we use Standard Contractual Clauses approved by the European
          Commission.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">
          Children's Privacy
        </h2>

        <p className="mb-8 text-gray-800">
          TrueRate is not for anyone under 18. We don't knowingly collect
          information from children. If we discover we have, we'll delete it
          immediately.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">
          Third-Party Services
        </h2>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">Stripe</h3>
        <p className="mb-6 text-gray-800">
          When you connect Stripe, their privacy policy applies too. Review it
          at stripe.com/privacy.
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">Links</h3>
        <p className="mb-8 text-gray-800">
          Our site may link to other websites. We're not responsible for their
          privacy practices.
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">
          Changes to This Policy
        </h2>

        <p className="mb-8 text-gray-800">
          We'll update this policy occasionally. When we do:
        </p>
        <ul className="list-disc list-inside mb-8 space-y-2 text-gray-700">
          <li>We'll email you about material changes</li>
          <li>We'll update the "Last Updated" date above</li>
          <li>Continued use means you accept the changes</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4 text-black">Contact Us</h2>

        <p className="mb-8 text-gray-800">
          <strong>Privacy Questions:</strong> privacy@trueratesolutions.com
          <br />
          <strong>General Support:</strong> support@trueratesolutions.com
          <br />
          <strong>Website:</strong> trueratesolutions.com
          <br />
          <br />
          <strong>TrueNorth Analytics, LLC</strong>
          <br />
          Wyoming Limited Liability Company
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">For Regulators</h2>

        <p className="mb-6 text-gray-800">
          <strong>EU/UK Data Protection Authorities</strong>
          <br />
          Find your local authority at edpb.europa.eu
        </p>

        <p className="mb-6 text-gray-800">
          <strong>California Attorney General</strong>
          <br />
          For CCPA inquiries: oag.ca.gov
        </p>

        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          Legal Basis for Processing (GDPR)
        </h3>
        <ul className="list-disc list-inside mb-12 space-y-2 text-gray-700">
          <li>Contract performance (providing the service)</li>
          <li>Legitimate interests (improving service, preventing fraud)</li>
          <li>Legal compliance</li>
          <li>Consent (marketing communications)</li>
        </ul>

        <p className="text-sm border-t border-border pt-8 text-gray-800">
          <strong>By using TrueRate, you agree to this Privacy Policy.</strong>
        </p>
      </div>
      <Footer />
    </main>
  );
}
