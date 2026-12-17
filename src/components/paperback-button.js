import React from "react"
import { trackAmazonClick } from "../lib/analytics"

/** Second Amazon button for books whose paperback has its own listing. */
const PaperbackButton = ({ book, size, location = "page" }) => {
  if (!book.paperbackUrl) return null
  return (
    <a
      className={`btn btn--outline${size ? ` btn--${size}` : ""}`}
      href={book.paperbackUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackAmazonClick(`${book.slug}:paperback`, location)}
      aria-label={`Get the paperback of ${book.title} on Amazon (opens in a new tab)`}
    >
      Paperback
    </a>
  )
}
export default PaperbackButton
