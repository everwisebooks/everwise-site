import React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageHero from "../components/page-hero"
import BookCover from "../components/book-cover"
import AmazonButton from "../components/amazon-button"
import PaperbackButton from "../components/paperback-button"
import { useBooks } from "../hooks/use-books"
import NewBadge from "../components/new-badge"

const BooksPage = () => {
  const { available } = useBooks()
  return (
    <Layout>
      <PageHero eyebrow="EverWise by D.Y. Stone" title="Practical wisdom for what life throws at you">
        Clear, practical strategies for life's challenges. Available on Amazon in Kindle and paperback.
      </PageHero>

      <section className="section-sm" aria-label="Available books">
        <div className="container">
          {available.map((b) => (
            <article className="book-row" key={b.slug} id={b.slug}>
              <Link to={`/books/${b.slug}/`} tabIndex={-1} aria-hidden="true"><BookCover book={b} /></Link>
              <div>
                <div>{b.focus && <span className="eyebrow">{b.focus}</span>} <NewBadge book={b} /></div>
                <h2><Link to={`/books/${b.slug}/`} style={{ color: "inherit", textDecoration: "none" }}>{b.title}</Link></h2>
                <div className="book-row__sub">{b.subtitle}</div>
                {(b.description || "").split("\n\n").map((para) => <p key={para}>{para}</p>)}
                {b.highlights?.length > 0 && (
                  <>
                    <h3 style={{ fontSize: "1.05rem", fontFamily: "var(--font-body)" }}>Inside you'll discover:</h3>
                    <ul className="check-list">
                      {b.highlights.map((h) => <li key={h}>{h}</li>)}
                    </ul>
                  </>
                )}
                {b.idealFor && <div className="ideal-for"><strong>Perfect for:</strong> {b.idealFor}</div>}
                <div className="btn-row">
                  <AmazonButton book={b} label={b.paperbackUrl ? "Kindle on Amazon" : undefined} location="books-page" />
                  <PaperbackButton book={b} location="books-page" />
                  <Link className="btn btn--outline" to={`/books/${b.slug}/`}>Book details</Link>
                </div>
                {b.formats?.length > 0 && <div className="formats">Available in {b.formats.join(" & ")}</div>}
              </div>
            </article>
          ))}
        </div>
      </section>

    </Layout>
  )
}
export default BooksPage

export const Head = () => (
  <Seo
    title="The Books"
    pathname="/books/"
    description="The EverWise books by D.Y. Stone: practical strategies and timeless wisdom for life's challenges. Buy on Amazon in Kindle or paperback."
  />
)
