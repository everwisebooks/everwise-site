import React from "react"
import { Link } from "gatsby"
import Logo from "./logo"
import SocialLinks from "./social-links"
import { useSiteMetadata } from "../hooks/use-site-metadata"
import { useBooks } from "../hooks/use-books"

const Footer = () => {
  const { contactEmail, author } = useSiteMetadata()
  const { available } = useBooks()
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
              <li><Link to="/books/">All Books</Link></li>
              <li><Link to="/about/">About the Author</Link></li>
              <li><Link to="/blog/">Blog</Link></li>
              <li><Link to="/contact/">Contact</Link></li>
              <li><Link to="/links/">Instagram Links</Link></li>
            </ul>
          </div>
          <div>
            <h4>The Series</h4>
            <ul>
              {available.map((b) => (
                <li key={b.slug}><Link to={`/books/${b.slug}/`}>{b.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li><a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
              <li><Link to="/contact/">Speaking &amp; collaborations</Link></li>
              <li><Link to="/#newsletter">Join the newsletter</Link></li>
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
