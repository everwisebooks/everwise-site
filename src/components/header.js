import React, { useEffect, useState } from "react"
import { Link } from "gatsby"
import Logo from "./logo"
import { IconMenu, IconClose } from "./icons"
import { useSiteMetadata } from "../hooks/use-site-metadata"

const links = [
  { to: "/", label: "Home" },
  { to: "/about/", label: "About" },
  { to: "/books/", label: "Books" },
  { to: "/blog/", label: "Blog" },
  { to: "/contact/", label: "Contact" },
]

const Header = () => {
  const [open, setOpen] = useState(false)
  const { amazonAuthorUrl } = useSiteMetadata()

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
        <nav id="primary-nav" className={`nav${open ? " is-open" : ""}`} aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="nav__link"
              activeClassName={l.to === "/" ? undefined : "is-partial"}
              partiallyActive={l.to !== "/"}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a className="btn btn--gold btn--sm nav__cta" href={amazonAuthorUrl} target="_blank" rel="noopener noreferrer">
            Get the Books
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
