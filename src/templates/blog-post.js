import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import BlogSidebar from "../components/blog-sidebar"
import BookCover from "../components/book-cover"
import AmazonButton from "../components/amazon-button"
import { categoryPath } from "../lib/slug"
import { useSiteMetadata } from "../hooks/use-site-metadata"

const BlogPostTemplate = ({ data }) => {
  const { post, newer, older, book } = data
  const { siteUrl } = useSiteMetadata()
  const fm = post.frontmatter
  const url = `${siteUrl}${post.fields.slug}`
  return (
    <Layout>
      <div className="container blog-layout">
        <article>
          <header className="post-header">
            <div className="post-card__meta">
              <Link className="tag-pill" to={categoryPath(fm.category)}>{fm.category}</Link>
              <time dateTime={fm.isoDate}>{fm.date}</time>
              <span>· {post.timeToRead} min read</span>
            </div>
            <h1>{fm.title}</h1>
            {fm.excerpt && <p className="lead">{fm.excerpt}</p>}
          </header>
          <div className="prose post-body" dangerouslySetInnerHTML={{ __html: post.html }} />

          {book && (
            <aside className="book-cta" aria-label="Related book">
              <BookCover book={book} />
              <div>
                <span className="eyebrow">Go deeper</span>
                <h3>{book.title}</h3>
                <p>{book.short || book.subtitle}</p>
                <div className="btn-row">
                  <AmazonButton book={book} size="sm" location={`blog:${post.fields.slug}`} />
                  <Link className="btn btn--outline btn--sm" to={`/books/${book.slug}/`}>About the book</Link>
                </div>
              </div>
            </aside>
          )}

          <div className="share">
            <strong>Share this:</strong>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(fm.title)}`} target="_blank" rel="noopener noreferrer">X</a>
            <a href={`mailto:?subject=${encodeURIComponent(fm.title)}&body=${encodeURIComponent(url)}`}>Email</a>
          </div>

          <nav className="pagination" aria-label="More articles" style={{ marginBottom: 60 }}>
            {older ? <Link className="read-more" to={older.fields.slug}>← {older.frontmatter.title}</Link> : <span />}
            {newer ? <Link className="read-more" to={newer.fields.slug} style={{ textAlign: "right" }}>{newer.frontmatter.title} →</Link> : <span />}
          </nav>
        </article>
        <div style={{ paddingTop: 64 }}><BlogSidebar /></div>
      </div>
    </Layout>
  )
}

export const query = graphql`
  query BlogPost($id: String!, $newerId: String, $olderId: String, $relatedBook: String) {
    post: markdownRemark(id: { eq: $id }) {
      html timeToRead excerpt(pruneLength: 160)
      fields { slug }
      frontmatter {
        title category tags excerpt relatedBook
        date(formatString: "MMMM D, YYYY") isoDate: date
      }
    }
    newer: markdownRemark(id: { eq: $newerId }) { fields { slug } frontmatter { title } }
    older: markdownRemark(id: { eq: $olderId }) { fields { slug } frontmatter { title } }
    book: booksJson(slug: { eq: $relatedBook }, status: { eq: "available" }) {
      slug title subtitle short amazonUrl cover
    }
  }
`
export default BlogPostTemplate

export const Head = ({ data }) => {
  const { post } = data
  const fm = post.frontmatter
  return (
    <Seo
      title={fm.title}
      pathname={post.fields.slug}
      description={fm.excerpt || post.excerpt}
      type="article"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: fm.title,
        datePublished: fm.isoDate,
        author: { "@type": "Person", name: "D.Y. Stone" },
        publisher: { "@type": "Organization", name: "EverWise Books" },
        mainEntityOfPage: `https://www.everwisebooks.com${post.fields.slug}`,
        keywords: (fm.tags || []).join(", "),
      }}
    />
  )
}
