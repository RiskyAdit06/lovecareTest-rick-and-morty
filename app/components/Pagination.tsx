"use client";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex justify-center items-center mt-10 space-x-4">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-700 rounded-md"
      >
        Prev
      </button>
      <span className="text-gray-300">
        Page {currentPage} / {totalPages}
      </span>
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-700 rounded-md"
      >
        Next
      </button>
    </div>
  );
}