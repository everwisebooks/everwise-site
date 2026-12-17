import React from "react"

const PageHero = ({ eyebrow, title, children }) => (
  <section className="page-hero">
    <div className="container">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  </section>
)
export default PageHero
