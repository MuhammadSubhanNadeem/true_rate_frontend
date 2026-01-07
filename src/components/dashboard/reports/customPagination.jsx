import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CustomPagination({
  currentPage,
  setCurrentPage,
  totalPages = 1,
  disabled = false,
  canGoPrev,
  canGoNext,
}) {
  const resolvedCanGoPrev =
    typeof canGoPrev === "boolean" ? canGoPrev : currentPage > 1;
  const resolvedCanGoNext =
    typeof canGoNext === "boolean" ? canGoNext : currentPage < totalPages;
  const isDisabled = Boolean(disabled);

  const handlePrev = () => {
    if (!resolvedCanGoPrev) return;
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    if (isDisabled || !resolvedCanGoNext) return;
    setCurrentPage((prev) =>
      totalPages ? Math.min(totalPages, prev + 1) : prev + 1
    );
  };

  const handlePageClick = (page) => {
    if (page === currentPage) return;
    setCurrentPage(page);
  };

  // Generate smart pagination with ellipsis - sliding window approach
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5; // Maximum number of page buttons to show

    if (totalPages <= maxVisible) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first two pages
      pages.push(1, 2);

      // Calculate which pages to show after ellipsis
      // The sliding window shows 2 pages that move with navigation
      let windowStart, windowEnd;

      if (currentPage <= 2) {
        // At the beginning: show page 3
        windowStart = 3;
        windowEnd = 3;
      } else {
        // Show current page + 1 after ellipsis
        windowStart = currentPage + 1;
        windowEnd = Math.min(currentPage + 2, totalPages);
      }

      // Add ellipsis if there's a gap
      if (windowStart > 3) {
        pages.push("ellipsis");
      }

      // Add the sliding window pages
      for (let i = windowStart; i <= windowEnd; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="mt-8 flex items-center justify-center gap-2 text-gray-700">
      <button
        type="button"
        onClick={handlePrev}
        disabled={!resolvedCanGoPrev}
        className="cursor-pointer select-none flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <div className="flex items-center gap-2">
        {pageNumbers.map((page, idx) => {
          if (typeof page === "string" && page.startsWith("ellipsis")) {
            return (
              <span
                key={page}
                className="flex h-10 w-10 items-center justify-center text-gray-500"
              >
                ...
              </span>
            );
          }

          return (
            <button
              key={page}
              type="button"
              onClick={() => handlePageClick(page)}
              disabled={page === currentPage}
              className={`cursor-pointer select-none flex h-10 w-10 items-center justify-center rounded-full transition-colors ${page === currentPage
                ? "bg-accent text-white cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
            >
              {page}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={handleNext}
        disabled={isDisabled || !resolvedCanGoNext}
        className="cursor-pointer select-none flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
