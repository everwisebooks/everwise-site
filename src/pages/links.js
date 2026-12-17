import React from "react"
import { Link, withPrefix } from "gatsby"
import Seo from "../components/seo"
import { LogoMark } from "../components/logo"
import SocialLinks from "../components/social-links"
import NewsletterForm from "../components/newsletter-form"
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
        <LogoMark light className="" title="EverWise" />
        <h1><span style={{ color: "#fff" }}>Ever</span><span style={{ color: "var(--gold)" }}>Wise</span></h1>
        <p>Practical wisdom for life's challenges, by D.Y. Stone</p>
        <div className="link-stack">
          {available.map((b) => (
            <a key={b.slug} className="link-btn" href={b.amazonUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackAmazonClick(b.slug, "links-page")}>
              <img src={withPrefix(b.cover)} alt="" width="40" height="60" />
              <span>Get “{b.title}” on Amazon<small>{b.subtitle}</small></span>
            </a>
          ))}
          <Link className="link-btn link-btn--gold" to="/books/">
            <span>Explore the whole series<small>Descriptions, upcoming titles &amp; more</small></span>
          </Link>
          <Link className="link-btn" to="/blog/"><span>Read the blog<small>Free practical wisdom every week</small></span></Link>
          <Link className="link-btn" to="/contact/"><span>Contact D.Y. Stone<small>Questions, media &amp; collaborations</small></span></Link>
        </div>
        <div style={{ textAlign: "left", background: "rgba(255,255,255,.06)", padding: 20, borderRadius: 14 }}>
          <strong style={{ color: "#fff" }}>Join the EverWise Letter</strong>
          <NewsletterForm source="instagram-links" compact buttonLabel="Join free" />
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 26 }}><SocialLinks /></div>
      </div>
    </main>
  )
}
export default LinksPage

export const Head = () => (
  <Seo title="Links" pathname="/links/" description="Quick links to the EverWise books by D.Y. Stone on Amazon, the blog and the newsletter." />
)
