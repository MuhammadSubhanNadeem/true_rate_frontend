"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { BillingHeader } from "@/components/dashboard/billing/billing-header";
import { getBillingInvoices } from "@/api/billing";
import { Suspense } from "react";

// Format currency helper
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

// Format date helper
const formatDate = (dateString) => {
    if (!dateString) return "—";
    try {
        return new Date(dateString).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    } catch {
        return "—";
    }
};

// Status badge component
const StatusBadge = ({ status }) => {
    const getStatusStyles = (status) => {
        switch (status?.toLowerCase()) {
            case "paid":
                return "bg-green-100 text-green-800 border-green-200";
            case "pending":
                return "bg-yellow-100 text-yellow-800 border-yellow-200";
            case "overdue":
                return "bg-red-100 text-red-800 border-red-200";
            case "draft":
                return "bg-gray-100 text-gray-800 border-gray-200";
            default:
                return "bg-gray-100 text-gray-800 border-gray-200";
        }
    };

    return (
        <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${getStatusStyles(
                status
            )}`}
        >
            {status || "Unknown"}
        </span>
    );
};

// Invoice row component
const InvoiceRow = ({ invoice }) => {
    const description = invoice.plan
        ? String(invoice.plan).toUpperCase()
        : "Monitoring";
    const amount = formatCurrency(invoice.amount_cents, invoice.currency);
    const date = formatDate(invoice.period_start);
    const dueDate = formatDate(invoice.due_date);

    return (
        <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
            <td className="px-4 py-4 text-sm text-black">
                <div className="font-medium">{date}</div>
                {invoice.due_date && (
                    <div className="text-xs text-gray-500 mt-1">Due: {dueDate}</div>
                )}
            </td>
            <td className="px-4 py-4 text-sm text-black">
                <div className="font-medium">{description}</div>
                {invoice.period_start && invoice.period_end && (
                    <div className="text-xs text-gray-500 mt-1">
                        {formatDate(invoice.period_start)} - {formatDate(invoice.period_end)}
                    </div>
                )}
            </td>
            <td className="hidden px-4 py-4 text-sm text-black sm:table-cell">
                <div className="font-semibold">{amount}</div>
                {invoice.performance_amount_cents > 0 && (
                    <div className="text-xs text-gray-500 mt-1">
                        Performance:{" "}
                        {formatCurrency(invoice.performance_amount_cents, invoice.currency)}
                    </div>
                )}
            </td>
            <td className="px-4 py-4 text-sm">
                <StatusBadge status={invoice.status} />
            </td>
            <td className="px-4 py-4 text-right">
                <Link
                    href={`/dashboard/billing/invoice/${invoice.id}`}
                    className="text-sm font-medium text-accent hover:text-accent/90 transition-colors"
                >
                    View Invoice
                </Link>
            </td>
        </tr>
    );
};

// Loading skeleton
const LoadingSkeleton = () => {
    return (
        <>
            {[1, 2, 3].map((i) => (
                <tr key={i} className="border-b border-gray-200 animate-pulse">
                    <td className="px-4 py-4">
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-4 py-4">
                        <div className="h-4 bg-gray-200 rounded w-32"></div>
                    </td>
                    <td className="hidden px-4 py-4 sm:table-cell">
                        <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="px-4 py-4">
                        <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                    </td>
                    <td className="px-4 py-4">
                        <div className="h-4 bg-gray-200 rounded w-20 ml-auto"></div>
                    </td>
                </tr>
            ))}
        </>
    );
};

// Empty state component
const EmptyState = () => {
    return (
        <tr>
            <td colSpan="5" className="px-4 py-12 text-center">
                <div className="flex flex-col items-center justify-center">
                    <svg
                        className="w-16 h-16 text-gray-300 mb-4"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">
                        No invoices found
                    </h3>
                    <p className="text-sm text-gray-500">
                        You don't have any invoices yet.
                    </p>
                </div>
            </td>
        </tr>
    );
};

// Pagination component
const PaginationControls = ({ hasNext, hasPrev, onNext, onPrev, isLoading }) => {
    return (
        <div className="flex items-center justify-between border-t border-gray-200 px-4 py-4 sm:px-6">
            <div className="flex flex-1 items-center justify-center">
                <div>
                    <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm gap-1" aria-label="Pagination">
                        <button
                            onClick={onPrev}
                            disabled={!hasPrev || isLoading}
                            className={`relative inline-flex items-center rounded-l-md px-3 py-2 text-sm font-medium focus:z-10 ${!hasPrev || isLoading
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                                }`}
                        >
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span>Back</span>
                        </button>
                        <button
                            onClick={onNext}
                            disabled={!hasNext || isLoading}
                            className={`relative flex items-center justify-center rounded-r-md px-3 py-2 text-sm font-medium focus:z-10 ${!hasNext || isLoading
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                                }`}
                        >
                            <span>Next</span>
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </button>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default function InvoicesPage() {
    return (
        <Suspense fallback={null}>
            <InvoicesClient />
        </Suspense>
    );
}

function InvoicesClient() {
    const [invoices, setInvoices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [nextCursor, setNextCursor] = useState(null);
    const [cursorHistory, setCursorHistory] = useState([]);
    const hasFetchedRef = useRef(false);
    const LIMIT = 10;

    // Set page title
    useEffect(() => {
        document.title = "TrueRate | Dashboard | Invoices";
    }, []);

    // Fetch invoices
    const fetchInvoices = async (cursor = null) => {
        setIsLoading(true);
        setError(null);

        try {
            const tokenData = localStorage.getItem("tokens");
            const access_token = tokenData
                ? JSON.parse(tokenData)?.access_token?.trim()
                : null;

            if (!access_token) {
                throw new Error("No access token found");
            }

            const params = { limit: LIMIT };
            if (cursor) {
                params.cursor = cursor;
            }

            const response = await getBillingInvoices(access_token, params);

            if (response) {
                setInvoices(response.items || []);
                setNextCursor(response.next_cursor || null);
            }
        } catch (err) {
            console.error("Failed to fetch invoices:", err);
            setError(err.message || "Failed to fetch invoices");
            setInvoices([]);
        } finally {
            setIsLoading(false);
        }
    };

    // Initial fetch
    useEffect(() => {
        if (!hasFetchedRef.current) {
            hasFetchedRef.current = true;
            fetchInvoices();
        }
    }, []);

    // Handle next page
    const handleNext = () => {
        if (nextCursor && !isLoading) {
            setCursorHistory([...cursorHistory, nextCursor]);
            fetchInvoices(nextCursor);
        }
    };

    // Handle previous page
    const handlePrev = () => {
        if (cursorHistory.length > 0 && !isLoading) {
            const newHistory = [...cursorHistory];
            newHistory.pop();
            setCursorHistory(newHistory);

            const prevCursor = newHistory[newHistory.length - 1] || null;
            fetchInvoices(prevCursor);
        }
    };

    const hasNext = !!nextCursor;
    const hasPrev = cursorHistory.length > 0;

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 w-full">
            <div className="mx-auto w-full">
                <div className="mt-10 md:mt-0">
                    <h1 className="text-3xl font-bold text-black sm:text-4xl">All Invoices</h1>
                    <p className="mt-2 text-gray-700">View all your invoices here.</p>
                </div>
                <hr className="w-full h-[2px] bg-gray-300 my-8" />
                {/* Invoices Card */}
                <Card className="border border-gray-200 bg-white">
                    <div className="px-6 sm:px-8">
                        {error && (
                            <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-4">
                                <div className="flex">
                                    <div className="shrink-0">
                                        <svg
                                            className="h-5 w-5 text-red-400"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-red-800">
                                            Error loading invoices
                                        </h3>
                                        <div className="mt-2 text-sm text-red-700">{error}</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="overflow-x-auto -mx-6 sm:-mx-8">
                            <div className="inline-block min-w-full align-middle">
                                <table className="min-w-full">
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
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-black">
                                                Status
                                            </th>
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-black">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {isLoading ? (
                                            <LoadingSkeleton />
                                        ) : invoices.length === 0 ? (
                                            <EmptyState />
                                        ) : (
                                            invoices.map((invoice) => (
                                                <InvoiceRow key={invoice.id} invoice={invoice} />
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Pagination */}
                        {!error && invoices.length > 0 && (
                            <PaginationControls
                                hasNext={hasNext}
                                hasPrev={hasPrev}
                                onNext={handleNext}
                                onPrev={handlePrev}
                                isLoading={isLoading}
                            />
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
