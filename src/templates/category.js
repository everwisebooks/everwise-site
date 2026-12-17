import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageHero from "../components/page-hero"
import PostCard from "../components/post-card"
import BlogSidebar from "../components/blog-sidebar"
import { categoryPath } from "../lib/slug"

const CategoryTemplate = ({ data, pageContext }) => {
  const posts = data.posts.nodes
  return (
    <Layout>
      <PageHero eyebrow="Blog topic" title={pageContext.category}>
        {posts.length} article{posts.length === 1 ? "" : "s"} on {pageContext.category.toLowerCase()} from the EverWise blog.
      </PageHero>
      <section className="section">
        <div className="container blog-layout">
          <div>
            <nav className="filter-bar" aria-label="Blog categories">
              <Link className="cat-chip" to="/blog/">All posts</Link>
              {data.all.group.map((c) => (
                <Link key={c.fieldValue} className="cat-chip" to={categoryPath(c.fieldValue)}
                  aria-current={c.fieldValue === pageContext.category ? "page" : undefined}>
                  {c.fieldValue}
                </Link>
              ))}
            </nav>
            <div className="post-list">
              {posts.map((p) => <PostCard key={p.id} post={p} />)}
            </div>
          </div>
          <BlogSidebar />
        </div>
      </section>
    </Layout>
  )
}

export const query = graphql`
  query CategoryPage($category: String!) {
    posts: allMarkdownRemark(
      filter: { fields: { collection: { eq: "blog" } }, frontmatter: { category: { eq: $category } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        id timeToRead excerpt(pruneLength: 180)
        fields { slug }
        frontmatter { title category excerpt date(formatString: "MMMM D, YYYY") isoDate: date }
      }
    }
    all: allMarkdownRemark(filter: { fields: { collection: { eq: "blog" } } }) {
      group(field: { frontmatter: { category: SELECT } }) { fieldValue }
    }
  }
`
export default CategoryTemplate

export const Head = ({ pageContext }) => (
  <Seo
    title={`${pageContext.category} Articles`}
    pathname={categoryPath(pageContext.category)}
    description={`Practical articles about ${pageContext.category.toLowerCase()} from D.Y. Stone and the EverWise book series.`}
  />
)
