import React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageHero from "../components/page-hero"
import BookCover from "../components/book-cover"
import AmazonButton from "../components/amazon-button"
import NewsletterSection from "../components/newsletter-section"
import { useBooks } from "../hooks/use-books"

const BooksPage = () => {
  const { available, upcoming } = useBooks()
  return (
    <Layout>
      <PageHero eyebrow="The EverWise Series" title="Books that help you handle what life throws at you">
        Each EverWise book focuses on one of life's big challenges and gives you clear, practical strategies to meet it.
      </PageHero>

      <section className="section-sm" aria-label="Available books">
        <div className="container">
          {available.map((b) => (
            <article className="book-row" key={b.slug} id={b.slug}>
              <Link to={`/books/${b.slug}/`} tabIndex={-1} aria-hidden="true"><BookCover book={b} /></Link>
              <div>
                <span className="eyebrow">Book {b.number} · {b.focus}</span>
                <h2><Link to={`/books/${b.slug}/`} style={{ color: "inherit", textDecoration: "none" }}>{b.title}</Link></h2>
                <div className="book-row__sub">{b.subtitle}</div>
                <p>{b.description}</p>
                <h3 style={{ fontSize: "1.05rem", fontFamily: "var(--font-body)" }}>Inside you'll discover:</h3>
                <ul className="check-list">
                  {b.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                {b.idealFor && <div className="ideal-for"><strong>Perfect for:</strong> {b.idealFor}</div>}
                <div className="btn-row">
                  <AmazonButton book={b} location="books-page" />
                  <Link className="btn btn--outline" to={`/books/${b.slug}/`}>Book details</Link>
                </div>
                {b.formats?.length > 0 && <div className="formats">Available in {b.formats.join(" & ")}</div>}
              </div>
            </article>
          ))}
        </div>
      </section>

      {upcoming.length > 0 && (
        <section className="section section--navy" aria-labelledby="upcoming-title">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Coming Soon</span>
              <h2 id="upcoming-title">What's next in the EverWise series</h2>
              <p style={{ color: "#b9c4d2" }}>Join the newsletter to be first to know about release dates and launch-week offers.</p>
            </div>
            <div className="upcoming-grid">
              {upcoming.map((b) => (
                <article className="upcoming-card" key={b.slug}>
                  <BookCover book={b} />
                  <div>
                    <span className="badge">Book {b.number}{b.expected ? ` · ${b.expected}` : ""}</span>
                    <h3>{b.title}</h3>
                    <div className="upcoming-card__sub">{b.subtitle}</div>
                    <p>{b.short}</p>
                    <a href="#newsletter" style={{ color: "var(--gold)" }}>Notify me →</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection source="books" />
    </Layout>
  )
}
export default BooksPage

export const Head = () => (
  <Seo
    title="The EverWise Books"
    pathname="/books/"
    description="Browse every book in the EverWise series by D.Y. Stone: practical guides to hard decisions, bouncing back from setbacks, and difficult conversations. Buy on Amazon."
  />
)
