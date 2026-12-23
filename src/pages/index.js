import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import BookCover from "../components/book-cover"
import Testimonials from "../components/testimonials"
import AmazonButton from "../components/amazon-button"
import PaperbackButton from "../components/paperback-button"
import PostCard from "../components/post-card"
import CtaBand from "../components/cta-band"
import { LogoMark } from "../components/logo"
import { useBooks, FULL_SIZE_COUNT } from "../hooks/use-books"
import BookCard from "../components/book-card"
import NewBadge from "../components/new-badge"
import { IconCheck } from "../components/icons"

/**
 * Home page. Every section is built from src/data/books.json, so a new
 * book shows up here automatically. Each book's "problem" field is the
 * question shown above it (e.g. "Tired of nightly fights over your teen's phone?").
 */
const steps = [
  { title: "Start with your situation", text: "Each book focuses on one real challenge, so you get exactly the help you need and nothing you don't." },
  { title: "Follow a clear plan", text: "Step by step, day by day or week by week, so you always know what to do next." },
  { title: "Take action today", text: "Practical steps in plain language that you can put to work right away." },
]

const IndexPage = ({ data }) => {
  const { available } = useBooks()
  const books = available.filter((b) => b.featured)
  const many = books.length > 1
  // Newest books get the large layout; older ones move to a compact grid.
  const full = books.slice(0, FULL_SIZE_COUNT)
  const rest = books.slice(FULL_SIZE_COUNT)
  return (
    <Layout>
      {/* ---------- Hero ---------- */}
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <span className="eyebrow">EverWise · Books by D.Y. Stone</span>
            <h1>Clear plans for life's <em>hardest</em> moments.</h1>
            <p className="home-hero__lead">
              Each EverWise book takes one hard situation and turns it into a simple, step-by-step plan you can start today.
            </p>
            <div className="btn-row">
              <a className="btn btn--gold" href="#books">{many ? "Find your book" : "See the book"}</a>
              <Link className="btn btn--outline" to="/about/">About the author</Link>
            </div>
            <ul className="home-hero__trust">
              <li><IconCheck /> Available on Amazon</li>
              <li><IconCheck /> Kindle &amp; paperback</li>
              <li><IconCheck /> Step-by-step plans</li>
            </ul>
          </div>
          <div className={`home-hero__covers home-hero__covers--${Math.min(books.length, 3)}`}>
            {books.slice(0, 3).map((b, i) => (
              <Link key={b.slug} to={`/books/${b.slug}/`} className="home-hero__cover" aria-label={b.title} style={{ zIndex: 3 - i }}>
                <BookCover book={b} eager />
              </Link>
            ))}
          </div>
        </div>
        {many && (
          <div className="container">
            <nav className="quick-pick" aria-label="Choose a book by situation">
              <span className="quick-pick__label">I'm looking for help with:</span>
              {full.map((b) => (
                <a key={b.slug} className="quick-pick__chip" href={`#${b.slug}`}>{b.focus || b.title}</a>
              ))}
              {rest.length > 0 && <a className="quick-pick__chip quick-pick__chip--more" href="#more-books">All {books.length} books</a>}
            </nav>
          </div>
        )}
      </section>

      {/* ---------- Books, problem first ---------- */}
      <section className="section section--white" id="books" aria-labelledby="books-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{many ? "The Books" : "The Book"}</span>
            <h2 id="books-title">{many ? "What are you facing right now?" : "Now available on Amazon"}</h2>
            <p>{many ? "Pick the situation that sounds like yours. Every book stands on its own." : "Available in Kindle and paperback."}</p>
          </div>
          <div className="feature-books">
            {full.map((b) => (
              <article className="feature-book" id={b.slug} key={b.slug}>
                <Link to={`/books/${b.slug}/`} className="feature-book__cover" tabIndex={-1} aria-hidden="true">
                  <BookCover book={b} />
                </Link>
                <div className="feature-book__body">
                  <div className="feature-book__labels">
                    <NewBadge book={b} />
                    {b.problem && <p className="feature-book__problem">{b.problem}</p>}
                  </div>
                  <h3><Link to={`/books/${b.slug}/`}>{b.title}</Link></h3>
                  <p className="feature-book__sub">{b.subtitle}</p>
                  <p>{b.short}</p>
                  {b.highlights?.length > 0 && (
                    <ul className="check-list feature-book__list">
                      {b.highlights.slice(0, 3).map((h) => <li key={h}>{h}</li>)}
                    </ul>
                  )}
                  <div className="btn-row">
                    <AmazonButton book={b} label={b.paperbackUrl ? "Kindle" : "Get it on Amazon"} location="home-books" />
                    <PaperbackButton book={b} location="home-books" />
                    <Link className="feature-book__more" to={`/books/${b.slug}/`}>Book details →</Link>
                  </div>
                  {b.formats?.length > 0 && <p className="formats">Available on Amazon in {b.formats.join(" & ")}</p>}
                </div>
              </article>
            ))}
          </div>

          {rest.length > 0 && (
            <div className="more-books" id="more-books">
              <h3 className="more-books__title">More EverWise books</h3>
              <div className="book-grid">
                {rest.map((b) => <div key={b.slug} id={b.slug} className="more-books__item"><BookCard book={b} /></div>)}
              </div>
              <p className="center" style={{ marginTop: 30 }}>
                <Link className="btn btn--outline" to="/books/">See all {books.length} books</Link>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How EverWise books work</span>
            <h2 id="how-title">Less reading about the problem. More solving it.</h2>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="step__num" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />

      {/* ---------- Author ---------- */}
      <section className="section section--white" aria-labelledby="author-title">
        <div className="container">
          <div className="author-strip">
            <div className="author-strip__mark"><LogoMark light /></div>
            <div>
              <span className="eyebrow">Meet the author</span>
              <h2 id="author-title">D.Y. Stone</h2>
              <p>
                D.Y. Stone writes practical, no-fluff guides for people facing real challenges at home and in family life.
                Every EverWise book is built around one idea: when life gets hard, you deserve a clear next step.
              </p>
              <Link className="read-more" to="/about/">Read the full story →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Blog ---------- */}
      {data.posts.nodes.length > 0 && (
        <section className="section" aria-labelledby="blog-title">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Free articles</span>
              <h2 id="blog-title">From the EverWise blog</h2>
            </div>
            <div className="post-grid">
              {data.posts.nodes.map((p) => <PostCard key={p.id} post={p} headingLevel={3} />)}
            </div>
            <p className="center" style={{ marginTop: 32 }}>
              <Link className="btn btn--outline" to="/blog/">See all articles</Link>
            </p>
          </div>
        </section>
      )}

      <CtaBand
        title={many ? "Find the plan for what you're facing." : "Ready to get started?"}
        text="Available now on Amazon in Kindle and paperback."
      />
    </Layout>
  )
}

export const query = graphql`
  query HomePage {
    posts: allMarkdownRemark(
      filter: { fields: { collection: { eq: "blog" } } }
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

export default IndexPage

export const Head = () => (
  <Seo
    pathname="/"
    description="EverWise books by D.Y. Stone: clear, step-by-step plans for life's hardest moments, from caring for a parent with dementia from far away to ending nightly phone fights with your teen, eating well in pregnancy after GLP-1 medicine and decoding a newborn's cries. Kindle and paperback on Amazon."
    jsonLd={{
      "@context": "https://schema.org",
      "@type": "BookSeries",
      name: "EverWise",
      author: { "@type": "Person", name: "D.Y. Stone" },
      url: "https://www.everwisebooks.com/books/",
    }}
  />
)
