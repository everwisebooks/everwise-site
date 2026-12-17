import React from "react"
import { Link, withPrefix } from "gatsby"
import Seo from "../components/seo"
import { LogoMark } from "../components/logo"
import SocialLinks from "../components/social-links"
import { useBooks } from "../hooks/use-books"
import { trackAmazonClick } from "../lib/analytics"

/**
 * Link-in-bio page for Instagram: put https://www.everwisebooks.com/links/
 * in your Instagram bio. Mobile-first, one tap to each book on Amazon.
 */
const LinksPage = () => {
  const { available } = useBooks()
  return (
    <main className="links-page">
      <div className="links-page__inner">
        <LogoMark light className="links-page__logo" title="EverWise" />
        <h1><span style={{ color: "#fff" }}>Ever</span><span style={{ color: "var(--gold)" }}>Wise</span></h1>
        <p>Practical wisdom for life's challenges, by D.Y. Stone</p>
        <div className="link-stack">
          {available.map((b) => (
            <a key={b.slug} className="link-btn" href={b.amazonUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackAmazonClick(b.slug, "links-page")}>
              <img src={withPrefix(b.cover)} alt="" width="40" height="60" />
              <span>Get “{b.title}” on Amazon<small>{b.subtitle}</small></span>
            </a>
          ))}
          {available.length > 1 ? (
            <Link className="link-btn link-btn--gold" to="/books/">
              <span>Explore all books<small>Every EverWise book in one place</small></span>
            </Link>
          ) : available.length === 1 ? (
            <Link className="link-btn link-btn--gold" to={`/books/${available[0].slug}/`}>
              <span>About the book<small>Description, formats &amp; more</small></span>
            </Link>
          ) : null}
          <Link className="link-btn" to="/blog/"><span>Read the blog<small>Free practical wisdom</small></span></Link>
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 26 }}><SocialLinks /></div>
      </div>
    </main>
  )
}
export default LinksPage

export const Head = () => (
  <Seo title="Links" pathname="/links/" description="Quick links to the EverWise books by D.Y. Stone on Amazon and the blog." />
)
