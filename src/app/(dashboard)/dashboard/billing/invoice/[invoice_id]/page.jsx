"use client";
import { Button } from "@/components/ui/button";
import { Mail, Printer, Download } from "lucide-react";
import Image from "next/image";
import { useStore } from "@/hooks/useStore";
import { useEffect, use, useState } from "react";
const formatUSD = (cents = 0) =>
    `$${(cents / 100).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
export default function InvoicePage({ params }) {
    const { invoice_id } = use(params);

    const { apiCall, invoiceById, user } = useStore();
    const billingApi = apiCall?.billing;
    const invoice = invoiceById;

    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        const fetchInvoice = async () => {
            if (billingApi && invoice_id) {
                setLoading(true);
                const res = await billingApi.fetchInvoiceById(invoice_id);
                if (!res) {
                    setNotFound(true);
                } else {
                    setNotFound(false);
                }
                setLoading(false);
            }
        };
        fetchInvoice();
    }, [invoice_id]); // dependency on billingApi removed to prevent loop

    if (loading) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-gray-100">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
            </div>
        );
    }

    if (notFound) {
        return (
            <main className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">Invoice not found</h1>
                    <p className="text-gray-600 mb-6">The invoice you are looking for does not exist.</p>
                    <Button onClick={() => window.history.back()} className={"bg-accent text-white hover:bg-accent/90 cursor-pointer"}>
                        Go Back
                    </Button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
            <div className="max-w-4xl mx-auto">
                {/* Header Section */}
                <div className="mb-8 pb-6 border-b border-gray-200">
                    <h1 className="text-2xl sm:text-3xl font-bold text-black mb-2">
                        Invoice #{invoice?.id ?? "---"}
                    </h1>
                    <p className="text-sm text-gray-700">Issued {formatDate(invoice?.issued_at) ?? "--"}</p>
                </div>
                <div className="bg-white p-8 rounded-lg border border-border shadow-sm">
                    {/* Main Content - Two Columns on Desktop, Single on Mobile */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                        {/* Left Column - Invoice Details */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-start gap-2">
                                <p className="text-sm text-gray-700 font-medium">Date:</p>
                                <p className="text-black">{formatDate(invoice?.issued_at) ?? "--"}</p>
                            </div>
                            <div className="flex items-center justify-start gap-2">
                                <p className="text-sm text-gray-700 font-medium">Due:</p>
                                <p className="text-black">{formatDate(invoice?.due_date) ?? "--"}</p>
                            </div>
                            <div className="flex items-center justify-start gap-2">
                                <p className="text-sm text-gray-700 font-medium">Status:</p>
                                <div className="inline-block">
                                    <span className={`${invoice?.status === "open" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"} text-xs font-semibold px-3 py-1 rounded-full ${invoice?.status === "paid" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                        {String(invoice?.status).toUpperCase()}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Bill To */}
                        <div className="text-left lg:text-right">
                            <p className="text-sm text-gray-700 font-medium mb-2">Bill To:</p>
                            <p className="text-lg font-semibold text-black">
                                {user?.first_name} {user?.last_name}
                            </p>
                            <p className="text-sm text-gray-700">{user?.email}</p>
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
                                    <td className="text-right py-3 px-2 text-black">{invoice?.base_amount_cents ? formatUSD(invoice?.base_amount_cents) : "$0"}</td>
                                </tr>
                                <tr className="border-b border-gray-100 bg-gray-50">
                                    <td className="py-3 px-2 text-black">
                                        Performance Fee ({invoice?.perf_rate_pct * 100 ?? 10}%)
                                    </td>
                                    <td className="text-right py-3 px-2 text-black">{invoice?.performance_amount_cents ? formatUSD(invoice?.performance_amount_cents) : "$0"}</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-2 text-gray-700">
                                        (Capped at:  ${invoice?.cap_usd?.toLocaleString() ?? "5,000"})
                                    </td>
                                    <td className="text-right py-3 px-2 text-gray-700">${invoice?.cap_usd?.toLocaleString() ?? "5,000"}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Totals Section */}
                    <div className="w-full flex justify-end mb-8">
                        <div className="w-full space-y-2">
                            <div className="flex justify-between text-black">
                                <span className="text-sm">Subtotal:</span>
                                <span className="font-medium">{formatUSD(invoice?.amount_cents ?? 0)}</span>
                            </div>
                            <div className="flex justify-between text-black">
                                <span className="text-sm">Tax (0%):</span>
                                <span className="font-medium">$0.00</span>
                            </div>
                            <div className="border-t-2 border-gray-200 pt-3 flex justify-between">
                                <span className="font-semibold text-black">Total:</span>
                                <span className="text-xl font-bold text-accent">{formatUSD(invoice?.amount_cents ?? 0)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 mb-6"></div>

                    {/* Payment Details */}
                    <div className="mb-8 space-y-2">
                        {/* <p className="text-sm text-black">
                            <span className="font-semibold">Payment Method:</span> Visa ••••
                            4242
                        </p> */}
                        <p className="text-sm text-black">
                            <span className="font-semibold">Paid:</span> {invoice?.paid_at ? formatDate(invoice.paid_at) : "—"}
                        </p>
                        <div>
                            <span className={invoice?.paid_at ? "bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded inline-block mt-2" : "bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded inline-block mt-2"}>
                                {invoice?.paid_at ? "Payment Received" : "Payment Pending"}
                            </span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-end mt-8 print:hidden">
                    <Button
                        variant="outline"
                        onClick={() => {
                            const subject = encodeURIComponent(`Invoice #${invoice?.id ?? ""}`);
                            const body = encodeURIComponent(`Please find the invoice attached or query it here. \n\nInvoice ID: ${invoice?.id ?? ""}`);
                            window.location.href = `mailto:?subject=${subject}&body=${body}`;
                        }}
                        className="text-gray-700 rounded-sm border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 w-full sm:w-auto"
                    >
                        <Image
                            src="/dashboard/billing/invoice_download/mail.svg"
                            alt="Email Invoice"
                            width={15}
                            height={15}
                        />
                        Email
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => window.print()}
                        className="text-gray-700 rounded-sm border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 w-full sm:w-auto"
                    >
                        <Image
                            src="/dashboard/billing/invoice_download/print.svg"
                            alt="Print Invoice"
                            width={15}
                            height={15}
                        />
                        Print
                    </Button>
                    <Button
                        onClick={() => {
                            const url = invoice?.pdf_url || invoice?.invoice_pdf;
                            if (url) window.open(url, "_blank");
                        }}
                        disabled={!invoice?.pdf_url && !invoice?.invoice_pdf}
                        className="flex items-center justify-center gap-2 rounded-sm bg-accent hover:bg-accent/90 cursor-pointer text-white"
                    >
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