import React from "react"
import { Link, withPrefix } from "gatsby"
import Seo from "../components/seo"
import { LogoMark } from "../components/logo"
import SocialLinks from "../components/social-links"
import { useBooks, FULL_SIZE_COUNT } from "../hooks/use-books"
import NewBadge from "../components/new-badge"
import { trackAmazonClick } from "../lib/analytics"
import { IconCart } from "../components/icons"

/**
 * Link-in-bio page for Instagram (put .../links/ in the Instagram bio).
 * Built from src/data/books.json: every available book gets its own card.
 */
const Chevron = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
)

const LinksPage = () => {
  const { available } = useBooks()
  const many = available.length > 1
  // The newest books get big cards; older ones are listed compactly below.
  const full = available.slice(0, FULL_SIZE_COUNT)
  const rest = available.slice(FULL_SIZE_COUNT)
  return (
    <main className="lp">
      <div className="lp__inner">
        <header className="lp__head">
          <div className="lp__brand">
            <LogoMark light className="lp__mark" title="EverWise" />
            <span className="lp__word"><span>Ever</span><span className="lp__gold">Wise</span></span>
          </div>
          <h1 className="lp__title">Books by D.Y. Stone</h1>
          <p className="lp__tag">Clear, step-by-step plans for life's hardest moments.</p>
        </header>

        <p className="lp__label">{many ? "The books" : "The book"}</p>
        <div className="lp__books">
          {full.map((b) => (
            <article className="lp-book" key={b.slug}>
              <div className="lp-book__top">
                <Link to={`/books/${b.slug}/`} className="lp-book__cover" aria-label={`About ${b.title}`}>
                  <img src={withPrefix(b.cover)} alt={`Cover of ${b.title}`} width="400" height="640" loading="eager" />
                </Link>
                <div className="lp-book__info">
                  <NewBadge book={b} className="lp-book__new" />
                  {b.problem && <p className="lp-book__problem">{b.problem}</p>}
                  <h2 className="lp-book__title"><Link to={`/books/${b.slug}/`}>{b.title}</Link></h2>
                  {b.formats?.length > 0 && <p className="lp-book__formats">{b.formats.join(" · ")}</p>}
                  <Link className="lp-book__details" to={`/books/${b.slug}/`}>About this book</Link>
                </div>
              </div>
              <div className="lp-book__buy">
                {b.amazonUrl && (
                  <a className="lp-btn lp-btn--gold" href={b.amazonUrl} target="_blank" rel="noopener noreferrer"
                    onClick={() => trackAmazonClick(b.slug, "links-page")}>
                    <IconCart /> {b.paperbackUrl ? "Kindle" : "Buy on Amazon"}
                  </a>
                )}
                {b.paperbackUrl && (
                  <a className="lp-btn lp-btn--outline" href={b.paperbackUrl} target="_blank" rel="noopener noreferrer"
                    onClick={() => trackAmazonClick(`${b.slug}:paperback`, "links-page")}>
                    Paperback
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {rest.length > 0 && (
          <>
            <p className="lp__label">More books</p>
            <div className="lp-mini">
              {rest.map((b) => (
                <div className="lp-mini__row" key={b.slug}>
                  <Link to={`/books/${b.slug}/`} className="lp-mini__book">
                    <img src={withPrefix(b.cover)} alt="" width="40" height="64" loading="lazy" />
                    <span>{b.title}</span>
                  </Link>
                  {b.amazonUrl && (
                    <a className="lp-mini__buy" href={b.amazonUrl} target="_blank" rel="noopener noreferrer"
                      onClick={() => trackAmazonClick(b.slug, "links-page-list")} aria-label={`Get ${b.title} on Amazon`}>
                      Amazon
                    </a>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        <p className="lp__label">More from EverWise</p>
        <nav className="lp-list" aria-label="More links">
          {many && <Link to="/books/" className="lp-list__item">See all books <Chevron /></Link>}
          <Link to="/" className="lp-list__item">Visit the website <Chevron /></Link>
          <Link to="/about/" className="lp-list__item">About the author <Chevron /></Link>
          <Link to="/blog/" className="lp-list__item">Read free articles <Chevron /></Link>
        </nav>

        <footer className="lp__foot">
          <SocialLinks />
          <p>© {new Date().getFullYear()} EverWise Books · Available on Amazon</p>
        </footer>
      </div>
    </main>
  )
}
export default LinksPage

export const Head = () => (
  <Seo title="Links" pathname="/links/" description="Quick links to the EverWise books by D.Y. Stone on Amazon, in Kindle and paperback." />
)
