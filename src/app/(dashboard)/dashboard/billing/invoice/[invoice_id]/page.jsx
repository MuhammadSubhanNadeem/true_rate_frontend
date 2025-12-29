import { Button } from "@/components/ui/button";
import { Mail, Printer, Download } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "TrueRate | Dashboard | Invoice",
};

export default async function InvoicePage({ params }) {
  const { invoice_id } = await params;

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 pb-6 border-b border-gray-200">
          <h1 className="text-2xl sm:text-3xl font-bold text-black mb-2">
            Invoice #INV-2025-10-001
          </h1>
          <p className="text-sm text-gray-700">Issued October 1, 2025</p>
        </div>
        <div className="bg-white p-8 rounded-lg border border-border shadow-sm">
          {/* Main Content - Two Columns on Desktop, Single on Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Left Column - Invoice Details */}
            <div className="space-y-2">
              <div className="flex items-center justify-start gap-2">
                <p className="text-sm text-gray-700 font-medium">Date:</p>
                <p className="text-black">Oct 1, 2025</p>
              </div>
              <div className="flex items-center justify-start gap-2">
                <p className="text-sm text-gray-700 font-medium">Due:</p>
                <p className="text-black">Oct 1, 2025</p>
              </div>
              <div className="flex items-center justify-start gap-2">
                <p className="text-sm text-gray-700 font-medium">Status:</p>
                <div className="inline-block">
                  <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                    PAID
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Bill To */}
            <div className="text-left lg:text-right">
              <p className="text-sm text-gray-700 font-medium mb-2">Bill To:</p>
              <p className="text-lg font-semibold text-black">
                Acme Corporation
              </p>
              <p className="text-sm text-gray-700">john@acme.com</p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 mb-6"></div>

          {/* Items Table */}
          <div className="mb-8">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-2 text-sm font-semibold text-black">
                    Description
                  </th>
                  <th className="text-right py-3 px-2 text-sm font-semibold text-black">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-2 text-black">Monitoring Base Fee</td>
                  <td className="text-right py-3 px-2 text-black">$1,000</td>
                </tr>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <td className="py-3 px-2 text-black">
                    Performance Fee (10% of $46,200)
                  </td>
                  <td className="text-right py-3 px-2 text-black">$4,000</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-2 text-gray-700">
                    (Capped at: $5,000)
                  </td>
                  <td className="text-right py-3 px-2 text-gray-700">—</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals Section */}
          <div className="w-full flex justify-end mb-8">
            <div className="w-full space-y-2">
              <div className="flex justify-between text-black">
                <span className="text-sm">Subtotal:</span>
                <span className="font-medium">$5,000.00</span>
              </div>
              <div className="flex justify-between text-black">
                <span className="text-sm">Tax (0%):</span>
                <span className="font-medium">$0.00</span>
              </div>
              <div className="border-t-2 border-gray-200 pt-3 flex justify-between">
                <span className="font-semibold text-black">Total:</span>
                <span className="text-xl font-bold text-accent">$5,000.00</span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 mb-6"></div>

          {/* Payment Details */}
          <div className="mb-8 space-y-2">
            <p className="text-sm text-black">
              <span className="font-semibold">Payment Method:</span> Visa ••••
              4242
            </p>
            <p className="text-sm text-black">
              <span className="font-semibold">Paid:</span> Oct 1, 2025
            </p>
            <div>
              <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded inline-block mt-2">
                Payment Received
              </span>
            </div>
          </div>

          {/* Action Buttons */}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8">
          <Button
            variant="outline"
            className="text-gray-700 rounded-sm border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 w-full sm:w-auto"
          >
            <Image
              src="/dashboard/billing/invoice_download/mail.svg"
              alt="Download PDF"
              width={15}
              height={15}
            />
            Email
          </Button>
          <Button
            variant="outline"
            className="text-gray-700 rounded-sm border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 w-full sm:w-auto"
          >
            <Image
              src="/dashboard/billing/invoice_download/print.svg"
              alt="Download PDF"
              width={15}
              height={15}
            />
            Print
          </Button>
          <Button className="flex items-center justify-center gap-2 rounded-sm bg-accent hover:bg-accent/90 cursor-pointer text-white">
            <Image
              src="/dashboard/billing/invoice_download/download.svg"
              alt="Download PDF"
              width={14}
              height={14}
            />
            Download PDF
          </Button>
        </div>
      </div>
    </main>
  );
}
