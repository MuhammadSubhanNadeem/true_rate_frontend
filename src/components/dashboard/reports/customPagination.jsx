import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";

function CustomPagination({ currentPage, setCurrentPage }) {
  const totalPages = 30;

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <Pagination className="mt-8 justify-center flex-wrap text-gray-700">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={handlePrev}
            className="cursor-pointer select-none hover:text-white"
          >
            Prev
          </PaginationPrevious>
        </PaginationItem>

        {[1, 2, 3].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              onClick={() => setCurrentPage(page)}
              isActive={currentPage === page}
              className={`${
                currentPage === page
                  ? "bg-accent text-white"
                  : "bg-transparent text-gray-700"
              }`}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            onClick={handleNext}
            className="cursor-pointer select-none hover:text-white"
          >
            Next
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default CustomPagination;
