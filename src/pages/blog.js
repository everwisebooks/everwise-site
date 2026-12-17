import React, { useEffect, useMemo, useState } from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageHero from "../components/page-hero"
import PostCard from "../components/post-card"
import BlogSidebar from "../components/blog-sidebar"
import { categoryPath } from "../lib/slug"

const BlogPage = ({ data, location }) => {
  const posts = data.allMarkdownRemark.nodes
  // Read ?q= after mount so the server HTML and first client render match.
  const [query, setQuery] = useState("")
  useEffect(() => {
    setQuery(new URLSearchParams(location.search).get("q") || "")
  }, [location.search])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((p) =>
      [p.frontmatter.title, p.frontmatter.excerpt, p.frontmatter.category, (p.frontmatter.tags || []).join(" "), p.excerpt]
        .join(" ").toLowerCase().includes(q)
    )
  }, [posts, query])

  const categories = data.allMarkdownRemark.group

  return (
    <Layout>
      <PageHero eyebrow="The EverWise Blog" title="Practical wisdom for everyday challenges">
        Short, useful articles on decisions, resilience, relationships and growth, written to help you take your next step.
      </PageHero>
      <section className="section">
        <div className="container blog-layout">
          <div>
            <nav className="filter-bar" aria-label="Blog categories">
              <Link className="cat-chip" to="/blog/" aria-current={!query ? "page" : undefined}>All posts</Link>
              {categories.map((c) => (
                <Link key={c.fieldValue} className="cat-chip" to={categoryPath(c.fieldValue)}>{c.fieldValue}</Link>
              ))}
            </nav>
            {query && (
              <p aria-live="polite">
                {filtered.length} result{filtered.length === 1 ? "" : "s"} for “<strong>{query}</strong>” · <Link to="/blog/">Clear search</Link>
              </p>
            )}
            <div className="post-list">
              {filtered.map((p) => <PostCard key={p.id} post={p} />)}
              {filtered.length === 0 && (
                <div className="empty">No articles match that search yet. Try another word, or browse a topic above.</div>
              )}
            </div>
          </div>
          <BlogSidebar key={query} initialQuery={query} />
        </div>
      </section>
    </Layout>
  )
}

export const query = graphql`
  query BlogIndex {
    allMarkdownRemark(
      filter: { fields: { collection: { eq: "blog" } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        id timeToRead excerpt(pruneLength: 180)
        fields { slug }
        frontmatter { title category tags excerpt date(formatString: "MMMM D, YYYY") isoDate: date }
      }
      group(field: { frontmatter: { category: SELECT } }) { fieldValue }
    }
  }
`
export default BlogPage

export const Head = () => (
  <Seo
    title="Blog: Practical Wisdom for Life's Challenges"
    pathname="/blog/"
    description="Articles from D.Y. Stone and the EverWise series on making decisions, bouncing back from setbacks, healthier relationships and personal growth."
  />
)
