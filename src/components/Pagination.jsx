import React, { useContext } from "react";
import { PostsContext } from "../context/PostsContext";

export default function Pagination() {
  const { totalPages, currentPage, goToPage } = useContext(PostsContext);

  // ⭐ Only 3 pages logic
  const start = Math.max(1, currentPage - 1);
  const end = Math.min(totalPages, currentPage + 1);

  let pages = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  function prev() {
    if (currentPage > 1) goToPage(currentPage - 1);
  }

  function next() {
    if (currentPage < totalPages) goToPage(currentPage + 1);
  }

  return (
    <div className="pagination">
      {/* Prev Button */}
      <button className="btn" onClick={prev} disabled={currentPage === 1}>
        Prev
      </button>

      {/* Only 3 Pages */}
      {pages.map((p) => (
        <button
          key={p}
          className={p === currentPage ? "page active" : "page"}
          onClick={() => goToPage(p)}
        >
          {p}
        </button>
      ))}

      {/* Next Button */}
      <button
        className="btn"
        onClick={next}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}
