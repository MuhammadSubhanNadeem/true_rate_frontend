import { Card } from "@/components/ui/card";
import Link from "next/link";

const DEFAULT_ROWS = [
	{
		date: "Oct 1, 2025",
		description: "Monitoring (Oct)",
		amount: "$5,000",
		action: "Download Invoice",
		href: "#",
	},
	{
		date: "Sep 15, 2025",
		description: "Full Report",
		amount: "$1,500",
		action: "Download Receipt",
		href: "#",
	},
	{
		date: "Sep 1, 2025",
		description: "Monitoring (Sep)",
		amount: "$4,780",
		action: "Download Invoice",
		href: "#",
	},
	{
		date: "Aug 1, 2025",
		description: "Monitoring (Aug)",
		amount: "$3,200",
		action: "Download Invoice",
		href: "#",
	},
];

const formatCurrency = (amount, currency = "USD") => {
	if (amount === null || amount === undefined) return "--";
	const value =
		typeof amount === "number"
			? amount / (amount > 999 ? 100 : 1)
			: parseFloat(amount);
	if (!Number.isFinite(value)) return "--";
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
		maximumFractionDigits: 0,
	}).format(value);
};

const toRow = (invoice) => {
	if (!invoice) return null;
	const created =
		invoice.created_at ??
		invoice.created ??
		invoice.date ??
		invoice.billing_date ??
		null;
	const description =
		invoice.description ??
		invoice.lines?.[0]?.description ??
		invoice.plan?.name ??
		"Monitoring";
	const amount =
		invoice.amount_paid ??
		invoice.amount_due ??
		invoice.total ??
		invoice.amount ??
		null;
	return {
		date: created
			? new Date(created).toLocaleDateString("en-US", {
					month: "short",
					day: "numeric",
					year: "numeric",
			  })
			: invoice.date_display ?? "—",
		description,
		amount: formatCurrency(amount, invoice.currency ?? "USD"),
		action: invoice.status === "paid" ? "Download Invoice" : "View Invoice",
		href:
			invoice.invoice_pdf ??
			invoice.download_url ??
			invoice.receipt_url ??
			"#",
	};
};

export function BillingHistoryCard({ invoices = [] }) {
	const rows =
		Array.isArray(invoices) && invoices.length
			? invoices
					.map(toRow)
					.filter(Boolean)
					.slice(0, 10)
			: DEFAULT_ROWS;

	return (
		<Card className="mb-8 border border-gray-200 bg-white p-6 sm:p-8">
			<div className="mb-6">
				<h2 className="text-lg font-bold text-black">Billing History</h2>
			</div>

			<div className="overflow-x-auto">
				<table className="w-full">
					<thead>
						<tr className="border-b border-gray-200">
							<th className="px-4 py-3 text-left text-sm font-semibold text-black">
								Date
							</th>
							<th className="px-4 py-3 text-left text-sm font-semibold text-black">
								Description
							</th>
							<th className="hidden px-4 py-3 text-left text-sm font-semibold text-black sm:table-cell">
								Amount
							</th>
							<th className="px-4 py-3 text-right text-sm font-semibold text-black">
								Action
							</th>
						</tr>
					</thead>
					<tbody>
						{rows.map((row, index) => (
							<tr
								key={`${row?.date ?? "row"}-${index}`}
								className="border-b border-gray-200 hover:bg-gray-50"
							>
								<td className="px-4 py-4 text-sm text-black">
									{row?.date ?? "—"}
								</td>
								<td className="px-4 py-4 text-sm text-black">
									{row?.description ?? "—"}
								</td>
								<td className="hidden px-4 py-4 text-sm text-black sm:table-cell">
									{row?.amount ?? "—"}
								</td>
								<td className="px-4 py-4 text-right">
									<Link
										href={row?.href ?? "#"}
										className="text-sm font-medium text-accent hover:text-accent/90"
									>
										{row?.action ?? "View Invoice"}
									</Link>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<div className="mt-6 text-right">
				<a
					href="#"
					className="text-sm font-medium text-accent hover:text-accent/90"
				>
					View All Invoices
				</a>
			</div>
		</Card>
	);
}
