import React from "react"
import { Link } from "gatsby"
import { categoryPath } from "../lib/slug"

const PostCard = ({ post, headingLevel = 2 }) => {
  const H = `h${headingLevel}`
  const { title, date, category, excerpt } = post.frontmatter
  return (
    <article className="post-card">
      <div className="post-card__meta">
        <Link className="tag-pill" to={categoryPath(category)}>{category}</Link>
        <time dateTime={post.frontmatter.isoDate}>{date}</time>
        <span>· {post.timeToRead} min read</span>
      </div>
      <H><Link to={post.fields.slug}>{title}</Link></H>
      <p>{excerpt || post.excerpt}</p>
      <Link className="read-more" to={post.fields.slug} aria-label={`Read more: ${title}`}>Read more →</Link>
    </article>
  )
}
export default PostCard
