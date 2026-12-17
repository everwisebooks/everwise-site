import React from "react"
import { withPrefix } from "gatsby"

/**
 * Book cover. Uses book.cover (a path under /static, e.g. /covers/my-book.jpg)
 * when set; otherwise draws a simple typographic cover from the title.
 */
const BookCover = ({ book, className = "", eager = false }) => (
  <div className={`cover ${className}`}>
    {book.cover ? (
      <img
        src={withPrefix(book.cover)}
        alt={`Cover of ${book.title}${book.subtitle ? `: ${book.subtitle}` : ""} by D.Y. Stone`}
        width="400"
        height="640"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    ) : (
      <div className="cover__text" role="img" aria-label={`Cover of ${book.title} by D.Y. Stone`}>
        <span className="cover__brand">EverWise</span>
        <span className="cover__title">{book.title}</span>
        {book.subtitle && <span className="cover__sub">{book.subtitle}</span>}
        <span className="cover__author">D.Y. Stone</span>
      </div>
    )}
  </div>
)
export default BookCover
