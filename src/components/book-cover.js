import React from "react"
import { withPrefix } from "gatsby"

const BookCover = ({ book, className = "", eager = false }) => (
  <div className={`cover ${className}`}>
    <img
      src={withPrefix(book.cover)}
      alt={`Cover of ${book.title}: ${book.subtitle} by D.Y. Stone`}
      width="400"
      height="600"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  </div>
)
export default BookCover
