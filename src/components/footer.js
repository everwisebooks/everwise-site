import React from "react"
import { Link } from "gatsby"
import Logo from "./logo"
import SocialLinks from "./social-links"
import { useSiteMetadata } from "../hooks/use-site-metadata"
import { useBooks } from "../hooks/use-books"
import { useBookWord } from "./shop-button"

const Footer = () => {
  const { contactEmail, author } = useSiteMetadata()
  const { available } = useBooks()
  const word = useBookWord()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo light />
            <p style={{ marginTop: 16, maxWidth: 300 }}>
              Practical problem-solving strategies and timeless wisdom for life's challenges.
            </p>
            <SocialLinks />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/books/">The {word}</Link></li>
              <li><Link to="/about/">About the Author</Link></li>
              <li><Link to="/blog/">Blog</Link></li>
              <li><Link to="/links/">Instagram Links</Link></li>
            </ul>
          </div>
          <div>
            <h4>The {word}</h4>
            <ul>
              {available.slice(0, 5).map((b) => (
                <li key={b.slug}><Link to={`/books/${b.slug}/`}>{b.title}</Link></li>
              ))}
              {available.length > 5 && <li><Link to="/books/">All books →</Link></li>}
            </ul>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li><a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {author} · EverWise Books. All rights reserved.</span>
          <span>
            <Link to="/privacy/">Privacy Policy</Link> · Amazon and the Amazon logo are trademarks of Amazon.com, Inc.
          </span>
        </div>
      </div>
    </footer>
  )
}
export default Footer
