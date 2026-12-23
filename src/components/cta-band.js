import React from "react"
import { Link } from "gatsby"

const CtaBand = ({ title = "Ready to face life's challenges with wisdom?", text = "Every EverWise book is available on Amazon in Kindle and paperback." }) => (
  <section className="cta-band">
    <div className="container cta-band__inner">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <Link className="btn btn--navy" to="/books/">See the books</Link>
    </div>
  </section>
)
export default CtaBand
