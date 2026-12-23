import React from "react"
import { trackAmazonClick } from "../lib/analytics"

/** "Available on Amazon: Kindle · Paperback", with a link per format when the book has them. */
const BookFormats = ({ book, location = "formats" }) => {
  if (book.links?.length) {
    return (
      <div className="formats">
        Available on Amazon:{" "}
        {book.links.map((l, i) => (
          <React.Fragment key={l.format}>
            {i > 0 && " · "}
            <a href={l.url} target="_blank" rel="noopener noreferrer" onClick={() => trackAmazonClick(book.slug, `${location}:${l.format}`)}>
              {l.format}
            </a>
          </React.Fragment>
        ))}
      </div>
    )
  }
  if (book.formats?.length) return <div className="formats">Available in {book.formats.join(" & ")}</div>
  return null
}
export default BookFormats
