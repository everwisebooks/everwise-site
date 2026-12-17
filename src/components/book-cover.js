import React from "react"

const BookCover = ({ book, className = "", eager = false }) => (
  <div className={`cover ${className}`}>
    <img
      src={book.cover}
      alt={`Cover of ${book.title}: ${book.subtitle} by D.Y. Stone`}
      width="400"
      height="600"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  </div>
)
export default BookCover
