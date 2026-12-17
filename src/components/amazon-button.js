import React from "react"
import { IconCart } from "./icons"
import { trackAmazonClick } from "../lib/analytics"

const AmazonButton = ({ book, label = "Get it on Amazon", variant = "gold", size, location = "page", block }) => {
  if (!book.amazonUrl) return null
  return (
    <a
      className={`btn btn--${variant}${size ? ` btn--${size}` : ""}${block ? " btn--block" : ""}`}
      href={book.amazonUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackAmazonClick(book.slug, location)}
      aria-label={`${label}: ${book.title} (opens Amazon in a new tab)`}
    >
      <IconCart /> {label}
    </a>
  )
}
export default AmazonButton
