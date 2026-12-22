import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import BookCover from "../components/book-cover"
import AmazonButton from "../components/amazon-button"
import PaperbackButton from "../components/paperback-button"
import BookCard from "../components/book-card"
import PostCard from "../components/post-card"

const BookTemplate = ({ data }) => {
  const { book, others, posts } = data
  return (
    <Layout>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: ".9rem", marginBottom: 24 }}>
            <Link to="/books/">Books</Link> / <span aria-current="page">{book.title}</span>
          </nav>
          <article className="book-row" style={{ paddingTop: 0, borderBottom: 0 }}>
            <BookCover book={book} eager />
            <div>
              <span className="eyebrow">EverWise{book.focus ? ` · ${book.focus}` : ""}</span>
              <h1>{book.title}</h1>
              <div className="book-row__sub">{book.subtitle}</div>
              {book.tagline && <p className="lead" style={{ color: "var(--navy)", fontWeight: 500 }}>{book.tagline}</p>}
              {(book.description || "").split("\n\n").map((para) => <p key={para}>{para}</p>)}
              <div className="btn-row" style={{ margin: "26px 0" }}>
                <AmazonButton book={book} label={book.paperbackUrl ? "Kindle on Amazon" : "Buy now on Amazon"} location="book-page-top" />
                <PaperbackButton book={book} location="book-page-top" />
              </div>
              {book.formats?.length > 0 && <div className="formats">Available in {book.formats.join(" & ")}</div>}
            </div>
          </article>
        </div>
      </section>

      {book.highlights?.length > 0 && (
        <section className="section section--white">
          <div className="container narrow">
            <h2>What you'll learn</h2>
            <ul className="check-list" style={{ fontSize: "1.08rem" }}>
              {book.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            {book.idealFor && <div className="ideal-for"><strong>Perfect for:</strong> {book.idealFor}</div>}
            <AmazonButton book={book} label="Get your copy on Amazon" location="book-page-bottom" />
          </div>
        </section>
      )}

      {posts.nodes.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head"><span className="eyebrow">Free from the blog</span><h2>Related reading</h2></div>
            <div className="post-grid">{posts.nodes.map((p) => <PostCard key={p.id} post={p} headingLevel={3} />)}</div>
          </div>
        </section>
      )}

      {others.nodes.length > 0 && (
        <section className="section section--mist">
          <div className="container">
            <div className="section-head"><span className="eyebrow">Keep growing</span><h2>More from the EverWise series</h2></div>
            <div className="book-grid">{others.nodes.map((b) => <BookCard key={b.slug} book={b} />)}</div>
          </div>
        </section>
      )}

    </Layout>
  )
}

export const query = graphql`
  query BookPage($slug: String!) {
    book: booksJson(slug: { eq: $slug }) {
      slug asin number title subtitle tagline focus short description highlights idealFor amazonUrl paperbackUrl cover formats
    }
    others: allBooksJson(filter: { slug: { ne: $slug }, status: { eq: "available" } }, sort: { number: DESC }, limit: 3) {
      nodes { slug number title subtitle focus short amazonUrl cover }
    }
    posts: allMarkdownRemark(
      filter: { fields: { collection: { eq: "blog" } }, frontmatter: { relatedBook: { eq: $slug } } }
      sort: { frontmatter: { date: DESC } }
      limit: 3
    ) {
      nodes {
        id timeToRead excerpt(pruneLength: 140)
        fields { slug }
        frontmatter { title category excerpt date(formatString: "MMMM D, YYYY") isoDate: date }
      }
    }
  }
`
export default BookTemplate

export const Head = ({ data }) => {
  const b = data.book
  return (
    <Seo
      title={b.subtitle ? `${b.title}: ${b.subtitle}` : b.title}
      pathname={`/books/${b.slug}/`}
      description={`${b.short} By D.Y. Stone. Available on Amazon in ${(b.formats || []).join(" and ")}.`}
      type="book"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Book",
        name: b.title,
        alternativeHeadline: b.subtitle,
        author: { "@type": "Person", name: "D.Y. Stone" },
        description: b.description,
        image: b.cover ? `https://www.everwisebooks.com${b.cover}` : undefined,
        bookFormat: (b.formats || []).map((f) => (f === "Kindle" ? "https://schema.org/EBook" : "https://schema.org/Paperback")),
        url: `https://www.everwisebooks.com/books/${b.slug}/`,
        offers: b.amazonUrl ? { "@type": "Offer", url: b.amazonUrl, availability: "https://schema.org/InStock" } : undefined,
      }}
    />
  )
}
