import { Card } from "@/components/ui/card"
import Link from "next/link"

export function BillingHistoryCard() {
  const billingData = [
    { date: "Oct 1, 2025", description: "Monitoring (Oct)", amount: "$5,000", action: "Download Invoice" },
    { date: "Sep 15, 2025", description: "Full Report", amount: "$1,500", action: "Download Receipt" },
    { date: "Sep 1, 2025", description: "Monitoring (Sep)", amount: "$4,780", action: "Download Invoice" },
    { date: "Aug 1, 2025", description: "Monitoring (Aug)", amount: "$3,200", action: "Download Invoice" },
  ]

  return (
    <Card className="mb-8 border border-gray-200 bg-white p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-black">Billing History</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-4 py-3 text-left text-sm font-semibold text-black">Date</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-black">Description</th>
              <th className="hidden px-4 py-3 text-left text-sm font-semibold text-black sm:table-cell">Amount</th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-black">Action</th>
            </tr>
          </thead>
          <tbody>
            {billingData.map((row, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-4 text-sm text-black">{row.date}</td>
                <td className="px-4 py-4 text-sm text-black">{row.description}</td>
                <td className="hidden px-4 py-4 text-sm text-black sm:table-cell">{row.amount}</td>
                <td className="px-4 py-4 text-right">
                  <Link href={"/dashboard/billing/invoice/download"} className="text-sm font-medium text-accent hover:text-accent/90">
                    {row.action}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 text-right">
        <a href="#" className="text-sm font-medium text-accent hover:text-accent/90">
          View All Invoices
        </a>
      </div>
    </Card>
  )
}
