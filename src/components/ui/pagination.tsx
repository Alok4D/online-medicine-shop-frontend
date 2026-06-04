"use client";

import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isFetching?: boolean;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isFetching,
  className,
}: PaginationProps) {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const showMax = 7; // Number of items to show in the middle

    if (totalPages <= 10) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      // Always show first 2 pages
      pages.push(1);
      pages.push(2);

      if (currentPage < 6) {
        // Near the start
        for (let i = 3; i <= 7; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages - 1);
        pages.push(totalPages);
      } else if (currentPage > totalPages - 5) {
        // Near the end
        pages.push("...");
        for (let i = totalPages - 6; i <= totalPages - 2; i++) pages.push(i);
        pages.push(totalPages - 1);
        pages.push(totalPages);
      } else {
        // In the middle
        pages.push("...");
        for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages - 1);
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className={cn("relative flex flex-col items-center gap-4", className)}>
      {/* Loading Overlay for the whole section if needed, 
          but usually better to just show loader in the grid.
          However, user specifically asked for Loader icon and "full load" feel.
      */}

      <div className="flex items-center justify-center gap-1 sm:gap-2">
        {/* Previous Button */}
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1 || isFetching}
          className={cn(
            "w-9 h-9 sm:w-10 sm:h-10 rounded-md border flex items-center justify-center transition-all duration-200",
            currentPage === 1
              ? "bg-gray-50 border-gray-200 text-gray-300 cursor-not-allowed"
              : "bg-white border-gray-200 text-gray-400 hover:border-blue-400 hover:text-blue-500"
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Page Numbers */}
        <div className="flex items-center gap-1 sm:gap-2">
          {pageNumbers.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-gray-400"
                >
                  ...
                </span>
              );
            }

            const pageNum = page as number;
            const isActive = pageNum === currentPage;

            return (
              <button
                key={`page-${pageNum}`}
                onClick={() => onPageChange(pageNum)}
                disabled={isFetching}
                className={cn(
                  "w-9 h-9 sm:w-10 sm:h-10 rounded-md border text-sm sm:text-base font-medium transition-all duration-200",
                  isActive
                    ? "bg-white border-blue-500 text-blue-600 shadow-sm"
                    : "bg-white border-gray-200 text-gray-600 hover:border-blue-400 hover:text-blue-500",
                  isFetching && "opacity-50 cursor-wait"
                )}
                aria-label={`Go to page ${pageNum}`}
                aria-current={isActive ? "page" : undefined}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages || isFetching}
          className={cn(
            "w-9 h-9 sm:w-10 sm:h-10 rounded-md border flex items-center justify-center transition-all duration-200",
            currentPage === totalPages
              ? "bg-gray-50 border-gray-200 text-gray-300 cursor-not-allowed"
              : "bg-white border-gray-200 text-gray-400 hover:border-blue-400 hover:text-blue-500"
          )}
          aria-label="Next page"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {isFetching && (
        <div className="flex items-center gap-2 text-blue-600 text-sm font-medium animate-pulse">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Updating products...</span>
        </div>
      )}
    </div>
  );
}
