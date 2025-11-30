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
    if (isDisabled || !resolvedCanGoPrev) return;
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    if (isDisabled || !resolvedCanGoNext) return;
    setCurrentPage((prev) =>
      totalPages ? Math.min(totalPages, prev + 1) : prev + 1
    );
  };

  const handlePageClick = (page) => {
    if (isDisabled || page === currentPage) return;
    setCurrentPage(page);
  };

  const pages = Array.from(
    { length: Math.max(totalPages, 1) },
    (_, idx) => idx + 1
  );

  return (
    <div className="mt-8 flex items-center justify-center gap-2 text-gray-700">
      <button
        type="button"
        onClick={handlePrev}
        disabled={isDisabled || !resolvedCanGoPrev}
        className="cursor-pointer select-none flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <div className="flex items-center gap-2 overflow-hidden">
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => handlePageClick(page)}
            disabled={isDisabled || page === currentPage}
            className={`cursor-pointer select-none flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 ${
              isDisabled || page === currentPage
                ? "cursor-not-allowed opacity-60"
                : ""
            }`}
          >
            {page}
          </button>
        ))}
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
