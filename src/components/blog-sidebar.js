import React, { useState } from "react"
import { graphql, Link, navigate, useStaticQuery } from "gatsby"
import NewsletterForm from "./newsletter-form"
import { categoryPath } from "../lib/slug"
import { IconSearch } from "./icons"
import { useBooks } from "../hooks/use-books"
import BookCover from "./book-cover"
import AmazonButton from "./amazon-button"

const BlogSidebar = ({ initialQuery = "" }) => {
  const [q, setQ] = useState(initialQuery)
  const { available } = useBooks()
  const data = useStaticQuery(graphql`
    query Sidebar {
      popular: allMarkdownRemark(
        filter: { fields: { collection: { eq: "blog" } }, frontmatter: { popular: { eq: true } } }
        sort: { frontmatter: { date: DESC } }
        limit: 5
      ) { nodes { id fields { slug } frontmatter { title } } }
      cats: allMarkdownRemark(filter: { fields: { collection: { eq: "blog" } } }) {
        group(field: { frontmatter: { category: SELECT } }) { fieldValue totalCount }
      }
    }
  `)
  const featured = available[0]
  return (
    <aside className="sidebar" aria-label="Blog sidebar">
      <div className="widget">
        <h3>Search the blog</h3>
        <form
          role="search"
          className="search-box"
          onSubmit={(e) => { e.preventDefault(); navigate(`/blog/?q=${encodeURIComponent(q.trim())}`) }}
        >
          <label htmlFor="blog-search" className="visually-hidden">Search articles</label>
          <input id="blog-search" type="search" placeholder="e.g. decisions, anxiety" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn btn--navy btn--sm" type="submit" aria-label="Search"><IconSearch /></button>
        </form>
      </div>
      <div className="widget">
        <h3>Popular posts</h3>
        <ul>
          {data.popular.nodes.map((p) => (
            <li key={p.id}><Link to={p.fields.slug}>{p.frontmatter.title}</Link></li>
          ))}
        </ul>
      </div>
      <div className="widget">
        <h3>Topics</h3>
        <div className="cat-list">
          {data.cats.group.map((c) => (
            <Link key={c.fieldValue} className="cat-chip" to={categoryPath(c.fieldValue)}>
              {c.fieldValue} ({c.totalCount})
            </Link>
          ))}
        </div>
      </div>
      <div className="widget widget--navy">
        <h3>Get the EverWise Letter</h3>
        <p style={{ fontSize: ".93rem" }}>A practical strategy for life's challenges, once a week.</p>
        <NewsletterForm source="blog-sidebar" compact buttonLabel="Subscribe" />
      </div>
      {featured && (
        <div className="widget" style={{ textAlign: "center" }}>
          <h3>Start with Book One</h3>
          <div style={{ maxWidth: 150, margin: "0 auto 16px" }}><BookCover book={featured} /></div>
          <p style={{ fontSize: ".93rem" }}><strong>{featured.title}</strong><br />{featured.subtitle}</p>
          <AmazonButton book={featured} size="sm" location="blog-sidebar" block />
        </div>
      )}
    </aside>
  )
}
export default BlogSidebar
