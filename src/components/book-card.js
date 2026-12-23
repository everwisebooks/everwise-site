import React from "react"
import { Link } from "gatsby"
import BookCover from "./book-cover"
import AmazonButton from "./amazon-button"

const BookCard = ({ book }) => (
  <article className="book-card">
    <Link to={`/books/${book.slug}/`} tabIndex={-1} aria-hidden="true">
      <BookCover book={book} />
    </Link>
    {book.focus && <span className="book-card__num">{book.focus}</span>}
    <h3><Link to={`/books/${book.slug}/`}>{book.title}</Link></h3>
    <div className="book-card__sub">{book.subtitle}</div>
    {book.short && <p>{book.short}</p>}
    <div className="book-card__actions">
      <AmazonButton book={book} size="sm" location="book-card" />
      <Link className="btn btn--outline btn--sm" to={`/books/${book.slug}/`}>Learn more</Link>
    </div>
  </article>
)
export default BookCard
