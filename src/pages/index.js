import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import BookCover from "../components/book-cover"
import BookCard from "../components/book-card"
import Testimonials from "../components/testimonials"
import NewsletterSection from "../components/newsletter-section"
import BookFinder from "../components/book-finder"
import PostCard from "../components/post-card"
import CtaBand from "../components/cta-band"
import { useBooks } from "../hooks/use-books"
import { IconCheck, IconCompass, IconBolt, IconHeart } from "../components/icons"

const IndexPage = ({ data }) => {
  const { available } = useBooks()
  const featured = available.filter((b) => b.featured)
  return (
    <Layout>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">The EverWise Series by D.Y. Stone</span>
            <h1>Practical wisdom for life's <em>hardest</em> moments.</h1>
            <p className="hero__lead">
              EverWise turns timeless wisdom into clear, step-by-step strategies you can use today,
              whether you're facing a tough decision, a painful setback, or a difficult conversation.
            </p>
            <div className="btn-row">
              <Link className="btn btn--gold" to="/books/">Explore the Books</Link>
              <a className="btn btn--outline" href="#finder">Which book is for me?</a>
            </div>
            <div className="hero__trust">
              <span><IconCheck /> Short, practical chapters</span>
              <span><IconCheck /> Real-life exercises</span>
              <span><IconCheck /> Paperback &amp; Kindle</span>
            </div>
          </div>
          <div className="hero__books" aria-hidden="true">
            {featured.slice(0, 3).map((b) => <BookCover key={b.slug} book={b} eager />)}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why EverWise</span>
            <h2 id="why-title">Wisdom you can actually use</h2>
            <p>Plenty of books tell you what to think. EverWise shows you what to do next.</p>
          </div>
          <div className="pillars">
            <div className="pillar">
              <div className="pillar__icon"><IconCompass /></div>
              <h3>Clear strategies</h3>
              <p>Every chapter ends with a simple, repeatable method you can apply to your own situation the same day.</p>
            </div>
            <div className="pillar">
              <div className="pillar__icon"><IconHeart /></div>
              <h3>Timeless wisdom</h3>
              <p>Lessons drawn from age-old principles and everyday experience, written in plain, warm language.</p>
            </div>
            <div className="pillar">
              <div className="pillar__icon"><IconBolt /></div>
              <h3>Real-life focus</h3>
              <p>Decisions, setbacks, relationships, money, habits: the challenges people actually face.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="books-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Books</span>
            <h2 id="books-title">Meet the EverWise series</h2>
            <p>Each book tackles one of life's big challenges, and each one stands on its own. Start wherever you need it most.</p>
          </div>
          <div className="book-grid">
            {featured.map((b) => <BookCard key={b.slug} book={b} />)}
          </div>
          <p className="center" style={{ marginTop: 36 }}>
            <Link className="btn btn--outline" to="/books/">See all books &amp; what's coming next</Link>
          </p>
        </div>
      </section>

      <div id="finder"><BookFinder /></div>

      <Testimonials />

      <NewsletterSection source="home" />

      {data.posts.nodes.length > 0 && (
        <section className="section section--white" aria-labelledby="blog-title">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">From the Blog</span>
              <h2 id="blog-title">Fresh wisdom for this week</h2>
            </div>
            <div className="post-grid">
              {data.posts.nodes.map((p) => <PostCard key={p.id} post={p} headingLevel={3} />)}
            </div>
            <p className="center" style={{ marginTop: 32 }}>
              <Link className="btn btn--outline" to="/blog/">Visit the blog</Link>
            </p>
          </div>
        </section>
      )}

      <CtaBand />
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
    description="EverWise by D.Y. Stone: a book series of practical problem-solving strategies and timeless wisdom for decisions, setbacks, relationships and more. Available on Amazon."
    jsonLd={{
      "@context": "https://schema.org",
      "@type": "BookSeries",
      name: "EverWise",
      author: { "@type": "Person", name: "D.Y. Stone" },
      url: "https://www.everwisebooks.com/books/",
    }}
  />
)
