import React from "react"
import { Link } from "gatsby"
import { useBooks } from "../hooks/use-books"
import { trackAmazonClick } from "../lib/analytics"

/**
 * Site-wide "buy" button (header, phone bar, bottom banner).
 * With one book it goes straight to that book on Amazon. With several,
 * it opens the Books page, where every book has its own Amazon buttons.
 */
const ShopButton = ({ className, location, oneLabel = "Get it on Amazon", manyLabel = "Shop the books" }) => {
  const { available } = useBooks()
  if (available.length === 1 && available[0].amazonUrl) {
    const b = available[0]
    return (
      <a className={className} href={b.amazonUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackAmazonClick(b.slug, location)}>
        {oneLabel}
      </a>
    )
  }
  return <Link className={className} to="/books/">{manyLabel}</Link>
}
export default ShopButton

/** "The Book" / "The Books" depending on how many books are out. */
export const useBookWord = () => {
  const { available } = useBooks()
  return available.length > 1 ? "Books" : "Book"
}
